'use client'
import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { newsItems, type NewsItem } from '@/lib/mock-data'

type Category = 'all' | 'stocks' | 'crypto' | 'forex' | 'macro'
type Sentiment = 'all' | 'bullish' | 'bearish' | 'neutral'

const CATS: { key: Category; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'stocks', label: 'Stocks' },
  { key: 'crypto', label: 'Crypto' }, { key: 'forex', label: 'Forex' },
  { key: 'macro', label: 'Macro' },
]

const WATCHLIST = ['NVDA', 'MSFT', 'AAPL', 'TSLA', 'GOOG', 'META', 'BTC', 'ETH', 'EUR/USD', 'GBP/USD']

function SentimentBadge({ s }: { s: NewsItem['sentiment'] }) {
  if (s === 'bullish') return (
    <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-green-500/15 text-green-400 border border-green-500/20 font-medium shrink-0">
      <TrendingUp size={9} /> Bullish
    </span>
  )
  if (s === 'bearish') return (
    <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/20 font-medium shrink-0">
      <TrendingDown size={9} /> Bearish
    </span>
  )
  return (
    <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-slate-500/15 text-slate-400 border border-slate-500/20 font-medium shrink-0">
      <Minus size={9} /> Neutral
    </span>
  )
}

export default function FeedPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('all')
  const [sentiment, setSentiment] = useState<Sentiment>('all')
  const [watchlistOnly, setWatchlistOnly] = useState(false)

  const filtered = useMemo(() => {
    return newsItems.filter(n => {
      if (category !== 'all' && n.category !== category) return false
      if (sentiment !== 'all' && n.sentiment !== sentiment) return false
      if (watchlistOnly && !n.tickers.some(t => WATCHLIST.includes(t))) return false
      if (query) {
        const q = query.toLowerCase()
        return n.title.toLowerCase().includes(q) || n.tickers.some(t => t.toLowerCase().includes(q)) || n.source.toLowerCase().includes(q)
      }
      return true
    })
  }, [query, category, sentiment, watchlistOnly])

  return (
    <div className="p-6 space-y-5">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold gradient-text">News Feed</h1>
        <p className="text-slate-400 text-sm mt-1">AI-curated news based on your portfolio & watchlist</p>
      </div>

      {/* Controls */}
      <div className="glass rounded-xl p-4 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search news, tickers, sources..."
            className="w-full bg-white/[0.04] border border-white/[0.06] rounded-lg pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-purple-500/40 transition-colors"
          />
        </div>

        {/* Filters row */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Category tabs */}
          <div className="flex gap-1">
            {CATS.map(c => (
              <button
                key={c.key} onClick={() => setCategory(c.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  category === c.key
                    ? 'bg-purple-600/30 text-purple-300 border border-purple-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="w-px h-5 bg-white/[0.08]" />

          {/* Sentiment filter */}
          <div className="flex gap-1">
            {(['all', 'bullish', 'bearish', 'neutral'] as Sentiment[]).map(s => (
              <button
                key={s} onClick={() => setSentiment(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                  sentiment === s
                    ? s === 'bullish' ? 'bg-green-500/20 text-green-400 border border-green-500/20'
                    : s === 'bearish' ? 'bg-red-500/20 text-red-400 border border-red-500/20'
                    : 'bg-purple-600/30 text-purple-300 border border-purple-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                {s === 'all' ? 'All Sentiments' : s}
              </button>
            ))}
          </div>

          <div className="w-px h-5 bg-white/[0.08]" />

          {/* Watchlist toggle */}
          <button
            onClick={() => setWatchlistOnly(v => !v)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              watchlistOnly
                ? 'bg-purple-600/30 text-purple-300 border border-purple-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
            }`}
          >
            <SlidersHorizontal size={11} />
            Watchlist Only
          </button>
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-slate-500">{filtered.length} article{filtered.length !== 1 ? 's' : ''}</p>

      {/* News cards */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="glass rounded-xl p-10 text-center">
            <p className="text-slate-500 text-sm">No articles match your filters.</p>
          </div>
        ) : filtered.map(n => (
          <div key={n.id} className={`glass rounded-xl p-5 border-l-2 transition-all hover:bg-white/[0.04] ${
            n.sentiment === 'bullish' ? 'border-l-green-500/60'
            : n.sentiment === 'bearish' ? 'border-l-red-500/60'
            : 'border-l-slate-500/40'
          }`}>
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-sm font-semibold text-slate-100 leading-relaxed">{n.title}</h3>
              <SentimentBadge s={n.sentiment} />
            </div>

            {/* AI summary */}
            <p className="text-xs text-slate-400 leading-relaxed mb-3">{n.summary}</p>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-slate-500">{n.source}</span>
                <span className="text-[11px] text-slate-600">·</span>
                <span className="text-[11px] text-slate-500">{n.time}</span>
                {n.tickers.length > 0 && (
                  <>
                    <span className="text-[11px] text-slate-600">·</span>
                    <div className="flex gap-1">
                      {n.tickers.map(t => (
                        <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-purple-600/20 text-purple-300 font-medium">{t}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-slate-500 capitalize`}>
                {n.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
