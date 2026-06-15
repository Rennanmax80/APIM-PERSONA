'use client'

import { useState } from 'react'

import {
  Box,
  Button,
  FormControl,
  InputLabel,
  Menu,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography
} from '@mui/material'

import DownloadIcon from '@mui/icons-material/Download'

import {
  DataGrid,
  GridColDef
} from '@mui/x-data-grid'

import AppShell from '@/src/components/layout/AppShell'
import EnvironmentChip from '@/src/components/chips/EnvironmentChip'

import { auditData } from '@/src/data/audit'

export default function AuditLogPage() {

  const [userFilter, setUserFilter] =
    useState('ALL')

  const [actionFilter, setActionFilter] =
    useState('ALL')

  const [environmentFilter, setEnvironmentFilter] =
    useState('ALL')

  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null)

  const open = Boolean(anchorEl)

  const handleExportClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleExportCSV = () => {
    console.log('Export CSV')
    handleClose()
  }

  const handleExportExcel = () => {
    console.log('Export Excel')
    handleClose()
  }

  const filteredData = auditData.filter(
    (row) =>
      (userFilter === 'ALL' ||
        row.user === userFilter) &&

      (actionFilter === 'ALL' ||
        row.action === actionFilter) &&

      (environmentFilter === 'ALL' ||
        row.environment === environmentFilter)
  )

  const columns: GridColDef[] = [
    {
      field: 'user',
      headerName: 'Usuário',
      width: 220,
    },

    {
      field: 'action',
      headerName: 'Ação',
      width: 180,
    },

    {
      field: 'resource',
      headerName: 'Recurso',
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
      field: 'details',
      headerName: 'Detalhes',
      width: 350,
    },

    {
      field: 'ip',
      headerName: 'IP',
      width: 180,
    },
  ]

  return (
    <AppShell title="Audit Log">

      <Typography
        variant="h4"
        mb={3}
      >
        Audit Log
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

          <Stack
            direction="row"
            spacing={2}
          >

            <FormControl
              size="small"
              sx={{
                minWidth: 220,
              }}
            >
              <InputLabel>
                Usuários
              </InputLabel>

              <Select
                value={userFilter}
                label="Usuários"
                onChange={(e) =>
                  setUserFilter(
                    e.target.value
                  )
                }
              >
                <MenuItem value="ALL">
                  Todos os usuários
                </MenuItem>

                <MenuItem value="Rennan Maxwell">
                  Rennan Maxwell
                </MenuItem>

                <MenuItem value="Maria Silva">
                  Maria Silva
                </MenuItem>

                <MenuItem value="João Souza">
                  João Souza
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
                Ações
              </InputLabel>

              <Select
                value={actionFilter}
                label="Ações"
                onChange={(e) =>
                  setActionFilter(
                    e.target.value
                  )
                }
              >
                <MenuItem value="ALL">
                  Todas as ações
                </MenuItem>

                <MenuItem value="Criou rota">
                  Criou rota
                </MenuItem>

                <MenuItem value="Editou rota">
                  Editou rota
                </MenuItem>

                <MenuItem value="Removeu usuário">
                  Removeu usuário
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

          </Stack>

          {/* EXPORTAR */}

          <Box>

            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleExportClick}
            >
              Exportar
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
            >
              <MenuItem
                onClick={handleExportCSV}
              >
                CSV
              </MenuItem>

              <MenuItem
                onClick={handleExportExcel}
              >
                Excel
              </MenuItem>
            </Menu>

          </Box>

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
