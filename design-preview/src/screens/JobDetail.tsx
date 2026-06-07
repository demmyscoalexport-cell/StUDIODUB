import { Download, Play } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button, IconButton } from '../components/ui/Button'
import { Card, ProgressBar } from '../components/ui/Card'
import { StatusBadge, LanguagePill } from '../components/ui/Badge'
import { projects, pipelineStages } from '../data/mock'

const logEntries = [
  { time: '14:32:01', msg: 'Job queued — priority: normal' },
  { time: '14:32:03', msg: 'Extracting audio from source video...' },
  { time: '14:32:18', msg: 'Audio extracted — 18:42 duration, 48kHz stereo' },
  { time: '14:32:20', msg: 'Starting transcription (English)...' },
  { time: '14:33:45', msg: 'Transcription complete — 2,847 words detected' },
  { time: '14:33:48', msg: 'Translating to Spanish, French, Arabic, Portuguese...' },
  { time: '14:35:12', msg: 'Spanish translation complete ✓' },
  { time: '14:35:58', msg: 'French translation complete ✓' },
  { time: '14:36:41', msg: 'Synthesising Spanish voiceover...' },
  { time: '14:37:02', msg: 'Arabic translation in progress...' },
]

const outputs = [
  { lang: 'Spanish', type: 'MP4 Dubbed', size: '842 MB', ready: true },
  { lang: 'French', type: 'MP4 Dubbed', size: '838 MB', ready: true },
  { lang: 'Spanish', type: 'SRT Subtitles', size: '24 KB', ready: true },
  { lang: 'Arabic', type: 'MP4 Dubbed', size: '—', ready: false },
  { lang: 'Portuguese', type: 'MP4 Dubbed', size: '—', ready: false },
]

const clips = [
  { title: 'Global Brand Tip #1', duration: '0:32', thumb: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=120&h=213&fit=crop' },
  { title: 'Why Localisation Matters', duration: '0:45', thumb: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=120&h=213&fit=crop' },
  { title: 'Market Expansion 2025', duration: '0:28', thumb: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=120&h=213&fit=crop' },
  { title: 'Voice AI Demo', duration: '0:38', thumb: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=120&h=213&fit=crop' },
]

export function JobDetail() {
  const job = projects[0]

  return (
    <AppShell breadcrumb={['Studio', 'Projects', job.title.slice(0, 30) + '...']}>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Processing banner */}
        <div className="gradient-border p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">Translating — Stage 4 of 6: Synthesise</p>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">Estimated 8 minutes remaining</p>
          </div>
          <Button variant="ghost" size="sm">Cancel Job</Button>
        </div>

        {/* Video header */}
        <div className="flex gap-6">
          <img src={job.thumbnail} alt="" className="w-80 h-44 rounded-xl object-cover shrink-0" />
          <div>
            <div className="flex items-center gap-3 mb-2">
              <StatusBadge status="processing" />
              <span className="text-xs font-mono text-[var(--text-tertiary)]">{job.duration}</span>
            </div>
            <h1 className="text-xl font-semibold text-[var(--text-primary)]">{job.title}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{job.channel} · {job.date}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <LanguagePill lang={job.source} />
              {job.targets.map((t) => <LanguagePill key={t} lang={t} />)}
            </div>
          </div>
        </div>

        {/* Progress */}
        <Card className="p-5">
          <ProgressBar stages={pipelineStages} current={3} percent={68} />
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Status log */}
          <Card className="p-4">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Status Log</h2>
            <div className="bg-[var(--bg-primary)] rounded-lg p-3 h-64 overflow-y-auto font-mono text-xs space-y-1">
              {logEntries.map((e, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-[var(--text-tertiary)] shrink-0">{e.time}</span>
                  <span className="text-[var(--text-secondary)]">{e.msg}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Outputs */}
          <Card className="p-4">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Output Files</h2>
            <div className="space-y-2">
              {outputs.map((o, i) => (
                <div key={i} className={cn('flex items-center gap-3 p-3 rounded-lg border', o.ready ? 'border-[var(--border-subtle)]' : 'border-dashed border-[var(--border-subtle)] opacity-50')}>
                  <LanguagePill lang={o.lang} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--text-primary)]">{o.type}</p>
                    <p className="text-xs text-[var(--text-tertiary)] font-mono">{o.size}</p>
                  </div>
                  {o.ready ? (
                    <div className="flex gap-1">
                      <IconButton size="sm"><Download className="w-4 h-4" /></IconButton>
                      <IconButton size="sm"><Play className="w-4 h-4" /></IconButton>
                    </div>
                  ) : (
                    <span className="text-xs text-[var(--text-tertiary)]">Pending...</span>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Short clips */}
        <div>
          <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Short Clips</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {clips.map((clip) => (
              <Card key={clip.title} className="overflow-hidden group cursor-pointer">
                <div className="relative aspect-[9/16]">
                  <img src={clip.thumb} alt="" className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-mono bg-black/70 text-white">{clip.duration}</span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-medium text-[var(--text-primary)] line-clamp-2">{clip.title}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

function cn(...c: string[]) { return c.filter(Boolean).join(' ') }
