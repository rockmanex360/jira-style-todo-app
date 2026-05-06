import type { ReactNode } from 'react'
import Box from '@mui/material/Box'

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pl: 0,
          minWidth: 0,
          backgroundColor: '#F4F5F7',
        }}
      >
        {children}
      </Box>
    </Box>
  )
}
