import { useEffect, useState } from 'react'
import { CheckCircle2, CircleUserRound, Mail, Phone, Save } from 'lucide-react'
import { doc, getDoc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { db } from '../lib/firebase'

export default function Profile() {
  const { user, updateAccountProfile } = useAuth()
  const [form, setForm] = useState({ displayName: user.displayName || '', phone: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let active = true

    const loadProfile = async () => {
      if (!db) {
        setError('Firebase is not configured. Add your Firebase settings to .env to load your profile.')
        setLoading(false)
        return
      }

      try {
        const snapshot = await getDoc(doc(db, 'users', user.uid))
        if (active && snapshot.exists()) {
          setForm({
            displayName: snapshot.data().displayName || user.displayName || '',
            phone: snapshot.data().phone || '',
          })
        }
      } catch (loadError) {
        if (active) setError(loadError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProfile()
    return () => {
      active = false
    }
  }, [user.uid, user.displayName])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSaved(false)
    try {
      await updateAccountProfile(form)
      setSaved(true)
    } catch (saveError) {
      setError(saveError.message)
    } finally {
      setSaving(false)
    }
  }

  const initials = (form.displayName || user.email || 'P')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <div className="mx-auto max-w-3xl">
      <p className="eyebrow">Your details</p>
      <h1 className="section-heading mt-2">Your profile</h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-ink/65 sm:text-base">
        Keep your contact details up to date so every visit feels personal.
      </p>

      <section className="mt-7 flex min-w-0 items-center gap-4 rounded-2xl border border-forest/10 bg-white p-4 shadow-sm shadow-forest/[0.03] sm:gap-5 sm:p-6">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-forest text-lg font-semibold text-white sm:h-16 sm:w-16">
          {initials || <CircleUserRound size={25} aria-hidden="true" />}
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-xl text-forest sm:text-2xl">
            {form.displayName || 'Your Pluto account'}
          </p>
          <p className="mt-1 flex min-w-0 items-center gap-2 text-sm text-ink/60">
            <Mail size={15} className="shrink-0" aria-hidden="true" />
            <span className="truncate">{user.email}</span>
          </p>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="mt-5 rounded-2xl border border-forest/10 bg-white p-5 shadow-sm shadow-forest/[0.03] sm:p-7">
        <div className="mb-6">
          <h2 className="font-display text-2xl text-forest">Contact details</h2>
          <p className="mt-1 text-sm leading-6 text-ink/60">Your information is kept private and only used to support your appointments.</p>
        </div>

        {error && (
          <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            {error}
          </p>
        )}
        {saved && (
          <p role="status" className="mb-5 flex items-start gap-2 rounded-xl border border-forest/10 bg-sage/35 p-3 text-sm text-forest">
            <CheckCircle2 size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
            Your profile was saved.
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field-label">
            Full name
            <input
              className="form-input"
              autoComplete="name"
              maxLength={100}
              value={form.displayName}
              onChange={(event) => {
                setForm({ ...form, displayName: event.target.value })
                setSaved(false)
              }}
              required
              disabled={loading || saving}
            />
          </label>

          <label className="field-label">
            Phone number <span className="font-normal text-ink/50">(optional)</span>
            <span className="relative">
              <Phone size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/45" aria-hidden="true" />
              <input
                className="form-input pl-10"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                value={form.phone}
                onChange={(event) => {
                  setForm({ ...form, phone: event.target.value })
                  setSaved(false)
                }}
                disabled={loading || saving}
              />
            </span>
          </label>
        </div>

        <label className="field-label mt-5">
          Email address
          <input className="form-input bg-cream-deep" type="email" value={user.email || ''} disabled readOnly />
          <span className="font-normal leading-5 text-ink/50">Email changes are managed through your account settings.</span>
        </label>

        <div className="mt-7 border-t border-forest/10 pt-5">
          <button type="submit" className="button button-dark w-full justify-center sm:w-auto" disabled={loading || saving}>
            <Save size={16} aria-hidden="true" />
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
