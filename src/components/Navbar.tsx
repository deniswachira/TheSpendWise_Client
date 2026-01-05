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
    Wallet
} from 'lucide-react'

interface NavItem {
    label: string
    path: string
    icon: React.ReactNode
}

const navItems: NavItem[] = [
    { label: 'Dashboard', path: 'home', icon: <Home size={20} /> },
    { label: 'Transactions', path: 'transactions', icon: <CreditCard size={20} /> },
    { label: 'Budget', path: 'budget', icon: <Target size={20} /> },
    { label: 'Reports', path: 'reports', icon: <PieChart size={20} /> },
    { label: 'Settings', path: 'settings', icon: <Settings size={20} /> },
]

const Navbar: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const location = useLocation()

    const isActiveRoute = (path: string) => {
        return location.pathname === path
    }

    return (
        <div className="navbar bg-base-100 shadow-sm border-b border-base-200 px-4">
            {/* Brand/Logo */}
            <div className="navbar-start">
                <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
                    <Wallet className="mr-2" size={24} />
                    SpendWise
                </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 space-x-2">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <Link
                                to={item.path}
                                className={`flex items-center space-x-2 ${isActiveRoute(item.path)
                                        ? 'bg-primary text-primary-content'
                                        : 'hover:bg-base-200'
                                    }`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* User Actions */}
            <div className="navbar-end space-x-2">
                {/* Notification Bell */}
                <button className="btn btn-ghost btn-circle">
                    <div className="indicator">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M15 17h5l-3.5-3.5c-.1-.1-.2-.3-.2-.5V9a6 6 0 00-12 0v3.5c0 .2-.1.4-.2.5L1 17h5" />
                        </svg>
                        <span className="badge badge-xs badge-primary indicator-item"></span>
                    </div>
                </button>

                {/* Profile Dropdown */}
                <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar placeholder">
                        <div className="bg-neutral text-neutral-content rounded-full w-10">
                            <span className="text-sm">JD</span>
                        </div>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow border border-base-200">
                        <li>
                            <a className="justify-between">
                                Profile
                                <span className="badge">New</span>
                            </a>
                        </li>
                        <li><a>Settings</a></li>
                        <li><a>Logout</a></li>
                    </ul>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="btn btn-ghost lg:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-base-100 shadow-lg border-t border-base-200 lg:hidden z-50">
                    <ul className="menu menu-lg px-4 py-6">
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className={`flex items-center space-x-3 p-4 rounded-lg ${isActiveRoute(item.path)
                                            ? 'bg-primary text-primary-content'
                                            : 'hover:bg-base-200'
                                        }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default Navbar