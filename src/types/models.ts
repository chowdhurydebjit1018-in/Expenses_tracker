export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY' | 'CAD' | 'AUD';

export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface FinancialProfile {
  userId: string;
  name: string;
  hasCompletedOnboarding: boolean;
  monthlyIncome: number;
  incomeFrequency: 'monthly' | 'biweekly' | 'weekly' | 'irregular';
  currency: Currency;
  fixedExpenses: number;
  desiredSavings: number;
  emergencyFund: number;
  debts: number;
  financialGoals: string[];
  riskPreference: 'low' | 'medium' | 'high';
  householdSize?: number;
  studentStatus?: boolean;
  employmentType?: 'full_time' | 'part_time' | 'freelance' | 'unemployed';
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number; // Negative for expense, positive for income
  currency: Currency;
  category: string;
  subcategory: string;
  merchant: string;
  date: string; // ISO string
  paymentMethod: string;
  recurring: boolean;
  needWant: 'need' | 'want' | 'unknown';
  notes: string;
  source: 'manual' | 'bank_sync' | 'ai_extracted';
  confidence: number; // 0 to 1
  createdAt: string;
  updatedAt: string;
  isDuplicateFlag: boolean;
}

export interface SavingsGoal {
  id: string;
  userId: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string; // ISO string
  monthlyContribution: number;
  currency: Currency;
}

export interface Recommendation {
  id: string;
  userId: string;
  type: 'OVERSPENDING' | 'SAVING_OPPORTUNITY' | 'UNUSUAL_EXPENSE' | 'SUBSCRIPTION' | 'BUDGET_RISK' | 'CASHFLOW' | 'RECURRING_EXPENSE' | 'GOAL' | 'POSITIVE_BEHAVIOR';
  title: string;
  explanation: string;
  action: string;
  estimatedImpact: number;
  currency: Currency;
  priority: 'low' | 'medium' | 'high';
  confidence: 'low' | 'medium' | 'high';
  evidence: string;
  createdAt: string;
}

export interface BudgetStatus {
  dailySafeToSpend: number;
  weeklySafeToSpend: number;
  monthlyDiscretionaryCapacity: number;
  currency: Currency;
}

export interface FinancialPlan {
  monthlyIncome: number;
  committedExpenses: number; // fixed + debt + recurring
  savingsTarget: number;
  discretionaryBudget: number;
  actualMonthlySpend: number;
  remainingBudget: number;
  budgetPercentageUsed: number;
  budgetPercentageRemaining: number;
  upcomingBills: number;
  safeToSpend: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  currency: Currency;
}

export interface FinancialHealth {
  score: number | null; // null if insufficient data
  status: 'Building profile' | 'Insufficient data' | 'Poor' | 'Fair' | 'Good' | 'Excellent';
  details: {
    budgetAdherence?: number;
    savingsRate?: number;
    expenseStability?: number;
    fixedCostBurden?: number;
  };
}
