import { useEffect, useState } from 'react'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function useBookings(userId) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadBookings = async () => {
      if (!db) {
        setError('Firebase is not configured. Add your Firebase settings to .env to load bookings.')
        setLoading(false)
        return
      }

      try {
        const bookingsQuery = query(collection(db, 'bookings'), where('uid', '==', userId))
        const snapshot = await getDocs(bookingsQuery)
        if (active) {
          const records = snapshot.docs
            .map((booking) => ({ id: booking.id, ...booking.data() }))
            .sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0))
          setBookings(records)
          setError('')
        }
      } catch (loadError) {
        if (active) setError(loadError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    setLoading(true)
    setError('')
    loadBookings()

    return () => {
      active = false
    }
  }, [userId])

  return { bookings, loading, error }
}
