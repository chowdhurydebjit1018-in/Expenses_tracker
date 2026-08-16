import { useState, useEffect } from 'react';
import { NavigationTab, Transaction as UITransaction, SubscriptionItem, OnboardingState } from './types';
import { initialTransactions as demoTransactions, initialSubscriptions as demoSubscriptions } from './data/mockData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { DesktopSidebar } from './components/DesktopSidebar';
import { DashboardView } from './components/DashboardView';
import { ActivityView } from './components/ActivityView';
import { InsightsView } from './components/InsightsView';
import { StatsView } from './components/StatsView';
import { ProfileView } from './components/ProfileView';
import { OnboardingView } from './components/OnboardingView';
import { AddTransactionModal } from './components/AddTransactionModal';
import { SubscriptionAuditModal } from './components/SubscriptionAuditModal';
import { IdleCashModal } from './components/IdleCashModal';
import { PortfolioModal } from './components/PortfolioModal';
import { ResetConfirmModal } from './components/ResetConfirmModal';
import { Toast } from './components/Toast';

import { TransactionService } from './services/TransactionService';
import { FinancialProfileService } from './services/FinancialProfileService';
import { BudgetEngine } from './services/BudgetEngine';
import { mapToUITransaction } from './utils/adapters';

import { AnalyticsEngine } from './services/AnalyticsEngine';
import { Recommendation, FinancialPlan } from './types/models';
import { DEMO_USER_ID } from './data/syntheticDemoData';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [isPrivacyLocked, setIsPrivacyLocked] = useState<boolean>(false);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [userId, setUserId] = useState<string>('');
  
  // Financial State
  const [financialPlan, setFinancialPlan] = useState<FinancialPlan | null>(null);
  const [transactions, setTransactions] = useState<UITransaction[]>([]);
  const [subscriptions, setSubscriptions] = useState<SubscriptionItem[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  
  // Onboarding Baseline State
  const [onboardingState, setOnboardingState] = useState<OnboardingState>({
    step: 1,
    fullName: '',
    monthlyIncome: 0,
    fixedExpenses: 0,
    savingsGoalPct: 20,
    isCompleted: false
  });

  // Modal & Toast UI States
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState<boolean>(false);
  const [isIdleCashModalOpen, setIsIdleCashModalOpen] = useState<boolean>(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState<boolean>(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activityFilter, setActivityFilter] = useState<string>('All');

  useEffect(() => {
    // Initialize Real Data Engine
    const activeUserId = isDemoMode ? DEMO_USER_ID : FinancialProfileService.getCurrentUserId();
    setUserId(activeUserId);
    loadFinancialState(activeUserId);
  }, [isDemoMode]);

  const loadFinancialState = (uid: string) => {

    // Load from real deterministic engine
    let profile = FinancialProfileService.getProfile(uid);
    let uiTxs: UITransaction[] = [];
    
    if (!profile || !profile.hasCompletedOnboarding) {
      if (!profile) profile = FinancialProfileService.createDefaultProfile(uid);
      setOnboardingState({ ...onboardingState, isCompleted: false, step: 1 });
      setActiveTab('onboarding');
    } else {
      setOnboardingState({
        step: 4,
        fullName: profile.name || 'Real User',
        currency: profile.currency || 'USD',
        monthlyIncome: profile.monthlyIncome,
        fixedExpenses: profile.fixedExpenses,
        savingsGoalPct: profile.monthlyIncome > 0 ? (profile.desiredSavings / profile.monthlyIncome) * 100 : 0,
        isCompleted: profile.hasCompletedOnboarding
      });
      
      const realTxs = TransactionService.getTransactions(uid);
      uiTxs = realTxs.map(mapToUITransaction);
      setTransactions(uiTxs);
      
      const recs = AnalyticsEngine.getRecommendations(uid);
      setRecommendations(recs);
      
      // Use single deterministic engine
      const plan = BudgetEngine.calculateFinancialPlan(profile, realTxs);
      setFinancialPlan(plan);
    }
  };

  // Add Transaction Handler
  const handleAddTransaction = (newTx: Omit<UITransaction, 'id'>) => {
    if (isDemoMode) {
      setToastMessage('Cannot add real transactions in Demo Mode.');
      return;
    }

    // Adapt to backend model
    const amount = newTx.category === 'Income' ? Math.abs(newTx.amount) : -Math.abs(newTx.amount);
    
    TransactionService.addTransaction(userId, {
      userId,
      amount,
      currency: 'USD',
      category: newTx.category,
      subcategory: newTx.categoryGroup,
      merchant: newTx.title,
      date: new Date().toISOString(),
      paymentMethod: 'Manual',
      needWant: 'unknown',
      notes: '',
      source: 'manual',
      confidence: 1
    });

    // Reload state from engine
    loadFinancialState(userId);
    setToastMessage(`Transaction recorded: ${newTx.title}`);
  };

  // Toggle Subscription Cancellation
  const handleToggleSubscription = (id: string) => {
    if (isDemoMode) {
      setToastMessage('Demo mode subscription toggled.');
      return;
    }
    setSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id === id) {
          const newStatus = sub.status === 'active' ? 'cancelled' : 'active';
          if (newStatus === 'cancelled') {
            setToastMessage(`Canceled ${sub.name}. Recovered $${sub.cost.toFixed(2)}/mo.`);
          } else {
            setToastMessage(`Re-activated ${sub.name}.`);
          }
          return { ...sub, status: newStatus };
        }
        return sub;
      })
    );
  };

  // Filter Activity by Dining Out
  const handleFilterDining = () => {
    setActivityFilter('Dining Out');
    setActiveTab('activity');
  };

  // Developer Controls
  const handleHardReset = () => {
    if (isDemoMode) {
      FinancialProfileService.wipeUserData(DEMO_USER_ID);
      FinancialProfileService.createAlexMorganProfile();
      TransactionService.injectDemoTransactions(DEMO_USER_ID);
      loadFinancialState(DEMO_USER_ID);
      setIsResetModalOpen(false);
      setToastMessage('Synthetic demo reset to initial state.');
      return;
    }

    FinancialProfileService.wipeUserData(userId);
    setIsResetModalOpen(false);
    setOnboardingState({
      step: 1,
      fullName: '',
      currency: 'USD',
      monthlyIncome: 0,
      fixedExpenses: 0,
      savingsGoalPct: 20,
      isCompleted: false
    });
    setTransactions([]);
    setFinancialPlan(null);
    setRecommendations([]);
    setActiveTab('onboarding');
    setToastMessage('Demo reset successfully.');
  };

  const handleLoadDemoProfile = (type: 'student' | 'young_professional' | 'high_income') => {
    FinancialProfileService.loadDemoProfile(userId, type);
    loadFinancialState(userId);
    setToastMessage(`Loaded ${type} demo profile.`);
  };

  const handleExploreDemo = () => {
    setIsDemoMode(true);
    FinancialProfileService.createAlexMorganProfile();
    TransactionService.injectDemoTransactions(DEMO_USER_ID);
    // Setting isDemoMode true triggers the useEffect which calls loadFinancialState with DEMO_USER_ID
    setActiveTab('home');
    setToastMessage('Entered Synthetic Demo Mode');
  };

  const handleExitDemo = () => {
    setIsDemoMode(false);
    // The useEffect will switch activeUserId back to real user and load their state
    setToastMessage('Exited Demo Mode');
  };

  const handleOnboardingComplete = () => {
    if (!isDemoMode) {
      // Save profile
      FinancialProfileService.saveProfile({
        userId,
        name: onboardingState.fullName,
        hasCompletedOnboarding: true,
        monthlyIncome: onboardingState.monthlyIncome,
        incomeFrequency: 'monthly',
        currency: onboardingState.currency as any,
        fixedExpenses: onboardingState.fixedExpenses,
        desiredSavings: (onboardingState.savingsGoalPct / 100) * onboardingState.monthlyIncome,
        emergencyFund: 0,
        debts: 0,
        financialGoals: [],
        riskPreference: 'medium'
      });
      loadFinancialState(userId);
    }
    setActiveTab('home');
    setToastMessage('Financial plan generated successfully!');
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] font-body-md antialiased flex flex-col">
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Demo Mode Banner */}
      {isDemoMode && (
         <div className="w-full bg-[#000000] text-[#ffffff] text-center py-1.5 font-label-md flex justify-center items-center gap-4">
            <span>DEMO MODE ACTIVE - USING SYNTHETIC DATA</span>
            <button 
              onClick={handleExitDemo}
              className="text-[#6cf8bb] underline hover:text-[#ffffff] transition-colors"
            >
              Exit Demo
            </button>
         </div>
      )}

      {activeTab === 'onboarding' ? (
        <OnboardingView
          onboardingState={onboardingState}
          setOnboardingState={setOnboardingState}
          onComplete={handleOnboardingComplete}
          onSkip={() => setActiveTab('home')}
          onExploreDemo={handleExploreDemo}
        />
      ) : (
        <>
          <Header
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            isPrivacyLocked={isPrivacyLocked}
            setIsPrivacyLocked={setIsPrivacyLocked}
            onOpenOnboarding={() => setActiveTab('onboarding')}
          />

          <DesktopSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenOnboarding={() => setActiveTab('onboarding')}
          />

          <div className="flex-grow lg:pl-64 transition-all duration-200">
            {activeTab === 'home' && (
              financialPlan ? (
                <DashboardView
                  financialPlan={financialPlan}
                  transactions={transactions}
                  isPrivacyLocked={isPrivacyLocked}
                  setActiveTab={setActiveTab}
                  onOpenAddModal={() => setIsAddModalOpen(true)}
                />
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center min-h-[60vh] gap-4">
                  <div className="w-8 h-8 border-4 border-[#e6e8ea] border-t-[#006c49] rounded-full animate-spin" />
                  <p className="font-body-md text-[#45464d]">Preparing your dashboard...</p>
                </div>
              )
            )}

            {activeTab === 'activity' && (
              <ActivityView
                transactions={transactions}
                isPrivacyLocked={isPrivacyLocked}
                initialCategory={activityFilter}
              />
            )}

            {activeTab === 'insights' && (
              <InsightsView
                subscriptions={subscriptions}
                recommendations={recommendations}
                setActiveTab={setActiveTab}
                onOpenAuditModal={() => setIsAuditModalOpen(true)}
                onOpenIdleCashModal={() => setIsIdleCashModalOpen(true)}
                onOpenPortfolioModal={() => setIsPortfolioModalOpen(true)}
                onFilterDining={handleFilterDining}
              />
            )}

            {activeTab === 'stats' && financialPlan && (
              <StatsView
                financialPlan={financialPlan}
                transactions={transactions}
                isPrivacyLocked={isPrivacyLocked}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                onboardingState={onboardingState}
                isPrivacyLocked={isPrivacyLocked}
                setIsPrivacyLocked={setIsPrivacyLocked}
                onOpenOnboarding={() => setActiveTab('onboarding')}
                onResetData={() => setIsResetModalOpen(true)}
                onLoadDemoProfile={handleLoadDemoProfile}
                onExitDemo={isDemoMode ? handleExitDemo : undefined}
              />
            )}
          </div>

          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        </>
      )}

      {/* Modals */}
      <AddTransactionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddTransaction={handleAddTransaction}
      />

      <SubscriptionAuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        subscriptions={subscriptions}
        onToggleSubscription={handleToggleSubscription}
      />

      <IdleCashModal
        isOpen={isIdleCashModalOpen}
        onClose={() => setIsIdleCashModalOpen(false)}
      />

      <PortfolioModal
        isOpen={isPortfolioModalOpen}
        onClose={() => setIsPortfolioModalOpen(false)}
      />
      
      <ResetConfirmModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={handleHardReset}
      />
    </div>
  );
}
