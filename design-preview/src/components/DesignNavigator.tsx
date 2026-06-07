import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Layers, X, Sun, Moon, Monitor } from 'lucide-react'
import { cn } from '../lib/utils'

const screens = [
  { group: 'Design System', items: [
    { path: '/design-system', label: 'Tokens & Components' },
  ]},
  { group: 'Marketing', items: [
    { path: '/', label: 'Landing Page' },
    { path: '/auth/signup', label: 'Sign Up' },
    { path: '/auth/signin', label: 'Sign In' },
  ]},
  { group: 'Onboarding', items: [
    { path: '/onboarding/1', label: 'Step 1 — Persona' },
    { path: '/onboarding/2', label: 'Step 2 — Source Language' },
    { path: '/onboarding/3', label: 'Step 3 — Target Languages' },
    { path: '/onboarding/complete', label: 'Completion' },
  ]},
  { group: 'App', items: [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/new-job', label: 'New Job — Add Video' },
    { path: '/new-job/configure', label: 'New Job — Configure' },
    { path: '/new-job/voice', label: 'New Job — Voice Settings' },
    { path: '/new-job/review', label: 'New Job — Review' },
    { path: '/job/1', label: 'Job Detail / Processing' },
    { path: '/clips/editor', label: 'Clip Editor' },
    { path: '/analytics', label: 'Analytics' },
    { path: '/team', label: 'Team Management' },
    { path: '/billing', label: 'Billing & Plans' },
    { path: '/settings', label: 'Settings' },
  ]},
  { group: 'Mobile', items: [
    { path: '/mobile/dashboard', label: 'Mobile Dashboard' },
    { path: '/mobile/new-job', label: 'Mobile New Job' },
    { path: '/mobile/job', label: 'Mobile Job Monitor' },
  ]},
]

export function DesignNavigator({ theme, onThemeChange }: { theme: 'dark' | 'light'; onThemeChange: (t: 'dark' | 'light') => void }) {
  const [open, setOpen] = useState(true)
  const location = useLocation()

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full gradient-bg text-white text-sm font-medium shadow-lg hover:brightness-110 transition-all"
      >
        <Monitor className="w-4 h-4" />
        Design Preview
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 w-72 max-h-[70vh] rounded-xl bg-[#111318] border border-[#383B45] shadow-lg flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#2A2D35]">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#6C47FF]" />
          <span className="text-sm font-semibold text-[#F0F2F7]">Studiodub Design</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')} className="p-1.5 rounded hover:bg-[#1A1D24] text-[#9CA3B0]">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setOpen(false)} className="p-1.5 rounded hover:bg-[#1A1D24] text-[#9CA3B0]">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="overflow-y-auto flex-1 p-2">
        {screens.map((group) => (
          <div key={group.group} className="mb-3">
            <p className="px-+2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#5C6270]">{group.group}</p>
            {group.items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'block px-3 py-2 rounded-lg text-[13px] transition-colors',
                  location.pathname === item.path
                    ? 'bg-[#1A1D24] text-[#F0F2F7] font-medium'
                    : 'text-[#9CA3B0] hover:bg-[#1A1D24] hover:text-[#F0F2F7]'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="px-4 py-2 border-t border-[#2A2D35] text-[10px] text-[#5C6270]">
        studiodub.com — Design Preview v1.0
      </div>
    </div>
  )
}
