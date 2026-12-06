import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { services } from '../data/services'
import { db } from '../lib/firebase'

const initialForm = { name: '', service: '', date: '', time: '', notes: '' }

export default function BookingForm() {
  const { user } = useAuth()
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [bookingId, setBookingId] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) {
      setForm((current) => ({
        ...current,
        name: current.name || user.displayName || '',
      }))
    }
  }, [user])

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setSubmitted(false)
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    if (!user?.emailVerified) {
      setError('Sign in with a verified email address to request a session.')
      return
    }
    if (!db) {
      setError('Firebase is not configured. Add your Firebase settings to .env.local before submitting a booking.')
      return
    }
    if (!form.name.trim() || form.name.trim().length > 100 || form.notes.trim().length > 1000) {
      setError('Please use a name under 100 characters and keep notes under 1,000 characters.')
      return
    }

    setSubmitting(true)
    try {
      const booking = await addDoc(collection(db, 'bookings'), {
        uid: user.uid,
        name: form.name.trim(),
        email: user.email,
        service: form.service,
        date: form.date,
        time: form.time,
        notes: form.notes.trim(),
        status: 'requested',
        createdAt: serverTimestamp(),
      })
      setBookingId(booking.id)
      setSubmitted(true)
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div role="status" className="rounded-3xl bg-sage/35 p-8 sm:p-10">
        <CheckCircle2 className="text-forest" size={34} />
        <h2 className="mt-5 font-display text-3xl text-forest">Thank you, {form.name}.</h2>
        <p className="mt-3 max-w-lg leading-7 text-ink/70">
          Your request for {form.service} on {form.date} at {form.time} has been saved. Your reference is {bookingId}.
        </p>
        <button type="button" className="mt-6 text-sm font-semibold text-forest underline underline-offset-4" onClick={() => { setForm(initialForm); setSubmitted(false); setBookingId('') }}>
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-forest/5 sm:p-9">
      {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">
          Your name
          <input className="form-input" name="name" autoComplete="name" maxLength={100} value={form.name} onChange={updateForm} required />
        </label>
        <label className="field-label">
          Email address
          <input className="form-input bg-cream-deep" type="email" autoComplete="email" value={user.email || ''} readOnly required />
        </label>
        <label className="field-label sm:col-span-2">
          The session you have in mind
          <select className="form-input" name="service" value={form.service} onChange={updateForm} required>
            <option value="" disabled>Choose a massage</option>
            {services.map((service) => (
              <option key={service.id} value={service.name}>{service.name} — {service.price}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="field-label">
          Preferred date
          <input className="form-input" name="date" type="date" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={updateForm} required />
        </label>
        <label className="field-label">
          Preferred time
          <select className="form-input" name="time" value={form.time} onChange={updateForm} required>
            <option value="" disabled>Choose a time</option>
            <option>Morning (9 am – 12 pm)</option>
            <option>Afternoon (12 pm – 4 pm)</option>
            <option>Evening (4 pm – 7 pm)</option>
          </select>
        </label>
        <label className="field-label sm:col-span-2">
          Anything you would like us to know? <span className="font-normal text-ink/45">(optional)</span>
          <textarea className="form-input min-h-28 resize-y" name="notes" maxLength={1000} value={form.notes} onChange={updateForm} placeholder="Areas of focus, questions, or a note for your therapist..." />
        </label>
      </div>
      <button type="submit" className="button button-dark mt-7 w-full justify-center sm:w-auto" disabled={submitting}>
        {submitting ? 'Saving request…' : 'Request a session'} <ArrowRight size={17} />
      </button>
      <p className="mt-4 text-xs leading-5 text-ink/50">
        Your request is saved to your verified member account and is visible only to you and authorized studio administrators.
      </p>
    </form>
  )
}
