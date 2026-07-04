/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Target, Plus, Trash2, Edit3, CircleDollarSign, Calendar, Flame, Check } from 'lucide-react';
import { SavingsGoal, UserProfile } from '../types';

interface SavingsViewProps {
  savingsGoals: SavingsGoal[];
  profile: UserProfile;
  onAddSavingsGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  onEditSavingsGoal: (id: string, updated: Partial<SavingsGoal>) => void;
  onDeleteSavingsGoal: (id: string) => void;
}

export default function SavingsView({
  savingsGoals,
  profile,
  onAddSavingsGoal,
  onEditSavingsGoal,
  onDeleteSavingsGoal,
}: SavingsViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [formName, setFormName] = useState('');
  const [formTarget, setFormTarget] = useState('');
  const [formCurrent, setFormCurrent] = useState('');
  const [formDeadline, setFormDeadline] = useState('');
  const [formCategory, setFormCategory] = useState('Liquid Assets');

  // Contribution state
  const [contributeId, setContributeId] = useState<string | null>(null);
  const [contributionAmount, setContributionAmount] = useState('');

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: profile.currency || 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleEditClick = (goal: SavingsGoal) => {
    setEditingId(goal.id);
    setFormName(goal.name);
    setFormTarget(goal.targetAmount.toString());
    setFormCurrent(goal.currentAmount.toString());
    setFormDeadline(goal.deadline);
    setFormCategory(goal.category);
    setIsAdding(true);
  };

  const handleSaveGoal = (e: FormEvent) => {
    e.preventDefault();
    const target = parseFloat(formTarget);
    const current = parseFloat(formCurrent);
    if (isNaN(target) || target <= 0) return;

    const data = {
      name: formName,
      targetAmount: target,
      currentAmount: isNaN(current) ? 0 : current,
      deadline: formDeadline,
      category: formCategory,
    };

    if (editingId) {
      onEditSavingsGoal(editingId, data);
    } else {
      onAddSavingsGoal(data);
    }

    resetForm();
  };

  const handleContributeSubmit = (e: FormEvent, goal: SavingsGoal) => {
    e.preventDefault();
    const amt = parseFloat(contributionAmount);
    if (isNaN(amt) || amt <= 0) return;

    const newCurrent = goal.currentAmount + amt;
    onEditSavingsGoal(goal.id, { currentAmount: Math.min(goal.targetAmount, newCurrent) });
    setContributeId(null);
    setContributionAmount('');
  };

  const resetForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormName('');
    setFormTarget('');
    setFormCurrent('');
    setFormDeadline('');
    setFormCategory('Liquid Assets');
  };

  return (
    <div className="space-y-6">
      {/* HUD Bar */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-xl p-4 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div>
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
            Capital Accumulation Mode
          </span>
          <span className="text-xs font-medium text-zinc-400 mt-1 block">
            Divert positive monthly cash flows directly into high-yield targets.
          </span>
        </div>

        <button
          onClick={() => {
            resetForm();
            setIsAdding(true);
          }}
          className="w-full md:w-auto flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all border border-indigo-500/30 shadow-md shadow-indigo-600/10 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Formulate Target</span>
        </button>
      </div>

      {/* Target goals form modal or overlay */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={resetForm} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden z-10 text-zinc-100 flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-indigo-500" />
            <h3 className="text-md font-semibold tracking-tight text-zinc-50 font-sans border-b border-zinc-800/60 pb-3.5 mb-5">
              {editingId ? 'Modify Wealth Target' : 'Formulate New Wealth Target'}
            </h3>

            <form onSubmit={handleSaveGoal} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Target Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Porsche 911 GT3 RS Fund"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Target Amount
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="220000"
                    value={formTarget}
                    onChange={(e) => setFormTarget(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Initial Saved
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formCurrent}
                    onChange={(e) => setFormCurrent(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Target Deadline
                  </label>
                  <input
                    type="date"
                    required
                    value={formDeadline}
                    onChange={(e) => setFormDeadline(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Asset Category
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Real Estate, Reserve"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-3.5 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 rounded-lg transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-all cursor-pointer"
                >
                  Formulate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Target Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {savingsGoals.map((goal) => {
          const ratio = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
          const isComplete = ratio >= 100;
          const isContributeOpen = contributeId === goal.id;

          return (
            <div
              key={goal.id}
              className="relative bg-zinc-900/40 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-850 transition-all flex flex-col justify-between overflow-hidden shadow-lg"
            >
              {isComplete && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl" />
              )}
              
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[9px] font-mono font-semibold text-zinc-500 uppercase px-2 py-0.5 rounded bg-zinc-950 border border-zinc-850">
                      {goal.category}
                    </span>
                    <h4 className="text-sm font-bold text-zinc-200 mt-2 font-sans tracking-tight">
                      {goal.name}
                    </h4>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleEditClick(goal)}
                      className="p-1 text-zinc-400 hover:text-zinc-200 rounded hover:bg-zinc-800"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteSavingsGoal(goal.id)}
                      className="p-1 text-zinc-400 hover:text-rose-400 rounded hover:bg-zinc-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progress Circle or HUD style bars */}
                <div className="mt-5 flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-bold text-zinc-100 font-mono">
                        {formatCurrency(goal.currentAmount)}
                      </span>
                      <span className="text-xs text-zinc-500 font-mono">
                        / {formatCurrency(goal.targetAmount)}
                      </span>
                    </div>

                    <div className="w-full bg-zinc-950 h-2 rounded-full mt-2.5 overflow-hidden border border-zinc-900">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isComplete
                            ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                            : 'bg-indigo-500'
                        }`}
                        style={{ width: `${Math.min(100, ratio)}%` }}
                      />
                    </div>
                  </div>

                  {/* SVG progress indicator */}
                  <div className="w-12 h-12 shrink-0 relative flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="24" cy="24" r="20" className="stroke-zinc-950" strokeWidth="3" fill="transparent" />
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        className={isComplete ? 'stroke-emerald-400' : 'stroke-indigo-500'}
                        strokeWidth="3"
                        fill="transparent"
                        strokeDasharray={`${2 * Math.PI * 20}`}
                        strokeDashoffset={`${2 * Math.PI * 20 * (1 - ratio / 100)}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-[9px] font-mono font-bold text-zinc-300">
                      {ratio.toFixed(0)}%
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-500 border-t border-zinc-900/60 pt-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-indigo-400" />
                    <span>Target Date: {goal.deadline}</span>
                  </span>
                  
                  {isComplete ? (
                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                      <Check className="w-3.5 h-3.5" />
                      <span>Accomplished</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 font-semibold text-zinc-400">
                      <Flame className="w-3 h-3 text-amber-500" />
                      <span>Remaining: {formatCurrency(goal.targetAmount - goal.currentAmount)}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Action contribution bar */}
              {!isComplete && (
                <div className="mt-4 pt-4 border-t border-zinc-900/60 flex items-center justify-between">
                  {isContributeOpen ? (
                    <form onSubmit={(e) => handleContributeSubmit(e, goal)} className="flex items-center gap-2 w-full">
                      <div className="relative flex-1">
                        <span className="absolute left-2.5 top-1.5 text-[10px] font-mono text-zinc-500">$</span>
                        <input
                          type="number"
                          required
                          placeholder="Inject capital..."
                          value={contributionAmount}
                          onChange={(e) => setContributionAmount(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1 text-xs font-mono pl-5 text-zinc-100 focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-2.5 py-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded"
                      >
                        Inject
                      </button>
                      <button
                        type="button"
                        onClick={() => setContributeId(null)}
                        className="px-1 py-1 text-[10px] font-bold text-zinc-500 hover:text-zinc-300"
                      >
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <button
                      onClick={() => setContributeId(goal.id)}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 text-[10px] font-bold text-indigo-400 hover:text-white bg-indigo-500/10 hover:bg-indigo-600 rounded-lg border border-indigo-500/20 transition-all cursor-pointer"
                    >
                      <CircleDollarSign className="w-3.5 h-3.5" />
                      <span>Inject Inflow Surplus</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
