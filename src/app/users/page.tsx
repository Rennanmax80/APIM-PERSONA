'use client'

import { useState } from 'react'

import {
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Typography
} from '@mui/material'

import {
  DataGrid,
  GridColDef
} from '@mui/x-data-grid'

import AppShell from '@/src/components/layout/AppShell'
import ActionButtons from '@/src/components/tables/ActionButtons'

import { usersData } from '@/src/data/users'

export default function UsersPage() {

  const [roleFilter, setRoleFilter] =
    useState('ALL')

  const filteredData = usersData.filter(
    (row) =>
      roleFilter === 'ALL'
        ? true
        : row.role === roleFilter
  )

  const columns: GridColDef[] = [
    {
      field: 'user',
      headerName: 'Usuário',
      width: 220,
    },

    {
      field: 'email',
      headerName: 'Email',
      width: 280,
    },

    {
      field: 'role',
      headerName: 'Papel',
      width: 180,
    },

    {
      field: 'status',
      headerName: 'Status',
      width: 140,

      renderCell: (params) => (
        <Chip
          label={String(params.value)}
          color={
            params.value === 'Ativo'
              ? 'success'
              : 'error'
          }
          size="small"
        />
      ),
    },

    {
      field: 'lastAccess',
      headerName: 'Último Acesso',
      width: 220,
    },

    {
      field: 'actions',
      headerName: 'Ações',
      width: 220,

      sortable: false,

      renderCell: () => (
        <ActionButtons />
      ),
    },
  ]

  return (
    <AppShell title="Usuários">

      <Typography
        variant="h4"
        mb={3}
      >
        Usuários
      </Typography>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >

          <FormControl
            size="small"
            sx={{
              minWidth: 220,
            }}
          >
            <InputLabel>
              Papéis
            </InputLabel>

            <Select
              value={roleFilter}
              label="Papéis"
              onChange={(e) =>
                setRoleFilter(
                  e.target.value
                )
              }
            >
              <MenuItem value="ALL">
                Todos os papéis
              </MenuItem>

              <MenuItem value="Administrador">
                Administrador
              </MenuItem>

              <MenuItem value="Operador">
                Operador
              </MenuItem>

              <MenuItem value="Auditor">
                Auditor
              </MenuItem>

            </Select>

          </FormControl>

          <Button
            variant="contained"
          >
            + Adicionar Usuário
          </Button>

        </Box>

      <Paper sx={{ p: 2 }}>

        <DataGrid
          rows={filteredData}
          columns={columns}
          autoHeight
          pageSizeOptions={[5, 10, 25]}
          disableRowSelectionOnClick
        />

      </Paper>

    </AppShell>
  )
}
