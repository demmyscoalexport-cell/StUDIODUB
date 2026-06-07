export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'text-lg', md: 'text-xl', lg: 'text-2xl' }
  const iconSizes = { sm: 'w-6 h-6', md: 'w-8 h-8', lg: 'w-10 h-10' }

  return (
    <div className="flex items-center gap-2.5">
      <div className={iconSizes[size]}>
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          <circle cx="16" cy="16" r="10" stroke="url(#logoGrad)" strokeWidth="1.5" />
          <path d="M8 16c2-3 4.5-4.5 8-4.5s6 1.5 8 4.5" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8 16c2 3 4.5 4.5 8 4.5s6-1.5 8-4.5" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          <path d="M16 8v16M11 11l10 10M21 11L11 21" stroke="url(#logoGrad)" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
          <defs>
            <linearGradient id="logoGrad" x1="4" y1="4" x2="28" y2="28">
              <stop stopColor="#6C47FF" />
              <stop offset="1" stopColor="#00D4FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <span className={cn('font-semibold tracking-tight text-[var(--text-primary)]', sizes[size])}>
        Studio<span className="gradient-text">dub</span>
      </span>
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
