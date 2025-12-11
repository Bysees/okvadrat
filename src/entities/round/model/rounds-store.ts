import { makeAutoObservable, runInAction } from 'mobx'
import { createRound, getRounds } from 'shared/api'
import type { GetRoundsParams, Pagination, Round, RoundsResponse } from 'shared/types'

export class RoundsStore {
  rounds: Round[] = []
  isLoading = false
  error: string | null = null
  pagination: Pagination | null = null
  isCreating = false

  constructor() {
    makeAutoObservable(this)
  }

  fetchRounds = async (params?: GetRoundsParams) => {
    this.isLoading = true
    this.error = null

    try {
      const response: RoundsResponse = await getRounds(params)
      runInAction(() => {
        this.rounds = response.data
        this.pagination = response.pagination
        this.isLoading = false
      })
    } catch (error) {
      runInAction(() => {
        this.error = error instanceof Error ? error.message : 'Ошибка при загрузке rounds'
        this.isLoading = false
      })
    }
  }

  createRound = async (): Promise<Round['id'] | null> => {
    this.isCreating = true
    this.error = null

    try {
      const round: Round = await createRound()
      await new Promise((resolve) => setTimeout(resolve, 2000))

      runInAction(() => {
        this.isCreating = false
      })

      return round.id
    } catch (error) {
      runInAction(() => {
        this.error = error instanceof Error ? error.message : 'Ошибка при создании round'
        this.isCreating = false
      })
      return null
    }
  }
}

export const roundsStore = new RoundsStore()
