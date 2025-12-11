import { Box, Card, CardContent, Link, Typography } from '@mui/material'
import { type FC } from 'react'
import { Link as RouterLink } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'
import type { Round } from 'shared/types'

type RoundCardProps = {
  round: Round
}

const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${day}.${month}.${year}, ${hours}:${minutes}:${seconds}`
}

const getRoundStatus = (round: Round): string => {
  const now = new Date()
  const startTime = new Date(round.startTime)
  const endTime = new Date(round.endTime)

  if (now < startTime) {
    return 'Запланирован'
  } else if (now >= startTime && now <= endTime) {
    return 'Активен'
  } else {
    return 'Завершен'
  }
}

export const RoundCardItem: FC<RoundCardProps> = ({ round }) => {
  const status = getRoundStatus(round)

  return (
    <Card
      sx={{
        mb: 2,
        '&:hover': {
          boxShadow: 4
        }
      }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Typography variant='body2' sx={{ mr: 1 }}>
            ●
          </Typography>
          <Typography variant='body1' component='span' sx={{ mr: 1 }}>
            Round ID:
          </Typography>
          <Link
            component={RouterLink}
            to={ROUTE_PATHS.ROUND_DETAIL(round.id)}
            sx={{
              textDecoration: 'none',
              color: 'primary.main',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}>
            {round.id}
          </Link>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant='body2' sx={{ mb: 0.5 }}>
            Start: {formatDateTime(round.startTime)}
          </Typography>
          <Typography variant='body2'>
            End: {formatDateTime(round.endTime)}
          </Typography>
        </Box>

        <Box
          sx={{
            borderTop: '1px solid',
            borderColor: 'divider',
            pt: 2,
            mt: 2
          }}>
          <Typography variant='body2'>
            Статус: {status}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

