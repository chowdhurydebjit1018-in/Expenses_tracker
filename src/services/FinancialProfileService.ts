import { FinancialProfile, User } from '../types/models';
import { StorageService } from './StorageService';
import { generateAlexMorganProfile } from '../data/syntheticDemoData';

export class FinancialProfileService {
  private static PROFILE_KEY = 'financial_profile_';
  private static CURRENT_USER_KEY = 'current_user_id';

  static getCurrentUserId(): string {
    let userId = StorageService.get<string | null>(this.CURRENT_USER_KEY, null);
    if (!userId) {
      userId = `user-${Date.now()}`;
      StorageService.set(this.CURRENT_USER_KEY, userId);
    }
    return userId;
  }

  static getProfile(userId: string): FinancialProfile | null {
    return StorageService.get<FinancialProfile | null>(`${this.PROFILE_KEY}${userId}`, null);
  }

  static saveProfile(profile: FinancialProfile): void {
    StorageService.set(`${this.PROFILE_KEY}${profile.userId}`, profile);
  }

  static wipeUserData(userId: string): void {
    StorageService.clearUserData(userId);
  }

  static loadDemoProfile(userId: string, type: 'student' | 'young_professional' | 'high_income'): void {
    this.wipeUserData(userId);
    
    let profile = this.createDefaultProfile(userId);
    profile.hasCompletedOnboarding = true;
    profile.name = type === 'student' ? 'Demo Student' : type === 'young_professional' ? 'Demo Professional' : 'Demo Executive';
    
    if (type === 'student') {
      profile.monthlyIncome = 15000;
      profile.currency = 'INR';
      profile.fixedExpenses = 6000;
      profile.desiredSavings = 2000;
    } else if (type === 'young_professional') {
      profile.monthlyIncome = 40000;
      profile.currency = 'INR';
      profile.fixedExpenses = 15000;
      profile.desiredSavings = 10000;
    } else if (type === 'high_income') {
      profile.monthlyIncome = 100000;
      profile.currency = 'INR';
      profile.fixedExpenses = 30000;
      profile.desiredSavings = 40000;
    }

    this.saveProfile(profile);
  }

  static createAlexMorganProfile(): void {
    const profile = generateAlexMorganProfile();
    this.saveProfile(profile);
  }

  static hasCompletedOnboarding(userId: string): boolean {
    const profile = this.getProfile(userId);
    return profile ? profile.hasCompletedOnboarding : false;
  }

  static createDefaultProfile(userId: string): FinancialProfile {
    const profile: FinancialProfile = {
      userId,
      name: '',
      hasCompletedOnboarding: false,
      monthlyIncome: 0,
      incomeFrequency: 'monthly',
      currency: 'USD', // default
      fixedExpenses: 0,
      desiredSavings: 0,
      emergencyFund: 0,
      debts: 0,
      financialGoals: [],
      riskPreference: 'medium'
    };
    this.saveProfile(profile);
    return profile;
  }
}
