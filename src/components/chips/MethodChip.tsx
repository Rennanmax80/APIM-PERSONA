'use client'

import Chip from '@mui/material/Chip'

interface Props {
  method: string
}

export default function MethodChip({
  method,
}: Props) {
  const colors = {
    GET: 'success',
    POST: 'primary',
    PATCH: 'warning',
    DELETE: 'error',
  } as const

  return (
    <Chip
      label={method}
      color={
        colors[
          method as keyof typeof colors
        ]
      }
      size="small"
    />
  )
}