import React, { useState } from 'react'
import {
    X,
    Wallet,
    Calendar,
    AlertCircle,
    PiggyBank,
    ChevronRight,
    ChevronLeft,
} from 'lucide-react'
import { useBudget } from '../context/BudgetContext'
import type { BudgetAllocation } from '../types'
import {
    DEFAULT_CATEGORIES,
    DEFAULT_BUDGET_50K,
    formatDateRange,
    calculateCycleDates,
} from '../types'

interface NewCycleModalProps {
    isOpen: boolean
    onClose: () => void
}

export const NewCycleModal: React.FC<NewCycleModalProps> = ({ isOpen, onClose }) => {
    const { state, dispatch } = useBudget()
    const [step, setStep] = useState(1)
    const [salary, setSalary] = useState(state.settings.salaryAmount)
    const [allocations, setAllocations] = useState<BudgetAllocation[]>(
        DEFAULT_CATEGORIES.map((cat) => ({
            categoryId: cat.id,
            budgetAmount: DEFAULT_BUDGET_50K[cat.id] || 0,
            spentAmount: 0,
        }))
    )

    if (!isOpen) return null

    const { startDate, endDate } = calculateCycleDates(state.settings.payday)
    const cycleDateRange = formatDateRange(startDate, endDate)

    const totalAllocated = allocations.reduce((sum, a) => sum + a.budgetAmount, 0)
    const unallocated = salary - totalAllocated
    const allocationPercent = salary > 0 ? Math.round((totalAllocated / salary) * 100) : 0

    const handleAllocationChange = (categoryId: string, amount: number) => {
        setAllocations((prev) =>
            prev.map((a) =>
                a.categoryId === categoryId
                    ? { ...a, budgetAmount: Math.max(0, amount) }
                    : a
            )
        )
    }

    const handleStartCycle = () => {
        dispatch({
            type: 'START_NEW_CYCLE',
            payload: { salary, allocations },
        })
    }

    const applyDefaultBudget = () => {
        const scale = salary / 50000
        setAllocations(
            DEFAULT_CATEGORIES.map((cat) => ({
                categoryId: cat.id,
                budgetAmount: Math.round((DEFAULT_BUDGET_50K[cat.id] || 0) * scale),
                spentAmount: 0,
            }))
        )
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-slate-800 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-xl">
                {/* Header */}
                <div className="p-6 border-b border-slate-700">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                <Wallet className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">
                                    New Budget Cycle
                                </h2>
                                <p className="text-slate-400 text-sm">
                                    Set up your spending plan
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-slate-700 transition-colors"
                        >
                            <X className="w-5 h-5 text-slate-400" />
                        </button>
                    </div>

                    {/* Cycle Date Info */}
                    <div className="mt-4 p-3 bg-slate-700/50 rounded-lg flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-emerald-400" />
                        <div>
                            <p className="text-white font-medium">{cycleDateRange}</p>
                            <p className="text-slate-400 text-sm">
                                Your payday cycle ({state.settings.payday}th to{' '}
                                {state.settings.payday - 1 || 27}th)
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[60vh]">
                    {step === 1 && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-white font-medium mb-2">
                                    Monthly Salary (KES)
                                </label>
                                <input
                                    type="number"
                                    value={salary}
                                    onChange={(e) => setSalary(Number(e.target.value))}
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white text-lg font-semibold focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    placeholder="50000"
                                />
                                <p className="text-slate-400 text-sm mt-2">
                                    Enter your take-home pay after deductions
                                </p>
                            </div>

                            <div className="bg-slate-700/50 rounded-lg p-4">
                                <h3 className="text-white font-medium mb-2 flex items-center gap-2">
                                    <PiggyBank className="w-4 h-4 text-emerald-400" />
                                    Quick Tips for 50K Earners
                                </h3>
                                <ul className="text-slate-400 text-sm space-y-1">
                                    <li>• Keep rent under KES 10,000 (20%)</li>
                                    <li>• Food budget: KES 8,000-10,000 (16-20%)</li>
                                    <li>• Save at least KES 5,000 (10%)</li>
                                    <li>• Emergency fund: 3-6 months expenses</li>
                                </ul>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-white font-medium">Allocate Your Budget</h3>
                                <button
                                    onClick={applyDefaultBudget}
                                    className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors"
                                >
                                    Use recommended
                                </button>
                            </div>

                            {/* Progress bar */}
                            <div className="mb-4">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-400">
                                        Allocated: KES {totalAllocated.toLocaleString()}
                                    </span>
                                    <span
                                        className={
                                            unallocated >= 0 ? 'text-emerald-400' : 'text-red-400'
                                        }
                                    >
                                        {unallocated >= 0 ? 'Remaining' : 'Over budget'}: KES{' '}
                                        {Math.abs(unallocated).toLocaleString()}
                                    </span>
                                </div>
                                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all ${allocationPercent > 100 ? 'bg-red-500' : 'bg-emerald-500'
                                            }`}
                                        style={{ width: `${Math.min(allocationPercent, 100)}%` }}
                                    />
                                </div>
                            </div>

                            {/* Category allocations */}
                            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                                {DEFAULT_CATEGORIES.map((category) => {
                                    const allocation = allocations.find(
                                        (a) => a.categoryId === category.id
                                    )
                                    const percent =
                                        salary > 0
                                            ? Math.round(
                                                ((allocation?.budgetAmount || 0) / salary) * 100
                                            )
                                            : 0

                                    return (
                                        <div
                                            key={category.id}
                                            className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg"
                                        >
                                            <span className="text-xl">{category.icon}</span>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white font-medium truncate">
                                                    {category.name}
                                                </p>
                                                <p className="text-slate-400 text-xs">
                                                    {percent}% of salary
                                                </p>
                                            </div>
                                            <input
                                                type="number"
                                                value={allocation?.budgetAmount || 0}
                                                onChange={(e) =>
                                                    handleAllocationChange(
                                                        category.id,
                                                        Number(e.target.value)
                                                    )
                                                }
                                                className="w-24 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-right focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                            />
                                        </div>
                                    )
                                })}
                            </div>

                            {unallocated < 0 && (
                                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-2">
                                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                                    <p className="text-red-300 text-sm">
                                        You've allocated more than your salary. Adjust your budget
                                        to stay within KES {salary.toLocaleString()}.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-700 flex items-center justify-between">
                    {step === 1 ? (
                        <>
                            <div />
                            <button
                                onClick={() => setStep(2)}
                                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
                            >
                                Next: Set Budget
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => setStep(1)}
                                className="px-4 py-3 text-slate-400 hover:text-white transition-colors flex items-center gap-2"
                            >
                                <ChevronLeft className="w-4 h-4" />
                                Back
                            </button>
                            <button
                                onClick={handleStartCycle}
                                disabled={unallocated < 0}
                                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                            >
                                Start Cycle
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
