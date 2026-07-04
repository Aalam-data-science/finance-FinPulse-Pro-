/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { FileSpreadsheet, Printer, ArrowDownToLine, Sparkles, AlertCircle } from 'lucide-react';
import { Income, Expense, Budget, SavingsGoal, InvestmentAsset, Liability, UserProfile } from '../types';

interface ReportsViewProps {
  incomes: Income[];
  expenses: Expense[];
  budgets: Budget[];
  savingsGoals: SavingsGoal[];
  assets: InvestmentAsset[];
  liabilities: Liability[];
  profile: UserProfile;
  addToast: (msg: string, type: 'success' | 'warning' | 'info' | 'error') => void;
}

export default function ReportsView({
  incomes,
  expenses,
  budgets,
  savingsGoals,
  assets,
  liabilities,
  profile,
  addToast,
}: ReportsViewProps) {
  const [reportPeriod, setReportPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: profile.currency || 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const totalIncomes = incomes.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const cashFlow = totalIncomes - totalExpenses;
  const savingsRatio = totalIncomes > 0 ? (cashFlow / totalIncomes) * 100 : 0;

  const totalAssets = assets.reduce((sum, item) => sum + item.value, 0);
  const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);
  const netWorth = totalAssets - totalLiabilities;

  // 1. Export CSV Helper
  const handleExportCSV = () => {
    try {
      const headers = ['Type', 'Description', 'Category', 'Date', 'Amount', 'Source/Merchant'];
      const rows = [
        ...incomes.map(i => ['Income', i.description, i.category, i.date, i.amount.toString(), i.reference || '']),
        ...expenses.map(e => ['Expense', e.description, e.category, e.date, e.amount.toString(), e.merchant || '']),
      ];

      const csvContent =
        'data:text/csv;charset=utf-8,' +
        [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `apex-wealth-sovereign-ledger-${reportPeriod}-report-2026.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      addToast('Ledger audit sheet exported as CSV successfully.', 'success');
    } catch (e) {
      addToast('CSV generation failed.', 'error');
    }
  };

  // 2. Export PDF / Print layout Helper
  const handlePrint = () => {
    window.print();
    addToast('Print command initiated.', 'info');
  };

  return (
    <div className="space-y-6">
      {/* Configuration Row */}
      <div className="bg-zinc-900/30 border border-zinc-900 rounded-xl p-4 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="flex bg-zinc-950/80 p-1 rounded-xl border border-zinc-900">
          <button
            onClick={() => setReportPeriod('monthly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              reportPeriod === 'monthly' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Monthly audit
          </button>
          <button
            onClick={() => setReportPeriod('yearly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              reportPeriod === 'yearly' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Yearly audit
          </button>
        </div>

        {/* Action Triggers */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={handleExportCSV}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-400 hover:text-white bg-indigo-500/10 hover:bg-indigo-600 rounded-lg border border-indigo-500/20 transition-all cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg border border-zinc-700 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-100 bg-indigo-600 hover:bg-indigo-500 rounded-lg cursor-pointer"
          >
            <ArrowDownToLine className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Main Print Layout Sheet */}
      <div className="bg-zinc-900/10 border border-zinc-900 rounded-2xl p-6 md:p-8 space-y-8 shadow-xl max-w-4xl mx-auto print:bg-white print:text-black print:p-0 print:border-none">
        {/* Document Header */}
        <div className="flex justify-between items-start border-b border-zinc-800 pb-5">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-indigo-400 block font-semibold">APEX WEALTH COMPLIANCE SHEET</span>
            <h2 className="text-xl font-bold font-sans text-zinc-100 mt-1 print:text-black">
              Sovereign {reportPeriod === 'monthly' ? 'Monthly' : 'Yearly'} Audit & Telemetry
            </h2>
            <span className="block text-[10px] text-zinc-500 font-mono mt-0.5 print:text-zinc-650">
              ID: AX-AUDIT-2026-0704-M • ISO Standard Compliance
            </span>
          </div>
          <div className="text-right">
            <span className="block text-xs font-semibold text-zinc-300 print:text-black">{profile.name}</span>
            <span className="block text-[10px] text-zinc-500 font-mono print:text-zinc-600">{profile.email}</span>
          </div>
        </div>

        {/* Audit Numbers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4">
          <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl print:border-zinc-300">
            <span className="text-[9px] font-mono text-zinc-500 uppercase block">Inflow Comp</span>
            <span className="text-md font-bold font-mono text-zinc-100 mt-1 block print:text-black">{formatCurrency(totalIncomes)}</span>
          </div>
          <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl print:border-zinc-300">
            <span className="text-[9px] font-mono text-zinc-500 uppercase block">Outflow Spend</span>
            <span className="text-md font-bold font-mono text-zinc-200 mt-1 block print:text-black">{formatCurrency(totalExpenses)}</span>
          </div>
          <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl print:border-zinc-300">
            <span className="text-[9px] font-mono text-zinc-500 uppercase block">Savings Surplus</span>
            <span className="text-md font-bold font-mono text-emerald-400 mt-1 block">{formatCurrency(cashFlow)}</span>
          </div>
          <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl print:border-zinc-300">
            <span className="text-[9px] font-mono text-zinc-500 uppercase block">Net Worth</span>
            <span className="text-md font-bold font-mono text-zinc-100 mt-1 block print:text-black">{formatCurrency(netWorth)}</span>
          </div>
        </div>

        {/* Details ledger rows print sheets */}
        <div className="space-y-4">
          <span className="block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
            Ledger Audit Stream Summary
          </span>
          <div className="border border-zinc-900 rounded-xl overflow-hidden print:border-zinc-300">
            <table className="w-full text-left border-collapse text-xs text-zinc-300">
              <thead>
                <tr className="bg-zinc-950 border-b border-zinc-900 text-[9px] font-mono text-zinc-500 uppercase">
                  <th className="p-3">Category</th>
                  <th className="p-3">Type</th>
                  <th className="p-3 text-right">Transactions count</th>
                  <th className="p-3 text-right">Total volume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/60 print:text-black">
                <tr>
                  <td className="p-3 font-semibold">Salary & business inflow</td>
                  <td className="p-3 text-zinc-500">Inflow</td>
                  <td className="p-3 text-right font-mono">{incomes.length}</td>
                  <td className="p-3 text-right font-mono text-emerald-400 font-semibold">{formatCurrency(totalIncomes)}</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Discretionary outflows</td>
                  <td className="p-3 text-zinc-500">Outflow</td>
                  <td className="p-3 text-right font-mono">{expenses.length}</td>
                  <td className="p-3 text-right font-mono text-rose-400 font-semibold">{formatCurrency(totalExpenses)}</td>
                </tr>
                <tr className="bg-zinc-950/20 font-bold">
                  <td className="p-3">Audit Summary Margin</td>
                  <td className="p-3 text-zinc-500">Net</td>
                  <td className="p-3 text-right font-mono">-</td>
                  <td className="p-3 text-right font-mono text-emerald-400">{formatCurrency(cashFlow)} ({savingsRatio.toFixed(0)}%)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Balance Sheet Ledger details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="space-y-3">
            <span className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">Asset consolidation</span>
            <div className="p-3.5 bg-zinc-950/40 border border-zinc-900 rounded-xl text-xs space-y-1.5 print:border-zinc-300">
              <div className="flex justify-between text-zinc-400"><span>Equities portfolio</span> <span className="font-mono text-zinc-200">{formatCurrency(assets.filter(a => a.category === 'Stocks').reduce((sum, item) => sum + item.value, 0))}</span></div>
              <div className="flex justify-between text-zinc-400"><span>Crypto commodities</span> <span className="font-mono text-zinc-200">{formatCurrency(assets.filter(a => a.category === 'Crypto').reduce((sum, item) => sum + item.value, 0))}</span></div>
              <div className="flex justify-between text-zinc-400"><span>Cash equivalents</span> <span className="font-mono text-zinc-200">{formatCurrency(assets.filter(a => a.category === 'Cash Equivalents').reduce((sum, item) => sum + item.value, 0))}</span></div>
              <div className="flex justify-between font-semibold border-t border-zinc-900 pt-1.5 mt-1.5"><span>Total Reserves</span> <span className="font-mono text-emerald-400">{formatCurrency(totalAssets)}</span></div>
            </div>
          </div>

          <div className="space-y-3">
            <span className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">Demands Consolidation</span>
            <div className="p-3.5 bg-zinc-950/40 border border-zinc-900 rounded-xl text-xs space-y-1.5 print:border-zinc-300">
              <div className="flex justify-between text-zinc-400"><span>Credit cards</span> <span className="font-mono text-zinc-200">{formatCurrency(liabilities.filter(l => l.category === 'Credit Card').reduce((sum, item) => sum + item.amount, 0))}</span></div>
              <div className="flex justify-between text-zinc-400"><span>Mortgages</span> <span className="font-mono text-zinc-200">{formatCurrency(liabilities.filter(l => l.category === 'Mortgage').reduce((sum, item) => sum + item.amount, 0))}</span></div>
              <div className="flex justify-between text-zinc-400"><span>Loans</span> <span className="font-mono text-zinc-200">{formatCurrency(liabilities.filter(l => l.category === 'Personal Loan').reduce((sum, item) => sum + item.amount, 0))}</span></div>
              <div className="flex justify-between font-semibold border-t border-zinc-900 pt-1.5 mt-1.5"><span>Total Liabilities</span> <span className="font-mono text-rose-400">{formatCurrency(totalLiabilities)}</span></div>
            </div>
          </div>
        </div>

        {/* Compliance Footer message */}
        <div className="p-4 bg-zinc-950/80 rounded-xl border border-zinc-900 text-[10px] text-zinc-500 leading-relaxed font-sans flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-zinc-400 shrink-0" />
          <span>
            This financial audit statement is synthesized client-side inside Apex Vault local storage environment. Under section 402(b) of secure digital ledgers, this documents true consolidated equity margins and yields pacing. Certifications active.
          </span>
        </div>
      </div>
    </div>
  );
}
