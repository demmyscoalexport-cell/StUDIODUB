import { requireOrganization } from '@/lib/session'
import { getAnalyticsForOrg } from '@/lib/data'
import { Card, CardTitle, Badge, statusBadgeVariant } from '@/components/ui'
import Link from 'next/link'

export const metadata = { title: 'Analytics' }

export default async function AnalyticsPage() {
  const session = await requireOrganization()
  const org = session.organization
  const { jobsByStatus, recentJobs, clipCount } = await getAnalyticsForOrg(org.id)

  const totalJobs = jobsByStatus.reduce((sum, s) => sum + s._count.id, 0)
  const usagePercent = org.minutesAllowance > 0
    ? Math.round((org.minutesUsed / org.minutesAllowance) * 100)
    : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Analytics</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Usage and performance overview
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-xs text-[var(--text-tertiary)]">Total jobs</p>
          <p className="mt-1 text-3xl font-semibold">{totalJobs}</p>
        </Card>
        <Card>
          <p className="text-xs text-[var(--text-tertiary)]">Clips generated</p>
          <p className="mt-1 text-3xl font-semibold">{clipCount}</p>
        </Card>
        <Card>
          <p className="text-xs text-[var(--text-tertiary)]">Minutes used</p>
          <p className="mt-1 text-3xl font-semibold">{org.minutesUsed}</p>
          <p className="text-xs text-[var(--text-tertiary)]">of {org.minutesAllowance}</p>
        </Card>
        <Card>
          <p className="text-xs text-[var(--text-tertiary)]">Usage</p>
          <p className="mt-1 text-3xl font-semibold">{usagePercent}%</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
            <div className="h-full rounded-full gradient-bg" style={{ width: `${usagePercent}%` }} />
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle>Jobs by status</CardTitle>
          {jobsByStatus.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--text-tertiary)]">No data yet</p>
          ) : (
            <div className="mt-4 space-y-3">
              {jobsByStatus.map((item) => (
                <div key={item.status} className="flex items-center justify-between">
                  <Badge variant={statusBadgeVariant(item.status)}>{item.status}</Badge>
                  <span className="font-mono text-sm">{item._count.id}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <CardTitle>Recent activity</CardTitle>
          {recentJobs.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--text-tertiary)]">No recent jobs</p>
          ) : (
            <div className="mt-4 divide-y divide-[var(--border-subtle)]">
              {recentJobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/jobs/${job.id}`}
                  className="flex items-center justify-between py-3 transition-colors hover:text-[#6C47FF]"
                >
                  <span className="truncate text-sm">{job.title}</span>
                  <Badge variant={statusBadgeVariant(job.status)}>{job.status}</Badge>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
