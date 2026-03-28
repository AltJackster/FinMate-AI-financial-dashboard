'use client'

import { useState, useRef, useEffect } from 'react'
import { Search, Sparkles, X, Loader2 } from 'lucide-react'

const SUGGESTIONS = [
  'What are analysts saying about NVDA?',
  'Explain the latest Fed rate decision',
  'BTC price outlook this quarter',
  'What is the yield curve signaling?',
  'Top earnings reports this week',
]

export default function AiSearchBar() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const responseRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (response && responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight
    }
  }, [response])

  async function handleSearch(q?: string) {
    const text = (q ?? query).trim()
    if (!text || loading) return

    setQuery(text)
    setResponse('')
    setLoading(true)
    setOpen(true)

    try {
      const res = await fetch('/api/ai-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: text }),
      })

      if (!res.ok) throw new Error('Request failed')

      const reader = res.body!.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        setResponse(prev => prev + decoder.decode(value, { stream: true }))
      }
    } catch {
      setResponse('Sorry, something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function clear() {
    setQuery('')
    setResponse('')
    setOpen(false)
    inputRef.current?.focus()
  }

  return (
    <div className="w-full">
      {/* Search input */}
      <div
        className="flex items-center gap-3 rounded-2xl px-4 py-3 transition-all"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: open
            ? '1px solid rgba(139, 92, 246, 0.5)'
            : '1px solid rgba(255,255,255,0.08)',
          boxShadow: open ? '0 0 0 3px rgba(139, 92, 246, 0.1)' : 'none',
        }}
      >
        <Sparkles size={16} className="text-purple-400 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="Ask anything about markets, stocks, crypto, macro…"
          className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none"
        />
        {query && (
          <button onClick={clear} className="text-slate-500 hover:text-slate-300 transition-colors">
            <X size={14} />
          </button>
        )}
        <button
          onClick={() => handleSearch()}
          disabled={!query.trim() || loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all disabled:opacity-40"
          style={{ background: 'rgba(124, 58, 237, 0.7)', color: '#e9d5ff' }}
        >
          {loading ? <Loader2 size={12} className="animate-spin" /> : <Search size={12} />}
          Ask
        </button>
      </div>

      {/* Suggestion pills — shown when no response yet */}
      {!open && (
        <div className="flex flex-wrap gap-2 mt-3">
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => handleSearch(s)}
              className="text-[11px] px-2.5 py-1 rounded-full text-slate-400 hover:text-slate-200 transition-colors"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Response panel */}
      {open && (
        <div
          className="mt-3 rounded-2xl p-4"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {loading && !response && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Loader2 size={12} className="animate-spin text-purple-400" />
              Analyzing markets…
            </div>
          )}
          {response && (
            <div
              ref={responseRef}
              className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap max-h-72 overflow-y-auto"
              style={{ scrollbarWidth: 'thin' }}
            >
              {response}
              {loading && <span className="inline-block w-1.5 h-3.5 bg-purple-400 ml-0.5 animate-pulse rounded-sm" />}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
