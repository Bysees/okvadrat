import type { Round } from './rounds'

/**
 * Информация о пагинации
 */
export type Pagination = {
  limit: number
  nextCursor: string | null
  hasMore: boolean
}

/**
 * Ответ со списком раундов и пагинацией
 */
export type RoundsResponse = {
  data: Round[]
  pagination: Pagination
}

