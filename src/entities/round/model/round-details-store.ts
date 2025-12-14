import { isAxiosError } from 'axios'
import { makeAutoObservable, reaction, runInAction } from 'mobx'
import { getRoundDetails, tap } from 'shared/api'
import { ROUND_STATUS } from 'shared/constants'
import type { RoundDetails, RoundStatus, TapResponse, TopStat } from 'shared/types'
import { getRoundStatus } from '../lib/get-round-status'
import { getTimeRemaining } from '../lib/get-time-remaining'

export class RoundDetailsStore {
  roundDetails: RoundDetails | null = null
  isDetailsLoading = false
  detailsError: string | null = null
  tapError: string | null = null
  timeRemaining: number = 0
  roundStatus: RoundStatus | null = null
  private timerInterval: ReturnType<typeof setInterval> | null = null

  get totalScore(): number {
    return this.roundDetails?.topStats?.reduce((sum, stat) => sum + stat.score, 0) || 0
  }

  get winner(): TopStat | null {
    if (!this.roundDetails || this.roundDetails.topStats.length === 0) {
      return null
    }

    return this.roundDetails.topStats.reduce((prev, current) =>
      current.score > prev.score ? current : prev
    )
  }

  constructor() {
    makeAutoObservable(this)

    reaction(
      () => this.roundStatus,
      (status, prevStatus) => {
        if (status === ROUND_STATUS.COOLDOWN || status === ROUND_STATUS.ACTIVE) {
          this.stopUpdateTimer()
          this.startUpdateTimer()
        }

        if (prevStatus === ROUND_STATUS.ACTIVE && status === ROUND_STATUS.FINISHED) {
          if (this.roundDetails?.round.id) {
            this.fetchRoundDetails(this.roundDetails.round.id)
            this.stopUpdateTimer()
          }
        }
      }
    )
  }

  fetchRoundDetails = async (id: string) => {
    this.isDetailsLoading = true
    this.detailsError = null

    try {
      const details = await getRoundDetails(id)

      runInAction(() => {
        this.roundDetails = details
        this.updateRoundState()
      })
    } catch (error) {
      runInAction(() => {
        this.detailsError = isAxiosError(error)
          ? error.response?.data.message
          : 'Ошибка получения деталей раунда'
      })
    } finally {
      runInAction(() => {
        this.isDetailsLoading = false
      })
    }
  }

  tap = async (id: string) => {
    if (this.roundStatus !== ROUND_STATUS.ACTIVE) {
      return
    }

    try {
      const response: TapResponse = await tap(id)
      runInAction(() => {
        if (this.roundDetails) {
          this.roundDetails.myStats = {
            taps: response.taps,
            score: response.score
          }
        }
      })
    } catch (error) {
      runInAction(() => {
        this.tapError = isAxiosError(error)
          ? error.response?.data.message
          : 'Ошибка при увеличении счета'
      })
    }
  }

  updateRoundState = () => {
    if (!this.roundDetails) {
      return
    }

    const now = new Date().getTime()
    const startTime = new Date(this.roundDetails.round.startTime).getTime()
    const endTime = new Date(this.roundDetails.round.endTime).getTime()

    this.roundStatus = getRoundStatus(now, startTime, endTime)
    this.timeRemaining = getTimeRemaining(now, startTime, endTime)
  }

  startUpdateTimer = () => {
    this.timerInterval = setInterval(() => {
      this.updateRoundState()
    }, 1000)
  }

  stopUpdateTimer = () => {
    if (this.timerInterval) {
      clearInterval(this.timerInterval)
      this.timerInterval = null
    }
  }

  reset = () => {
    this.stopUpdateTimer()
    this.roundStatus = null
  }
}

export const roundDetailsStore = new RoundDetailsStore()
