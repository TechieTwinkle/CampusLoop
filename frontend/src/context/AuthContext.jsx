import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import apiRequest from '../services/api'

const TOKEN_KEY = 'campusloop_token'
const AuthContext = createContext(null)

function getNameFromEmail(email) {
  if (!email) return 'Student'
  const localPart = email.split('@')[0] || ''
  const firstSegment = localPart.split('.')[0] || localPart
  const lettersOnly = firstSegment.replace(/\d+/g, '').trim()
  if (!lettersOnly) return 'Student'
  return lettersOnly.charAt(0).toUpperCase() + lettersOnly.slice(1).toLowerCase()
}

function normalizeUserProfile(profile) {
  if (!profile) return null
  const trimmedName = (profile.name || '').trim()
  const resolvedName =
    !trimmedName || trimmedName.toLowerCase() === 'test user'
      ? getNameFromEmail(profile.email)
      : trimmedName

  return {
    ...profile,
    name: resolvedName,
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  const [authLoading, setAuthLoading] = useState(true)

  // Restore the user's session when the app loads
  useEffect(() => {
    let active = true

    async function restoreSession() {
      if (!token) {
        setAuthLoading(false)
        return
      }

      try {
        const data = await apiRequest('/auth/me', { token })

        if (active) {
          setUser(normalizeUserProfile(data.user))
        }
      } catch (error) {
        console.error('Session restoration failed:', error.message)

        if (active) {
          localStorage.removeItem(TOKEN_KEY)
          setToken(null)
          setUser(null)
        }
      } finally {
        if (active) setAuthLoading(false)
      }
    }

    restoreSession()

    return () => {
      active = false
    }
  }, [token])

  // Save a successful login session
  const signIn = useCallback((loginToken, profile) => {
    localStorage.setItem(TOKEN_KEY, loginToken)
    setToken(loginToken)
    setUser(normalizeUserProfile(profile))
  }, [])

  // Update the current user's profile in the frontend
  const updateUser = useCallback((patch) => {
    setUser((prev) =>
      prev ? normalizeUserProfile({ ...prev, ...patch }) : null
    )
  }, [])

  // Clear the session
  const signOut = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      token,
      authLoading,
      signIn,
      updateUser,
      signOut,
    }),
    [user, token, authLoading, signIn, updateUser, signOut]
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}