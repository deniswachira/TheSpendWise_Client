# SpendWise - Personal Finance Tracker for Kenyans 🇰🇪

A smart expense tracking app designed specifically for the Kenyan lifestyle. Built with React, TypeScript, and Tailwind CSS.

## 🎯 Core Problem We Solve

> "I earn 50,000 KES per month. Where is my money going? Am I overspending? How are my savings?"

SpendWise answers these questions with a simple, visual dashboard that tracks every shilling.

---

## 📊 Features Overview

### 1. Dashboard (Home Page)

The main dashboard provides a complete financial overview at a glance:

#### Money Summary Cards
- **Money Remaining** - Shows how much of your salary is left to spend
- **Total Spent** - Current month's total expenses
- **Savings** - Amount saved this month
- **Days Until Payday** - Countdown to salary day (defaults to 28th)

#### Where's My Money Going?
Visual breakdown of spending by category with:
- Progress bars showing budget usage
- Color-coded status (Green = Good, Amber = Warning, Red = Over budget)
- Remaining amount per category
- Sorted by highest spending first

#### Overspending Alerts
Automatic warnings when:
- A category reaches 90% of budget
- You're over budget in any category

#### Savings Goals Tracker
Track multiple savings goals:
- Emergency Fund
- Laptop/Gadgets
- Holiday savings
- Custom goals

#### Recent Transactions
Quick view of latest transactions with:
- Category icons
- Amount (income in green, expenses in white)
- Date grouping

---

### 2. Transactions Page

Full transaction management:

#### Features
- **Search** - Find transactions by description
- **Filter by Category** - Food, Transport, Utilities, etc.
- **Filter by Type** - All, Income, or Expenses
- **Grouped by Date** - Today, Yesterday, or specific dates

#### Transaction Details
Each transaction shows:
- Description (e.g., "Naivas Groceries")
- Category
- Amount
- Date
- Emoji icon for quick recognition

---

### 3. Budget Manager

Set and track budgets for each spending category:

#### Budget Categories (Optimized for 50K Salary)

| Category | Suggested Budget | % of Salary |
|----------|-----------------|-------------|
| 🏠 Rent | KES 12,000 | 24% |
| 🛒 Food & Groceries | KES 8,000 | 16% |
| 🚌 Transport | KES 5,000 | 10% |
| ⚡ Utilities (KPLC, Water) | KES 3,000 | 6% |
| 📱 Airtime & Data | KES 1,500 | 3% |
| 👨‍👩‍👧 Family Support | KES 3,000 | 6% |
| 🐷 Savings | KES 5,000 | 10% |
| 🎬 Personal/Entertainment | KES 4,000 | 8% |
| 🤝 Chama | KES 3,000 | 6% |
| 🚨 Emergency Buffer | KES 2,500 | 5% |
| **Total** | **KES 47,000** | **94%** |

#### Budget Features
- Visual progress bars per category
- Status badges (Good, On Track, Warning, Over)
- Edit budget amounts
- Overall budget usage summary

#### Built-in Financial Tips
- **50/30/20 Rule**: 50% needs, 30% wants, 20% savings
- **Rent Rule**: Keep rent under 30% of salary
- **Emergency Fund**: Save 3-6 months of expenses

---

### 4. Reports & Analytics

Understand your spending patterns over time:

#### Income vs Expenses Chart
- 6-month visual comparison
- Bar chart showing monthly trends
- Highlights months where you overspent

#### Spending Breakdown
- Pie chart view of category spending
- Percentage of total per category
- Sorted by highest spending

#### Smart Insights
Automatic analysis including:
- Month-over-month comparisons
- Savings rate tracking
- Spending trend warnings
- Personalized recommendations

#### Benchmark Comparison
See how you compare to average 50K earners in Kenya:
- Rent percentage
- Savings rate
- Food spending
- Transport costs

---

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS (Dark slate theme)
- **Icons**: Lucide React
- **Routing**: React Router v7
- **Forms**: React Hook Form + Zod validation
- **State Management**: Redux Toolkit (planned)

---

## 🎨 Design System

### Color Palette
- **Background**: Slate 900/800/700
- **Primary Accent**: Emerald/Teal gradients
- **Income**: Emerald 400
- **Expenses**: Rose 400
- **Savings**: Purple 400
- **Warnings**: Amber 400
- **Errors**: Red 400

### UI Components
- Rounded cards with gradient backgrounds
- Progress bars with color-coded status
- Emoji icons for categories
- Mobile-first responsive design

---

## 📱 Mobile Responsiveness

All pages are fully responsive:
- **Mobile**: Single column layout, stacked cards
- **Tablet**: 2-column grids
- **Desktop**: 3-4 column layouts with sidebars

---

## 🚀 Planned Features

### Phase 2
- [ ] M-Pesa SMS integration (auto-import transactions)
- [ ] Bank statement CSV import
- [ ] Recurring transaction templates
- [ ] Bill reminders (KPLC, Rent, etc.)

### Phase 3
- [ ] Multi-currency support (KES, USD, EUR)
- [ ] Family/Group expense sharing
- [ ] Investment tracking (SACCOs, MMFs)
- [ ] Export reports to PDF

### Phase 4
- [ ] AI spending insights
- [ ] Budget recommendations based on history
- [ ] Goal-based savings automation
- [ ] Dark/Light theme toggle

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation with mobile menu
│   └── Footer.tsx          # Site footer
├── pages/
│   ├── Home.tsx            # Main dashboard
│   ├── Transactions.tsx    # Transaction list & filters
│   ├── Budget.tsx          # Budget management
│   ├── Reports.tsx         # Analytics & insights
│   ├── Settings.tsx        # User preferences
│   ├── LandingPage.tsx     # Marketing page
│   └── auth/
│       ├── LoginPage.tsx   # Sign in
│       ├── SignupPage.tsx  # Registration
│       └── ForgotPasswordPage.tsx
├── App.tsx                 # Router configuration
├── main.tsx               # App entry point
└── index.css              # Global styles
```

---

## 🏃‍♂️ Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

---

## 📄 Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Landing Page | Marketing page for new users |
| `/auth/login` | Login | Sign in to account |
| `/auth/signup` | Sign Up | Create new account |
| `/auth/forgot-password` | Forgot Password | Reset password |
| `/dashboard/home` | Dashboard | Main financial overview |
| `/dashboard/transactions` | Transactions | View/add transactions |
| `/dashboard/budget` | Budget | Manage budgets |
| `/dashboard/reports` | Reports | Analytics & insights |
| `/dashboard/settings` | Settings | User preferences |

---

## 🤝 Contributing

This is a learning project. Feel free to fork and customize for your own use!

---

## 📝 License

MIT License - Use freely for personal or commercial projects.

---

Built with ❤️ for financial wellness in Kenya
