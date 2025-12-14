import { Typography } from '@mui/material'
import { useUser } from '../model/user-context'

export const UserInfo = () => {
  const { user } = useUser()

  return (
    <Typography variant='body1'>
      {user.username} ({user.role})
    </Typography>
  )
}
