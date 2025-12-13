import { Box, Typography } from '@mui/material'
import type { FC } from 'react'

type RoundCooldownProps = {
  timeRemaining: string
}

export const RoundCooldown: FC<RoundCooldownProps> = ({ timeRemaining }) => {
  return (
    <Box sx={{ mb: 3, textAlign: 'center' }}>
      <Typography variant='h5' sx={{ mb: 2 }}>
        Раунд скоро начнется
      </Typography>
      <Typography variant='body1' sx={{ mb: 2 }}>
        До начала осталось: {timeRemaining}
      </Typography>
    </Box>
  )
}
