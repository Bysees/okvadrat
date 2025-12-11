import { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import { type FC } from 'react'
import axios from 'axios'
import { useAuth } from '../app/auth-provider'

type LoginPageProps = {}

// TODO: Если пользователь уже авторизован, то перенаправляем на страницу rounds
const LoginPage: FC<LoginPageProps> = () => {
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    // TODO: Добавить checkMe на проверку актуальности токена
    try {
      await login({ username, password })
    } catch (err: unknown) {
      // TODO: Сделать нормальную обработку ошибок
      if (axios.isAxiosError(err)) {
        const errorMessage =
          err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          'Произошла ошибка при входе'
        setError(typeof errorMessage === 'string' ? errorMessage : 'Произошла ошибка при входе')
      } else if (err && typeof err === 'object' && 'message' in err) {
        setError(err.message as string)
      } else {
        setError('Произошла ошибка при входе')
      }
    } finally {
      setIsLoading(false)
    }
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
          disabled={isLoading}
        />

        <TextField
          label='Пароль'
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          fullWidth
          disabled={isLoading}
        />

        <Button type='submit' variant='contained' fullWidth disabled={isLoading} sx={{ mt: 2 }}>
          Войти
        </Button>

        <Box
          sx={{
            minHeight: '24px',
            display: 'flex',
            alignItems: 'start'
          }}>
          {error && (
            <Typography color='error' variant='body2'>
              йцуцйу йцуцй
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  )
}

export default LoginPage
