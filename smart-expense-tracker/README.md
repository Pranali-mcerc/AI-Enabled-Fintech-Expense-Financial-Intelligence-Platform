# 💰 FinTech Expense & Financial Intelligence Platform

A full-stack Smart Expense Tracker Web Application designed to help users manage income, track expenses, monitor monthly budgets, and analyze their financial activities through a simple and interactive dashboard.

## 🚀 Project Overview

The platform provides a centralized solution for personal expense management. Users can record income and expenses, monitor monthly financial summaries, manage category-wise budgets, and import transaction data using CSV files.

## ✨ Key Features

- **User Authentication:** Secure registration and login using JWT and bcrypt password hashing.
- **Income & Expense Tracking:** Add, view, and delete financial transactions.
- **Financial Dashboard:** View monthly income, expenses, and balance.
- **Category-wise Analysis:** Monitor spending across different categories.
- **Budget Management:** Set monthly budgets for individual expense categories.
- **CSV Import:** Import transactions using a structured CSV file.
- **REST API:** Backend API endpoints for authentication, transactions, budgets, and reports.
- **Responsive Interface:** User-friendly frontend with responsive styling.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | SQLite |
| Authentication | JWT, bcrypt |
| Styling | Custom CSS |
| CSV Processing | CSV Import |

## 🏗️ Project Architecture

```text
Smart-Expense-Tracker/
│
├── client/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js 18 or newer
- npm
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Pranali-mcerc/AI-Enabled-Fintech-Expense-Financial-Intelligence-Platform.git
```

### Step 2: Navigate to Project

```bash
cd AI-Enabled-Fintech-Expense-Financial-Intelligence-Platform
```

### Step 3: Install Dependencies

```bash
npm install
npm run install:all
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `server` folder using `.env.example` as a reference.

Configure a strong JWT secret before deployment.

### Step 5: Start the Application

```bash
npm run dev
```

### Step 6: Open in Browser

Frontend: http://localhost:5173

Backend API: http://localhost:3001

## 📊 CSV Import Format

The application supports importing transaction data using the following CSV structure:

```csv
date,description,amount,type,category
2026-12-01,Salary,25000,income,Salary
2026-12-02,Groceries,850,expense,Food
```

Note: The current CSV importer supports a simple comma-separated format.

## 🔗 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | User login |
| GET | /api/transactions | Fetch transactions |
| POST | /api/transactions | Add transaction |
| DELETE | /api/transactions/:id | Delete transaction |
| GET | /api/budgets | Fetch budgets |
| POST | /api/budgets | Create budget |
| GET | /api/reports/summary | Monthly financial summary |
| POST | /api/import/csv | Import CSV transactions |
| GET | /api/health | API health check |

## 🔮 Future Enhancements

- AI-powered financial insights and spending recommendations.
- Smart expense categorization.
- Receipt scanning using OCR.
- Bank account integration.
- Multi-currency expense tracking.
- Recurring payment management.
- Advanced financial analytics.
- Progressive Web App (PWA) support.

*These are planned enhancements and are not part of the current MVP.*

## 🔐 Security Notes

This project is currently an educational MVP intended for local demonstration.

Before production deployment:
- Configure a strong JWT secret.
- Restrict CORS to trusted frontend origins.
- Enable HTTPS.
- Add rate limiting and request validation.
- Configure database backups.
- Review authentication and session security.

## 👩‍💻 Developer

**Pranali Golesar**

BE Artificial Intelligence & Data Science

GitHub: https://github.com/Pranali-mcerc

---

⭐ If you find this project interesting, feel free to explore the repository!