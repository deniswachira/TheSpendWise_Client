import React, { useState } from 'react'
import {
    TrendingDown,
    Target,
    PiggyBank,
    Plus,
    AlertCircle,
    Wallet,
    ChevronRight,
    Sparkles,
    Calendar,
    Clock,
    Eye,
    EyeOff,
    RefreshCw,
} from 'lucide-react'
import { Link } from 'react-router'
import { useBudget } from '../context/BudgetContext'
import { NewCycleModal } from '../components/NewCycleModal'
import { EndCycleModal } from '../components/EndCycleModal'
import { getCategoryById, formatDateRange } from '../types'

const Home: React.FC = () => {
    const {
        state,
        dispatch,
        totalSpent,
        remainingBalance,
        budgetUsagePercent,
        daysRemainingInCycle,
        cycleProgress,
        getOverBudgetCategories,
        getWarningCategories,
    } = useBudget()

    const [showBalance, setShowBalance] = useState(true)
    const [showAllCategories, setShowAllCategories] = useState(false)

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-KE', {
            style: 'decimal',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount)
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-KE', {
            month: 'short',
            day: 'numeric',
        })
    }

    const getProgressColor = (percentage: number) => {
        if (percentage >= 100) return 'bg-red-500'
        if (percentage >= 80) return 'bg-amber-500'
        return 'bg-emerald-500'
    }

    const getStatusBadge = (percentage: number) => {
        if (percentage >= 100)
            return { text: 'Over', bg: 'bg-red-500/20', color: 'text-red-400' }
        if (percentage >= 80)
            return { text: 'Warning', bg: 'bg-amber-500/20', color: 'text-amber-400' }
        return { text: 'On track', bg: 'bg-emerald-500/20', color: 'text-emerald-400' }
    }

    // Loading state
    if (state.isLoading) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center">
                <div className="text-center">
                    <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin mx-auto mb-4" />
                    <p className="text-slate-400">Loading your budget...</p>
                </div>
            </div>
        )
    }

    // Get alerts
    const overBudgetCategories = getOverBudgetCategories()
    const warningCategories = getWarningCategories()

    // Cycle dates
    const cycleStart = state.currentCycle
        ? new Date(state.currentCycle.startDate)
        : null
    const cycleEnd = state.currentCycle
        ? new Date(state.currentCycle.endDate)
        : null
    const cycleDateRange =
        cycleStart && cycleEnd ? formatDateRange(cycleStart, cycleEnd) : 'No active cycle'

    // Get allocations sorted by percentage spent
    const sortedAllocations = state.currentCycle
        ? [...state.currentCycle.allocations]
            .map((alloc) => {
                const category = getCategoryById(alloc.categoryId)
                const percentage =
                    alloc.budgetAmount > 0
                        ? Math.round((alloc.spentAmount / alloc.budgetAmount) * 100)
                        : 0
                return { ...alloc, category, percentage }
            })
            .filter((a) => a.category && a.budgetAmount > 0)
            .sort((a, b) => b.percentage - a.percentage)
        : []

    const displayAllocations = showAllCategories
        ? sortedAllocations
        : sortedAllocations.slice(0, 5)

    // Recent transactions (last 5)
    const recentTransactions = state.transactions.slice(0, 5)

    // Total savings
    const totalSaved = state.savingsGoals.reduce((a, b) => a + b.currentAmount, 0)

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Modals */}
            <NewCycleModal
                isOpen={state.showNewCycleModal}
                onClose={() => dispatch({ type: 'SHOW_NEW_CYCLE_MODAL', payload: false })}
            />
            <EndCycleModal isOpen={state.showEndCycleModal} />

            {/* Header Section */}
            <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 border-b border-slate-700/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">
                                Habari! 👋
                            </h1>
                            {state.currentCycle ? (
                                <div className="flex items-center gap-2 text-slate-400 text-sm">
                                    <Calendar className="w-4 h-4" />
                                    <span>{cycleDateRange}</span>
                                    <span className="text-slate-600">•</span>
                                    <Clock className="w-4 h-4" />
                                    <span>{daysRemainingInCycle} days left</span>
                                </div>
                            ) : (
                                <p className="text-slate-400 text-sm">No active budget cycle</p>
                            )}
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <Link
                                to="/dashboard/transactions"
                                className="flex-1 sm:flex-initial px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-medium rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
                            >
                                <Plus size={18} />
                                <span>Add Expense</span>
                            </Link>
                            <button
                                onClick={() =>
                                    dispatch({ type: 'SHOW_NEW_CYCLE_MODAL', payload: true })
                                }
                                className="p-2.5 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-xl transition-colors"
                                title="Start new cycle"
                            >
                                <RefreshCw size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
                {/* No Cycle Warning */}
                {!state.currentCycle && (
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6 text-center">
                        <Wallet className="w-12 h-12 text-amber-400 mx-auto mb-3" />
                        <h2 className="text-xl font-bold text-white mb-2">
                            No Active Budget Cycle
                        </h2>
                        <p className="text-slate-400 mb-4">
                            Start a new budget cycle to track your spending from payday to
                            payday.
                        </p>
                        <button
                            onClick={() =>
                                dispatch({ type: 'SHOW_NEW_CYCLE_MODAL', payload: true })
                            }
                            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-colors"
                        >
                            Start New Cycle
                        </button>
                    </div>
                )}

                {state.currentCycle && (
                    <>
                        {/* Alerts */}
                        {(overBudgetCategories.length > 0 ||
                            warningCategories.length > 0) && (
                                <div className="space-y-2">
                                    {overBudgetCategories.slice(0, 2).map(({ categoryId, overage }) => {
                                        const category = getCategoryById(categoryId)
                                        return (
                                            <div
                                                key={categoryId}
                                                className="flex items-center gap-3 p-3 rounded-xl border bg-red-500/10 border-red-500/30 text-red-400"
                                            >
                                                <AlertCircle size={18} />
                                                <span className="text-sm font-medium">
                                                    {category?.icon} {category?.name} is over budget by
                                                    KES {formatCurrency(overage)}!
                                                </span>
                                            </div>
                                        )
                                    })}
                                    {warningCategories.slice(0, 2).map(({ categoryId, percentage }) => {
                                        const category = getCategoryById(categoryId)
                                        return (
                                            <div
                                                key={categoryId}
                                                className="flex items-center gap-3 p-3 rounded-xl border bg-amber-500/10 border-amber-500/30 text-amber-400"
                                            >
                                                <AlertCircle size={18} />
                                                <span className="text-sm font-medium">
                                                    {category?.icon} {category?.name} is at {percentage}%
                                                    - almost exhausted!
                                                </span>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}

                        {/* Main Stats Cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                            {/* Money Left */}
                            <div className="col-span-2 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl border border-emerald-500/30 p-4 sm:p-5">
                                <div className="flex items-start justify-between mb-2">
                                    <div className="p-2 bg-emerald-500/20 rounded-xl">
                                        <Wallet className="text-emerald-400" size={20} />
                                    </div>
                                    <button
                                        onClick={() => setShowBalance(!showBalance)}
                                        className="p-1.5 hover:bg-slate-700/50 rounded-lg transition-colors"
                                    >
                                        {showBalance ? (
                                            <Eye className="w-4 h-4 text-slate-400" />
                                        ) : (
                                            <EyeOff className="w-4 h-4 text-slate-400" />
                                        )}
                                    </button>
                                </div>
                                <p className="text-slate-400 text-sm font-medium mb-1">
                                    Money Remaining
                                </p>
                                <p className="text-2xl sm:text-3xl font-bold text-white">
                                    {showBalance
                                        ? `KES ${formatCurrency(remainingBalance)}`
                                        : 'KES ••••••'}
                                </p>
                                <div className="mt-3 flex items-center gap-2">
                                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-emerald-500 rounded-full transition-all"
                                            style={{
                                                width: `${Math.max(0, 100 - budgetUsagePercent)}%`,
                                            }}
                                        />
                                    </div>
                                    <span className="text-slate-400 text-xs">
                                        {Math.max(0, 100 - budgetUsagePercent)}% left
                                    </span>
                                </div>
                            </div>

                            {/* Total Spent */}
                            <div className="bg-slate-800/80 rounded-2xl border border-slate-700/50 p-4">
                                <div className="p-2 bg-red-500/20 rounded-xl w-fit mb-2">
                                    <TrendingDown className="text-red-400" size={18} />
                                </div>
                                <p className="text-slate-400 text-xs font-medium mb-1">Spent</p>
                                <p className="text-lg sm:text-xl font-bold text-white">
                                    {showBalance
                                        ? `KES ${formatCurrency(totalSpent)}`
                                        : 'KES ••••'}
                                </p>
                            </div>

                            {/* Days Left */}
                            <div className="bg-slate-800/80 rounded-2xl border border-slate-700/50 p-4">
                                <div className="p-2 bg-blue-500/20 rounded-xl w-fit mb-2">
                                    <Clock className="text-blue-400" size={18} />
                                </div>
                                <p className="text-slate-400 text-xs font-medium mb-1">
                                    Cycle Progress
                                </p>
                                <div className="flex items-baseline gap-1">
                                    <p className="text-lg sm:text-xl font-bold text-white">
                                        {daysRemainingInCycle}
                                    </p>
                                    <p className="text-slate-400 text-xs">days left</p>
                                </div>
                                <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-500 rounded-full transition-all"
                                        style={{ width: `${cycleProgress}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Budget Categories */}
                        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
                            <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                                    <Target className="text-emerald-400" size={20} />
                                    Budget Tracker
                                </h2>
                                <Link
                                    to="/dashboard/budget"
                                    className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors flex items-center gap-1"
                                >
                                    Manage
                                    <ChevronRight size={16} />
                                </Link>
                            </div>

                            <div className="divide-y divide-slate-700/50">
                                {displayAllocations.map(
                                    ({
                                        categoryId,
                                        category,
                                        budgetAmount,
                                        spentAmount,
                                        percentage,
                                    }) => {
                                        if (!category) return null
                                        const status = getStatusBadge(percentage)

                                        return (
                                            <div
                                                key={categoryId}
                                                className="p-4 hover:bg-slate-700/30 transition-colors"
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-xl">{category.icon}</span>
                                                        <div>
                                                            <p className="text-white font-medium">
                                                                {category.name}
                                                            </p>
                                                            <p className="text-slate-400 text-xs">
                                                                KES {formatCurrency(spentAmount)} /{' '}
                                                                {formatCurrency(budgetAmount)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span
                                                            className={`text-xs px-2 py-0.5 rounded-full ${status.bg} ${status.color}`}
                                                        >
                                                            {status.text}
                                                        </span>
                                                        <span className="text-slate-300 font-semibold text-sm">
                                                            {percentage}%
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full transition-all ${getProgressColor(percentage)}`}
                                                        style={{
                                                            width: `${Math.min(percentage, 100)}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        )
                                    }
                                )}
                            </div>

                            {sortedAllocations.length > 5 && (
                                <button
                                    onClick={() => setShowAllCategories(!showAllCategories)}
                                    className="w-full p-3 text-center text-emerald-400 hover:bg-slate-700/30 transition-colors text-sm font-medium"
                                >
                                    {showAllCategories
                                        ? 'Show less'
                                        : `Show all ${sortedAllocations.length} categories`}
                                </button>
                            )}
                        </div>

                        {/* Savings & Transactions Grid */}
                        <div className="grid lg:grid-cols-2 gap-6">
                            {/* Savings Goals */}
                            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
                                <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
                                    <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                                        <PiggyBank className="text-purple-400" size={20} />
                                        Savings Goals
                                    </h2>
                                    <Link
                                        to="/dashboard/budget"
                                        className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors flex items-center gap-1"
                                    >
                                        Manage
                                        <ChevronRight size={16} />
                                    </Link>
                                </div>

                                {state.savingsGoals.length > 0 ? (
                                    <div className="p-4 space-y-4">
                                        {state.savingsGoals.slice(0, 3).map((goal) => {
                                            const progress =
                                                goal.targetAmount > 0
                                                    ? Math.round(
                                                        (goal.currentAmount / goal.targetAmount) *
                                                        100
                                                    )
                                                    : 0
                                            return (
                                                <div key={goal.id} className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-lg">{goal.icon}</span>
                                                            <span className="text-white font-medium">
                                                                {goal.name}
                                                            </span>
                                                        </div>
                                                        <span className="text-slate-400 text-sm">
                                                            {progress}%
                                                        </span>
                                                    </div>
                                                    <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-purple-500 rounded-full transition-all"
                                                            style={{
                                                                width: `${Math.min(progress, 100)}%`,
                                                            }}
                                                        />
                                                    </div>
                                                    <p className="text-slate-400 text-xs">
                                                        KES {formatCurrency(goal.currentAmount)} of{' '}
                                                        {formatCurrency(goal.targetAmount)}
                                                    </p>
                                                </div>
                                            )
                                        })}

                                        <div className="mt-4 pt-4 border-t border-slate-700">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-slate-400">Total Saved</span>
                                                <span className="text-white font-semibold">
                                                    KES {formatCurrency(totalSaved)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-8 text-center">
                                        <PiggyBank className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                                        <p className="text-slate-400 text-sm mb-3">
                                            No savings goals yet
                                        </p>
                                        <Link
                                            to="/dashboard/budget"
                                            className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors"
                                        >
                                            Create a goal
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* Recent Transactions */}
                            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
                                <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
                                    <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                                        <Sparkles className="text-amber-400" size={20} />
                                        Recent Transactions
                                    </h2>
                                    <Link
                                        to="/dashboard/transactions"
                                        className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors flex items-center gap-1"
                                    >
                                        View all
                                        <ChevronRight size={16} />
                                    </Link>
                                </div>

                                {recentTransactions.length > 0 ? (
                                    <div className="divide-y divide-slate-700/50">
                                        {recentTransactions.map((transaction) => {
                                            const category = getCategoryById(transaction.categoryId)
                                            return (
                                                <div
                                                    key={transaction.id}
                                                    className="p-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-lg">
                                                            {category?.icon || '💸'}
                                                        </span>
                                                        <div>
                                                            <p className="text-white font-medium text-sm truncate max-w-[150px]">
                                                                {transaction.description}
                                                            </p>
                                                            <p className="text-slate-400 text-xs">
                                                                {formatDate(transaction.date)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <p
                                                        className={`font-semibold ${transaction.type === 'income'
                                                                ? 'text-emerald-400'
                                                                : 'text-white'
                                                            }`}
                                                    >
                                                        {transaction.type === 'income' ? '+' : '-'}KES{' '}
                                                        {formatCurrency(Math.abs(transaction.amount))}
                                                    </p>
                                                </div>
                                            )
                                        })}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center">
                                        <Sparkles className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                                        <p className="text-slate-400 text-sm mb-3">
                                            No transactions yet
                                        </p>
                                        <Link
                                            to="/dashboard/transactions"
                                            className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors"
                                        >
                                            Add your first expense
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Tips */}
                        <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl border border-emerald-500/20 p-4 sm:p-5">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-emerald-500/20 rounded-xl">
                                    <Sparkles className="text-emerald-400" size={18} />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold mb-1">
                                        Tip for this cycle
                                    </h3>
                                    {cycleProgress < 50 ? (
                                        <p className="text-slate-400 text-sm">
                                            You're {cycleProgress}% through the cycle. Keep tracking
                                            every expense to stay on budget!
                                        </p>
                                    ) : cycleProgress < 80 ? (
                                        <p className="text-slate-400 text-sm">
                                            More than halfway through! You've spent{' '}
                                            {budgetUsagePercent}% of your budget.
                                            {budgetUsagePercent > cycleProgress
                                                ? ' Consider slowing down a bit.'
                                                : " You're doing great!"}
                                        </p>
                                    ) : (
                                        <p className="text-slate-400 text-sm">
                                            Final stretch! Payday is in {daysRemainingInCycle} days.
                                            {remainingBalance > 0
                                                ? ` You still have KES ${formatCurrency(remainingBalance)} left.`
                                                : ' Watch your spending!'}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Home
