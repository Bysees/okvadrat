import type { FC, PropsWithChildren } from 'react'
import { Navigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'
import { authStore } from '../model/auth-store'
import { observer } from 'mobx-react-lite'

export const ProtectedRoute: FC<PropsWithChildren> = observer(({ children }) => {
  if (!authStore.isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.LOGIN} replace />
  }

  return <>{children}</>
})
