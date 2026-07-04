/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Plus, Bell, Sun, Moon, Calendar, HelpCircle, Activity } from 'lucide-react';
import { ActivePage, UserProfile } from '../types';

interface HeaderProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  profile: UserProfile;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  onSearchClick: () => void;
  onQuickAddClick: () => void;
  unreadNotifications: number;
}

export default function Header({
  activePage,
  setActivePage,
  profile,
  theme,
  setTheme,
  onSearchClick,
  onQuickAddClick,
  unreadNotifications,
}: HeaderProps) {
  const getPageTitleAndDesc = () => {
    switch (activePage) {
      case 'dashboard':
        return {
          title: 'Financial Command Center',
          desc: 'Real-time liquidity, assets performance, and balance sheet telemetry.',
        };
      case 'income':
        return {
          title: 'Income Streams',
          desc: 'Monitor, filter, and audit top-line cash flows and consulting contracts.',
        };
      case 'expenses':
        return {
          title: 'Expenses Ledger',
          desc: 'Discretionary spend audits, automated categorization, and burn rate monitoring.',
        };
      case 'budgets':
        return {
          title: 'Budgets & Safeguards',
          desc: 'Configure category threshold spending ceilings and smart optimization tips.',
        };
      case 'savings':
        return {
          title: 'Capital Reserves & Goals',
          desc: 'Target tracking, savings targets acceleration, and wealth multipliers.',
        };
      case 'investments':
        return {
          title: 'Assets Portfolio & Debt',
          desc: 'Equities, crypto holdings, physical real estate, and liabilities amortizations.',
        };
      case 'networth':
        return {
          title: 'Cash Flow & Net Worth',
          desc: 'Comprehensive balance sheet consolidation, debt ratios, and financial health telemetry.',
        };
      case 'reports':
        return {
          title: 'Compliance Reports & Exports',
          desc: 'Generate printable monthly summaries, export clean CSV ledgers, or audit annual tax brackets.',
        };
      case 'analytics':
        return {
          title: 'Intelligence & Analytics',
          desc: 'Advanced trend lines, cash flow momentum charts, and category concentration analytics.',
        };
      case 'calendar':
        return {
          title: 'Financial Calendar & Timelines',
          desc: 'Chronological timeline of upcoming liabilities auto-debits, paydays, and goal milestones.',
        };
      case 'notifications':
        return {
          title: 'System Logs & Alerts',
          desc: 'Warning parameters, exceeded budget triggers, and intelligent portfolio alerts.',
        };
      case 'settings':
        return {
          title: 'System Preferences',
          desc: 'Adjust baseline variables, reset cache storage, or re-seed enterprise mock telemetry.',
        };
      default:
        return { title: 'Apex Wealth', desc: 'Enterprise Personal Finance System' };
    }
  };

  const { title, desc } = getPageTitleAndDesc();

  // Get current date string formatted elegantly
  const formatDate = () => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <header className="h-20 border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Page Title Section */}
      <div className="hidden sm:block">
        <h1 className="text-lg font-bold font-sans text-zinc-100 tracking-tight leading-none">
          {title}
        </h1>
        <p className="text-[11px] text-zinc-500 font-sans tracking-tight mt-1 truncate max-w-md">
          {desc}
        </p>
      </div>

      {/* Mini brand name on mobile only */}
      <div className="sm:hidden flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white font-mono">
          A
        </div>
        <span className="text-xs font-bold text-zinc-200 tracking-wider">APEX</span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3.5">
        {/* Search Input trigger */}
        <button
          onClick={onSearchClick}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/80 transition-all text-xs font-sans max-w-[160px] md:max-w-xs w-32 md:w-48"
        >
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate text-left flex-1 select-none">Global search...</span>
          <span className="hidden md:inline-block px-1 py-0.5 rounded text-[8px] bg-zinc-800 border border-zinc-700 font-mono">
            ⌘K
          </span>
        </button>

        {/* Quick Add Button */}
        <button
          onClick={onQuickAddClick}
          className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all border border-indigo-500/30 shadow-md shadow-indigo-600/10 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Quick Add</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-1.5 text-zinc-400 hover:text-zinc-200 rounded-lg border border-zinc-900 hover:bg-zinc-900 transition-all"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* Notification Bell */}
        <button
          onClick={() => setActivePage('notifications')}
          className="p-1.5 text-zinc-400 hover:text-zinc-200 rounded-lg border border-zinc-900 hover:bg-zinc-900 relative transition-all"
        >
          <Bell className="w-4 h-4" />
          {unreadNotifications > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          )}
        </button>

        {/* Vertical divider */}
        <div className="h-6 w-[1px] bg-zinc-900" />

        {/* Date / Time HUD */}
        <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-lg border border-zinc-900 bg-zinc-950/20 text-[10px] text-zinc-400 font-mono font-medium">
          <Calendar className="w-3 h-3 text-indigo-400" />
          <span>{formatDate()}</span>
        </div>

        {/* Profile Avatar trigger */}
        <button
          onClick={() => setActivePage('settings')}
          className="w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-zinc-850 hover:border-indigo-500 transition-all cursor-pointer"
        >
          <img
            src={profile.avatar}
            alt="Profile Avatar"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </button>
      </div>
    </header>
  );
}
