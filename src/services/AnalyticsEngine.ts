import { Transaction, Recommendation } from '../types/models';
import { TransactionService } from './TransactionService';
import { FinancialProfileService } from './FinancialProfileService';
import { BudgetEngine } from './BudgetEngine';

export class AnalyticsEngine {
  
  static getDataMaturity(userId: string): 'NEW' | 'EARLY' | 'ESTABLISHED' | 'MATURE' {
    const txs = TransactionService.getTransactions(userId);
    if (txs.length === 0) return 'NEW';
    
    // Sort ascending
    const sorted = [...txs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const firstDate = new Date(sorted[0].date);
    const lastDate = new Date(sorted[sorted.length - 1].date);
    
    const diffTime = Math.abs(lastDate.getTime() - firstDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 7) return 'NEW';
    if (diffDays <= 30) return 'EARLY';
    if (diffDays <= 90) return 'ESTABLISHED';
    return 'MATURE';
  }

  static getCategoryBaselines(userId: string): Record<string, { avg: number, median: number }> {
    const txs = TransactionService.getTransactions(userId);
    const maturity = this.getDataMaturity(userId);
    if (maturity === 'NEW') return {}; // Not enough data for baseline

    const expenses = txs.filter(t => t.amount < 0 && !t.recurring);
    const byCategory: Record<string, number[]> = {};

    expenses.forEach(t => {
      const cat = t.category || 'Uncategorized';
      if (!byCategory[cat]) byCategory[cat] = [];
      byCategory[cat].push(Math.abs(t.amount));
    });

    const baselines: Record<string, { avg: number, median: number }> = {};
    
    for (const cat in byCategory) {
      const amounts = byCategory[cat].sort((a, b) => a - b);
      const sum = amounts.reduce((a, b) => a + b, 0);
      const avg = sum / amounts.length;
      const mid = Math.floor(amounts.length / 2);
      const median = amounts.length % 2 !== 0 ? amounts[mid] : (amounts[mid - 1] + amounts[mid]) / 2;
      
      baselines[cat] = { avg, median };
    }

    return baselines;
  }

  static getRecommendations(userId: string): Recommendation[] {
    const transactions = TransactionService.getTransactions(userId);
    const profile = FinancialProfileService.getProfile(userId);

    if (!profile || !profile.hasCompletedOnboarding) {
       return [];
    }

    if (transactions.length === 0) {
       return [
         {
           id: 'rec_foundation',
           type: 'insight',
           title: 'Your financial foundation is ready.',
           description: 'Add transactions as you spend to unlock personalized spending insights.',
           impact: 'low',
           actionText: 'Add Transaction'
         }
       ];
    }

    const budgetStatus = BudgetEngine.getBudgetStatus(userId);
    const maturity = this.getDataMaturity(userId);
    const currency = profile?.currency || 'USD';

    const recommendations: Recommendation[] = [];

    if (maturity === 'NEW') {
      recommendations.push({
        id: `rec-${Date.now()}`,
        userId,
        type: 'GOAL',
        title: 'Complete Your Financial Profile',
        explanation: 'We need more data to provide personalized insights.',
        action: 'Add your income and fixed expenses in Profile.',
        estimatedImpact: 0,
        currency,
        priority: 'high',
        confidence: 'high',
        evidence: '0 to 7 days of data available.',
        createdAt: new Date().toISOString()
      });
      return recommendations;
    }

    // Anomaly Detection (Unusually large expenses)
    const expenses = transactions.filter(t => t.amount < 0);
    if (expenses.length > 5) {
      const amounts = expenses.map(e => Math.abs(e.amount)).sort((a, b) => a - b);
      const q3 = amounts[Math.floor(amounts.length * 0.75)];
      const q1 = amounts[Math.floor(amounts.length * 0.25)];
      const iqr = q3 - q1;
      const threshold = q3 + 1.5 * iqr; // Standard outlier detection

      const outliers = expenses.filter(e => Math.abs(e.amount) > threshold);
      if (outliers.length > 0) {
        const latestOutlier = outliers[0]; // mostly recent one
        recommendations.push({
          id: `rec-${Date.now()}-outlier`,
          userId,
          type: 'UNUSUAL_EXPENSE',
          title: 'Unusual Expense Detected',
          explanation: `Your recent expense at ${latestOutlier.merchant} is significantly higher than your usual spending pattern.`,
          action: 'Review this transaction to ensure it is correct.',
          estimatedImpact: Math.abs(latestOutlier.amount),
          currency,
          priority: 'medium',
          confidence: 'medium',
          evidence: `Expense amount: ${Math.abs(latestOutlier.amount)}, Threshold: ${threshold}`,
          createdAt: new Date().toISOString()
        });
      }
    }

    return recommendations;
  }
}
