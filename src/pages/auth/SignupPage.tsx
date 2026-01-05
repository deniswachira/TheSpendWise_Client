import React, { useState } from 'react'
import { Link } from 'react-router'
import { Wallet, Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react'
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-12 relative overflow-hidden">
            {/* Modern background elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-56 h-56 bg-gradient-to-br from-blue-500/8 to-purple-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-1/4 left-1/2 w-24 h-24 bg-gradient-to-br from-purple-500/8 to-blue-500/8 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3s' }}></div>
            </div>
            <div className="max-w-md w-full space-y-8 relative z-10">
                {/* Header */}
                <div className="text-center">
                    <Link to="/" className="inline-flex items-center space-x-3 text-2xl font-bold text-emerald-400 hover:text-emerald-300 mb-8 group transition-all">
                        <Wallet className="group-hover:scale-110 transition-transform" size={32} />
                        <span>SpendWise</span>
                    </Link>
                    <h2 className="text-4xl font-bold text-white mb-3">
                        Create Account
                    </h2>
                    <p className="text-slate-400 text-lg">
                        Join thousands taking control of their financial future
                    </p>
                </div>

                {/* Signup Form */}
                <div className="relative group bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-xl rounded-2xl border border-slate-600/50 shadow-2xl hover:shadow-3xl transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative p-10">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            {/* Name Fields */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-slate-300">
                                        First Name
                                    </label>
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            {...register('firstName')}
                                            className={`w-full px-4 py-4 pl-12 bg-slate-700/50 backdrop-blur-sm border rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 group-hover:bg-slate-700/70 ${errors.firstName ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-slate-600 hover:border-slate-500'
                                                }`}
                                            placeholder="John"
                                        />
                                        <User className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors ${errors.firstName ? 'text-red-400' : 'text-slate-400 group-hover:text-emerald-400'
                                            }`} size={20} />
                                    </div>
                                    {errors.firstName && (
                                        <p className="text-red-400 text-sm font-medium">{errors.firstName.message}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-slate-300">
                                        Last Name
                                    </label>
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            {...register('lastName')}
                                            className={`w-full px-4 py-4 bg-slate-700/50 backdrop-blur-sm border rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 group-hover:bg-slate-700/70 ${errors.lastName ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-slate-600 hover:border-slate-500'
                                                }`}
                                            placeholder="Doe"
                                        />
                                    </div>
                                    {errors.lastName && (
                                        <p className="text-red-400 text-sm font-medium">{errors.lastName.message}</p>
                                    )}
                                </div>
                            </div>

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
                                        placeholder="john@example.com"
                                    />
                                    <Mail className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors ${errors.email ? 'text-red-400' : 'text-slate-400 group-hover:text-emerald-400'
                                        }`} size={20} />
                                </div>
                                {errors.email && (
                                    <p className="text-red-400 text-sm font-medium">{errors.email.message}</p>
                                )}
                            </div>

                            {/* Phone Field */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-300">
                                    Phone Number
                                </label>
                                <div className="relative group">
                                    <input
                                        type="tel"
                                        {...register('phone')}
                                        className={`w-full px-4 py-4 pl-12 bg-slate-700/50 backdrop-blur-sm border rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 group-hover:bg-slate-700/70 ${errors.phone ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-slate-600 hover:border-slate-500'
                                            }`}
                                        placeholder="+1 (555) 123-4567"
                                    />
                                    <Phone className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors ${errors.phone ? 'text-red-400' : 'text-slate-400 group-hover:text-emerald-400'
                                        }`} size={20} />
                                </div>
                                {errors.phone && (
                                    <p className="text-red-400 text-sm font-medium">{errors.phone.message}</p>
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
                                        placeholder="Create a strong password"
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

                            {/* Confirm Password Field */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-300">
                                    Confirm Password
                                </label>
                                <div className="relative group">
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        {...register('confirmPassword')}
                                        className={`w-full px-4 py-4 pl-12 pr-12 bg-slate-700/50 backdrop-blur-sm border rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 group-hover:bg-slate-700/70 ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-slate-600 hover:border-slate-500'
                                            }`}
                                        placeholder="Confirm your password"
                                    />
                                    <Lock className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors ${errors.confirmPassword ? 'text-red-400' : 'text-slate-400 group-hover:text-emerald-400'
                                        }`} size={20} />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-emerald-400 transition-colors"
                                    >
                                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {errors.confirmPassword && (
                                    <p className="text-red-400 text-sm font-medium">{errors.confirmPassword.message}</p>
                                )}
                            </div>

                            {/* Terms Agreement */}
                            <div className="space-y-2">
                                <label className="flex items-start space-x-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        {...register('agreedToTerms')}
                                        className={`mt-1 w-4 h-4 text-emerald-500 bg-slate-700 border-slate-600 rounded focus:ring-emerald-500 focus:ring-2 ${errors.agreedToTerms ? 'border-red-500 focus:ring-red-500' : ''
                                            }`}
                                    />
                                    <span className="text-slate-300 text-sm leading-relaxed group-hover:text-white transition-colors">
                                        I agree to the
                                        <Link to="/terms" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"> Terms of Service </Link>
                                        and
                                        <Link to="/privacy" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"> Privacy Policy</Link>
                                    </span>
                                </label>
                                {errors.agreedToTerms && (
                                    <p className="text-red-400 text-sm font-medium">{errors.agreedToTerms.message}</p>
                                )}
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
                                    <span>{isLoading ? 'Creating Account...' : 'Create Account'}</span>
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

                        {/* Social Signup */}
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

                {/* Login Link */}
                <div className="text-center">
                    <p className="text-slate-400">
                        Already have an account?
                        <Link to="/auth/login" className="ml-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                            Sign in here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SignupPage