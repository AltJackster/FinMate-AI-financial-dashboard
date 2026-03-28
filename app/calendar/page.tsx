'use client'
import { useState, useMemo } from 'react'
import { CalendarDays, TrendingUp, BarChart2, AlertCircle } from 'lucide-react'
import { calendarEvents, type CalendarEvent } from '@/lib/mock-data'

type Filter = 'all' | 'earnings' | 'economic' | 'dividend'

const IMPORTANCE_COLOUR = {
  high: 'text-red-400 bg-red-500/10 border-red-500/20',
  medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  low: 'text-slate-400 bg-slate-500/10 border-slate-500/20',
}

function formatDate(d: string) {
  const date = new Date(d + 'T12:00:00')
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

function isToday(d: string) {
  return d === '2026-03-20'
}

function EarningsCard({ ev }: { ev: CalendarEvent }) {
  const epsUp = ev.expectedEps !== undefined && ev.previousEps !== undefined && ev.expectedEps > ev.previousEps
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors">
      <div className="w-9 h-9 rounded-lg bg-purple-600/20 flex items-center justify-center shrink-0">
        <TrendingUp size={15} className="text-purple-400" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-slate-100">{ev.company}</p>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-600/20 text-purple-300 font-mono">{ev.ticker}</span>
          </div>
          <span className={`text-[10px] px-2 py-0.5 rounded border font-medium shrink-0 ${IMPORTANCE_COLOUR[ev.importance]}`}>
            {ev.importance}
          </span>
        </div>
        {ev.expectedEps !== undefined && (
          <div className="flex items-center gap-4 mt-2 text-xs">
            <span className="text-slate-400">
              Est. EPS: <span className={`font-medium ${epsUp ? 'text-green-400' : 'text-red-400'}`}>
                {ev.expectedEps >= 0 ? '+' : ''}${ev.expectedEps.toFixed(2)}
              </span>
            </span>
            <span className="text-slate-400">
              Prev: <span className="text-slate-300 font-medium">${ev.previousEps?.toFixed(2)}</span>
            </span>
            {epsUp && <span className="text-green-400 text-[10px]">▲ Expected Beat</span>}
          </div>
        )}
        {ev.time && <p className="text-[11px] text-slate-500 mt-1">{ev.time}</p>}
      </div>
    </div>
  )
}

function EconomicCard({ ev }: { ev: CalendarEvent }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
        ev.importance === 'high' ? 'bg-red-500/20' : ev.importance === 'medium' ? 'bg-yellow-500/20' : 'bg-slate-500/20'
      }`}>
        <BarChart2 size={15} className={
          ev.importance === 'high' ? 'text-red-400' : ev.importance === 'medium' ? 'text-yellow-400' : 'text-slate-400'
        } />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-slate-100">{ev.event}</p>
          <span className={`text-[10px] px-2 py-0.5 rounded border font-medium shrink-0 ${IMPORTANCE_COLOUR[ev.importance]}`}>
            {ev.importance}
          </span>
        </div>
        {ev.time && <p className="text-[11px] text-slate-500 mt-1">{ev.time} ET</p>}
      </div>
    </div>
  )
}

function DividendCard({ ev }: { ev: CalendarEvent }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors">
      <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
        <AlertCircle size={15} className="text-blue-400" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-slate-100">{ev.company}</p>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-600/20 text-blue-300 font-mono">{ev.ticker}</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded border font-medium text-blue-400 bg-blue-500/10 border-blue-500/20">
            Dividend
          </span>
        </div>
        {ev.time && <p className="text-[11px] text-slate-500 mt-1">{ev.time}</p>}
      </div>
    </div>
  )
}

export default function CalendarPage() {
  const [filter, setFilter] = useState<Filter>('all')

  const grouped = useMemo(() => {
    const filtered = calendarEvents.filter(e => filter === 'all' || e.type === filter)
    const map = new Map<string, CalendarEvent[]>()
    for (const ev of filtered) {
      const list = map.get(ev.date) ?? []
      list.push(ev)
      map.set(ev.date, list)
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b))
  }, [filter])

  const counts = useMemo(() => ({
    earnings: calendarEvents.filter(e => e.type === 'earnings').length,
    economic: calendarEvents.filter(e => e.type === 'economic').length,
    dividend: calendarEvents.filter(e => e.type === 'dividend').length,
  }), [])

  return (
    <div className="p-6 space-y-5">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold gradient-text">Economic Calendar</h1>
        <p className="text-slate-400 text-sm mt-1">Earnings, economic events & dividends</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Earnings', count: counts.earnings, colour: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
          { label: 'Economic', count: counts.economic, colour: 'text-red-400 bg-red-500/10 border-red-500/20' },
          { label: 'Dividends', count: counts.dividend, colour: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
        ].map(c => (
          <div key={c.label} className="glass rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-slate-100">{c.count}</p>
            <p className="text-xs text-slate-400 mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-1">
        {(['all', 'earnings', 'economic', 'dividend'] as Filter[]).map(f => (
          <button
            key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
              filter === f
                ? 'bg-purple-600/30 text-purple-300 border border-purple-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
            }`}
          >
            {f === 'all' ? 'All Events' : f}
          </button>
        ))}
      </div>

      {/* Event list grouped by date */}
      <div className="space-y-6">
        {grouped.map(([date, events]) => (
          <div key={date}>
            {/* Date header */}
            <div className="flex items-center gap-3 mb-3">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
                isToday(date) ? 'bg-purple-600/30 border border-purple-500/30' : 'bg-white/[0.04]'
              }`}>
                <CalendarDays size={12} className={isToday(date) ? 'text-purple-400' : 'text-slate-500'} />
                <span className={`text-xs font-semibold ${isToday(date) ? 'text-purple-300' : 'text-slate-400'}`}>
                  {formatDate(date)}
                  {isToday(date) && <span className="ml-1.5 text-[10px] bg-purple-500/30 text-purple-200 px-1.5 py-0.5 rounded">TODAY</span>}
                </span>
              </div>
              <div className="flex-1 h-px bg-white/[0.04]" />
              <span className="text-xs text-slate-600">{events.length} event{events.length !== 1 ? 's' : ''}</span>
            </div>

            {/* Events */}
            <div className="space-y-2 pl-2">
              {events.map(ev => (
                ev.type === 'earnings' ? <EarningsCard key={ev.id} ev={ev} />
                : ev.type === 'dividend' ? <DividendCard key={ev.id} ev={ev} />
                : <EconomicCard key={ev.id} ev={ev} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
