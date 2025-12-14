import { Box, Typography } from '@mui/material'
import type { FC } from 'react'
import type { RoundDetails } from 'shared/types'

type RoundActiveProps = {
  timeRemaining: string
  roundDetails: RoundDetails
}

export const RoundActive: FC<RoundActiveProps> = ({ timeRemaining, roundDetails }) => {
  return (
    <Box sx={{ mb: 3, textAlign: 'center' }}>
      <Typography variant='h5' sx={{ mb: 2}}>
        Раунд активен!
      </Typography>
      <Typography variant='body1' sx={{ mb: 2 }}>
        До конца осталось: {timeRemaining}
      </Typography>
      <Typography variant='body1'>Мои очки: {roundDetails.myStats.score}</Typography>
    </Box>
  )
}
