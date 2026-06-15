'use client'

import {
  Paper,
  Typography
} from '@mui/material'

interface Props {
  title: string
  value: string
}

export default function KpiCard({
  title,
  value,
}: Props) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRadius: 3,
        height: '100%',
      }}
    >
      <Typography
        color="text.secondary"
        variant="body2"
      >
        {title}
      </Typography>

      <Typography
        variant="h4"
        fontWeight={700}
        mt={1}
      >
        {value}
      </Typography>
    </Paper>
  )
}
