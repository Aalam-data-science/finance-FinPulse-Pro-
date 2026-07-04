/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  LayoutDashboard,
  ArrowUpRight,
  ArrowDownLeft,
  PieChart,
  Target,
  LineChart,
  TrendingUp,
  FileSpreadsheet,
  CalendarDays,
  Bell,
  Settings,
  User,
  Menu,
  X,
  TrendingDown,
  Activity,
  ShieldCheck,
} from 'lucide-react';
import { ActivePage } from '../types';

interface SidebarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  unreadNotifications: number;
}

export default function Sidebar({
  activePage,
  setActivePage,
  isOpen,
  setIsOpen,
  unreadNotifications,
}: SidebarProps) {
  const menuGroups = [
    {
      title: 'Core Workspace',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'analytics', label: 'Analytics Insights', icon: LineChart },
        { id: 'calendar', label: 'Financial Calendar', icon: CalendarDays },
      ],
    },
    {
      title: 'Ledgers',
      items: [
        { id: 'income', label: 'Income streams', icon: ArrowUpRight, color: 'text-emerald-400' },
        { id: 'expenses', label: 'Expenses ledger', icon: ArrowDownLeft, color: 'text-rose-400' },
        { id: 'budgets', label: 'Budgets & Limits', icon: PieChart },
      ],
    },
    {
      title: 'Balance Sheet',
      items: [
        { id: 'savings', label: 'Savings & Goals', icon: Target },
        { id: 'investments', label: 'Investments & Debt', icon: TrendingUp },
        { id: 'networth', label: 'Cash Flow & Net Worth', icon: Activity },
      ],
    },
    {
      title: 'Intelligence & Management',
      items: [
        { id: 'reports', label: 'Reports & Export', icon: FileSpreadsheet },
        { id: 'notifications', label: 'System Alerts', icon: Bell, badge: unreadNotifications },
        { id: 'settings', label: 'System Settings', icon: Settings },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Wrapper */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-zinc-950/80 border-r border-zinc-900 backdrop-blur-xl transition-transform duration-300 ease-out transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:static`}
      >
        {/* Sidebar Header Brand */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-zinc-900/60">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-500 to-teal-400 p-[1.5px] shadow-lg shadow-indigo-500/20">
              <div className="flex items-center justify-center w-full h-full bg-zinc-950 rounded-[7px]">
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
              </div>
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight text-zinc-50 font-sans">
                APEX WEALTH
              </span>
              <span className="block text-[10px] tracking-widest text-indigo-400 font-mono font-medium -mt-0.5">
                ENTERPRISE
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-zinc-400 rounded-lg hover:text-zinc-200 hover:bg-zinc-900 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-7 scrollbar-thin">
          {menuGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1.5">
              <span className="block px-3 text-[10px] font-bold tracking-wider text-zinc-600 font-mono uppercase">
                {group.title}
              </span>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActivePage(item.id as ActivePage);
                        setIsOpen(false); // Close mobile menu
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium font-sans transition-all duration-200 group relative ${
                        isActive
                          ? 'text-zinc-50 bg-zinc-900/80 border border-zinc-800/80 shadow-md shadow-zinc-950/40 font-semibold'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 border border-transparent'
                      }`}
                    >
                      {/* Left Hover Active Indicator */}
                      {isActive && (
                        <div className="absolute left-1.5 top-2 bottom-2 w-[3px] bg-indigo-500 rounded-full" />
                      )}

                      <div className="flex items-center gap-3 pl-1.5">
                        <Icon
                          className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${
                            item.color || (isActive ? 'text-indigo-400' : 'text-zinc-500 group-hover:text-zinc-300')
                          }`}
                        />
                        <span>{item.label}</span>
                      </div>

                      {/* Optional Badge */}
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="flex items-center justify-center min-w-4 h-4 px-1 text-[9px] font-mono font-bold text-indigo-100 bg-indigo-600 rounded-full animate-pulse">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer info */}
        <div className="p-4 border-t border-zinc-900/60 bg-zinc-950/20">
          <div className="flex items-center gap-3 p-2 bg-zinc-900/40 rounded-xl border border-zinc-900">
            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                alt="Profile avatar"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-zinc-200 truncate">
                Alex Mercer
              </span>
              <span className="block text-[9px] text-zinc-500 font-mono truncate">
                Stripe Lead Architect
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
