import { ROUND_STATUS } from 'shared/constants'

export const ROUND_STATUS_INFO = {
  [ROUND_STATUS.ACTIVE]: {
    label: 'Активен',
    color: 'success'
  },
  [ROUND_STATUS.COOLDOWN]: {
    label: 'Запланирован',
    color: 'info'
  },
  [ROUND_STATUS.FINISHED]: {
    label: 'Завершен',
    color: 'default'
  }
} as const
