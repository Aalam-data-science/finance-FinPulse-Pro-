/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import {
  ArrowDownLeft,
  Plus,
  Search,
  Trash2,
  Edit3,
  DollarSign,
  Coffee,
  Plane,
  HeartPulse,
  ShoppingBag,
  Film,
  GraduationCap,
  FileText,
  Gauge,
  LineChart,
  Grid,
} from 'lucide-react';
import { Expense, ExpenseCategory, UserProfile, Budget } from '../types';

interface ExpenseViewProps {
  expenses: Expense[];
  budgets: Budget[];
  profile: UserProfile;
  onAddExpense: (item: Omit<Expense, 'id'>) => void;
  onEditExpense: (id: string, updated: Partial<Expense>) => void;
  onDeleteExpense: (id: string) => void;
}

export default function ExpenseView({
  expenses,
  budgets,
  profile,
  onAddExpense,
  onEditExpense,
  onDeleteExpense,
}: ExpenseViewProps) {
  // Filters & State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | 'All'>('All');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [formAmount, setFormAmount] = useState('');
  const [formCategory, setFormCategory] = useState<ExpenseCategory>('Food');
  const [formDate, setFormDate] = useState(new Date().toISOString().split('T')[0]);
  const [formDescription, setFormDescription] = useState('');
  const [formMerchant, setFormMerchant] = useState('');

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

  // Map category to lucide icon & color
  const getCategoryConfig = (cat: ExpenseCategory) => {
    switch (cat) {
      case 'Food':
        return { icon: Coffee, color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' };
      case 'Travel':
        return { icon: Plane, color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' };
      case 'Medical':
        return { icon: HeartPulse, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' };
      case 'Shopping':
        return { icon: ShoppingBag, color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' };
      case 'Entertainment':
        return { icon: Film, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
      case 'Education':
        return { icon: GraduationCap, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' };
      case 'Bills':
        return { icon: FileText, color: 'text-red-400 bg-red-500/10 border-red-500/20' };
      case 'Fuel':
        return { icon: Gauge, color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' };
      case 'Investment':
        return { icon: LineChart, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
      case 'Others':
        return { icon: Grid, color: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20' };
    }
  };

  // 1. Calculate sum per category
  const categorySums = categories.reduce((acc, cat) => {
    acc[cat] = expenses.filter((e) => e.category === cat).reduce((sum, item) => sum + item.amount, 0);
    return acc;
  }, {} as Record<ExpenseCategory, number>);

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);

  // 2. Filter & Sort Expenses
  const filteredExpenses = expenses
    .filter((expense) => {
      const matchSearch =
        expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (expense.merchant && expense.merchant.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchCategory = selectedCategory === 'All' || expense.category === selectedCategory;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'date-asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === 'amount-desc') return b.amount - a.amount;
      if (sortBy === 'amount-asc') return a.amount - b.amount;
      return 0;
    });

  // 3. Handle Submit
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(formAmount);
    if (isNaN(amount) || amount <= 0) return;

    const data = {
      amount,
      category: formCategory,
      date: formDate,
      description: formDescription,
      merchant: formMerchant || undefined,
    };

    if (editingId) {
      onEditExpense(editingId, data);
    } else {
      onAddExpense(data);
    }

    // Reset Form
    resetForm();
  };

  const handleEditClick = (expense: Expense) => {
    setEditingId(expense.id);
    setFormAmount(expense.amount.toString());
    setFormCategory(expense.category);
    setFormDate(expense.date);
    setFormDescription(expense.description);
    setFormMerchant(expense.merchant || '');
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormAmount('');
    setFormCategory('Food');
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormDescription('');
    setFormMerchant('');
    setIsModalOpen(false);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: profile.currency || 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Visual scrollable grid of categories */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {categories.map((cat) => {
          const config = getCategoryConfig(cat);
          const Icon = config.icon;
          const sum = categorySums[cat] || 0;
          const percentage = totalExpense > 0 ? (sum / totalExpense) * 100 : 0;

          // Check if category has set budget
          const categoryBudget = budgets.find((b) => b.category === cat);
          const budgetLimit = categoryBudget?.limit || 0;
          const isOverBudget = budgetLimit > 0 && sum > budgetLimit;

          return (
            <div
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? 'All' : cat)}
              className={`p-4 rounded-xl border transition-all cursor-pointer select-none flex flex-col justify-between h-28 relative overflow-hidden ${
                selectedCategory === cat
                  ? 'bg-zinc-800 border-indigo-500/50 shadow-lg shadow-indigo-500/5'
                  : isOverBudget
                  ? 'bg-rose-950/20 border-rose-900/40 hover:border-rose-900'
                  : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800'
              }`}
            >
              {isOverBudget && (
                <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500/5 rounded-full blur-xl" />
              )}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wide text-zinc-500 truncate max-w-[80px]">
                  {cat}
                </span>
                <div className={`p-1 rounded ${config.color.split(' ')[0]} ${config.color.split(' ')[1]}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="mt-2.5">
                <span className={`block text-sm font-bold ${isOverBudget ? 'text-rose-400' : 'text-zinc-200'}`}>
                  {formatCurrency(sum)}
                </span>
                <span className="text-[9px] text-zinc-500 font-mono block">
                  {percentage.toFixed(0)}% contribution
                </span>
                {budgetLimit > 0 && (
                  <span className={`text-[8px] font-semibold font-mono mt-0.5 block ${isOverBudget ? 'text-rose-500 animate-pulse' : 'text-zinc-500'}`}>
                    Limit: {formatCurrency(budgetLimit)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Control row (Search, Filters, Sort) */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-xl p-4 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 md:w-64 min-w-[200px]">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-2.5" />
            <input
              type="text"
              placeholder="Search expenses registry..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-950/60 border border-zinc-850 rounded-lg pl-9 pr-4 py-2 text-xs font-sans text-zinc-200 focus:outline-none focus:border-indigo-500 transition-all placeholder:text-zinc-600"
            />
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as any)}
            className="bg-zinc-950/60 border border-zinc-850 rounded-lg px-3 py-2 text-xs font-sans text-zinc-300 focus:outline-none focus:border-indigo-500 transition-all cursor-pointer"
          >
            <option value="All">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Sort Selection */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-zinc-950/60 border border-zinc-850 rounded-lg px-3 py-2 text-xs font-sans text-zinc-300 focus:outline-none focus:border-indigo-500 transition-all cursor-pointer"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Amount: High to Low</option>
            <option value="amount-asc">Amount: Low to High</option>
          </select>
        </div>

        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="w-full md:w-auto flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 transition-all border border-rose-500/30 shadow-md shadow-rose-600/10 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Record Outflow</span>
        </button>
      </div>

      {/* Main Expenses Table */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
          <span className="text-xs font-bold font-sans text-zinc-300">
            Sovereign Expenses Ledger Activity
          </span>
          <span className="text-[9px] font-mono text-zinc-500">
            {filteredExpenses.length} Ledger Records
          </span>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="text-center py-12 bg-zinc-950/20 rounded-xl border border-zinc-900/40">
            <Grid className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
            <p className="text-xs text-zinc-400 font-semibold">No Expense Entries Found</p>
            <p className="text-[10px] text-zinc-500 mt-1">
              Adjust filters or record a new cash outflow.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900/80 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  <th className="pb-3 font-medium">Recipient / Merchant</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Date Disbursed</th>
                  <th className="pb-3 font-medium text-right">Value</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/40">
                {filteredExpenses.map((exp) => {
                  const config = getCategoryConfig(exp.category);
                  const Icon = config.icon;
                  return (
                    <tr
                      key={exp.id}
                      className="text-xs text-zinc-300 group hover:bg-zinc-900/10 transition-colors"
                    >
                      <td className="py-3 pr-4 font-sans font-medium text-zinc-200">
                        <div className="flex flex-col">
                          <span>{exp.description}</span>
                          <span className="text-[10px] text-zinc-500 font-mono mt-0.5">
                            {exp.merchant || 'No Merchant Tag'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 font-mono">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-semibold tracking-wide border bg-zinc-950 text-zinc-300 border-zinc-850`}>
                          <Icon className={`w-3 h-3 ${config.color.split(' ')[0]}`} />
                          <span>{exp.category}</span>
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-[11px] font-mono text-zinc-500">
                        {exp.date}
                      </td>
                      <td className="py-3 pr-4 text-right font-semibold font-mono text-zinc-200">
                        -{formatCurrency(exp.amount)}
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleEditClick(exp)}
                            className="p-1 text-zinc-400 hover:text-zinc-200 rounded hover:bg-zinc-800/60 transition-all cursor-pointer"
                            title="Edit transaction"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteExpense(exp.id)}
                            className="p-1 text-zinc-400 hover:text-rose-400 rounded hover:bg-zinc-800/60 transition-all cursor-pointer"
                            title="Delete transaction"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal - Add / Edit Expense item */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={resetForm} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden z-10 text-zinc-100 flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-rose-500" />
            <h3 className="text-md font-semibold tracking-tight text-zinc-50 font-sans border-b border-zinc-800/60 pb-3.5 mb-5">
              {editingId ? 'Edit Ledger Outflow' : 'Record Sovereign Outflow'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Amount ({profile.currency})
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-zinc-500 text-xs font-mono">$</span>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="0.00"
                    value={formAmount}
                    onChange={(e) => setFormAmount(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-7 pr-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-rose-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Category
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as ExpenseCategory)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-300 focus:outline-none focus:border-rose-500 transition-all cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Date Disbursed
                </label>
                <input
                  type="date"
                  required
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-rose-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Sovereign Recipient / Merchant
                </label>
                <input
                  type="text"
                  placeholder="e.g. AWS Cloud, Equinox, Uber"
                  value={formMerchant}
                  onChange={(e) => setFormMerchant(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-rose-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Disbursal Description
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AWS Production EC2 Cluster"
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-rose-500 transition-all"
                />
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
                  className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-lg transition-all cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Record Outflow'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
