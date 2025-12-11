import { USER_ROLE } from '../constants/roles-const'

export type User = {
  username: string
  role: USER_ROLE
}

export type LoginRequest = {
  username: string
  password: string
}

export type LoginResponse = {
  username: string
  role: USER_ROLE
  token: string
}

export type LogoutResponse = {
  success: boolean
}

