import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, FolderOpen, Globe, Mic, Scissors, BarChart3,
  Settings, CreditCard, Users, Code, Bell, Search, MoreHorizontal,
} from 'lucide-react'
import { Logo } from '../ui/Logo'
import { PlanBadge } from '../ui/Badge'
import { user } from '../../data/mock'
import { cn } from '../../lib/utils'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/projects', icon: FolderOpen, label: 'Projects' },
  { to: '/languages', icon: Globe, label: 'Languages' },
  { to: '/voiceover', icon: Mic, label: 'Voiceover' },
  { to: '/clips', icon: Scissors, label: 'Clips' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/team', icon: Users, label: 'Team' },
  { to: '/billing', icon: CreditCard, label: 'Billing' },
  { to: '/settings', icon: Settings, label: 'Settings' },
  { to: '/api', icon: Code, label: 'API' },
]

export function AppShell({ children, title, breadcrumb }: { children: React.ReactNode; title?: string; breadcrumb?: string[] }) {
  const location = useLocation()

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)]">
      <aside className="w-60 shrink-0 bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)] flex flex-col">
        <div className="p-5 border-b border-[var(--border-subtle)]">
          <Logo />
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {navItems.map(({ to, icon: Icon, label }) => {
            const active = location.pathname === to || location.pathname.startsWith(to + '/')
            return (
              <NavLink
                key={to}
                to={to}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all relative',
                  active
                    ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] font-medium'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                )}
              >
                {active && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r gradient-bg" />}
                <Icon className={cn('w-5 h-5', active && 'text-[#6C47FF]')} />
                {label}
              </NavLink>
            )
          })}
        </nav>
        <div className="p-4 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-xs font-semibold text-white">
              {user.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)] truncate">{user.name}</p>
              <PlanBadge plan={user.plan} />
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 shrink-0 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center px-6 gap-6">
          <div className="flex items-center gap-2 text-sm min-w-0">
            {breadcrumb ? (
              breadcrumb.map((b, i) => (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && <span className="text-[var(--text-tertiary)]">/</span>}
                  <span className={i === breadcrumb.length - 1 ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}>{b}</span>
                </span>
              ))
            ) : (
              <span className="text-[var(--text-primary)] font-medium">{title}</span>
            )}
          </div>
          <div className="flex-1 max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
              <input
                placeholder="Search projects, languages..."
                className="w-full h-9 pl-10 pr-4 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[#6C47FF]"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
              {user.credits} min left
            </span>
            <button className="relative p-2 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF4D6A]" />
            </button>
            <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-xs font-semibold text-white">
              {user.avatar}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  )
}

export function MobileShell({ children }: { children: React.ReactNode }) {
  const bottomNav = [
    { to: '/mobile/dashboard', icon: LayoutDashboard, label: 'Home' },
    { to: '/new-job', icon: FolderOpen, label: 'Projects' },
    { to: '/new-job', icon: Globe, label: 'New' },
    { to: '/analytics', icon: BarChart3, label: 'Stats' },
    { to: '/settings', icon: MoreHorizontal, label: 'More' },
  ]

  return (
    <div className="max-w-[390px] mx-auto min-h-screen bg-[var(--bg-primary)] flex flex-col">
      <header className="h-14 px-4 flex items-center justify-between border-b border-[var(--border-subtle)]">
        <Logo size="sm" />
        <div className="flex items-center gap-2">
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">{user.credits} min</span>
          <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center text-[10px] font-semibold text-white">{user.avatar}</div>
        </div>
      </header>
      <main className="flex-1 overflow-auto pb-20">{children}</main>
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] h-16 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex items-center justify-around px-2">
        {bottomNav.map(({ to, icon: Icon, label }) => (
          <NavLink key={label} to={to} className="flex flex-col items-center gap-0.5 text-[var(--text-tertiary)] text-[10px]">
            <Icon className="w-5 h-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
