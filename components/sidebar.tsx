'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, TrendingUp, Calendar,
  Newspaper, Search, Settings, Zap
} from 'lucide-react'

const nav = [
  { href: '/',          icon: LayoutDashboard, label: 'Dashboard'  },
  { href: '/feed',      icon: Newspaper,       label: 'News Feed'  },
  { href: '/screener',  icon: Search,          label: 'Screener'   },
  { href: '/calendar',  icon: Calendar,        label: 'Calendar'   },
  { href: '/markets',   icon: TrendingUp,      label: 'Markets'    },
  { href: '/settings',  icon: Settings,        label: 'Settings'   },
]

export default function Sidebar() {
  const path = usePathname()

  return (
    <aside
      className="w-16 lg:w-60 h-screen shrink-0 flex flex-col py-5 px-2 lg:px-3"
      style={{
        background: 'linear-gradient(180deg, #080018 0%, #060012 100%)',
        borderRight: '1px solid rgba(139, 92, 246, 0.12)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-2 mb-8">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
            boxShadow: '0 0 20px rgba(124, 58, 237, 0.5), inset 0 1px 0 rgba(255,255,255,0.2)',
          }}
        >
          <Zap size={15} className="text-white" />
        </div>
        <div className="hidden lg:block">
          <span className="text-base font-bold gradient-text">FinMate</span>
          <p className="text-[10px] text-purple-400/60 -mt-0.5">AI Finance</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {nav.map(({ href, icon: Icon, label }) => {
          const active = path === href
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-2 lg:px-3 py-2.5 rounded-xl transition-all duration-200 group relative"
              style={active ? {
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.25), rgba(99, 102, 241, 0.15))',
                border: '1px solid rgba(139, 92, 246, 0.3)',
                boxShadow: '0 0 16px rgba(124, 58, 237, 0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
              } : {
                border: '1px solid transparent',
              }}
            >
              {active && (
                <div
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-r-full"
                  style={{ background: 'linear-gradient(180deg, #a78bfa, #818cf8)' }}
                />
              )}
              <Icon
                size={17}
                className={active ? 'text-purple-300' : 'text-slate-500 group-hover:text-slate-300 transition-colors'}
              />
              <span
                className={`hidden lg:block text-sm font-medium transition-colors ${
                  active ? 'text-purple-200' : 'text-slate-500 group-hover:text-slate-300'
                }`}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </nav>

      {/* Market status */}
      <div
        className="hidden lg:flex items-center gap-2.5 px-3 py-2.5 rounded-xl mx-0"
        style={{
          background: 'rgba(16, 185, 129, 0.06)',
          border: '1px solid rgba(16, 185, 129, 0.15)',
        }}
      >
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <div className="absolute inset-0 w-2 h-2 rounded-full bg-green-400 animate-ping opacity-60" />
        </div>
        <div>
          <p className="text-xs font-medium text-green-400">Markets Open</p>
          <p className="text-[10px] text-slate-500">NYSE · NASDAQ</p>
        </div>
      </div>
    </aside>
  )
}
