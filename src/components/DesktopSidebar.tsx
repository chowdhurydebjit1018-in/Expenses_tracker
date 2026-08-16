import React from 'react';
import { NavigationTab } from '../types';

interface DesktopSidebarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  onOpenOnboarding: () => void;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenOnboarding
}) => {
  if (activeTab === 'onboarding') return null;

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-[64px] h-[calc(100vh-64px)] w-64 bg-[#ffffff] border-r border-[#e0e3e5]/50 p-6 gap-2 z-30 shadow-xs">
      <div className="font-label-md text-[11px] text-[#76777d] uppercase tracking-wider mb-2 px-2">
        Sovereign Nav
      </div>

      <button
        onClick={() => setActiveTab('home')}
        className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-150 w-full text-left font-body-md font-medium ${
          activeTab === 'home'
            ? 'bg-[#6cf8bb] text-[#00714d] shadow-xs font-semibold'
            : 'text-[#45464d] hover:bg-[#e6e8ea]'
        }`}
      >
        <span 
          className={`material-symbols-outlined ${activeTab === 'home' ? 'icon-fill' : ''}`}
        >
          home
        </span>
        <span>Home</span>
      </button>

      <button
        onClick={() => setActiveTab('activity')}
        className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-150 w-full text-left font-body-md font-medium ${
          activeTab === 'activity'
            ? 'bg-[#6cf8bb] text-[#00714d] shadow-xs font-semibold'
            : 'text-[#45464d] hover:bg-[#e6e8ea]'
        }`}
      >
        <span 
          className={`material-symbols-outlined ${activeTab === 'activity' ? 'icon-fill' : ''}`}
        >
          receipt_long
        </span>
        <span>Activity</span>
      </button>

      <button
        onClick={() => setActiveTab('insights')}
        className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-150 w-full text-left font-body-md font-medium ${
          activeTab === 'insights'
            ? 'bg-[#6cf8bb] text-[#00714d] shadow-xs font-semibold'
            : 'text-[#45464d] hover:bg-[#e6e8ea]'
        }`}
      >
        <span 
          className={`material-symbols-outlined ${activeTab === 'insights' ? 'icon-fill' : ''}`}
        >
          lightbulb
        </span>
        <span>Insights</span>
      </button>

      <button
        onClick={() => setActiveTab('stats')}
        className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-150 w-full text-left font-body-md font-medium ${
          activeTab === 'stats'
            ? 'bg-[#6cf8bb] text-[#00714d] shadow-xs font-semibold'
            : 'text-[#45464d] hover:bg-[#e6e8ea]'
        }`}
      >
        <span 
          className={`material-symbols-outlined ${activeTab === 'stats' ? 'icon-fill' : ''}`}
        >
          leaderboard
        </span>
        <span>Stats</span>
      </button>

      <button
        onClick={() => setActiveTab('profile')}
        className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-150 w-full text-left font-body-md font-medium ${
          activeTab === 'profile'
            ? 'bg-[#6cf8bb] text-[#00714d] shadow-xs font-semibold'
            : 'text-[#45464d] hover:bg-[#e6e8ea]'
        }`}
      >
        <span 
          className={`material-symbols-outlined ${activeTab === 'profile' ? 'icon-fill' : ''}`}
        >
          person
        </span>
        <span>Profile</span>
      </button>

      {/* Recalculate Foundation card in sidebar */}
      <div className="mt-auto bg-[#f7f9fb] rounded-xl p-4 border border-[#c6c6cd]/40 text-left space-y-2">
        <div className="flex items-center gap-2 text-[#006c49] font-label-md text-[11px] uppercase tracking-wider font-semibold">
          <span className="material-symbols-outlined text-[16px]">verified</span>
          <span>Foundation Active</span>
        </div>
        <p className="font-body-sm text-[13px] text-[#45464d]">
          Safe-to-spend target set. Recalculate anytime as income updates.
        </p>
        <button
          onClick={onOpenOnboarding}
          className="w-full text-center py-2 bg-[#131b2e] hover:bg-[#000000] text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5"
        >
          <span>Update Onboarding</span>
          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
        </button>
      </div>
    </aside>
  );
};
