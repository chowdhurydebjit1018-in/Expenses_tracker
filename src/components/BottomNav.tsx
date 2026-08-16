import React from 'react';
import { NavigationTab } from '../types';

interface BottomNavProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  if (activeTab === 'onboarding') return null;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-[#ffffff] border-t border-[#c6c6cd]/50 shadow-lg rounded-t-xl py-2 px-3">
      <div className="flex justify-around items-center">
        {/* Home */}
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-full transition-all duration-150 ${
            activeTab === 'home'
              ? 'bg-[#6cf8bb] text-[#00714d] font-bold shadow-xs scale-105'
              : 'text-[#45464d] hover:bg-[#eceef0]'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[22px] ${activeTab === 'home' ? 'icon-fill' : ''}`}
          >
            home
          </span>
          <span className="font-label-md text-[10px] mt-0.5">Home</span>
        </button>

        {/* Activity / Stats */}
        <button
          onClick={() => setActiveTab('activity')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-full transition-all duration-150 ${
            activeTab === 'activity' || activeTab === 'stats'
              ? 'bg-[#6cf8bb] text-[#00714d] font-bold shadow-xs scale-105'
              : 'text-[#45464d] hover:bg-[#eceef0]'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[22px] ${activeTab === 'activity' || activeTab === 'stats' ? 'icon-fill' : ''}`}
          >
            receipt_long
          </span>
          <span className="font-label-md text-[10px] mt-0.5">Activity</span>
        </button>

        {/* Insights */}
        <button
          onClick={() => setActiveTab('insights')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-full transition-all duration-150 ${
            activeTab === 'insights'
              ? 'bg-[#6cf8bb] text-[#00714d] font-bold shadow-xs scale-105'
              : 'text-[#45464d] hover:bg-[#eceef0]'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[22px] ${activeTab === 'insights' ? 'icon-fill' : ''}`}
          >
            lightbulb
          </span>
          <span className="font-label-md text-[10px] mt-0.5">Insights</span>
        </button>

        {/* Profile */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-full transition-all duration-150 ${
            activeTab === 'profile'
              ? 'bg-[#6cf8bb] text-[#00714d] font-bold shadow-xs scale-105'
              : 'text-[#45464d] hover:bg-[#eceef0]'
          }`}
        >
          <span 
            className={`material-symbols-outlined text-[22px] ${activeTab === 'profile' ? 'icon-fill' : ''}`}
          >
            person
          </span>
          <span className="font-label-md text-[10px] mt-0.5">Profile</span>
        </button>
      </div>
    </nav>
  );
};
