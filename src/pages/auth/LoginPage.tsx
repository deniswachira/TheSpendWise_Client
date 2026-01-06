import React, { useState } from 'react'
import { Link } from 'react-router'
import { Wallet, Eye, EyeOff, Mail, Lock, Shield, TrendingUp, Zap, Star, ArrowRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// Validation schema
const loginSchema = z.object({
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    password: z
        .string()
        .min(6, 'Password must be at least 6 characters'),
    rememberMe: z.boolean().default(false)
})

type LoginForm = z.input<typeof loginSchema>

const LoginPage: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
            rememberMe: false
        }
    })

    const onSubmit = async (data: LoginForm) => {
        setIsLoading(true)

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500))

            // TODO: Implement actual login logic with Redux
            console.log('Login successful:', data)

            // Redirect to dashboard
            window.location.href = '/dashboard/home'

        } catch (error) {
            console.error('Login failed:', error)
            // Handle login error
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
                                Welcome Back to
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400"> SpendWise</span>
                            </h1>
                            <p className="text-xl text-slate-400 leading-relaxed">
                                Continue your journey to financial freedom. Your goals are waiting for you.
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
                                "Finally broke my paycheck-to-paycheck cycle! The smart categorization makes tracking effortless."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold">J</span>
                                </div>
                                <div>
                                    <div className="text-white font-semibold">James K.</div>
                                    <div className="text-slate-500 text-sm">Software Developer</div>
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

            {/* Right Panel - Login Form */}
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
                            Sign in to your account
                        </h2>
                        <p className="text-slate-400">
                            Enter your credentials to access your dashboard
                        </p>
                    </div>

                    {/* Login Form */}
                    <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6 lg:p-8">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                                        placeholder="Enter your email address"
                                    />
                                    <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 ${errors.email ? 'text-red-400' : 'text-slate-500'}`} size={18} />
                                </div>
                                {errors.email && (
                                    <p className="text-red-400 text-xs">{errors.email.message}</p>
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
                                        {...register('password')}
                                        className={`w-full px-4 py-3 pl-10 pr-10 bg-slate-700/50 border rounded-xl text-white placeholder-slate-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 ${errors.password ? 'border-red-500' : 'border-slate-600 hover:border-slate-500'}`}
                                        placeholder="Enter your password"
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
                                {errors.password && (
                                    <p className="text-red-400 text-xs">{errors.password.message}</p>
                                )}
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        {...register('rememberMe')}
                                        className="w-4 h-4 text-emerald-500 bg-slate-700 border-slate-600 rounded focus:ring-emerald-500 focus:ring-2"
                                    />
                                    <span className="text-slate-400 text-sm hover:text-white transition-colors">Remember me</span>
                                </label>
                                <Link to="/auth/forgot-password" className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors">
                                    Forgot password?
                                </Link>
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
                                            <span>Signing In...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Sign In</span>
                                            <ArrowRight size={20} />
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

                        {/* Social Login */}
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

                    {/* Sign Up Link */}
                    <div className="text-center">
                        <p className="text-slate-400">
                            Don't have an account?
                            <Link to="/auth/signup" className="ml-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                                Sign up free
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPage