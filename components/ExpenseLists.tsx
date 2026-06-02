"use client"
import React, { useState, useMemo } from 'react';
import { Expense, Budget, Category,DateFilterType } from '../utils/types';
import { CATEGORIES } from '../utils/constants';
import { getCurrentMonthReference } from '../utils/date';
import { 
  Trash2, Edit, Download, Filter, Search, RotateCcw,
  ArrowUpDown, Inbox, Check
} from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onEditExpense: (expense: Expense) => void;
  onDeleteExpense: (id: string) => void;
  currencySymbol: string;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  onEditExpense,
  onDeleteExpense,
  currencySymbol,
}) => {
  // Filter settings
  const [categoryFilter, setCategoryFilter] = useState<Category | 'All'>('All');
  const [dateFilter, setDateFilter] = useState<DateFilterType>('all');
  const [customStart, setCustomStart] = useState<string>('');
  const [customEnd, setCustomEnd] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sorting
  const [sortDirection, setSortDirection] = useState<'desc' | 'asc'>('desc');

  const { year: REF_YEAR, month: REF_MONTH } = getCurrentMonthReference();

  // 1. Core Filtering Logic
  const filteredExpenses = useMemo(() => {
    let result = [...expenses];

    // Filter by Category
    if (categoryFilter !== 'All') {
      result = result.filter((e) => e.category === categoryFilter);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (e) => e.note?.toLowerCase().includes(q) || e.category.toLowerCase().includes(q)
      );
    }

    // Filter by Date Range
    if (dateFilter === 'this-month') {
      result = result.filter((e) => {
        const d = new Date(e.date);
        return d.getFullYear() === REF_YEAR && d.getMonth() === REF_MONTH;
      });
    } else if (dateFilter === 'last-month') {
      result = result.filter((e) => {
        const d = new Date(e.date);
        // May 2026
        return d.getFullYear() === REF_YEAR && d.getMonth() === (REF_MONTH - 1);
      });
    } else if (dateFilter === 'custom') {
      result = result.filter((e) => {
        const dateVal = new Date(e.date);
        if (customStart) {
          const startBound = new Date(customStart);
          if (dateVal < startBound) return false;
        }
        if (customEnd) {
          const endBound = new Date(customEnd);
          if (dateVal > endBound) return false;
        }
        return true;
      });
    }

    // Sort by Date (newest first by default, with option to toggle)
    result.sort((a, b) => {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      return sortDirection === 'desc' ? timeB - timeA : timeA - timeB;
    });

    return result;
  }, [expenses, categoryFilter, dateFilter, customStart, customEnd, searchQuery, sortDirection]);

  // CSV Generation
  const handleExportCSV = () => {
    if (filteredExpenses.length === 0) return;

    const headers = 'ID,Date,Category,Amount,Note\n';
    const rows = filteredExpenses
      .map((e) => {
        const cleanNote = e.note ? e.note.replace(/"/g, '""') : '';
        return `"${e.id}","${e.date}","${e.category}",${e.amount},"${cleanNote}"`;
      })
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Visible_Expenses_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetFilters = () => {
    setCategoryFilter('All');
    setDateFilter('all');
    setCustomStart('');
    setCustomEnd('');
    setSearchQuery('');
    setSortDirection('desc');
  };

  return (
    <div 
      id="expenses-list-container" 
      className="border-3 border-black bg-white shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]"
    >
      {/* Search & Filter Header Toolbar (Black Pitch Header Box) */}
      <div className="bg-black text-white p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-3 border-black">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#EFFF00] block mb-0.5">
            JOURNAL ENTRIES
          </span>
          <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
            Recent Transactions
          </h2>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleResetFilters}
            className="border-2 border-white bg-black hover:bg-[#EFFF00] hover:text-black px-3 py-1.5 text-[10px] font-black uppercase cursor-pointer transition-colors"
          >
            Reset
          </button>
          
          <button
            onClick={handleExportCSV}
            disabled={filteredExpenses.length === 0}
            className={`border-2 border-black px-3 py-1.5 text-[10px] font-black uppercase transition-colors cursor-pointer ${
              filteredExpenses.length === 0
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-55'
                : 'bg-[#EFFF00] text-black hover:bg-white hover:text-black'
            }`}
          >
            Export .CSV
          </button>
        </div>
      </div>

      {/* Inputs controls row (White brutalist controls layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 bg-slate-50 border-b-2 border-black">
        {/* Search Term */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black pointer-events-none">
            <Search className="h-3.5 w-3.5" />
          </span>
          <input
            type="text"
            placeholder="SEARCH NOTE..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border-2 border-black rounded-none pl-9 pr-3 py-2 text-xs font-black uppercase placeholder-gray-400 bg-white text-black"
          />
        </div>

        {/* Category Dropdown */}
        <div className="relative">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as Category | 'All')}
            className="w-full border-2 border-black rounded-none px-3 py-2 text-xs font-black uppercase bg-white text-black cursor-pointer appearance-none"
          >
            <option value="All">ALL CATEGORIES</option>
            {Object.values(CATEGORIES).map((spec) => (
              <option key={spec.id} value={spec.id}>
                {spec.label.toUpperCase()}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center pr-1 text-black">
            <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

        {/* Date Filter Selection */}
        <div className="relative">
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value as DateFilterType)}
            className="w-full border-2 border-black rounded-none px-3 py-2 text-xs font-black uppercase bg-white text-black cursor-pointer appearance-none"
          >
            <option value="all">ALL DATES</option>
            <option value="this-month">THIS MONTH [JUN]</option>
            <option value="last-month">LAST MONTH [MAY]</option>
            <option value="custom">CUSTOM RANGE</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center pr-1 text-black">
            <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>

        {/* Toggle Sort order */}
        <button
          onClick={() => setSortDirection(prev => prev === 'desc' ? 'asc' : 'desc')}
          className="flex items-center justify-between border-2 border-black rounded-none bg-white px-3 py-2 text-xs font-black uppercase text-black hover:bg-gray-100 cursor-pointer text-left"
        >
          <span className="flex items-center gap-1">
            <ArrowUpDown className="h-3.5 w-3.5" />
            SORT:
          </span>
          <span className="text-blue-650 text-blue-600 font-black">
            {sortDirection === 'desc' ? 'NEW' : 'OLD'}
          </span>
        </button>
      </div>

      {/* Custom Date Range Picker Fields */}
      {dateFilter === 'custom' && (
        <div 
          id="custom-date-fields" 
          className="p-4 bg-[#EFFF00]/10 border-b-2 border-black grid grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-[9px] font-black uppercase tracking-wider text-black mb-1">
              Start Date (from)
            </label>
            <input
              type="date"
              value={customStart}
              onChange={(e) => setCustomStart(e.target.value)}
              className="w-full border-2 border-black rounded-none px-2.5 py-1.5 text-xs font-black bg-white"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black uppercase tracking-wider text-black mb-1">
              End Date (to)
            </label>
            <input
              type="date"
              value={customEnd}
              onChange={(e) => setCustomEnd(e.target.value)}
              className="w-full border-2 border-black rounded-none px-2.5 py-1.5 text-xs font-black bg-white"
            />
          </div>
        </div>
      )}

      {/* Table & List Area */}
      {filteredExpenses.length === 0 ? (
        <div id="no-filtered-expenses" className="flex flex-col items-center justify-center p-12 text-slate-400">
          <div className="rounded-none border-2 border-dashed border-black p-4 mb-3 text-black">
            <Inbox className="h-8 w-8 stroke-[2.5]" />
          </div>
          <span className="text-sm font-black uppercase text-black">No transaction logs available</span>
          <p className="text-xs font-bold text-slate-400 uppercase mt-1 max-w-xs text-center">
            Pivoting dates / search queries will release records.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-black bg-slate-100 text-black font-black text-[10px] uppercase tracking-widest">
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Description Note</th>
                  <th className="px-5 py-3.5 text-right">Amount</th>
                  <th className="px-5 py-3.5 text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/15 bg-white">
                {filteredExpenses.map((e) => {
                  return (
                    <tr 
                      key={e.id} 
                      id={`expense-row-${e.id}`}
                      className="group text-sm hover:bg-[#EFFF00] transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <span className="text-[10px] font-black border-2 border-black px-2 py-0.5 uppercase bg-white text-black inline-block">
                          {e.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs font-mono text-black">
                        {e.date.replace(/-/g, '.')}
                      </td>
                      <td className="px-5 py-3.5 text-black font-bold max-w-xs truncate">
                        {e.note || <span className="text-slate-400 italic font-mono font-medium lowercase">no note</span>}
                      </td>
                      <td className="px-5 py-3.5 text-right font-black text-black text-base">
                        {currencySymbol}
                        {e.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => onEditExpense(e)}
                            title="Edit transaction"
                            className="border border-black bg-white hover:bg-black hover:text-[#EFFF00] p-1.5 transition text-black cursor-pointer"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteExpense(e.id)}
                            title="Delete transaction"
                            className="border border-black bg-white hover:bg-red-500 hover:text-white p-1.5 transition text-black cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="sm:hidden divide-y divide-black/15 bg-white">
            {filteredExpenses.map((e) => {
              return (
                <div 
                  key={e.id} 
                  id={`expense-card-${e.id}`}
                  className="p-4 flex flex-col gap-2 hover:bg-[#EFFF00]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black border-2 border-black px-2.5 py-0.5 uppercase bg-white text-black inline-block">
                      {e.category}
                    </span>
                    <span className="text-base font-black text-black">
                      {currencySymbol}{e.amount.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-xs font-bold uppercase text-black">
                    {e.note || <span className="text-slate-350 font-mono italic">no customized note</span>}
                  </p>

                  <div className="flex items-center justify-between mt-1 pt-1 border-t border-black/10">
                    <span className="text-xs font-mono text-black">
                      {e.date.replace(/-/g, '.')}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEditExpense(e)}
                        className="border border-black bg-white p-1 hover:bg-black hover:text-white"
                      >
                        <Edit className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => onDeleteExpense(e.id)}
                        className="border border-black bg-white p-1 hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Table Footer */}
      <div className="border-t-2 border-black p-4 flex justify-between bg-white items-center">
        <span className="text-xs font-bold italic font-serif text-[#555555]">
          Showing {filteredExpenses.length} of {expenses.length} journal logs
        </span>
        <span className="text-[10px] font-black uppercase text-blue-650 text-blue-600 flex items-center gap-1">
          <Check className="h-3 w-3" />
          LOCAL HYDRATION SYNC
        </span>
      </div>
    </div>
  );
};
