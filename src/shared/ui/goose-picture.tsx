import { Box } from '@mui/material'
import type { FC } from 'react'

type GoosePictureProps = {
  isActive: boolean
  handleGooseClick: () => void
}

export const GoosePicture: FC<GoosePictureProps> = ({ isActive, handleGooseClick }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        mb: 3,
        cursor: isActive ? 'pointer' : 'default',
        opacity: isActive ? 1 : 0.5,
        transition: 'transform 0.1s ease-in-out',
        width: 300,
        height: 300,
        '&:hover': isActive
          ? {
              transform: 'scale(1.05)'
            }
          : {},
        '&:active': isActive
          ? {
              transform: 'scale(0.95)'
            }
          : {}
      }}>
      <img
        src='/guss.svg'
        alt='Гусь'
        draggable={false}
        onClick={handleGooseClick}
        style={{
          maxWidth: 300,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          userSelect: 'none',
          pointerEvents: isActive ? 'auto' : 'none'
        }}
      />
    </Box>
  )
}
