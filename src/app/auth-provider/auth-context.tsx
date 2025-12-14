import {
  createContext,
  useContext,
  useEffect,
  useState,
  type FC,
  type PropsWithChildren
} from 'react'
import { useNavigate } from 'react-router'
import { checkAuth, login as loginApi, logout as logoutApi } from 'shared/api'
import { ROUTE_PATHS } from 'shared/constants'
import type { LoginRequest, User } from 'shared/types'

type AuthContextType = {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (data: LoginRequest) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const initAuth = async () => {
      try {
        const userData = await checkAuth()
        setUser(userData)
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async (data: LoginRequest) => {
    const response = await loginApi(data)
    await checkAuth()
    setUser({ username: response.username, role: response.role })
    navigate(ROUTE_PATHS.ROUNDS)
  }

  const logout = async () => {
    try {
      await logoutApi()
    } finally {
      setUser(null)
      navigate(ROUTE_PATHS.LOGIN)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout
      }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
