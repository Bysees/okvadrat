import { Box, Typography } from '@mui/material'
import { RoundCardItem, roundsStore } from 'entities/round'
import { CreateRoundButton } from 'features/round'
import { observer } from 'mobx-react-lite'
import { type FC, useEffect } from 'react'
import { USER_ROLE } from 'shared/constants'
import { PageLoader, RoleGuard } from 'shared/ui'
import { useAuth } from '../app/auth-provider'

const RoundsPage: FC = observer(() => {
  const { user } = useAuth()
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
        <RoleGuard role={user?.role ?? null} allowedRoles={[USER_ROLE.ADMIN]}>
          <CreateRoundButton />
        </RoleGuard>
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
