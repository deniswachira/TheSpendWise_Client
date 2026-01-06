import React, { useState, useEffect } from 'react'
import { Link } from 'react-router'
import {
    Target,
    TrendingUp,
    Shield,
    Smartphone,
    CheckCircle,
    ArrowRight,
    Wallet,
    Users,
    Star,
    Play,
    DollarSign,
    CreditCard,
    Receipt,
    Award,
    Zap,
    ChevronRight,
    Activity,
    PieChart,
    Menu,
    X
} from 'lucide-react'

const LandingPage: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false)
    const [playingDemo, setPlayingDemo] = useState(false)
    const [counters, setCounters] = useState({ users: 0, money: 0, savings: 0 })
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    // Smooth scroll to section
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
        setMobileMenuOpen(false)
    }

    // Animated counters effect
    useEffect(() => {
        setIsVisible(true)
        const targets = { users: 12547, money: 2.8, savings: 89 }
        const duration = 2000
        const steps = 50
        const interval = duration / steps

        let step = 0
        const timer = setInterval(() => {
            step++
            const progress = step / steps
            setCounters({
                users: Math.floor(targets.users * progress),
                money: +(targets.money * progress).toFixed(1),
                savings: Math.floor(targets.savings * progress)
            })
            if (step >= steps) clearInterval(timer)
        }, interval)

        return () => clearInterval(timer)
    }, [])

    const features = [
        {
            icon: <Zap className="text-emerald-500" size={32} />,
            title: "Lightning-Fast Tracking",
            description: "Log expenses in under 5 seconds. Smart categorization learns from your spending patterns to make future entries instant.",
            stat: "95% faster than traditional methods",
            color: "emerald"
        },
        {
            icon: <Target className="text-blue-600" size={32} />,
            title: "AI-Powered Budgets",
            description: "Smart budgets that adapt to your lifestyle. Get predictive alerts before overspending and personalized recommendations.",
            stat: "Save 30% more on average",
            color: "blue"
        },
        {
            icon: <PieChart className="text-amber-500" size={32} />,
            title: "Visual Money Insights",
            description: "Beautiful charts and dashboards that make your financial data come alive. Spot trends and opportunities instantly.",
            stat: "10+ interactive visualizations",
            color: "amber"
        },
        {
            icon: <Activity className="text-purple-600" size={32} />,
            title: "Real-time Analytics",
            description: "Advanced financial analytics powered by machine learning. Get insights that help you make better money decisions.",
            stat: "85% accuracy in spending predictions",
            color: "purple"
        },
        {
            icon: <Award className="text-rose-500" size={32} />,
            title: "Universal Design",
            description: "Built for modern lifestyles worldwide. Multiple payment methods, flexible budgeting, and adaptable spending patterns.",
            stat: "#1 rated globally",
            color: "rose"
        },
        {
            icon: <Shield className="text-teal-600" size={32} />,
            title: "Bank-Level Security",
            description: "Your data stays private with 256-bit encryption. We never access your bank accounts - you're in complete control.",
            stat: "100% secure & private",
            color: "teal"
        }
    ]

    const testimonials = [
        {
            name: "Sarah M.",
            role: "Teacher",
            comment: "I saved $1,200 for my vacation in just 6 months! SpendWise showed me exactly where my money was disappearing. The visual budgets are a game-changer!",
            rating: 5,
            savings: "$1,200 saved",
            avatar: "S",
            verified: true
        },
        {
            name: "James K.",
            role: "Software Developer",
            comment: "Finally, a budgeting app that actually works! The smart categorization is seamless, and the flexible budgeting helped me break my paycheck-to-paycheck cycle.",
            rating: 5,
            savings: "Broke paycheck cycle",
            avatar: "J",
            verified: true
        },
        {
            name: "Grace W.",
            role: "Marketing Executive",
            comment: "The AI insights are incredible! It predicted I'd overspend on dining out and helped me redirect $500 towards my house fund. I'm 80% closer to my goal!",
            rating: 5,
            savings: "80% closer to goal",
            avatar: "G",
            verified: true
        }
    ]

    return (
        <div className="min-h-screen bg-slate-900 scroll-smooth">
            {/* Navigation Bar */}
            <nav className="bg-slate-900/95 backdrop-blur-xl fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 shadow-xl">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center text-xl font-bold text-emerald-400 hover:text-emerald-300 transition-colors">
                            <Wallet className="mr-2" size={24} />
                            SpendWise
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-1">
                            <button onClick={() => scrollToSection('features')} className="px-4 py-2 text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
                                Features
                            </button>
                            <button onClick={() => scrollToSection('how-it-works')} className="px-4 py-2 text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
                                How It Works
                            </button>
                            <button onClick={() => scrollToSection('testimonials')} className="px-4 py-2 text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
                                Testimonials
                            </button>
                        </div>

                        {/* Desktop Auth Buttons */}
                        <div className="hidden md:flex items-center space-x-3">
                            <Link to="/auth/login" className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all font-medium">Login</Link>
                            <Link to="/auth/signup" className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-emerald-500/25 transition-all">Get Started</Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-96 pb-4' : 'max-h-0'}`}>
                        <div className="flex flex-col space-y-2 pt-2">
                            <button onClick={() => scrollToSection('features')} className="w-full text-left px-4 py-3 text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
                                Features
                            </button>
                            <button onClick={() => scrollToSection('how-it-works')} className="w-full text-left px-4 py-3 text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
                                How It Works
                            </button>
                            <button onClick={() => scrollToSection('testimonials')} className="w-full text-left px-4 py-3 text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all font-medium">
                                Testimonials
                            </button>
                            <div className="border-t border-slate-700/50 my-2"></div>
                            <Link to="/auth/login" className="w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all font-medium">Login</Link>
                            <Link to="/auth/signup" className="w-full text-center px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-lg shadow-lg transition-all">Get Started</Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="hero" className="hero min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-16 relative overflow-hidden">
                {/* Modern animated background */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-br from-blue-500/8 to-purple-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-gradient-to-br from-amber-500/10 to-rose-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3s' }}></div>
                </div>

                <div className="hero-content text-center max-w-6xl mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className={`space-y-8 text-left lg:text-left transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
                            <div className="space-y-6">
                                <div className="inline-flex items-center px-6 py-3 mb-6 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm rounded-full border border-emerald-500/30">
                                    <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
                                    <span className="text-emerald-400 font-semibold text-sm tracking-wide">#1 FINANCIAL PLATFORM</span>
                                </div>
                                <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
                                    Master Your
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400"> Finances</span>
                                    <br />in 30 Days
                                </h1>
                                <p className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-8">
                                    Join <span className="font-bold text-emerald-400">{counters.users.toLocaleString()}+</span> professionals who've transformed their financial lives.
                                    <br />Track expenses, achieve goals, and build wealth with precision.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-5">
                                <Link to="/auth/signup" className="group relative px-10 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-xl shadow-2xl hover:shadow-emerald-500/25 transform hover:scale-105 transition-all duration-300">
                                    <div className="flex items-center justify-center gap-3">
                                        <Zap className="group-hover:animate-pulse" size={22} />
                                        Start Free Today
                                        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={22} />
                                    </div>
                                </Link>
                                <button
                                    onClick={() => setPlayingDemo(!playingDemo)}
                                    className="group px-10 py-4 border-2 border-slate-600 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 font-semibold rounded-xl backdrop-blur-sm hover:bg-emerald-500/10 transform hover:scale-105 transition-all duration-300"
                                >
                                    <div className="flex items-center justify-center gap-3">
                                        <Play className={playingDemo ? 'animate-pulse text-emerald-400' : 'group-hover:text-emerald-400 transition-colors'} size={20} />
                                        {playingDemo ? 'Playing Demo...' : 'Watch Demo'}
                                    </div>
                                </button>
                            </div>

                            {/* Trust badges */}
                            <div className="flex flex-wrap gap-8 items-center mt-8">
                                <div className="flex items-center gap-3 group">
                                    <div className="p-2 bg-teal-500/20 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                                        <Shield className="text-teal-400" size={18} />
                                    </div>
                                    <span className="text-slate-400 font-medium">Bank-level Security</span>
                                </div>
                                <div className="flex items-center gap-3 group">
                                    <div className="p-2 bg-amber-500/20 rounded-lg group-hover:bg-amber-500/30 transition-colors">
                                        <Star className="text-amber-400 fill-current" size={18} />
                                    </div>
                                    <span className="text-slate-400 font-medium">4.9/5 Rating</span>
                                </div>
                                <div className="flex items-center gap-3 group">
                                    <div className="p-2 bg-emerald-500/20 rounded-lg group-hover:bg-emerald-500/30 transition-colors">
                                        <CheckCircle className="text-emerald-400" size={18} />
                                    </div>
                                    <span className="text-slate-400 font-medium">Always Free</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Visual Data */}
                        <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
                            {/* Animated stats cards */}
                            <div className="grid grid-cols-2 gap-6">
                                <div className="group relative p-6 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-emerald-500/50 transition-all duration-500 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl">
                                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative text-center">
                                        <div className="p-3 bg-emerald-500/20 rounded-xl inline-flex mb-4">
                                            <DollarSign className="text-emerald-400" size={32} />
                                        </div>
                                        <div className="text-3xl font-bold text-white mb-2">${counters.money}B+</div>
                                        <div className="text-slate-400 font-medium">Money Tracked</div>
                                    </div>
                                </div>
                                <div className="group relative p-6 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-teal-500/50 transition-all duration-500 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl">
                                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-emerald-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative text-center">
                                        <div className="p-3 bg-teal-500/20 rounded-xl inline-flex mb-4">
                                            <TrendingUp className="text-teal-400" size={32} />
                                        </div>
                                        <div className="text-3xl font-bold text-white mb-2">{counters.savings}%</div>
                                        <div className="text-slate-400 font-medium">Avg. Growth</div>
                                    </div>
                                </div>
                            </div>

                            {/* Interactive demo preview */}
                            <div className="relative group bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:transform hover:scale-102">
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative">
                                    <div className="bg-gradient-to-r from-slate-700 to-slate-600 px-6 py-4 flex items-center justify-between border-b border-slate-600/50">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                                            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                                        </div>
                                        <span className="text-slate-300 font-semibold tracking-wide">SpendWise Dashboard</span>
                                    </div>
                                    <div className="p-8 space-y-6">
                                        <div className="flex justify-between items-center">
                                            <span className="text-slate-400 font-medium">Monthly Spending</span>
                                            <span className="text-2xl font-bold text-white">$1,205</span>
                                        </div>
                                        <div className="relative">
                                            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                                                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" style={{ width: '68%' }}></div>
                                            </div>
                                        </div>
                                        <div className="flex justify-between text-sm text-slate-400">
                                            <span>68% of budget used</span>
                                            <span>12 days remaining</span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-4 pt-4">
                                            <div className="text-center group cursor-pointer">
                                                <div className="w-12 h-12 bg-gradient-to-br from-rose-500/20 to-red-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                                    <Receipt size={18} className="text-rose-400" />
                                                </div>
                                                <div className="text-sm font-semibold text-slate-300">Food</div>
                                                <div className="text-xs text-slate-500">$410</div>
                                            </div>
                                            <div className="text-center group cursor-pointer">
                                                <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                                    <CreditCard size={18} className="text-amber-400" />
                                                </div>
                                                <div className="text-sm font-semibold text-slate-300">Transport</div>
                                                <div className="text-xs text-slate-500">$236</div>
                                            </div>
                                            <div className="text-center group cursor-pointer">
                                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                                    <Smartphone size={18} className="text-blue-400" />
                                                </div>
                                                <div className="text-sm font-semibold text-slate-300">Bills</div>
                                                <div className="text-xs text-slate-500">$325</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Success metrics */}
                            <div className="card bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 hover:scale-105 transition-all rounded-2xl">
                                <div className="card-body p-4">
                                    <div className="flex items-center gap-3">
                                        <Award className="text-emerald-400" size={24} />
                                        <div>
                                            <div className="font-bold text-sm text-white">Average User Success</div>
                                            <div className="text-xs text-slate-400">Save 30% more • Budget 95% accurate • Goals achieved 2x faster</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Social Proof Section */}
            <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800 border-t border-slate-700/50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full border border-emerald-500/30 mb-6">
                            <span className="text-emerald-400 font-semibold text-sm tracking-wide">TRUSTED GLOBALLY</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Trusted by Financial
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400"> Professionals</span>
                        </h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">Join thousands who've already transformed their financial lives with our platform</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                        <div className="group text-center p-6 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-emerald-500/50 transition-all duration-500 hover:transform hover:scale-105">
                            <div className="text-4xl md:text-5xl font-bold text-emerald-400 mb-3">
                                {counters.users.toLocaleString()}+
                            </div>
                            <div className="text-slate-300 font-semibold mb-2">Active Users</div>
                            <div className="text-xs text-emerald-400 flex items-center justify-center gap-1">
                                <TrendingUp size={12} />
                                Growing by 500+ daily
                            </div>
                        </div>
                        <div className="group text-center p-6 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-105">
                            <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-3">
                                ${counters.money}B+
                            </div>
                            <div className="text-slate-300 font-semibold mb-2">Assets Managed</div>
                            <div className="text-xs text-blue-400 flex items-center justify-center gap-1">
                                <TrendingUp size={12} />
                                +$1.3M monthly
                            </div>
                        </div>
                        <div className="group text-center p-6 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-teal-500/50 transition-all duration-500 hover:transform hover:scale-105">
                            <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-3">
                                {counters.savings}%
                            </div>
                            <div className="text-slate-300 font-semibold mb-2">Avg. Growth</div>
                            <div className="text-xs text-teal-400 flex items-center justify-center gap-1">
                                <TrendingUp size={12} />
                                Results in 30 days
                            </div>
                        </div>
                        <div className="group text-center p-6 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-amber-500/50 transition-all duration-500 hover:transform hover:scale-105">
                            <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-3">
                                4.9★
                            </div>
                            <div className="text-slate-300 font-semibold mb-2">Platform Rating</div>
                            <div className="text-xs text-amber-400 flex items-center justify-center gap-1">
                                <Star size={12} className="fill-current" />
                                5,000+ reviews
                            </div>
                        </div>
                    </div>

                    {/* Live activity ticker */}
                    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 overflow-hidden hover:scale-[1.02] transition-transform shadow-xl">
                        <div className="p-6">
                            <div className="flex items-center justify-center gap-4 text-sm">
                                <div className="flex items-center gap-2 text-emerald-400">
                                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                                    <span className="font-medium">Live Activity:</span>
                                </div>
                                <div className="text-slate-300">
                                    👥 Sarah K. just saved $133 this month •
                                    📊 Michael O. reached his budget goal •
                                    ✨ Grace M. completed her emergency fund
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 bg-slate-800 scroll-mt-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 mb-6">
                            <span className="text-blue-400 font-semibold text-sm tracking-wide">POWERFUL FEATURES</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Everything You Need to
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Master Finance</span>
                        </h2>
                        <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                            Enterprise-grade tools designed to make personal finance management
                            simple, intelligent, and effective for your professional lifestyle.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => {
                            const colorClasses = {
                                emerald: { bg: 'from-emerald-500/10 to-teal-500/10', icon: 'from-emerald-500/20 to-teal-500/20', border: 'hover:border-emerald-500/50', text: 'group-hover:text-emerald-400', badge: 'border-emerald-500/50 text-emerald-400' },
                                blue: { bg: 'from-blue-500/10 to-indigo-500/10', icon: 'from-blue-500/20 to-indigo-500/20', border: 'hover:border-blue-500/50', text: 'group-hover:text-blue-400', badge: 'border-blue-500/50 text-blue-400' },
                                amber: { bg: 'from-amber-500/10 to-orange-500/10', icon: 'from-amber-500/20 to-orange-500/20', border: 'hover:border-amber-500/50', text: 'group-hover:text-amber-400', badge: 'border-amber-500/50 text-amber-400' },
                                purple: { bg: 'from-purple-500/10 to-indigo-500/10', icon: 'from-purple-500/20 to-indigo-500/20', border: 'hover:border-purple-500/50', text: 'group-hover:text-purple-400', badge: 'border-purple-500/50 text-purple-400' },
                                rose: { bg: 'from-rose-500/10 to-pink-500/10', icon: 'from-rose-500/20 to-pink-500/20', border: 'hover:border-rose-500/50', text: 'group-hover:text-rose-400', badge: 'border-rose-500/50 text-rose-400' },
                                teal: { bg: 'from-teal-500/10 to-cyan-500/10', icon: 'from-teal-500/20 to-cyan-500/20', border: 'hover:border-teal-500/50', text: 'group-hover:text-teal-400', badge: 'border-teal-500/50 text-teal-400' }
                            }
                            const colors = colorClasses[feature.color as keyof typeof colorClasses]

                            return (
                                <div key={index} className={`group relative p-8 bg-gradient-to-br from-slate-700 to-slate-600 rounded-2xl border border-slate-600/50 ${colors.border} transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl cursor-pointer`}>
                                    <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}></div>
                                    <div className="relative text-center">
                                        <div className={`mx-auto mb-6 p-4 bg-gradient-to-br ${colors.icon} rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300`}>
                                            {feature.icon}
                                        </div>
                                        <h3 className={`text-xl font-bold text-white mb-4 ${colors.text} transition-colors`}>{feature.title}</h3>
                                        <p className="text-slate-400 leading-relaxed mb-6">{feature.description}</p>
                                        <div className={`inline-flex items-center px-4 py-2 border rounded-full text-sm font-medium ${colors.badge} transition-all`}>
                                            {feature.stat}
                                        </div>
                                        <div className={`absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                                            <ChevronRight className={colors.text.replace('group-hover:', '')} size={20} />
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="py-20 bg-gradient-to-b from-slate-800 to-slate-900 scroll-mt-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 rounded-full border border-teal-500/30 mb-6">
                            <span className="text-teal-400 font-semibold text-sm tracking-wide">SIMPLE PROCESS</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            How SpendWise <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Works</span>
                        </h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                            Get started in minutes and take control of your finances today
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="group text-center space-y-4 p-8 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-emerald-500/50 hover:scale-105 transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto group-hover:scale-110 transition-transform">
                                1
                            </div>
                            <h3 className="text-xl font-bold text-white">Sign Up & Set Goals</h3>
                            <p className="text-slate-400">
                                Create your account, input your salary, and set your monthly budgets and savings goals.
                            </p>
                        </div>

                        <div className="group text-center space-y-4 p-8 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-blue-500/50 hover:scale-105 transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto group-hover:scale-110 transition-transform">
                                2
                            </div>
                            <h3 className="text-xl font-bold text-white">Track Daily Expenses</h3>
                            <p className="text-slate-400">
                                Log your expenses quickly as you spend. Categorize everything from digital payments to cash purchases.
                            </p>
                        </div>

                        <div className="group text-center space-y-4 p-8 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-purple-500/50 hover:scale-105 transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto group-hover:scale-110 transition-transform">
                                3
                            </div>
                            <h3 className="text-xl font-bold text-white">Get Smart Insights</h3>
                            <p className="text-slate-400">
                                Receive personalized reports, budget alerts, and savings advice to optimize your finances.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="py-20 bg-slate-900 scroll-mt-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full border border-amber-500/30 mb-6">
                            <span className="text-amber-400 font-semibold text-sm tracking-wide">TESTIMONIALS</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Trusted by Thousands <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Worldwide</span>
                        </h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                            See how SpendWise has transformed financial habits across the globe
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="group bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl border border-slate-600/50 hover:border-amber-500/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-500"></div>
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex mb-2">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star key={i} className="text-amber-400 fill-current" size={16} />
                                            ))}
                                        </div>
                                        {testimonial.verified && (
                                            <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30">
                                                <CheckCircle size={12} className="text-emerald-400" />
                                                <span className="text-xs text-emerald-400 font-medium">Verified</span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-slate-300 mb-6 leading-relaxed font-medium">
                                        "{testimonial.comment}"
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <span className="text-lg font-bold text-white">{testimonial.avatar}</span>
                                            </div>
                                            <div>
                                                <div className="font-bold text-white">{testimonial.name}</div>
                                                <div className="text-sm text-slate-400">{testimonial.role}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20 group-hover:scale-105 transition-transform">
                                        <div className="flex items-center gap-2">
                                            <TrendingUp className="text-emerald-400" size={16} />
                                            <span className="text-sm font-medium text-emerald-400">{testimonial.savings}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
                {/* Premium animated background */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-20 w-56 h-56 bg-gradient-to-br from-blue-500/8 to-purple-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-rose-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="max-w-5xl mx-auto text-center px-4 relative z-10">
                    {/* Urgency badge */}
                    <div className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm rounded-full px-8 py-3 mb-8 border border-emerald-500/30 hover:scale-105 transition-transform">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                        <span className="font-semibold text-emerald-400 tracking-wide">LIMITED TIME: Premium Features Free Until March 2026</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                        Ready to Join the
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400"> Financial Elite</span>?
                    </h2>
                    <p className="text-xl md:text-2xl mb-12 text-slate-300 leading-relaxed max-w-4xl mx-auto">
                        Over <span className="font-bold text-emerald-400">{counters.users.toLocaleString()} professionals worldwide</span> have already
                        transformed their financial lives with our platform.
                        <br />Don't let another opportunity pass by. Your financial future starts now.
                    </p>

                    {/* Value proposition */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:scale-105 transition-transform">
                            <div className="text-2xl font-bold mb-1">30 Days</div>
                            <div className="text-sm opacity-80">Average time to see results</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:scale-105 transition-transform">
                            <div className="text-2xl font-bold mb-1">$400+</div>
                            <div className="text-sm opacity-80">Average monthly savings increase</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:scale-105 transition-transform">
                            <div className="text-2xl font-bold mb-1">100% Free</div>
                            <div className="text-sm opacity-80">No hidden costs or subscriptions</div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
                        <Link to="/auth/signup" className="group relative px-12 py-5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-2xl shadow-2xl hover:shadow-emerald-500/25 transform hover:scale-105 transition-all duration-300">
                            <div className="flex items-center justify-center gap-4">
                                <Zap className="group-hover:animate-pulse" size={24} />
                                Transform My Finances Now
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
                            </div>
                        </Link>
                        <Link to="/auth/login" className="group px-12 py-5 border-2 border-slate-600 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 font-semibold rounded-2xl backdrop-blur-sm hover:bg-emerald-500/10 transform hover:scale-105 transition-all duration-300">
                            Already Have An Account
                        </Link>
                    </div>

                    {/* Risk reversal */}
                    <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm opacity-90">
                        <div className="flex items-center gap-2 hover:scale-110 transition-transform">
                            <Shield size={16} />
                            <span>100% Secure & Private</span>
                        </div>
                        <div className="flex items-center gap-2 hover:scale-110 transition-transform">
                            <CheckCircle size={16} />
                            <span>No Credit Card Required</span>
                        </div>
                        <div className="flex items-center gap-2 hover:scale-110 transition-transform">
                            <Users size={16} />
                            <span>Join {counters.users.toLocaleString()}+ Happy Users</span>
                        </div>
                    </div>

                    <p className="text-xs opacity-60 mt-6 max-w-2xl mx-auto">
                        📊 <span className="font-medium">Recent Success:</span> Our users saved an average of $411 extra
                        last month compared to traditional budgeting methods. Results may vary.
                    </p>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 border-t border-slate-700/50">
                <div className="max-w-7xl mx-auto px-4 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        <div className="space-y-6">
                            <Link to="/" className="flex items-center space-x-3 text-2xl font-bold text-emerald-400 hover:text-emerald-300 hover:scale-105 transition-all">
                                <Wallet size={28} />
                                <span>SpendWise</span>
                            </Link>
                            <p className="text-slate-400 leading-relaxed">
                                Your professional finance advisor for intelligent money management and wealth building.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white mb-6">Platform</h3>
                            <ul className="space-y-3">
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Features</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">How It Works</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Security</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">API</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white mb-6">Support</h3>
                            <ul className="space-y-3">
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Help Center</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Contact Us</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Community</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Status</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-white mb-6">Company</h3>
                            <ul className="space-y-3">
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">About</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Blog</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Careers</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Press</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-slate-700/50 mt-12 pt-8 text-center text-slate-400">
                        <p>© 2026 SpendWise. All rights reserved. Built with precision for financial professionals.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default LandingPage