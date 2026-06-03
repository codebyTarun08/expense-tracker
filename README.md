# Expense Tracker

## Overview

Expense Tracker is a modern personal finance web application built to help users track income, expenses, budgets, and saving goals in a clean, easy-to-use interface. The app emphasizes fast interactions, intuitive categorization, and meaningful spending insights.

## Tech Stack

- **Frontend:** React
- **Language:** TypeScript
- **Bundler / Build:** turbopack
- **Styling:** Tailwind CSS 
- **State Management:** React hooks and context
- **Data Persistence:** Browser local storage (with optional support for cloud sync or external database)

## Functionality Workflow

1. **Add Transactions**
   - Users can create new income or expense entries with a title, amount, category, date, and notes.
   - Transactions are immediately validated and added to the activity list.

2. **Categorize Spending**
   - Each transaction is grouped into categories such as Food, Transport, Utilities, Housing, and Savings.
   - The category breakdown is used to display visual summaries and filter views.

3. **View History**
   - Users can browse recent transactions, search by text, filter by date range, and sort by amount, date, or category.
   - A summary dashboard shows totals for income, expenses, and overall balance.

4. **Track Budgets and Goals**
   - Users can define spending targets or savings goals and compare progress against those benchmarks.
   - Alerts or visual cues highlight when a budget is approaching its limit.

5. **Persist Data**
   - Transaction history and user preferences are stored locally so the application stays available offline.
   - Local storage ensures data remains across refreshes and browser restarts.

## Design Overview

- **Responsive UI**: Designed to work well on desktop and mobile screens, with adaptive layouts for compact and expanded displays.
- **Component-driven architecture**: The interface is composed of reusable components such as transaction cards, charts, filters, and input forms.
- **Clear visual hierarchy**: Key financial metrics are displayed prominently, while transaction details remain easy to scan.
- **Accessible interactions**: Form controls, buttons, and navigation elements are optimized for keyboard and touch input.

## Core Features

- Add, edit, and delete transactions
- Categorize income and expenses
- View balance, total income, and total expenses
- Filter transactions by category and date range
- Sort transaction history by date, amount, and category
- Persistent storage using browser local storage
- Responsive layout for mobile and desktop

## Advanced Features

- **Dashboard analytics**: Category breakdowns, spending trends, and balance summaries.
- **Budget management**: Set monthly budgets and monitor remaining amounts.
- **Search and filtering**: Full-text search across transaction titles and notes plus custom filters.
- **Custom categories**: Add or edit categories to match user-specific spending habits.
- **Import / export support**: Export transactions to CSV or JSON for backups and reporting.
- **Theming**: Light and dark mode support with smooth UI transitions.
- **Offline-first behavior**: Work offline with local caching and synchronization readiness.