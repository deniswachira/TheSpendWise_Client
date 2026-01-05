
# TheSpendWise_Backend

TheSpendWise is a smart personal finance tracker that helps users take control of their money. It allows you to record income and expenses, categorize transactions, set budgets, track savings goals, and receive helpful insights and notifications about your spending habits.

---

## 📚 **Documentation Hub**

This project includes comprehensive documentation to help you understand, develop, and contribute:

| Document                                                    | Description                                                                | Quick Link                        |
| ----------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------- |
| **🗺️ [Features Roadmap](./FEATURES_ROADMAP.md)**       | Complete feature tracking, implementation status, and creative suggestions | [View →](./FEATURES_ROADMAP.md)     |
| **🏗️ [Architecture Guide](./ARCHITECTURE.md)**         | Technical architecture, design patterns, and system overview               | [View →](./ARCHITECTURE.md)         |
| **📋 [Implementation Guide](./IMPLEMENTATION_GUIDE.md)** | Step-by-step instructions for implementing features                        | [View →](./IMPLEMENTATION_GUIDE.md) |

---

# 🧠 TheSpendWise Ideation

## 🎯 Core Problem It Solves

1. Salaried people (especially in Kenya/East Africa) lose track of expenses after payday.
2. Lack of visibility → overspending → little or no savings.
3. Most global trackers don't reflect Mpesa-heavy, cash-based lifestyles.

## 🛠 Core Services to Offer

### 1. Expense & Income Tracking ⭐⭐⭐

- Manual input (fast add flow)
- Auto-categorization (later via AI or saved rules)
- **Status:** 🔄 In Progress

### 2. Budget Management ⭐⭐⭐

- Monthly limits per category (food, rent, transport, entertainment, utilities)
- Payday cycle support (salary-based, not strictly 1st–31st)
- **Status:** 🔄 In Progress

### 3. Savings Goals ⭐⭐

- Track goals (holiday, phone, rent deposit)
- Visual progress bar
- **Status:** 🔄 In Progress

### 4. Financial Insights ⭐⭐

- Simple reports (pie chart by category, monthly income vs spend)
- End-of-month summaries
- **Status:** ⏳ Pending

### 5. Notifications & Alerts ⭐

- Overspending warnings
- Bill reminders
- **Status:** ⏳ Future

### 6. Premium Features 💎

- Mpesa & bank auto-import
- Debt tracking (loans, chama contributions)
- Export (CSV/Excel)
- AI budgeting tips
- **Status:** ⏳ Future

---

## 🏗 MVP Architecture

**Frontend:** React 
**Backend:** ASP.NET Core 9.0 (Web API)
**Database:** MSSQL (cloud-hosted via Azure SQL or local SQL Server)
**Auth:** JWT-based authentication
**ORM:** Entity Framework Core 9.0

---
