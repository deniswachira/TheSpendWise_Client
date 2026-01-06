import React, { useState } from 'react'
import {
    Plus,
    Search,
    ArrowUpRight,
    ArrowDownRight,
    MoreVertical,
    Trash2,
    Calendar,
    X,
    Wallet,
} from 'lucide-react'
import { useBudget } from '../context/BudgetContext'
import { DEFAULT_CATEGORIES, getCategoryById, formatDateRange } from '../types'
import type { Transaction } from '../types'

const Transactions: React.FC = () => {
    const { state, dispatch } = useBudget()
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedType, setSelectedType] = useState<'all' | 'income' | 'expense'>('all')
    const [showAddModal, setShowAddModal] = useState(false)
    const [menuOpenId, setMenuOpenId] = useState<string | null>(null)

    // Add transaction form state
    const [newTransaction, setNewTransaction] = useState({
        description: '',
        amount: '',
        categoryId: 'food',
        type: 'expense' as 'expense' | 'income',
        date: new Date().toISOString().split('T')[0],
        paymentMethod: 'mpesa' as 'mpesa' | 'cash' | 'bank' | 'card',
    })

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-KE', {
            style: 'decimal',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(Math.abs(amount))
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        const today = new Date()
        const yesterday = new Date(today)
        yesterday.setDate(yesterday.getDate() - 1)

        if (date.toDateString() === today.toDateString()) return 'Today'
        if (date.toDateString() === yesterday.toDateString()) return 'Yesterday'

        return date.toLocaleDateString('en-KE', {
            month: 'short',
            day: 'numeric',
            year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
        })
    }

    // Filter transactions
    const filteredTransactions = state.transactions.filter((t) => {
        const matchesSearch = t.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        const matchesCategory =
            selectedCategory === 'all' || t.categoryId === selectedCategory
        const matchesType = selectedType === 'all' || t.type === selectedType
        return matchesSearch && matchesCategory && matchesType
    })

    // Group by date
    const groupedTransactions = filteredTransactions.reduce(
        (groups, transaction) => {
            const date = transaction.date.split('T')[0]
            if (!groups[date]) {
                groups[date] = []
            }
            groups[date].push(transaction)
            return groups
        },
        {} as Record<string, Transaction[]>
    )

    // Calculate totals for filtered transactions
    const totalIncome = filteredTransactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + Math.abs(t.amount), 0)
    const totalExpenses = filteredTransactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + Math.abs(t.amount), 0)

    // Handle add transaction
    const handleAddTransaction = () => {
        if (!newTransaction.description || !newTransaction.amount) return
        if (!state.currentCycle) {
            dispatch({ type: 'SHOW_NEW_CYCLE_MODAL', payload: true })
            return
        }

        const transaction: Transaction = {
            id: `txn_${Date.now()}`,
            cycleId: state.currentCycle.id,
            description: newTransaction.description,
            amount: parseFloat(newTransaction.amount),
            categoryId: newTransaction.categoryId,
            type: newTransaction.type,
            date: new Date(newTransaction.date).toISOString(),
            paymentMethod: newTransaction.paymentMethod,
        }

        dispatch({ type: 'ADD_TRANSACTION', payload: transaction })
        setShowAddModal(false)
        setNewTransaction({
            description: '',
            amount: '',
            categoryId: 'food',
            type: 'expense',
            date: new Date().toISOString().split('T')[0],
            paymentMethod: 'mpesa',
        })
    }

    // Handle delete transaction
    const handleDeleteTransaction = (id: string) => {
        dispatch({ type: 'DELETE_TRANSACTION', payload: id })
        setMenuOpenId(null)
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

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 border-b border-slate-700/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">
                                Transactions
                            </h1>
                            {cycleDateRange ? (
                                <p className="text-slate-400 text-sm flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    {cycleDateRange}
                                </p>
                            ) : (
                                <p className="text-slate-400 text-sm">
                                    Track every shilling coming in and going out
                                </p>
                            )}
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-medium rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
                        >
                            <Plus size={18} />
                            <span>Add Transaction</span>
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
                            Start a budget cycle first to track transactions.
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
                        {/* Summary Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl border border-emerald-500/30 p-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <ArrowUpRight className="text-emerald-400" size={18} />
                                    <span className="text-slate-400 text-sm">Total Income</span>
                                </div>
                                <p className="text-xl sm:text-2xl font-bold text-emerald-400">
                                    KES {formatCurrency(totalIncome)}
                                </p>
                            </div>
                            <div className="bg-gradient-to-br from-rose-500/20 to-red-500/20 rounded-2xl border border-rose-500/30 p-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <ArrowDownRight className="text-rose-400" size={18} />
                                    <span className="text-slate-400 text-sm">Total Expenses</span>
                                </div>
                                <p className="text-xl sm:text-2xl font-bold text-rose-400">
                                    KES {formatCurrency(totalExpenses)}
                                </p>
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-4">
                            <div className="flex flex-col sm:flex-row gap-3">
                                {/* Search */}
                                <div className="relative flex-1">
                                    <Search
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                                        size={18}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Search transactions..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                                    />
                                </div>

                                {/* Category Filter */}
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="px-4 py-2.5 bg-slate-900/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-colors"
                                >
                                    <option value="all">All Categories</option>
                                    {DEFAULT_CATEGORIES.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.icon} {cat.name}
                                        </option>
                                    ))}
                                </select>

                                {/* Type Filter */}
                                <div className="flex gap-2">
                                    {(['all', 'income', 'expense'] as const).map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => setSelectedType(type)}
                                            className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${selectedType === type
                                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                                                    : 'bg-slate-900/50 text-slate-400 border border-slate-600 hover:border-slate-500'
                                                }`}
                                        >
                                            {type.charAt(0).toUpperCase() + type.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Transactions List */}
                        <div className="space-y-4">
                            {Object.entries(groupedTransactions)
                                .sort(
                                    ([a], [b]) => new Date(b).getTime() - new Date(a).getTime()
                                )
                                .map(([date, transactions]) => (
                                    <div key={date}>
                                        <h3 className="text-slate-400 text-sm font-medium mb-2 px-1">
                                            {formatDate(date)}
                                        </h3>
                                        <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 overflow-hidden">
                                            {transactions.map((transaction, index) => {
                                                const category = getCategoryById(
                                                    transaction.categoryId
                                                )
                                                return (
                                                    <div
                                                        key={transaction.id}
                                                        className={`flex items-center justify-between p-4 hover:bg-slate-900/30 transition-colors ${index !== transactions.length - 1
                                                                ? 'border-b border-slate-700/50'
                                                                : ''
                                                            }`}
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <div
                                                                className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${transaction.type === 'income'
                                                                        ? 'bg-emerald-500/20'
                                                                        : 'bg-slate-700'
                                                                    }`}
                                                            >
                                                                {category?.icon || '💸'}
                                                            </div>
                                                            <div>
                                                                <p className="font-medium text-white text-sm">
                                                                    {transaction.description}
                                                                </p>
                                                                <p className="text-xs text-slate-500">
                                                                    {category?.name || 'Other'}
                                                                    {transaction.paymentMethod && (
                                                                        <span className="ml-2 text-slate-600">
                                                                            •{' '}
                                                                            {transaction.paymentMethod.toUpperCase()}
                                                                        </span>
                                                                    )}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <p
                                                                className={`font-semibold text-sm ${transaction.type === 'income'
                                                                        ? 'text-emerald-400'
                                                                        : 'text-slate-300'
                                                                    }`}
                                                            >
                                                                {transaction.type === 'income'
                                                                    ? '+'
                                                                    : '-'}
                                                                KES {formatCurrency(transaction.amount)}
                                                            </p>
                                                            <div className="relative">
                                                                <button
                                                                    onClick={() =>
                                                                        setMenuOpenId(
                                                                            menuOpenId === transaction.id
                                                                                ? null
                                                                                : transaction.id
                                                                        )
                                                                    }
                                                                    className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-700 rounded-lg transition-all"
                                                                >
                                                                    <MoreVertical size={16} />
                                                                </button>
                                                                {menuOpenId === transaction.id && (
                                                                    <div className="absolute right-0 mt-1 w-32 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-10">
                                                                        <button
                                                                            onClick={() =>
                                                                                handleDeleteTransaction(
                                                                                    transaction.id
                                                                                )
                                                                            }
                                                                            className="w-full px-3 py-2 text-left text-sm text-red-400 hover:bg-slate-700 rounded-lg flex items-center gap-2"
                                                                        >
                                                                            <Trash2 size={14} />
                                                                            Delete
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                ))}
                        </div>

                        {filteredTransactions.length === 0 && (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Search className="text-slate-600" size={32} />
                                </div>
                                <h3 className="text-white font-medium mb-1">
                                    No transactions found
                                </h3>
                                <p className="text-slate-500 text-sm">
                                    {state.transactions.length === 0
                                        ? 'Add your first transaction to start tracking'
                                        : 'Try adjusting your filters'}
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Add Transaction Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-xl">
                        <div className="p-6 border-b border-slate-700">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-white">
                                    Add Transaction
                                </h2>
                                <button
                                    onClick={() => setShowAddModal(false)}
                                    className="p-2 rounded-lg hover:bg-slate-700 transition-colors"
                                >
                                    <X className="w-5 h-5 text-slate-400" />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-4">
                            {/* Type Toggle */}
                            <div className="flex gap-2">
                                <button
                                    onClick={() =>
                                        setNewTransaction((p) => ({ ...p, type: 'expense' }))
                                    }
                                    className={`flex-1 py-2.5 rounded-xl font-medium text-sm transition-all ${newTransaction.type === 'expense'
                                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/50'
                                            : 'bg-slate-700 text-slate-400 border border-slate-600'
                                        }`}
                                >
                                    Expense
                                </button>
                                <button
                                    onClick={() =>
                                        setNewTransaction((p) => ({ ...p, type: 'income' }))
                                    }
                                    className={`flex-1 py-2.5 rounded-xl font-medium text-sm transition-all ${newTransaction.type === 'income'
                                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                                            : 'bg-slate-700 text-slate-400 border border-slate-600'
                                        }`}
                                >
                                    Income
                                </button>
                            </div>

                            {/* Amount */}
                            <div>
                                <label className="block text-white font-medium mb-2">
                                    Amount (KES)
                                </label>
                                <input
                                    type="number"
                                    value={newTransaction.amount}
                                    onChange={(e) =>
                                        setNewTransaction((p) => ({
                                            ...p,
                                            amount: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white text-lg font-semibold focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    placeholder="0"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-white font-medium mb-2">
                                    Description
                                </label>
                                <input
                                    type="text"
                                    value={newTransaction.description}
                                    onChange={(e) =>
                                        setNewTransaction((p) => ({
                                            ...p,
                                            description: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    placeholder="e.g., Naivas groceries"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-white font-medium mb-2">
                                    Category
                                </label>
                                <select
                                    value={newTransaction.categoryId}
                                    onChange={(e) =>
                                        setNewTransaction((p) => ({
                                            ...p,
                                            categoryId: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                >
                                    {DEFAULT_CATEGORIES.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.icon} {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Date */}
                            <div>
                                <label className="block text-white font-medium mb-2">Date</label>
                                <input
                                    type="date"
                                    value={newTransaction.date}
                                    onChange={(e) =>
                                        setNewTransaction((p) => ({ ...p, date: e.target.value }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                />
                            </div>

                            {/* Payment Method */}
                            <div>
                                <label className="block text-white font-medium mb-2">
                                    Payment Method
                                </label>
                                <div className="grid grid-cols-4 gap-2">
                                    {(['mpesa', 'cash', 'bank', 'card'] as const).map((method) => (
                                        <button
                                            key={method}
                                            onClick={() =>
                                                setNewTransaction((p) => ({
                                                    ...p,
                                                    paymentMethod: method,
                                                }))
                                            }
                                            className={`py-2 rounded-lg text-xs font-medium transition-all ${newTransaction.paymentMethod === method
                                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                                                    : 'bg-slate-700 text-slate-400 border border-slate-600'
                                                }`}
                                        >
                                            {method.toUpperCase()}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-slate-700">
                            <button
                                onClick={handleAddTransaction}
                                disabled={!newTransaction.amount || !newTransaction.description}
                                className="w-full px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                            >
                                Add Transaction
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Transactions
