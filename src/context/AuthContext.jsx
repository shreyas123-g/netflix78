import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { apiLogin, apiSignup } from '../api/auth.js'

const AuthContext = createContext(null)

const LS_SESSION_KEY = 'netflix_clone_session'

function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

function getSession() {
  return safeJsonParse(localStorage.getItem(LS_SESSION_KEY), null)
}

function setSession(session) {
  if (!session) localStorage.removeItem(LS_SESSION_KEY)
  else localStorage.setItem(LS_SESSION_KEY, JSON.stringify(session))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    setUser(getSession())
    setIsReady(true)
  }, [])

  const signup = async ({ email, password, name }) => {
    const normalizedEmail = (email ?? '').trim().toLowerCase()
    const normalizedName = (name ?? '').trim()
    const pw = password ?? ''

    if (!normalizedEmail || !pw || !normalizedName) {
      throw new Error('Please fill in all fields.')
    }

    try {
      await apiSignup({ email: normalizedEmail, password: pw, name: normalizedName })
      return true
    } catch (err) {
      const message = err?.response?.data?.message ?? err?.message ?? 'Signup failed.'
      throw new Error(message)
    }
  }

  const login = async ({ email, password }) => {
    const normalizedEmail = (email ?? '').trim().toLowerCase()
    const pw = password ?? ''
    if (!normalizedEmail || !pw) throw new Error('Email and password are required.')

    try {
      const { user: loggedIn } = await apiLogin({ email: normalizedEmail, password: pw })
      const session = { email: loggedIn.email, name: loggedIn.name, id: loggedIn.id }
      setSession(session)
      setUser(session)
      return true
    } catch (err) {
      const message = err?.response?.data?.message ?? err?.message ?? 'Login failed.'
      throw new Error(message)
    }
  }

  const logout = () => {
    setSession(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isReady,
      signup,
      login,
      logout,
    }),
    [user, isReady]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

