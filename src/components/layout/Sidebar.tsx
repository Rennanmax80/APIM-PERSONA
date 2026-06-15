'use client'

import Link from 'next/link'

import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography
} from '@mui/material'

import DashboardIcon from '@mui/icons-material/Dashboard'
import RouteIcon from '@mui/icons-material/Route'
import GroupIcon from '@mui/icons-material/Group'
import HistoryIcon from '@mui/icons-material/History'

const drawerWidth = 250

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          bgcolor: '#0F172A',
          color: '#fff',
        },
      }}
    >
      <Toolbar>
        <Typography variant="h6">
          INTEGRATOR
        </Typography>
      </Toolbar>

      <List>
        <ListItemButton component={Link} href="/dashboard">
          <DashboardIcon sx={{ mr: 2 }} />
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton component={Link} href="/routes">
          <RouteIcon sx={{ mr: 2 }} />
          <ListItemText primary="Rotas" />
        </ListItemButton>

        <ListItemButton component={Link} href="/users">
          <GroupIcon sx={{ mr: 2 }} />
          <ListItemText primary="Usuários" />
        </ListItemButton>

        <ListItemButton component={Link} href="/audit-log">
          <HistoryIcon sx={{ mr: 2 }} />
          <ListItemText primary="Audit Log" />
        </ListItemButton>
      </List>
    </Drawer>
  )
}