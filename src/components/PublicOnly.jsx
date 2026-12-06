import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function PublicOnly() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="site-container py-20 text-center text-ink/60">
        Checking your sign-in…
      </div>
    )
  }

  // Any signed-in user should go to the dashboard.
  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}