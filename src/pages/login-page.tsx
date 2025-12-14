import { Box, Button, TextField, Typography } from '@mui/material'
import { authStore } from 'entities/auth'
import { observer } from 'mobx-react-lite'
import { useState } from 'react'
import { Navigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'

const LoginPage = observer(() => {
  const { login, user, loginError, isLoginLoading } = authStore
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login({ username, password })
  }

  if (user && !loginError) {
    return <Navigate to={ROUTE_PATHS.ROUNDS} replace />
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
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
          gap: 3,
          height: 330
        }}>
        <TextField
          label='Имя пользователя'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          fullWidth
          disabled={isLoginLoading}
        />

        <TextField
          label='Пароль'
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          fullWidth
          disabled={isLoginLoading}
        />

        <Button
          type='submit'
          variant='contained'
          fullWidth
          disabled={isLoginLoading}
          sx={{ mt: 2 }}>
          Войти
        </Button>

        {loginError && (
          <Typography color='error' variant='body2'>
            {loginError}
          </Typography>
        )}
      </Box>
    </Box>
  )
})

export default LoginPage
