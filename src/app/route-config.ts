import type { ComponentType } from 'react'
import { lazy } from 'react'
import { ROUTE_PATHS } from '../shared/constants'

const LoginPage = lazy(() => import('../pages/login-page'))
const RoundPage = lazy(() => import('../pages/round-page'))
const RoundsPage = lazy(() => import('../pages/rounds-page'))

export type RouteConfig = {
  path: string
  Component: ComponentType
}

export const ROUTE_CONFIG: RouteConfig[] = [
  {
    path: ROUTE_PATHS.LOGIN,
    Component: LoginPage
  },
  {
    path: ROUTE_PATHS.ROUNDS,
    Component: RoundsPage
  },
  {
    path: ROUTE_PATHS.ROUND_DETAIL(':id'),
    Component: RoundPage
  }
]
