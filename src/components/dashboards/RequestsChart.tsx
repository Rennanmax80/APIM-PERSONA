'use client'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'

const data = [
  { hour: '08h', value: 400 },
  { hour: '09h', value: 900 },
  { hour: '10h', value: 1300 },
  { hour: '11h', value: 1700 },
  { hour: '12h', value: 2200 },
  { hour: '13h', value: 1800 },
  { hour: '14h', value: 2500 },
]

export default function RequestsChart() {
  return (
    <ResponsiveContainer
      width="100%"
      height={320}
    >
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="hour" />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="value"
          strokeWidth={3}
          dot
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

