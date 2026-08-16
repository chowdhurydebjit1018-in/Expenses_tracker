import React, { useState } from 'react';
import { OnboardingState } from '../types';

interface OnboardingViewProps {
  onboardingState: OnboardingState;
  onComplete: () => void;
  onSkip?: () => void;
  onExploreDemo?: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  onboardingState,
  setOnboardingState,
  onComplete,
  onExploreDemo
}) => {
  const [currentStep, setCurrentStep] = useState<number>(onboardingState.step || 1);
  const [nameInput, setNameInput] = useState<string>(onboardingState.fullName || '');
  const [currencyInput, setCurrencyInput] = useState<string>(onboardingState.currency || 'USD');
  const [incomeInput, setIncomeInput] = useState<string>(
    onboardingState.monthlyIncome > 0 ? onboardingState.monthlyIncome.toString() : ''
  );
  
  const [expensesInput, setExpensesInput] = useState<string>(
    onboardingState.fixedExpenses > 0 ? onboardingState.fixedExpenses.toString() : ''
  );
  const [savingsInput, setSavingsInput] = useState<string>(''); // Actual currency amount
  const [goalInput, setGoalInput] = useState<string>(''); // Optional text
  const [debtInput, setDebtInput] = useState<string>(''); // Optional amount

  const getCurrencySymbol = (code: string) => {
    switch (code) {
      case 'INR': return '₹';
      case 'USD': return '$';
      case 'EUR': return '€';
      case 'GBP': return '£';
      default: return '$';
    }
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setOnboardingState((prev) => ({
      ...prev,
      fullName: nameInput.trim(),
      step: 2
    }));
    setCurrentStep(2);
  };

  const handleIncomeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedIncome = parseFloat(incomeInput);
    if (isNaN(parsedIncome) || parsedIncome <= 0) return;
    
    setOnboardingState((prev) => ({
      ...prev,
      currency: currencyInput,
      monthlyIncome: parsedIncome,
      step: 3
    }));
    setCurrentStep(3);
  };

  const handleSetupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedExpenses = parseFloat(expensesInput) || 0;
    const parsedSavings = parseFloat(savingsInput) || 0;
    // Calculate percentage for backward compatibility or direct savings
    const income = onboardingState.monthlyIncome || parseFloat(incomeInput);
    const savingsPct = income > 0 ? (parsedSavings / income) * 100 : 0;
    
    setOnboardingState((prev) => ({
      ...prev,
      fixedExpenses: parsedExpenses,
      savingsGoalPct: savingsPct, // We'll store the pct in state, but logic converts it back
      step: 4
    }));
    setCurrentStep(4);
  };

  const handleFinalFinish = () => {
    setOnboardingState((prev) => ({
      ...prev,
      step: 4,
      isCompleted: true
    }));
    onComplete();
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen font-body-md text-[#191c1e] antialiased flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-[480px] px-4 md:px-0 mx-auto flex flex-col min-h-screen md:min-h-0 justify-center py-12">
        {/* Top App Bar */}
        <header className="w-full top-0 sticky bg-[#f7f9fb] flex justify-center items-center py-2 mb-8 z-10">
          <h1 className="font-headline-sm text-[20px] font-semibold text-[#000000]">
            Sovereign Financial
          </h1>
        </header>

        {/* Step 1: Welcome & Name */}
        {currentStep === 1 && (
          <div className="flex-grow flex flex-col justify-between">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-md text-[12px] text-[#45464d] uppercase tracking-wider">Step 1 of 4</span>
              </div>
              <div className="w-full bg-[#e6e8ea] h-1 rounded-full overflow-hidden">
                <div className="bg-[#000000] h-full w-1/4 rounded-full transition-all duration-500 ease-out" />
              </div>
            </div>

            <div className="mb-8">
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-[28px] md:text-[32px] text-[#000000] mb-2 font-semibold">
                Let's build your financial baseline.
              </h2>
              <p className="font-body-md text-[#45464d]">
                Tell us a little about your finances. We'll build a spending plan around your actual income and goals.
              </p>
            </div>

            <form onSubmit={handleNameSubmit} className="space-y-6">
              <div>
                <label className="block font-body-sm font-semibold text-[#191c1e] mb-2">
                  What should we call you?
                </label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Debjit"
                  className="w-full bg-[#ffffff] border border-[#c6c6cd] rounded-lg p-3 text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none"
                  required
                />
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={!nameInput.trim()}
                  className="w-full h-14 md:h-12 bg-[#006c49] text-[#ffffff] rounded-lg font-body-md font-semibold hover:opacity-90 active:scale-95 disabled:opacity-50 transition-all duration-150 flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Get Started</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
                {onExploreDemo && (
                  <button
                    type="button"
                    onClick={onExploreDemo}
                    className="w-full mt-3 h-14 md:h-12 bg-transparent border border-[#006c49] text-[#006c49] rounded-lg font-body-md font-semibold hover:bg-[#6cf8bb]/10 transition-all duration-150 flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>Explore Demo</span>
                    <span className="material-symbols-outlined text-[20px]">explore</span>
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Step 2: Income */}
        {currentStep === 2 && (
          <div className="flex-grow flex flex-col justify-between">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-md text-[12px] text-[#45464d] uppercase tracking-wider">Step 2 of 4</span>
              </div>
              <div className="w-full bg-[#e6e8ea] h-1 rounded-full overflow-hidden">
                <div className="bg-[#000000] h-full w-2/4 rounded-full transition-all duration-500 ease-out" />
              </div>
            </div>

            <div className="mb-8">
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-[28px] md:text-[32px] font-semibold text-[#000000] mb-2">
                What's your monthly income?
              </h2>
              <p className="font-body-md text-[#45464d]">
                We'll use this to build your initial spending and savings plan.
              </p>
            </div>

            <form onSubmit={handleIncomeSubmit} className="flex flex-col flex-grow justify-between md:justify-start space-y-10">
              <div className="space-y-4">
                
                <div>
                  <label className="block font-body-sm font-semibold text-[#191c1e] mb-2">Currency</label>
                  <select 
                    value={currencyInput}
                    onChange={(e) => setCurrencyInput(e.target.value)}
                    className="w-full bg-[#ffffff] border border-[#c6c6cd] rounded-lg p-3 text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none appearance-none"
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                </div>

                <div className="space-y-2 pt-4">
                  <label className="block font-body-sm font-semibold text-[#191c1e]">Total Monthly Income</label>
                  <div className="relative flex items-center group">
                    <span className="absolute left-0 font-display-lg text-[48px] text-[#45464d] select-none pointer-events-none group-focus-within:text-[#000000] transition-colors duration-200">
                      {getCurrencySymbol(currencyInput)}
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      autoFocus
                      value={incomeInput}
                      onChange={(e) => setIncomeInput(e.target.value)}
                      placeholder="0.00"
                      className="currency-input w-full bg-transparent border-0 border-b-2 border-[#c6c6cd] text-right py-2 pr-1 font-display-lg text-[48px] text-[#000000] placeholder:text-[#e0e3e5] focus:ring-0 focus:border-[#000000] transition-colors duration-200 outline-none"
                      required
                    />
                  </div>
                  <p className="font-body-sm text-[14px] text-[#45464d] text-right">After taxes</p>
                </div>
              </div>

              <div className="mt-auto md:mt-10 pt-8">
                <button
                  type="submit"
                  disabled={!incomeInput || parseFloat(incomeInput) <= 0}
                  className="w-full h-14 md:h-12 bg-[#006c49] text-[#ffffff] rounded-lg font-body-md text-[16px] font-semibold hover:opacity-90 active:scale-95 disabled:opacity-50 transition-all duration-150 flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Continue</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="w-full mt-2 h-14 md:h-12 bg-transparent text-[#45464d] rounded-lg font-body-md hover:bg-[#f2f4f6] transition-colors flex items-center justify-center"
                >
                  Back
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 3: Financial Setup */}
        {currentStep === 3 && (
          <div className="flex-grow flex flex-col justify-between">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-md text-[12px] text-[#45464d] uppercase tracking-wider">Step 3 of 4</span>
              </div>
              <div className="w-full bg-[#e6e8ea] h-1 rounded-full overflow-hidden">
                <div className="bg-[#000000] h-full w-3/4 rounded-full transition-all duration-500 ease-out" />
              </div>
            </div>

            <div className="mb-6">
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-[28px] md:text-[32px] font-semibold text-[#000000] mb-2">
                Financial Setup
              </h2>
              <p className="font-body-md text-[#45464d]">
                Specify your fixed commitments and goals. We only need the essentials to start.
              </p>
            </div>

            <form onSubmit={handleSetupSubmit} className="space-y-6">
              <div>
                <label className="block font-body-sm font-semibold text-[#191c1e] mb-1">
                  Fixed monthly expenses
                </label>
                <p className="font-label-md text-[12px] text-[#7c839b] mb-2">Rent, utilities, insurance, subscriptions</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#45464d]">{getCurrencySymbol(onboardingState.currency || currencyInput)}</span>
                  <input
                    type="number"
                    value={expensesInput}
                    onChange={(e) => setExpensesInput(e.target.value)}
                    className="w-full bg-[#ffffff] border border-[#c6c6cd] rounded-lg p-3 pl-8 text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className="block font-body-sm font-semibold text-[#191c1e] mb-1">
                  Monthly savings goal
                </label>
                <p className="font-label-md text-[12px] text-[#7c839b] mb-2">"I'd like to save..."</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#45464d]">{getCurrencySymbol(onboardingState.currency || currencyInput)}</span>
                  <input
                    type="number"
                    value={savingsInput}
                    onChange={(e) => setSavingsInput(e.target.value)}
                    className="w-full bg-[#ffffff] border border-[#c6c6cd] rounded-lg p-3 pl-8 text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className="block font-body-sm font-semibold text-[#191c1e] mb-1">
                  Optional financial goal
                </label>
                <p className="font-label-md text-[12px] text-[#7c839b] mb-2">Emergency fund, travel, laptop</p>
                <input
                  type="text"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  className="w-full bg-[#ffffff] border border-[#c6c6cd] rounded-lg p-3 text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none"
                  placeholder="e.g. Vacation"
                />
              </div>

              <div>
                <label className="block font-body-sm font-semibold text-[#191c1e] mb-1">
                  Optional debt / EMI
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#45464d]">{getCurrencySymbol(onboardingState.currency || currencyInput)}</span>
                  <input
                    type="number"
                    value={debtInput}
                    onChange={(e) => setDebtInput(e.target.value)}
                    className="w-full bg-[#ffffff] border border-[#c6c6cd] rounded-lg p-3 pl-8 text-[#000000] focus:ring-1 focus:ring-[#000000] outline-none"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full h-14 md:h-12 bg-[#006c49] text-[#ffffff] rounded-lg font-body-md text-[16px] font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Generate Plan</span>
                  <span className="material-symbols-outlined text-[20px]">bolt</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="w-full mt-2 h-14 md:h-12 bg-transparent text-[#45464d] rounded-lg font-body-md hover:bg-[#f2f4f6] transition-colors flex items-center justify-center"
                >
                  Back
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 4: Foundation Established */}
        {currentStep === 4 && (
          <div className="flex-grow flex flex-col justify-between text-center">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-md text-[12px] text-[#45464d] uppercase tracking-wider">Step 4 of 4</span>
                <span className="font-label-md text-[12px] text-[#006c49] uppercase tracking-wider font-bold">Complete</span>
              </div>
              <div className="w-full bg-[#e6e8ea] h-1 rounded-full overflow-hidden">
                <div className="bg-[#006c49] h-full w-full rounded-full transition-all duration-500 ease-out" />
              </div>
            </div>

            <div className="my-auto py-6 space-y-4">
              <div className="w-16 h-16 bg-[#6cf8bb] text-[#00714d] rounded-full flex items-center justify-center mx-auto shadow-md">
                <span className="material-symbols-outlined text-[36px] icon-fill">check_circle</span>
              </div>
              <h2 className="font-headline-lg text-[28px] md:text-[32px] font-semibold text-[#000000]">
                Plan Generated
              </h2>
              <p className="font-body-md text-[#45464d] max-w-sm mx-auto">
                Your personalized financial baseline is ready. We've set up your dashboard to help you hit your targets.
              </p>
            </div>

            <button
              onClick={handleFinalFinish}
              className="w-full h-14 bg-[#131b2e] hover:bg-[#000000] text-[#ffffff] rounded-lg font-body-md font-semibold transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <span>Go to Dashboard</span>
              <span className="material-symbols-outlined text-[20px]">dashboard</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
