import React, { useState } from 'react'
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    Calendar,
    ChevronDown,
    Download,
    PieChart,
    ArrowUpRight,
    ArrowDownRight,
    Target,
    AlertCircle,
    CheckCircle,
    Wallet
} from 'lucide-react'

// Monthly spending data (last 6 months)
const monthlyData = [
    { month: 'Aug', income: 50000, expenses: 42000, savings: 8000 },
    { month: 'Sep', income: 50000, expenses: 45000, savings: 5000 },
    { month: 'Oct', income: 58000, expenses: 44000, savings: 14000 }, // Had freelance
    { month: 'Nov', income: 50000, expenses: 48000, savings: 2000 }, // December preps
    { month: 'Dec', income: 50000, expenses: 52000, savings: -2000 }, // Overspent holidays
    { month: 'Jan', income: 50000, expenses: 38100, savings: 5000 }, // Current month (partial)
]

// Spending by category for current month
const categorySpending = [
    { name: 'Rent', amount: 12000, percentage: 31.5, color: 'bg-rose-500' },
    { name: 'Food', amount: 5200, percentage: 13.6, color: 'bg-orange-500' },
    { name: 'Savings', amount: 5000, percentage: 13.1, color: 'bg-purple-500' },
    { name: 'Transport', amount: 3800, percentage: 10.0, color: 'bg-blue-500' },
    { name: 'Family', amount: 3000, percentage: 7.9, color: 'bg-pink-500' },
    { name: 'Chama', amount: 3000, percentage: 7.9, color: 'bg-teal-500' },
    { name: 'Utilities', amount: 2800, percentage: 7.3, color: 'bg-yellow-500' },
    { name: 'Personal', amount: 2100, percentage: 5.5, color: 'bg-indigo-500' },
    { name: 'Airtime', amount: 1200, percentage: 3.1, color: 'bg-green-500' },
]

// Insights
const insights = [
    { type: 'positive', title: 'Great start to the year!', message: 'Your January spending is 27% lower than December' },
    { type: 'positive', title: 'Savings on track', message: 'You\'ve already saved KES 5,000 this month' },
    { type: 'warning', title: 'Food spending up', message: 'You\'re spending 15% more on food compared to last month' },
    { type: 'info', title: 'Rent is your biggest expense', message: 'Consider if 24% of salary on rent is sustainable' },
]

