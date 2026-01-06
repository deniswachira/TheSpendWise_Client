import React, { useState } from 'react'
import {
    Target,
    Plus,
    Edit2,
    AlertCircle,
    CheckCircle,
    PiggyBank,
    X,
    Wallet,
    Calendar,
} from 'lucide-react'
import { useBudget } from '../context/BudgetContext'
import {
    getCategoryById,
    formatDateRange,
} from '../types'
import type { SavingsGoal } from '../types'

const Budget: React.FC = () => {
    const {
        state,
        dispatch,
        totalBudget,
        totalSpent,
        remainingBalance,
        budgetUsagePercent,
        getOverBudgetCategories,
        getWarningCategories,
    } = useBudget()

    const [showEditModal, setShowEditModal] = useState(false)
    const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null)
    const [editAmount, setEditAmount] = useState('')
    const [showSavingsModal, setShowSavingsModal] = useState(false)
    const [newGoal, setNewGoal] = useState({
        name: '',
        targetAmount: '',
        icon: '🎯',
    })

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-KE', {
            style: 'decimal',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount)
    }

    const getProgressColor = (percentage: number) => {
        if (percentage >= 100) return 'bg-red-500'
        if (percentage >= 80) return 'bg-amber-500'
        return 'bg-emerald-500'
    }

    const getStatusBadge = (percentage: number) => {
        if (percentage >= 100)
            return { text: 'Over', class: 'bg-red-500/20 text-red-400' }
        if (percentage >= 80)
            return { text: 'Warning', class: 'bg-amber-500/20 text-amber-400' }
        if (percentage >= 50)
            return { text: 'On Track', class: 'bg-blue-500/20 text-blue-400' }
        return { text: 'Good', class: 'bg-emerald-500/20 text-emerald-400' }
    }

    const overBudgetCount = getOverBudgetCategories().length
    const warningCount = getWarningCategories().length

    // Sort allocations by percentage spent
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
            .filter((a) => a.category)
            .sort((a, b) => b.percentage - a.percentage)
        : []

    // Handle edit budget
    const handleEditBudget = (categoryId: string, currentAmount: number) => {
        setEditingCategoryId(categoryId)
        setEditAmount(currentAmount.toString())
        setShowEditModal(true)
    }

    const handleSaveBudget = () => {
        if (!editingCategoryId || !editAmount) return

        dispatch({
            type: 'UPDATE_BUDGET_ALLOCATION',
            payload: {
                categoryId: editingCategoryId,
                amount: parseFloat(editAmount),
            },
        })
        setShowEditModal(false)
        setEditingCategoryId(null)
        setEditAmount('')
    }

    // Handle add savings goal
    const handleAddSavingsGoal = () => {
        if (!newGoal.name || !newGoal.targetAmount) return

        const goal: SavingsGoal = {
            id: `goal_${Date.now()}`,
            name: newGoal.name,
            targetAmount: parseFloat(newGoal.targetAmount),
            currentAmount: 0,
            icon: newGoal.icon,
            color: 'purple',
            contributions: [],
        }

        dispatch({ type: 'ADD_SAVINGS_GOAL', payload: goal })
        setShowSavingsModal(false)
        setNewGoal({ name: '', targetAmount: '', icon: '🎯' })
    }

    // Cycle info
    const cycleStart = state.currentCycle
        ? new Date(state.currentCycle.startDate)
        : null
    const cycleEnd = state.currentCycle
        ? new Date(state.currentCycle.endDate)
        : null
    const cycleDateRange =
        cycleStart && cycleEnd ? formatDateRange(cycleStart, cycleEnd) : null

    const goalIcons = ['🎯', '🏖️', '💻', '🚗', '🏠', '📱', '💍', '🎓', '🏥', '✈️']

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 border-b border-slate-700/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">
                                Budget Manager
                            </h1>
                            {cycleDateRange ? (
                                <p className="text-slate-400 text-sm flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    {cycleDateRange}
                                </p>
                            ) : (
                                <p className="text-slate-400 text-sm">
                                    Control your spending, category by category
                                </p>
                            )}
                        </div>
                        <button
                            onClick={() => setShowSavingsModal(true)}
                            className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-medium rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
                        >
                            <Plus size={18} />
                            <span>Add Savings Goal</span>
                        </button>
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
                            Start a budget cycle to manage your spending categories.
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
                        {/* Overview Cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* Total Budget */}
                            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-4">
                                <p className="text-slate-400 text-xs font-medium mb-1">
                                    Monthly Budget
                                </p>
                                <p className="text-xl font-bold text-white">
                                    KES {formatCurrency(totalBudget)}
                                </p>
                                <p className="text-slate-500 text-xs mt-1">
                                    of KES {formatCurrency(state.currentCycle.salary)} salary
                                </p>
                            </div>

                            {/* Spent */}
                            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-4">
                                <p className="text-slate-400 text-xs font-medium mb-1">
                                    Total Spent
                                </p>
                                <p className="text-xl font-bold text-rose-400">
                                    KES {formatCurrency(totalSpent)}
                                </p>
                                <p className="text-slate-500 text-xs mt-1">
                                    {budgetUsagePercent}% of budget
                                </p>
                            </div>

                            {/* Remaining */}
                            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl border border-emerald-500/30 p-4">
                                <p className="text-slate-400 text-xs font-medium mb-1">
                                    Remaining
                                </p>
                                <p className="text-xl font-bold text-emerald-400">
                                    KES {formatCurrency(Math.max(0, remainingBalance))}
                                </p>
                                <p className="text-slate-500 text-xs mt-1">
                                    {Math.max(0, 100 - budgetUsagePercent)}% left
                                </p>
                            </div>

                            {/* Status */}
                            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-4">
                                <p className="text-slate-400 text-xs font-medium mb-1">Status</p>
                                <div className="flex items-center gap-2">
                                    {overBudgetCount > 0 ? (
                                        <>
                                            <AlertCircle className="text-red-400" size={20} />
                                            <span className="text-red-400 font-bold">
                                                {overBudgetCount} Over
                                            </span>
                                        </>
                                    ) : warningCount > 0 ? (
                                        <>
                                            <AlertCircle className="text-amber-400" size={20} />
                                            <span className="text-amber-400 font-bold">
                                                {warningCount} Warning
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle className="text-emerald-400" size={20} />
                                            <span className="text-emerald-400 font-bold">
                                                All Good!
                                            </span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Overall Progress */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-5">
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-white font-bold">Overall Budget Usage</h2>
                                <span
                                    className={`text-sm font-medium ${budgetUsagePercent >= 80
                                            ? 'text-amber-400'
                                            : 'text-emerald-400'
                                        }`}
                                >
                                    {budgetUsagePercent}%
                                </span>
                            </div>
                            <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all ${getProgressColor(budgetUsagePercent)}`}
                                    style={{ width: `${Math.min(budgetUsagePercent, 100)}%` }}
                                />
                            </div>
                            <div className="flex justify-between mt-2 text-sm">
                                <span className="text-slate-500">
                                    KES {formatCurrency(totalSpent)} spent
                                </span>
                                <span className="text-slate-500">
                                    KES {formatCurrency(Math.max(0, totalBudget - totalSpent))}{' '}
                                    remaining
                                </span>
                            </div>
                        </div>

                        {/* Budget Categories */}
                        <div className="space-y-3">
                            <h2 className="text-white font-bold flex items-center gap-2">
                                <Target className="text-emerald-400" size={20} />
                                Budget Categories
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {sortedAllocations.map(
                                    ({
                                        categoryId,
                                        category,
                                        budgetAmount,
                                        spentAmount,
                                        percentage,
                                    }) => {
                                        if (!category) return null
                                        const remaining = budgetAmount - spentAmount
                                        const status = getStatusBadge(percentage)

                                        return (
                                            <div
                                                key={categoryId}
                                                className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 p-4 hover:border-slate-500/50 transition-all"
                                            >
                                                <div className="flex items-start justify-between mb-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-slate-600 rounded-xl flex items-center justify-center text-lg">
                                                            {category.icon}
                                                        </div>
                                                        <div>
                                                            <h3 className="text-white font-medium text-sm">
                                                                {category.name}
                                                            </h3>
                                                            <p className="text-slate-500 text-xs">
                                                                {category.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <span
                                                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${status.class}`}
                                                    >
                                                        {status.text}
                                                    </span>
                                                </div>

                                                <div className="mb-2">
                                                    <div className="h-2.5 bg-slate-700 rounded-full overflow-hidden">
                                                        <div
                                                            className={`h-full rounded-full transition-all ${getProgressColor(percentage)}`}
                                                            style={{
                                                                width: `${Math.min(percentage, 100)}%`,
                                                            }}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <div className="text-xs">
                                                        <span className="text-slate-400">
                                                            KES {formatCurrency(spentAmount)}
                                                        </span>
                                                        <span className="text-slate-600"> / </span>
                                                        <span className="text-slate-400">
                                                            KES {formatCurrency(budgetAmount)}
                                                        </span>
                                                    </div>
                                                    <div className="text-xs">
                                                        {remaining >= 0 ? (
                                                            <span className="text-emerald-400">
                                                                KES {formatCurrency(remaining)} left
                                                            </span>
                                                        ) : (
                                                            <span className="text-red-400">
                                                                KES {formatCurrency(Math.abs(remaining))}{' '}
                                                                over
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() =>
                                                        handleEditBudget(categoryId, budgetAmount)
                                                    }
                                                    className="mt-3 w-full py-2 text-slate-400 hover:text-white hover:bg-slate-900/50 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1"
                                                >
                                                    <Edit2 size={12} />
                                                    Edit Budget
                                                </button>
                                            </div>
                                        )
                                    }
                                )}
                            </div>
                        </div>
                    </>
                )}

                {/* Savings Goals Section */}
                <div className="space-y-3">
                    <h2 className="text-white font-bold flex items-center gap-2">
                        <PiggyBank className="text-purple-400" size={20} />
                        Savings Goals
                    </h2>

                    {state.savingsGoals.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {state.savingsGoals.map((goal) => {
                                const progress =
                                    goal.targetAmount > 0
                                        ? Math.round(
                                            (goal.currentAmount / goal.targetAmount) * 100
                                        )
                                        : 0
                                return (
                                    <div
                                        key={goal.id}
                                        className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl border border-purple-500/30 p-4"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center gap-2">
                                                <span className="text-2xl">{goal.icon}</span>
                                                <h3 className="text-white font-medium">
                                                    {goal.name}
                                                </h3>
                                            </div>
                                            <span className="text-purple-400 text-sm font-medium">
                                                {progress}%
                                            </span>
                                        </div>
                                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-2">
                                            <div
                                                className="h-full bg-purple-500 rounded-full transition-all"
                                                style={{ width: `${Math.min(progress, 100)}%` }}
                                            />
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-slate-400">
                                                KES {formatCurrency(goal.currentAmount)}
                                            </span>
                                            <span className="text-slate-500">
                                                of KES {formatCurrency(goal.targetAmount)}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    ) : (
                        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-8 text-center">
                            <PiggyBank className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                            <p className="text-slate-400 mb-4">No savings goals yet</p>
                            <button
                                onClick={() => setShowSavingsModal(true)}
                                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-lg transition-colors"
                            >
                                Create Your First Goal
                            </button>
                        </div>
                    )}
                </div>

                {/* Tips Section */}
                <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl border border-emerald-500/30 p-5">
                    <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                        💡 Budget Tips for Your{' '}
                        {state.currentCycle
                            ? `${formatCurrency(state.currentCycle.salary)}`
                            : '50K'}{' '}
                        Salary
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <div className="bg-slate-900/30 rounded-xl p-3">
                            <p className="text-emerald-400 text-sm font-medium mb-1">
                                50/30/20 Rule
                            </p>
                            <p className="text-slate-400 text-xs">
                                50% needs, 30% wants, 20% savings
                            </p>
                        </div>
                        <div className="bg-slate-900/30 rounded-xl p-3">
                            <p className="text-emerald-400 text-sm font-medium mb-1">
                                Rent Rule
                            </p>
                            <p className="text-slate-400 text-xs">
                                Keep rent under 30% of salary
                            </p>
                        </div>
                        <div className="bg-slate-900/30 rounded-xl p-3">
                            <p className="text-emerald-400 text-sm font-medium mb-1">
                                Emergency Fund
                            </p>
                            <p className="text-slate-400 text-xs">
                                Save 3-6 months of expenses
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Budget Modal */}
            {showEditModal && editingCategoryId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-slate-800 rounded-2xl w-full max-w-sm overflow-hidden shadow-xl">
                        <div className="p-6 border-b border-slate-700">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-white">Edit Budget</h2>
                                <button
                                    onClick={() => setShowEditModal(false)}
                                    className="p-2 rounded-lg hover:bg-slate-700 transition-colors"
                                >
                                    <X className="w-5 h-5 text-slate-400" />
                                </button>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-2xl">
                                    {getCategoryById(editingCategoryId)?.icon}
                                </span>
                                <span className="text-white font-medium">
                                    {getCategoryById(editingCategoryId)?.name}
                                </span>
                            </div>

                            <label className="block text-white font-medium mb-2">
                                Budget Amount (KES)
                            </label>
                            <input
                                type="number"
                                value={editAmount}
                                onChange={(e) => setEditAmount(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white text-lg font-semibold focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                        </div>

                        <div className="p-6 border-t border-slate-700">
                            <button
                                onClick={handleSaveBudget}
                                className="w-full px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Savings Goal Modal */}
            {showSavingsModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-xl">
                        <div className="p-6 border-b border-slate-700">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-white">
                                    New Savings Goal
                                </h2>
                                <button
                                    onClick={() => setShowSavingsModal(false)}
                                    className="p-2 rounded-lg hover:bg-slate-700 transition-colors"
                                >
                                    <X className="w-5 h-5 text-slate-400" />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-4">
                            {/* Icon Selection */}
                            <div>
                                <label className="block text-white font-medium mb-2">
                                    Choose an Icon
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {goalIcons.map((icon) => (
                                        <button
                                            key={icon}
                                            onClick={() => setNewGoal((p) => ({ ...p, icon }))}
                                            className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${newGoal.icon === icon
                                                    ? 'bg-purple-500/30 border border-purple-500'
                                                    : 'bg-slate-700 border border-slate-600 hover:border-slate-500'
                                                }`}
                                        >
                                            {icon}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Goal Name */}
                            <div>
                                <label className="block text-white font-medium mb-2">
                                    Goal Name
                                </label>
                                <input
                                    type="text"
                                    value={newGoal.name}
                                    onChange={(e) =>
                                        setNewGoal((p) => ({ ...p, name: e.target.value }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="e.g., Emergency Fund, Laptop, Holiday"
                                />
                            </div>

                            {/* Target Amount */}
                            <div>
                                <label className="block text-white font-medium mb-2">
                                    Target Amount (KES)
                                </label>
                                <input
                                    type="number"
                                    value={newGoal.targetAmount}
                                    onChange={(e) =>
                                        setNewGoal((p) => ({
                                            ...p,
                                            targetAmount: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white text-lg font-semibold focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="100000"
                                />
                            </div>
                        </div>

                        <div className="p-6 border-t border-slate-700">
                            <button
                                onClick={handleAddSavingsGoal}
                                disabled={!newGoal.name || !newGoal.targetAmount}
                                className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                            >
                                Create Goal
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Budget
