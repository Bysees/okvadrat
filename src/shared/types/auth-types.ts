import { USER_ROLE } from '../constants'

export type UserRole = (typeof USER_ROLE)[keyof typeof USER_ROLE]

export type User = {
  username: string
  role: UserRole
}

export type LoginRequest = {
  username: string
  password: string
}

export type LoginResponse = {
  username: string
  role: UserRole
  token: string
}

export type LogoutResponse = {
  success: boolean
}
