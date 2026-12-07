import { CalendarDays, Clock3 } from 'lucide-react'
import { formatBookingDate } from '../lib/bookingUtils'

function getStatusStyle(status) {
  const normalizedStatus = status.toLowerCase()

  if (['cancelled', 'canceled', 'rejected'].includes(normalizedStatus)) {
    return 'bg-rose-50 text-rose-700 ring-rose-200'
  }

  if (['confirmed', 'approved'].includes(normalizedStatus)) {
    return 'bg-emerald-50 text-emerald-800 ring-emerald-200'
  }

  return 'bg-sage/50 text-forest ring-forest/10'
}

export default function BookingCard({ booking }) {
  const status = (booking.status || 'requested')
    .replace(/[_-]/g, ' ')
    .toLowerCase()

  return (
    <article className="flex min-w-0 flex-col gap-5 rounded-2xl border border-forest/10 bg-white p-4 shadow-sm shadow-forest/[0.03] sm:flex-row sm:items-start sm:justify-between sm:p-6">
      <div className="flex min-w-0 items-start gap-4">
        <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage/45 text-forest sm:flex">
          <CalendarDays size={21} aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <h2 className="break-words font-display text-xl leading-snug text-forest sm:text-2xl">
            {booking.service || 'Massage session'}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink/65">
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} className="shrink-0 text-forest/70 sm:hidden" aria-hidden="true" />
              {formatBookingDate(booking.date, { weekday: 'short' })}
            </span>
            {booking.time && (
              <span className="inline-flex items-center gap-2">
                <Clock3 size={15} className="shrink-0 text-forest/70" aria-hidden="true" />
                {booking.time}
              </span>
            )}
          </div>
          {booking.notes && (
            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-ink/60">
              {booking.notes}
            </p>
          )}
        </div>
      </div>

      <span className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ${getStatusStyle(status)}`}>
        {status}
      </span>
    </article>
  )
}
