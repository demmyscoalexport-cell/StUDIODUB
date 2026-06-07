import Link from 'next/link'
import { cn } from '@/lib/utils'

export interface LogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: { icon: 'h-7 w-7', text: 'text-lg' },
  md: { icon: 'h-8 w-8', text: 'text-xl' },
  lg: { icon: 'h-10 w-10', text: 'text-2xl' },
}

export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const s = sizes[size]

  return (
    <Link href="/" className={cn('inline-flex items-center gap-2.5', className)}>
      <div
        className={cn(
          'flex items-center justify-center rounded-lg gradient-bg shadow-brand',
          s.icon,
        )}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-white" aria-hidden>
          <path
            d="M8 5v14l11-7L8 5z"
            fill="currentColor"
          />
        </svg>
      </div>
      {showText && (
        <span className={cn('font-semibold tracking-tight', s.text)}>
          <span className="gradient-text">Studio</span>
          <span className="text-[var(--text-primary)]">dub</span>
        </span>
      )}
    </Link>
  )
}
