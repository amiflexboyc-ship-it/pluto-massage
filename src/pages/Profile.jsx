import { useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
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

  return (
    <div>
      <p className="eyebrow">Your details</p>
      <h1 className="section-heading mt-2">Profile</h1>
      <p className="mt-3 text-ink/65">Keep your contact details up to date.</p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-2xl rounded-2xl bg-white p-6 ring-1 ring-forest/5 sm:p-8">
        {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {saved && <p role="status" className="mb-5 flex items-center gap-2 rounded-xl bg-sage/40 p-3 text-sm text-forest"><CheckCircle2 size={17} /> Your profile was saved.</p>}
        <label className="field-label">
          Full name
          <input className="form-input" autoComplete="name" maxLength={100} value={form.displayName} onChange={(event) => setForm({ ...form, displayName: event.target.value })} required disabled={loading} />
        </label>
        <label className="field-label mt-5">
          Email address
          <input className="form-input bg-cream-deep" type="email" value={user.email || ''} disabled readOnly />
          <span className="font-normal text-ink/50">Email changes are managed through Firebase account settings.</span>
        </label>
        <label className="field-label mt-5">
          Phone number <span className="font-normal text-ink/50">(optional)</span>
          <input className="form-input" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} disabled={loading} />
        </label>
        <button type="submit" className="button button-dark mt-7" disabled={loading || saving}>
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </form>
    </div>
  )
}
