import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { requireOrganization } from '@/lib/session'
import { safeDb } from '@/lib/db'
import { prisma } from '@studiodub/database'
import { formatDuration } from '@studiodub/shared'
import { ClipEditor } from '@/components/clips/ClipEditor'

export const metadata = { title: 'Clip Editor' }

export default async function ClipEditorPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await requireOrganization()
  const { id } = await params

  const clip = await safeDb(
    () =>
      prisma.clip.findFirst({
        where: { id, organizationId: session.organization.id },
        include: { job: true },
      }),
    null,
  )

  if (!clip) notFound()

  const siblingClips = await safeDb(
    () =>
      prisma.clip.findMany({
        where: { jobId: clip.jobId },
        orderBy: { startTime: 'asc' },
      }),
    [],
  )

  return (
    <div className="space-y-4">
      <Link
        href="/clips"
        className="inline-flex items-center gap-1 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to clips
      </Link>
      <ClipEditor
        clip={{
          id: clip.id,
          title: clip.title,
          description: clip.description ?? '',
          hashtags: clip.hashtags ?? '',
          format: clip.format,
          language: clip.language,
          startTime: clip.startTime,
          duration: clip.duration,
          thumbnailUrl: clip.thumbnailUrl,
          jobTitle: clip.job.title,
          jobThumbnail: clip.job.thumbnailUrl,
        }}
        siblings={siblingClips.map((c) => ({
          id: c.id,
          title: c.title,
          duration: formatDuration(c.duration),
          thumbnailUrl: c.thumbnailUrl,
        }))}
      />
    </div>
  )
}
