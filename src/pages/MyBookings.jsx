import { ArrowRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import useBookings from '../hooks/useBookings'
import BookingCard from '../components/BookingCard'
import { getLocalDateKey } from '../lib/bookingUtils'

export default function MyBookings() {
  const { user } = useAuth()
  const { bookings, loading, error } = useBookings(user.uid)
  const today = getLocalDateKey()
  const upcoming = bookings
    .filter((booking) => booking.date >= today)
    .sort((a, b) => `${a.date} ${a.time || ''}`.localeCompare(`${b.date} ${b.time || ''}`))

  return (
    <div className="min-w-0">
      <p className="eyebrow">Your appointments</p>
      <h1 className="section-heading mt-2">My bookings</h1>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm leading-6 text-ink/65 sm:text-base">Your upcoming sessions and appointment requests.</p>
        {!loading && upcoming.length > 0 && (
          <span className="rounded-full bg-sage/50 px-3 py-1.5 text-xs font-semibold text-forest">
            {upcoming.length} upcoming
          </span>
        )}
      </div>

      {error && <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      {loading ? (
        <div role="status" className="mt-6 flex items-center gap-3 rounded-2xl border border-forest/10 bg-white p-5 text-sm text-ink/60">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-forest/20 border-t-forest" />
          Loading your bookings…
        </div>
      ) : upcoming.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-forest/20 bg-white px-5 py-10 text-center sm:px-8 sm:py-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sage/45 text-forest">
            <CalendarDays size={25} aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl text-forest">No upcoming bookings</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink/60">
            Request a session whenever you’re ready. Past appointments stay available in your booking history.
          </p>
          <Link to="/booking" className="button button-dark mt-6 w-full justify-center sm:w-auto">
            Find a session <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-3 sm:space-y-4">
          {upcoming.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      )}
      <Link to="/dashboard/history" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline">
        View booking history <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </div>
  )
}
