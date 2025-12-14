import { isAxiosError } from 'axios'
import { makeAutoObservable, runInAction } from 'mobx'
import { checkAuth, login, logout } from 'shared/api'
import type { LoginRequest, User } from 'shared/types'

class AuthStore {
  user: User | null = null
  isLoginLoading = false
  loginError: string | null = null

  isCheckAuthLoading = true
  authError: string | null = null
  isAuthenticated = false

  constructor() {
    makeAutoObservable(this)
  }

  login = async (data: LoginRequest) => {
    this.isLoginLoading = true
    this.loginError = null
    try {
      const user = await login(data)
      runInAction(() => {
        this.user = user
        this.isAuthenticated = true
      })
    } catch (error) {
      runInAction(() => {
        this.loginError = isAxiosError(error) ? error.response?.data.message : 'Ошибка при входе'
      })
    } finally {
      runInAction(() => {
        this.isLoginLoading = false
      })
    }
  }

  checkAuth = async () => {
    this.isCheckAuthLoading = true
    this.authError = null
    try {
      const user = await checkAuth()
      runInAction(() => {
        this.user = user
        this.isAuthenticated = true
      })
    } catch (error) {
      runInAction(() => {
        this.authError = isAxiosError(error) ? error.response?.data.message : 'Ошибка авторизации'
      })
    } finally {
      runInAction(() => {
        this.isCheckAuthLoading = false
      })
    }
  }

  logout = async () => {
    await logout()
    this.user = null
  }
}

export const authStore = new AuthStore()
