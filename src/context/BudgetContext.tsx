import React, {
    createContext,
    useContext,
    useReducer,
    useEffect,
    type ReactNode,
} from 'react'
import type {
    BudgetCycle,
    Transaction,
    SavingsGoal,
    UserSettings,
    BudgetAllocation,
} from '../types'
import {
    DEFAULT_BUDGET_50K,
    calculateCycleDates,
    generateCycleId,
    getDaysRemainingInCycle,
} from '../types'

// State interface
interface BudgetState {
    currentCycle: BudgetCycle | null
    pastCycles: BudgetCycle[]
    transactions: Transaction[]
    savingsGoals: SavingsGoal[]
    settings: UserSettings
    isLoading: boolean
    showNewCycleModal: boolean
    showEndCycleModal: boolean
}

// Action types
type BudgetAction =
    | { type: 'SET_LOADING'; payload: boolean }
    | { type: 'LOAD_DATA'; payload: Partial<BudgetState> }
    | {
        type: 'START_NEW_CYCLE'
        payload: { salary: number; allocations: BudgetAllocation[] }
    }
    | {
        type: 'END_CYCLE'
        payload: {
            unspentAction: 'savings' | 'rollover' | 'reset'
            savingsGoalId?: string
        }
    }
    | { type: 'ADD_TRANSACTION'; payload: Transaction }
    | { type: 'DELETE_TRANSACTION'; payload: string }
    | { type: 'UPDATE_TRANSACTION'; payload: Transaction }
    | { type: 'ADD_SAVINGS_GOAL'; payload: SavingsGoal }
    | { type: 'UPDATE_SAVINGS_GOAL'; payload: SavingsGoal }
    | {
        type: 'CONTRIBUTE_TO_SAVINGS'
        payload: {
            goalId: string
            amount: number
            source: 'manual' | 'unspent' | 'income'
        }
    }
    | { type: 'UPDATE_SETTINGS'; payload: Partial<UserSettings> }
    | { type: 'UPDATE_BUDGET_ALLOCATION'; payload: { categoryId: string; amount: number } }
    | { type: 'SHOW_NEW_CYCLE_MODAL'; payload: boolean }
    | { type: 'SHOW_END_CYCLE_MODAL'; payload: boolean }

// Initial state
const initialSettings: UserSettings = {
    payday: 28,
    currency: 'KES',
    salaryAmount: 50000,
    defaultBudget: DEFAULT_BUDGET_50K,
    notifications: {
        budgetWarning: true,
        budgetExceeded: true,
        cycleEnding: true,
        savingsReminder: true,
    },
}

const initialState: BudgetState = {
    currentCycle: null,
    pastCycles: [],
    transactions: [],
    savingsGoals: [],
    settings: initialSettings,
    isLoading: true,
    showNewCycleModal: false,
    showEndCycleModal: false,
}

// Helper to create a new cycle
const createNewCycle = (
    salary: number,
    allocations: BudgetAllocation[],
    payday: number
): BudgetCycle => {
    const { startDate, endDate } = calculateCycleDates(payday)

    return {
        id: generateCycleId(startDate),
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        salary,
        allocations,
        status: 'active',
    }
}

