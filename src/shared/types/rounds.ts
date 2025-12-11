/**
 * Статус раунда
 */
export type RoundStatus = 'active' | 'cooldown' | 'finished'

/**
 * Раунд игры
 */
export type Round = {
  id: string
  startTime: string
  endTime: string
  totalScore: number
  createdAt: string
}

/**
 * Статистика пользователя в топе
 */
export type TopStat = {
  taps: number
  score: number
  user: {
    username: string
  }
}

/**
 * Статистика текущего пользователя
 */
export type MyStat = {
  taps: number
  score: number
}

/**
 * Детальная информация о раунде
 */
export type RoundDetails = {
  round: Round
  topStats: TopStat[]
  myStats: MyStat
}

/**
 * Ответ на запрос создания тапа
 */
export type TapResponse = {
  taps: number
  score: number
}

/**
 * Параметры запроса списка раундов
 */
export type GetRoundsParams = {
  cursor?: string
  limit?: number
  status?: RoundStatus
}
