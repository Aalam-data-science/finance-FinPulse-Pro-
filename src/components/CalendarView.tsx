/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Info, Sparkles } from 'lucide-react';
import { Bill, SavingsGoal, UserProfile } from '../types';

interface CalendarViewProps {
  bills: Bill[];
  savingsGoals: SavingsGoal[];
  profile: UserProfile;
}

export default function CalendarView({ bills, savingsGoals, profile }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 4)); // July 4, 2026

  // State to track clicked/selected day for detailed side view
  const [selectedDay, setSelectedDay] = useState<number | null>(4); // Default select Simulated July 4

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: profile.currency || 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(null);
  };

  // Days calculations
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
  const emptyBoxes = Array.from({ length: firstDayIndex }, (_, i) => i);

  // Helper to format date string to compare with items (YYYY-MM-DD)
  const getDayString = (day: number) => {
    const formattedMonth = (month + 1).toString().padStart(2, '0');
    const formattedDay = day.toString().padStart(2, '0');
    return `${year}-${formattedMonth}-${formattedDay}`;
  };

  // Get items due on specific day
  const getDayItems = (day: number) => {
    const dateStr = getDayString(day);

    const matchingBills = bills.filter(b => b.dueDate === dateStr);
    const matchingGoals = savingsGoals.filter(g => g.deadline === dateStr);

    return { bills: matchingBills, goals: matchingGoals };
  };

  // Selected Day detailed calculations
  const selectedDayItems = selectedDay ? getDayItems(selectedDay) : { bills: [], goals: [] };
  const totalDueSelected = selectedDayItems.bills.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* 1. MAIN INTERACTIVE CALENDAR GRID (8 cols) */}
      <div className="lg:col-span-8 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-zinc-900/60 pb-4 mb-5">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold font-sans text-zinc-300">
              {monthNames[month]} {year}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Days of week header labels */}
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold mb-2">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>

        {/* Days grids */}
        <div className="grid grid-cols-7 gap-1">
          {emptyBoxes.map((_, idx) => (
            <div key={`empty-${idx}`} className="h-16 md:h-20 bg-zinc-950/10 border border-transparent rounded-lg" />
          ))}

          {daysArray.map((day) => {
            const dateStr = getDayString(day);
            const isToday = year === 2026 && month === 6 && day === 4; // Simulated July 4, 2026
            const isSelected = selectedDay === day;

            const { bills: dayBills, goals: dayGoals } = getDayItems(day);
            const hasBills = dayBills.length > 0;
            const hasGoals = dayGoals.length > 0;

            return (
              <div
                key={`day-${day}`}
                onClick={() => setSelectedDay(day)}
                className={`h-16 md:h-20 p-2 rounded-xl border transition-all cursor-pointer select-none flex flex-col justify-between group relative ${
                  isSelected
                    ? 'bg-indigo-600/10 border-indigo-500 shadow-md shadow-indigo-500/5'
                    : isToday
                    ? 'bg-zinc-800 border-zinc-700 shadow-md'
                    : 'bg-zinc-950/30 border-zinc-900/60 hover:bg-zinc-900/30 hover:border-zinc-800'
                }`}
              >
                {/* Visual indicator corner dot */}
                {isToday && (
                  <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" />
                )}

                <span className={`text-[11px] font-mono font-bold ${
                  isSelected ? 'text-indigo-400' : isToday ? 'text-zinc-100' : 'text-zinc-500 group-hover:text-zinc-300'
                }`}>
                  {day}
                </span>

                {/* mini logs in day box */}
                <div className="space-y-0.5">
                  {dayBills.slice(0, 1).map(b => (
                    <div
                      key={b.id}
                      className={`text-[8px] font-bold truncate px-1 rounded-sm ${
                        b.status === 'paid'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-rose-500/10 text-rose-400'
                      }`}
                    >
                      {b.name}
                    </div>
                  ))}
                  {dayGoals.slice(0, 1).map(g => (
                    <div
                      key={g.id}
                      className="text-[8px] font-bold truncate px-1 rounded-sm bg-indigo-500/10 text-indigo-400"
                    >
                      {g.name.substring(0, 10)}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. SIDE HUD: DETAILED SCHEDULE FOR SELECTED DAY (4 cols) */}
      <div className="lg:col-span-4 space-y-5">
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
            <span className="text-xs font-bold font-sans text-zinc-300">
              Schedule: July {selectedDay || 'Select Day'}, 2026
            </span>
            <span className="text-[9px] font-mono text-zinc-500 uppercase">DAY DETAIL</span>
          </div>

          {!selectedDay ? (
            <div className="text-center py-12 text-zinc-500 text-xs">
              Click on any day in the monthly grid to audit upcoming due bills or milestones.
            </div>
          ) : selectedDayItems.bills.length === 0 && selectedDayItems.goals.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 mx-auto mb-2.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-xs text-zinc-400 font-semibold block">Clear Schedule</span>
              <span className="text-[10px] text-zinc-500 mt-1 block">Zero active demands logged on this day.</span>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Bills due list */}
              {selectedDayItems.bills.length > 0 && (
                <div className="space-y-2.5">
                  <span className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                    Liabilities Payments Due
                  </span>
                  {selectedDayItems.bills.map(bill => (
                    <div
                      key={bill.id}
                      className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-900 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="block text-xs font-bold text-zinc-200">{bill.name}</span>
                        <span className={`inline-block text-[8px] font-mono font-semibold px-1.5 rounded mt-1 uppercase ${
                          bill.status === 'paid'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          {bill.status}
                        </span>
                      </div>
                      <span className="text-xs font-bold font-mono text-zinc-100">
                        {formatCurrency(bill.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Goal milestones lists */}
              {selectedDayItems.goals.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-zinc-900/60">
                  <span className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                    Savings Targets Deadlines
                  </span>
                  {selectedDayItems.goals.map(goal => (
                    <div
                      key={goal.id}
                      className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-900 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="block text-xs font-bold text-zinc-200">{goal.name}</span>
                        <span className="block text-[9px] text-indigo-400 font-mono mt-0.5">
                          Target: {formatCurrency(goal.targetAmount)}
                        </span>
                      </div>
                      <div className="p-1.5 rounded-lg bg-zinc-900 text-indigo-400 border border-zinc-850 shrink-0">
                        <Info className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Aggregates details */}
              {totalDueSelected > 0 && (
                <div className="border-t border-zinc-900/60 pt-3.5 flex justify-between items-center font-bold text-xs">
                  <span className="text-zinc-400 font-medium">Consolidated Liquidity Demanded</span>
                  <span className="text-rose-400 font-mono">{formatCurrency(totalDueSelected)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Advisory Tips banner */}
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5 flex items-start gap-4">
          <div className="p-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-xl shrink-0">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          </div>
          <div>
            <span className="block text-xs font-bold font-sans text-zinc-200">Payment Due Dates HUD</span>
            <p className="text-[10px] text-zinc-500 leading-relaxed font-sans mt-0.5">
              Ensure you settle liabilities auto-debit payments 24 hours prior to deadline parameters to maintain excellent tier credit ratings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
