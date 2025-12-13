import { ROUND_STATUS } from "shared/constants"
import type { RoundStatus } from "shared/types"

export const getRoundStatus = (now: number, startTime: number, endTime: number): RoundStatus => {
  if (now < startTime) {
    return ROUND_STATUS.COOLDOWN
  } else if (now >= startTime && now < endTime) {
    return ROUND_STATUS.ACTIVE
  } else {
    return ROUND_STATUS.FINISHED
  }
}