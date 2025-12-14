import { authStore } from 'entities/auth'
import { observer } from 'mobx-react-lite'
import { createContext, useContext, type FC, type PropsWithChildren } from 'react'
import { Navigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'
import type { User } from 'shared/types'

type UserContextType = {
  user: User
}

const UserContext = createContext<UserContextType | null>(null)

export const UserProvider: FC<PropsWithChildren> = observer(({ children }) => {
  const { isAuthenticated, user } = authStore

  if (!isAuthenticated || !user) {
    return <Navigate to={ROUTE_PATHS.LOGIN} replace />
  }

  return <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>
})

export const useUser = () => {
  const context = useContext(UserContext)

  if (context === null) {
    throw new Error('useUser must be used within an UserProvider')
  }

  return context
}
