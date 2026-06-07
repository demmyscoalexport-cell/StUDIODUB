import { Link } from 'react-router-dom'
import { Upload, History, TrendingUp } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button } from '../components/ui/Button'
import { StatCard, JobCard, ProgressBar, Card } from '../components/ui/Card'
import { projects, stats, pipelineStages } from '../data/mock'

export function Dashboard() {
  const activeJobs = projects.filter((p) => p.status === 'processing')
  const usagePercent = Math.round((stats.minutesUsed / stats.minutesTotal) * 100)

  return (
    <AppShell breadcrumb={['Studio', 'Dashboard']}>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">Welcome back, Alex</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">Your global content studio at a glance</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Videos Translated" value={stats.videosTranslated} trend="+12% this month" />
          <StatCard label="Languages Active" value={stats.languagesActive} />
          <StatCard label="Minutes Used" value={`${stats.minutesUsed}/${stats.minutesTotal}`} />
          <StatCard label="Clips Generated" value={stats.clipsGenerated} trend="+28 this week" />
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/new-job"><Button size="lg" icon={<Upload className="w-5 h-5" />}>Translate New Video</Button></Link>
          <Button variant="secondary" icon={<Upload className="w-4 h-4" />}>Batch Upload</Button>
          <Button variant="ghost" icon={<History className="w-4 h-4" />}>Browse History</Button>
        </div>

        {activeJobs.length > 0 && (
          <Card className="p-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Active Jobs</h2>
            {activeJobs.map((job) => (
              <Link key={job.id} to={`/job/${job.id}`} className="block mb-4 last:mb-0">
                <div className="flex items-center gap-4 mb-2">
                  <img src={job.thumbnail} alt="" className="w-16 h-10 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">{job.title}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">Est. 8 min remaining</p>
                  </div>
                </div>
                <ProgressBar stages={pipelineStages} current={3} percent={job.progress} />
              </Link>
            ))}
          </Card>
        )}

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Recent Projects</h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="divide-y divide-[var(--border-subtle)]">
            {projects.slice(0, 5).map((p) => (
              <Link key={p.id} to={`/job/${p.id}`}><JobCard project={p} /></Link>
            ))}
          </div>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Language Performance</h2>
            <div className="space-y-3">
              {[
                { lang: 'Spanish', pct: 85 },
                { lang: 'French', pct: 62 },
                { lang: 'Arabic', pct: 48 },
                { lang: 'Portuguese', pct: 35 },
                { lang: 'Mandarin', pct: 28 },
              ].map((item) => (
                <div key={item.lang} className="flex items-center gap-3">
                  <span className="text-sm text-[var(--text-secondary)] w-20">{item.lang}</span>
                  <div className="flex-1 h-2 rounded-full bg-[var(--bg-tertiary)]">
                    <div className="h-full rounded-full gradient-bg" style={{ width: `${item.pct}%` }} />
                  </div>
                  <span className="text-xs font-mono text-[var(--text-tertiary)] w-8">{item.pct}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-6 self-start">Plan Usage</h2>
            <div className="relative w-36 h-36">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg-tertiary)" strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="url(#usageGrad)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${usagePercent * 2.64} 264`} />
                <defs>
                  <linearGradient id="usageGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#6C47FF" /><stop offset="1" stopColor="#00D4FF" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-semibold text-[var(--text-primary)]">{usagePercent}%</span>
                <span className="text-xs text-[var(--text-tertiary)]">used</span>
              </div>
            </div>
            <p className="text-sm text-[var(--text-secondary)] mt-4">{stats.minutesUsed} of {stats.minutesTotal} minutes</p>
            {usagePercent > 80 && (
              <Button size="sm" className="mt-4" icon={<TrendingUp className="w-4 h-4" />}>Upgrade Plan</Button>
            )}
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
