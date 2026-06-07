import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, Play, Check } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { LanguagePill, AIBadge } from '../components/ui/Badge'
import { cn } from '../lib/utils'

const qualities = [
  { id: 'standard', name: 'Standard', desc: 'Fast processing, good for drafts and internal review' },
  { id: 'professional', name: 'Professional', desc: 'Balanced quality and speed for published content' },
  { id: 'premium', name: 'Premium', desc: 'Highest fidelity voices and translation accuracy' },
]

const voiceStyles = ['Natural', 'Expressive', 'Formal', 'Energetic']

export function NewJobStep1() {
  const [url, setUrl] = useState('https://youtube.com/watch?v=dQw4w9WgXcQ')
  const hasVideo = url.includes('youtube')

  return (
    <AppShell breadcrumb={['Studio', 'New Translation']}>
      <div className="max-w-2xl mx-auto">
        <StepIndicator current={1} />
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] mt-8 mb-2">Add your video</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-6">Paste a YouTube URL to get started</p>
        <Input label="Video URL" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..." />
        {hasVideo && (
          <Card className="mt-6 overflow-hidden">
            <div className="flex gap-4 p-4">
              <img src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=320&h=180&fit=crop" alt="" className="w-48 h-28 rounded-lg object-cover shrink-0" />
              <div>
                <h3 className="font-medium text-[var(--text-primary)]">How to Build a Global Brand in 2025</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Northlight Media</p>
                <div className="flex gap-4 mt-3 text-xs text-[var(--text-tertiary)] font-mono">
                  <span>18:42</span><span>Published Jun 1, 2026</span><span>248K views</span>
                </div>
              </div>
            </div>
          </Card>
        )}
        <div className="flex justify-end mt-8">
          <Link to="/new-job/configure"><Button disabled={!hasVideo}>Confirm & Continue</Button></Link>
        </div>
      </div>
    </AppShell>
  )
}

