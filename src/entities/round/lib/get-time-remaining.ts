export const getTimeRemaining = (now: number, startTime: number, endTime: number): number => {
  if (now < startTime) {
    return Math.max(0, Math.floor((startTime - now) / 1000))
  } else if (now >= startTime && now < endTime) {
    return Math.max(0, Math.floor((endTime - now) / 1000))
  } else {
    return 0
  }
}
