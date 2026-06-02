'use client'
import React, { useState, useEffect, useRef } from 'react';
import { Expense, Budget, Category } from '../utils/types';
import { INITIAL_EXPENSES, INITIAL_BUDGETS, CURRENCY_LIST } from '../utils/constants';
import { SummaryCards } from './SummaryCards';
import { ExpenseCharts } from './ExpenseCharts';
import { BudgetSettings } from './BudgetSettings';
import { ExpenseForm } from './ExpenseForms';
import { ExpenseList } from './ExpenseLists';
import { HeaderComponent } from './HeaderComponent';
import { Info, Check, AlertCircle, X } from 'lucide-react';

export default function AppClient() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [currencyCode, setCurrencyCode] = useState<string>('INR');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    //here we catch the data
    const cachedExpenses = localStorage.getItem('expense_tracker_logs');
    const cachedBudgets = localStorage.getItem('expense_tracker_budgets');
    const cachedCurrency = localStorage.getItem('expense_tracker_currency');

    if (cachedExpenses) {
      try {
        setExpenses(JSON.parse(cachedExpenses));
      } catch (e) {
        setExpenses(INITIAL_EXPENSES);
      }
    } else {
      setExpenses(INITIAL_EXPENSES);
      localStorage.setItem('expense_tracker_logs', JSON.stringify(INITIAL_EXPENSES));
    }

    if (cachedBudgets) {
      try {
        setBudgets(JSON.parse(cachedBudgets));
      } catch (e) {
        setBudgets(INITIAL_BUDGETS);
      }
    } else {
      setBudgets(INITIAL_BUDGETS);
      localStorage.setItem('expense_tracker_budgets', JSON.stringify(INITIAL_BUDGETS));
    }

    if (cachedCurrency) {
      setCurrencyCode(cachedCurrency);
    } else {
      setCurrencyCode('INR');
      localStorage.setItem('expense_tracker_currency', 'INR');
    }
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const activeCurrencySymbol = CURRENCY_LIST.find((c) => c.code === currencyCode)?.symbol || '₹';

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
  };

  const handleAddOrEditExpense = (expenseData: { amount: number; category: Category; date: string; note?: string; }) => {
    let updated: Expense[];

    if (editingExpense) {
      updated = expenses.map((e) => (e.id === editingExpense.id ? { ...e, ...expenseData } : e));
      setEditingExpense(null);
      showToast('EXPENSE RECORD SUCCESSFULLY MODIFIED.', 'success');
    } else {
      const newExp: Expense = { id: `exp-${Date.now()}-${Math.floor(Math.random() * 1000)}`, ...expenseData };
      updated = [newExp, ...expenses];
      showToast('NEW TRANSACTION SUCCESSFULLY COMMITTED.', 'success');
    }

    setExpenses(updated);
    localStorage.setItem('expense_tracker_logs', JSON.stringify(updated));
  };

  const handleDeleteExpense = (id: string) => {
    const confirmation = window.confirm('Are you absolutely sure you want to delete this expenditure log? This action is irreversible.');
    if (!confirmation) return;

    const updated = expenses.filter((e) => e.id !== id);
    setExpenses(updated);
    localStorage.setItem('expense_tracker_logs', JSON.stringify(updated));

    if (editingExpense?.id === id) {
      setEditingExpense(null);
    }

    showToast('EXPENSE TRANSACTION LOG DELETED.', 'info');
  };

  const handleUpdateBudgets = (newBudgets: Budget[]) => {
    setBudgets(newBudgets);
    localStorage.setItem('expense_tracker_budgets', JSON.stringify(newBudgets));
    showToast('CATEGORY BUDGET CONSTRAINTS SAVED.', 'success');
  };

  const handleCurrencyChange = (code: string) => {
    setCurrencyCode(code);
    localStorage.setItem('expense_tracker_currency', code);
    showToast(`CURRENCY CONVERTED TO ${code}`, 'info');
  };

  const handleExportJSON = () => {
    const backup = { expenses, budgets, currencyCode, exportedAt: new Date().toISOString(), app: 'Expense Tracker' };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ledger_db_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('DATABASE BACKUP JSON EXPORTED.', 'success');
  };

  const handleImportJSONClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportJSONFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content);

        if (Array.isArray(parsed.expenses) && Array.isArray(parsed.budgets)) {
          setExpenses(parsed.expenses);
          setBudgets(parsed.budgets);
          if (parsed.currencyCode) {
            setCurrencyCode(parsed.currencyCode);
            localStorage.setItem('expense_tracker_currency', parsed.currencyCode);
          }
          localStorage.setItem('expense_tracker_logs', JSON.stringify(parsed.expenses));
          localStorage.setItem('expense_tracker_budgets', JSON.stringify(parsed.budgets));
          showToast('LEDGER RESTORE COMPLETED SUCCESS!', 'success');
        } else {
          showToast('INVALID DATABASE SCHEMA STRUCTURE.', 'error');
        }
      } catch (err) {
        showToast('PARSING ERROR: SOUND JSON DETECTED.', 'error');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div id="global-toast" className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xs font-black uppercase tracking-wider animate-slideIn ${toast.type === 'success' ? 'bg-[#EFFF00] text-black' : toast.type === 'error' ? 'bg-rose-500 text-white' : 'bg-[#2563eb] text-white'}`}>
          {toast.type === 'success' && <Check className="h-4 w-4 stroke-3" />}
          {toast.type === 'error' && <AlertCircle className="h-4 w-4 stroke-3" />}
          {toast.type === 'info' && <Info className="h-4 w-4 stroke-3" />}
          <span>{toast.message}</span>
          <button onClick={() => setToast(null)} className="ml-1 text-black hover:opacity-75 cursor-pointer"><X className="h-4 w-4 stroke-3" /></button>
        </div>
      )}

      <HeaderComponent
        budgets={budgets}
        currencyCode={currencyCode}
        onCurrencyChange={handleCurrencyChange}
        onExportJSON={handleExportJSON}
        onImportClick={handleImportJSONClick}
        onUpdateBudgets={handleUpdateBudgets}
        activeCurrencySymbol={activeCurrencySymbol}
        fileInputRef={fileInputRef}
      />

      <SummaryCards expenses={expenses} budgets={budgets} currencySymbol={activeCurrencySymbol} />

      <ExpenseCharts expenses={expenses} budgets={budgets} currencySymbol={activeCurrencySymbol} />

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start my-8">
        <div className="lg:col-span-1 lg:sticky lg:top-6">
          <ExpenseForm onSubmit={handleAddOrEditExpense} editingExpense={editingExpense} onCancelEdit={() => setEditingExpense(null)} currencySymbol={activeCurrencySymbol} />
        </div>

        <div className="lg:col-span-2">
          <ExpenseList expenses={expenses} onEditExpense={(e) => setEditingExpense(e)} onDeleteExpense={handleDeleteExpense} currencySymbol={activeCurrencySymbol} />
        </div>
      </main>

      {/* hidden file input for import */}
      <input ref={fileInputRef} type="file" accept=".json" onChange={handleImportJSONFile} className="hidden" />
    </div>
  );
}
