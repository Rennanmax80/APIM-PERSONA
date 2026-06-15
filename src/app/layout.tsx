'use client'

import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

import theme from '@/src/theme/theme'

import {
  EnvironmentProvider
} from '@/src/context/EnvironmentContext'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>

        <EnvironmentProvider>

          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>

        </EnvironmentProvider>

      </body>
    </html>
  )
}