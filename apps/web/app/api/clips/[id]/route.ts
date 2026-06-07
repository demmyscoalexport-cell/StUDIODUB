import { updateClipSchema } from '@studiodub/shared'
import { prisma } from '@studiodub/database'
import { requireApiOrganization, json, error } from '@/lib/api'
import { safeDb } from '@/lib/db'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const { id } = await params
  const orgId = session!.organization!.id
  const body = await request.json()
  const parsed = updateClipSchema.safeParse(body)

  if (!parsed.success) {
    return error(parsed.error.errors[0]?.message ?? 'Invalid input', 400)
  }

  const existing = await safeDb(
    () =>
      prisma.clip.findFirst({
        where: { id, organizationId: orgId },
      }),
    null,
  )

  if (!existing) {
    return error('Clip not found', 404)
  }

  const clip = await safeDb(
    () =>
      prisma.clip.update({
        where: { id },
        data: parsed.data,
      }),
    null,
  )

  return json({ clip })
}
