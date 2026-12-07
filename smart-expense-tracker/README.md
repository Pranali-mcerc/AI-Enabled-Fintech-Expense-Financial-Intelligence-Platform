# Smart Expense Tracker Web App

A working full-stack MVP for recording income and expenses, viewing monthly totals and category spending, setting monthly category budgets, deleting transactions, and importing simple CSV files.

## Tech stack
- Frontend: React 18 + Vite + responsive custom CSS
- Backend: Node.js + Express
- Database: SQLite (`better-sqlite3`) — local setup is intentionally lightweight for a quick student demo
- Authentication: JWT + bcrypt password hashing

> Scope note: This submission-ready MVP does not yet implement Prisma/PostgreSQL, bank integrations, real receipt OCR, live foreign-exchange rates, recurring-payment scheduler, or PWA offline caching. Do not claim those features are implemented. They are documented future enhancements.

## Requirements
Install Node.js 18 or newer. Internet is required for the first dependency installation.

## Run locally
Open a terminal in the project root:

```bash
npm install
npm run install:all
```

Create `server/.env` by copying `server/.env.example`. You may keep the local development secret for a classroom demo; use a strong secret for deployment.

Start both apps from the project root:

```bash
npm run dev
```

Open http://localhost:5173. The API runs at http://localhost:3001. The SQLite database file is created automatically at `server/expenses.db`.

## CSV format
Use a header row with these columns in this order:

```csv
date,description,amount,type,category
2026-12-01,Salary,25000,income,Salary
2026-12-02,Groceries,850,expense,Food
```

The CSV importer is a simple comma-separated demo importer; it is not intended for complex bank exports containing quoted commas.

## Main API routes
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/transactions`, `POST /api/transactions`, `DELETE /api/transactions/:id`
- `GET /api/budgets`, `POST /api/budgets`
- `GET /api/reports/summary?month=YYYY-MM`
- `POST /api/import/csv`
- `GET /api/health`

## Suggested demo flow
1. Register an account.
2. Add an income transaction (e.g. Salary 25000).
3. Add a few expenses in different categories.
4. Show monthly income, expenses, balance, and category breakdown.
5. Set a category budget and import the sample CSV.

## Security and production notes
This is an educational local MVP. Before public deployment, configure a strong `JWT_SECRET`, restrict CORS to the deployed frontend, add rate limiting and request validation, use HTTPS, add database backups, and review authentication/session handling.
