'use client'

import Link from 'next/link'
import {
  Box,
  Button,
  Typography,
  Paper
} from '@mui/material'

export default function LoginPage() {
  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#F5F7FA',
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: 6,
          width: 400,
          textAlign: 'center',
        }}
      >
        <Typography variant="h4" mb={3}>
          Integrator
        </Typography>

        <Typography color="text.secondary" mb={4}>
          Gateway de Integrações
        </Typography>

        <Button
          component={Link}
          href="/dashboard"
          variant="contained"
          fullWidth
          size="large"
        >
          Entrar
        </Button>
      </Paper>
    </Box>
  )
}