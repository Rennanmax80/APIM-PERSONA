'use client'

import Chip from '@mui/material/Chip'

interface Props {
  status: string
}

export default function StatusChip({
  status,
}: Props) {
  return (
    <Chip
      label={status}
      color={
        status === 'Ativa'
          ? 'success'
          : 'error'
      }
      size="small"
    />
  )
}