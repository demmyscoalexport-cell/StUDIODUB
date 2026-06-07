import { Link } from 'react-router-dom'
import { Upload, Bell } from 'lucide-react'
import { MobileShell } from '../components/layout/AppShell'
import { Button } from '../components/ui/Button'
import { StatCard, JobCard, ProgressBar, Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { projects, stats, pipelineStages } from '../data/mock'

export function MobileDashboard() {
  return (
    <MobileShell>
      <div className="p-4 space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Welcome, Alex</h1>
          <p className="text-xs text-[var(--text-secondary)]">Your studio at a glance</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Videos" value={stats.videosTranslated} />
          <StatCard label="Languages" value={stats.languagesActive} />
          <StatCard label="Minutes" value={`${stats.minutesUsed}/${stats.minutesTotal}`} />
          <StatCard label="Clips" value={stats.clipsGenerated} />
        </div>

        <Link to="/mobile/new-job"><Button className="w-full" size="lg" icon={<Upload className="w-5 h-5" />}>Translate New Video</Button></Link>

        <Card className="p-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Active Job</h2>
          <p className="text-xs text-[var(--text-secondary)] mb-3 truncate">{projects[0].title}</p>
          <ProgressBar stages={pipelineStages} current={3} percent={68} />
        </Card>

        <div>
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Recent</h2>
          <div className="space-y-2">
            {projects.slice(0, 3).map((p) => (
              <Link key={p.id} to="/mobile/job"><JobCard project={p} layout="grid" /></Link>
            ))}
          </div>
        </div>
      </div>
    </MobileShell>
  )
}

export function MobileNewJob() {
  return (
    <MobileShell>
      <div className="p-4 space-y-6">
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className={`flex-1 h-1 rounded-full ${s === 1 ? 'gradient-bg' : 'bg-[var(--bg-tertiary)]'}`} />
          ))}
        </div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Add your video</h1>
        <Input label="YouTube URL" placeholder="https://youtube.com/watch?v=..." defaultValue="https://youtube.com/watch?v=..." />
        <Card className="overflow-hidden">
          <img src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=390&h=220&fit=crop" alt="" className="w-full h-40 object-cover" />
          <div className="p-4">
            <h3 className="text-sm font-medium text-[var(--text-primary)]">How to Build a Global Brand in 2025</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Northlight Media · 18:42</p>
          </div>
        </Card>
        <Link to="/mobile/job"><Button className="w-full" size="lg">Start Translation</Button></Link>
      </div>
    </MobileShell>
  )
}

export function MobileJobMonitor() {
  return (
    <MobileShell>
      <div className="p-4 space-y-4">
        <div className="gradient-border p-3">
          <p className="text-sm font-medium text-[var(--text-primary)]">Translating — Synthesise</p>
          <p className="text-xs text-[var(--text-secondary)]">~8 min remaining</p>
        </div>
        <img src={projects[0].thumbnail} alt="" className="w-full h-44 rounded-xl object-cover" />
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">{projects[0].title}</h1>
        <Card className="p-4">
          <ProgressBar stages={pipelineStages} current={3} percent={68} />
        </Card>
        <Card className="p-3">
          <h2 className="text-xs font-semibold text-[var(--text-primary)] mb-2">Status Log</h2>
          <div className="font-mono text-[10px] space-y-1 text-[var(--text-secondary)] max-h-40 overflow-y-auto">
            <p><span className="text-[var(--text-tertiary)]">14:35:12</span> Spanish translation complete ✓</p>
            <p><span className="text-[var(--text-tertiary)]">14:35:58</span> French translation complete ✓</p>
            <p><span className="text-[var(--text-tertiary)]">14:36:41</span> Synthesising Spanish voiceover...</p>
            <p><span className="text-[var(--text-tertiary)]">14:37:02</span> Arabic translation in progress...</p>
          </div>
        </Card>
        <Link to="/dashboard"><Button variant="secondary" className="w-full">View on Desktop</Button></Link>
      </div>
    </MobileShell>
  )
}

export function MobileNotifications() {
  const notifications = [
    { type: 'success', title: 'Translation complete', desc: 'Sunday Service — Faith Over Fear', time: '2 min ago' },
    { type: 'processing', title: 'Job in progress', desc: 'Global Brand 2025 — 68% complete', time: '15 min ago' },
    { type: 'warning', title: 'Usage at 72%', desc: '358 of 500 minutes used', time: '1 hr ago' },
    { type: 'error', title: 'Job failed', desc: 'Quarterly Earnings Review Q2', time: '3 days ago' },
  ]

  const colors: Record<string, string> = { success: '#00C896', processing: '#A855F7', warning: '#FFB020', error: '#FF4D6A' }

  return (
    <MobileShell>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-6">
          <Bell className="w-5 h-5 text-[var(--text-primary)]" />
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Notifications</h1>
        </div>
        <div className="space-y-3">
          {notifications.map((n) => (
            <Card key={n.title} className="p-4 flex gap-3">
              <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: colors[n.type] }} />
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">{n.title}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{n.desc}</p>
                <p className="text-[10px] text-[var(--text-tertiary)] mt-1">{n.time}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MobileShell>
  )
}
