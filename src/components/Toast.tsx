import React, { useEffect } from 'react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-20 right-4 md:right-8 z-50 bg-[#131b2e] text-[#ffffff] px-4 py-3 rounded-xl shadow-level-2 border border-[#7c839b]/40 flex items-center gap-3 animate-slideDown">
      <span className="material-symbols-outlined text-[#6cf8bb] text-[20px] icon-fill">
        check_circle
      </span>
      <span className="font-body-sm text-[14px] font-medium">{message}</span>
      <button
        onClick={onClose}
        className="text-[#7c839b] hover:text-[#ffffff] ml-2"
      >
        <span className="material-symbols-outlined text-[16px]">close</span>
      </button>
    </div>
  );
};
