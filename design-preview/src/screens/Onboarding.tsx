import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Video, Church, Building2, GraduationCap, Briefcase } from 'lucide-react'
import { Logo } from '../components/ui/Logo'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { SearchInput } from '../components/ui/Input'
import { LanguagePill } from '../components/ui/Badge'
import { languages } from '../data/mock'
import { cn } from '../lib/utils'

const personas = [
  { id: 'creator', label: 'Creator', icon: Video, desc: 'YouTubers, podcasters, influencers' },
  { id: 'church', label: 'Church or Ministry', icon: Church, desc: 'Sermons, worship, outreach' },
  { id: 'agency', label: 'Agency', icon: Briefcase, desc: 'Client video localisation' },
  { id: 'enterprise', label: 'Enterprise', icon: Building2, desc: 'Brand & corporate content' },
  { id: 'educator', label: 'Educator', icon: GraduationCap, desc: 'Courses, lectures, training' },
]

const regions = ['European', 'Americas', 'Asian', 'Middle Eastern', 'African']

export function OnboardingStep1() {
  const [selected, setSelected] = useState<string[]>(['creator'])
  return (
    <OnboardingLayout step={1} title="What best describes you?" subtitle="Select all that apply">
      <div className="grid sm:grid-cols-2 gap-3">
        {personas.map(({ id, label, icon: Icon, desc }) => (
          <button
            key={id}
            onClick={() => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])}
            className={cn(
              'p-4 rounded-xl border text-left transition-all',
              selected.includes(id) ? 'border-[#6C47FF] bg-[#6C47FF10] shadow-brand' : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-default)]'
            )}
          >
            <Icon className={cn('w-6 h-6 mb-3', selected.includes(id) ? 'text-[#6C47FF]' : 'text-[var(--text-secondary)]')} />
            <p className="font-medium text-[var(--text-primary)]">{label}</p>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">{desc}</p>
          </button>
        ))}
      </div>
      <div className="flex justify-end mt-8">
        <Link to="/onboarding/2"><Button>Continue</Button></Link>
      </div>
    </OnboardingLayout>
  )
}

export function OnboardingStep2() {
  const [selected, setSelected] = useState('en')
  return (
    <OnboardingLayout step={2} title="What language do you primarily create in?" subtitle="We'll use this as your default source language">
      <SearchInput placeholder="Search languages..." />
      <div className="mt-4 space-y-1 max-h-80 overflow-y-auto">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setSelected(lang.code)}
            className={cn(
              'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors',
              selected === lang.code ? 'bg-[#6C47FF15] border border-[#6C47FF40]' : 'hover:bg-[var(--bg-tertiary)]'
            )}
          >
            <span className="text-xl">{lang.flag}</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-[var(--text-primary)]">{lang.name}</p>
              <p className="text-xs text-[var(--text-tertiary)]">{lang.native}</p>
            </div>
            {selected === lang.code && <Check className="w-5 h-5 text-[#6C47FF]" />}
          </button>
        ))}
      </div>
      <div className="flex justify-between mt-8">
        <Link to="/onboarding/1"><Button variant="ghost">Back</Button></Link>
        <Link to="/onboarding/3"><Button>Continue</Button></Link>
      </div>
    </OnboardingLayout>
  )
}

export function OnboardingStep3() {
  const [selected, setSelected] = useState<string[]>(['es', 'fr', 'ar'])
  return (
    <OnboardingLayout step={3} title="Which audiences do you want to reach?" subtitle="Select target languages — you can always add more later">
      <SearchInput placeholder="Search languages..." />
      <div className="flex flex-wrap gap-2 my-4">
        {selected.map((code) => {
          const lang = languages.find((l) => l.code === code)!
          return <LanguagePill key={code} lang={lang.name} />
        })}
      </div>
      <div className="space-y-6 max-h-72 overflow-y-auto">
        {regions.map((region) => (
          <div key={region}>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">{region}</p>
            {languages.filter((l) => l.region === region).map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelected((s) => s.includes(lang.code) ? s.filter((c) => c !== lang.code) : [...s, lang.code])}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-left"
              >
                <input type="checkbox" checked={selected.includes(lang.code)} readOnly className="rounded" />
                <span>{lang.flag}</span>
                <span className="text-sm text-[var(--text-primary)]">{lang.name}</span>
                <span className="text-xs text-[var(--text-tertiary)]">— {lang.native}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-8">
        <Link to="/onboarding/2"><Button variant="ghost">Back</Button></Link>
        <Link to="/onboarding/complete"><Button>Finish Setup</Button></Link>
      </div>
    </OnboardingLayout>
  )
}

export function OnboardingComplete() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6 shadow-brand">
          <Check className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)] mb-3">Your studio is ready</h1>
        <p className="text-[var(--text-secondary)] mb-8">Start translating your first video and reach audiences worldwide.</p>
        <Link to="/dashboard"><Button size="lg">Go to Dashboard</Button></Link>
      </div>
    </div>
  )
}

function OnboardingLayout({ step, title, subtitle, children }: { step: number; title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col">
      <header className="p-6 flex items-center justify-between">
        <Logo />
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className={cn('w-8 h-1 rounded-full', s <= step ? 'gradient-bg' : 'bg-[var(--bg-tertiary)]')} />
          ))}
        </div>
      </header>
      <div className="flex-1 flex items-start justify-center p-6 pt-12">
        <Card className="w-full max-w-xl p-8">
          <h1 className="text-2xl font-semibold text-[var(--text-primary)] mb-2">{title}</h1>
          <p className="text-sm text-[var(--text-secondary)] mb-6">{subtitle}</p>
          {children}
        </Card>
      </div>
    </div>
  )
}
