import React from 'react'
import { Link } from 'react-router'
import { Wallet, Github, Twitter, Mail, Heart, Linkedin, ExternalLink } from 'lucide-react'

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-slate-900 border-t border-slate-800 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand Section */}
                    <div className="col-span-2 md:col-span-1 space-y-4">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl group-hover:scale-105 transition-transform">
                                <Wallet className="text-white" size={20} />
                            </div>
                            <span className="text-xl font-bold text-white">SpendWise</span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Take control of your finances with smart expense tracking,
                            budgeting, and savings goals designed for East African lifestyles.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                                <Github size={18} />
                            </a>
                            <a href="#" className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                                <Linkedin size={18} />
                            </a>
                            <a href="mailto:hello@spendwise.co.ke" className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Features */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Features</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/transactions" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
                                    Expense Tracking
                                </Link>
                            </li>
                            <li>
                                <Link to="/budget" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
                                    Budget Management
                                </Link>
                            </li>
                            <li>
                                <Link to="/savings" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
                                    Savings Goals
                                </Link>
                            </li>
                            <li>
                                <Link to="/reports" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
                                    Financial Reports
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Support</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
                                    Help Center
                                    <ExternalLink size={12} />
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                                    Feature Requests
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                                    Bug Reports
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Legal</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                                    Cookie Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                                    Security
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-slate-800 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {currentYear} SpendWise. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                        <span>Made with</span>
                        <Heart size={14} className="text-rose-500 fill-current" />
                        <span>for financial wellness</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer