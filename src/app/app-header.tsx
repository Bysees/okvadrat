import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import { authStore, useUser } from 'entities/auth'
import { observer } from 'mobx-react-lite'
import { useNavigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'

export const AppHeader = observer(() => {
  const { user } = useUser()
  const navigate = useNavigate()

  const handleLogout = async () => {
    authStore.logout()
  }

  const handleLogoClick = () => {
    navigate(ROUTE_PATHS.ROUNDS)
  }

  return (
    <AppBar position='static'>
      <Toolbar>
        <Typography
          variant='h6'
          component='div'
          sx={{ flexGrow: 1, cursor: 'pointer' }}
          onClick={handleLogoClick}>
          Guss
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant='body1'>
            {user.username} ({user.role})
          </Typography>
          <Button color='inherit' onClick={handleLogout}>
            Выход
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
})
