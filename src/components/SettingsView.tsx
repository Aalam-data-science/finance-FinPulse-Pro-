/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Settings, ShieldCheck, Sparkles, User, RefreshCw, Trash2, KeyRound } from 'lucide-react';
import { UserProfile, AppSettings } from '../types';

interface SettingsViewProps {
  profile: UserProfile;
  settings: AppSettings;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onUpdateSettings: (updated: Partial<AppSettings>) => void;
  onResetData: (forceSeeded: boolean) => void;
  addToast: (msg: string, type: 'success' | 'warning' | 'info' | 'error') => void;
}

export default function SettingsView({
  profile,
  settings,
  onUpdateProfile,
  onUpdateSettings,
  onResetData,
  addToast,
}: SettingsViewProps) {
  // Local states for inputs
  const [profileName, setProfileName] = useState(profile.name);
  const [profileEmail, setProfileEmail] = useState(profile.email);
  const [profileOcc, setProfileOcc] = useState(profile.occupation);
  const [profileComp, setProfileComp] = useState(profile.company);
  const [profileSalaryGoal, setProfileSalaryGoal] = useState(profile.monthlySalaryGoal.toString());
  const [profileSavingGoal, setProfileSavingGoal] = useState(profile.monthlySavingGoal.toString());
  const [profileCurrency, setProfileCurrency] = useState(profile.currency);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    const sal = parseFloat(profileSalaryGoal);
    const sav = parseFloat(profileSavingGoal);

    onUpdateProfile({
      name: profileName,
      email: profileEmail,
      occupation: profileOcc,
      company: profileComp,
      monthlySalaryGoal: isNaN(sal) ? 12000 : sal,
      monthlySavingGoal: isNaN(sav) ? 4000 : sav,
      currency: profileCurrency,
    });

    addToast('Profile telemetry parameters updated successfully.', 'success');
  };

  const handleToggleMFA = () => {
    onUpdateSettings({ mfaEnabled: !settings.mfaEnabled });
    addToast(`Multi-Factor Authentication ${!settings.mfaEnabled ? 'activated' : 'deactivated'}.`, 'info');
  };

  const handleToggleCompact = () => {
    onUpdateSettings({ compactMode: !settings.compactMode });
    addToast(`Compact spacing index toggled.`, 'info');
  };

  const handleTriggerReSeed = () => {
    if (window.confirm('Re-seed sovereign ledger with initial mock transaction telemetry? This overwrites current session parameters.')) {
      onResetData(true);
      addToast('Enterprise-grade mock data seeded successfully. Refreshing balance sheet...', 'success');
    }
  };

  const handleTriggerWipe = () => {
    if (window.confirm('Wipe ALL database state? This cannot be undone.')) {
      onResetData(false);
      addToast('Client database state wiped.', 'warning');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Columns (8): Profile Settings Forms */}
      <div className="lg:col-span-8 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
        <div className="flex items-center gap-2 border-b border-zinc-900/60 pb-3 mb-5">
          <User className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-bold font-sans text-zinc-300">Auditable Profile Parameters</span>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4 text-zinc-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                Sovereign Email Address
              </label>
              <input
                type="email"
                required
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                Occupation Title
              </label>
              <input
                type="text"
                value={profileOcc}
                onChange={(e) => setProfileOcc(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                Corporate Association
              </label>
              <input
                type="text"
                value={profileComp}
                onChange={(e) => setProfileComp(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                Monthly Inflow Goal ($)
              </label>
              <input
                type="number"
                value={profileSalaryGoal}
                onChange={(e) => setProfileSalaryGoal(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                Monthly Savings Goal ($)
              </label>
              <input
                type="number"
                value={profileSavingGoal}
                onChange={(e) => setProfileSavingGoal(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                Currency Base
              </label>
              <select
                value={profileCurrency}
                onChange={(e) => setProfileCurrency(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-300 focus:outline-none cursor-pointer"
              >
                <option value="USD">USD ($) - US Dollar</option>
                <option value="EUR">EUR (€) - Euro Union</option>
                <option value="GBP">GBP (£) - British Pound</option>
                <option value="JPY">JPY (¥) - Japanese Yen</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end pt-3">
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg border border-indigo-500/30 transition-all cursor-pointer shadow-md shadow-indigo-600/15"
            >
              Save Profile Telemetry
            </button>
          </div>
        </form>
      </div>

      {/* Right Columns (4): Security & System Actions */}
      <div className="lg:col-span-4 space-y-6">
        {/* Security Controls */}
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center gap-2 border-b border-zinc-900/60 pb-3 mb-4">
            <KeyRound className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold font-sans text-zinc-300">Security HUD Parameters</span>
          </div>

          <div className="space-y-4">
            {/* MFA toggle */}
            <div className="flex items-center justify-between p-2.5 rounded bg-zinc-950/40 border border-zinc-900 text-xs">
              <div>
                <span className="text-zinc-300 font-semibold block">Multi-Factor MFA Shield</span>
                <span className="text-[9px] text-zinc-500 font-mono mt-0.5">Biometric isolations</span>
              </div>
              <button
                type="button"
                onClick={handleToggleMFA}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors ${
                  settings.mfaEnabled ? 'bg-indigo-600' : 'bg-zinc-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  settings.mfaEnabled ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Compact mode toggle */}
            <div className="flex items-center justify-between p-2.5 rounded bg-zinc-950/40 border border-zinc-900 text-xs">
              <div>
                <span className="text-zinc-300 font-semibold block">Compact Density Index</span>
                <span className="text-[9px] text-zinc-500 font-mono mt-0.5">Dense visual spacings</span>
              </div>
              <button
                type="button"
                onClick={handleToggleCompact}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors ${
                  settings.compactMode ? 'bg-indigo-600' : 'bg-zinc-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  settings.compactMode ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* System Administration (Wipe, Re-seed) */}
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center gap-2 border-b border-zinc-900/60 pb-3 mb-4">
            <Settings className="w-4 h-4 text-zinc-400" />
            <span className="text-xs font-bold font-sans text-zinc-300">System Administration</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <button
              type="button"
              onClick={handleTriggerReSeed}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-600 rounded-lg border border-emerald-500/20 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset & Re-Seed Database</span>
            </button>

            <button
              type="button"
              onClick={handleTriggerWipe}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-rose-400 hover:text-white bg-rose-500/10 hover:bg-rose-600 rounded-lg border border-rose-500/20 transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Wipe Sovereign Database</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
