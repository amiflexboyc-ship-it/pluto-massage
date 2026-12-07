
import { useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, resetPassword, user, loading } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [resetMessage, setResetMessage] = useState('')

  const getLoginErrorMessage = (loginError) => {
    switch (loginError.code) {
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'The email or password is incorrect.'
      case 'auth/invalid-email':
        return 'Enter a valid email address.'
      case 'auth/user-disabled':
        return 'This account has been disabled. Please contact Pluto Massage.'
      case 'auth/too-many-requests':
        return 'Too many attempts. Please wait a moment and try again.'
      case 'auth/email-not-verified':
        return 'Verify your email address first. Check your inbox for the verification link.'
      case 'auth/network-request-failed':
        return 'You appear to be offline. Check your connection and try again.'
      default:
        return 'We could not sign you in. Please try again.'
    }
  }

  // Wait until Firebase finishes checking authentication.
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  // Already logged-in customers go to the dashboard.
  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setError('')
    setResetMessage('')
    setSubmitting(true)

    try {
      await login(email, password)
      navigate('/dashboard', { replace: true })
    } catch (loginError) {
      setError(getLoginErrorMessage(loginError))
    } finally {
      setSubmitting(false)
    }
  }

  const handlePasswordReset = async () => {
    setError('')
    setResetMessage('')

    if (!email.trim()) {
      setError('Enter your email address first.')
      return
    }

    setResetting(true)
    try {
      await resetPassword(email)
      setResetMessage('Password reset instructions have been sent to your email.')
    } catch (resetError) {
      setError(
        resetError.code === 'auth/invalid-email'
          ? 'Enter a valid email address.'
          : resetError.code === 'auth/network-request-failed'
            ? 'You appear to be offline. Check your connection and try again.'
            : 'We could not send the reset email. Please try again.'
      )
    } finally {
      setResetting(false)
    }
  }

  return (
    <section className="section-space bg-sage/20">
      <div className="site-container grid max-w-5xl items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">

        <div>
          <p className="eyebrow">Welcome back</p>

          <h1 className="section-heading mt-3">
            Your softer space is here.
          </h1>

          <p className="mt-4 leading-7 text-ink/65">
            Sign in to see your upcoming sessions and manage your details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-forest/5 sm:p-9"
        >
          <h2 className="font-display text-2xl text-forest">
            Sign in
          </h2>

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-800"
            >
              {error}
            </p>
          )}

          {resetMessage && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-sage/40 p-3 text-sm text-forest"
            >
              {resetMessage}
            </p>
          )}

          <label className="field-label mt-6">
            Email address

            <input
              className="form-input"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label className="field-label mt-5">
            Password

            <div className="relative">
              <input
                className="form-input pr-12"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink/55 hover:text-forest"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <button
            type="button"
            className="mt-3 text-sm font-semibold text-forest hover:underline"
            onClick={handlePasswordReset}
            disabled={resetting}
          >
            {resetting ? 'Sending reset email…' : 'Forgot your password?'}
          </button>

          <button
            type="submit"
            className="button button-dark mt-7 w-full justify-center"
            disabled={submitting}
          >
            {submitting ? 'Signing in...' : 'Sign in'}
            <ArrowRight size={17} />
          </button>

          <p className="mt-6 text-center text-sm text-ink/60">
            New to Pluto?{' '}
            <Link
              to="/register"
              className="font-semibold text-forest underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </form>

      </div>
    </section>
  )
}
