import { Box, Typography } from '@mui/material'
import { RoundCardItem, roundsStore } from 'entities/round'
import { CreateRoundButton } from 'features/round'
import { observer } from 'mobx-react-lite'
import { type FC, useEffect } from 'react'
import { PageLoader } from 'shared/ui'

const RoundsPage: FC = observer(() => {
  const { rounds, isLoading, error, fetchRounds, dispose } = roundsStore

  useEffect(() => {
    fetchRounds()

    return () => {
      dispose()
    }
  }, [])

  if (rounds.length === 0 && isLoading) {
    return <PageLoader />
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color='error'>Ошибка: {error}</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        {/* TODO: Добавить RoleGuard обёртку над кнопкой */}
        <CreateRoundButton />
      </Box>
      {rounds.length === 0 ? (
        <Typography>Нет доступных rounds</Typography>
      ) : (
        rounds.map((round) => <RoundCardItem key={round.id} round={round} />)
      )}
    </Box>
  )
})

export default RoundsPage
