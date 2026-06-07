import Link from 'next/link'
import { Plus } from 'lucide-react'
import { PIPELINE_STAGE_LABELS } from '@studiodub/shared'
import { requireOrganization } from '@/lib/session'
import { getJobsForOrg } from '@/lib/data'
import { Button, Card, Badge, statusBadgeVariant } from '@/components/ui'

export const metadata = { title: 'Jobs' }

export default async function JobsPage() {
  const session = await requireOrganization()
  const jobs = await getJobsForOrg(session.organization.id)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Jobs</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {jobs.length} translation {jobs.length === 1 ? 'job' : 'jobs'}
          </p>
        </div>
        <Link href="/jobs/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Job
          </Button>
        </Link>
      </div>

      {jobs.length === 0 ? (
        <Card className="py-16 text-center">
          <p className="text-[var(--text-secondary)]">No translation jobs yet</p>
          <Link href="/jobs/new" className="mt-4 inline-block">
            <Button>Create your first job</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`}>
              <Card hover className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{job.title}</p>
                  <p className="mt-1 text-sm text-[var(--text-tertiary)]">
                    {job.targetLanguages.join(', ').toUpperCase()}
                    {job.currentStage && ` · ${PIPELINE_STAGE_LABELS[job.currentStage] ?? job.currentStage}`}
                    {' · '}
                    {new Date(job.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {job.status === 'PROCESSING' && (
                    <div className="hidden sm:block w-24">
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
                        <div
                          className="h-full rounded-full gradient-bg"
                          style={{ width: `${job.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                  <Badge variant={statusBadgeVariant(job.status)}>{job.status}</Badge>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
