import React, { useState } from 'react'
import { Link, useLocation } from 'react-router'
import {
    Home,
    CreditCard,
    Target,
    PieChart,
    Settings,
    Menu,
    X,
    Wallet,
    Bell,
    LogOut,
    User,
    ChevronDown
} from 'lucide-react'

interface NavItem {
    label: string
    path: string
    icon: React.ReactNode
}

const navItems: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard/home', icon: <Home size={18} /> },
    { label: 'Transactions', path: '/dashboard/transactions', icon: <CreditCard size={18} /> },
    { label: 'Budget', path: '/dashboard/budget', icon: <Target size={18} /> },
    { label: 'Reports', path: '/dashboard/reports', icon: <PieChart size={18} /> },
    { label: 'Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
]

const Navbar: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isProfileOpen, setIsProfileOpen] = useState(false)
    const location = useLocation()

    const isActiveRoute = (path: string) => {
        return location.pathname === path || location.pathname.startsWith(path + '/')
    }

    return (
        <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Brand/Logo */}
                    <Link to="/dashboard/home" className="flex items-center gap-2 group">
                        <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl group-hover:scale-105 transition-transform">
                            <Wallet className="text-white" size={20} />
                        </div>
                        <span className="text-xl font-bold text-white">SpendWise</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${isActiveRoute(item.path)
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                    }`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* User Actions */}
                    <div className="flex items-center gap-2">
                        {/* Notification Bell */}
                        <button className="relative p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full"></span>
                        </button>

                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center gap-2 p-1.5 pr-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all"
                            >
                                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white text-sm font-semibold">JD</span>
                                </div>
                                <span className="hidden sm:block text-slate-300 text-sm font-medium">John</span>
                                <ChevronDown size={16} className={`text-slate-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Dropdown Menu */}
                            {isProfileOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-xl py-2 z-50">
                                    <div className="px-4 py-3 border-b border-slate-700">
                                        <p className="text-white font-medium">John Doe</p>
                                        <p className="text-slate-400 text-sm">john@example.com</p>
                                    </div>
                                    <Link
                                        to="/profile"
                                        className="flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                                        onClick={() => setIsProfileOpen(false)}
                                    >
                                        <User size={18} />
                                        <span>Profile</span>
                                        <span className="ml-auto px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">New</span>
                                    </Link>
                                    <Link
                                        to="/settings"
                                        className="flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                                        onClick={() => setIsProfileOpen(false)}
                                    >
                                        <Settings size={18} />
                                        <span>Settings</span>
                                    </Link>
                                    <div className="border-t border-slate-700 mt-2 pt-2">
                                        <button className="flex items-center gap-3 w-full px-4 py-2.5 text-rose-400 hover:text-rose-300 hover:bg-slate-700 transition-colors">
                                            <LogOut size={18} />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="px-4 py-4 bg-slate-800/50 border-t border-slate-700/50 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActiveRoute(item.path)
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'text-slate-400 hover:text-white hover:bg-slate-700'
                                }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}

export default Navbar