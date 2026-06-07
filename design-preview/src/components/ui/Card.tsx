import { cn } from '../../lib/utils'
import { LanguagePill, StatusBadge } from './Badge'

export function Card({ children, className, gradient }: { children: React.ReactNode; className?: string; gradient?: boolean }) {
  if (gradient) {
    return (
      <div className={cn('gradient-border p-6', className)}>
        <div className="relative z-10">{children}</div>
      </div>
    )
  }
  return (
    <div className={cn('rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]', className)}>
      {children}
    </div>
  )
}

export function StatCard({ label, value, trend }: { label: string; value: string | number; trend?: string }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-[var(--text-secondary)] mb-1">{label}</p>
      <p className="text-2xl font-semibold text-[var(--text-primary)]">{value}</p>
      {trend && <p className="text-xs text-[#00C896] mt-1">{trend}</p>}
    </Card>
  )
}

export function JobCard({ project, layout = 'list' }: { project: typeof import('../../data/mock').projects[0]; layout?: 'list' | 'grid' }) {
  if (layout === 'grid') {
    return (
      <Card className="overflow-hidden hover:border-[var(--border-default)] transition-colors cursor-pointer">
        <img src={project.thumbnail} alt="" className="w-full h-[120px] object-cover" />
        <div className="p-4">
          <h4 className="text-sm font-medium text-[var(--text-primary)] line-clamp-2 mb-2">{project.title}</h4>
          <div className="flex flex-wrap gap-1 mb-2">
            <LanguagePill lang={project.source} />
            {project.targets.slice(0, 2).map((t) => <LanguagePill key={t} lang={t} />)}
          </div>
          <div className="flex items-center justify-between">
            <StatusBadge status={project.status} />
            <span className="text-xs text-[var(--text-tertiary)] font-mono">{project.duration}</span>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors cursor-pointer">
      <img src={project.thumbnail} alt="" className="w-28 h-16 rounded-lg object-cover shrink-0" />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-[var(--text-primary)] truncate">{project.title}</h4>
        <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{project.channel}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          <LanguagePill lang={project.source} />
          {project.targets.map((t) => <LanguagePill key={t} lang={t} />)}
        </div>
      </div>
      <StatusBadge status={project.status} />
      <span className="text-xs text-[var(--text-tertiary)] font-mono w-12 text-right">{project.duration}</span>
      <span className="text-xs text-[var(--text-tertiary)] w-20 text-right">{project.date}</span>
    </div>
  )
}

export function ProgressBar({ stages, current, percent }: { stages: string[]; current: number; percent: number }) {
  return (
    <div className="w-full">
      <div className="flex gap-1 mb-2">
        {stages.map((stage, i) => (
          <div key={stage} className="flex-1">
            <div
              className={cn(
                'h-1.5 rounded-full transition-all',
                i < current ? 'gradient-bg' : i === current ? 'gradient-bg processing-pulse' : 'bg-[var(--bg-tertiary)]'
              )}
            />
            <p className={cn('text-[10px] mt-1 truncate', i <= current ? 'text-[var(--text-secondary)]' : 'text-[var(--text-tertiary)]')}>
              {stage}
            </p>
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <span className="text-xs font-mono text-[var(--text-secondary)]">{percent}%</span>
      </div>
    </div>
  )
}
