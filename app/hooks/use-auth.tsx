"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import {
  login as loginApi,
  logout as logoutApi,
  getCurrentUser,
  refreshToken,
  type User,
  isTokenExpired,
} from "@/lib/auth-service"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refreshAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Check if user is authenticated on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem("accessToken")

        if (!token) {
          setIsLoading(false)
          return
        }

        // Check if token is expired
        if (isTokenExpired(token)) {
          try {
            // Try to refresh the token
            await refreshAuth()
          } catch (error) {
            // If refresh fails, clear auth state
            setUser(null)
            setIsLoading(false)
          }
        } else {
          // Token is valid, get user info
          const userData = await getCurrentUser()
          setUser(userData)
          setIsLoading(false)
        }
      } catch (error) {
        console.error("Auth initialization error:", error)
        setUser(null)
        setIsLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      await loginApi(email, password)

      // Get user data
      const userData = await getCurrentUser()
      setUser(userData)
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    setIsLoading(true)
    try {
      await logoutApi()
      setUser(null)
      router.push("/login")
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const refreshAuth = async () => {
    setIsLoading(true)
    try {
      await refreshToken()
      const userData = await getCurrentUser()
      setUser(userData)
    } catch (error) {
      console.error("Token refresh error:", error)
      setUser(null)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        refreshAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
