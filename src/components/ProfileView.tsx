import React from 'react';
import { OnboardingState } from '../types';

interface ProfileViewProps {
  onboardingState: OnboardingState;
  isPrivacyLocked: boolean;
  setIsPrivacyLocked: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenOnboarding: () => void;
  onResetData: () => void;
  onLoadDemoProfile?: (type: 'student' | 'young_professional' | 'high_income') => void;
  onExitDemo?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  onboardingState,
  isPrivacyLocked,
  setIsPrivacyLocked,
  onOpenOnboarding,
  onResetData,
  onLoadDemoProfile,
  onExitDemo
}) => {
  return (
    <main className="w-full max-w-4xl mx-auto px-4 md:px-12 py-8 pb-32">
      <div className="mb-8">
        <h2 className="font-headline-lg text-[28px] md:text-[32px] font-semibold text-[#000000] mb-1">
          Account & Private Security
        </h2>
        <p className="font-body-md text-[#45464d]">
          Manage confidentiality settings, budget baselines, and security configurations.
        </p>
      </div>

      <div className="bg-[#ffffff] rounded-xl shadow-level-1 border border-[#c6c6cd]/30 divide-y divide-[#e0e3e5] overflow-hidden">
        {/* Profile Card */}
        <div className="p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#006c49] flex-shrink-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEAYxcx-jolNlawjFVAyQDSVWpscAR0bZXFcKiIYpDmAtsqtmlfQ7Ip7d7tdooryuydOzDOWMylWxKR9dQiZBZWeb0LkOue7TJ-HeaiLcJEszPsC7AqiD_bOCAbr_CkIHKGXUuyCEWb1kSVc7wxsG5vPobv4DhGDzthw4nCEM2tV3uuhIXGAjgZQbPAzATWznpwTMg6b5-FzpWa7o2RRj-qgoEV0BW4kuVjsHSM_aPnAgbEslRadt73g"
              alt="Alexander Vance Executive Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-headline-sm text-[20px] font-semibold text-[#000000]">
              {onboardingState.fullName || 'Alexander Vance'}
            </h3>
            <p className="font-body-sm text-[#45464d]">
              Sovereign Sovereign Wealth Client • Private Tier
            </p>
            <div className="inline-flex items-center gap-1.5 mt-1 bg-[#6cf8bb]/40 text-[#00714d] px-2.5 py-0.5 rounded-full font-label-md text-[11px] font-bold">
              <span className="material-symbols-outlined text-[14px]">verified_user</span>
              <span>Encrypted Account</span>
            </div>
          </div>
        </div>

        {/* Foundation Settings */}
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-body-md font-semibold text-[#191c1e]">
              Monthly Foundation Baseline
            </h4>
            <p className="font-body-sm text-[#45464d]">
              Current Income Baseline: {new Intl.NumberFormat(navigator.language || 'en-US', {
                style: 'currency',
                currency: onboardingState.currency || 'USD',
                minimumFractionDigits: 0
              }).format(onboardingState.monthlyIncome)}/mo
            </p>
          </div>
          <button
            onClick={onOpenOnboarding}
            className="px-4 py-2 bg-[#131b2e] hover:bg-[#000000] text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">tune</span>
            <span>Recalculate Foundation</span>
          </button>
        </div>

        {/* Privacy Lock Toggle */}
        <div className="p-6 flex items-center justify-between">
          <div>
            <h4 className="font-body-md font-semibold text-[#191c1e]">
              Privacy Lock (Mask Balances)
            </h4>
            <p className="font-body-sm text-[#45464d]">
              Hide sensitive net worth and transaction figures across screen views.
            </p>
          </div>
          <button
            onClick={() => setIsPrivacyLocked((prev) => !prev)}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
              isPrivacyLocked ? 'bg-[#006c49]' : 'bg-[#c6c6cd]'
            }`}
          >
            <div
              className={`w-5 h-5 bg-[#ffffff] rounded-full absolute top-0.5 transition-transform ${
                isPrivacyLocked ? 'left-6.5' : 'left-0.5'
              }`}
            />
          </button>
        </div>

        {/* Export Data */}
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-body-md font-semibold text-[#191c1e]">
              Export Financial Activity
            </h4>
            <p className="font-body-sm text-[#45464d]">
              Download encrypted PDF/CSV statement for tax and wealth records.
            </p>
          </div>
          <button
            onClick={() => alert("Financial statement export generated! Downloading statement_oct_2023.csv...")}
            className="px-4 py-2 border border-[#c6c6cd] hover:bg-[#eceef0] text-[#191c1e] rounded-lg font-label-md text-[12px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>Export Statement</span>
          </button>
        </div>

        {/* Developer / Demo Controls */}
        <div className="p-6 bg-[#f7f9fb]">
          <div className="mb-4">
            <div className="flex items-center gap-2 text-[#45464d] font-label-md text-[11px] uppercase tracking-wider font-semibold mb-1">
              <span className="material-symbols-outlined text-[16px]">code</span>
              <span>Developer / Demo Controls</span>
            </div>
            <p className="font-body-sm text-[#45464d]">
              Tools for testing onboarding flows and verifying intelligence states. These controls are normally hidden in production.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            {onLoadDemoProfile && (
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <button
                  onClick={() => onLoadDemoProfile('student')}
                  className="px-4 py-2 border border-[#c6c6cd] hover:bg-[#eceef0] text-[#191c1e] rounded-lg font-label-md text-[12px] font-medium transition-colors cursor-pointer"
                >
                  Load Student
                </button>
                <button
                  onClick={() => onLoadDemoProfile('young_professional')}
                  className="px-4 py-2 border border-[#c6c6cd] hover:bg-[#eceef0] text-[#191c1e] rounded-lg font-label-md text-[12px] font-medium transition-colors cursor-pointer"
                >
                  Load Professional
                </button>
                <button
                  onClick={() => onLoadDemoProfile('high_income')}
                  className="px-4 py-2 border border-[#c6c6cd] hover:bg-[#eceef0] text-[#191c1e] rounded-lg font-label-md text-[12px] font-medium transition-colors cursor-pointer"
                >
                  Load Executive
                </button>
              </div>
            )}
            <div className="hidden sm:block w-px h-8 bg-[#e0e3e5] mx-2" />
            <button
              onClick={onResetData}
              className="px-4 py-2 bg-[#ffdad6] hover:bg-[#ba1a1a] text-[#93000a] hover:text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0 w-full sm:w-auto mt-2 sm:mt-0"
            >
              <span className="material-symbols-outlined text-[16px]">delete_forever</span>
              <span>Reset Demo</span>
            </button>
            {onExitDemo && (
              <button
                onClick={onExitDemo}
                className="px-4 py-2 bg-[#131b2e] hover:bg-[#000000] text-[#ffffff] rounded-lg font-label-md text-[12px] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0 w-full sm:w-auto mt-2 sm:mt-0"
              >
                <span className="material-symbols-outlined text-[16px]">logout</span>
                <span>Exit Demo</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
