import { FinancialProfileService } from './FinancialProfileService';
import { TransactionService } from './TransactionService';
import { BudgetEngine } from './BudgetEngine';
import { AnalyticsEngine } from './AnalyticsEngine';

export class CopilotContextEngine {
  
  /**
   * Generates a structured JSON string intended to be injected into the system prompt of an LLM.
   * This completely abstracts the deterministic logic from the LLM and prevents it from hallucinating math.
   */
  static generateLLMContext(userId: string): string {
    const profile = FinancialProfileService.getProfile(userId);
    const txs = TransactionService.getTransactions(userId);
    
    if (!profile) return JSON.stringify({ error: 'No profile found' });

    const budgetStatus = BudgetEngine.getBudgetStatus(userId);
    const health = BudgetEngine.getFinancialHealth(userId);
    const maturity = AnalyticsEngine.getDataMaturity(userId);
    const baselines = AnalyticsEngine.getCategoryBaselines(userId);
    const recommendations = AnalyticsEngine.getRecommendations(userId);

    const contextObject = {
      user_profile: {
        monthly_income: profile.monthlyIncome,
        currency: profile.currency,
        fixed_expenses: profile.fixedExpenses,
        desired_savings: profile.desiredSavings,
        debt_obligations: profile.debts
      },
      data_maturity: maturity,
      budget_status: {
        daily_safe_to_spend: budgetStatus.dailySafeToSpend,
        weekly_safe_to_spend: budgetStatus.weeklySafeToSpend,
        monthly_discretionary_capacity: budgetStatus.monthlyDiscretionaryCapacity
      },
      financial_health: health.status,
      recent_transactions_count: txs.length,
      category_baselines: baselines,
      active_recommendations: recommendations.map(r => ({ type: r.type, explanation: r.explanation }))
    };

    return JSON.stringify(contextObject, null, 2);
  }

  /**
   * Mock interface for Natural Language Expense Entry.
   * In a real implementation, this text would be sent to an LLM, which would parse it and return
   * a structured JSON matching Omit<Transaction, ...>.
   */
  static async parseNaturalLanguageExpense(text: string): Promise<any> {
    // Basic mock implementation for demonstration purposes
    return {
      amount: -450, // Mock parsed amount
      merchant: "Unknown Merchant (Parsed)",
      category: "Food",
      date: new Date().toISOString()
    };
  }
}
