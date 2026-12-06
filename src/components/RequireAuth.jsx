
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RequireAuth() {
  const { user, loading } = useAuth()

  // Wait until Firebase finishes checking authentication.
  if (loading) {
    return (
      <div className="site-container py-20 text-center text-ink/60">
        Checking your sign-in…
      </div>
    )
  }

  // Only logged-in customers can access private pages.
  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