export function NewJobStep2() {
  const [quality, setQuality] = useState('professional')
  const [options, setOptions] = useState({ voiceover: true, subtitles: true, srt: true, clips: true, clone: false })

  return (
    <AppShell breadcrumb={['Studio', 'New Translation', 'Configure']}>
      <div className="max-w-2xl mx-auto">
        <StepIndicator current={2} />
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] mt-8 mb-6">Configure translation</h1>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)]">Source language</label>
            <div className="mt-2 flex items-center gap-2 px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)]">
              <span>🇬🇧</span><span className="text-sm">English</span><AIBadge /><span className="text-xs text-[var(--text-tertiary)] ml-auto">Auto-detected</span>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)]">Target languages</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {['Spanish', 'French', 'Arabic', 'Portuguese'].map((l) => <LanguagePill key={l} lang={l} />)}
              <button className="px-3 py-1 rounded-full text-xs border border-dashed border-[var(--border-default)] text-[var(--text-tertiary)]">+ Add language</button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-3 block">Translation quality</label>
            <div className="space-y-2">
              {qualities.map((q) => (
                <button key={q.id} onClick={() => setQuality(q.id)} className={cn('w-full p-4 rounded-lg border text-left transition-all', quality === q.id ? 'border-[#6C47FF] bg-[#6C47FF10]' : 'border-[var(--border-subtle)] hover:border-[var(--border-default)]')}>
                  <p className="font-medium text-[var(--text-primary)]">{q.name}</p>
                  <p className="text-xs text-[var(--text-tertiary)] mt-1">{q.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-3 block">Output options</label>
            <div className="space-y-2">
              {[
                { key: 'voiceover', label: 'Translated voiceover', locked: false },
                { key: 'subtitles', label: 'Subtitles / captions embedded', locked: false },
                { key: 'srt', label: 'SRT file download', locked: false },
                { key: 'clips', label: 'Generate short clips (~12 clips)', locked: false },
                { key: 'clone', label: 'Voice cloning', locked: true },
              ].map(({ key, label, locked }) => (
                <label key={key} className={cn('flex items-center gap-3 p-3 rounded-lg', locked ? 'opacity-60' : 'hover:bg-[var(--bg-tertiary)]')}>
                  <input type="checkbox" checked={options[key as keyof typeof options]} disabled={locked} onChange={() => !locked && setOptions((o) => ({ ...o, [key]: !o[key as keyof typeof o] }))} />
                  <span className="text-sm text-[var(--text-primary)]">{label}</span>
                  {locked && <span className="ml-auto flex items-center gap-1 text-xs text-[var(--text-tertiary)]"><Lock className="w-3 h-3" /> Studio plan</span>}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <Link to="/new-job"><Button variant="ghost">Back</Button></Link>
          <Link to="/new-job/voice"><Button>Continue</Button></Link>
        </div>
      </div>
    </AppShell>
  )
}

export function NewJobStep3() {
  return (
    <AppShell breadcrumb={['Studio', 'New Translation', 'Voice Settings']}>
      <div className="max-w-2xl mx-auto">
        <StepIndicator current={3} />
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] mt-8 mb-6">Voice settings</h1>
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-3 block">Voice style</label>
            <div className="grid grid-cols-2 gap-2">
              {voiceStyles.map((s) => (
                <button key={s} className={cn('p-3 rounded-lg border text-sm', s === 'Natural' ? 'border-[#6C47FF] bg-[#6C47FF10] text-[var(--text-primary)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]')}>{s}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-3 block">Speaking pace</label>
            <input type="range" min="0" max="2" defaultValue="1" className="w-full accent-[#6C47FF]" />
            <div className="flex justify-between text-xs text-[var(--text-tertiary)] mt-1"><span>Slower</span><span>Match original</span><span>Faster</span></div>
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-3 block">Preview per language</label>
            {['Spanish', 'French', 'Arabic'].map((lang) => (
              <div key={lang} className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] mb-2">
                <LanguagePill lang={lang} />
                <Button variant="ghost" size="sm" icon={<Play className="w-4 h-4" />}>Preview</Button>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between mt-8">
          <Link to="/new-job/configure"><Button variant="ghost">Back</Button></Link>
          <Link to="/new-job/review"><Button>Continue</Button></Link>
        </div>
      </div>
    </AppShell>
  )
}

export function NewJobStep4() {
  return (
    <AppShell breadcrumb={['Studio', 'New Translation', 'Review']}>
      <div className="max-w-2xl mx-auto">
        <StepIndicator current={4} />
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] mt-8 mb-6">Review & submit</h1>
        <Card className="p-6 space-y-4">
          <SummaryRow label="Video" value="How to Build a Global Brand in 2025" />
          <SummaryRow label="Source" value="English 🇬🇧" />
          <SummaryRow label="Targets" value="Spanish, French, Arabic, Portuguese" />
          <SummaryRow label="Quality" value="Professional" />
          <SummaryRow label="Outputs" value="Voiceover, Subtitles, SRT, Short clips" />
          <div className="border-t border-[var(--border-subtle)] pt-4 flex justify-between">
            <span className="text-sm text-[var(--text-secondary)]">Estimated processing time</span>
            <span className="text-sm font-medium text-[var(--text-primary)]">~24 minutes</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-[var(--text-secondary)]">Minutes cost</span>
            <span className="text-sm font-medium gradient-text">38 minutes</span>
          </div>
        </Card>
        <div className="flex justify-between mt-8">
          <Link to="/new-job/voice"><Button variant="ghost">Back</Button></Link>
          <Link to="/job/1"><Button size="lg">Start Translation</Button></Link>
        </div>
      </div>
    </AppShell>
  )
}

function StepIndicator({ current }: { current: number }) {
  const steps = ['Add Video', 'Configure', 'Voice', 'Review']
  return (
    <div className="flex gap-2">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className={cn('w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium', i + 1 < current ? 'gradient-bg text-white' : i + 1 === current ? 'border-2 border-[#6C47FF] text-[#6C47FF]' : 'bg-[var(--bg-tertiary)] text-[var(--text-tertiary)]')}>
            {i + 1 < current ? <Check className="w-4 h-4" /> : i + 1}
          </div>
          <span className={cn('text-sm hidden sm:inline', i + 1 === current ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]')}>{s}</span>
          {i < steps.length - 1 && <div className="w-8 h-px bg-[var(--border-subtle)] hidden sm:block" />}
        </div>
      ))}
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-[var(--text-secondary)]">{label}</span>
      <span className="text-[var(--text-primary)] font-medium text-right max-w-[60%]">{value}</span>
    </div>
  )
}
