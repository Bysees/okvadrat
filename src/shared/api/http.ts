import axios from 'axios'
import { API_VERSION, ROUTE_PATHS } from '../constants'

export const http = axios.create({
  baseURL: `/proxy/${API_VERSION}`,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
})

http.interceptors.response.use(
  (config) => config,
  (error) => {
    const loginUrl = window.location.origin + ROUTE_PATHS.LOGIN
    const currentUrl = window.location.href

    if (error.response.status === 401 && currentUrl !== loginUrl) {
      window.location.href = loginUrl
      return Promise.reject(error)
    }
  }
)
