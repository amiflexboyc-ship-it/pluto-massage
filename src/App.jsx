import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import RequireAdmin from './components/RequireAdmin'
import RequireAuth from './components/RequireAuth'
import PublicOnly from './components/PublicOnly'
import AdminDashboard from './pages/AdminDashboard'
import BookingHistory from './pages/BookingHistory'
import Dashboard from './pages/Dashboard'
import DashboardLayout from './layouts/DashboardLayout'
import MainLayout from './layouts/MainLayout'
import PublicLayout from './layouts/PublicLayout'
import About from './pages/About'
import Booking from './pages/Booking'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Login from './pages/Login'
import MyBookings from './pages/MyBookings'
import NotFound from './pages/NotFound'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Services from './pages/Services'
import Welcome from './pages/Welcome'

const router = createBrowserRouter([
  {
    element: <PublicOnly />,
    children: [
      {
        path: '/',
        element: <PublicLayout />,
        children: [
          { index: true, element: <Welcome /> },
          { path: 'login', element: <Login /> },
          { path: 'register', element: <Register /> },
        ],
      },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: '/home', element: <Home /> },
          { path: '/about', element: <About /> },
          { path: '/services', element: <Services /> },
          { path: '/booking', element: <Booking /> },
          { path: '/contact', element: <Contact /> },
          { path: '/booking-history', element: <BookingHistory /> },
          { path: '*', element: <NotFound /> },
        ],
      },
      {
        path: '/dashboard',
        element: <DashboardLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'bookings', element: <MyBookings /> },
          { path: 'history', element: <BookingHistory /> },
          { path: 'profile', element: <Profile /> },
          {
            path: 'admin',
            element: <RequireAdmin />,
            children: [{ index: true, element: <AdminDashboard /> }],
          },
        ],
      },
    ],
  },
])

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
