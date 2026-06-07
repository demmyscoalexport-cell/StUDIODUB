'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Film,
  Scissors,
  BarChart3,
  Users,
  CreditCard,
  Settings,
  Plus,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Logo } from './Logo'
import { Button } from './Button'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/jobs', label: 'Jobs', icon: Film },
  { href: '/clips', label: 'Clips', icon: Scissors },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/team', label: 'Team', icon: Users },
  { href: '/billing', label: 'Billing', icon: CreditCard },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export interface SidebarProps {
  organizationName?: string
  plan?: string
  minutesUsed?: number
  minutesAllowance?: number
}

export function Sidebar({ organizationName, plan, minutesUsed = 0, minutesAllowance = 120 }: SidebarProps) {
  const pathname = usePathname()
  const usagePercent = minutesAllowance > 0 ? Math.min(100, (minutesUsed / minutesAllowance) * 100) : 0

  return (
    <aside className="flex h-full w-60 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="border-b border-[var(--border-subtle)] p-4">
        <Logo size="sm" />
      </div>

      <div className="p-4">
        <Link href="/jobs/new">
          <Button className="w-full" size="sm">
            <Plus className="h-4 w-4" />
            New Job
          </Button>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-[#6C47FF15] text-[#6C47FF]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]',
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-[var(--border-subtle)] p-4">
        {organizationName && (
          <p className="truncate text-sm font-medium text-[var(--text-primary)]">{organizationName}</p>
        )}
        {plan && (
          <p className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider">{plan}</p>
        )}
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-[var(--text-tertiary)]">
            <span>Minutes</span>
            <span>
              {minutesUsed} / {minutesAllowance}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
            <div
              className="h-full rounded-full gradient-bg transition-all"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
        </div>
      </div>
    </aside>
  )
}
