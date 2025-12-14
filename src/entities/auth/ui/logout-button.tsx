import { Button } from '@mui/material'
import { authStore } from '../model/auth-store'

export const LogoutButton = () => {
  const { logout } = authStore

  const handleLogout = async () => {
    await logout()
  }

  return (
    <Button color='inherit' onClick={handleLogout}>
      Выход
    </Button>
  )
}
