'use client'

import Button from '@mui/material/Button'

export default function ActionButtons() {
  return (
    <>
      <Button
        size="small"
        variant="outlined"
        sx={{ mr: 1 }}
      >
        Editar
      </Button>

      <Button
        size="small"
        color="error"
        variant="outlined"
      >
        Excluir
      </Button>
    </>
  )
}