import { Button, IconButton } from '../components/ui/Button'
import { Input, SearchInput, Textarea } from '../components/ui/Input'
import { LanguagePill, StatusBadge, PlanBadge, AIBadge } from '../components/ui/Badge'
import { Card, StatCard, ProgressBar } from '../components/ui/Card'
import { pipelineStages } from '../data/mock'

const colors = [
  { name: 'BG Primary', var: '--bg-primary', hex: '#0A0C10' },
  { name: 'BG Secondary', var: '--bg-secondary', hex: '#111318' },
  { name: 'BG Tertiary', var: '--bg-tertiary', hex: '#1A1D24' },
  { name: 'Brand Start', hex: '#6C47FF' },
  { name: 'Brand End', hex: '#00D4FF' },
  { name: 'Success', hex: '#00C896' },
  { name: 'Warning', hex: '#FFB020' },
  { name: 'Error', hex: '#FF4D6A' },
  { name: 'Info', hex: '#4D9EFF' },
  { name: 'Processing', hex: '#A855F7' },
]

const typeScale = [
  { name: 'Display XL', class: 'text-[56px] font-semibold tracking-tight' },
  { name: 'Display LG', class: 'text-[40px] font-semibold tracking-tight' },
  { name: 'Heading 1', class: 'text-[32px] font-semibold tracking-tight' },
  { name: 'Heading 2', class: 'text-2xl font-semibold' },
  { name: 'Heading 3', class: 'text-xl font-medium' },
  { name: 'Body LG', class: 'text-base' },
  { name: 'Body MD', class: 'text-sm' },
  { name: 'Caption', class: 'text-xs' },
  { name: 'Mono', class: 'text-sm font-mono' },
]

export function DesignSystem() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] p-8 max-w-6xl mx-auto space-y-16">
      <div>
        <h1 className="text-4xl font-semibold text-[var(--text-primary)]">Studiodub Design System</h1>
        <p className="text-[var(--text-secondary)] mt-2">Tokens, typography, and component library — v1.0</p>
      </div>

      {/* Colors */}
      <section>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Colour Tokens</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {colors.map((c) => (
            <div key={c.name} className="space-y-2">
              <div className="h-16 rounded-lg border border-[var(--border-subtle)]" style={{ backgroundColor: c.var ? `var(${c.var})` : c.hex }} />
              <p className="text-xs font-medium text-[var(--text-primary)]">{c.name}</p>
              <p className="text-[10px] font-mono text-[var(--text-tertiary)]">{c.hex}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 h-12 rounded-lg gradient-bg" />
        <p className="text-xs text-[var(--text-tertiary)] mt-2">Brand Gradient — #6C47FF → #00D4FF</p>
      </section>

      {/* Typography */}
      <section>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Typography</h2>
        <div className="space-y-4">
          {typeScale.map((t) => (
            <div key={t.name} className="flex items-baseline gap-8 border-b border-[var(--border-subtle)] pb-4">
              <span className="text-xs text-[var(--text-tertiary)] w-24 shrink-0">{t.name}</span>
              <span className={`text-[var(--text-primary)] ${t.class}`}>{t.name === 'Mono' ? '14:32:01 — Processing...' : 'The quick brown fox'}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Buttons */}
      <section>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Buttons</h2>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3 items-center">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">Extra Large</Button>
          </div>
          <IconButton><span className="text-sm">⚙</span></IconButton>
        </div>
      </section>

      {/* Inputs */}
      <section>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Inputs</h2>
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
          <Input label="Text Input" placeholder="Enter text..." />
          <Input label="Error State" placeholder="Invalid" error="This field is required" />
          <SearchInput placeholder="Search..." />
          <Textarea label="Textarea" placeholder="Enter description..." />
        </div>
      </section>

      {/* Badges */}
      <section>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Badges & Pills</h2>
        <div className="flex flex-wrap gap-3">
          {['English', 'Spanish', 'French', 'Arabic', 'Portuguese'].map((l) => <LanguagePill key={l} lang={l} />)}
          <StatusBadge status="processing" />
          <StatusBadge status="complete" />
          <StatusBadge status="failed" />
          <StatusBadge status="queued" />
          <StatusBadge status="draft" />
          <PlanBadge plan="Pro" />
          <AIBadge />
        </div>
      </section>

      {/* Cards & Progress */}
      <section>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Cards & Progress</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <StatCard label="Videos" value="847" trend="+12%" />
          <Card className="p-4">Default Card</Card>
          <Card gradient className="p-4">Gradient Border Card</Card>
        </div>
        <Card className="p-4">
          <ProgressBar stages={pipelineStages} current={3} percent={68} />
        </Card>
      </section>

      {/* Shadows & Radius */}
      <section>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Elevation & Radius</h2>
        <div className="flex flex-wrap gap-6">
          {[
            { label: 'SM', shadow: 'var(--shadow-sm)', radius: '4px' },
            { label: 'MD', shadow: 'var(--shadow-md)', radius: '8px' },
            { label: 'LG', shadow: 'var(--shadow-lg)', radius: '12px' },
            { label: 'Brand', shadow: 'var(--shadow-brand)', radius: '16px' },
          ].map((s) => (
            <div key={s.label} className="w-24 h-24 bg-[var(--bg-secondary)] flex items-center justify-center text-xs text-[var(--text-tertiary)]" style={{ boxShadow: s.shadow, borderRadius: s.radius }}>
              {s.label}
            </div>
          ))}
        </div>
      </section>

      {/* Loading */}
      <section>
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Loading States</h2>
        <div className="space-y-3 max-w-md">
          <div className="h-4 rounded shimmer" />
          <div className="h-4 rounded shimmer w-3/4" />
          <div className="h-20 rounded-lg shimmer" />
        </div>
      </section>
    </div>
  )
}
