import { Box, Button, Tab, Tabs, Typography } from '@mui/material'
import { useUser } from 'entities/auth'
import { ROUND_STATUS_INFO, RoundCardItem, roundListStore } from 'entities/round'
import { CreateRoundButton } from 'features/round'
import { observer } from 'mobx-react-lite'
import { type FC, useEffect } from 'react'
import { ROUND_STATUS, USER_ROLE } from 'shared/constants'
import type { RoundStatus } from 'shared/types'
import { PageLoader, RoleGuard } from 'shared/ui'

const RoundListPage: FC = observer(() => {
  const { user } = useUser()
  const {
    rounds,
    isLoading,
    error,
    fetchRounds,
    reset,
    pagination,
    loadNextPage,
    selectedStatus,
    setStatusFilter
  } = roundListStore

  useEffect(() => {
    fetchRounds()

    return () => {
      reset()
    }
  }, [])

  const handleTabChange = (_event: React.SyntheticEvent, newStatus: RoundStatus | null) => {
    setStatusFilter(newStatus)
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Tabs value={selectedStatus} onChange={handleTabChange} sx={{ minHeight: 'auto' }}>
          <Tab label='Все' value={null} />
          <Tab label={ROUND_STATUS_INFO[ROUND_STATUS.ACTIVE].label} value={ROUND_STATUS.ACTIVE} />
          <Tab
            label={ROUND_STATUS_INFO[ROUND_STATUS.COOLDOWN].label}
            value={ROUND_STATUS.COOLDOWN}
          />
          <Tab
            label={ROUND_STATUS_INFO[ROUND_STATUS.FINISHED].label}
            value={ROUND_STATUS.FINISHED}
          />
        </Tabs>
        <RoleGuard role={user?.role ?? null} allowedRoles={[USER_ROLE.ADMIN]}>
          <CreateRoundButton />
        </RoleGuard>
      </Box>
      {rounds.length === 0 && isLoading && <PageLoader />}
      {error && (
        <Box sx={{ p: 3 }}>
          <Typography color='error'>{error}</Typography>
        </Box>
      )}
      {rounds.length === 0 && !isLoading ? (
        <Box display='flex' justifyContent='center'>
          <Typography variant='h6'>Нет раундов с текущим статусом</Typography>
        </Box>
      ) : (
        <>
          {rounds.map((round) => (
            <Box key={round.id} sx={{ mb: 2 }}>
              <RoundCardItem round={round} />
            </Box>
          ))}
          {/* //* Тут конечно можно было бы сделать инфинити скролл с виртуализацией, но это надо повозиться */}
          {pagination?.hasMore && (
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
              <Button variant='contained' onClick={loadNextPage} disabled={isLoading}>
                {isLoading ? 'Загрузка...' : 'Загрузить еще'}
              </Button>
            </Box>
          )}
        </>
      )}
    </Box>
  )
})

export default RoundListPage
