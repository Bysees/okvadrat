import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import { type FC } from 'react'
import { useNavigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'
import { useAuth } from './auth-provider'

export const AppHeader: FC = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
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
        {isAuthenticated && user && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant='body1'>
              {user.username} ({user.role})
            </Typography>
            <Button color='inherit' onClick={handleLogout}>
              Выход
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  )
}
