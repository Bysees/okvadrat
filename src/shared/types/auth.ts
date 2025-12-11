import { USER_ROLE } from '../constants/roles'

/**
 * Пользователь системы
 */
export type User = {
  username: string
  role: USER_ROLE
}

/**
 * Запрос на вход/регистрацию
 */
export type LoginRequest = {
  username: string
  password: string
}

/**
 * Ответ на запрос входа/регистрации
 */
export type LoginResponse = {
  username: string
  role: USER_ROLE
  token: string
}

/**
 * Ответ на запрос выхода
 */
export type LogoutResponse = {
  success: boolean
}

