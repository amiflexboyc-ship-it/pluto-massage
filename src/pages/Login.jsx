
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, user, loading } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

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
    setSubmitting(true)

    try {
      await login(email, password)
      navigate('/dashboard', { replace: true })
    } catch (loginError) {
      setError(loginError.message)
    } finally {
      setSubmitting(false)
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

            <input
              className="form-input"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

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
