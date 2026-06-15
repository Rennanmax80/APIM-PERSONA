'use client'

import Chip from '@mui/material/Chip'

interface Props {
  environment: string
}

export default function EnvironmentChip({
  environment,
}: Props) {

  const colors = {
    DEV: 'success',
    QA: 'info',
    HML: 'warning',
    PROD: 'error',
  } as const

  return (
    <Chip
      label={environment}
      color={
        colors[
          environment as keyof typeof colors
        ]
      }
      size="small"
    />
  )
}