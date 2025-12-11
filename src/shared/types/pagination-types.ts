import type { Round } from './rounds-types'

export type Pagination = {
  limit: number
  nextCursor: string | null
  hasMore: boolean
}

export type RoundsResponse = {
  data: Round[]
  pagination: Pagination
}

