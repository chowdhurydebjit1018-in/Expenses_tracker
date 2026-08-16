import React from 'react';

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const allocations = [
    { asset: 'US Large Cap (S&P 500 Index)', pct: 40, value: 488556.20, color: '#006c49' },
    { asset: 'US Tech & Growth (Nasdaq)', pct: 15, value: 183208.58, color: '#131b2e' },
    { asset: 'Global Developed Equity (MSCI EAFE)', pct: 20, value: 244278.10, color: '#7c839b' },
    { asset: 'US High Quality Bonds & Treasuries', pct: 20, value: 244278.10, color: '#b7c8e1' },
    { asset: 'Short-Term Liquid Reserves', pct: 5, value: 61069.52, color: '#6cf8bb' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/50 p-4 backdrop-blur-xs">
      <div className="bg-[#ffffff] rounded-2xl w-full max-w-lg p-6 shadow-level-2 border border-[#c6c6cd]">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="bg-[#eceef0] text-[#131b2e] text-[11px] font-label-md px-2 py-0.5 rounded font-semibold">
              Asset Allocation
            </span>
            <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000] mt-1">
              Portfolio Allocation & Health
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
          Domestic equity weighting is currently performing 4.2% above baseline benchmarks. Rebalancing occurs quarterly.
        </p>

        {/* Stacked Allocation Bar */}
        <div className="w-full h-4 rounded-full overflow-hidden bg-[#eceef0] flex mb-6 shadow-inner">
          {allocations.map((a) => (
            <div
              key={a.asset}
              style={{ width: `${a.pct}%`, backgroundColor: a.color }}
              title={`${a.asset}: ${a.pct}%`}
            />
          ))}
        </div>

        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-1">
          {allocations.map((a) => (
            <div
              key={a.asset}
              className="flex items-center justify-between p-3 rounded-lg bg-[#f7f9fb] border border-[#e0e3e5]"
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-3.5 h-3.5 rounded-full shrink-0"
                  style={{ backgroundColor: a.color }}
                />
                <span className="font-body-sm font-medium text-[#191c1e] text-[13px]">
                  {a.asset}
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="font-body-sm font-semibold text-[#000000] block text-[13px]">
                  ${a.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="font-label-md text-[11px] text-[#76777d]">{a.pct}%</span>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-[#131b2e] hover:bg-[#000000] text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold transition-colors cursor-pointer"
        >
          Close Portfolio View
        </button>
      </div>
    </div>
  );
};
