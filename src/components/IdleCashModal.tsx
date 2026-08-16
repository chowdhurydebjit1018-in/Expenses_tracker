import React, { useState } from 'react';

interface IdleCashModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IdleCashModal: React.FC<IdleCashModalProps> = ({ isOpen, onClose }) => {
  const [allocationAmount, setAllocationAmount] = useState<number>(24500);
  const [hysaRate, setHysaRate] = useState<number>(4.5);

  if (!isOpen) return null;

  const annualYield = (allocationAmount * hysaRate) / 100;
  const monthlyYield = annualYield / 12;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/50 p-4 backdrop-blur-xs">
      <div className="bg-[#ffffff] rounded-2xl w-full max-w-lg p-6 shadow-level-2 border border-[#c6c6cd]">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="bg-[#6cf8bb] text-[#00714d] text-[11px] font-label-md px-2 py-0.5 rounded font-bold">
              Yield Optimization
            </span>
            <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000] mt-1">
              High-Yield Savings Calculator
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
          Optimize unallocated checking reserves into FDCI-insured High-Yield Treasury accounts.
        </p>

        {/* Dynamic Calculator Results */}
        <div className="bg-[#131b2e] text-[#ffffff] rounded-xl p-5 mb-6 space-y-4 shadow-sm">
          <div className="flex justify-between items-end border-b border-[#7c839b]/30 pb-3">
            <div>
              <div className="font-label-md text-[11px] text-[#7c839b] uppercase">
                Estimated Annual Gain
              </div>
              <div className="font-headline-lg text-[32px] font-bold text-[#6cf8bb]">
                +${annualYield.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/yr
              </div>
            </div>
            <div className="text-right">
              <div className="font-label-md text-[11px] text-[#7c839b]">Monthly Passive</div>
              <div className="font-body-md font-semibold text-[#ffffff]">
                +${monthlyYield.toFixed(2)}/mo
              </div>
            </div>
          </div>

          <div className="flex justify-between text-[13px] text-[#b7c8e1]">
            <span>Current FDIC APY Rate:</span>
            <span className="font-bold text-[#ffffff]">{hysaRate}% APY</span>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="space-y-4 mb-6">
          <div>
            <div className="flex justify-between font-body-sm font-semibold mb-1">
              <span>Transfer Amount:</span>
              <span className="text-[#006c49] font-bold">
                ${allocationAmount.toLocaleString('en-US')}
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max="50000"
              step="500"
              value={allocationAmount}
              onChange={(e) => setAllocationAmount(parseInt(e.target.value))}
              className="w-full accent-[#006c49] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between font-body-sm font-semibold mb-1">
              <span>Benchmark APY Rate:</span>
              <span className="text-[#131b2e] font-bold">{hysaRate}%</span>
            </div>
            <input
              type="range"
              min="3.0"
              max="6.0"
              step="0.1"
              value={hysaRate}
              onChange={(e) => setHysaRate(parseFloat(e.target.value))}
              className="w-full accent-[#131b2e] cursor-pointer"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-[#c6c6cd] rounded-lg font-label-md text-[12px] font-semibold text-[#45464d] hover:bg-[#eceef0]"
          >
            Close
          </button>
          <button
            onClick={() => {
              alert(`Transfer order created! Initiated $${allocationAmount.toLocaleString()} transfer to Sovereign High-Yield Treasury.`);
              onClose();
            }}
            className="flex-1 py-3 bg-[#006c49] hover:bg-[#005236] text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold transition-colors cursor-pointer"
          >
            Initiate Transfer
          </button>
        </div>
      </div>
    </div>
  );
};
