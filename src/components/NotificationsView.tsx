/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Bell, Info, AlertTriangle, CheckCircle, Trash2, ShieldAlert } from 'lucide-react';
import { Notification } from '../types';

interface NotificationsViewProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onClearNotifications: () => void;
}

export default function NotificationsView({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onClearNotifications,
}: NotificationsViewProps) {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Control HUD row */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div>
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">System Telemetry Log</span>
          <span className="text-xs text-zinc-400 mt-1 block font-medium">
            Review threshold breaches, bill deadlines triggers, and goal accomplishments logs.
          </span>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllRead}
              className="flex-1 sm:flex-none text-xs font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-600/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer"
            >
              Mark All Read
            </button>
          )}
          {notifications.length > 0 && (
            <button
              onClick={onClearNotifications}
              className="flex-1 sm:flex-none text-xs font-bold text-zinc-400 hover:text-rose-400 bg-zinc-800 hover:bg-zinc-700/60 border border-zinc-700 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer"
            >
              Flush Logs
            </button>
          )}
        </div>
      </div>

      {/* Main notifications log list */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
          <span className="text-xs font-bold font-sans text-zinc-300 flex items-center gap-1.5">
            <Bell className="w-4 h-4 text-zinc-400" />
            <span>Active Logs ({notifications.length})</span>
          </span>
          <span className="text-[9px] font-mono text-zinc-500">AUDITED Telemetry</span>
        </div>

        {notifications.length === 0 ? (
          <div className="text-center py-16 bg-zinc-950/20 rounded-xl border border-zinc-900/40">
            <ShieldAlert className="w-8 h-8 text-zinc-650 mx-auto mb-2" />
            <p className="text-xs text-zinc-400 font-semibold">System Logs Clean</p>
            <p className="text-[10px] text-zinc-500 mt-1">Zero notifications currently logged.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((not) => (
              <div
                key={not.id}
                onClick={() => !not.read && onMarkRead(not.id)}
                className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-4 cursor-pointer relative ${
                  not.read
                    ? 'bg-zinc-950/20 border-zinc-900/40 opacity-70 hover:opacity-100'
                    : 'bg-zinc-950/60 border-zinc-850 hover:border-zinc-800 shadow-md shadow-zinc-950/40'
                }`}
              >
                {/* Unread circle dot */}
                {!not.read && (
                  <div className="absolute top-4 left-3.5 w-1.5 h-1.5 rounded-full bg-indigo-500" />
                )}

                <div className="flex gap-3.5 pl-3">
                  <div className="shrink-0 mt-0.5">
                    {not.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                    {not.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                    {not.type === 'info' && <Info className="w-4 h-4 text-sky-400" />}
                    {not.type === 'alert' && <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-zinc-200">
                      {not.title}
                    </span>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed font-sans max-w-2xl">
                      {not.message}
                    </p>
                    <span className="block text-[9px] text-zinc-500 font-mono mt-2">
                      {new Date(not.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>

                {!not.read && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onMarkRead(not.id);
                    }}
                    className="text-[9px] font-mono font-bold text-indigo-400 hover:text-white bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded shrink-0"
                  >
                    Acknowledge
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
