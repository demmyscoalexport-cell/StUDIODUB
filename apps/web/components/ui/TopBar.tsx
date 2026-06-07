'use client'

import { Bell, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface TopBarProps {
  title?: string
  subtitle?: string
  userName?: string
  userEmail?: string
  className?: string
}

export function TopBar({ title, subtitle, userName, userEmail, className }: TopBarProps) {
  const initials = userName
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <header
      className={cn(
        'flex h-14 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-6 backdrop-blur-xl',
        className,
      )}
    >
      <div>
        {title && <h1 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h1>}
        {subtitle && <p className="text-xs text-[var(--text-tertiary)]">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
          <input
            type="search"
            placeholder="Search..."
            className="h-9 w-48 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[#6C47FF] focus:outline-none lg:w-72"
          />
        </div>

        <button
          type="button"
          className="relative rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-[var(--text-primary)]">{userName}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{userEmail}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full gradient-bg text-xs font-semibold text-white">
            {initials ?? '?'}
          </div>
        </div>
      </div>
    </header>
  )
}
