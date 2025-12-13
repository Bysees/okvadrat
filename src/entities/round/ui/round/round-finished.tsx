import { Box, Typography } from '@mui/material'
import type { FC } from 'react'
import type { RoundDetails, TopStat } from 'shared/types'

type RoundFinishedProps = {
  totalScore: number
  winner: TopStat | null
  roundDetails: RoundDetails
}

export const RoundFinished: FC<RoundFinishedProps> = ({ totalScore, winner, roundDetails }) => {
  const winnerName = winner?.user.username || 'нет'
  const winnerScore = winner?.score || 0

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant='h5' sx={{ mb: 3, textAlign: 'center' }}>
        Результаты раунда
      </Typography>
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          p: 2
        }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4, mb: 2 }}>
          <Typography variant='body1'>Всего:</Typography>
          <Typography variant='body1'>{totalScore}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4, mb: 2 }}>
          <Typography variant='body1'>Победитель - {winnerName}:</Typography>
          <Typography variant='body1'>{winnerScore}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
          <Typography variant='body1'>Мои очки:</Typography>
          <Typography variant='body1'>{roundDetails.myStats.score}</Typography>
        </Box>
      </Box>
    </Box>
  )
}
