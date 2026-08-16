import React from 'react';
import { Transaction, NavigationTab } from '../types';
import { FinancialPlan } from '../types/models';

interface DashboardViewProps {
  financialPlan: FinancialPlan;
  transactions: Transaction[];
  isPrivacyLocked: boolean;
  setActiveTab: (tab: NavigationTab) => void;
  onOpenAddModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  financialPlan,
  transactions,
  isPrivacyLocked,
  setActiveTab,
  onOpenAddModal
}) => {
  const formatCurrency = (amount: number) => {
    if (isPrivacyLocked) return '••••••••';
    return new Intl.NumberFormat(navigator.language || 'en-US', {
      style: 'currency',
      currency: financialPlan.currency,
      minimumFractionDigits: 2
    }).format(amount);
  };

  const recentExpenses = transactions.slice(0, 4);

  // SVG Radial stroke calculation
  const radius = 45;
  const circumference = 2 * Math.PI * radius; // ~282.74
  const strokeDashoffset = circumference - (circumference * financialPlan.budgetPercentageRemaining) / 100;

  return (
    <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-8 pb-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Bento Box 1: Total Balance & Progress */}
        <div className="col-span-1 md:col-span-8 bg-[#ffffff] rounded-xl p-6 shadow-level-1 border border-[#c6c6cd]/30 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#6cf8bb]/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col gap-2 z-10 w-full md:w-auto">
            <h2 className="font-body-sm text-[#45464d]">Available to Spend</h2>
            <div className="font-display-lg text-[42px] md:text-[48px] text-[#000000] tracking-tight font-bold">
              {formatCurrency(financialPlan.remainingBudget)}
            </div>
            <div className="flex flex-col gap-1 mt-2 text-[#45464d]">
              <div className="flex justify-between text-sm w-48">
                <span>Monthly Income</span>
                <span className="font-medium text-[#191c1e]">{formatCurrency(financialPlan.monthlyIncome)}</span>
              </div>
              <div className="flex justify-between text-sm w-48">
                <span>Committed</span>
                <span className="font-medium text-[#191c1e]">{formatCurrency(financialPlan.committedExpenses)}</span>
              </div>
              <div className="flex justify-between text-sm w-48">
                <span>Savings Target</span>
                <span className="font-medium text-[#191c1e]">{formatCurrency(financialPlan.savingsTarget)}</span>
              </div>
            </div>
          </div>

          {/* High-fidelity Radial Progress Ring */}
          <div className="relative w-44 h-44 flex-shrink-0 z-10 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                className="text-[#eceef0]"
                cx="50"
                cy="50"
                fill="none"
                r={radius}
                stroke="currentColor"
                strokeWidth="7"
              />
              <circle
                className="text-[#006c49] transition-all duration-1000 ease-out"
                cx="50"
                cy="50"
                fill="none"
                r={radius}
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="7"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-headline-md text-[24px] font-semibold text-[#000000]">
                {financialPlan.budgetPercentageRemaining}%
              </span>
              <span className="font-label-md text-[11px] text-[#45464d] max-w-[80px] leading-tight">
                Budget Remaining
              </span>
            </div>
          </div>
        </div>

        {/* Bento Box 2: Quick Stats (Navy Dark Card) */}
        <div className="col-span-1 md:col-span-4 bg-[#131b2e] text-[#ffffff] rounded-xl p-6 shadow-level-1 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#dae2fd]/10 rounded-tl-full pointer-events-none" />
          
          <div>
            <h3 className="font-body-sm text-[14px] text-[#7c839b] mb-1">Monthly Spend</h3>
            <div className="font-headline-lg text-[32px] font-semibold text-[#ffffff]">
              {formatCurrency(financialPlan.actualMonthlySpend)}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-body-sm text-[14px] text-[#7c839b] mb-1">Upcoming Bills</h3>
            <div className="font-headline-sm text-[20px] font-medium text-[#ffffff]">
              {formatCurrency(financialPlan.upcomingBills)}
            </div>
            <div className="font-label-md text-[12px] text-[#b7c8e1] mt-1">
              {financialPlan.upcomingBills > 0 ? 'Upcoming this month' : 'No upcoming bills'}
            </div>
          </div>
        </div>

        {/* Recent Expenses List Section */}
        <div className="col-span-1 md:col-span-12 mt-4">
          <div className="flex justify-between items-end mb-3">
            <h2 className="font-headline-md text-[24px] text-[#000000] font-semibold">
              Recent Expenses
            </h2>
            <button 
              onClick={() => setActiveTab('activity')}
              className="font-label-md text-[12px] text-[#000000] hover:opacity-80 transition-opacity font-semibold cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="bg-[#ffffff] rounded-xl shadow-level-1 border border-[#c6c6cd]/30 overflow-hidden">
            {recentExpenses.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 bg-[#f7f9fb] rounded-full flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[32px] text-[#7c839b]">receipt_long</span>
                </div>
                <h3 className="font-headline-sm text-[#191c1e] mb-1">No recent activity</h3>
                <p className="font-body-sm text-[#45464d] max-w-[250px]">
                  Start adding expenses to unlock personalized spending insights.
                </p>
                <button 
                  onClick={onOpenAddModal}
                  className="mt-4 px-4 py-2 bg-[#131b2e] text-[#ffffff] rounded-lg font-label-md hover:bg-[#000000] transition-colors"
                >
                  Add Transaction
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#e0e3e5]/40">
                {recentExpenses.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setActiveTab('activity')}
                    className="flex items-center justify-between p-4 hover:bg-[#f7f9fb] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#f2f4f6] flex items-center justify-center text-[#131b2e] group-hover:bg-[#dae2fd] transition-colors">
                        <span className="material-symbols-outlined text-[22px]">
                          {item.icon}
                        </span>
                      </div>
                      <div>
                        <div className="font-body-md font-medium text-[#191c1e]">
                          {item.title}
                        </div>
                        <div className="font-body-sm text-[14px] text-[#45464d]">
                          {item.categoryGroup}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className={`font-body-md font-medium ${item.amount < 0 ? 'text-[#191c1e]' : 'text-[#006c49]'}`}>
                        {isPrivacyLocked
                          ? '••••'
                          : `${item.amount < 0 ? '-' : '+'}${formatCurrency(Math.abs(item.amount))}`}
                      </div>
                      <div className="font-label-md text-[12px] text-[#45464d]">
                        {item.dateGroup === 'Today' ? 'Today' : item.dateGroup === 'Yesterday' ? 'Yesterday' : item.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Action Button (FAB) */}
      <button
        onClick={onOpenAddModal}
        className="fixed bottom-20 right-4 md:bottom-8 md:right-8 w-14 h-14 bg-[#131b2e] hover:bg-[#000000] text-[#ffffff] rounded-full shadow-level-2 flex items-center justify-center transition-all z-40 group cursor-pointer active:scale-95"
        title="Add Expense or Income"
      >
        <span className="material-symbols-outlined text-[28px] group-hover:rotate-90 transition-transform">
          add
        </span>
      </button>
    </main>
  );
};
