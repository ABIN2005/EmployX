import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser as loginApi } from '../services/mockApi'
import { users as seedUsers } from '../data/users'
import { loadJSON, removeKey, saveJSON } from '../utils/storage'

const AuthContext = createContext(null)

function stripUser(u) {
  if (!u) return null
  const { password: _, ...rest } = u
  return rest
}

function getExtraUsers() {
  return loadJSON('extra_users', [])
}

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => stripUser(loadJSON('user', null)))
  const [authLoading, setAuthLoading] = useState(false)

  const persist = useCallback((next) => {
    if (next) saveJSON('user', next)
    else removeKey('user')
    setUser(next)
  }, [])

  const login = useCallback(
    async (email, password) => {
      setAuthLoading(true)
      try {
        const u = await loginApi(email, password, getExtraUsers())
        persist(u)
        return u
      } finally {
        setAuthLoading(false)
      }
    },
    [persist]
  )

  const signup = useCallback(
    async (payload) => {
      setAuthLoading(true)
      try {
        await new Promise((r) => setTimeout(r, 500))
        const exists = [...getExtraUsers(), ...seedUsers].some(
          (x) => x.email.toLowerCase() === payload.email.trim().toLowerCase()
        )
        if (exists) throw new Error('Email already registered')
        const newUser = {
          id: `u_${crypto.randomUUID().slice(0, 8)}`,
          email: payload.email.trim(),
          password: payload.password,
          name: payload.name.trim(),
          role: payload.role,
          headline: payload.headline?.trim() || 'New on EmployX',
          location: payload.location?.trim() || 'Remote',
          skills: payload.skills || [],
          bio: payload.bio?.trim() || '',
          company: payload.company?.trim(),
        }
        /** @type {typeof seedUsers} */
        const list = loadJSON('extra_users', [])
        saveJSON('extra_users', [...list, newUser])
        persist(stripUser(newUser))
        return stripUser(newUser)
      } finally {
        setAuthLoading(false)
      }
    },
    [persist]
  )

  const logout = useCallback(() => {
    // Navigate first so we leave /app/* before ProtectedRoute renders <Navigate to="/login" />
    navigate('/', { replace: true })
    persist(null)
  }, [persist, navigate])

  const updateProfile = useCallback(
    (patch) => {
      if (!user) return
      const next = { ...user, ...patch }
      persist(next)
      const extras = loadJSON('extra_users', [])
      const idx = extras.findIndex((u) => u.id === user.id)
      if (idx >= 0) {
        extras[idx] = { ...extras[idx], ...patch }
        saveJSON('extra_users', extras)
      }
    },
    [user, persist]
  )

  const value = useMemo(
    () => ({
      user,
      authLoading,
      login,
      signup,
      logout,
      updateProfile,
      isAuthenticated: Boolean(user),
    }),
    [user, authLoading, login, signup, logout, updateProfile]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
