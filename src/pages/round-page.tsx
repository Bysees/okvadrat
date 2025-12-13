import { Box, Typography } from '@mui/material'
import { RoundActive, RoundCooldown, RoundFinished, roundStore } from 'entities/round'
import { observer } from 'mobx-react-lite'
import { type FC, useEffect } from 'react'
import { useParams } from 'react-router'
import { ROUND_STATUS } from 'shared/constants'
import { formatTime } from 'shared/lib'
import { GoosePicture, PageLoader } from 'shared/ui'

const RoundPage: FC = observer(() => {
  const { id = '' } = useParams<{ id: string }>()

  const {
    fetchRoundDetails,
    dispose,
    isDetailsLoading,
    detailsError,
    roundDetails,
    roundStatus,
    timeRemaining,
    tap,
    totalScore,
    winner
  } = roundStore

  const handleGooseClick = () => {
    tap(id)
  }

  useEffect(() => {
    fetchRoundDetails(id)

    return () => {
      dispose()
    }
  }, [id])

  if (isDetailsLoading) {
    return <PageLoader />
  }

  if (detailsError) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color='error'>Ошибка: {detailsError}</Typography>
      </Box>
    )
  }

  if (!roundDetails) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Раунд не найден</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <GoosePicture
        isActive={roundStatus === ROUND_STATUS.ACTIVE}
        handleGooseClick={handleGooseClick}
      />

      {roundStatus === ROUND_STATUS.COOLDOWN && (
        <RoundCooldown timeRemaining={formatTime(timeRemaining)} />
      )}

      {roundStatus === ROUND_STATUS.ACTIVE && (
        <RoundActive timeRemaining={formatTime(timeRemaining)} roundDetails={roundDetails} />
      )}

      {roundStatus === ROUND_STATUS.FINISHED && (
        <RoundFinished totalScore={totalScore} winner={winner} roundDetails={roundDetails} />
      )}
    </Box>
  )
})

export default RoundPage
