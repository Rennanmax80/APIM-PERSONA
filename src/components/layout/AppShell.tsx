'use client'

import { Box } from '@mui/material'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

interface Props {
  title: string
  children: React.ReactNode
}

export default function AppShell({
  title,
  children,
}: Props) {
  return (
    <>
      <Sidebar />
      <Navbar />

      <Box
        sx={{
          ml: '250px',
          mt: '80px',
          p: 4,
          backgroundColor: '#F5F7FA',
          minHeight: '100vh',
        }}
      >
        {children}
      </Box>
    </>
  )
}