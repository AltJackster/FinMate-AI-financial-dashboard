'use client'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { portfolioHistory } from '@/lib/mock-data'

function fmt(v: number) {
  return `$${(v / 1000).toFixed(1)}k`
}

export default function PortfolioChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={portfolioHistory} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis
          dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }}
          tickLine={false} axisLine={false}
          interval={Math.floor(portfolioHistory.length / 6)}
        />
        <YAxis
          tickFormatter={fmt} tick={{ fontSize: 10, fill: '#64748b' }}
          tickLine={false} axisLine={false} width={44}
          domain={['auto', 'auto']}
        />
        <Tooltip
          contentStyle={{ background: '#0a0015', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: '#94a3b8' }}
          formatter={(v: number) => [`$${v.toLocaleString()}`, 'Portfolio']}
        />
        <Area
          type="monotone" dataKey="value"
          stroke="#7c3aed" strokeWidth={2}
          fill="url(#portfolioGrad)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
