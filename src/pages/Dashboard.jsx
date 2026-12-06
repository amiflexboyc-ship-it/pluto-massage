import { ArrowRight, CalendarDays, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import useBookings from '../hooks/useBookings'

export default function Dashboard() {
  const { user } = useAuth()
  const { bookings, loading, error } = useBookings(user.uid)
  const upcoming = bookings
    .filter((booking) => booking.date >= new Date().toISOString().slice(0, 10))
    .sort((a, b) => a.date.localeCompare(b.date))
  const nextBooking = upcoming[0]

  return (
    <div>
      <p className="eyebrow">Your Pluto space</p>
      <h1 className="section-heading mt-2">Hello, {user.displayName || 'there'}.</h1>
      <p className="mt-3 text-ink/65">A little place to keep your care close.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <article className="rounded-2xl bg-white p-6 ring-1 ring-forest/5">
          <div className="flex items-center gap-3 text-forest"><CalendarDays size={20} /><h2 className="text-sm font-semibold">Upcoming sessions</h2></div>
          <p className="mt-4 font-display text-4xl text-forest">{loading ? '…' : upcoming.length}</p>
          <Link to="/dashboard/bookings" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">See my bookings <ArrowRight size={15} /></Link>
        </article>
        <article className="rounded-2xl bg-white p-6 ring-1 ring-forest/5">
          <div className="flex items-center gap-3 text-forest"><Clock3 size={20} /><h2 className="text-sm font-semibold">Next on your calendar</h2></div>
          {loading ? (
            <p className="mt-4 text-sm text-ink/60">Loading your bookings…</p>
          ) : nextBooking ? (
            <div className="mt-4">
              <p className="font-display text-xl text-forest">{nextBooking.service}</p>
              <p className="mt-1 text-sm text-ink/60">{nextBooking.date} · {nextBooking.time}</p>
            </div>
          ) : (
            <p className="mt-4 text-sm leading-6 text-ink/60">Nothing scheduled yet. Your next pause is just a booking away.</p>
          )}
          <Link to="/booking" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">Request a session <ArrowRight size={15} /></Link>
        </article>
      </div>

      {error && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}

      <section className="mt-8 rounded-2xl bg-sand/45 p-6 sm:p-8">
        <p className="eyebrow">A gentle reminder</p>
        <p className="mt-3 max-w-2xl font-display text-2xl leading-snug text-forest">You don’t have to earn your rest. It belongs to you already.</p>
      </section>
    </div>
  )
}
