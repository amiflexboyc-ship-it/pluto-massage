import { ArrowRight, CalendarDays, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import useBookings from '../hooks/useBookings'
import { formatBookingDate, getLocalDateKey } from '../lib/bookingUtils'

export default function Dashboard() {
  const { user } = useAuth()
  const { bookings, loading, error } = useBookings(user?.uid)
  const today = getLocalDateKey()

  const upcoming = bookings
    .filter((booking) => booking.date >= today)
    .sort((a, b) => `${a.date} ${a.time || ''}`.localeCompare(`${b.date} ${b.time || ''}`))
  const historyCount = bookings.filter((booking) => booking.date < today).length

  const nextBooking = upcoming[0]

  if (!user) {
    return <p className="py-10 text-center text-ink/60">Loading your account...</p>
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-forest px-5 py-7 text-white shadow-lg shadow-forest/10 sm:px-8 sm:py-9 lg:px-10">
        <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-white/10 sm:h-72 sm:w-72" />
        <div className="pointer-events-none absolute -right-2 -top-10 h-40 w-40 rounded-full border border-white/10 sm:h-52 sm:w-52" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
            Your Pluto space
          </p>
          <h1 className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Welcome back, {user.displayName?.trim().split(/\s+/)[0] || 'there'}.
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-white/75 sm:text-base">
            A little place to keep your care close and make room for a moment of calm.
          </p>
          <Link
            to="/booking"
            className="button button-light mt-6 w-full justify-center sm:w-auto"
          >
            Book a session <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {error && (
        <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Unable to load your bookings: {error}
        </p>
      )}

      <section aria-label="Appointment overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <article className="rounded-2xl border border-forest/10 bg-white p-5 shadow-sm shadow-forest/[0.03] sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage/50 text-forest">
              <CalendarDays size={19} aria-hidden="true" />
            </span>
            <h2 className="text-sm font-semibold text-ink/70">Upcoming appointments</h2>
          </div>
          <p className="mt-5 font-display text-4xl text-forest" aria-live="polite">
            {loading ? '—' : upcoming.length}
          </p>
          <Link
            to="/dashboard/bookings"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            View my bookings <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>

        <article className="rounded-2xl border border-forest/10 bg-white p-5 shadow-sm shadow-forest/[0.03] sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand/30 text-forest">
              <Clock3 size={19} aria-hidden="true" />
            </span>
            <h2 className="text-sm font-semibold text-ink/70">Next on your calendar</h2>
          </div>
          {loading ? (
            <p className="mt-5 text-sm text-ink/55">Loading your next appointment…</p>
          ) : nextBooking ? (
            <div className="mt-5 min-w-0">
              <p className="break-words font-display text-xl text-forest">
                {nextBooking.service || 'Massage session'}
              </p>
              <p className="mt-2 text-sm leading-6 text-ink/60">
                {formatBookingDate(nextBooking.date, { weekday: 'short' })}
                {nextBooking.time && ` · ${nextBooking.time}`}
              </p>
            </div>
          ) : (
            <p className="mt-5 text-sm leading-6 text-ink/60">
              Nothing scheduled just yet. Your next pause is a booking away.
            </p>
          )}
          <Link
            to={nextBooking ? '/dashboard/bookings' : '/booking'}
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            {nextBooking ? 'See appointment details' : 'Request a session'}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>

        <article className="rounded-2xl border border-forest/10 bg-white p-5 shadow-sm shadow-forest/[0.03] sm:p-6 sm:col-span-2 xl:col-span-1">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream-deep text-forest">
              <CalendarDays size={19} aria-hidden="true" />
            </span>
            <h2 className="text-sm font-semibold text-ink/70">Past appointments</h2>
          </div>
          <p className="mt-5 font-display text-4xl text-forest" aria-live="polite">
            {loading ? '—' : historyCount}
          </p>
          <Link
            to="/dashboard/history"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            View booking history <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>
      </section>

      <section className="rounded-2xl border border-sand/50 bg-sand/20 p-5 sm:p-7">
        <p className="eyebrow">A gentle reminder</p>
        <p className="mt-3 max-w-2xl font-display text-xl leading-snug text-forest sm:text-2xl">
          You don’t have to earn your rest. It belongs to you already.
        </p>
      </section>
    </div>
  )
}