const Reports: React.FC = () => {
    const [selectedPeriod, setSelectedPeriod] = useState('6months')

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-KE', {
            style: 'decimal',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(Math.abs(amount))
    }

    // Calculate averages
    const avgExpenses = Math.round(monthlyData.slice(0, -1).reduce((sum, m) => sum + m.expenses, 0) / 5)
    const avgSavings = Math.round(monthlyData.slice(0, -1).reduce((sum, m) => sum + m.savings, 0) / 5)
    const totalSaved = monthlyData.reduce((sum, m) => sum + m.savings, 0)

    // Find max for chart scaling
    const maxValue = Math.max(...monthlyData.map(m => Math.max(m.income, m.expenses)))

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 border-b border-slate-700/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">
                                Financial Reports
                            </h1>
                            <p className="text-slate-400 text-sm">
                                See where your money goes and track your progress
                            </p>
                        </div>
                        <div className="flex gap-3 w-full sm:w-auto">
                            <select
                                value={selectedPeriod}
                                onChange={(e) => setSelectedPeriod(e.target.value)}
                                className="flex-1 sm:flex-none px-4 py-2.5 bg-slate-800 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                            >
                                <option value="1month">This Month</option>
                                <option value="3months">3 Months</option>
                                <option value="6months">6 Months</option>
                                <option value="1year">1 Year</option>
                            </select>
                            <button className="px-4 py-2.5 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-medium rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2">
                                <Download size={18} />
                                <span className="hidden sm:inline">Export</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-4">
                        <div className="flex items-center gap-2 mb-1">
                            <TrendingDown className="text-rose-400" size={16} />
                            <span className="text-slate-400 text-xs">Avg Monthly Expense</span>
                        </div>
                        <p className="text-xl font-bold text-white">KES {formatCurrency(avgExpenses)}</p>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-4">
                        <div className="flex items-center gap-2 mb-1">
                            <TrendingUp className="text-emerald-400" size={16} />
                            <span className="text-slate-400 text-xs">Avg Monthly Savings</span>
                        </div>
                        <p className="text-xl font-bold text-emerald-400">KES {formatCurrency(avgSavings)}</p>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-4">
                        <div className="flex items-center gap-2 mb-1">
                            <Wallet className="text-purple-400" size={16} />
                            <span className="text-slate-400 text-xs">Total Saved (6mo)</span>
                        </div>
                        <p className={`text-xl font-bold ${totalSaved >= 0 ? 'text-purple-400' : 'text-red-400'}`}>
                            KES {formatCurrency(totalSaved)}
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-4">
                        <div className="flex items-center gap-2 mb-1">
                            <Target className="text-blue-400" size={16} />
                            <span className="text-slate-400 text-xs">Savings Rate</span>
                        </div>
                        <p className="text-xl font-bold text-blue-400">{Math.round((avgSavings / 50000) * 100)}%</p>
                    </div>
                </div>

                {/* Income vs Expenses Chart */}
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-5">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <BarChart3 className="text-emerald-400" size={20} />
                            Income vs Expenses
                        </h2>
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                                <span className="text-slate-400">Income</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-rose-500 rounded-full"></div>
                                <span className="text-slate-400">Expenses</span>
                            </div>
                        </div>
                    </div>

                    {/* Simple Bar Chart */}
                    <div className="flex items-end justify-between gap-2 h-48 mb-4">
                        {monthlyData.map((data, index) => (
                            <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                                <div className="w-full flex gap-1 items-end h-40">
                                    {/* Income bar */}
                                    <div
                                        className="flex-1 bg-emerald-500/80 rounded-t-lg transition-all hover:bg-emerald-500"
                                        style={{ height: `${(data.income / maxValue) * 100}%` }}
                                    />
                                    {/* Expense bar */}
                                    <div
                                        className={`flex-1 rounded-t-lg transition-all hover:opacity-100 ${data.expenses > data.income ? 'bg-red-500/80' : 'bg-rose-500/60'
                                            }`}
                                        style={{ height: `${(data.expenses / maxValue) * 100}%` }}
                                    />
                                </div>
                                <span className="text-slate-500 text-xs">{data.month}</span>
                            </div>
                        ))}
                    </div>

                    {/* Monthly breakdown */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-4 border-t border-slate-700">
                        {monthlyData.map((data) => (
                            <div key={data.month} className="text-center p-2 rounded-lg bg-slate-900/30">
                                <p className="text-slate-400 text-xs mb-1">{data.month} Savings</p>
                                <p className={`font-bold text-sm ${data.savings >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {data.savings >= 0 ? '+' : ''}KES {formatCurrency(data.savings)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Spending by Category & Insights */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Spending Breakdown */}
                    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-5">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <PieChart className="text-blue-400" size={20} />
                                Where Your Money Went
                            </h2>
                            <span className="text-slate-400 text-sm">January 2026</span>
                        </div>

                        <div className="space-y-3">
                            {categorySpending.map((category) => (
                                <div key={category.name}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-slate-300 text-sm">{category.name}</span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-slate-500 text-xs">{category.percentage}%</span>
                                            <span className="text-white text-sm font-medium">KES {formatCurrency(category.amount)}</span>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${category.color} rounded-full transition-all`}
                                            style={{ width: `${category.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Insights */}
                    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-5">
                        <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                            💡 Insights & Tips
                        </h2>

                        <div className="space-y-3">
                            {insights.map((insight, index) => (
                                <div
                                    key={index}
                                    className={`p-3 rounded-xl border ${insight.type === 'positive'
                                            ? 'bg-emerald-500/10 border-emerald-500/30'
                                            : insight.type === 'warning'
                                                ? 'bg-amber-500/10 border-amber-500/30'
                                                : 'bg-blue-500/10 border-blue-500/30'
                                        }`}
                                >
                                    <div className="flex items-start gap-2">
                                        {insight.type === 'positive' ? (
                                            <CheckCircle className="text-emerald-400 flex-shrink-0" size={18} />
                                        ) : insight.type === 'warning' ? (
                                            <AlertCircle className="text-amber-400 flex-shrink-0" size={18} />
                                        ) : (
                                            <Target className="text-blue-400 flex-shrink-0" size={18} />
                                        )}
                                        <div>
                                            <p className={`text-sm font-medium ${insight.type === 'positive' ? 'text-emerald-400'
                                                    : insight.type === 'warning' ? 'text-amber-400'
                                                        : 'text-blue-400'
                                                }`}>
                                                {insight.title}
                                            </p>
                                            <p className="text-slate-400 text-xs mt-0.5">{insight.message}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Goal Suggestion */}
                        <div className="mt-4 p-4 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-xl border border-purple-500/30">
                            <p className="text-purple-400 text-sm font-medium mb-1">🎯 Suggested Goal</p>
                            <p className="text-slate-300 text-sm">
                                Based on your spending, try to save KES 8,000 next month by reducing food and personal expenses by 10%.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Comparison with Average Kenyan */}
                <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl border border-emerald-500/30 p-5">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        📊 How You Compare (50K Earners in Kenya)
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="text-center">
                            <p className="text-slate-400 text-xs mb-1">Your Rent %</p>
                            <p className="text-2xl font-bold text-white">24%</p>
                            <p className="text-emerald-400 text-xs">Better than avg (30%)</p>
                        </div>
                        <div className="text-center">
                            <p className="text-slate-400 text-xs mb-1">Your Savings %</p>
                            <p className="text-2xl font-bold text-white">10%</p>
                            <p className="text-emerald-400 text-xs">Better than avg (5%)</p>
                        </div>
                        <div className="text-center">
                            <p className="text-slate-400 text-xs mb-1">Food Spending</p>
                            <p className="text-2xl font-bold text-white">14%</p>
                            <p className="text-blue-400 text-xs">Average is 15%</p>
                        </div>
                        <div className="text-center">
                            <p className="text-slate-400 text-xs mb-1">Transport</p>
                            <p className="text-2xl font-bold text-white">10%</p>
                            <p className="text-blue-400 text-xs">Average is 12%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Reports