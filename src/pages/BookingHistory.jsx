import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import useBookings from '../hooks/useBookings'

export default function BookingHistory() {
  const { user } = useAuth()
  const { bookings, loading, error } = useBookings(user.uid)
  const today = new Date().toISOString().slice(0, 10)
  const history = bookings.filter((booking) => booking.date < today)

  return (
    <div>
      <p className="eyebrow">Your past appointments</p>
      <h1 className="section-heading mt-2">Booking history</h1>
      <p className="mt-3 text-ink/65">A private record of your previous Pluto sessions.</p>

      {error && <p role="alert" className="mt-7 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      {loading ? (
        <p className="mt-8 text-sm text-ink/60">Loading your booking history…</p>
      ) : history.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-white p-8 text-center ring-1 ring-forest/5">
          <CalendarDays className="mx-auto text-forest" size={30} />
          <h2 className="mt-4 font-display text-2xl text-forest">Your history starts here</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink/60">Completed appointment requests will appear here after their session date.</p>
          <Link to="/booking" className="button button-dark mt-6">Book a session</Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {history.map((booking) => (
            <article key={booking.id} className="flex flex-col gap-4 rounded-2xl bg-white p-5 ring-1 ring-forest/5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="font-display text-xl text-forest">{booking.service}</h2>
                <p className="mt-1 text-sm text-ink/65">{booking.date} · {booking.time}</p>
              </div>
              <span className="w-fit rounded-full bg-sage/50 px-3 py-1.5 text-xs font-semibold capitalize text-forest">{booking.status || 'requested'}</span>
            </article>
          ))}
        </div>
      )}
      <Link to="/dashboard/bookings" className="mt-7 inline-flex text-sm font-semibold text-forest underline underline-offset-4">View upcoming bookings</Link>
    </div>
  )
}
