import React, { useState } from 'react'
import { Link } from 'react-router'
import { Wallet, Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// Validation schema
const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
})

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>

const ForgotPasswordPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: ''
    }
  })

  const onSubmit = async (data: ForgotPasswordForm) => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // TODO: Implement actual forgot password logic
      console.log('Password reset email sent to:', data.email)
      setIsEmailSent(true)
      
    } catch (error) {
      console.error('Failed to send reset email:', error)
      // Handle error with form setError if needed
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const email = getValues('email')
      console.log('Reset email resent to:', email)
      
    } catch (error) {
      console.error('Failed to resend email:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isEmailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/20 via-base-100 to-secondary/20 flex items-center justify-center px-4">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <Link to="/" className="inline-flex items-center space-x-2 text-2xl font-bold text-primary mb-8">
              <Wallet size={32} />
              <span>SpendWise</span>
            </Link>
          </div>

          <div className="card bg-base-100 shadow-xl border border-base-200">
            <div className="card-body p-8 text-center">
              <div className="mx-auto mb-6 p-4 bg-success/10 rounded-full w-fit">
                <CheckCircle className="text-success" size={48} />
              </div>
              
              <h2 className="text-2xl font-bold text-base-content mb-4">
                Check Your Email
              </h2>
              
              <p className="text-base-content/70 mb-6 leading-relaxed">
                We've sent a password reset link to:
                <br />
                <span className="font-medium text-base-content">{getValues('email')}</span>
              </p>
              
              <p className="text-sm text-base-content/60 mb-8">
                Click the link in your email to reset your password. If you don't see the email, 
                check your spam folder.
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={handleResendEmail}
                  disabled={isLoading}
                  className={`btn btn-outline w-full ${
                    isLoading ? 'loading' : ''
                  }`}
                >
                  {isLoading ? 'Resending...' : 'Resend Email'}
                </button>
                
                <Link to="/auth/login" className="btn btn-primary w-full">
                  Back to Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-base-100 to-secondary/20 flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2 text-2xl font-bold text-primary mb-8">
            <Wallet size={32} />
            <span>SpendWise</span>
          </Link>
          <h2 className="text-3xl font-bold text-base-content mb-2">
            Forgot Password?
          </h2>
          <p className="text-base-content/70">
            No worries! Enter your email and we'll send you a reset link
          </p>
        </div>

        {/* Forgot Password Form */}
        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Email Address</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    {...register('email')}
                    className={`input input-bordered w-full pl-12 ${
                      errors.email ? 'input-error' : ''
                    }`}
                    placeholder="Enter your email address"
                  />
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-base-content/60" size={20} />
                </div>
                {errors.email && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.email.message}</span>
                  </label>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`btn btn-primary w-full ${
                  isLoading ? 'loading' : ''
                }`}
              >
                {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
              </button>
            </form>
          </div>
        </div>

        {/* Back to Login */}
        <div className="text-center">
          <Link 
            to="/auth/login" 
            className="inline-flex items-center space-x-2 text-primary hover:text-primary-focus font-medium"
          >
            <ArrowLeft size={16} />
            <span>Back to Login</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordPage