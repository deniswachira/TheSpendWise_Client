import React, { useState } from 'react'
import {
    PartyPopper,
    PiggyBank,
    RefreshCcw,
    Ban,
    TrendingUp,
    TrendingDown,
    AlertCircle,
} from 'lucide-react'
import { useBudget } from '../context/BudgetContext'
import { getCategoryById, formatDateRange } from '../types'

interface EndCycleModalProps {
    isOpen: boolean
}

export const EndCycleModal: React.FC<EndCycleModalProps> = ({ isOpen }) => {
    const { state, dispatch, totalSpent } = useBudget()
    const [selectedAction, setSelectedAction] = useState<
        'savings' | 'rollover' | 'reset'
    >('savings')
    const [selectedGoal, setSelectedGoal] = useState<string | undefined>(
        state.savingsGoals[0]?.id
    )

    if (!isOpen || !state.currentCycle) return null

    const cycleStart = new Date(state.currentCycle.startDate)
    const cycleEnd = new Date(state.currentCycle.endDate)
    const dateRange = formatDateRange(cycleStart, cycleEnd)

    const salary = state.currentCycle.salary
    const unspentAmount = salary - totalSpent
    const savingsRate = salary > 0 ? Math.round((unspentAmount / salary) * 100) : 0

    // Category breakdown
    const categoryStats = state.currentCycle.allocations
        .map((alloc) => {
            const category = getCategoryById(alloc.categoryId)
            const percentage =
                alloc.budgetAmount > 0
                    ? Math.round((alloc.spentAmount / alloc.budgetAmount) * 100)
                    : 0
            const status =
                percentage > 100 ? 'over' : percentage > 80 ? 'warning' : 'good'

            return {
                ...alloc,
                category,
                percentage,
                status,
            }
        })
        .filter((s) => s.category)

    const overBudgetCategories = categoryStats.filter((s) => s.status === 'over')
    const underBudgetCategories = categoryStats.filter((s) => s.percentage < 80)

    const handleEndCycle = () => {
        dispatch({
            type: 'END_CYCLE',
            payload: {
                unspentAction: selectedAction,
                savingsGoalId: selectedAction === 'savings' ? selectedGoal : undefined,
            },
        })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-slate-800 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-xl">
                {/* Header */}
                <div className="p-6 border-b border-slate-700">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                            <PartyPopper className="w-5 h-5 text-amber-400" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Cycle Complete!</h2>
                            <p className="text-slate-400 text-sm">{dateRange}</p>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[60vh] space-y-6">
                    {/* Summary Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-700/50 rounded-xl p-4">
                            <p className="text-slate-400 text-sm">Total Spent</p>
                            <p className="text-2xl font-bold text-white">
                                KES {totalSpent.toLocaleString()}
                            </p>
                            <p className="text-slate-400 text-xs mt-1">
                                of KES {salary.toLocaleString()}
                            </p>
                        </div>
                        <div
                            className={`rounded-xl p-4 ${unspentAmount >= 0 ? 'bg-emerald-500/10' : 'bg-red-500/10'
                                }`}
                        >
                            <p className="text-slate-400 text-sm">
                                {unspentAmount >= 0 ? 'Unspent' : 'Overspent'}
                            </p>
                            <p
                                className={`text-2xl font-bold ${unspentAmount >= 0 ? 'text-emerald-400' : 'text-red-400'
                                    }`}
                            >
                                KES {Math.abs(unspentAmount).toLocaleString()}
                            </p>
                            <p
                                className={`text-xs mt-1 ${unspentAmount >= 0 ? 'text-emerald-400' : 'text-red-400'
                                    }`}
                            >
                                {savingsRate}% savings rate
                            </p>
                        </div>
                    </div>

                    {/* Performance Highlights */}
                    <div className="space-y-3">
                        {overBudgetCategories.length > 0 && (
                            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                    <TrendingUp className="w-4 h-4 text-red-400" />
                                    <p className="text-red-300 font-medium">Over Budget</p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {overBudgetCategories.map((s) => (
                                        <span
                                            key={s.categoryId}
                                            className="px-2 py-1 bg-red-500/20 rounded text-red-300 text-sm"
                                        >
                                            {s.category?.icon} {s.category?.name} ({s.percentage}%)
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {underBudgetCategories.length > 0 && (
                            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                    <TrendingDown className="w-4 h-4 text-emerald-400" />
                                    <p className="text-emerald-300 font-medium">Under Budget</p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {underBudgetCategories.slice(0, 4).map((s) => (
                                        <span
                                            key={s.categoryId}
                                            className="px-2 py-1 bg-emerald-500/20 rounded text-emerald-300 text-sm"
                                        >
                                            {s.category?.icon} {s.category?.name} ({s.percentage}%)
                                        </span>
                                    ))}
                                    {underBudgetCategories.length > 4 && (
                                        <span className="text-emerald-400 text-sm">
                                            +{underBudgetCategories.length - 4} more
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Unspent Money Options */}
                    {unspentAmount > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-white font-medium">
                                What to do with unspent KES {unspentAmount.toLocaleString()}?
                            </h3>

                            <label
                                className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${selectedAction === 'savings'
                                        ? 'bg-emerald-500/20 border border-emerald-500/50'
                                        : 'bg-slate-700/50 hover:bg-slate-700'
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="unspentAction"
                                    value="savings"
                                    checked={selectedAction === 'savings'}
                                    onChange={() => setSelectedAction('savings')}
                                    className="mt-1"
                                />
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <PiggyBank className="w-4 h-4 text-emerald-400" />
                                        <span className="text-white font-medium">
                                            Add to Savings Goal
                                        </span>
                                    </div>
                                    <p className="text-slate-400 text-sm mt-1">
                                        Move unspent money to a savings goal
                                    </p>

                                    {selectedAction === 'savings' &&
                                        state.savingsGoals.length > 0 && (
                                            <select
                                                value={selectedGoal}
                                                onChange={(e) => setSelectedGoal(e.target.value)}
                                                className="mt-2 w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm"
                                            >
                                                {state.savingsGoals.map((goal) => (
                                                    <option key={goal.id} value={goal.id}>
                                                        {goal.name} (KES{' '}
                                                        {goal.currentAmount.toLocaleString()} /{' '}
                                                        {goal.targetAmount.toLocaleString()})
                                                    </option>
                                                ))}
                                            </select>
                                        )}

                                    {selectedAction === 'savings' &&
                                        state.savingsGoals.length === 0 && (
                                            <p className="mt-2 text-amber-400 text-sm flex items-center gap-1">
                                                <AlertCircle className="w-4 h-4" />
                                                No savings goals yet. Create one in the next cycle!
                                            </p>
                                        )}
                                </div>
                            </label>

                            <label
                                className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${selectedAction === 'rollover'
                                        ? 'bg-blue-500/20 border border-blue-500/50'
                                        : 'bg-slate-700/50 hover:bg-slate-700'
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="unspentAction"
                                    value="rollover"
                                    checked={selectedAction === 'rollover'}
                                    onChange={() => setSelectedAction('rollover')}
                                    className="mt-1"
                                />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <RefreshCcw className="w-4 h-4 text-blue-400" />
                                        <span className="text-white font-medium">
                                            Rollover to Next Cycle
                                        </span>
                                    </div>
                                    <p className="text-slate-400 text-sm mt-1">
                                        Add it to next cycle's budget as extra
                                    </p>
                                </div>
                            </label>

                            <label
                                className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${selectedAction === 'reset'
                                        ? 'bg-slate-500/20 border border-slate-500/50'
                                        : 'bg-slate-700/50 hover:bg-slate-700'
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="unspentAction"
                                    value="reset"
                                    checked={selectedAction === 'reset'}
                                    onChange={() => setSelectedAction('reset')}
                                    className="mt-1"
                                />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Ban className="w-4 h-4 text-slate-400" />
                                        <span className="text-white font-medium">Start Fresh</span>
                                    </div>
                                    <p className="text-slate-400 text-sm mt-1">
                                        Don't track it, just start the new cycle
                                    </p>
                                </div>
                            </label>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-700">
                    <button
                        onClick={handleEndCycle}
                        className="w-full px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
                    >
                        Complete Cycle & Start New One
                    </button>
                </div>
            </div>
        </div>
    )
}