// Reducer
const budgetReducer = (state: BudgetState, action: BudgetAction): BudgetState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload }

        case 'LOAD_DATA':
            return { ...state, ...action.payload, isLoading: false }

        case 'START_NEW_CYCLE': {
            const newCycle = createNewCycle(
                action.payload.salary,
                action.payload.allocations,
                state.settings.payday
            )

            // Move current cycle to past if exists
            const pastCycles = state.currentCycle
                ? [
                    ...state.pastCycles,
                    { ...state.currentCycle, status: 'completed' as const },
                ]
                : state.pastCycles

            return {
                ...state,
                currentCycle: newCycle,
                pastCycles,
                showNewCycleModal: false,
            }
        }

        case 'END_CYCLE': {
            if (!state.currentCycle) return state

            const unspentAmount = state.currentCycle.allocations.reduce(
                (sum, alloc) => sum + (alloc.budgetAmount - alloc.spentAmount),
                0
            )

            let updatedSavingsGoals = [...state.savingsGoals]

            // If adding to savings goal
            if (
                action.payload.unspentAction === 'savings' &&
                action.payload.savingsGoalId
            ) {
                updatedSavingsGoals = state.savingsGoals.map((goal) => {
                    if (goal.id === action.payload.savingsGoalId) {
                        return {
                            ...goal,
                            currentAmount: goal.currentAmount + unspentAmount,
                            contributions: [
                                ...goal.contributions,
                                {
                                    id: `contrib_${Date.now()}`,
                                    cycleId: state.currentCycle!.id,
                                    amount: unspentAmount,
                                    date: new Date().toISOString(),
                                    source: 'unspent' as const,
                                },
                            ],
                        }
                    }
                    return goal
                })
            }

            const completedCycle: BudgetCycle = {
                ...state.currentCycle,
                status: 'completed',
                unspentAction: action.payload.unspentAction,
                unspentAmount,
            }

            return {
                ...state,
                currentCycle: null,
                pastCycles: [...state.pastCycles, completedCycle],
                savingsGoals: updatedSavingsGoals,
                showEndCycleModal: false,
                showNewCycleModal: true,
            }
        }

        case 'ADD_TRANSACTION': {
            const transaction = action.payload

            // Update spending in current cycle
            let updatedCycle = state.currentCycle
            if (updatedCycle && transaction.type === 'expense') {
                updatedCycle = {
                    ...updatedCycle,
                    allocations: updatedCycle.allocations.map((alloc) => {
                        if (alloc.categoryId === transaction.categoryId) {
                            return {
                                ...alloc,
                                spentAmount:
                                    alloc.spentAmount + Math.abs(transaction.amount),
                            }
                        }
                        return alloc
                    }),
                }
            }

            return {
                ...state,
                transactions: [transaction, ...state.transactions],
                currentCycle: updatedCycle,
            }
        }

        case 'DELETE_TRANSACTION': {
            const transactionToDelete = state.transactions.find(
                (t) => t.id === action.payload
            )
            if (!transactionToDelete) return state

            // Update spending in current cycle
            let updatedCycle = state.currentCycle
            if (updatedCycle && transactionToDelete.type === 'expense') {
                updatedCycle = {
                    ...updatedCycle,
                    allocations: updatedCycle.allocations.map((alloc) => {
                        if (alloc.categoryId === transactionToDelete.categoryId) {
                            return {
                                ...alloc,
                                spentAmount: Math.max(
                                    0,
                                    alloc.spentAmount - Math.abs(transactionToDelete.amount)
                                ),
                            }
                        }
                        return alloc
                    }),
                }
            }

            return {
                ...state,
                transactions: state.transactions.filter(
                    (t) => t.id !== action.payload
                ),
                currentCycle: updatedCycle,
            }
        }

        case 'UPDATE_TRANSACTION':
            return {
                ...state,
                transactions: state.transactions.map((t) =>
                    t.id === action.payload.id ? action.payload : t
                ),
            }

        case 'ADD_SAVINGS_GOAL':
            return {
                ...state,
                savingsGoals: [...state.savingsGoals, action.payload],
            }

        case 'UPDATE_SAVINGS_GOAL':
            return {
                ...state,
                savingsGoals: state.savingsGoals.map((g) =>
                    g.id === action.payload.id ? action.payload : g
                ),
            }

        case 'CONTRIBUTE_TO_SAVINGS': {
            return {
                ...state,
                savingsGoals: state.savingsGoals.map((goal) => {
                    if (goal.id === action.payload.goalId) {
                        return {
                            ...goal,
                            currentAmount: goal.currentAmount + action.payload.amount,
                            contributions: [
                                ...goal.contributions,
                                {
                                    id: `contrib_${Date.now()}`,
                                    cycleId: state.currentCycle?.id || 'manual',
                                    amount: action.payload.amount,
                                    date: new Date().toISOString(),
                                    source: action.payload.source,
                                },
                            ],
                        }
                    }
                    return goal
                }),
            }
        }

        case 'UPDATE_SETTINGS':
            return {
                ...state,
                settings: { ...state.settings, ...action.payload },
            }

        case 'UPDATE_BUDGET_ALLOCATION': {
            if (!state.currentCycle) return state

            return {
                ...state,
                currentCycle: {
                    ...state.currentCycle,
                    allocations: state.currentCycle.allocations.map((alloc) => {
                        if (alloc.categoryId === action.payload.categoryId) {
                            return { ...alloc, budgetAmount: action.payload.amount }
                        }
                        return alloc
                    }),
                },
            }
        }

        case 'SHOW_NEW_CYCLE_MODAL':
            return { ...state, showNewCycleModal: action.payload }

        case 'SHOW_END_CYCLE_MODAL':
            return { ...state, showEndCycleModal: action.payload }

        default:
            return state
    }
}

// Context
interface BudgetContextType {
    state: BudgetState
    dispatch: React.Dispatch<BudgetAction>
    // Computed values
    totalBudget: number
    totalSpent: number
    remainingBalance: number
    budgetUsagePercent: number
    daysRemainingInCycle: number
    cycleProgress: number
    // Helper functions
    getCategorySpending: (categoryId: string) => {
        spent: number
        budget: number
        percentage: number
    }
    getOverBudgetCategories: () => { categoryId: string; overage: number }[]
    getWarningCategories: () => { categoryId: string; percentage: number }[]
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined)

