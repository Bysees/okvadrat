import { API_ENDPOINTS } from '../constants/api-const'
import type { GetRoundsParams, Round, RoundDetails, RoundsResponse, TapResponse } from '../types'
import { http } from './http'

export const getRounds = async (params?: GetRoundsParams): Promise<RoundsResponse> => {
  const response = await http.get<RoundsResponse>(API_ENDPOINTS.ROUNDS.LIST, { params })
  return response.data
}

export const createRound = async (): Promise<Round> => {
  const response = await http.post<Round>(API_ENDPOINTS.ROUNDS.CREATE)
  return response.data
}

export const getRoundDetails = async (id: string): Promise<RoundDetails> => {
  const response = await http.get<RoundDetails>(API_ENDPOINTS.ROUNDS.DETAIL(id))
  return response.data
}

export const tap = async (id: string): Promise<TapResponse> => {
  const response = await http.post<TapResponse>(API_ENDPOINTS.ROUNDS.TAP(id))
  return response.data
}
