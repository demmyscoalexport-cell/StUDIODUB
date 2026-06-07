import { cn } from '../../lib/utils'
import { LANG_COLORS } from '../../lib/utils'
import { Check, Clock, Loader2, X, FileText } from 'lucide-react'

export function LanguagePill({ lang }: { lang: string }) {
  const color = LANG_COLORS[lang] || '#9CA3B0'
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--text-primary)]">
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
      {lang}
    </span>
  )
}

type Status = 'processing' | 'complete' | 'failed' | 'queued' | 'draft'

const statusConfig: Record<Status, { label: string; color: string; icon: React.ReactNode }> = {
  processing: { label: 'Processing', color: '#A855F7', icon: <Loader2 className="w-3 h-3 animate-spin" /> },
  complete: { label: 'Complete', color: '#00C896', icon: <Check className="w-3 h-3" /> },
  failed: { label: 'Failed', color: '#FF4D6A', icon: <X className="w-3 h-3" /> },
  queued: { label: 'Queued', color: '#9CA3B0', icon: <Clock className="w-3 h-3" /> },
  draft: { label: 'Draft', color: '#4D9EFF', icon: <FileText className="w-3 h-3" /> },
}

export function StatusBadge({ status }: { status: Status }) {
  const cfg = statusConfig[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wide',
        status === 'processing' && 'processing-pulse'
      )}
      style={{ backgroundColor: `${cfg.color}20`, color: cfg.color }}
    >
      {cfg.icon}
      {cfg.label}
    </span>
  )
}

export function PlanBadge({ plan }: { plan: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium gradient-bg text-white">
      👑 {plan}
    </span>
  )
}

export function AIBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold gradient-bg text-white">
      ✦ AI
    </span>
  )
}
