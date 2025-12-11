import { API_ENDPOINTS } from '../constants/api-const'
import type { LoginRequest, LoginResponse, LogoutResponse, User } from '../types'
import { http } from './http'

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await http.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, data)
  return response.data
}

export const checkAuth = async (): Promise<User> => {
  const response = await http.get<User>(API_ENDPOINTS.AUTH.ME)
  return response.data
}

export const logout = async (): Promise<LogoutResponse> => {
  const response = await http.post<LogoutResponse>(API_ENDPOINTS.AUTH.LOGOUT)
  return response.data
}
