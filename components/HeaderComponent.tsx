"use client"
import React from 'react';
import { Budget } from '../utils/types';
import { BudgetSettings } from './BudgetSettings';
import { Download, Upload } from 'lucide-react';

interface HeaderProps {
  budgets: Budget[];
  currencyCode: string;
  onCurrencyChange: (code: string) => void;
  onExportJSON: () => void;
  onImportClick: () => void;
  onUpdateBudgets: (b: Budget[]) => void;
  activeCurrencySymbol: string;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}

export const HeaderComponent: React.FC<HeaderProps> = ({
  budgets,
  currencyCode,
  onCurrencyChange,
  onExportJSON,
  onImportClick,
  onUpdateBudgets,
  activeCurrencySymbol,
  fileInputRef,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-2 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 bg-[#EFFF00] border border-black inline-block" />
        <span className="text-xs font-black uppercase tracking-widest">SYSTEM CONFORMS: PERSISTENT STORAGE</span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative border-2 border-black bg-white px-3.5 py-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#EFFF00] transition duration-150">
          <span className="text-xs font-black uppercase tracking-tight text-black mr-2">CURRENCY:</span>
          <select value={currencyCode} onChange={(e) => onCurrencyChange(e.target.value)} className="text-xs font-black uppercase bg-transparent outline-none border-none cursor-pointer focus:ring-0 text-black pr-5">
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center pr-1 text-black">
            <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
          </div>
        </div>

        <BudgetSettings budgets={budgets} onUpdateBudgets={onUpdateBudgets} currencySymbol={activeCurrencySymbol} />

        <div className="inline-flex border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-0.5 bg-white">
          <button onClick={onExportJSON} title="Backup as JSON" className="p-2 hover:bg-[#EFFF00] transition cursor-pointer text-black font-black" id="btn-backup-db">
            <Download className="h-4 w-4" />
          </button>
          <button onClick={onImportClick} title="Restore from JSON backup" className="p-2 hover:bg-[#EFFF00] transition cursor-pointer text-black font-black" id="btn-restore-db">
            <Upload className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};