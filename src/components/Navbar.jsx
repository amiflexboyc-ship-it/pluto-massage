import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/home', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const [loggingOut, setLoggingOut] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const handleLogout = async () => {
    if (loggingOut) return

    setLogoutError('')
    setLoggingOut(true)
    try {
      await logout()
      closeMenu()
      navigate('/login', { replace: true })
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : 'Unable to sign out. Please try again.'
      )
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur">
      <nav className="site-container flex h-[76px] items-center justify-between" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu} aria-label="Pluto Massage home">
          <img src="/images/logo.png" alt="" className="h-12 w-auto" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-forest ${isActive ? 'text-forest' : 'text-ink/65'}`
              }
            >
              {label}
            </NavLink>
          ))}
          {user ? (
            <Link to="/dashboard" className="text-sm font-medium text-ink/65 transition-colors hover:text-forest">
              My account
            </Link>
          ) : (
            <Link to="/login" className="text-sm font-medium text-ink/65 transition-colors hover:text-forest">
              Sign in
            </Link>
          )}
          <Link to="/booking" className="button button-dark px-5 py-3 text-sm">
            Book a session
          </Link>
          {user && (
            <button
              type="button"
              className="inline-flex items-center gap-2 text-sm text-ink/55 hover:text-forest disabled:cursor-wait disabled:opacity-60"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <LogOut size={15} /> {loggingOut ? 'Signing out...' : 'Sign out'}
            </button>
          )}
        </div>

        <button
          type="button"
          className="rounded-full p-2 text-forest hover:bg-forest/10 md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {logoutError && !menuOpen && <p role="alert" className="bg-red-50 px-4 py-2 text-center text-sm text-red-800">{logoutError}</p>}

      {menuOpen && (
        <div className="border-t border-forest/10 bg-cream px-6 pb-5 pt-3 md:hidden">
          <div className="site-container flex flex-col gap-1">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-sm font-medium ${isActive ? 'bg-forest/10 text-forest' : 'text-ink/70'}`
                }
              >
                {label}
              </NavLink>
            ))}
            {user ? (
              <>
                <Link to="/dashboard" onClick={closeMenu} className="rounded-xl px-3 py-3 text-sm font-medium text-ink/70">
                  My account
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-xl px-3 py-3 text-left text-sm font-medium text-ink/70 disabled:cursor-wait disabled:opacity-60"
                  disabled={loggingOut}
                >
                  <LogOut size={16} /> {loggingOut ? 'Signing out...' : 'Sign out'}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="rounded-xl px-3 py-3 text-sm font-medium text-ink/70">
                  Sign in
                </Link>
                <Link to="/register" onClick={closeMenu} className="rounded-xl px-3 py-3 text-sm font-medium text-ink/70">
                  Create account
                </Link>
              </>
            )}
            <Link to="/booking" onClick={closeMenu} className="button button-dark mt-2 justify-center">
              Book a session
            </Link>
            {logoutError && <p role="alert" className="px-3 pt-2 text-sm text-red-700">{logoutError}</p>}
          </div>
        </div>
      )}
    </header>
  )
}
