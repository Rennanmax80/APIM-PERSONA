'use client'

import Link from 'next/link'

import {
  Box,
  Chip,
  Grid,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material'

import KpiCard from './KpiCard'
import RequestsChart from './RequestsChart'

export default function DashboardCards() {
  return (
    <>
      <Grid container spacing={3}>

        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard
            title="Rotas Ativas"
            value="42"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard
            title="Requests (24h)"
            value="2.3M"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard
            title="Erros (24h)"
            value="34"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard
            title="Usuários"
            value="18"
          />
        </Grid>

      </Grid>

      <Paper
        sx={{
          p: 3,
          mt: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h6"
          mb={2}
        >
          Requisições nas últimas 24 horas
        </Typography>

        <RequestsChart />
      </Paper>

      <Grid
        container
        spacing={3}
        sx={{
          mt: 4,
        }}
      >
        {/* ROTAS MAIS ACESSADAS */}

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              height: '100%',
            }}
          >
            <Typography
              variant="h6"
              mb={2}
            >
              Rotas Mais Acessadas
            </Typography>

            <TableContainer>
              <Table size="small">

                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor: '#F8FAFC',
                    }}
                  >
                    <TableCell>
                      Rota
                    </TableCell>

                    <TableCell align="right">
                      Requests (24h)
                    </TableCell>

                    <TableCell align="right">
                      Latência Média
                    </TableCell>

                    <TableCell align="center">
                      Status
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>
                      /api/clientes
                    </TableCell>

                    <TableCell align="right">
                      125.430
                    </TableCell>

                    <TableCell align="right">
                      120 ms
                    </TableCell>

                    <TableCell align="center">
                      <Chip
                        label="Ativa"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>
                      /api/notas
                    </TableCell>

                    <TableCell align="right">
                      94.210
                    </TableCell>

                    <TableCell align="right">
                      95 ms
                    </TableCell>

                    <TableCell align="center">
                      <Chip
                        label="Ativa"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>
                      /api/ariba/pr
                    </TableCell>

                    <TableCell align="right">
                      65.880
                    </TableCell>

                    <TableCell align="right">
                      210 ms
                    </TableCell>

                    <TableCell align="center">
                      <Chip
                        label="Ativa"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>
                      /api/fornecedores
                    </TableCell>

                    <TableCell align="right">
                      42.100
                    </TableCell>

                    <TableCell align="right">
                      180 ms
                    </TableCell>

                    <TableCell align="center">
                      <Chip
                        label="Ativa"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                </TableBody>

              </Table>
            </TableContainer>

          </Paper>
        </Grid>

        {/* ATIVIDADES RECENTES */}

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              height: '100%',
            }}
          >
            <Typography
              variant="h6"
              mb={2}
            >
              Atividades Recentes
            </Typography>

            <TableContainer>
              <Table size="small">

                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor: '#F8FAFC',
                    }}
                  >
                    <TableCell>
                      Ação
                    </TableCell>

                    <TableCell>
                      Recurso
                    </TableCell>

                    <TableCell align="center">
                      Horário
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>
                      Rennan criou rota
                    </TableCell>

                    <TableCell>
                      /api/clientes
                    </TableCell>

                    <TableCell align="center">
                      14:30
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>
                      Maria editou rota
                    </TableCell>

                    <TableCell>
                      /api/notas
                    </TableCell>

                    <TableCell align="center">
                      14:15
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>
                      João removeu usuário
                    </TableCell>

                    <TableCell>
                      Carlos Silva
                    </TableCell>

                    <TableCell align="center">
                      13:50
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>
                      Nova API publicada
                    </TableCell>

                    <TableCell>
                      /api/ariba/pr
                    </TableCell>

                    <TableCell align="center">
                      13:21
                    </TableCell>
                  </TableRow>

                </TableBody>

              </Table>
            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          mt: 3,
        }}
      >
        <Link
          href="/routes"
          style={{
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Ver todas as rotas →
        </Link>

        <Link
          href="/audit-log"
          style={{
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Ver audit log completo →
        </Link>
      </Box>
    </>
  )
}
