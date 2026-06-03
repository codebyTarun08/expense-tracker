# Expense Tracker

## Overview

Expense Tracker is a modern personal finance web application built to help users track income, expenses, budgets, and saving goals in a clean, easy-to-use interface. The app emphasizes fast interactions, intuitive categorization, and meaningful spending insights.

## Tech Stack

- **Frontend:** React/Next JS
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

3. **View History**
   - Users can browse recent transactions, search by text, filter by date range, and sort by amount, date, or category.
   - A summary dashboard shows totals for income, expenses, and overall balance.

4. **Track Budgets and Goals**
   - Alerts or visual cues highlight when a budget is approaching its limit.

5. **Persist Data**
   - Local storage ensures data remains across refreshes and browser restarts.

## Design Overview

- **Responsive UI**: Designed to work well on desktop and mobile screens, with adaptive layouts for compact and expanded displays.
- **Component based architecture**: The interface is composed of reusable components.
- **Clear visual hierarchy**: Key financial metrics are displayed

## Core Features

- Add, edit, and delete transactions
- Categorize income and expenses
- View balance, total income, and total expenses
- Filter transactions by category and date range
- Sort transaction history by date, amount, and category
- Persistent storage using browser local storage

## Advanced Features

- **Dashboard analytics**: Category breakdowns, spending trends, and balance summaries.
- **Budget management**: Set monthly budgets and monitor remaining amounts.
- **Search and filtering**: Full-text search across transaction titles and notes plus custom filters.
- **Custom categories**: Add or edit categories to match user-specific spending habits.
- **Import / export support**: Export transactions to CSV or JSON for backups and reporting.

## Run Locally

### Prerequisites

- Node.js installed
- npm available from the command line

### Steps

1. Open a terminal in the project folder:
   ```powershell
   cd "D:\expense-tracker"
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the development server:
   ```powershell
   npm run dev
   ```
4. Open the app in your browser at the local URL `http://localhost:3000`shown by the dev server.


## What Works

- Adding new transactions with title, amount, category, date, and optional notes
- Editing and deleting existing transaction entries
- Viewing transaction history in a list format
- Basic category filtering and sorting of entries
- Persistent storage of transaction data in the browser using local storage
- Responsive layout for desktop and mobile views

## What Does Not Work Yet / Known Limitations

- Cloud sync or multi-device data synchronization is not implemented
- Some advanced budget tracking views or goal progress charts may be placeholders or partially implemented
- User authentication and profile management are not included

## What I Would Improve With More Time

- Add a real backend or cloud storage layer for cross-device sync and data backup
- Add goal tracking dashboards with clearer progress indicators and visual budgeting alerts
- Improve filtering and reporting for monthly summaries, category trends, and recurring expenses
