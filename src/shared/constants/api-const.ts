export const API_VERSION = 'api/v1'

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    ME: '/auth/me',
    LOGOUT: '/auth/logout'
  },
  ROUNDS: {
    LIST: '/rounds',
    CREATE: '/rounds',
    DETAIL: (id: string) => `/rounds/${id}`,
    TAP: (id: string) => `/rounds/${id}/tap`
  }
} as const
