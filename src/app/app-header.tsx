import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import { authStore, useUser } from 'entities/auth'
import { observer } from 'mobx-react-lite'
import { useLocation, useNavigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'
import { GoosePicture } from 'shared/ui'

export const AppHeader = observer(() => {
  const { user } = useUser()
  const { logout } = authStore
  const navigate = useNavigate()
  const location = useLocation()
  const isHomePage = location.pathname === ROUTE_PATHS.ROUNDS

  const handleLogout = async () => {
    await logout()
  }

  const handleLogoClick = () => {
    if (!isHomePage) {
      navigate(ROUTE_PATHS.ROUNDS)
    }
  }

  return (
    <AppBar sx={{ height: 70, justifyContent: 'center' }} position='static'>
      <Toolbar>
        <Box sx={{ flexGrow: 1 }}>
          {isHomePage ? (
            <GoosePicture isActive handleGooseClick={handleLogoClick} width={70} />
          ) : (
            <Typography
              variant='button'
              component='div'
              sx={{ cursor: 'pointer' }}
              onClick={handleLogoClick}>
              На главную
            </Typography>
          )}
        </Box>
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
