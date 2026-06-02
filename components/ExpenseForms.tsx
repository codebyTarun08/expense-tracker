'use client'
import React, { useState, useEffect } from 'react';
import { Expense, Budget, Category } from '../utils/types';
import { CATEGORIES } from '../utils/constants';
import { getNextJuneFirstString } from '../utils/date';
import { PlusCircle, Edit3, X, Calendar, DollarSign, FileText } from 'lucide-react';

interface ExpenseFormProps {
  onSubmit: (expenseData: { amount: number; category: Category; date: string; note?: string }) => void;
  editingExpense: Expense | null;
  onCancelEdit: () => void;
  currencySymbol: string;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({
  onSubmit,
  editingExpense,
  onCancelEdit,
  currencySymbol,
}) => {
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<Category | ''>('');
  const [date, setDate] = useState<string>('');
  const [note, setNote] = useState<string>('');

  // Form error states
  const [errors, setErrors] = useState<{ amount?: string; category?: string; date?: string }>({});

  const MAX_DATE_STR = getNextJuneFirstString();

  useEffect(() => {
    if (editingExpense) {
      setAmount(editingExpense.amount.toString());
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
      setNote(editingExpense.note || '');
      setErrors({});
    } else {
      setAmount('');
      setCategory('');
      setDate(MAX_DATE_STR);
      setNote('');
      setErrors({});
    }
  }, [editingExpense]);

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    
    // Amount validation
    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount)) {
      newErrors.amount = 'Amount is required and must be a valid number.';
    } else if (parsedAmount <= 0) {
      newErrors.amount = 'Amount must be a positive number greater than zero.';
    }

    // Category validation
    if (!category) {
      newErrors.category = 'A spending category is strictly required.';
    }

    // Date validation
    if (!date) {
      newErrors.date = 'Transaction date is required.';
    } else {
      const selectedDate = new Date(date);
      const limitDate = new Date(MAX_DATE_STR);
      if (selectedDate > limitDate) {
        newErrors.date = 'Future spending log entries beyond the allowed date are not allowed.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    onSubmit({
      amount: parseFloat(amount),
      category: category as Category,
      date,
      note: note.trim() || undefined,
    });

    if (!editingExpense) {
      setAmount('');
      setCategory('');
      setDate(MAX_DATE_STR);
      setNote('');
    }
  };

  return (
    <div 
      id="expense-form-panel" 
      className="border-3 border-black bg-white p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="flex items-center justify-between mb-4 border-b-2 border-black pb-3">
        <h3 className="text-xl font-black uppercase text-black flex items-center gap-2">
          {editingExpense ? 'Modify Entry' : 'Quick Add'}
        </h3>

        {editingExpense && (
          <button
            onClick={onCancelEdit}
            type="button"
            className="border-2 border-black bg-red-500 text-white px-2.5 py-1 text-[10px] font-black uppercase tracking-wider hover:bg-black transition-colors duration-100"
          >
            Cancel [X]
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Amount Input */}
        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
            Amount ({currencySymbol})
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black font-black text-sm">
              {currencySymbol}
            </span>
            <input
              type="number"
              step="any"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border-2 border-black rounded-none pl-8 pr-4 py-2.5 text-base font-black uppercase text-black placeholder:text-gray-300 focus:bg-[#EFFF00]/10 bg-white"
            />
          </div>
          {errors.amount && (
            <p className="mt-1 text-[10px] font-black uppercase text-red-650 tracking-tight text-red-500">
              * {errors.amount}
            </p>
          )}
        </div>

        {/* Category Input */}
        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
            Category
          </label>
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full border-2 border-black rounded-none px-3 py-2.5 text-xs font-bold uppercase text-black bg-white focus:bg-[#EFFF00]/10 cursor-pointer appearance-none"
            >
              <option value="" disabled>-- CHOOSE CATEGORY --</option>
              {Object.values(CATEGORIES).map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.label.toUpperCase()}
                </option>
              ))}
            </select>
            {/* Native dropdown custom indicator */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-black">
              <svg className="h-4 w-4 fill-current stroke-2" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
          {errors.category && (
            <p className="mt-1 text-[10px] font-black uppercase text-red-650 tracking-tight text-red-500">
              * {errors.category}
            </p>
          )}
        </div>

        {/* Date Input */}
        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
            Date Calendar
          </label>
          <input
            type="date"
            max={MAX_DATE_STR}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border-2 border-black rounded-none px-3 py-2.5 text-xs font-black text-black bg-white focus:bg-[#EFFF00]/10"
          />
          {errors.date && (
            <p className="mt-1 text-[10px] font-black uppercase text-red-650 tracking-tight text-red-500">
              * {errors.date}
            </p>
          )}
        </div>

        {/* Note Input */}
        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
            Note (Optional)
          </label>
          <textarea
            rows={2}
            placeholder="E.G. WHOLE FOODS MARKET, UBER RIDE"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full border-2 border-black rounded-none px-3 py-2.5 text-xs font-bold uppercase text-black placeholder:text-gray-300 focus:bg-[#EFFF00]/10 bg-white resize-none"
          />
        </div>

        {/* Submit Action Block */}
        <button
          type="submit"
          className="w-full bg-black text-white p-3.5 font-black uppercase tracking-widest border-2 border-black hover:bg-blue-600 hover:text-white transition-colors duration-150 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
        >
          {editingExpense ? 'Commit Changes' : 'Commit Expense'}
        </button>
      </form>
    </div>
  );
};
