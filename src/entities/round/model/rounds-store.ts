import { makeAutoObservable, reaction, runInAction } from 'mobx'
import { createRound, getRounds } from 'shared/api'
import type { GetRoundsParams, Pagination, Round, RoundsResponse } from 'shared/types'

export class RoundsStore {
  rounds: Round[] = []
  isLoading = false
  error: string | null = null
  pagination: Pagination | null = null
  isCreating = false
  timerInterval: ReturnType<typeof setInterval> | null = null

  get nearestFeatureTime(): number {
    const now = new Date().getTime()

    return this.rounds.reduce((min, round) => {
      const startTime = new Date(round.startTime).getTime()
      const endTime = new Date(round.endTime).getTime()

      let featureTime = Infinity

      if (startTime > now) {
        featureTime = startTime
      } else if (endTime > now) {
        featureTime = endTime
      }

      return Math.min(min, featureTime)
    }, Infinity)
  }

  constructor() {
    makeAutoObservable(this)

    reaction(
      () => this.nearestFeatureTime,
      () => {
        const now = new Date().getTime()

        if (this.nearestFeatureTime !== Infinity) {
          const refetchTime = this.nearestFeatureTime - now

          this.timerInterval = setTimeout(() => {
            this.fetchRounds({ limit: this.rounds.length })
            this.timerInterval = null
          }, refetchTime)
        }
      }
    )
  }

  fetchRounds = async (params?: GetRoundsParams, append = false) => {
    this.isLoading = true
    this.error = null

    try {
      const response: RoundsResponse = await getRounds(params)
      runInAction(() => {
        if (append) {
          this.rounds = [...this.rounds, ...response.data]
        } else {
          this.rounds = response.data
        }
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

  loadNextPage = async () => {
    if (this.pagination?.nextCursor && !this.isLoading) {
      await this.fetchRounds({ cursor: this.pagination.nextCursor }, true)
    }
  }

  createRound = async (): Promise<Round['id'] | null> => {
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

  dispose = () => {
    if (this.timerInterval) {
      clearTimeout(this.timerInterval)
      this.timerInterval = null
    }
    this.rounds = []
    this.pagination = null
    this.error = null
  }
}

export const roundsStore = new RoundsStore()
