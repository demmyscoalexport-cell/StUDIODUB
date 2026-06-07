import { prisma } from '@studiodub/database'
import { requireApiOrganization, json, error } from '@/lib/api'
import { safeDb } from '@/lib/db'
import { getTranslationQueue } from '@/lib/queue'

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const { id } = await params
  const orgId = session!.organization!.id

  const existing = await safeDb(
    () =>
      prisma.translationJob.findFirst({
        where: { id, organizationId: orgId },
      }),
    null,
  )

  if (!existing) {
    return error('Job not found', 404)
  }

  if (['COMPLETE', 'CANCELLED', 'FAILED'].includes(existing.status)) {
    return error(`Cannot cancel job with status ${existing.status}`, 400)
  }

  const job = await safeDb(
    () =>
      prisma.translationJob.update({
        where: { id },
        data: { status: 'CANCELLED', progress: existing.progress },
      }),
    null,
  )

  const queue = getTranslationQueue()
  if (queue) {
    try {
      const bullJob = await queue.getJob(id)
      if (bullJob) await bullJob.remove()
    } catch {
      // Queue job may not exist
    }
  }

  return json({ job })
}
