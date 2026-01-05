import React, { useState } from 'react'
import { Link } from 'react-router'
import { Wallet, Eye, EyeOff, Mail, Lock } from 'lucide-react'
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
            {/* Modern background elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-56 h-56 bg-gradient-to-br from-blue-500/8 to-purple-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>
            <div className="max-w-md w-full space-y-8 relative z-10">
                {/* Header */}
                <div className="text-center">
                    <Link to="/" className="inline-flex items-center space-x-3 text-2xl font-bold text-emerald-400 hover:text-emerald-300 mb-8 group transition-all">
                        <Wallet className="group-hover:scale-110 transition-transform" size={32} />
                        <span>SpendWise</span>
                    </Link>
                    <h2 className="text-4xl font-bold text-white mb-3">
                        Welcome Back
                    </h2>
                    <p className="text-slate-400 text-lg">
                        Sign in to your account to continue managing your finances
                    </p>
                </div>

                {/* Login Form */}
                <div className="relative group bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl rounded-2xl border border-slate-600/50 shadow-2xl hover:shadow-3xl transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative p-10">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {/* Email Field */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-300">
                                    Email Address
                                </label>
                                <div className="relative group">
                                    <input
                                        type="email"
                                        {...register('email')}
                                        className={`w-full px-4 py-4 pl-12 bg-slate-700/50 backdrop-blur-sm border rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 group-hover:bg-slate-700/70 ${errors.email ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-slate-600 hover:border-slate-500'
                                            }`}
                                        placeholder="Enter your email address"
                                    />
                                    <Mail className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors ${errors.email ? 'text-red-400' : 'text-slate-400 group-hover:text-emerald-400'
                                        }`} size={20} />
                                </div>
                                {errors.email && (
                                    <p className="text-red-400 text-sm font-medium">{errors.email.message}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-300">
                                    Password
                                </label>
                                <div className="relative group">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        {...register('password')}
                                        className={`w-full px-4 py-4 pl-12 pr-12 bg-slate-700/50 backdrop-blur-sm border rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 group-hover:bg-slate-700/70 ${errors.password ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-slate-600 hover:border-slate-500'
                                            }`}
                                        placeholder="Enter your password"
                                    />
                                    <Lock className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors ${errors.password ? 'text-red-400' : 'text-slate-400 group-hover:text-emerald-400'
                                        }`} size={20} />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-emerald-400 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="text-red-400 text-sm font-medium">{errors.password.message}</p>
                                )}
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        {...register('rememberMe')}
                                        className="w-4 h-4 text-emerald-500 bg-slate-700 border-slate-600 rounded focus:ring-emerald-500 focus:ring-2"
                                    />
                                    <span className="text-slate-300 group-hover:text-white transition-colors">Remember me</span>
                                </label>
                                <Link to="/auth/forgot-password" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                                    Forgot password?
                                </Link>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="group relative w-full px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-slate-600 disabled:to-slate-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-500/25 transform hover:scale-[1.02] transition-all duration-300 disabled:transform-none disabled:shadow-none"
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    {isLoading && (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    )}
                                    <span>{isLoading ? 'Signing In...' : 'Sign In'}</span>
                                </div>
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-600"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 text-slate-400 bg-gradient-to-r from-slate-800 to-slate-700">or continue with</span>
                            </div>
                        </div>

                        {/* Social Login */}
                        <button className="group w-full px-6 py-4 border-2 border-slate-600 hover:border-slate-500 bg-slate-700/30 hover:bg-slate-700/50 backdrop-blur-sm text-slate-300 hover:text-white font-medium rounded-xl transition-all duration-300 hover:transform hover:scale-[1.02]">
                            <div className="flex items-center justify-center space-x-3">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                <span>Continue with Google</span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Sign Up Link */}
                <div className="text-center">
                    <p className="text-slate-400">
                        Don't have an account?
                        <Link to="/auth/signup" className="ml-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                            Sign up for free
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LoginPage