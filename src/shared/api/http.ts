import axios from 'axios'
import { API_BASE_URL } from '../constants/api-const'
import { getAuthToken } from '../../app/auth-provider' // TODO: Переделать

export const http = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

http.interceptors.request.use((config) => {
  const token = getAuthToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})
