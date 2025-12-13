import { Box, Card, CardContent, Chip, Link, Typography } from '@mui/material'
import { type FC } from 'react'
import { Link as RouterLink } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'
import type { Round } from 'shared/types'
import { ROUND_STATUS_INFO } from '../constants/round-status-info'
import { getRoundStatus } from '../lib/get-round-status'
import { formatDateTime } from 'shared/lib/format-date-time'

type RoundCardProps = {
  round: Round
}

export const RoundCardItem: FC<RoundCardProps> = ({ round }) => {
  const status = getRoundStatus(
    new Date().getTime(),
    new Date(round.startTime).getTime(),
    new Date(round.endTime).getTime()
  )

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

        <Box sx={{ mb: 2, width: 200 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant='body2' sx={{ mb: 0.5 }}>
              Начало:
            </Typography>
            <Typography variant='body2'>{formatDateTime(round.startTime)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant='body2' sx={{ mb: 0.5 }}>
              Конец:
            </Typography>
            <Typography variant='body2'>{formatDateTime(round.endTime)}</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: '1px solid',
            borderColor: 'divider',
            pt: 2,
            mt: 2
          }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Typography variant='body2'>Статус:</Typography>
            <Chip
              label={ROUND_STATUS_INFO[status].label}
              color={ROUND_STATUS_INFO[status].color}
              size='small'
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}
