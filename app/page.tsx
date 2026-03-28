import { TrendingUp, DollarSign, Activity, Bell, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { holdings, newsItems } from '@/lib/mock-data'
import PortfolioChart from '@/components/portfolio-chart'
import AiSearchBar from '@/components/ai-search-bar'

const stats = [
  { label: 'Portfolio Value', value: '$124,350', change: '+$2,891 today',   up: true,  icon: DollarSign,  accent: 'from-purple-500/20 to-purple-600/5',  iconBg: 'bg-purple-500/20', iconColor: 'text-purple-300' },
  { label: 'Total Return',   value: '+$29,112', change: '+30.6% all time',  up: true,  icon: TrendingUp,  accent: 'from-emerald-500/20 to-emerald-600/5', iconBg: 'bg-emerald-500/20', iconColor: 'text-emerald-300' },
  { label: 'Positions',      value: '7',        change: '5 stocks · 2 crypto', up: true, icon: Activity, accent: 'from-blue-500/20 to-blue-600/5',       iconBg: 'bg-blue-500/20',   iconColor: 'text-blue-300' },
  { label: 'Day P&L',        value: '+$2,891',  change: '+2.4% today',      up: true,  icon: TrendingUp,  accent: 'from-emerald-500/20 to-emerald-600/5', iconBg: 'bg-emerald-500/20', iconColor: 'text-emerald-300' },
]

const alerts = [
  { text: 'NVDA up 4.2% — near 52-week high',                 time: '12m ago', type: 'up' },
  { text: 'BTC broke above $67,000 resistance',               time: '1h ago',  type: 'up' },
  { text: 'TSLA delivery miss — analysts cutting targets',     time: '5h ago',  type: 'down' },
]

export default function Dashboard() {
  const topHoldings = [...holdings].sort((a, b) => b.value - a.value).slice(0, 5)
  const recentNews = newsItems.slice(0, 3)

  return (
    <div className="p-6 space-y-6 min-h-screen">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold gradient-text">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-0.5">Friday, 20 March 2026 — Markets Open</p>
        </div>
        <button
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 transition-colors"
          style={{ background: 'rgba(124, 58, 237, 0.15)', border: '1px solid rgba(139, 92, 246, 0.25)' }}
        >
          <Bell size={13} className="text-purple-400" />
          <span>3 alerts</span>
        </button>
      </div>

      {/* AI Search */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-semibold text-slate-200">AI Finance Assistant</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-md font-semibold bg-purple-500/15 text-purple-400">BETA</span>
        </div>
        <AiSearchBar />
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(({ label, value, change, up, icon: Icon, iconBg, iconColor }) => (
          <div key={label} className="stat-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">{label}</span>
              <div className={`w-8 h-8 rounded-xl ${iconBg} flex items-center justify-center`}>
                <Icon size={14} className={iconColor} />
              </div>
            </div>
            <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
            <p className={`text-xs mt-1.5 font-medium ${up ? 'text-emerald-400' : 'text-red-400'}`}>{change}</p>
          </div>
        ))}
      </div>

      {/* Chart + Holdings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Portfolio chart */}
        <div className="lg:col-span-2 glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm font-semibold text-slate-200">Portfolio Performance</h2>
              <p className="text-xs text-slate-500 mt-0.5">Last 90 days</p>
            </div>
            <span
              className="text-xs font-semibold text-emerald-400 px-2.5 py-1 rounded-lg"
              style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}
            >
              +30.6%
            </span>
          </div>
          <div className="h-52">
            <PortfolioChart />
          </div>
        </div>

        {/* Top holdings */}
        <div className="glass rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-slate-200 mb-4">Top Holdings</h2>
          <div className="space-y-3">
            {topHoldings.map((h, i) => (
              <div key={h.ticker} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold text-purple-200"
                    style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3), rgba(99, 102, 241, 0.2))', border: '1px solid rgba(139, 92, 246, 0.2)' }}
                  >
                    {h.ticker.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-200">{h.ticker}</p>
                    <p className="text-[11px] text-slate-500">{h.allocation.toFixed(1)}% of portfolio</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-100">${h.value.toLocaleString()}</p>
                  <p className={`text-[11px] flex items-center justify-end gap-0.5 font-medium mt-0.5 ${h.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {h.pnl >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                    {h.pnlPct.toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts + Recent News */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Alerts */}
        <div className="glass rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-slate-200 mb-4">Recent Alerts</h2>
          <div className="space-y-2.5">
            {alerts.map((a, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${a.type === 'up' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-red-400 shadow-[0_0_8px_rgba(239,68,68,0.6)]'}`} />
                <div>
                  <p className="text-xs text-slate-300">{a.text}</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent news */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-200">Latest News</h2>
            <a href="/feed" className="text-xs font-medium text-purple-400 hover:text-purple-300 transition-colors">View all →</a>
          </div>
          <div className="space-y-3">
            {recentNews.map(n => (
              <div key={n.id} className="pb-3 border-b border-white/[0.04] last:border-0 last:pb-0">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <p className="text-xs font-medium text-slate-200 leading-relaxed line-clamp-2">{n.title}</p>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold shrink-0 ${
                    n.sentiment === 'bullish' ? 'bg-emerald-500/15 text-emerald-400'
                    : n.sentiment === 'bearish' ? 'bg-red-500/15 text-red-400'
                    : 'bg-slate-500/15 text-slate-400'
                  }`}>
                    {n.sentiment}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">{n.source} · {n.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
