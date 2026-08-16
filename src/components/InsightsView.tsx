import { NavigationTab, SubscriptionItem } from '../types';
import { Recommendation } from '../types/models';

interface InsightsViewProps {
  subscriptions: SubscriptionItem[];
  recommendations?: Recommendation[];
  setActiveTab: (tab: NavigationTab) => void;
  onOpenAuditModal: () => void;
  onOpenIdleCashModal: () => void;
  onOpenPortfolioModal: () => void;
  onFilterDining: () => void;
}

export const InsightsView: React.FC<InsightsViewProps> = ({
  subscriptions,
  recommendations = [],
  setActiveTab,
  onOpenAuditModal,
  onOpenIdleCashModal,
  onOpenPortfolioModal,
  onFilterDining
}) => {
  const unusedCount = subscriptions.filter((s) => s.isUnused && s.status === 'active').length;
  const monthlySavings = subscriptions
    .filter((s) => s.isUnused && s.status === 'active')
    .reduce((acc, curr) => acc + curr.cost, 0);

  return (
    <main className="w-full max-w-[1440px] mx-auto px-4 md:px-12 pt-8 pb-32">
      {/* Header Section */}
      <div className="mb-8 max-w-2xl">
        <h2 className="font-headline-lg-mobile text-[28px] md:font-headline-lg md:text-[32px] text-[#000000] font-semibold mb-2">
          Smart Suggestions
        </h2>
        <p className="font-body-md text-[#45464d]">
          Actionable intelligence derived from your recent financial activity. Review and optimize to maximize your capital efficiency.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min">
        {/* Card 1: Subscription Audit (col-span-8) */}
        <div className="md:col-span-8 bg-[#ffffff] rounded-xl p-4 md:p-6 shadow-level-1 border border-[#c6c6cd]/30 flex flex-col justify-between group hover:shadow-level-2 transition-shadow duration-300">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#eceef0] flex items-center justify-center text-[#000000]">
                <span className="material-symbols-outlined icon-fill">
                  receipt_long
                </span>
              </div>
              <div>
                <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000]">
                  Subscription Audit
                </h3>
                <div className="inline-flex items-center gap-2 mt-1">
                  <span className="bg-[#eceef0] px-2 py-0.5 rounded font-label-md text-[11px] text-[#45464d]">
                    Optimization
                  </span>
                </div>
              </div>
            </div>
            <button 
              onClick={onOpenAuditModal}
              className="text-[#45464d] hover:text-[#000000] transition-colors p-1"
            >
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>

          <div className="mb-6">
            <p className="font-body-lg text-[18px] text-[#191c1e] mb-2">
              You have{' '}
              <strong className="font-semibold text-[#ba1a1a]">
                {unusedCount > 0 ? `${unusedCount} unused streaming services` : '0 inactive subscriptions'}
              </strong>
              .
            </p>
            <p className="font-body-md text-[#45464d]">
              {unusedCount > 0
                ? `Canceling these inactive subscriptions will recover $${monthlySavings.toFixed(
                    2
                  )} per month, improving your annual free cash flow by $${(
                    monthlySavings * 12
                  ).toFixed(2)}.`
                : 'Your subscriptions are currently optimized. Excellent capital efficiency!'}
            </p>
          </div>

          {/* Sparkline Visualization */}
          <div className="w-full h-24 mb-6 relative">
            <div className="absolute inset-0 flex items-end">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
                <path
                  d="M0 35 Q 10 32, 20 30 T 40 28 T 60 25 T 80 15 T 100 5 L 100 40 L 0 40 Z"
                  fill="rgba(190, 198, 224, 0.2)"
                />
                <path
                  d="M0 35 Q 10 32, 20 30 T 40 28 T 60 25 T 80 15 T 100 5"
                  fill="none"
                  stroke="#7c839b"
                  strokeWidth="2"
                />
                {/* Highlight dots for unused subs */}
                <circle cx="80" cy="15" fill="#ba1a1a" r="3" />
                <circle cx="100" cy="5" fill="#ba1a1a" r="3" />
              </svg>
            </div>
            <div className="absolute inset-0 flex justify-between items-end pb-1 px-1">
              <span className="font-label-md text-[10px] text-[#76777d]">6 months ago</span>
              <span className="font-label-md text-[10px] text-[#76777d]">Current</span>
            </div>
          </div>

          <div className="flex gap-4 mt-auto">
            <button
              onClick={onOpenAuditModal}
              className="flex-1 h-12 bg-[#131b2e] text-[#ffffff] hover:bg-[#000000] rounded-lg font-label-md text-[12px] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span className="material-symbols-outlined text-[18px]">bolt</span> Optimize Now
            </button>
            <button
              onClick={() => alert("Downloading confidential subscription audit PDF...")}
              className="h-12 w-12 border border-[#c6c6cd] rounded-lg flex items-center justify-center text-[#45464d] hover:bg-[#eceef0] transition-colors cursor-pointer"
              title="Download Audit PDF"
            >
              <span className="material-symbols-outlined">cloud_download</span>
            </button>
          </div>
        </div>

        {/* Card 2: Balance Alert (col-span-4) */}
        <div className="md:col-span-4 bg-[#ffffff] rounded-xl p-4 md:p-6 shadow-level-1 border border-[#c6c6cd]/30 flex flex-col group hover:shadow-level-2 transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#ffdad6] flex items-center justify-center text-[#93000a]">
              <span className="material-symbols-outlined icon-fill">
                warning
              </span>
            </div>
            <div>
              <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000]">
                Balance Alert
              </h3>
            </div>
          </div>

          {recommendations.length > 0 ? (
            <div className="mb-6 flex-grow">
              <p className="font-body-md text-[#191c1e]">
                {recommendations[0].explanation}
              </p>
              <div className="mt-4 p-3 bg-[#f7f9fb] rounded text-sm text-[#45464d]">
                <strong>AI Action:</strong> {recommendations[0].action}
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6 flex-grow">
                <p className="font-body-md text-[#191c1e]">
                  Spending in <strong className="font-semibold">Dining</strong> is{' '}
                  <span className="text-[#ba1a1a] font-semibold">15% higher</span> than last month.
                </p>
              </div>

              {/* Bar Chart Comparison */}
              <div className="w-full flex items-end gap-2 h-32 mb-6">
                <div className="flex-1 flex flex-col justify-end items-center gap-2 h-full">
                  <div className="w-full bg-[#eceef0] rounded-t-sm relative group-hover:bg-[#e0e3e5] transition-colors" style={{ height: '60%' }} />
                  <span className="font-label-md text-[12px] text-[#76777d]">Last</span>
                </div>
                <div className="flex-1 flex flex-col justify-end items-center gap-2 h-full">
                  <div className="w-full bg-[#ffdad6] border-t-2 border-[#ba1a1a] rounded-t-sm relative" style={{ height: '85%' }} />
                  <span className="font-label-md text-[12px] text-[#76777d]">This</span>
                </div>
              </div>
            </>
          )}

          <button
            onClick={onFilterDining}
            className="w-full h-12 border border-[#c6c6cd] text-[#191c1e] rounded-lg font-label-md text-[12px] font-medium hover:bg-[#eceef0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            Review Transactions
          </button>
        </div>

        {/* Card 3: Idle Cash (col-span-6) */}
        <div className="md:col-span-6 bg-[#ffffff] rounded-xl p-4 md:p-6 shadow-level-1 border border-[#c6c6cd]/30 flex flex-col group hover:shadow-level-2 transition-shadow duration-300 relative overflow-hidden">
          {/* Subtle background texture */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCpeXAbN8r1dfjucYWj1Np4hWzZ9YOZ38Z-ZlCue7kbTVO3-BhaW_ErPJmeeuSViDHPfXqKcWTy856hFjH0ZDS6KVS1BHNiD2fBkSv1-7KDObmtA5kWeNhT610AdraMyZXYx4sxK2oO4Jul5juLFySPHJSrnYOcPiXnNoOhrLeqRnGpM_2kyBTu4gHBVXohlo7YkCR4v0ZrJTtPtSWDiDziXbM0OGSL579gb_A8mWALs6pyuAtMBQjDVA')"
            }}
          />

          <div className="relative z-10 flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#6cf8bb] flex items-center justify-center text-[#00714d]">
                <span className="material-symbols-outlined icon-fill">
                  savings
                </span>
              </div>
              <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000]">
                Idle Cash
              </h3>
            </div>
          </div>

          <div className="relative z-10 mb-6">
            <p className="font-body-md text-[#45464d] mb-4">
              You have <strong className="text-[#000000] font-semibold">$24,500</strong> in low-yield checking accounts.
            </p>
            <div className="bg-[#f7f9fb] p-4 rounded-lg border border-[#c6c6cd]/30">
              <p className="font-body-sm text-[#191c1e]">
                Moving this to a High-Yield Savings Account could generate{' '}
                <strong className="text-[#006c49] font-semibold">~$1,100/yr</strong> at current rates.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenIdleCashModal}
            className="relative z-10 w-full mt-auto h-12 bg-[#006c49] text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
          >
            Explore Options <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        {/* Card 4: Portfolio Health (col-span-6) */}
        <div className="md:col-span-6 bg-[#ffffff] rounded-xl p-4 md:p-6 shadow-level-1 border border-[#c6c6cd]/30 flex flex-col group hover:shadow-level-2 transition-shadow duration-300">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#eceef0] flex items-center justify-center text-[#000000]">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000]">
                Portfolio Health
              </h3>
            </div>
            <span className="bg-[#6cf8bb] text-[#00714d] px-2 py-1 rounded font-label-md text-[12px] font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">arrow_upward</span> 4.2%
            </span>
          </div>

          <p className="font-body-md text-[#45464d] mb-6">
            Your domestic equity allocation is performing above baseline expectations for this quarter.
          </p>

          {/* Area Line Chart */}
          <div className="w-full h-24 mb-6 relative">
            <div className="absolute inset-0 flex items-end">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
                <path
                  d="M0 35 L 20 32 L 40 25 L 60 28 L 80 15 L 100 10 L 100 40 L 0 40 Z"
                  fill="rgba(0, 108, 73, 0.08)"
                />
                <path
                  d="M0 35 L 20 32 L 40 25 L 60 28 L 80 15 L 100 10"
                  fill="none"
                  stroke="#006c49"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>

          <button
            onClick={onOpenPortfolioModal}
            className="w-full mt-auto h-12 border border-[#c6c6cd] text-[#191c1e] rounded-lg font-label-md text-[12px] font-medium hover:bg-[#eceef0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            View Allocation
          </button>
        </div>
      </div>
    </main>
  );
};
