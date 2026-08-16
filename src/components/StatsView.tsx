import React from 'react';
import { Transaction } from '../types';
import { FinancialPlan } from '../types/models';

interface StatsViewProps {
  financialPlan: FinancialPlan;
  transactions: Transaction[];
  isPrivacyLocked: boolean;
}

export const StatsView: React.FC<StatsViewProps> = ({
  financialPlan,
  transactions,
  isPrivacyLocked
}) => {
  const formatCurrency = (amount: number) => {
    if (isPrivacyLocked) return '••••••••';
    return new Intl.NumberFormat(navigator.language || 'en-US', {
      style: 'currency',
      currency: financialPlan.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Calculate category breakdown
  const categoryTotals: Record<string, number> = {};
  transactions.forEach((t) => {
    if (t.amount < 0) {
      const cat = t.category;
      categoryTotals[cat] = (categoryTotals[cat] || 0) + Math.abs(t.amount);
    }
  });

  const totalExpenseSum = Object.values(categoryTotals).reduce((a, b) => a + b, 0) || 1;

  const categoryColors: Record<string, string> = {
    Housing: '#131b2e',
    Food: '#006c49',
    'Dining Out': '#ba1a1a',
    Transport: '#7c839b',
    Bills: '#38485d',
    Shopping: '#6cf8bb',
    Subscriptions: '#b7c8e1'
  };

  return (
    <main className="w-full max-w-7xl mx-auto px-4 md:px-12 py-8 pb-32">
      <div className="mb-8">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-[28px] md:text-[32px] font-semibold text-[#000000] mb-1">
          Financial Analytics & Cash Flow
        </h2>
        <p className="font-body-md text-[#45464d]">
          Detailed breakdown of monthly capital distribution and expenditure categories.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Total Wealth Overview */}
        <div className="col-span-1 md:col-span-4 bg-[#ffffff] rounded-xl p-6 shadow-level-1 border border-[#c6c6cd]/30 flex flex-col justify-between">
          <div>
            <div className="font-label-md text-[11px] text-[#76777d] uppercase tracking-wider mb-1">
              Monthly Spend Snapshot
            </div>
            <div className="font-headline-lg text-[28px] font-semibold text-[#000000]">
              {formatCurrency(financialPlan.actualMonthlySpend)}
            </div>
            <div className="font-label-md text-[12px] text-[#45464d] mt-1">
              Out of {formatCurrency(financialPlan.discretionaryBudget)} discretionary budget
            </div>
            <p className="font-body-sm text-[#006c49] font-medium mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">info</span>
              <span>Based on discretionary capacity</span>
            </p>
          </div>

          <div className="mt-8 space-y-3 pt-6 border-t border-[#e0e3e5]">
            <div className="flex justify-between items-center font-body-sm">
              <span className="text-[#45464d]">Liquid Checking</span>
              <span className="font-semibold text-[#000000]">{formatCurrency(24500)}</span>
            </div>
            <div className="flex justify-between items-center font-body-sm">
              <span className="text-[#45464d]">Investment Portfolio</span>
              <span className="font-semibold text-[#000000]">{formatCurrency(1221390.50)}</span>
            </div>
            <div className="flex justify-between items-center font-body-sm">
              <span className="text-[#45464d]">Monthly Spend Velocity</span>
              <span className="font-semibold text-[#ba1a1a]">{formatCurrency(monthlySpend)}/mo</span>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="col-span-1 md:col-span-8 bg-[#ffffff] rounded-xl p-6 shadow-level-1 border border-[#c6c6cd]/30">
          <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000] mb-4">
            Spending by Category
          </h3>

          {/* Progress Stacked Bar */}
          <div className="w-full h-5 rounded-full overflow-hidden bg-[#eceef0] flex mb-6 shadow-inner">
            {Object.entries(categoryTotals).map(([cat, amount]) => {
              const pct = (amount / totalExpenseSum) * 100;
              const color = categoryColors[cat] || '#76777d';
              return (
                <div
                  key={cat}
                  style={{ width: `${pct}%`, backgroundColor: color }}
                  title={`${cat}: $${amount.toFixed(2)} (${pct.toFixed(1)}%)`}
                />
              );
            })}
          </div>

          {/* Legend Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(categoryTotals).map(([cat, amount]) => {
              const pct = (amount / totalExpenseSum) * 100;
              const color = categoryColors[cat] || '#76777d';
              return (
                <div
                  key={cat}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#f7f9fb] border border-[#e0e3e5]"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span className="font-body-sm font-medium text-[#191c1e]">{cat}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-body-sm font-semibold text-[#000000] block">
                      {formatCurrency(amount)}
                    </span>
                    <span className="font-label-md text-[11px] text-[#76777d]">
                      {pct.toFixed(1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
};
