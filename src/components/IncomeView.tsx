/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import {
  ArrowUpRight,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit3,
  DollarSign,
  Briefcase,
  Layers,
  Award,
  Globe,
  Share2,
} from 'lucide-react';
import { Income, IncomeCategory, UserProfile } from '../types';

interface IncomeViewProps {
  incomes: Income[];
  profile: UserProfile;
  onAddIncome: (item: Omit<Income, 'id'>) => void;
  onEditIncome: (id: string, updated: Partial<Income>) => void;
  onDeleteIncome: (id: string) => void;
}

export default function IncomeView({
  incomes,
  profile,
  onAddIncome,
  onEditIncome,
  onDeleteIncome,
}: IncomeViewProps) {
  // Filters & State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<IncomeCategory | 'All'>('All');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [formAmount, setFormAmount] = useState('');
  const [formCategory, setFormCategory] = useState<IncomeCategory>('Salary');
  const [formDate, setFormDate] = useState(new Date().toISOString().split('T')[0]);
  const [formDescription, setFormDescription] = useState('');
  const [formReference, setFormReference] = useState('');

  const categories: IncomeCategory[] = [
    'Salary',
    'Business',
    'Freelancing',
    'Rental Income',
    'Interest',
    'Other Income',
  ];

  // Map category to lucide icon & color
  const getCategoryConfig = (cat: IncomeCategory) => {
    switch (cat) {
      case 'Salary':
        return { icon: Briefcase, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' };
      case 'Business':
        return { icon: Globe, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' };
      case 'Freelancing':
        return { icon: Award, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
      case 'Rental Income':
        return { icon: Share2, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
      case 'Interest':
        return { icon: Layers, color: 'text-teal-400 bg-teal-500/10 border-teal-500/20' };
      case 'Other Income':
        return { icon: DollarSign, color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' };
    }
  };

  // 1. Calculate sum per category
  const categorySums = categories.reduce((acc, cat) => {
    acc[cat] = incomes.filter((i) => i.category === cat).reduce((sum, item) => sum + item.amount, 0);
    return acc;
  }, {} as Record<IncomeCategory, number>);

  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);

  // 2. Filter & Sort Incomes
  const filteredIncomes = incomes
    .filter((income) => {
      const matchSearch =
        income.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (income.reference && income.reference.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchCategory = selectedCategory === 'All' || income.category === selectedCategory;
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
      reference: formReference || undefined,
    };

    if (editingId) {
      onEditIncome(editingId, data);
    } else {
      onAddIncome(data);
    }

    // Reset Form
    resetForm();
  };

  const handleEditClick = (income: Income) => {
    setEditingId(income.id);
    setFormAmount(income.amount.toString());
    setFormCategory(income.category);
    setFormDate(income.date);
    setFormDescription(income.description);
    setFormReference(income.reference || '');
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormAmount('');
    setFormCategory('Salary');
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormDescription('');
    setFormReference('');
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
      {/* Visual breakdown of income sources */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat) => {
          const config = getCategoryConfig(cat);
          const Icon = config.icon;
          const sum = categorySums[cat] || 0;
          const percentage = totalIncome > 0 ? (sum / totalIncome) * 100 : 0;

          return (
            <div
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? 'All' : cat)}
              className={`p-4 rounded-xl border transition-all cursor-pointer select-none flex flex-col justify-between ${
                selectedCategory === cat
                  ? 'bg-zinc-800 border-indigo-500/50 shadow-lg shadow-indigo-500/5'
                  : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wide text-zinc-500 truncate max-w-[80px]">
                  {cat}
                </span>
                <div className={`p-1 rounded ${config.color.split(' ')[0]} ${config.color.split(' ')[1]}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="mt-3">
                <span className="block text-sm font-bold text-zinc-200">
                  {formatCurrency(sum)}
                </span>
                <span className="text-[9px] text-zinc-500 font-mono">
                  {percentage.toFixed(0)}% contribution
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Control row (Search, Filter, Sort, Add) */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-xl p-4 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Search bar */}
          <div className="relative flex-1 md:w-64 min-w-[200px]">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-2.5" />
            <input
              type="text"
              placeholder="Search income registry..."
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

          {/* Sort selection */}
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
          className="w-full md:w-auto flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-all border border-emerald-500/30 shadow-md shadow-emerald-600/10 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Record Inflow</span>
        </button>
      </div>

      {/* Main Income Registry Table */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-4">
          <span className="text-xs font-bold font-sans text-zinc-300">
            Sovereign Income Streams Registry
          </span>
          <span className="text-[9px] font-mono text-zinc-500">
            {filteredIncomes.length} Ledger Records
          </span>
        </div>

        {filteredIncomes.length === 0 ? (
          <div className="text-center py-12 bg-zinc-950/20 rounded-xl border border-zinc-900/40">
            <Layers className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
            <p className="text-xs text-zinc-400 font-semibold">No Income Entries Found</p>
            <p className="text-[10px] text-zinc-500 mt-1">
              Adjust filters or record a new cash inflow.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-900/80 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  <th className="pb-3 font-medium">Source / Reference</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Date Received</th>
                  <th className="pb-3 font-medium text-right">Value</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/40">
                {filteredIncomes.map((inc) => {
                  const config = getCategoryConfig(inc.category);
                  const Icon = config.icon;
                  return (
                    <tr
                      key={inc.id}
                      className="text-xs text-zinc-300 group hover:bg-zinc-900/10 transition-colors"
                    >
                      <td className="py-3 pr-4 font-sans font-medium text-zinc-200">
                        <div className="flex flex-col">
                          <span>{inc.description}</span>
                          <span className="text-[10px] text-zinc-500 font-mono mt-0.5">
                            {inc.reference || 'No Ref Tag'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 font-mono">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-semibold tracking-wide border bg-zinc-950 text-zinc-300 border-zinc-850`}>
                          <Icon className={`w-3 h-3 ${config.color.split(' ')[0]}`} />
                          <span>{inc.category}</span>
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-[11px] font-mono text-zinc-500">
                        {inc.date}
                      </td>
                      <td className="py-3 pr-4 text-right font-semibold font-mono text-emerald-400">
                        +{formatCurrency(inc.amount)}
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleEditClick(inc)}
                            className="p-1 text-zinc-400 hover:text-zinc-200 rounded hover:bg-zinc-800/60 transition-all cursor-pointer"
                            title="Edit income stream"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteIncome(inc.id)}
                            className="p-1 text-zinc-400 hover:text-rose-400 rounded hover:bg-zinc-800/60 transition-all cursor-pointer"
                            title="Delete entry"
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

      {/* Modal - Add / Edit Income stream */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={resetForm} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden z-10 text-zinc-100 flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-emerald-500" />
            <h3 className="text-md font-semibold tracking-tight text-zinc-50 font-sans border-b border-zinc-800/60 pb-3.5 mb-5">
              {editingId ? 'Edit Cash Inflow' : 'Record Sovereign Inflow'}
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
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-7 pr-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Category
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as IncomeCategory)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-300 focus:outline-none focus:border-emerald-500 transition-all cursor-pointer"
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
                  Date Received
                </label>
                <input
                  type="date"
                  required
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Source Description
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Stripe SaaS comp"
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Reference ID (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. TXN-902342"
                  value={formReference}
                  onChange={(e) => setFormReference(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-emerald-500 transition-all"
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
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-all cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Record Inflow'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
