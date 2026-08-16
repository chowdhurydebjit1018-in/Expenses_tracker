import { FinancialProfile, Transaction, BudgetStatus, FinancialPlan, FinancialHealth } from '../types/models';
import { TransactionService } from './TransactionService';
import { FinancialProfileService } from './FinancialProfileService';

export class BudgetEngine {
  
  static calculateFinancialPlan(profile: FinancialProfile, transactions: Transaction[]): FinancialPlan {
    // 1. Calculate Expected Income (normalized to monthly)
    let expectedMonthlyIncome = profile.monthlyIncome || 0;
    if (profile.incomeFrequency === 'weekly') {
      expectedMonthlyIncome = expectedMonthlyIncome * 4.33;
    } else if (profile.incomeFrequency === 'biweekly') {
      expectedMonthlyIncome = expectedMonthlyIncome * 2.16;
    }

    // 2. Calculate Upcoming Fixed & Recurring Expenses
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    let upcomingRecurring = 0;
    const recurringTxs = transactions.filter(t => t.recurring && t.amount < 0);
    const uniqueRecurring = new Map<string, number>();
    recurringTxs.forEach(t => {
      uniqueRecurring.set(t.merchant.toLowerCase(), Math.abs(t.amount));
    });
    
    uniqueRecurring.forEach((amount) => {
      upcomingRecurring += amount;
    });

    const committedExpenses = (profile.fixedExpenses || 0) + (profile.debts || 0) + upcomingRecurring;
    const savingsTarget = profile.desiredSavings || 0;

    // 3. Discretionary Budget
    const discretionaryBudget = Math.max(0, expectedMonthlyIncome - committedExpenses - savingsTarget);

    // 4. Current Month Actual Spending (excluding recurring if we consider recurring separately, but let's count all expenses as spend for 'actualMonthlySpend', but wait, the prompt says actual discretionary spend is used for remaining budget.
    let actualMonthlySpend = 0;
    let actualDiscretionarySpend = 0;
    transactions.forEach(t => {
      const d = new Date(t.date);
      if (t.amount < 0 && d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
         actualMonthlySpend += Math.abs(t.amount);
         if (!t.recurring) {
           actualDiscretionarySpend += Math.abs(t.amount);
         }
      }
    });

    const remainingBudget = Math.max(0, discretionaryBudget - actualDiscretionarySpend);
    let budgetPercentageUsed = 0;
    let budgetPercentageRemaining = 100;

    if (discretionaryBudget > 0) {
      budgetPercentageUsed = Math.min(100, Math.round((actualDiscretionarySpend / discretionaryBudget) * 100));
      budgetPercentageRemaining = Math.max(0, 100 - budgetPercentageUsed);
    } else {
      budgetPercentageRemaining = 0; // If no budget, nothing remains
    }

    // Calculate days remaining in month
    const now = new Date();
    const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const daysRemaining = Math.max(1, lastDayOfMonth.getDate() - now.getDate() + 1); // +1 to include today

    const dailySafeToSpend = remainingBudget / daysRemaining;
    const weeklySafeToSpend = dailySafeToSpend * 7;

    return {
      monthlyIncome: expectedMonthlyIncome,
      committedExpenses,
      savingsTarget,
      discretionaryBudget,
      actualMonthlySpend,
      remainingBudget,
      budgetPercentageUsed,
      budgetPercentageRemaining,
      upcomingBills: upcomingRecurring,
      safeToSpend: {
        daily: dailySafeToSpend,
        weekly: weeklySafeToSpend,
        monthly: remainingBudget
      },
      currency: profile.currency || 'USD'
    };
  }

  static getBudgetStatus(userId: string): BudgetStatus {
    const profile = FinancialProfileService.getProfile(userId) || FinancialProfileService.createDefaultProfile(userId);
    const transactions = TransactionService.getTransactions(userId);
    
    // 1. Calculate Expected Income (normalized to monthly)
    let expectedMonthlyIncome = profile.monthlyIncome;
    if (profile.incomeFrequency === 'weekly') {
      expectedMonthlyIncome = profile.monthlyIncome * 4.33;
    } else if (profile.incomeFrequency === 'biweekly') {
      expectedMonthlyIncome = profile.monthlyIncome * 2.16;
    }

    // 2. Calculate Upcoming Fixed & Recurring Expenses
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    let upcomingRecurring = 0;
    const recurringTxs = transactions.filter(t => t.recurring && t.amount < 0);
    // Rough estimate based on past recurring expenses: average out unique recurring merchants
    const uniqueRecurring = new Map<string, number>();
    recurringTxs.forEach(t => {
      uniqueRecurring.set(t.merchant.toLowerCase(), Math.abs(t.amount));
    });
    
    uniqueRecurring.forEach((amount) => {
      upcomingRecurring += amount;
    });

    // 3. Current balance / Total Monthly Spending
    let currentMonthSpending = 0;
    transactions.forEach(t => {
      const d = new Date(t.date);
      if (t.amount < 0 && d.getMonth() === currentMonth && d.getFullYear() === currentYear && !t.recurring) {
         currentMonthSpending += Math.abs(t.amount);
      }
    });

    // 4. Safe-to-Spend Deterministic Calculation
    // Monthly Discretionary = Expected Income - Fixed Expenses - Savings Commitment - Debt Obligations - Expected Recurring
    const monthlyDiscretionaryCapacity = Math.max(0, 
      expectedMonthlyIncome 
      - profile.fixedExpenses 
      - profile.desiredSavings 
      - profile.debts 
      - upcomingRecurring
    );

    // Remaining for the month = Capacity - what we already spent this month (non-recurring)
    const remainingDiscretionary = Math.max(0, monthlyDiscretionaryCapacity - currentMonthSpending);

    // Calculate days remaining in month
    const now = new Date();
    const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const daysRemaining = Math.max(1, lastDayOfMonth.getDate() - now.getDate());

    const dailySafeToSpend = remainingDiscretionary / daysRemaining;
    const weeklySafeToSpend = dailySafeToSpend * 7;

    return {
      dailySafeToSpend,
      weeklySafeToSpend,
      monthlyDiscretionaryCapacity,
      currency: profile.currency
    };
  }

  static getFinancialHealth(userId: string): FinancialHealth {
    const profile = FinancialProfileService.getProfile(userId);
    const txs = TransactionService.getTransactions(userId);

    if (!profile || txs.length < 5) {
      return {
        score: null,
        status: txs.length === 0 ? 'Building profile' : 'Insufficient data',
        details: {}
      };
    }

    // Basic scoring logic (can be expanded)
    let score = 100;
    
    const budgetStatus = this.getBudgetStatus(userId);
    if (budgetStatus.monthlyDiscretionaryCapacity <= 0 && txs.length > 0) {
       score -= 30; // Severe fixed burden
    }

    // Debt burden
    if (profile.debts > (profile.monthlyIncome * 0.4)) {
      score -= 20;
    }

    score = Math.max(0, Math.min(100, Math.round(score)));

    return {
      score,
      status: score > 80 ? 'Excellent' : score > 60 ? 'Good' : score > 40 ? 'Fair' : 'Poor',
      details: {
        budgetAdherence: score
      }
    };
  }
}
