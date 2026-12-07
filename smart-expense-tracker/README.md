# AI-Enabled FinTech Expense & Financial Intelligence Platform

A full-stack web application designed to simplify personal financial management through income and expense tracking, budget management, monthly financial summaries, and category-wise spending analysis.

## Project Overview

The AI-Enabled FinTech Expense & Financial Intelligence Platform is a web-based application that helps users manage their daily financial activities in one place.

Users can record income and expenses, monitor their monthly financial performance, manage category-wise budgets, and import transaction records using CSV files.

The project demonstrates full-stack web development concepts, REST API integration, database management, and user authentication.

## Key Features

- User Registration and Login
- JWT-Based Authentication
- Income and Expense Management
- Add, View, and Delete Transactions
- Monthly Financial Dashboard
- Income, Expense, and Balance Summary
- Category-Wise Spending Analysis
- Monthly Category Budget Management
- CSV Transaction Import
- REST API Integration
- Responsive User Interface

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Node.js |
| Framework | Express.js |
| Database | SQLite |
| Authentication | JWT |
| Password Security | bcrypt |
| Styling | Custom CSS |
| Version Control | Git and GitHub |

## Project Architecture

```text
AI-Enabled-FinTech-Expense-Platform/
|
|-- client/
|   |-- src/
|   |-- public/
|   |-- package.json
|
|-- server/
|   |-- index.js
|   |-- .env.example
|   |-- package.json
|
|-- package.json
|-- .gitignore
|-- README.md
```

## Installation and Setup

### Prerequisites

- Node.js 18 or above
- npm
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Pranali-mcerc/AI-Enabled-Fintech-Expense-Financial-Intelligence-Platform.git
```

### Step 2: Navigate to the Project Directory

```bash
cd AI-Enabled-Fintech-Expense-Financial-Intelligence-Platform
```

### Step 3: Install Dependencies

```bash
npm install
npm run install:all
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the server directory using `.env.example` as a reference.

Configure the required environment variables, including a strong JWT secret.

### Step 5: Run the Application

```bash
npm run dev
```

### Step 6: Access the Application

Frontend:
http://localhost:5173

Backend API:
http://localhost:3001

## CSV Import Format

The application supports importing transaction records through CSV files.

Example:

```csv
date,description,amount,type,category
2026-12-01,Salary,25000,income,Salary
2026-12-02,Groceries,850,expense,Food
2026-12-03,Travel,500,expense,Transport
```

Note: The current CSV importer supports a simple comma-separated format.

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | User Registration |
| POST | /api/auth/login | User Login |
| GET | /api/transactions | Fetch Transactions |
| POST | /api/transactions | Add Transaction |
| DELETE | /api/transactions/:id | Delete Transaction |
| GET | /api/budgets | Fetch Budgets |
| POST | /api/budgets | Create Budget |
| GET | /api/reports/summary | Monthly Financial Summary |
| POST | /api/import/csv | Import CSV Transactions |
| GET | /api/health | API Health Check |

## Future Enhancements

The following features are planned for future development:

- AI-Powered Financial Insights
- Intelligent Expense Categorization
- Receipt Scanning Using OCR
- Bank Account Integration
- Multi-Currency Expense Tracking
- Recurring Payment Management
- Advanced Financial Analytics
- Progressive Web App Support

Note: These are planned enhancements and are not implemented in the current MVP.

## Security Considerations

This project is currently an educational MVP intended for demonstration purposes.

Before production deployment:

- Configure a strong JWT secret.
- Enable HTTPS.
- Restrict CORS to trusted frontend origins.
- Implement rate limiting.
- Validate incoming API requests.
- Configure database backups.
- Review authentication and session security.

## Learning Outcomes

Through this project, I gained practical experience in:

- Full-Stack Web Application Development
- React.js Frontend Development
- REST API Development
- Node.js and Express.js
- Database Integration Using SQLite
- JWT-Based Authentication
- Git and GitHub Version Control

## Developer

**Pranali Golesar**

BE Artificial Intelligence and Data Science

GitHub: https://github.com/Pranali-mcerc

## Project Repository

https://github.com/Pranali-mcerc/AI-Enabled-Fintech-Expense-Financial-Intelligence-Platform

---

If you find this project interesting, feel free to explore the repository.