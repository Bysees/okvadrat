import { Box, Container } from '@mui/material'
import { type FC, type PropsWithChildren } from 'react'

type LayoutProps = {
  header?: React.ReactNode
}

export const AppLayout: FC<PropsWithChildren<LayoutProps>> = ({ header, children }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {header}
      <Container component='main' sx={{ flexGrow: 1, py: 3 }}>
        {children}
      </Container>
    </Box>
  )
}
