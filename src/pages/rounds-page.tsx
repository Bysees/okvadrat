import { Box, Typography } from '@mui/material'
import { RoundCardItem, roundsStore } from 'entities/round'
import { CreateRoundButton } from 'features/round'
import { observer } from 'mobx-react-lite'
import { type FC, useEffect } from 'react'
import { PageLoader } from 'shared/ui'

const RoundsPage: FC = observer(() => {
  useEffect(() => {
    roundsStore.fetchRounds()
  }, [])

  if (roundsStore.isLoading) {
    return <PageLoader />
  }

  if (roundsStore.error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color='error'>Ошибка: {roundsStore.error}</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>

        {/* TODO: Добавить RoleGuard обёртку над кнопкой */}
        <CreateRoundButton />
      </Box>
      {roundsStore.rounds.length === 0 ? (
        <Typography>Нет доступных rounds</Typography>
      ) : (
        roundsStore.rounds.map((round) => <RoundCardItem key={round.id} round={round} />)
      )}
    </Box>
  )
})

export default RoundsPage
