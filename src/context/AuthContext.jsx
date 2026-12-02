import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const Ctx = createContext(null)
// En la app Android el origen es https://localhost; los correos deben apuntar a la web publicada
const WEB = (import.meta.env.VITE_WEB_URL || window.location.origin).replace(/\/$/, '')

export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false) })
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  const api = {
    session, loading,
    login: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    register: (nombre, email, password) =>
      supabase.auth.signUp({ email, password, options: { data: { nombre }, emailRedirectTo: WEB } }),
    logout: () => supabase.auth.signOut(),
    forgot: (email) =>
      supabase.auth.resetPasswordForEmail(email, { redirectTo: `${WEB}/reset` }),
    newPassword: (password) => supabase.auth.updateUser({ password })
  }
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}
