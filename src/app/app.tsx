import { authStore, ProtectedRoute, UserProvider } from 'entities/auth'
import { observer } from 'mobx-react-lite'
import { Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router'
import { PageLoader } from 'shared/ui'
import { AppHeader } from './app-header'
import { AppLayout } from './app-layout'
import { ROUTE_CONFIG } from './routing/route-config'

const App = observer(() => {
  const { checkAuth, isCheckAuthLoading } = authStore

  useEffect(() => {
    checkAuth()
  }, [])

  if (isCheckAuthLoading) {
    return <PageLoader />
  }

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {ROUTE_CONFIG.map(({ path, Component, isProtected }) => {
          const element = isProtected ? (
            <ProtectedRoute>
              <UserProvider>
                <AppLayout header={<AppHeader />}>
                  <Component />
                </AppLayout>
              </UserProvider>
            </ProtectedRoute>
          ) : (
            <Component />
          )

          return <Route key={path} path={path} element={element} />
        })}
      </Routes>
    </Suspense>
  )
})

export default App
