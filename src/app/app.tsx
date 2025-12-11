import { Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { PageLoader } from 'shared/ui'
import { AppLayout } from './app-layout'
import { AuthProvider, ProtectedRoute, useAuth } from './auth-provider'
import { ROUTE_CONFIG } from './route-config'

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {ROUTE_CONFIG.map(({ path, Component, isProtected }) => {
          const element = isProtected ? (
            <ProtectedRoute>
              <Component />
            </ProtectedRoute>
          ) : (
            <Component />
          )

          return <Route key={path} path={path} element={<AppLayout>{element}</AppLayout>} />
        })}
      </Routes>
    </Suspense>
  )
}

const AppContent = () => {
  const { isLoading } = useAuth()

  if (isLoading) {
    return <PageLoader />
  }

  return <AppRoutes />
}

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
