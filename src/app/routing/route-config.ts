import type { ComponentType } from 'react'
import { lazy } from 'react'
import { ROUTE_PATHS } from 'shared/constants'

const LoginPage = lazy(() => import('pages/login-page'))
const RoundDetailsPage = lazy(() => import('pages/round-details-page'))
const RoundListPage = lazy(() => import('pages/round-list-page'))

export type RouteConfig = {
  path: string
  Component: ComponentType
  isProtected?: boolean
}

export const ROUTE_CONFIG: RouteConfig[] = [
  {
    path: ROUTE_PATHS.LOGIN,
    Component: LoginPage,
    isProtected: false
  },
  {
    path: ROUTE_PATHS.ROUNDS,
    Component: RoundListPage,
    isProtected: true
  },
  {
    path: ROUTE_PATHS.ROUND_DETAIL(':id'),
    Component: RoundDetailsPage,
    isProtected: true
  }
]
