import React from 'react'
import {
    TrendingUp,
    TrendingDown,
    Target,
    PiggyBank,
    CreditCard,
    Plus,
    Eye,
    Calendar,
    DollarSign,
    AlertCircle
} from 'lucide-react'
import { Link } from 'react-router'

// Mock data - replace with real data from Redux store
const mockData = {
    totalBalance: 125450.75,
    monthlyIncome: 85000,
    monthlyExpenses: 62340.25,
    savings: 45200.50,
    budgetUsage: 73.5, // percentage
    recentTransactions: [
        { id: 1, description: 'Grocery Shopping - Naivas', amount: -3450, category: 'Food', date: '2026-01-04' },
        { id: 2, description: 'Salary Payment', amount: 85000, category: 'Income', date: '2026-01-03' },
        { id: 3, description: 'Uber Ride', amount: -780, category: 'Transport', date: '2026-01-02' },
        { id: 4, description: 'Netflix Subscription', amount: -1200, category: 'Entertainment', date: '2026-01-01' },
    ]
}

const Home: React.FC = () => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-KE', {
            style: 'currency',
            currency: 'KES',
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        }).format(amount)
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-KE', {
            month: 'short',
            day: 'numeric'
        })
    }

    return (
        <div className="min-h-full bg-base-100">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-primary to-primary-focus text-primary-content p-6 rounded-b-3xl mb-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold mb-2">
                                Welcome back, John! 👋
                            </h1>
                            <p className="text-primary-content/80">
                                Here's your financial overview for January 2026
                            </p>
                        </div>
                        <div className="flex space-x-3">
                            <Link to="/transactions/add" className="btn btn-secondary">
                                <Plus size={16} />
                                Add Transaction
                            </Link>
                            <button className="btn btn-outline btn-secondary">
                                <Eye size={16} />
                                View All
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 space-y-8">
                {/* Financial Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Total Balance */}
                    <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
                        <div className="card-body p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-base-content/60 text-sm font-medium">Total Balance</p>
                                    <p className="text-2xl font-bold text-base-content mt-1">
                                        {formatCurrency(mockData.totalBalance)}
                                    </p>
                                </div>
                                <div className="p-3 bg-success/10 rounded-full">
                                    <DollarSign className="text-success" size={24} />
                                </div>
                            </div>
                            <div className="flex items-center mt-4 space-x-2">
                                <TrendingUp size={16} className="text-success" />
                                <span className="text-success text-sm font-medium">+12.5%</span>
                                <span className="text-base-content/60 text-sm">from last month</span>
                            </div>
                        </div>
                    </div>

                    {/* Monthly Income */}
                    <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
                        <div className="card-body p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-base-content/60 text-sm font-medium">Monthly Income</p>
                                    <p className="text-2xl font-bold text-success mt-1">
                                        {formatCurrency(mockData.monthlyIncome)}
                                    </p>
                                </div>
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <TrendingUp className="text-primary" size={24} />
                                </div>
                            </div>
                            <div className="flex items-center mt-4 space-x-2">
                                <Calendar size={16} className="text-base-content/60" />
                                <span className="text-base-content/60 text-sm">January 2026</span>
                            </div>
                        </div>
                    </div>

                    {/* Monthly Expenses */}
                    <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
                        <div className="card-body p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-base-content/60 text-sm font-medium">Monthly Expenses</p>
                                    <p className="text-2xl font-bold text-error mt-1">
                                        {formatCurrency(mockData.monthlyExpenses)}
                                    </p>
                                </div>
                                <div className="p-3 bg-error/10 rounded-full">
                                    <TrendingDown className="text-error" size={24} />
                                </div>
                            </div>
                            <div className="flex items-center mt-4 space-x-2">
                                <TrendingDown size={16} className="text-success" />
                                <span className="text-success text-sm font-medium">-8.3%</span>
                                <span className="text-base-content/60 text-sm">from last month</span>
                            </div>
                        </div>
                    </div>

                    {/* Savings */}
                    <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
                        <div className="card-body p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-base-content/60 text-sm font-medium">Total Savings</p>
                                    <p className="text-2xl font-bold text-secondary mt-1">
                                        {formatCurrency(mockData.savings)}
                                    </p>
                                </div>
                                <div className="p-3 bg-secondary/10 rounded-full">
                                    <PiggyBank className="text-secondary" size={24} />
                                </div>
                            </div>
                            <div className="flex items-center mt-4 space-x-2">
                                <Target size={16} className="text-base-content/60" />
                                <span className="text-base-content/60 text-sm">3 active goals</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Budget Overview & Recent Transactions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Budget Overview */}
                    <div className="lg:col-span-1">
                        <div className="card bg-base-100 shadow-sm border border-base-200">
                            <div className="card-body p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="card-title text-lg">Budget Overview</h2>
                                    <Link to="/budget" className="text-primary hover:text-primary-focus text-sm font-medium">
                                        View All
                                    </Link>
                                </div>

                                <div className="space-y-4">
                                    <div className="text-center">
                                        <div className="radial-progress text-primary" style={{ "--value": mockData.budgetUsage } as React.CSSProperties}>
                                            <span className="text-lg font-bold">{mockData.budgetUsage}%</span>
                                        </div>
                                        <p className="text-base-content/60 text-sm mt-2">of monthly budget used</p>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm">Food & Dining</span>
                                            <span className="text-sm font-medium">KES 18,500</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm">Transport</span>
                                            <span className="text-sm font-medium">KES 12,000</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm">Entertainment</span>
                                            <span className="text-sm font-medium">KES 8,500</span>
                                        </div>
                                    </div>

                                    {mockData.budgetUsage > 80 && (
                                        <div className="alert alert-warning">
                                            <AlertCircle size={16} />
                                            <span className="text-sm">Budget nearly exceeded!</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-sm border border-base-200">
                            <div className="card-body p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="card-title text-lg">Recent Transactions</h2>
                                    <Link to="/transactions" className="text-primary hover:text-primary-focus text-sm font-medium">
                                        View All
                                    </Link>
                                </div>

                                <div className="space-y-3">
                                    {mockData.recentTransactions.map((transaction) => (
                                        <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-base-200/50 transition-colors">
                                            <div className="flex items-center space-x-4">
                                                <div className={`p-2 rounded-full ${transaction.amount > 0
                                                        ? 'bg-success/10 text-success'
                                                        : 'bg-error/10 text-error'
                                                    }`}>
                                                    <CreditCard size={16} />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-base-content">{transaction.description}</p>
                                                    <p className="text-sm text-base-content/60">{transaction.category}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className={`font-semibold ${transaction.amount > 0 ? 'text-success' : 'text-error'
                                                    }`}>
                                                    {transaction.amount > 0 ? '+' : ''}{formatCurrency(Math.abs(transaction.amount))}
                                                </p>
                                                <p className="text-sm text-base-content/60">{formatDate(transaction.date)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6">
                                    <Link to="/transactions/add" className="btn btn-primary btn-block">
                                        <Plus size={16} />
                                        Add New Transaction
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <Link to="/transactions/add" className="btn btn-outline btn-lg h-20 flex-col space-y-2">
                        <Plus size={24} />
                        <span className="text-sm">Add Expense</span>
                    </Link>
                    <Link to="/budget" className="btn btn-outline btn-lg h-20 flex-col space-y-2">
                        <Target size={24} />
                        <span className="text-sm">Set Budget</span>
                    </Link>
                    <Link to="/savings" className="btn btn-outline btn-lg h-20 flex-col space-y-2">
                        <PiggyBank size={24} />
                        <span className="text-sm">Savings Goal</span>
                    </Link>
                    <Link to="/reports" className="btn btn-outline btn-lg h-20 flex-col space-y-2">
                        <TrendingUp size={24} />
                        <span className="text-sm">View Reports</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home