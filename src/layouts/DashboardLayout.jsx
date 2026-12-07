import { useState } from 'react'
import { CalendarDays, LayoutDashboard, LogOut, Shield, UserRound } from 'lucide-react'
import { Link, NavLink, Outlet, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const dashboardLinks = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/bookings', label: 'My bookings', icon: CalendarDays },
  { to: '/dashboard/history', label: 'Booking history', icon: CalendarDays },
  { to: '/dashboard/profile', label: 'Profile', icon: UserRound },
]

export default function DashboardLayout() {
  const { user, isAdmin, loading, authError, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const [logoutError, setLogoutError] = useState('')
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLogoutError('')
    setLoggingOut(true)

    try {
      await logout()
      navigate('/login', { replace: true })
    } catch (error) {
      console.error('Logout error:', error)
      setLogoutError('Unable to sign out. Please try again.')
      setLoggingOut(false)
    }
  }

  if (loading) {
    return <div className="site-container py-20 text-center text-ink/60">Checking your sign-in…</div>
  }

  if (authError && !user) {
    return (
      <main className="site-container py-20">
        <p role="alert" className="rounded-2xl bg-red-50 p-5 text-sm text-red-800">{authError}</p>
      </main>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-forest/10 bg-white">
        <div className="site-container flex min-h-[72px] items-center justify-between gap-3 py-3 sm:min-h-20 sm:gap-6">
          <Link to="/home" className="shrink-0 font-display text-2xl tracking-wide text-forest sm:text-[1.7rem]">
            pluto<span className="text-sand">.</span>
          </Link>

          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <span className="hidden max-w-48 truncate text-sm text-ink/60 sm:block">
              {user.displayName || user.email}
            </span>

            <button
              type="button"
              className="button button-outline min-h-10 shrink-0 px-3 py-2 text-xs sm:px-4 sm:text-sm"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <LogOut size={15} />
              {loggingOut ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        </div>
      </header>

      <div className="site-container grid min-w-0 gap-6 py-6 sm:py-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 lg:py-10">
        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <nav
            aria-label="Account navigation"
            className="flex gap-1 overflow-x-auto rounded-2xl border border-forest/10 bg-white p-2 shadow-sm shadow-forest/[0.03] lg:flex-col lg:gap-1.5"
          >
            {dashboardLinks.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors sm:gap-3 sm:px-4 ${
                    isActive
                      ? 'bg-forest text-white shadow-sm'
                      : 'text-ink/65 hover:bg-forest/5 hover:text-forest'
                  }`
                }
              >
                <Icon size={18} aria-hidden="true" /> {label}
              </NavLink>
            ))}

            {isAdmin && (
              <NavLink
                to="/dashboard/admin"
                className={({ isActive }) =>
                  `flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors sm:gap-3 sm:px-4 ${
                    isActive ? 'bg-forest text-white shadow-sm' : 'text-ink/65 hover:bg-forest/5 hover:text-forest'
                  }`
                }
              >
                <Shield size={18} aria-hidden="true" /> Admin
              </NavLink>
            )}
          </nav>

          {logoutError && (
            <p role="alert" className="mt-4 text-sm text-red-700">
              {logoutError}
            </p>
          )}
        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}