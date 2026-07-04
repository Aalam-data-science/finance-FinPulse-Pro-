/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { PieChart, Plus, Trash2, Edit3, ShieldAlert, Sparkles, AlertTriangle, CheckCircle } from 'lucide-react';
import { Budget, Expense, ExpenseCategory, UserProfile } from '../types';

interface BudgetViewProps {
  budgets: Budget[];
  expenses: Expense[];
  profile: UserProfile;
  onUpdateBudgetLimit: (id: string, limit: number) => void;
  onAddBudget: (budget: Omit<Budget, 'id'>) => void;
}

export default function BudgetView({
  budgets,
  expenses,
  profile,
  onUpdateBudgetLimit,
  onAddBudget,
}: BudgetViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingLimit, setEditingLimit] = useState('');
  
  // Quick add state
  const [isAdding, setIsAdding] = useState(false);
  const [newCategory, setNewCategory] = useState<ExpenseCategory>('Food');
  const [newLimit, setNewLimit] = useState('');

  const categories: ExpenseCategory[] = [
    'Food',
    'Travel',
    'Medical',
    'Shopping',
    'Entertainment',
    'Education',
    'Bills',
    'Fuel',
    'Investment',
    'Others',
  ];

  // Calculate actual spent dynamically based on expenses
  const getActualSpentForCategory = (cat: string) => {
    if (cat === 'Total') {
      return expenses.reduce((sum, e) => sum + e.amount, 0);
    }
    return expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: profile.currency || 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleEditClick = (b: Budget) => {
    setEditingId(b.id);
    setEditingLimit(b.limit.toString());
  };

  const handleSaveEdit = (id: string) => {
    const limit = parseFloat(editingLimit);
    if (!isNaN(limit) && limit >= 0) {
      onUpdateBudgetLimit(id, limit);
    }
    setEditingId(null);
  };

  const handleCreateBudget = (e: FormEvent) => {
    e.preventDefault();
    const limit = parseFloat(newLimit);
    if (isNaN(limit) || limit <= 0) return;

    // Check if budget already exists for category
    const exists = budgets.find((b) => b.category === newCategory);
    if (exists) {
      onUpdateBudgetLimit(exists.id, limit);
    } else {
      onAddBudget({
        category: newCategory,
        limit,
        spent: 0,
        period: 'monthly',
      });
    }

    setIsAdding(false);
    setNewLimit('');
  };

  // Generate intelligent suggestions & warnings based on actual spending
  const getSuggestionsAndWarnings = () => {
    const warnings: { title: string; desc: string; type: 'warning' | 'alert' | 'success' }[] = [];
    const suggestions: string[] = [];

    budgets.forEach((b) => {
      const actual = getActualSpentForCategory(b.category);
      const ratio = b.limit > 0 ? (actual / b.limit) * 100 : 0;

      if (ratio > 100) {
        warnings.push({
          title: `Over Budget: ${b.category}`,
          desc: `You have exceeded your ${b.category} budget of ${formatCurrency(b.limit)} by ${formatCurrency(actual - b.limit)} (+${(ratio - 100).toFixed(0)}%).`,
          type: 'alert',
        });
        suggestions.push(
          `Increase ${b.category} allocation by ${formatCurrency((actual - b.limit) * 1.1)} next month, or freeze discretionary purchases in this category immediately.`
        );
      } else if (ratio >= 85) {
        warnings.push({
          title: `Approaching Limit: ${b.category}`,
          desc: `Your ${b.category} spending is at ${ratio.toFixed(0)}% of your limit (${formatCurrency(actual)} / ${formatCurrency(b.limit)}).`,
          type: 'warning',
        });
        suggestions.push(
          `Shift remaining $${(b.limit - actual).toFixed(0)} of ${b.category} buffer to essential bills only.`
        );
      } else if (ratio < 40 && b.limit > 500 && actual > 0) {
        warnings.push({
          title: `Efficient Margin: ${b.category}`,
          desc: `You've utilized only ${ratio.toFixed(0)}% of your $${b.limit} limit so far. Great work.`,
          type: 'success',
        });
        suggestions.push(
          `Arbitrage opportunity: Since you are spending less in ${b.category}, reduce this budget limit by ${formatCurrency(b.limit * 0.2)} and divert the unlocked capital into stocks or yield products.`
        );
      }
    });

    if (warnings.length === 0) {
      warnings.push({
        title: 'Perfect Budget Discipline',
        desc: 'All categories are pacing safely within designated limits. Excellent operational discipline.',
        type: 'success',
      });
    }

    if (suggestions.length === 0) {
      suggestions.push('Keep tracking your daily transactions. Re-seed mock data in settings to test limits warnings.');
    }

    return { warnings, suggestions };
  };

  const { warnings, suggestions } = getSuggestionsAndWarnings();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* 1. LEFT SIDE: BUDGET DETAILS & PROGRESS BARS */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-5">
            <span className="text-xs font-bold font-sans text-zinc-300">
              Active Threshold Limit Framework
            </span>
            <button
              onClick={() => setIsAdding(true)}
              className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-indigo-400 hover:text-white bg-indigo-500/10 hover:bg-indigo-600 rounded-lg border border-indigo-500/20 transition-all cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Configure Threshold</span>
            </button>
          </div>

          {/* Quick budget add inline */}
          {isAdding && (
            <form onSubmit={handleCreateBudget} className="p-4 bg-zinc-950/60 border border-zinc-850 rounded-xl mb-5 flex flex-wrap gap-3 items-end">
              <div className="flex-1 min-w-[140px]">
                <label className="block text-[9px] font-mono font-semibold text-zinc-500 uppercase mb-1">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ExpenseCategory)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1.5 text-xs font-sans text-zinc-300 focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 min-w-[120px]">
                <label className="block text-[9px] font-mono font-semibold text-zinc-500 uppercase mb-1">
                  Limit Amount ({profile.currency})
                </label>
                <input
                  type="number"
                  required
                  placeholder="0.00"
                  value={newLimit}
                  onChange={(e) => setNewLimit(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs font-mono text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-2.5 py-1.5 text-[10px] font-semibold text-zinc-400 hover:text-zinc-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-[10px] font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded"
                >
                  Set Threshold
                </button>
              </div>
            </form>
          )}

          {/* Budget items layout */}
          <div className="space-y-4">
            {budgets.map((b) => {
              const spent = getActualSpentForCategory(b.category);
              const isOver = spent > b.limit;
              const ratio = b.limit > 0 ? (spent / b.limit) * 100 : 0;
              const isEditing = editingId === b.id;

              return (
                <div
                  key={b.id}
                  className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-900 hover:border-zinc-800 transition-all flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-xs font-bold font-sans text-zinc-200">
                        {b.category === 'Total' ? 'Total Portfolio Spending' : b.category}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono block mt-0.5">
                        Spent: {formatCurrency(spent)} of {formatCurrency(b.limit)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            value={editingLimit}
                            onChange={(e) => setEditingLimit(e.target.value)}
                            className="bg-zinc-900 border border-zinc-800 rounded text-xs px-2 py-0.5 w-20 text-zinc-100 font-mono focus:outline-none"
                          />
                          <button
                            onClick={() => handleSaveEdit(b.id)}
                            className="text-[10px] font-bold text-emerald-400 hover:text-emerald-300 px-1"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="text-[10px] font-bold text-zinc-500 hover:text-zinc-300 px-1"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleEditClick(b)}
                            className="p-1 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 rounded"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden relative mb-1.5">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver
                          ? 'bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'
                          : ratio >= 85
                          ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                          : 'bg-indigo-500'
                      }`}
                      style={{ width: `${Math.min(100, ratio)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500">
                    <span>{ratio.toFixed(0)}% utilization</span>
                    {isOver ? (
                      <span className="text-rose-500 font-semibold">Exceeded by {formatCurrency(spent - b.limit)}</span>
                    ) : (
                      <span>Buffer: {formatCurrency(b.limit - spent)} left</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. RIGHT SIDE: SHIELD ALERTS & SUGGESTIONS */}
      <div className="lg:col-span-4 space-y-6">
        {/* Warnings Pane */}
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
            <span className="text-xs font-bold font-sans text-zinc-300 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-zinc-400" />
              <span>Threshold Safeties</span>
            </span>
            <span className="text-[9px] font-mono text-rose-500">REAL-TIME GUARD</span>
          </div>

          <div className="space-y-3">
            {warnings.map((w, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border flex gap-3 ${
                  w.type === 'alert'
                    ? 'bg-rose-950/10 border-rose-900/30'
                    : w.type === 'warning'
                    ? 'bg-amber-950/10 border-amber-900/30'
                    : 'bg-emerald-950/10 border-emerald-900/30'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  {w.type === 'alert' && <AlertTriangle className="w-4 h-4 text-rose-500 animate-pulse" />}
                  {w.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                  {w.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                </div>
                <div>
                  <span className={`block text-xs font-bold font-sans ${w.type === 'alert' ? 'text-rose-400' : w.type === 'warning' ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {w.title}
                  </span>
                  <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed font-sans">
                    {w.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Smart recommendations */}
        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
            <span className="text-xs font-bold font-sans text-zinc-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Smart Suggestions</span>
            </span>
          </div>

          <ul className="space-y-3.5">
            {suggestions.map((s, idx) => (
              <li
                key={idx}
                className="text-[11px] text-zinc-300 leading-relaxed font-sans bg-zinc-950/40 border border-zinc-900 rounded-lg p-3 relative pl-8"
              >
                <span className="absolute left-3 top-3.5 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
