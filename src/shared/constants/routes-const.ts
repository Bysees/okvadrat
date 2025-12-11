export const ROUTE_PATHS = {
  LOGIN: '/',
  ROUNDS: '/rounds',
  ROUND_DETAIL: (id: string) => `/rounds/${id}`,
} as const

