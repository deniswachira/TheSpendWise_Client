import React, { useState } from 'react'
import { Link } from 'react-router'
import { Wallet, Eye, EyeOff, Mail, Lock, User, Phone, CheckCircle, TrendingUp, Shield, Zap, Star } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// Validation schema
const signupSchema = z.object({
    firstName: z
        .string()
        .min(1, 'First name is required')
        .min(2, 'First name must be at least 2 characters')
        .regex(/^[a-zA-Z]+$/, 'First name should only contain letters'),
    lastName: z
        .string()
        .min(1, 'Last name is required')
        .min(2, 'Last name must be at least 2 characters')
        .regex(/^[a-zA-Z]+$/, 'Last name should only contain letters'),
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    phone: z
        .string()
        .min(1, 'Phone number is required')
        .min(10, 'Please enter a valid phone number')
        .regex(/^[+]?[0-9\s\-()]{10,}$/, 'Please enter a valid phone number'),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/(?=.*[a-z])/, 'Password must contain at least one lowercase letter')
        .regex(/(?=.*[A-Z])/, 'Password must contain at least one uppercase letter')
        .regex(/(?=.*\d)/, 'Password must contain at least one number'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    agreedToTerms: z.boolean().refine(val => val === true, {
        message: 'You must agree to the terms and conditions'
    })
}).refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
})

type SignupForm = z.infer<typeof signupSchema>

