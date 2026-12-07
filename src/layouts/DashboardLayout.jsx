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
        <div className="site-container flex h-20 items-center justify-between">
          <Link to="/home" className="font-display text-2xl tracking-wide text-forest">
            pluto<span className="text-sand">.</span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-ink/60 sm:block">
              {user.displayName || user.email}
            </span>

            <button
              type="button"
              className="button button-outline min-h-10 px-4 py-2 text-sm"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <LogOut size={15} />
              {loggingOut ? 'Signing out...' : 'Sign out'}
            </button>
          </div>
        </div>
      </header>

      <div className="site-container grid gap-8 py-8 lg:grid-cols-[230px_1fr] lg:gap-12 lg:py-12">
        <aside>
          <nav aria-label="Account navigation" className="flex gap-2 overflow-x-auto lg:flex-col">
            {dashboardLinks.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-forest text-white'
                      : 'text-ink/65 hover:bg-forest/5 hover:text-forest'
                  }`
                }
              >
                <Icon size={18} /> {label}
              </NavLink>
            ))}

            {isAdmin && (
              <NavLink to="/dashboard/admin">
                <Shield size={18} /> Admin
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