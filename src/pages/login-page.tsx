import { Box, Button, TextField, Typography } from '@mui/material'
import { authStore } from 'entities/auth'
import { observer } from 'mobx-react-lite'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'

const LoginPage = observer(() => {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await authStore.login({ username, password })
    navigate(ROUTE_PATHS.ROUNDS)
  }

  if (authStore.user) {
    return <Navigate to={ROUTE_PATHS.ROUNDS} replace />
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 'calc(100vh - 200px)',
        width: '100%'
      }}>
      <Box
        component='form'
        onSubmit={handleSubmit}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          p: 4,
          width: '100%',
          maxWidth: 400,
          display: 'flex',
          flexDirection: 'column',
          gap: 3
        }}>
        <TextField
          label='Имя пользователя'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          fullWidth
          disabled={authStore.isLoginLoading}
        />

        <TextField
          label='Пароль'
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          fullWidth
          disabled={authStore.isLoginLoading}
        />

        <Button
          type='submit'
          variant='contained'
          fullWidth
          disabled={authStore.isLoginLoading}
          sx={{ mt: 2 }}>
          Войти
        </Button>

        <Box
          sx={{
            minHeight: '24px',
            display: 'flex',
            alignItems: 'start'
          }}>
          {authStore.loginError && (
            <Typography color='error' variant='body2'>
              {authStore.loginError}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  )
})

export default LoginPage
