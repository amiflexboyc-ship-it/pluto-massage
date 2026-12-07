
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import {
  createUserWithEmailAndPassword,
  getIdTokenResult,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'

import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'

import { requireFirebase } from '../lib/firebase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState('')

  // Check whether a customer is logged in.
  useEffect(() => {
    let active = true
    let unsubscribe = () => {}

    try {
      const { auth } = requireFirebase()

      unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
        if (!active) return

        if (!currentUser) {
          setUser(null)
          setIsAdmin(false)
          setAuthError('')
          setLoading(false)
          return
        }

        try {
          const token = await getIdTokenResult(currentUser, true)

          if (!active) return

          setUser(currentUser)

          setIsAdmin(
            token.claims.admin === true ||
            token.claims.role === 'admin'
          )

          setAuthError('')
          setLoading(false)
        } catch (error) {
          if (active) {
            setUser(null)
            setIsAdmin(false)
            setAuthError(error.message)
            setLoading(false)
          }
        }
      }, (error) => {
        if (active) {
          setAuthError(error.message)
          setLoading(false)
        }
      })
    } catch (error) {
      setAuthError(error.message)
      setLoading(false)
    }

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  // Register a new customer.
  const register = useCallback(async ({
    displayName,
    email,
    password,
    phone = '',
  }) => {
    const { auth, db } = requireFirebase()

    const cleanName = displayName.trim()
    const cleanEmail = email.trim().toLowerCase()
    const cleanPhone = phone.trim()

    if (!cleanName || cleanName.length > 100) {
      throw new Error('Enter a name between 1 and 100 characters.')
    }

    if (cleanPhone.length > 40) {
      throw new Error('Phone number is too long.')
    }

    const credential = await createUserWithEmailAndPassword(
      auth,
      cleanEmail,
      password
    )

    await updateProfile(credential.user, {
      displayName: cleanName,
    })

    await setDoc(doc(db, 'users', credential.user.uid), {
      displayName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })

    await sendEmailVerification(credential.user)
    await signOut(auth)

    return cleanEmail
  }, [])

  // Login an existing customer.
  const login = useCallback(async (email, password) => {
    const { auth, db } = requireFirebase()

    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim().toLowerCase(),
      password
    )

    if (!credential.user.emailVerified) {
      await signOut(auth)
      const verificationError = new Error(
        'Verify your email address before signing in.'
      )
      verificationError.code = 'auth/email-not-verified'
      throw verificationError
    }

    const profileRef = doc(db, 'users', credential.user.uid)
    const profileSnapshot = await getDoc(profileRef)

    if (!profileSnapshot.exists()) {
      await setDoc(profileRef, {
        displayName: credential.user.displayName || '',
        email: credential.user.email,
        phone: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    }

    return credential.user
  }, [])

  // Send a Firebase password-reset email.
  const resetPassword = useCallback(async (email) => {
    const { auth } = requireFirebase()
    await sendPasswordResetEmail(auth, email.trim().toLowerCase())
  }, [])

  // Log out customer.
  const logout = useCallback(async () => {
    const { auth } = requireFirebase()
    await signOut(auth)
    setUser(null)
    setIsAdmin(false)
    setAuthError('')
  }, [])

  // Update customer profile.
  const updateAccountProfile = useCallback(async ({
    displayName,
    phone,
  }) => {
    const { auth, db } = requireFirebase()

    if (!auth.currentUser) {
      throw new Error('You must be signed in to update your profile.')
    }

    const cleanName = displayName.trim()
    const cleanPhone = phone.trim()

    if (
      !cleanName ||
      cleanName.length > 100 ||
      cleanPhone.length > 40
    ) {
      throw new Error('Enter a valid name and phone number.')
    }

    const profileRef = doc(db, 'users', auth.currentUser.uid)
    const existingProfile = await getDoc(profileRef)

    await updateProfile(auth.currentUser, {
      displayName: cleanName,
    })

    await setDoc(profileRef, {
      displayName: cleanName,
      email: auth.currentUser.email,
      phone: cleanPhone,
      createdAt: existingProfile.exists()
        ? existingProfile.data().createdAt
        : serverTimestamp(),
      updatedAt: serverTimestamp(),
    }, { merge: true })

    setUser(auth.currentUser)
  }, [])

  const value = useMemo(() => ({
    user,
    isAdmin,
    loading,
    authError,
    register,
    login,
    resetPassword,
    logout,
    updateAccountProfile,
  }), [
    user,
    isAdmin,
    loading,
    authError,
    register,
    login,
    resetPassword,
    logout,
    updateAccountProfile,
  ])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }

  return context
}
