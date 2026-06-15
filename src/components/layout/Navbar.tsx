'use client'

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  TextField,
  Avatar
} from '@mui/material'

import EnvironmentSelector from '@/src/components/EnvironmentSelector'

export default function Navbar() {
  return (
    <AppBar
      position="fixed"
      sx={{
        ml: '250px',
        width: 'calc(100% - 250px)',
        bgcolor: '#FFF',
        color: '#000',
        boxShadow: 1,
      }}
    >
      <Toolbar>
        <EnvironmentSelector />
        
        <Box sx={{ flexGrow: 1 }} />

        <TextField
          size="small"
          placeholder="Buscar..."
          sx={{
            width: 300,
            mr: 3,
          }}
        />

        <Avatar>
          A
        </Avatar>


        <Typography ml={2}>
          Admin
        </Typography>
      </Toolbar>
    </AppBar>
  )
}