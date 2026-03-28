'use client'
import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, ChevronsUpDown, Info } from 'lucide-react'
import { screenerStocks, type ScreenerStock } from '@/lib/mock-data'

type SortKey = keyof Pick<ScreenerStock, 'ticker' | 'price' | 'pe' | 'pb' | 'roe' | 'debtEquity' | 'revenueGrowth' | 'score'>
type SortDir = 'asc' | 'desc'

const SECTORS = ['All Sectors', ...Array.from(new Set(screenerStocks.map(s => s.sector))).sort()]
const RATINGS = ['All Ratings', 'Strong Buy', 'Buy', 'Hold', 'Sell']

const ratingColour = (r: ScreenerStock['analystRating']) => ({
  'Strong Buy': 'text-green-400 bg-green-500/10 border-green-500/20',
  'Buy': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  'Hold': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  'Sell': 'text-red-400 bg-red-500/10 border-red-500/20',
}[r])

function PECell({ pe, industryPE }: { pe: number; industryPE: number }) {
  const ratio = pe / industryPE
  const colour = ratio < 0.75 ? 'text-green-400' : ratio < 0.95 ? 'text-emerald-300' : ratio < 1.1 ? 'text-slate-300' : 'text-red-400'
  return (
    <div>
      <span className={`font-medium ${colour}`}>{pe.toFixed(1)}x</span>
      <span className="text-slate-600 text-[10px] ml-1">/ {industryPE.toFixed(1)}x</span>
    </div>
  )
}

function ScoreBar({ score }: { score: number }) {
  const colour = score >= 80 ? 'bg-green-500' : score >= 65 ? 'bg-emerald-400' : score >= 50 ? 'bg-yellow-400' : 'bg-red-400'
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${colour}`} style={{ width: `${score}%` }} />
      </div>
      <span className={`text-xs font-bold ${score >= 80 ? 'text-green-400' : score >= 65 ? 'text-emerald-400' : score >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>{score}</span>
    </div>
  )
}

function SortIcon({ col, sortKey, sortDir }: { col: SortKey; sortKey: SortKey; sortDir: SortDir }) {
  if (col !== sortKey) return <ChevronsUpDown size={12} className="text-slate-600" />
  return sortDir === 'asc' ? <ChevronUp size={12} className="text-purple-400" /> : <ChevronDown size={12} className="text-purple-400" />
}

const COLS: { key: SortKey; label: string; tip: string }[] = [
  { key: 'ticker', label: 'Ticker', tip: 'Stock symbol' },
  { key: 'price', label: 'Price', tip: 'Current market price' },
  { key: 'pe', label: 'P/E vs Industry', tip: 'P/E ratio vs industry average — green = cheaper than peers' },
  { key: 'pb', label: 'P/B', tip: 'Price to book ratio' },
  { key: 'roe', label: 'ROE %', tip: 'Return on equity — measures profitability' },
  { key: 'debtEquity', label: 'D/E', tip: 'Debt to equity ratio — lower is safer' },
  { key: 'revenueGrowth', label: 'Rev Growth', tip: 'YoY revenue growth' },
  { key: 'score', label: 'Value Score', tip: 'Composite undervalue score (0–100) based on PE discount, ROE, growth & balance sheet' },
]

export default function ScreenerPage() {
  const [sector, setSector] = useState('All Sectors')
  const [rating, setRating] = useState('All Ratings')
  const [sortKey, setSortKey] = useState<SortKey>('score')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [minScore, setMinScore] = useState(0)

  const toggle = (col: SortKey) => {
    if (sortKey === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(col); setSortDir('desc') }
  }

  const data = useMemo(() => {
    return screenerStocks
      .filter(s => sector === 'All Sectors' || s.sector === sector)
      .filter(s => rating === 'All Ratings' || s.analystRating === rating)
      .filter(s => s.score >= minScore)
      .sort((a, b) => {
        const av = a[sortKey] as number | string
        const bv = b[sortKey] as number | string
        if (typeof av === 'string') return sortDir === 'asc' ? av.localeCompare(bv as string) : (bv as string).localeCompare(av)
        return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number)
      })
  }, [sector, rating, sortKey, sortDir, minScore])

  return (
    <div className="p-6 space-y-5">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold gradient-text">Stock Screener</h1>
        <p className="text-slate-400 text-sm mt-1">Find undervalued stocks with strong fundamentals</p>
      </div>

      {/* Filters */}
      <div className="glass rounded-xl p-4 flex flex-wrap items-center gap-3">
        <select
          value={sector} onChange={e => setSector(e.target.value)}
          className="bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-purple-500/40"
        >
          {SECTORS.map(s => <option key={s} value={s} className="bg-[#0a0015]">{s}</option>)}
        </select>

        <select
          value={rating} onChange={e => setRating(e.target.value)}
          className="bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-purple-500/40"
        >
          {RATINGS.map(r => <option key={r} value={r} className="bg-[#0a0015]">{r}</option>)}
        </select>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Min Score:</span>
          <input
            type="range" min={0} max={90} step={5} value={minScore}
            onChange={e => setMinScore(Number(e.target.value))}
            className="w-24 accent-purple-500"
          />
          <span className="text-xs text-purple-300 w-5">{minScore}</span>
        </div>

        <div className="ml-auto flex items-center gap-1.5 text-xs text-slate-500">
          <Info size={11} />
          Green P/E = cheaper than industry peers
        </div>
      </div>

      <p className="text-xs text-slate-500">{data.length} stock{data.length !== 1 ? 's' : ''} found</p>

      {/* Table */}
      <div className="glass rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {COLS.map(col => (
                  <th key={col.key} title={col.tip}
                    onClick={() => toggle(col.key)}
                    className="px-4 py-3 text-left text-slate-400 font-medium cursor-pointer hover:text-slate-200 select-none whitespace-nowrap"
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      <SortIcon col={col.key} sortKey={sortKey} sortDir={sortDir} />
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 text-left text-slate-400 font-medium whitespace-nowrap">Mkt Cap</th>
                <th className="px-4 py-3 text-left text-slate-400 font-medium whitespace-nowrap">Rating</th>
              </tr>
            </thead>
            <tbody>
              {data.map((s, i) => (
                <tr key={s.ticker}
                  className={`border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors ${i % 2 === 0 ? '' : 'bg-white/[0.01]'}`}
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-bold text-slate-100">{s.ticker}</p>
                      <p className="text-slate-500 text-[10px] mt-0.5 max-w-[120px] truncate">{s.name}</p>
                      <p className="text-[10px] text-purple-400 mt-0.5">{s.sector}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-200 font-medium">${s.price.toLocaleString()}</td>
                  <td className="px-4 py-3"><PECell pe={s.pe} industryPE={s.industryPE} /></td>
                  <td className="px-4 py-3 text-slate-300">{s.pb.toFixed(1)}x</td>
                  <td className="px-4 py-3">
                    <span className={s.roe >= 20 ? 'text-green-400 font-medium' : s.roe >= 12 ? 'text-slate-300' : 'text-red-400'}>
                      {s.roe.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={s.debtEquity <= 0.3 ? 'text-green-400' : s.debtEquity <= 0.8 ? 'text-slate-300' : 'text-red-400'}>
                      {s.debtEquity.toFixed(1)}x
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={s.revenueGrowth >= 10 ? 'text-green-400 font-medium' : s.revenueGrowth >= 0 ? 'text-slate-300' : 'text-red-400'}>
                      {s.revenueGrowth > 0 ? '+' : ''}{s.revenueGrowth.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3"><ScoreBar score={s.score} /></td>
                  <td className="px-4 py-3 text-slate-400">{s.marketCap}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-medium ${ratingColour(s.analystRating)}`}>
                      {s.analystRating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
