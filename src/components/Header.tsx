import React from 'react';
import { NavigationTab } from '../types';

interface HeaderProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  isPrivacyLocked: boolean;
  setIsPrivacyLocked: (locked: boolean | ((prev: boolean) => boolean)) => void;
  onOpenOnboarding: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isPrivacyLocked,
  setIsPrivacyLocked,
  onOpenOnboarding
}) => {
  return (
    <header className="bg-[#f7f9fb] w-full top-0 sticky shadow-sm z-40 transition-opacity duration-200 border-b border-[#e0e3e5]/40">
      <div className="flex justify-between items-center px-4 md:px-12 py-2 w-full max-w-[1440px] mx-auto h-16">
        {/* Brand & Avatar */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setActiveTab('profile')}
            className="w-10 h-10 rounded-full overflow-hidden border border-[#c6c6cd]/40 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            title="View Profile"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEAYxcx-jolNlawjFVAyQDSVWpscAR0bZXFcKiIYpDmAtsqtmlfQ7Ip7d7tdooryuydOzDOWMylWxKR9dQiZBZWeb0LkOue7TJ-HeaiLcJEszPsC7AqiD_bOCAbr_CkIHKGXUuyCEWb1kSVc7wxsG5vPobv4DhGDzthw4nCEM2tV3uuhIXGAjgZQbPAzATWznpwTMg6b5-FzpWa7o2RRj-qgoEV0BW4kuVjsHSM_aPnAgbEslRadt73g"
              alt="Alexander Vance Executive Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <button 
            onClick={() => setActiveTab('home')}
            className="font-headline-sm text-[20px] font-semibold text-[#000000] hover:opacity-90 text-left"
          >
            Sovereign Financial
          </button>
        </div>

        {/* Desktop Header Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => setActiveTab('home')}
            className={`font-label-md text-[12px] uppercase tracking-wider transition-all duration-200 flex items-center gap-2 py-1 ${
              activeTab === 'home'
                ? 'text-[#000000] font-bold border-b-2 border-[#000000]'
                : 'text-[#45464d] hover:text-[#000000]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">home</span> Home
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`font-label-md text-[12px] uppercase tracking-wider transition-all duration-200 flex items-center gap-2 py-1 ${
              activeTab === 'activity'
                ? 'text-[#000000] font-bold border-b-2 border-[#000000]'
                : 'text-[#45464d] hover:text-[#000000]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">receipt_long</span> Activity
          </button>
          <button
            onClick={() => setActiveTab('insights')}
            className={`font-label-md text-[12px] uppercase tracking-wider transition-all duration-200 flex items-center gap-2 py-1 ${
              activeTab === 'insights'
                ? 'text-[#000000] font-bold border-b-2 border-[#000000]'
                : 'text-[#45464d] hover:text-[#000000]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">lightbulb</span> Insights
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`font-label-md text-[12px] uppercase tracking-wider transition-all duration-200 flex items-center gap-2 py-1 ${
              activeTab === 'stats'
                ? 'text-[#000000] font-bold border-b-2 border-[#000000]'
                : 'text-[#45464d] hover:text-[#000000]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">leaderboard</span> Stats
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`font-label-md text-[12px] uppercase tracking-wider transition-all duration-200 flex items-center gap-2 py-1 ${
              activeTab === 'profile'
                ? 'text-[#000000] font-bold border-b-2 border-[#000000]'
                : 'text-[#45464d] hover:text-[#000000]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">person</span> Profile
          </button>
        </nav>

        {/* Actions Right (Onboarding setup & Lock Toggle) */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenOnboarding}
            className="hidden sm:flex items-center gap-1 text-[12px] font-label-md bg-[#eceef0] hover:bg-[#e0e3e5] text-[#191c1e] px-3 py-1.5 rounded-lg transition-colors"
            title="Recalculate budget foundation"
          >
            <span className="material-symbols-outlined text-[16px]">tune</span>
            <span>Foundation</span>
          </button>

          <button
            onClick={() => setIsPrivacyLocked((prev) => !prev)}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 ${
              isPrivacyLocked
                ? 'bg-[#131b2e] text-[#ffffff] shadow-sm'
                : 'text-[#45464d] hover:bg-[#e0e3e5]/60'
            }`}
            title={isPrivacyLocked ? "Unlock balances" : "Hide sensitive numbers"}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isPrivacyLocked ? 'lock' : 'lock_open'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
