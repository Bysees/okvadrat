import { makeAutoObservable, runInAction } from 'mobx'
import { createRound } from 'shared/api'
import type { Round } from 'shared/types'

class CreateRoundStore {
  isCreating = false
  error: string | null = null

  constructor() {
    makeAutoObservable(this)
  }

  createRound = async () => {
    this.isCreating = true
    this.error = null

    try {
      const round: Round = await createRound()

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

export const createRoundStore = new CreateRoundStore()
