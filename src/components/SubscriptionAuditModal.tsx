import React from 'react';
import { SubscriptionItem } from '../types';

interface SubscriptionAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  subscriptions: SubscriptionItem[];
  onToggleSubscription: (id: string) => void;
}

export const SubscriptionAuditModal: React.FC<SubscriptionAuditModalProps> = ({
  isOpen,
  onClose,
  subscriptions,
  onToggleSubscription
}) => {
  if (!isOpen) return null;

  const unusedSubs = subscriptions.filter((s) => s.isUnused);
  const activeUnused = unusedSubs.filter((s) => s.status === 'active');
  const cancelledUnused = unusedSubs.filter((s) => s.status === 'cancelled');

  const totalMonthlyRecovered = cancelledUnused.reduce((acc, curr) => acc + curr.cost, 0);
  const totalAnnualRecovered = totalMonthlyRecovered * 12;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/50 p-4 backdrop-blur-xs">
      <div className="bg-[#ffffff] rounded-2xl w-full max-w-lg p-6 shadow-level-2 border border-[#c6c6cd]">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="bg-[#ffdad6] text-[#93000a] text-[11px] font-label-md px-2 py-0.5 rounded font-semibold">
              Optimization Audit
            </span>
            <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000] mt-1">
              Unused Subscription Audit
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#76777d] hover:text-[#000000] p-1 rounded-full hover:bg-[#eceef0]"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <p className="font-body-sm text-[#45464d] mb-6">
          Toggle cancellation for inactive subscriptions. Recovered funds are automatically applied to your monthly foundation cash flow.
        </p>

        {/* Live Recovery Stat Box */}
        <div className="bg-[#6cf8bb]/30 border border-[#006c49]/30 rounded-xl p-4 mb-6 flex justify-between items-center">
          <div>
            <div className="font-label-md text-[11px] text-[#00714d] uppercase font-bold">
              Total Cash Flow Recovered
            </div>
            <div className="font-headline-md text-[24px] font-bold text-[#006c49]">
              +${totalMonthlyRecovered.toFixed(2)}/mo
            </div>
          </div>
          <div className="text-right">
            <div className="font-label-md text-[11px] text-[#00714d]">Annual Baseline</div>
            <div className="font-body-md font-semibold text-[#00714d]">
              +${totalAnnualRecovered.toFixed(2)}/yr
            </div>
          </div>
        </div>

        {/* Subscription Items List */}
        <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-6">
          {unusedSubs.map((sub) => {
            const isCancelled = sub.status === 'cancelled';
            return (
              <div
                key={sub.id}
                className={`p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                  isCancelled
                    ? 'bg-[#f7f9fb] border-[#c6c6cd] opacity-60'
                    : 'bg-[#ffffff] border-[#e0e3e5] shadow-xs'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#eceef0] flex items-center justify-center text-[#131b2e]">
                    <span className="material-symbols-outlined text-[20px]">
                      {sub.icon}
                    </span>
                  </div>
                  <div>
                    <div className="font-body-md font-semibold text-[#191c1e]">
                      {sub.name}
                    </div>
                    <div className="font-label-md text-[11px] text-[#76777d]">
                      Inactive • Last used {sub.lastUsed}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-body-md font-semibold text-[#000000]">
                    ${sub.cost.toFixed(2)}/mo
                  </span>
                  <button
                    onClick={() => onToggleSubscription(sub.id)}
                    className={`px-3 py-1.5 rounded-lg font-label-md text-[11px] font-bold transition-all cursor-pointer ${
                      isCancelled
                        ? 'bg-[#eceef0] text-[#45464d] hover:bg-[#e0e3e5]'
                        : 'bg-[#ba1a1a] hover:bg-[#93000a] text-[#ffffff] shadow-xs'
                    }`}
                  >
                    {isCancelled ? 'Re-activate' : 'Cancel Sub'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-[#131b2e] hover:bg-[#000000] text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold transition-colors cursor-pointer"
        >
          Apply & Close Audit
        </button>
      </div>
    </div>
  );
};
