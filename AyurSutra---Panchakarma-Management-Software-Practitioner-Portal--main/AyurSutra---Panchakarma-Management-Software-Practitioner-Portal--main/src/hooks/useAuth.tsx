import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase, isProductionMode } from '@/lib/supabase'

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error?: AuthError }>
  signUp: (email: string, password: string, name: string, clinicName?: string) => Promise<{ error?: AuthError }>
  signOut: () => Promise<{ error?: AuthError }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session with error handling for development mode
    supabase.auth.getSession()
      .then(({ data: { session }, error }) => {
        if (error && error.message.includes('Invalid API key')) {
          console.warn('🔧 Development Mode: Authentication disabled due to placeholder credentials')
          setSession(null)
          setUser(null)
          setLoading(false)
          return
        }
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      })
      .catch((error) => {
        console.warn('🔧 Development Mode: Authentication error handled gracefully', error.message)
        setSession(null)
        setUser(null)
        setLoading(false)
      })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    if (!isProductionMode) {
      return { 
        error: { 
          message: 'Demo Mode: Authentication requires Supabase setup. Check console for setup instructions.',
          name: 'DemoModeError'
        } as any
      }
    }
    
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      return { error }
    } catch (err: any) {
      return { 
        error: { 
          message: err.message || 'An error occurred during sign in',
          name: 'AuthError'
        } as any
      }
    }
  }

  const signUp = async (email: string, password: string, name: string, clinicName?: string) => {
    if (!isProductionMode) {
      return { 
        error: { 
          message: 'Demo Mode: Account creation requires Supabase setup. Check console for setup instructions.',
          name: 'DemoModeError'
        } as any
      }
    }
    
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            clinic_name: clinicName,
          },
        },
      })
      return { error }
    } catch (err: any) {
      return { 
        error: { 
          message: err.message || 'An error occurred during sign up',
          name: 'AuthError'
        } as any
      }
    }
  }

  const signOut = async () => {
    if (!isProductionMode) {
      return { error: null }
    }
    
    try {
      const { error } = await supabase.auth.signOut()
      return { error }
    } catch (err: any) {
      return { 
        error: { 
          message: err.message || 'An error occurred during sign out',
          name: 'AuthError'
        } as any
      }
    }
  }

  const value = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}