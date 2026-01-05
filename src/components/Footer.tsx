import React from 'react'
import { Link } from 'react-router'
import { Wallet, Github, Twitter, Mail, Heart } from 'lucide-react'

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-base-200 border-t border-base-300 mt-auto">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-primary">
                            <Wallet size={24} />
                            <span>SpendWise</span>
                        </Link>
                        <p className="text-base-content/70 text-sm leading-relaxed">
                            Take control of your finances with smart expense tracking,
                            budgeting, and savings goals designed for East African lifestyles.
                        </p>
                        <div className="flex space-x-3">
                            <a href="#" className="text-base-content/60 hover:text-primary transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-base-content/60 hover:text-primary transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="mailto:hello@spendwise.co.ke" className="text-base-content/60 hover:text-primary transition-colors">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Features */}
                    <div>
                        <h3 className="font-semibold text-base-content mb-4">Features</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/transactions" className="text-base-content/70 hover:text-primary transition-colors">
                                    Expense Tracking
                                </Link>
                            </li>
                            <li>
                                <Link to="/budget" className="text-base-content/70 hover:text-primary transition-colors">
                                    Budget Management
                                </Link>
                            </li>
                            <li>
                                <Link to="/savings" className="text-base-content/70 hover:text-primary transition-colors">
                                    Savings Goals
                                </Link>
                            </li>
                            <li>
                                <Link to="/reports" className="text-base-content/70 hover:text-primary transition-colors">
                                    Financial Reports
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-base-content mb-4">Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="text-base-content/70 hover:text-primary transition-colors">
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-base-content/70 hover:text-primary transition-colors">
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-base-content/70 hover:text-primary transition-colors">
                                    Feature Requests
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-base-content/70 hover:text-primary transition-colors">
                                    Bug Reports
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-base-content mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="text-base-content/70 hover:text-primary transition-colors">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-base-content/70 hover:text-primary transition-colors">
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-base-content/70 hover:text-primary transition-colors">
                                    Cookie Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-base-content/70 hover:text-primary transition-colors">
                                    Security
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-base-300 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-base-content/60 text-sm">
                        © {currentYear} SpendWise. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-base-content/60">
                        <span>Made with</span>
                        <Heart size={16} className="text-red-500 fill-current" />
                        <span>for financial wellness</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer