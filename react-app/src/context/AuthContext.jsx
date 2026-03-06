import { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../lib/api'

const AuthContext = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    api.getMe()
      .then(data => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setIsLoading(false))
  }, [])

  async function requestMagicLink(email) {
    return api.sendMagicLink(email)
  }

  async function verifyAndLogin(token) {
    const data = await api.verifyToken(token)
    setUser(data.user)
    return data.user
  }

  async function logout() {
    try { await api.logout() } catch {}
    setUser(null)
  }

  function updateProfile(data) {
    setUser(prev => prev ? { ...prev, ...data } : null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, requestMagicLink, verifyAndLogin, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}
