import Link from 'next/link'
import { Plus, Film, Scissors, Clock } from 'lucide-react'
import { PIPELINE_STAGE_LABELS } from '@studiodub/shared'
import { requireOrganization } from '@/lib/session'
import { getJobsForOrg } from '@/lib/data'
import { Button, Card, CardTitle, Badge, statusBadgeVariant } from '@/components/ui'

export const metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const session = await requireOrganization()
  const org = session.organization
  const jobs = await getJobsForOrg(org.id)

  const activeJobs = jobs.filter((j) => ['QUEUED', 'PROCESSING'].includes(j.status))
  const completedJobs = jobs.filter((j) => j.status === 'COMPLETE')
  const usagePercent = org.minutesAllowance > 0
    ? Math.round((org.minutesUsed / org.minutesAllowance) * 100)
    : 0

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Welcome back, {session.user.name}
          </p>
        </div>
        <Link href="/jobs/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Job
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#6C47FF15]">
              <Film className="h-5 w-5 text-[#6C47FF]" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{jobs.length}</p>
              <p className="text-xs text-[var(--text-tertiary)]">Total jobs</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00D4FF15]">
              <Clock className="h-5 w-5 text-[#00D4FF]" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{activeJobs.length}</p>
              <p className="text-xs text-[var(--text-tertiary)]">In progress</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00C89615]">
              <Scissors className="h-5 w-5 text-[#00C896]" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{completedJobs.length}</p>
              <p className="text-xs text-[var(--text-tertiary)]">Completed</p>
            </div>
          </div>
        </Card>
        <Card>
          <p className="text-xs text-[var(--text-tertiary)]">Minutes used</p>
          <p className="mt-1 text-2xl font-semibold">
            {org.minutesUsed}
            <span className="text-sm font-normal text-[var(--text-tertiary)]">
              {' '}/ {org.minutesAllowance}
            </span>
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
            <div className="h-full rounded-full gradient-bg" style={{ width: `${usagePercent}%` }} />
          </div>
        </Card>
      </div>

      <Card>
        <CardTitle>Recent jobs</CardTitle>
        {jobs.length === 0 ? (
          <div className="mt-6 text-center py-12">
            <p className="text-[var(--text-secondary)]">No jobs yet</p>
            <Link href="/jobs/new" className="mt-4 inline-block">
              <Button variant="secondary" size="sm">Create your first job</Button>
            </Link>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-[var(--border-subtle)]">
            {jobs.slice(0, 8).map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="flex items-center justify-between py-3 transition-colors hover:bg-[var(--bg-tertiary)] -mx-6 px-6"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{job.title}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">
                    {job.targetLanguages.join(', ').toUpperCase()}
                    {job.currentStage && ` · ${PIPELINE_STAGE_LABELS[job.currentStage] ?? job.currentStage}`}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {job.status === 'PROCESSING' && (
                    <span className="text-xs text-[var(--text-tertiary)]">{job.progress}%</span>
                  )}
                  <Badge variant={statusBadgeVariant(job.status)}>{job.status}</Badge>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
