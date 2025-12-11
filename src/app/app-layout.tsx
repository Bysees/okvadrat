import { Box, Container } from '@mui/material'
import { type FC, type PropsWithChildren } from 'react'
import { AppHeader } from './app-header'

type AppLayoutProps = {}

export const AppLayout: FC<PropsWithChildren<AppLayoutProps>> = ({
  children
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppHeader />
      <Container component="main" sx={{ flexGrow: 1, py: 3 }}>
        {children}
      </Container>
    </Box>
  )
}

