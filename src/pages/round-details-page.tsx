import { Box, CircularProgress, Typography } from '@mui/material'
import { RoundActive, RoundCooldown, RoundFinished, roundDetailsStore } from 'entities/round'
import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import { useParams } from 'react-router'
import { ROUND_STATUS } from 'shared/constants'
import { formatTime } from 'shared/lib'
import { GoosePicture } from 'shared/ui'

const RoundDetailsPage = observer(() => {
  const { id = '' } = useParams<{ id: string }>()

  const {
    fetchRoundDetails,
    reset,
    isDetailsLoading,
    detailsError,
    roundDetails,
    roundStatus,
    timeRemaining,
    tap,
    totalScore,
    winner
  } = roundDetailsStore

  const handleGooseClick = () => {
    tap(id)
  }

  useEffect(() => {
    fetchRoundDetails(id)

    return () => {
      reset()
    }
  }, [id])

  if (detailsError) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color='error'>{detailsError}</Typography>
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

      {isDetailsLoading ? (
        <CircularProgress />
      ) : (
        <>
          {roundStatus === ROUND_STATUS.COOLDOWN && (
            <RoundCooldown timeRemaining={formatTime(timeRemaining)} />
          )}

          {roundStatus === ROUND_STATUS.ACTIVE && (
            <RoundActive timeRemaining={formatTime(timeRemaining)} roundDetails={roundDetails} />
          )}

          {roundStatus === ROUND_STATUS.FINISHED && (
            <RoundFinished totalScore={totalScore} winner={winner} roundDetails={roundDetails} />
          )}
        </>
      )}
    </Box>
  )
})

export default RoundDetailsPage
