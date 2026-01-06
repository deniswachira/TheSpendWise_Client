// Budget Categories specific to Kenyan context
export interface BudgetCategory {
    id: string
    name: string
    icon: string
    color: string
    description?: string
}

// Budget allocation per category
export interface BudgetAllocation {
    categoryId: string
    budgetAmount: number
    spentAmount: number
}

// Budget cycle (payday to payday)
export interface BudgetCycle {
    id: string
    startDate: string // ISO date string
    endDate: string // ISO date string
    salary: number
    allocations: BudgetAllocation[]
    status: 'active' | 'completed'
    unspentAction?: 'savings' | 'rollover' | 'reset'
    unspentAmount?: number
}

// Transaction
export interface Transaction {
    id: string
    cycleId: string
    amount: number
    type: 'expense' | 'income'
    categoryId: string
    description: string
    date: string // ISO date string
    paymentMethod?: 'mpesa' | 'cash' | 'bank' | 'card'
    notes?: string
}

// Savings Goal
export interface SavingsGoal {
    id: string
    name: string
    targetAmount: number
    currentAmount: number
    deadline?: string // ISO date string
    icon: string
    color: string
    contributions: SavingsContribution[]
}

export interface SavingsContribution {
    id: string
    cycleId: string
    amount: number
    date: string
    source: 'manual' | 'unspent' | 'income'
}

// User Settings
export interface UserSettings {
    payday: number // Day of month (1-31)
    currency: string
    salaryAmount: number
    defaultBudget: Record<string, number>
    notifications: {
        budgetWarning: boolean
        budgetExceeded: boolean
        cycleEnding: boolean
        savingsReminder: boolean
    }
}

// Default Kenyan budget categories
export const DEFAULT_CATEGORIES: BudgetCategory[] = [
    { id: 'rent', name: 'Rent', icon: '🏠', color: 'rose', description: 'House rent, water deposit' },
    { id: 'food', name: 'Food & Groceries', icon: '🛒', color: 'orange', description: 'Naivas, Quickmart, kibanda' },
    { id: 'transport', name: 'Transport', icon: '🚌', color: 'blue', description: 'Matatu, boda, fuel' },
    { id: 'utilities', name: 'Utilities', icon: '⚡', color: 'yellow', description: 'KPLC tokens, water, garbage' },
    { id: 'airtime', name: 'Airtime & Data', icon: '📱', color: 'green', description: 'Safaricom, Airtel bundles' },
    { id: 'family', name: 'Family Support', icon: '👨‍👩‍👧', color: 'pink', description: 'Support to parents, relatives' },
    { id: 'savings', name: 'Savings', icon: '🏦', color: 'purple', description: 'Emergency fund, goals' },
    { id: 'personal', name: 'Personal', icon: '🛍️', color: 'indigo', description: 'Clothes, entertainment, salon' },
    { id: 'health', name: 'Health', icon: '🏥', color: 'red', description: 'Pharmacy, hospital, gym' },
    { id: 'chama', name: 'Chama', icon: '🤝', color: 'teal', description: 'Monthly contributions' },
    { id: 'debt', name: 'Debt Repayment', icon: '💳', color: 'slate', description: 'Fuliza, loans, M-Shwari' },
    { id: 'other', name: 'Other', icon: '💸', color: 'gray', description: 'Miscellaneous expenses' },
]

// Default budget for 50K salary (Kenyan context)
export const DEFAULT_BUDGET_50K: Record<string, number> = {
    rent: 12000,      // 24% - Bedsitter/single room
    food: 8000,       // 16% - Groceries + eating out
    transport: 5000,  // 10% - Matatu daily
    utilities: 3000,  // 6% - KPLC, water, garbage
    airtime: 1500,    // 3% - Bundles + calls
    family: 3000,     // 6% - Support to family
    savings: 5000,    // 10% - Target savings
    personal: 4000,   // 8% - Entertainment, clothes
    health: 2000,     // 4% - Medical, pharmacy
    chama: 3000,      // 6% - Chama contributions
    debt: 2000,       // 4% - Loan repayments
    other: 1500,      // 3% - Buffer
}

// Helper to get category by ID
export const getCategoryById = (id: string): BudgetCategory | undefined => {
    return DEFAULT_CATEGORIES.find(cat => cat.id === id)
}

// Calculate cycle dates based on payday
export const calculateCycleDates = (payday: number, referenceDate?: Date): { startDate: Date; endDate: Date } => {
    const today = referenceDate || new Date()
    const currentDay = today.getDate()
    const currentMonth = today.getMonth()
    const currentYear = today.getFullYear()

    let startDate: Date
    let endDate: Date

    if (currentDay >= payday) {
        // Cycle started this month
        startDate = new Date(currentYear, currentMonth, payday)
        endDate = new Date(currentYear, currentMonth + 1, payday - 1)
    } else {
        // Cycle started last month
        startDate = new Date(currentYear, currentMonth - 1, payday)
        endDate = new Date(currentYear, currentMonth, payday - 1)
    }

    return { startDate, endDate }
}

// Get days until next payday
export const getDaysUntilPayday = (payday: number, referenceDate?: Date): number => {
    const today = referenceDate || new Date()
    const currentDay = today.getDate()
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()

    if (currentDay < payday) {
        return payday - currentDay
    } else if (currentDay === payday) {
        return 0
    } else {
        return daysInMonth - currentDay + payday
    }
}

// Get days remaining in current cycle
export const getDaysRemainingInCycle = (endDate: Date, referenceDate?: Date): number => {
    const today = referenceDate || new Date()
    today.setHours(0, 0, 0, 0)
    const end = new Date(endDate)
    end.setHours(0, 0, 0, 0)
    const diffTime = end.getTime() - today.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

// Format date range for display
export const formatDateRange = (start: Date, end: Date): string => {
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }
    const startStr = start.toLocaleDateString('en-KE', options)
    const endStr = end.toLocaleDateString('en-KE', { ...options, year: 'numeric' })
    return `${startStr} - ${endStr}`
}

// Generate cycle ID
export const generateCycleId = (startDate: Date): string => {
    return `cycle_${startDate.getFullYear()}_${startDate.getMonth() + 1}_${startDate.getDate()}`
}
