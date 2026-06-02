import React from 'react';
import AppClient from '../components/AppClient';

export default function Page() {
  // Server component — renders a client shell for interactive parts.
  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans selection:bg-[#EFFF00] selection:text-black p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <header id="main-header" className="flex flex-col md:flex-row justify-between items-baseline border-b-4 border-black pb-4 mb-6 gap-4">
          <div>
            <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-none uppercase select-none">Ledger</h1>
            <p className="text-xs sm:text-sm font-bold tracking-widest text-gray-400 mt-2 uppercase">Expense Tracking System</p>
          </div>
          <div className="text-left md:text-right">
            <div className="text-xs sm:text-sm font-black uppercase tracking-widest text-[#666666]">Current Cycle</div>
            <div className="text-3xl sm:text-4xl font-black uppercase tracking-tighter mt-1">JUN '26</div>
          </div>
        </header>

        {/* Client-managed interactive application */}
        <AppClient />

        <footer id="app-credits" className="py-12 border-t-4 border-black text-center mt-12">
          <p className="text-xs font-black uppercase text-black tracking-widest">LEDGER IS AN OFFLINE-FIRST PREMIUM FINANCIAL LEDGER. DATA SAVED IN PRIVATE LOCAL CACHE.</p>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-2">EXPENSE TRACKING SYSTEM MADE WITH <span role="img" aria-label="love" className="text-red-600">❤️</span> BY TARUN</p>
        </footer>
      </div>
    </main>
  );
}
