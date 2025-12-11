import type { FC, PropsWithChildren } from 'react'
import { Navigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'
import { PageLoader } from 'shared/ui'
import { useAuth } from './auth-context'

export const ProtectedRoute: FC<PropsWithChildren> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <PageLoader />
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.LOGIN} replace />
  }

  return <>{children}</>
}
