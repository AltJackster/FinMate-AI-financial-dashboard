'use client'
import { useState } from 'react'
import { Plus, X, Bell, Eye, Globe, TrendingUp, Bitcoin } from 'lucide-react'
import { defaultWatchlist } from '@/lib/mock-data'

const ALL_SECTORS = ['Technology', 'Financials', 'Healthcare', 'Energy', 'Consumer Disc.', 'Consumer Staples', 'Industrials', 'Materials', 'Real Estate', 'Utilities', 'Telecom', 'Comm. Services']

const ALERT_OPTIONS = [
  { key: 'price_target', label: 'Price target reached', description: 'Alert when a holding hits your target price' },
  { key: 'earnings', label: 'Earnings reports', description: 'Alert 24h before earnings for your holdings' },
  { key: 'news_sentiment', label: 'Negative sentiment spike', description: 'Alert when bearish news volume surges for watchlist stocks' },
  { key: 'market_open', label: 'Market open summary', description: 'Daily briefing at market open with top movers' },
  { key: 'portfolio_change', label: 'Portfolio moves ±3%', description: 'Alert when daily portfolio P&L exceeds ±3%' },
  { key: 'screener_new', label: 'New screener matches', description: 'Alert when new stocks match your undervalue criteria' },
]

export default function SettingsPage() {
  const [watchlist, setWatchlist] = useState<string[]>(defaultWatchlist)
  const [input, setInput] = useState('')
  const [sectors, setSectors] = useState(['Technology', 'Financials', 'Healthcare', 'Energy'])
  const [assetClasses, setAssetClasses] = useState({ stocks: true, crypto: true, forex: true })
  const [alerts, setAlerts] = useState<Record<string, boolean>>({
    price_target: true, earnings: true, news_sentiment: true,
    market_open: false, portfolio_change: true, screener_new: false,
  })
  const [saved, setSaved] = useState(false)

  const addTicker = () => {
    const t = input.trim().toUpperCase()
    if (t && !watchlist.includes(t)) {
      setWatchlist(w => [...w, t])
      setInput('')
    }
  }

  const removeTicker = (t: string) => setWatchlist(w => w.filter(x => x !== t))

  const toggleSector = (s: string) => setSectors(prev =>
    prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
  )

  const toggleAsset = (k: keyof typeof assetClasses) =>
    setAssetClasses(prev => ({ ...prev, [k]: !prev[k] }))

  const toggleAlert = (k: string) => setAlerts(prev => ({ ...prev, [k]: !prev[k] }))

  const save = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6 space-y-6 max-w-3xl">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold gradient-text">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Personalise your feed, screener and alerts</p>
      </div>

      {/* Watchlist */}
      <div className="glass rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Eye size={16} className="text-purple-400" />
          <h2 className="text-sm font-semibold text-slate-200">Watchlist</h2>
          <span className="text-xs text-slate-500 ml-auto">{watchlist.length} assets</span>
        </div>

        {/* Add ticker */}
        <div className="flex gap-2">
          <input
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTicker()}
            placeholder="Add ticker (e.g. AMZN, SOL, USD/JPY)"
            className="flex-1 bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-purple-500/40 transition-colors"
          />
          <button
            onClick={addTicker}
            className="px-4 py-2.5 rounded-lg bg-purple-600/30 border border-purple-500/30 text-purple-300 text-sm font-medium hover:bg-purple-600/40 transition-colors flex items-center gap-1.5"
          >
            <Plus size={14} /> Add
          </button>
        </div>

        {/* Ticker chips */}
        <div className="flex flex-wrap gap-2">
          {watchlist.map(t => (
            <span key={t} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-600/20 border border-purple-500/20 text-xs text-purple-300 font-mono">
              {t}
              <button onClick={() => removeTicker(t)} className="hover:text-red-400 transition-colors">
                <X size={10} />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Asset classes */}
      <div className="glass rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Globe size={16} className="text-purple-400" />
          <h2 className="text-sm font-semibold text-slate-200">Asset Classes</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {[
            { key: 'stocks' as const, label: 'Stocks', icon: TrendingUp },
            { key: 'crypto' as const, label: 'Crypto', icon: Bitcoin },
            { key: 'forex' as const, label: 'Forex', icon: Globe },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key} onClick={() => toggleAsset(key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                assetClasses[key]
                  ? 'bg-purple-600/30 border-purple-500/30 text-purple-300'
                  : 'bg-white/[0.04] border-white/[0.06] text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon size={14} />
              {label}
              <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${assetClasses[key] ? 'bg-purple-500 border-purple-400' : 'border-slate-600'}`}>
                {assetClasses[key] && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Sector interests */}
      <div className="glass rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-purple-400" />
          <h2 className="text-sm font-semibold text-slate-200">Sector Interests</h2>
          <span className="text-xs text-slate-500 ml-auto">Affects news feed & screener</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {ALL_SECTORS.map(s => (
            <button
              key={s} onClick={() => toggleSector(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                sectors.includes(s)
                  ? 'bg-purple-600/30 border border-purple-500/30 text-purple-300'
                  : 'bg-white/[0.04] border border-white/[0.06] text-slate-400 hover:text-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div className="glass rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-purple-400" />
          <h2 className="text-sm font-semibold text-slate-200">Alert Preferences</h2>
        </div>
        <div className="space-y-3">
          {ALERT_OPTIONS.map(opt => (
            <div key={opt.key} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
              <div>
                <p className="text-sm text-slate-200">{opt.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{opt.description}</p>
              </div>
              <button
                onClick={() => toggleAlert(opt.key)}
                className={`relative w-10 h-5 rounded-full transition-colors shrink-0 ${alerts[opt.key] ? 'bg-purple-600' : 'bg-white/[0.08]'}`}
              >
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${alerts[opt.key] ? 'left-5' : 'left-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end">
        <button
          onClick={save}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
            saved
              ? 'bg-green-600/30 border border-green-500/30 text-green-300'
              : 'bg-purple-600/40 border border-purple-500/40 text-purple-200 hover:bg-purple-600/60'
          }`}
        >
          {saved ? '✓ Saved' : 'Save Preferences'}
        </button>
      </div>
    </div>
  )
}
