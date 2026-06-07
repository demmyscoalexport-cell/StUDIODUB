import { prisma } from '@studiodub/database'
import { requireApiOrganization, json, error } from '@/lib/api'
import { safeDb } from '@/lib/db'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const { id } = await params
  const orgId = session!.organization!.id

  const job = await safeDb(
    () =>
      prisma.translationJob.findFirst({
        where: { id, organizationId: orgId },
        include: {
          logs: { orderBy: { createdAt: 'desc' }, take: 100 },
          outputs: true,
          clips: true,
        },
      }),
    null,
  )

  if (!job) {
    return error('Job not found', 404)
  }

  return json({ job })
}
