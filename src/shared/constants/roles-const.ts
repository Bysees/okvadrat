export const USER_ROLE = {
  SURVIVOR: 'SURVIVOR',
  NIKITA: 'NIKITA',
  ADMIN: 'ADMIN'
} as const

export type USER_ROLE = typeof USER_ROLE[keyof typeof USER_ROLE]