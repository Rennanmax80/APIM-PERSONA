'use client'

import { useState } from 'react'

import {
  Box,
  Button,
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

import MethodChip from '@/src/components/chips/MethodChip'
import StatusChip from '@/src/components/chips/StatusChip'
import EnvironmentChip from '@/src/components/chips/EnvironmentChip'

import ActionButtons from '@/src/components/tables/ActionButtons'

import { routesData } from '@/src/data/routes'

export default function RoutesPage() {

  const [environmentFilter, setEnvironmentFilter] =
    useState('ALL')

  const [categoryFilter, setCategoryFilter] =
    useState('ALL')

  const filteredData = routesData.filter(
    (row) =>
      (environmentFilter === 'ALL' ||
        row.environment === environmentFilter) &&

      (categoryFilter === 'ALL' ||
        row.upstream === categoryFilter)
  )

  const columns: GridColDef[] = [
    {
      field: 'method',
      headerName: 'Método',
      width: 130,

      renderCell: (params) => (
        <MethodChip
          method={String(params.value)}
        />
      ),
    },

    {
      field: 'path',
      headerName: 'Path',
      width: 250,
    },
    {
      field: 'name',
      headerName: 'Nome',
      width: 200,
    },

    {
      field: 'upstream',
      headerName: 'Upstream',
      width: 220,
    },

    {
      field: 'environment',
      headerName: 'Ambiente',
      width: 140,

      renderCell: (params) => (
        <EnvironmentChip
          environment={String(params.value)}
        />
      ),
    },

    {
      field: 'tags',
      headerName: 'Tags',
      width: 150,
    },
    {
      field: 'requests',
      headerName: 'Requests',
      width: 150,
    },

    {
      field: 'status',
      headerName: 'Status',
      width: 140,

      renderCell: (params) => (
        <StatusChip
          status={String(params.value)}
        />
      ),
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
    <AppShell title="Rotas">

      <Typography
        variant="h4"
        mb={3}
      >
        Rotas
      </Typography>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >

          {/* FILTROS */}

          <Box
            sx={{
              display: 'flex',
              gap: 2,
            }}
          >

            <FormControl
              size="small"
              sx={{
                minWidth: 220,
              }}
            >
              <InputLabel>
                Ambientes
              </InputLabel>

              <Select
                value={environmentFilter}
                label="Ambientes"
                onChange={(e) =>
                  setEnvironmentFilter(
                    e.target.value
                  )
                }
              >
                <MenuItem value="ALL">
                  Todos os ambientes
                </MenuItem>

                <MenuItem value="DEV">
                  DEV
                </MenuItem>

                <MenuItem value="QA">
                  QA
                </MenuItem>

                <MenuItem value="HML">
                  HML
                </MenuItem>

                <MenuItem value="PROD">
                  PROD
                </MenuItem>

              </Select>

            </FormControl>

            <FormControl
              size="small"
              sx={{
                minWidth: 220,
              }}
            >
              <InputLabel>
                Categorias
              </InputLabel>

              <Select
                value={categoryFilter}
                label="Categorias"
                onChange={(e) =>
                  setCategoryFilter(
                    e.target.value
                  )
                }
              >
                <MenuItem value="ALL">
                  Todas as categorias
                </MenuItem>

                <MenuItem value="cliente-service">
                  Cliente Service
                </MenuItem>

                <MenuItem value="sap-nfe">
                  SAP NFe
                </MenuItem>

                <MenuItem value="ariba-service">
                  Ariba Service
                </MenuItem>

              </Select>

            </FormControl>

          </Box>

          {/* NOVA ROTA */}

          <Button
            variant="contained"
          >
            + Nova Rota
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
