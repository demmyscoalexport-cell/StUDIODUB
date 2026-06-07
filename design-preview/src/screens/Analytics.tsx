import { TrendingUp, TrendingDown } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Card, StatCard } from '../components/ui/Card'
import { LANG_COLORS } from '../lib/utils'

const monthlyData = [42, 58, 65, 72, 89, 104, 118, 95, 112, 128, 145, 162]
const creditBreakdown = [
  { feature: 'Translation', value: 180, color: '#6C47FF' },
  { feature: 'Voiceover', value: 120, color: '#00D4FF' },
  { feature: 'Clips', value: 58, color: '#A855F7' },
]

const topLangs = [
  { lang: 'Spanish', count: 234, trend: 'up' },
  { lang: 'French', count: 187, trend: 'up' },
  { lang: 'Arabic', count: 156, trend: 'down' },
  { lang: 'Portuguese', count: 142, trend: 'up' },
  { lang: 'Mandarin', count: 98, trend: 'up' },
]

export function Analytics() {
  const maxMonthly = Math.max(...monthlyData)

  return (
    <AppShell breadcrumb={['Studio', 'Analytics']}>
      <div className="max-w-6xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">Analytics</h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Videos" value="847" trend="+18% vs last month" />
          <StatCard label="Languages Used" value="12" />
          <StatCard label="Total Reach" value="2.4M" trend="Estimated views" />
          <StatCard label="Avg. Processing" value="22 min" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Language performance */}
          <Card className="p-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Language Performance</h2>
            <div className="space-y-3">
              {topLangs.map((item) => (
                <div key={item.lang} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: LANG_COLORS[item.lang] }} />
                  <span className="text-sm text-[var(--text-secondary)] w-24">{item.lang}</span>
                  <div className="flex-1 h-3 rounded-full bg-[var(--bg-tertiary)]">
                    <div className="h-full rounded-full" style={{ width: `${(item.count / 234) * 100}%`, backgroundColor: LANG_COLORS[item.lang] }} />
                  </div>
                  <span className="text-sm font-mono text-[var(--text-primary)] w-8">{item.count}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Geographic reach */}
          <Card className="p-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Geographic Reach</h2>
            <div className="relative h-48 flex items-center justify-center">
              <div className="absolute inset-0 rounded-lg bg-[var(--bg-tertiary)] opacity-50" />
              {[
                { x: 25, y: 35, size: 12 }, { x: 48, y: 30, size: 20 }, { x: 55, y: 45, size: 16 },
                { x: 72, y: 40, size: 14 }, { x: 35, y: 55, size: 18 }, { x: 60, y: 60, size: 10 },
                { x: 80, y: 55, size: 22 }, { x: 42, y: 70, size: 8 },
              ].map((dot, i) => (
                <div key={i} className="absolute rounded-full gradient-bg opacity-70" style={{ left: `${dot.x}%`, top: `${dot.y}%`, width: dot.size, height: dot.size, transform: 'translate(-50%,-50%)' }} />
              ))}
              <span className="relative text-xs text-[var(--text-tertiary)]">Output volume by region</span>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Monthly volume */}
          <Card className="p-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Monthly Volume</h2>
            <div className="flex items-end gap-2 h-40">
              {monthlyData.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t gradient-bg" style={{ height: `${(v / maxMonthly) * 100}%` }} />
                  <span className="text-[9px] text-[var(--text-tertiary)]">{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Credit usage */}
          <Card className="p-5">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Credit Usage by Feature</h2>
            <div className="flex h-8 rounded-lg overflow-hidden mb-4">
              {creditBreakdown.map((c) => (
                <div key={c.feature} style={{ width: `${(c.value / 358) * 100}%`, backgroundColor: c.color }} />
              ))}
            </div>
            <div className="space-y-2">
              {creditBreakdown.map((c) => (
                <div key={c.feature} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded" style={{ backgroundColor: c.color }} />
                    <span className="text-[var(--text-secondary)]">{c.feature}</span>
                  </div>
                  <span className="font-mono text-[var(--text-primary)]">{c.value} min</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Top languages ranked */}
        <Card className="p-5">
          <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Top Performing Languages</h2>
          <div className="space-y-2">
            {topLangs.map((item, i) => (
              <div key={item.lang} className="flex items-center gap-4 p-3 rounded-lg hover:bg-[var(--bg-tertiary)]">
                <span className="text-lg font-semibold text-[var(--text-tertiary)] w-6">#{i + 1}</span>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: LANG_COLORS[item.lang] }} />
                <span className="flex-1 text-sm font-medium text-[var(--text-primary)]">{item.lang}</span>
                <span className="text-sm font-mono text-[var(--text-secondary)]">{item.count} videos</span>
                {item.trend === 'up' ? <TrendingUp className="w-4 h-4 text-[#00C896]" /> : <TrendingDown className="w-4 h-4 text-[#FF4D6A]" />}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
