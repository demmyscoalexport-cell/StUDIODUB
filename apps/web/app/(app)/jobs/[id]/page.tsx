import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PIPELINE_STAGE_LABELS, PIPELINE_STAGES, formatDuration } from '@studiodub/shared'
import { requireOrganization } from '@/lib/session'
import { getJobForOrg } from '@/lib/data'
import { Badge, Button, Card, CardTitle, statusBadgeVariant } from '@/components/ui'
import { JobActions } from '@/components/jobs/JobActions'
import { ArrowLeft } from 'lucide-react'

export const metadata = { title: 'Job Details' }

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await requireOrganization()
  const { id } = await params
  const job = await getJobForOrg(session.organization.id, id)

  if (!job) {
    notFound()
  }

  const currentStageIndex = job.currentStage
    ? PIPELINE_STAGES.indexOf(job.currentStage as (typeof PIPELINE_STAGES)[number])
    : -1

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link
            href="/jobs"
            className="mb-2 inline-flex items-center gap-1 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to jobs
          </Link>
          <h1 className="text-2xl font-semibold">{job.title}</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {job.sourceLanguage.toUpperCase()} → {job.targetLanguages.join(', ').toUpperCase()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={statusBadgeVariant(job.status)}>{job.status}</Badge>
          <JobActions jobId={job.id} status={job.status} />
        </div>
      </div>

      {job.status === 'PROCESSING' && (
        <Card>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--text-secondary)]">
              {job.currentStage
                ? PIPELINE_STAGE_LABELS[job.currentStage] ?? job.currentStage
                : 'Processing'}
            </span>
            <span className="font-mono text-[#6C47FF]">{job.progress}%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
            <div
              className="h-full rounded-full gradient-bg processing-pulse"
              style={{ width: `${job.progress}%` }}
            />
          </div>
          <div className="mt-4 flex justify-between">
            {PIPELINE_STAGES.map((stage, i) => (
              <div
                key={stage}
                className={`text-[10px] uppercase tracking-wider ${
                  i <= currentStageIndex ? 'text-[#6C47FF]' : 'text-[var(--text-tertiary)]'
                }`}
              >
                {PIPELINE_STAGE_LABELS[stage]}
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle>Details</CardTitle>
          <dl className="mt-4 space-y-3 text-sm">
            {job.sourceUrl && (
              <div>
                <dt className="text-[var(--text-tertiary)]">Source URL</dt>
                <dd className="mt-0.5 truncate font-mono text-xs">{job.sourceUrl}</dd>
              </div>
            )}
            {job.duration && (
              <div className="flex justify-between">
                <dt className="text-[var(--text-tertiary)]">Duration</dt>
                <dd>{formatDuration(job.duration)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[var(--text-tertiary)]">Quality</dt>
              <dd>{job.quality}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[var(--text-tertiary)]">Created</dt>
              <dd>{new Date(job.createdAt).toLocaleString()}</dd>
            </div>
            {job.errorMessage && (
              <div>
                <dt className="text-[#FF4D6A]">Error</dt>
                <dd className="mt-0.5 text-[#FF4D6A]">{job.errorMessage}</dd>
              </div>
            )}
          </dl>
        </Card>

        <Card>
          <CardTitle>Outputs</CardTitle>
          {job.outputs.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--text-tertiary)]">No outputs yet</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {job.outputs.map((output) => (
                <li
                  key={output.id}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] p-3 text-sm"
                >
                  <span>
                    {output.language.toUpperCase()} · {output.type}
                  </span>
                  {output.ready ? (
                    <Button variant="outline" size="sm">
                      Download
                    </Button>
                  ) : (
                    <span className="text-xs text-[var(--text-tertiary)]">Processing</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {job.logs.length > 0 && (
        <Card>
          <CardTitle>Activity log</CardTitle>
          <div className="mt-4 max-h-64 space-y-2 overflow-y-auto font-mono text-xs">
            {job.logs.map((log) => (
              <div key={log.id} className="flex gap-3 text-[var(--text-secondary)]">
                <span className="shrink-0 text-[var(--text-tertiary)]">
                  {new Date(log.createdAt).toLocaleTimeString()}
                </span>
                <span>{log.message}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
