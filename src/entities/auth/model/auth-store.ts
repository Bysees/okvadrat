import { isAxiosError } from 'axios'
import { makeAutoObservable, runInAction } from 'mobx'
import { checkAuth, login, logout } from 'shared/api'
import type { LoginRequest, User } from 'shared/types'

class AuthStore {
  user: User | null = null
  isLoginLoading = false
  loginError: string | null = null

  isCheckAuthLoading = false
  authError: string | null = null

  get isAuthenticated() {
    return !!this.user
  }

  constructor() {
    makeAutoObservable(this)
  }

  async login(data: LoginRequest) {
    this.isLoginLoading = true
    try {
      const user = await login(data)
      runInAction(() => {
        this.user = user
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

  async checkAuth() {
    this.isCheckAuthLoading = true
    try {
      const user = await checkAuth()
      runInAction(() => {
        this.user = user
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

  async logout() {
    await logout()
    this.user = null
  }
}

export const authStore = new AuthStore()
