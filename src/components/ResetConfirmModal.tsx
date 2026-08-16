import React from 'react';

interface ResetConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ResetConfirmModal: React.FC<ResetConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#191c1e]/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-sm bg-[#ffffff] rounded-2xl shadow-level-3 overflow-hidden animate-slide-up">
        <div className="p-6">
          <div className="w-12 h-12 bg-[#ffdad6] rounded-full flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-[#ba1a1a] text-[24px]">warning</span>
          </div>
          
          <h2 className="font-headline-sm text-[#191c1e] text-[20px] font-semibold mb-2">
            Reset this demo?
          </h2>
          
          <p className="font-body-sm text-[#45464d] leading-relaxed mb-6">
            This will clear the current demo profile, transactions, budgets, goals, and financial insights and return the app to the first-time onboarding experience.
          </p>

          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-transparent text-[#45464d] hover:bg-[#f2f4f6] rounded-lg font-label-md text-[14px] font-semibold transition-colors w-full sm:w-auto order-2 sm:order-1"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-5 py-2.5 bg-[#ba1a1a] hover:bg-[#93000a] text-[#ffffff] rounded-lg font-label-md text-[14px] font-semibold transition-colors w-full sm:w-auto order-1 sm:order-2 shadow-sm"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
