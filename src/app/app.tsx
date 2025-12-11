import { Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { AuthProvider, ProtectedRoute } from './auth-provider'
import { PageLoader } from 'shared/ui'
import { ROUTE_CONFIG } from './route-config'

const App = () => {
  return (
    <AuthProvider>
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

            return <Route key={path} path={path} element={element} />
          })}
        </Routes>
      </Suspense>
    </AuthProvider>
  )
}

export default App
