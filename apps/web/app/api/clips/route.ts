import { prisma } from '@studiodub/database'
import { requireApiOrganization, json } from '@/lib/api'
import { safeDb } from '@/lib/db'

export async function GET(request: Request) {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const { searchParams } = new URL(request.url)
  const jobId = searchParams.get('jobId')
  const orgId = session!.organization!.id

  const clips = await safeDb(
    () =>
      prisma.clip.findMany({
        where: {
          organizationId: orgId,
          ...(jobId ? { jobId } : {}),
        },
        orderBy: { createdAt: 'desc' },
        take: 100,
        include: {
          job: { select: { id: true, title: true, thumbnailUrl: true } },
        },
      }),
    [],
  )

  return json({ clips })
}
