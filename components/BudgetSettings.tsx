"use client"
import React, { useState } from 'react';
import { Expense, Budget, Category } from '../utils/types';
import { CATEGORIES } from '../utils/constants';
import { Settings, Save, RefreshCw, X, Sliders } from 'lucide-react';

interface BudgetSettingsProps {
  budgets: Budget[];
  onUpdateBudgets: (newBudgets: Budget[]) => void;
  currencySymbol: string;
}

export const BudgetSettings: React.FC<BudgetSettingsProps> = ({
  budgets,
  onUpdateBudgets,
  currencySymbol,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempBudgets, setTempBudgets] = useState<Budget[]>([]);

  const handleOpen = () => {
    setTempBudgets(budgets.map((b) => ({ ...b })));
    setIsOpen(true);
  };

  const handleAmountChange = (category: Category, value: string) => {
    const rawVal = parseFloat(value);
    const validatedLimit = isNaN(rawVal) || rawVal < 0 ? 0 : rawVal;
    
    setTempBudgets((prev) =>
      prev.map((b) => (b.category === category ? { ...b, limit: validatedLimit } : b))
    );
  };

  const handleSave = () => {
    onUpdateBudgets(tempBudgets);
    setIsOpen(false);
  };

  const handleResetDefaults = () => {
    const defaults: Budget[] = [
      { category: 'Food', limit: 400 },
      { category: 'Transport', limit: 150 },
      { category: 'Bills', limit: 600 },
      { category: 'Entertainment', limit: 200 },
      { category: 'Other', limit: 150 },
    ];
    setTempBudgets(defaults);
  };

  return (
    <div id="budget-settings-module" className="relative inline-block text-left">
      <button
        id="btn-trigger-budget-config"
        onClick={handleOpen}
        className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-4 py-2.5 text-xs font-black uppercase text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#EFFF00] transition active:translate-x-0.5 active:translate-y-0.5"
      >
        <Sliders className="h-4 w-4" />
        Configure Budgets
      </button>

      {isOpen && (
        <div 
          id="budget-settings-modal" 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
        >
          <div className="relative w-full max-w-md bg-white border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-6">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-black" />
                <h3 className="text-xl font-black uppercase tracking-tight text-black">Monthly Budgets</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="border-2 border-black p-1 hover:bg-[#EFFF00] text-black"
              >
                <X className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-4 mb-6">
              <p className="text-[11px] font-bold uppercase text-gray-500 tracking-wide">
                Define the max spend constraints per category to raise active dashboard indicators.
              </p>

              {tempBudgets.map((b) => {
                return (
                  <div key={b.category} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="h-3 w-3 border border-black bg-black" />
                      <span className="text-xs font-black uppercase tracking-wider text-black">
                        {b.category} Limit
                      </span>
                    </div>

                    <div className="relative border-2 border-black w-36 bg-gray-50">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-black text-black">
                        {currencySymbol}
                      </span>
                      <input
                        type="number"
                        min="0"
                        placeholder="0"
                        value={b.limit || ''}
                        onChange={(e) => handleAmountChange(b.category, e.target.value)}
                        className="w-full pl-7 pr-3 py-1.5 text-right text-xs font-black text-black bg-transparent outline-none focus:ring-0 border-none"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between border-t-2 border-black pt-4 bg-white">
              <button
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-gray-500 hover:text-red-500 hover:underline"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Defaults
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsOpen(false)}
                  className="border-2 border-black px-3 py-1.5 text-[10px] font-black uppercase text-black hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-1.5 text-[10px] font-black uppercase border-2 border-black hover:bg-blue-600 hover:text-white transition"
                >
                  <Save className="h-3 w-3" />
                  Save Edits
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
