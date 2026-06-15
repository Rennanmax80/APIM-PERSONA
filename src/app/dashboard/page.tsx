
'use client'

import Typography from '@mui/material/Typography'

import AppShell from '@/src/components/layout/AppShell'
import DashboardCards from '@/src/components/dashboards/DashboardCards'

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">

      <Typography
        variant="h4"
        mb={4}
      >
        Dashboard
      </Typography>

      <DashboardCards />

    </AppShell>
  )
}