const SignupPage: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '', color: '' })

    // Calculate password strength
    const calculatePasswordStrength = (password: string) => {
        let score = 0
        if (password.length >= 8) score++
        if (password.length >= 12) score++
        if (/[a-z]/.test(password)) score++
        if (/[A-Z]/.test(password)) score++
        if (/\d/.test(password)) score++
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++

        if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' }
        if (score <= 4) return { score, label: 'Fair', color: 'bg-amber-500' }
        if (score <= 5) return { score, label: 'Good', color: 'bg-blue-500' }
        return { score, label: 'Strong', color: 'bg-emerald-500' }
    }

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignupForm>({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: '',
            agreedToTerms: false
        }
    })

    const onSubmit = async (data: SignupForm) => {
        setIsLoading(true)

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000))

            // TODO: Implement actual signup logic with Redux
            console.log('Signup successful:', data)

            // Redirect to dashboard or verification page
            window.location.href = '/dashboard/home'

        } catch (error) {
            console.error('Signup failed:', error)
            // Handle signup error
        } finally {
            setIsLoading(false)
        }
    }

    const benefits = [
        { icon: <Zap className="text-emerald-400" size={20} />, text: "Track expenses in under 5 seconds" },
        { icon: <TrendingUp className="text-emerald-400" size={20} />, text: "Save 30% more on average" },
        { icon: <Shield className="text-emerald-400" size={20} />, text: "Bank-level 256-bit encryption" },
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex">
            {/* Left Panel - Branding & Benefits */}
            <div className="hidden lg:flex lg:w-1/2 xl:w-[45%] relative overflow-hidden">
                {/* Background elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-40 right-10 w-56 h-56 bg-gradient-to-br from-blue-500/15 to-purple-500/15 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-br from-teal-500/15 to-emerald-500/15 rounded-full blur-2xl"></div>
                </div>

                <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 w-full">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 text-2xl font-bold text-emerald-400 hover:text-emerald-300 transition-colors w-fit">
                        <Wallet size={32} />
                        <span>SpendWise</span>
                    </Link>

                    {/* Main Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
                                Take Control of Your
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400"> Financial Future</span>
                            </h1>
                            <p className="text-xl text-slate-400 leading-relaxed">
                                Join over 12,000+ professionals who've transformed their financial lives with SpendWise.
                            </p>
                        </div>

                        {/* Benefits */}
                        <div className="space-y-4">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex items-center gap-4 group">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
                                        {benefit.icon}
                                    </div>
                                    <span className="text-slate-300 group-hover:text-white transition-colors">{benefit.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* Testimonial Card */}
                        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 space-y-4">
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="text-amber-400 fill-current" size={16} />
                                ))}
                            </div>
                            <p className="text-slate-300 italic leading-relaxed">
                                "SpendWise helped me save $1,200 in just 6 months! The visual budgets are a game-changer for understanding where my money goes."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold">S</span>
                                </div>
                                <div>
                                    <div className="text-white font-semibold">Sarah M.</div>
                                    <div className="text-slate-500 text-sm">Teacher</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-8">
                        <div>
                            <div className="text-2xl font-bold text-emerald-400">12,000+</div>
                            <div className="text-slate-500 text-sm">Active Users</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-teal-400">$2.8B+</div>
                            <div className="text-slate-500 text-sm">Money Tracked</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-blue-400">4.9★</div>
                            <div className="text-slate-500 text-sm">User Rating</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Panel - Signup Form */}
            <div className="w-full lg:w-1/2 xl:w-[55%] flex items-center justify-center px-4 py-8 lg:py-12">
                <div className="w-full max-w-md space-y-6">
                    {/* Mobile Logo */}
                    <div className="lg:hidden text-center mb-8">
                        <Link to="/" className="inline-flex items-center space-x-3 text-2xl font-bold text-emerald-400 hover:text-emerald-300 transition-all">
                            <Wallet size={32} />
                            <span>SpendWise</span>
                        </Link>
                    </div>

                    {/* Header */}
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-white mb-2">
                            Create your account
                        </h2>
                        <p className="text-slate-400">
                            Start your financial journey today - it's free!
                        </p>
                    </div>

                    {/* Signup Form */}
                    <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6 lg:p-8">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            {/* Name Fields */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-medium text-slate-300">
                                        First Name
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            {...register('firstName')}
                                            className={`w-full px-4 py-3 pl-10 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 ${errors.firstName ? 'border-red-500' : 'border-slate-600 hover:border-slate-500'}`}
                                            placeholder="John"
                                        />
                                        <User className={`absolute left-3 top-1/2 -translate-y-1/2 ${errors.firstName ? 'text-red-400' : 'text-slate-500'}`} size={18} />
                                    </div>
                                    {errors.firstName && (
                                        <p className="text-red-400 text-xs">{errors.firstName.message}</p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <label className="block text-sm font-medium text-slate-300">
                                        Last Name
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            {...register('lastName')}
                                            className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 ${errors.lastName ? 'border-red-500' : 'border-slate-600 hover:border-slate-500'}`}
                                            placeholder="Doe"
                                        />
                                    </div>
                                    {errors.lastName && (
                                        <p className="text-red-400 text-xs">{errors.lastName.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Email Field */}
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-300">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        {...register('email')}
                                        className={`w-full px-4 py-3 pl-10 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 ${errors.email ? 'border-red-500' : 'border-slate-600 hover:border-slate-500'}`}
                                        placeholder="john@example.com"
                                    />
                                    <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 ${errors.email ? 'text-red-400' : 'text-slate-500'}`} size={18} />
                                </div>
                                {errors.email && (
                                    <p className="text-red-400 text-xs">{errors.email.message}</p>
                                )}
                            </div>

                            {/* Phone Field */}
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-300">
                                    Phone Number
                                </label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        {...register('phone')}
                                        className={`w-full px-4 py-3 pl-10 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 ${errors.phone ? 'border-red-500' : 'border-slate-600 hover:border-slate-500'}`}
                                        placeholder="+1 (555) 123-4567"
                                    />
                                    <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 ${errors.phone ? 'text-red-400' : 'text-slate-500'}`} size={18} />
                                </div>
                                {errors.phone && (
                                    <p className="text-red-400 text-xs">{errors.phone.message}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-300">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        {...register('password', {
                                            onChange: (e) => setPasswordStrength(calculatePasswordStrength(e.target.value))
                                        })}
                                        className={`w-full px-4 py-3 pl-10 pr-10 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 ${errors.password ? 'border-red-500' : 'border-slate-600 hover:border-slate-500'}`}
                                        placeholder="Create a strong password"
                                    />
                                    <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 ${errors.password ? 'text-red-400' : 'text-slate-500'}`} size={18} />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-emerald-400 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {/* Password Strength Indicator */}
                                {passwordStrength.score > 0 && (
                                    <div className="space-y-1.5">
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5, 6].map((level) => (
                                                <div
                                                    key={level}
                                                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${level <= passwordStrength.score ? passwordStrength.color : 'bg-slate-600'}`}
                                                />
                                            ))}
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className={`text-xs font-medium ${passwordStrength.label === 'Weak' ? 'text-red-400' :
                                                    passwordStrength.label === 'Fair' ? 'text-amber-400' :
                                                        passwordStrength.label === 'Good' ? 'text-blue-400' : 'text-emerald-400'
                                                }`}>
                                                {passwordStrength.label}
                                            </span>
                                            <span className="text-xs text-slate-500">8+ chars, mixed case, numbers</span>
                                        </div>
                                    </div>
                                )}
                                {errors.password && (
                                    <p className="text-red-400 text-xs">{errors.password.message}</p>
                                )}
                            </div>

                            {/* Confirm Password Field */}
                            <div className="space-y-1.5">
                                <label className="block text-sm font-medium text-slate-300">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        {...register('confirmPassword')}
                                        className={`w-full px-4 py-3 pl-10 pr-10 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 ${errors.confirmPassword ? 'border-red-500' : 'border-slate-600 hover:border-slate-500'}`}
                                        placeholder="Confirm your password"
                                    />
                                    <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 ${errors.confirmPassword ? 'text-red-400' : 'text-slate-500'}`} size={18} />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-emerald-400 transition-colors"
                                    >
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {errors.confirmPassword && (
                                    <p className="text-red-400 text-xs">{errors.confirmPassword.message}</p>
                                )}
                            </div>

                            {/* Terms Agreement */}
                            <div className="space-y-1.5">
                                <label className="flex items-start space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        {...register('agreedToTerms')}
                                        className="mt-0.5 w-4 h-4 text-emerald-500 bg-slate-700 border-slate-600 rounded focus:ring-emerald-500 focus:ring-2"
                                    />
                                    <span className="text-slate-400 text-sm leading-relaxed">
                                        I agree to the
                                        <Link to="/terms" className="text-emerald-400 hover:text-emerald-300 font-medium"> Terms </Link>
                                        and
                                        <Link to="/privacy" className="text-emerald-400 hover:text-emerald-300 font-medium"> Privacy Policy</Link>
                                    </span>
                                </label>
                                {errors.agreedToTerms && (
                                    <p className="text-red-400 text-xs">{errors.agreedToTerms.message}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-slate-600 disabled:to-slate-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-500/25 transform hover:scale-[1.02] transition-all duration-300 disabled:transform-none disabled:cursor-not-allowed"
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            <span>Creating Account...</span>
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle size={20} />
                                            <span>Create Account</span>
                                        </>
                                    )}
                                </div>
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-700"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-3 text-slate-500 bg-slate-800/50">or</span>
                            </div>
                        </div>

                        {/* Social Signup */}
                        <button className="w-full px-6 py-3 border border-slate-600 hover:border-slate-500 bg-slate-700/30 hover:bg-slate-700/50 text-slate-300 hover:text-white font-medium rounded-xl transition-all duration-300">
                            <div className="flex items-center justify-center space-x-3">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                <span>Continue with Google</span>
                            </div>
                        </button>
                    </div>

                    {/* Login Link */}
                    <div className="text-center">
                        <p className="text-slate-400">
                            Already have an account?
                            <Link to="/auth/login" className="ml-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignupPage