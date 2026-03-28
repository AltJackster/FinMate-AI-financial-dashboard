'use client'
import { useState } from 'react'
import { TrendingUp, TrendingDown, ChevronUp, ChevronDown, BarChart2 } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import {
  marketIndices, cryptoAssets, forexPairs, predictionMarkets,
  type MarketIndex, type CryptoAsset, type ForexPair,
  type PredictionMarket, type PredictionCategory,
} from '@/lib/mock-data'

// ─── Shared helpers ────────────────────────────────────────────────────────────

function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const pts = data.map(v => ({ v }))
  return (
    <div style={{ width: 72, height: 36, flexShrink: 0 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={pts} margin={{ top: 4, right: 2, left: 2, bottom: 4 }}>
          <Line type="monotone" dataKey="v" dot={false} stroke={up ? '#10b981' : '#ef4444'} strokeWidth={1.5} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

function ChangeChip({ changePct }: { changePct: number }) {
  const up = changePct >= 0
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${up ? 'text-emerald-400' : 'text-red-400'}`}>
      {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
      {up ? '+' : ''}{changePct.toFixed(2)}%
    </span>
  )
}

// ─── Market cards ─────────────────────────────────────────────────────────────

function IndexCard({ idx }: { idx: MarketIndex }) {
  const up = idx.changePct >= 0
  return (
    <div className="glass rounded-2xl p-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p className="text-[11px] font-mono text-slate-500 mb-0.5">{idx.symbol}</p>
        <p className="text-sm font-semibold text-slate-200">{idx.name}</p>
        <p className="text-xl font-bold text-white mt-1 tracking-tight">
          {idx.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <ChangeChip changePct={idx.changePct} />
          <span className={`text-xs ${up ? 'text-emerald-400/70' : 'text-red-400/70'}`}>
            {up ? '+' : ''}{idx.change.toFixed(2)}
          </span>
        </div>
      </div>
      <Sparkline data={idx.sparkline} up={up} />
    </div>
  )
}

function CryptoCard({ asset }: { asset: CryptoAsset }) {
  const up = asset.changePct >= 0
  return (
    <div className="glass rounded-2xl p-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p className="text-[11px] font-mono text-slate-500 mb-0.5">{asset.ticker}</p>
        <p className="text-sm font-semibold text-slate-200">{asset.name}</p>
        <p className="text-xl font-bold text-white mt-1 tracking-tight">
          {asset.price >= 1
            ? `$${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
            : `$${asset.price.toFixed(4)}`}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <ChangeChip changePct={asset.changePct} />
          <span className="text-[11px] text-slate-600">Mkt {asset.marketCap}</span>
        </div>
      </div>
      <Sparkline data={asset.sparkline} up={up} />
    </div>
  )
}

function ForexCard({ pair }: { pair: ForexPair }) {
  const up = pair.changePct >= 0
  const [base, quote] = pair.pair.split('/')
  return (
    <div className="glass rounded-2xl p-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p className="text-[11px] font-mono text-slate-500 mb-0.5">FX Pair</p>
        <p className="text-sm font-semibold text-slate-200">
          <span className="text-slate-100">{base}</span>
          <span className="text-slate-500 mx-1">/</span>
          <span className="text-slate-100">{quote}</span>
        </p>
        <p className="text-xl font-bold text-white mt-1 tracking-tight font-mono">{pair.rate.toFixed(4)}</p>
        <div className="flex items-center gap-2 mt-1">
          <ChangeChip changePct={pair.changePct} />
          <span className={`text-xs ${up ? 'text-emerald-400/70' : 'text-red-400/70'}`}>
            {up ? '+' : ''}{pair.change.toFixed(4)}
          </span>
        </div>
      </div>
      <Sparkline data={pair.sparkline} up={up} />
    </div>
  )
}

// ─── Prediction market card ───────────────────────────────────────────────────

const CATEGORY_META: Record<PredictionCategory, { label: string; color: string; bg: string }> = {
  fed:       { label: 'Fed',       color: 'text-blue-300',   bg: 'rgba(59,130,246,0.12)'  },
  macro:     { label: 'Macro',     color: 'text-amber-300',  bg: 'rgba(245,158,11,0.12)'  },
  political: { label: 'Political', color: 'text-rose-300',   bg: 'rgba(244,63,94,0.12)'   },
  crypto:    { label: 'Crypto',    color: 'text-purple-300', bg: 'rgba(139,92,246,0.12)'  },
  corporate: { label: 'Corporate', color: 'text-emerald-300',bg: 'rgba(16,185,129,0.12)'  },
}

function PredictionCard({ market }: { market: PredictionMarket }) {
  const meta   = CATEGORY_META[market.category]
  const up     = market.change >= 0
  const nosPct = 100 - market.yesPct

  return (
    <div className="glass rounded-2xl p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-200 leading-snug flex-1">{market.question}</p>
        <span
          className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-md ${meta.color}`}
          style={{ background: meta.bg }}
        >
          {meta.label}
        </span>
      </div>

      {/* Probability bar */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-emerald-400">Yes {market.yesPct}%</span>
          <span className="text-xs font-semibold text-red-400">No {nosPct}%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(239,68,68,0.2)' }}>
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${market.yesPct}%`,
              background: 'linear-gradient(90deg, #10b981, #34d399)',
            }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* 24h change */}
          <span className={`inline-flex items-center gap-0.5 text-[11px] font-semibold ${up ? 'text-emerald-400' : 'text-red-400'}`}>
            {up ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            {up ? '+' : ''}{market.change.toFixed(1)} pts
          </span>
          {/* Volume */}
          <span className="flex items-center gap-1 text-[11px] text-slate-500">
            <BarChart2 size={10} />
            {market.volume}
          </span>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-600">Resolves {market.resolves}</p>
          <p className="text-[10px] text-slate-600 mt-0.5">{market.source}</p>
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type Tab = 'indices' | 'crypto' | 'forex' | 'predictions'

const TABS: { key: Tab; label: string }[] = [
  { key: 'indices',     label: 'Indices'     },
  { key: 'crypto',      label: 'Crypto'      },
  { key: 'forex',       label: 'Forex'       },
  { key: 'predictions', label: 'Predictions' },
]

const PRED_FILTERS: { key: PredictionCategory | 'all'; label: string }[] = [
  { key: 'all',       label: 'All'       },
  { key: 'fed',       label: 'Fed'       },
  { key: 'macro',     label: 'Macro'     },
  { key: 'crypto',    label: 'Crypto'    },
  { key: 'corporate', label: 'Corporate' },
  { key: 'political', label: 'Political' },
]

type AnyAsset = MarketIndex | CryptoAsset | ForexPair
function assetName(item: AnyAsset) { return 'symbol' in item ? item.symbol : 'ticker' in item ? item.ticker : item.pair }
function assetPct(item: AnyAsset)  { return item.changePct }

export default function MarketsPage() {
  const [tab, setTab]           = useState<Tab>('indices')
  const [predFilter, setPredFilter] = useState<PredictionCategory | 'all'>('all')

  const items: AnyAsset[] = tab === 'indices' ? marketIndices : tab === 'crypto' ? cryptoAssets : forexPairs
  const gainers = [...items].sort((a, b) => assetPct(b) - assetPct(a)).slice(0, 3)
  const losers  = [...items].sort((a, b) => assetPct(a) - assetPct(b)).slice(0, 3)

  const filteredPredictions = predFilter === 'all'
    ? predictionMarkets
    : predictionMarkets.filter(p => p.category === predFilter)

  // top movers for the prediction markets summary strip
  const topMovers = [...predictionMarkets]
    .sort((a, b) => Math.abs(b.change) - Math.abs(a.change))
    .slice(0, 4)

  return (
    <div className="p-6 space-y-5 min-h-screen">

      <div>
        <h1 className="text-2xl font-bold gradient-text">Markets</h1>
        <p className="text-slate-500 text-sm mt-0.5">Live prices & prediction market odds</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {TABS.map(t => (
          <button
            key={t.key} onClick={() => setTab(t.key)}
            className="px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            style={tab === t.key ? {
              background: 'linear-gradient(135deg, rgba(124,58,237,0.4), rgba(99,102,241,0.25))',
              border: '1px solid rgba(139,92,246,0.3)',
              color: '#c4b5fd',
            } : { color: '#64748b', border: '1px solid transparent' }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Standard market tabs ── */}
      {tab !== 'predictions' && (
        <>
          {/* Gainers / Losers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass rounded-2xl p-4">
              <p className="text-xs font-semibold text-emerald-400 mb-3 flex items-center gap-1.5">
                <TrendingUp size={12} /> Top Gainers
              </p>
              <div className="space-y-2.5">
                {gainers.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-slate-300">{assetName(item)}</span>
                    <span className="text-xs font-semibold text-emerald-400">+{assetPct(item).toFixed(2)}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-2xl p-4">
              <p className="text-xs font-semibold text-red-400 mb-3 flex items-center gap-1.5">
                <TrendingDown size={12} /> Top Losers
              </p>
              <div className="space-y-2.5">
                {losers.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-slate-300">{assetName(item)}</span>
                    <span className="text-xs font-semibold text-red-400">{assetPct(item).toFixed(2)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Asset grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {tab === 'indices' && marketIndices.map(idx => <IndexCard key={idx.symbol} idx={idx} />)}
            {tab === 'crypto'  && cryptoAssets.map(a   => <CryptoCard key={a.ticker}   asset={a} />)}
            {tab === 'forex'   && forexPairs.map(p      => <ForexCard  key={p.pair}     pair={p}  />)}
          </div>
        </>
      )}

      {/* ── Predictions tab ── */}
      {tab === 'predictions' && (
        <div className="space-y-5">

          {/* Top movers strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {topMovers.map(m => {
              const up = m.change >= 0
              return (
                <div
                  key={m.id}
                  className="glass rounded-2xl p-4"
                  style={{ borderColor: up ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)' }}
                >
                  <p className="text-[11px] text-slate-500 mb-1 line-clamp-2 leading-relaxed">{m.question}</p>
                  <div className="flex items-end justify-between mt-2">
                    <span className="text-2xl font-bold text-white">{m.yesPct}%</span>
                    <span className={`text-xs font-semibold flex items-center gap-0.5 ${up ? 'text-emerald-400' : 'text-red-400'}`}>
                      {up ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      {up ? '+' : ''}{m.change.toFixed(1)}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {PRED_FILTERS.map(f => (
              <button
                key={f.key}
                onClick={() => setPredFilter(f.key)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                style={predFilter === f.key ? {
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.4), rgba(99,102,241,0.25))',
                  border: '1px solid rgba(139,92,246,0.35)',
                  color: '#c4b5fd',
                } : {
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  color: '#64748b',
                }}
              >
                {f.label}
                {f.key !== 'all' && (
                  <span className="ml-1.5 opacity-60">
                    {predictionMarkets.filter(p => p.category === f.key).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Prediction cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {filteredPredictions.map(m => (
              <PredictionCard key={m.id} market={m} />
            ))}
          </div>

          {/* Disclaimer */}
          <p className="text-[11px] text-slate-600 text-center pb-2">
            Prediction market data is for informational purposes only. Dummy data — live feed coming soon.
          </p>
        </div>
      )}
    </div>
  )
}
