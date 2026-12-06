import { useEffect, useState } from 'react'
import { CalendarDays, UsersRound } from 'lucide-react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadBookings = async () => {
      if (!db) {
        setError('Firebase is not configured. Add your project settings to .env.local.')
        setLoading(false)
        return
      }

      try {
        const snapshot = await getDocs(collection(db, 'bookings'))
        if (active) {
          setBookings(snapshot.docs.map((booking) => ({ id: booking.id, ...booking.data() }))
            .sort((a, b) => b.date.localeCompare(a.date)))
        }
      } catch (loadError) {
        if (active) setError(loadError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadBookings()
    return () => {
      active = false
    }
  }, [])

  return (
    <div>
      <p className="eyebrow">Studio administration</p>
      <h1 className="section-heading mt-2">All bookings</h1>
      <p className="mt-3 text-ink/65">Private appointment overview for authorized studio administrators.</p>

      {error && <p role="alert" className="mt-7 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <article className="rounded-2xl bg-white p-6 ring-1 ring-forest/5">
          <div className="flex items-center gap-3 text-forest"><CalendarDays size={20} /><h2 className="text-sm font-semibold">Booking requests</h2></div>
          <p className="mt-4 font-display text-4xl text-forest">{loading ? '…' : bookings.length}</p>
        </article>
        <article className="rounded-2xl bg-white p-6 ring-1 ring-forest/5">
          <div className="flex items-center gap-3 text-forest"><UsersRound size={20} /><h2 className="text-sm font-semibold">Member accounts</h2></div>
          <p className="mt-4 text-sm leading-6 text-ink/60">Customer access is managed through verified Firebase Authentication accounts.</p>
        </article>
      </div>

      {!loading && !error && (
        <div className="mt-8 space-y-4">
          {bookings.length === 0 ? (
            <p className="rounded-2xl bg-white p-7 text-sm text-ink/60 ring-1 ring-forest/5">No appointment requests yet.</p>
          ) : bookings.map((booking) => (
            <article key={booking.id} className="rounded-2xl bg-white p-5 ring-1 ring-forest/5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-display text-xl text-forest">{booking.service}</h2>
                  <p className="mt-1 text-sm text-ink/65">{booking.date} · {booking.time}</p>
                  <p className="mt-3 text-sm text-ink/70">{booking.name} · {booking.email}</p>
                  {booking.notes && <p className="mt-2 text-sm leading-6 text-ink/55">{booking.notes}</p>}
                </div>
                <span className="w-fit rounded-full bg-sage/50 px-3 py-1.5 text-xs font-semibold capitalize text-forest">{booking.status || 'requested'}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
