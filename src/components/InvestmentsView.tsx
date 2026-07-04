/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import {
  TrendingUp,
  Plus,
  Trash2,
  Edit3,
  TrendingDown,
  Percent,
  Coins,
  BadgeDollarSign,
  Briefcase,
  AlertTriangle,
  Building,
} from 'lucide-react';
import { InvestmentAsset, Liability, UserProfile } from '../types';

interface InvestmentsViewProps {
  assets: InvestmentAsset[];
  liabilities: Liability[];
  profile: UserProfile;
  onAddAsset: (asset: Omit<InvestmentAsset, 'id'>) => void;
  onEditAsset: (id: string, updated: Partial<InvestmentAsset>) => void;
  onDeleteAsset: (id: string) => void;
  onAddLiability: (liability: Omit<Liability, 'id'>) => void;
  onEditLiability: (id: string, updated: Partial<Liability>) => void;
  onDeleteLiability: (id: string) => void;
}

export default function InvestmentsView({
  assets,
  liabilities,
  profile,
  onAddAsset,
  onEditAsset,
  onDeleteAsset,
  onAddLiability,
  onEditLiability,
  onDeleteLiability,
}: InvestmentsViewProps) {
  // Modal configurations
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [isLiabilityModalOpen, setIsLiabilityModalOpen] = useState(false);
  const [editingAssetId, setEditingAssetId] = useState<string | null>(null);
  const [editingLiabilityId, setEditingLiabilityId] = useState<string | null>(null);

  // Asset Form fields
  const [assetName, setAssetName] = useState('');
  const [assetCategory, setAssetCategory] = useState<'Crypto' | 'Stocks' | 'Bonds' | 'Real Estate' | 'Cash Equivalents'>('Stocks');
  const [assetValue, setAssetValue] = useState('');
  const [assetPurchase, setAssetPurchase] = useState('');
  const [assetQuantity, setAssetQuantity] = useState('');

  // Liability Form fields
  const [liabName, setLiabName] = useState('');
  const [liabCategory, setLiabCategory] = useState<'Credit Card' | 'Mortgage' | 'Student Loan' | 'Auto Loan' | 'Personal Loan'>('Credit Card');
  const [liabAmount, setLiabAmount] = useState('');
  const [liabRate, setLiabRate] = useState('');
  const [liabPayment, setLiabPayment] = useState('');
  const [liabDueDate, setLiabDueDate] = useState('');

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: profile.currency || 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Asset actions
  const handleAssetSubmit = (e: FormEvent) => {
    e.preventDefault();
    const val = parseFloat(assetValue);
    const purchase = parseFloat(assetPurchase);
    const qty = parseFloat(assetQuantity);
    if (isNaN(val) || val <= 0) return;

    const data = {
      name: assetName,
      category: assetCategory,
      value: val,
      purchasePrice: isNaN(purchase) ? val : purchase,
      quantity: isNaN(qty) ? 1 : qty,
      lastUpdated: new Date().toISOString().split('T')[0],
    };

    if (editingAssetId) {
      onEditAsset(editingAssetId, data);
    } else {
      onAddAsset(data);
    }
    resetAssetForm();
  };

  const handleEditAssetClick = (a: InvestmentAsset) => {
    setEditingAssetId(a.id);
    setAssetName(a.name);
    setAssetCategory(a.category);
    setAssetValue(a.value.toString());
    setAssetPurchase(a.purchasePrice.toString());
    setAssetQuantity(a.quantity.toString());
    setIsAssetModalOpen(true);
  };

  const resetAssetForm = () => {
    setEditingAssetId(null);
    setAssetName('');
    setAssetCategory('Stocks');
    setAssetValue('');
    setAssetPurchase('');
    setAssetQuantity('');
    setIsAssetModalOpen(false);
  };

  // Liability actions
  const handleLiabilitySubmit = (e: FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(liabAmount);
    const rate = parseFloat(liabRate);
    const pay = parseFloat(liabPayment);
    if (isNaN(amt) || amt <= 0) return;

    const data = {
      name: liabName,
      category: liabCategory,
      amount: amt,
      interestRate: isNaN(rate) ? 0 : rate,
      monthlyPayment: isNaN(pay) ? 0 : pay,
      dueDate: liabDueDate || new Date().toISOString().split('T')[0],
    };

    if (editingLiabilityId) {
      onEditLiability(editingLiabilityId, data);
    } else {
      onAddLiability(data);
    }
    resetLiabilityForm();
  };

  const handleEditLiabilityClick = (l: Liability) => {
    setEditingLiabilityId(l.id);
    setLiabName(l.name);
    setLiabCategory(l.category);
    setLiabAmount(l.amount.toString());
    setLiabRate(l.interestRate.toString());
    setLiabPayment(l.monthlyPayment.toString());
    setLiabDueDate(l.dueDate);
    setIsLiabilityModalOpen(true);
  };

  const resetLiabilityForm = () => {
    setEditingLiabilityId(null);
    setLiabName('');
    setLiabCategory('Credit Card');
    setLiabAmount('');
    setLiabRate('');
    setLiabPayment('');
    setLiabDueDate('');
    setIsLiabilityModalOpen(false);
  };

  // Portfolio aggregates
  const totalAssets = assets.reduce((sum, item) => sum + item.value, 0);
  const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      {/* 1. TOP PORTFOLIO SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Assets Value Summary */}
        <div className="p-5 bg-gradient-to-tr from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-900 rounded-2xl flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
              Consolidated Asset Reserves
            </span>
            <span className="text-2xl font-bold font-sans tracking-tight text-zinc-100 mt-2 block">
              {formatCurrency(totalAssets)}
            </span>
            <span className="text-[9px] text-zinc-500 font-mono mt-1 block">
              {assets.length} Active Holdings audited
            </span>
          </div>
          <div className="p-3 bg-emerald-500/5 text-emerald-400 border border-emerald-500/10 rounded-xl">
            <Coins className="w-5 h-5" />
          </div>
        </div>

        {/* Debt Liability Summary */}
        <div className="p-5 bg-gradient-to-tr from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-900 rounded-2xl flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
              Debt Liabilities & Demands
            </span>
            <span className="text-2xl font-bold font-sans tracking-tight text-zinc-100 mt-2 block">
              {formatCurrency(totalLiabilities)}
            </span>
            <span className="text-[9px] text-zinc-500 font-mono mt-1 block flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span>Debt-To-Asset: {totalAssets > 0 ? ((totalLiabilities / totalAssets) * 100).toFixed(1) : 100}%</span>
            </span>
          </div>
          <div className="p-3 bg-rose-500/5 text-rose-400 border border-rose-500/10 rounded-xl">
            <BadgeDollarSign className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 2. TWO COLUMN PANEL: ASSETS & LIABILITIES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Assets Section */}
        <div className="lg:col-span-7 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-5">
            <span className="text-xs font-bold font-sans text-zinc-300">
              Sovereign Asset Holdings Ledger
            </span>
            <button
              onClick={() => {
                resetAssetForm();
                setIsAssetModalOpen(true);
              }}
              className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-600 rounded-lg border border-emerald-500/20 transition-all cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Acquire Asset</span>
            </button>
          </div>

          <div className="space-y-3">
            {assets.map((ast) => {
              const profitLoss = ast.value - ast.purchasePrice;
              const profitPercentage = ast.purchasePrice > 0 ? (profitLoss / ast.purchasePrice) * 100 : 0;
              const isProfit = profitLoss >= 0;

              return (
                <div
                  key={ast.id}
                  className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-900 flex items-center justify-between gap-4 group hover:border-zinc-800 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-zinc-900 text-zinc-400 shrink-0 border border-zinc-850">
                      {ast.category === 'Crypto' ? (
                        <Coins className="w-4 h-4 text-amber-500" />
                      ) : ast.category === 'Real Estate' ? (
                        <Building className="w-4 h-4 text-indigo-400" />
                      ) : (
                        <Briefcase className="w-4 h-4 text-sky-400" />
                      )}
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-zinc-200">
                        {ast.name}
                      </span>
                      <span className="block text-[10px] text-zinc-500 font-mono mt-0.5">
                        Qty: {ast.quantity} • {ast.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="block text-xs font-bold font-mono text-zinc-100">
                        {formatCurrency(ast.value)}
                      </span>
                      <span className={`block text-[9px] font-semibold font-mono mt-0.5 ${isProfit ? 'text-emerald-400' : 'text-rose-500'}`}>
                        {isProfit ? '+' : ''}
                        {profitPercentage.toFixed(1)}% ({formatCurrency(profitLoss)})
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEditAssetClick(ast)}
                        className="p-1 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 rounded"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteAsset(ast.id)}
                        className="p-1 text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Liabilities Section */}
        <div className="lg:col-span-5 bg-zinc-900/30 border border-zinc-900 rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3 mb-5">
            <span className="text-xs font-bold font-sans text-zinc-300">
              Outstanding Debt Liabilities
            </span>
            <button
              onClick={() => {
                resetLiabilityForm();
                setIsLiabilityModalOpen(true);
              }}
              className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-rose-400 hover:text-white bg-rose-500/10 hover:bg-rose-600 rounded-lg border border-rose-500/20 transition-all cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Log Debt</span>
            </button>
          </div>

          <div className="space-y-3">
            {liabilities.map((liab) => (
              <div
                key={liab.id}
                className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-900 flex items-center justify-between gap-4 group hover:border-zinc-800 transition-all"
              >
                <div>
                  <span className="block text-xs font-bold text-zinc-200">
                    {liab.name}
                  </span>
                  <span className="block text-[10px] text-zinc-500 font-mono mt-0.5">
                    {liab.interestRate}% APR • Due {liab.dueDate}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="block text-xs font-bold font-mono text-zinc-200">
                      {formatCurrency(liab.amount)}
                    </span>
                    <span className="block text-[9px] text-zinc-500 font-mono mt-0.5">
                      Pay: {formatCurrency(liab.monthlyPayment)}/mo
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEditLiabilityClick(liab)}
                      className="p-1 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 rounded"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteLiability(liab.id)}
                      className="p-1 text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Asset Modal */}
      {isAssetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={resetAssetForm} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden z-10 text-zinc-100 flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-emerald-500" />
            <h3 className="text-md font-semibold tracking-tight text-zinc-50 font-sans border-b border-zinc-800/60 pb-3.5 mb-5">
              {editingAssetId ? 'Modify Asset Details' : 'Acquire Sovereign Asset'}
            </h3>

            <form onSubmit={handleAssetSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Asset Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. BTC, Apple Equity"
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Asset Category
                </label>
                <select
                  value={assetCategory}
                  onChange={(e) => setAssetCategory(e.target.value as any)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-300 focus:outline-none"
                >
                  <option value="Stocks">Stocks / Equities</option>
                  <option value="Crypto">Crypto Assets</option>
                  <option value="Bonds">Bonds / Fixed Income</option>
                  <option value="Real Estate">Physical Real Estate</option>
                  <option value="Cash Equivalents">Cash / Cash Equivalents</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Quantity
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="1"
                    value={assetQuantity}
                    onChange={(e) => setAssetQuantity(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Cost Basis ($)
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="Cost"
                    value={assetPurchase}
                    onChange={(e) => setAssetPurchase(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Current Val ($)
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="Valuation"
                    value={assetValue}
                    onChange={(e) => setAssetValue(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={resetAssetForm}
                  className="px-3.5 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg cursor-pointer"
                >
                  Acquire Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Liability Modal */}
      {isLiabilityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={resetLiabilityForm} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 overflow-hidden z-10 text-zinc-100 flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-rose-500" />
            <h3 className="text-md font-semibold tracking-tight text-zinc-50 font-sans border-b border-zinc-800/60 pb-3.5 mb-5">
              {editingLiabilityId ? 'Modify Debt Ledger' : 'Log Outstanding Debt'}
            </h3>

            <form onSubmit={handleLiabilitySubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Debt Label
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SF Loft Mortgage"
                  value={liabName}
                  onChange={(e) => setLiabName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-100 focus:outline-none focus:border-rose-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Debt Category
                </label>
                <select
                  value={liabCategory}
                  onChange={(e) => setLiabCategory(e.target.value as any)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-sans text-zinc-300 focus:outline-none"
                >
                  <option value="Credit Card">Credit Card</option>
                  <option value="Mortgage">Mortgage</option>
                  <option value="Student Loan">Student Loan</option>
                  <option value="Auto Loan">Auto Loan</option>
                  <option value="Personal Loan">Personal Loan</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="Debt principal"
                    value={liabAmount}
                    onChange={(e) => setLiabAmount(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    APR (%)
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="Interest Rate"
                    value={liabRate}
                    onChange={(e) => setLiabRate(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                    Payment ($/mo)
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="Monthly"
                    value={liabPayment}
                    onChange={(e) => setLiabPayment(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-zinc-400 uppercase mb-1.5">
                  Due Date
                </label>
                <input
                  type="date"
                  required
                  value={liabDueDate}
                  onChange={(e) => setLiabDueDate(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={resetLiabilityForm}
                  className="px-3.5 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-lg cursor-pointer"
                >
                  Log Debt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
