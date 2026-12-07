import { useEffect, useState } from 'react'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db, auth } from '../lib/firebase'

export default function useBookings(userId) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadBookings = async () => {
      if (!userId) {
        setBookings([])
        setLoading(false)
        setError('')
        return
      }

      if (!db || !auth) {
        setError('Firebase is not configured correctly.')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')

        const currentUser = auth.currentUser

        if (!currentUser || currentUser.uid !== userId) {
          throw new Error('Your session has expired. Please sign in again.')
        }

        if (!currentUser.emailVerified) {
          throw new Error('Please verify your email address before viewing bookings.')
        }

        // Refresh the token so Firestore receives the latest verification status.
        await currentUser.getIdToken(true)

        // Retrieve only bookings belonging to this customer.
        const bookingsQuery = query(
          collection(db, 'bookings'),
          where('uid', '==', userId)
        )

        const snapshot = await getDocs(bookingsQuery)

        if (!active) return

        const records = snapshot.docs.map((booking) => ({
          id: booking.id,
          ...booking.data(),
        }))

        records.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() || 0
          const dateB = b.createdAt?.toMillis?.() || 0

          return dateB - dateA
        })

        setBookings(records)
        setError('')

      } catch (loadError) {
        console.error('Booking loading error:', loadError)

        if (active) {
          setBookings([])
          setError(loadError.message || 'Unable to load your bookings.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadBookings()

    return () => {
      active = false
    }
  }, [userId])

  return { bookings, loading, error }
}