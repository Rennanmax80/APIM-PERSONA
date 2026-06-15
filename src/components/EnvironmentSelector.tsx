'use client'

import {
  FormControl,
  MenuItem,
  Select
} from '@mui/material'

import { useEnvironment }
  from '@/src/context/EnvironmentContext'

export default function EnvironmentSelector() {

  const {
    environment,
    setEnvironment,
  } = useEnvironment()

  return (
    <FormControl size="small">

      <Select
        value={environment}
        onChange={(e) =>
          setEnvironment(e.target.value)
        }
      >
        <MenuItem value="DEV">
          🟢 DEV
        </MenuItem>

        <MenuItem value="QA">
          🔵 QA
        </MenuItem>

        <MenuItem value="HML">
          🟠 HML
        </MenuItem>

        <MenuItem value="PROD">
          🔴 PROD
        </MenuItem>
      </Select>

    </FormControl>
  )
}