import { Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { PageLoader } from '../shared/ui'
import { ROUTE_CONFIG } from './route-config'

const App = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {ROUTE_CONFIG.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </Suspense>
  )
}

export default App
