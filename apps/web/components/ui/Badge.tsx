import { cn } from '@/lib/utils'

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple'

export interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variants: Record<BadgeVariant, string> = {
  default: 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
  success: 'bg-[#00C89620] text-[#00C896] border-[#00C89640]',
  warning: 'bg-[#FFB02020] text-[#FFB020] border-[#FFB02040]',
  error: 'bg-[#FF4D6A20] text-[#FF4D6A] border-[#FF4D6A40]',
  info: 'bg-[#00D4FF20] text-[#00D4FF] border-[#00D4FF40]',
  purple: 'bg-[#6C47FF20] text-[#6C47FF] border-[#6C47FF40]',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function statusBadgeVariant(status: string): BadgeVariant {
  switch (status) {
    case 'COMPLETE':
    case 'READY':
      return 'success'
    case 'PROCESSING':
    case 'QUEUED':
      return 'info'
    case 'FAILED':
      return 'error'
    case 'CANCELLED':
      return 'warning'
    default:
      return 'default'
  }
}
