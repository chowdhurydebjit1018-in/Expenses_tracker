export type NavigationTab = 'home' | 'activity' | 'insights' | 'stats' | 'profile' | 'onboarding';

export interface Transaction {
  id: string;
  title: string;
  category: 'Food' | 'Bills' | 'Transport' | 'Shopping' | 'Housing' | 'Dining Out' | 'Income' | 'Subscriptions';
  categoryGroup: string;
  amount: number; // Negative for expense, positive for income
  date: string; // e.g. "Oct 26, 2023"
  dateGroup: 'Today' | 'Yesterday' | 'Earlier';
  time: string; // e.g. "14:32"
  status: 'Pending' | 'Completed';
  icon: string; // Material Symbol name
}

export interface SubscriptionItem {
  id: string;
  name: string;
  cost: number;
  icon: string;
  isUnused: boolean;
  status: 'active' | 'cancelled';
  lastUsed: string;
}

export interface OnboardingState {
  step: number;
  fullName: string;
  currency: string;
  monthlyIncome: number;
  fixedExpenses: number;
  savingsGoalPct: number;
  isCompleted: boolean;
}

export interface SmartInsight {
  id: string;
  type: 'subscription' | 'alert' | 'idlecash' | 'portfolio';
  title: string;
  description: string;
  badgeText?: string;
  metrics?: {
    primaryText: string;
    secondaryText: string;
    valueChange?: string;
  };
}
