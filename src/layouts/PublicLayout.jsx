import { Link, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'

export default function PublicLayout() {
  const { user } = useAuth()

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur">
        <nav className="site-container flex h-[76px] items-center justify-between" aria-label="Public navigation">
          <Link to="/" aria-label="Pluto Massage welcome">
            <img src="/images/logo.png" alt="Pluto Massage" className="h-10 w-auto sm:h-12" />
          </Link>
          <div className="flex items-center gap-1 sm:gap-3">
            {user?.emailVerified ? (
              <Link to="/dashboard" className="button button-dark px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm">Go to dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="hidden rounded-full px-4 py-3 text-sm font-medium text-forest hover:bg-forest/5 sm:inline-flex">Log in</Link>
                <Link to="/register" className="button button-dark px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm">Join Pluto</Link>
              </>
            )}
          </div>
        </nav>
      </header>
      <main><Outlet /></main>
      <Footer />
    </>
  )
}
