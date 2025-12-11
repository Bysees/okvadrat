export type RoundStatus = 'active' | 'cooldown' | 'finished'

export type Round = {
  id: string
  startTime: string
  endTime: string
  totalScore: number
  createdAt: string
}

export type TopStat = {
  taps: number
  score: number
  user: {
    username: string
  }
}

export type MyStat = {
  taps: number
  score: number
}

export type RoundDetails = {
  round: Round
  topStats: TopStat[]
  myStats: MyStat
}

export type TapResponse = {
  taps: number
  score: number
}

export type GetRoundsParams = {
  cursor?: string
  limit?: number
  status?: RoundStatus
}