// Provider
export const BudgetProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [state, dispatch] = useReducer(budgetReducer, initialState)

    // Load data from localStorage on mount
    useEffect(() => {
        const loadData = () => {
            try {
                const savedData = localStorage.getItem('spendwise_data')
                if (savedData) {
                    const parsed = JSON.parse(savedData)
                    dispatch({ type: 'LOAD_DATA', payload: parsed })
                } else {
                    dispatch({ type: 'SET_LOADING', payload: false })
                    dispatch({ type: 'SHOW_NEW_CYCLE_MODAL', payload: true })
                }
            } catch (error) {
                console.error('Error loading data:', error)
                dispatch({ type: 'SET_LOADING', payload: false })
                dispatch({ type: 'SHOW_NEW_CYCLE_MODAL', payload: true })
            }
        }
        loadData()
    }, [])

    // Save data to localStorage on changes
    useEffect(() => {
        if (!state.isLoading) {
            const dataToSave = {
                currentCycle: state.currentCycle,
                pastCycles: state.pastCycles,
                transactions: state.transactions,
                savingsGoals: state.savingsGoals,
                settings: state.settings,
            }
            localStorage.setItem('spendwise_data', JSON.stringify(dataToSave))
        }
    }, [
        state.currentCycle,
        state.pastCycles,
        state.transactions,
        state.savingsGoals,
        state.settings,
        state.isLoading,
    ])

    // Check if cycle should end
    useEffect(() => {
        if (state.currentCycle && state.currentCycle.status === 'active') {
            const endDate = new Date(state.currentCycle.endDate)
            const daysRemaining = getDaysRemainingInCycle(endDate)

            if (daysRemaining < 0) {
                dispatch({ type: 'SHOW_END_CYCLE_MODAL', payload: true })
            }
        }
    }, [state.currentCycle])

    // Computed values
    const totalBudget =
        state.currentCycle?.allocations.reduce((sum, a) => sum + a.budgetAmount, 0) ||
        0
    const totalSpent =
        state.currentCycle?.allocations.reduce((sum, a) => sum + a.spentAmount, 0) ||
        0
    const remainingBalance = (state.currentCycle?.salary || 0) - totalSpent
    const budgetUsagePercent =
        totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0

    const daysRemainingInCycle = state.currentCycle
        ? getDaysRemainingInCycle(new Date(state.currentCycle.endDate))
        : 0

    const cycleStartDate = state.currentCycle
        ? new Date(state.currentCycle.startDate)
        : new Date()
    const cycleEndDate = state.currentCycle
        ? new Date(state.currentCycle.endDate)
        : new Date()
    const totalCycleDays = Math.ceil(
        (cycleEndDate.getTime() - cycleStartDate.getTime()) / (1000 * 60 * 60 * 24)
    )
    const cycleProgress =
        totalCycleDays > 0
            ? Math.round(
                ((totalCycleDays - daysRemainingInCycle) / totalCycleDays) * 100
            )
            : 0

    // Helper functions
    const getCategorySpending = (categoryId: string) => {
        const allocation = state.currentCycle?.allocations.find(
            (a) => a.categoryId === categoryId
        )
        if (!allocation) return { spent: 0, budget: 0, percentage: 0 }

        const percentage =
            allocation.budgetAmount > 0
                ? Math.round((allocation.spentAmount / allocation.budgetAmount) * 100)
                : 0

        return {
            spent: allocation.spentAmount,
            budget: allocation.budgetAmount,
            percentage,
        }
    }

    const getOverBudgetCategories = () => {
        if (!state.currentCycle) return []

        return state.currentCycle.allocations
            .filter((a) => a.spentAmount > a.budgetAmount)
            .map((a) => ({
                categoryId: a.categoryId,
                overage: a.spentAmount - a.budgetAmount,
            }))
    }

    const getWarningCategories = () => {
        if (!state.currentCycle) return []

        return state.currentCycle.allocations
            .filter((a) => {
                const percentage =
                    a.budgetAmount > 0 ? (a.spentAmount / a.budgetAmount) * 100 : 0
                return percentage >= 80 && percentage < 100
            })
            .map((a) => ({
                categoryId: a.categoryId,
                percentage: Math.round((a.spentAmount / a.budgetAmount) * 100),
            }))
    }

    const value: BudgetContextType = {
        state,
        dispatch,
        totalBudget,
        totalSpent,
        remainingBalance,
        budgetUsagePercent,
        daysRemainingInCycle,
        cycleProgress,
        getCategorySpending,
        getOverBudgetCategories,
        getWarningCategories,
    }

    return (
        <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>
    )
}

// Hook
export const useBudget = () => {
    const context = useContext(BudgetContext)
    if (context === undefined) {
        throw new Error('useBudget must be used within a BudgetProvider')
    }
    return context
}
