import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { mongoService, isProductionMode } from '@/lib/mongodb'

// User interface for MongoDB
interface MongoUser {
  id: string;
  email?: string;
  name?: string;
  isLoggedIn: boolean;
}

interface AuthContextType {
  user: MongoUser | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signUp: (email: string, password: string, name: string, clinicName?: string) => Promise<{ error: any }>
  signOut: () => Promise<{ error: any }>
  resetPassword: (email: string) => Promise<{ error: any }>
  isAuthenticated: boolean
  isProduction: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function MongoAuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<MongoUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize authentication state
    const initAuth = async () => {
      try {
        const currentUser = mongoService.getCurrentUser()
        
        if (currentUser && typeof currentUser === 'object' && 'isLoggedIn' in currentUser) {
          setUser(currentUser as MongoUser)
        } else {
          setUser(null)
        }
      } catch (error) {
        console.warn('🔧 MongoDB Auth initialization:', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true)
      const result = await mongoService.loginUser(email, password)
      
      if (result.error) {
        return { error: result.error }
      }

      if (result.user) {
        const userData: MongoUser = {
          id: result.user.id,
          email: email,
          name: result.user.name || 'User',
          isLoggedIn: true
        }
        setUser(userData)
      }

      return { error: null }
    } catch (err: any) {
      return { 
        error: { 
          message: err.message || 'Sign in failed',
          name: 'AuthError'
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const signUp = async (email: string, password: string, name: string, clinicName?: string) => {
    try {
      setLoading(true)
      const result = await mongoService.registerUser(email, password, {
        fullName: name,
        clinicName: clinicName,
        email: email
      })
      
      if (result.error) {
        return { error: result.error }
      }

      if (result.user) {
        const userData: MongoUser = {
          id: result.user.id,
          email: email,
          name: name,
          isLoggedIn: true
        }
        setUser(userData)
      }

      return { error: null }
    } catch (err: any) {
      return { 
        error: { 
          message: err.message || 'Sign up failed',
          name: 'AuthError'
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      setLoading(true)
      const result = await mongoService.logoutUser()
      setUser(null)
      return { error: result.error }
    } catch (err: any) {
      return { 
        error: { 
          message: err.message || 'Sign out failed',
          name: 'AuthError'
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const resetPassword = async (email: string) => {
    try {
      const result = await mongoService.resetPassword(email)
      return { error: result.error }
    } catch (err: any) {
      return { 
        error: { 
          message: err.message || 'Password reset failed',
          name: 'AuthError'
        }
      }
    }
  }

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
    isAuthenticated: !!user && user.isLoggedIn,
    isProduction: isProductionMode
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useMongoAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useMongoAuth must be used within a MongoAuthProvider')
  }
  return context
}

// Export both for compatibility
export const useAuth = useMongoAuth
export const AuthProvider = MongoAuthProvider