import { z } from 'zod'
import { prisma } from '@studiodub/database'
import { requireApiOrganization, json, error } from '@/lib/api'
import { safeDb } from '@/lib/db'

const updateOrgSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  whiteLabelDomain: z.string().max(200).optional().nullable(),
  whiteLabelLogo: z.string().url().optional().nullable(),
  whiteLabelColor: z.string().max(20).optional().nullable(),
})

export async function GET() {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const org = await safeDb(
    () =>
      prisma.organization.findUnique({
        where: { id: session!.organization!.id },
        include: {
          _count: { select: { members: true, jobs: true } },
        },
      }),
    null,
  )

  return json({ organization: org })
}

export async function PATCH(request: Request) {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const role = session!.organization!.role
  if (!['OWNER', 'ADMIN'].includes(role)) {
    return error('Insufficient permissions', 403)
  }

  const body = await request.json()
  const parsed = updateOrgSchema.safeParse(body)

  if (!parsed.success) {
    return error(parsed.error.errors[0]?.message ?? 'Invalid input', 400)
  }

  const organization = await safeDb(
    () =>
      prisma.organization.update({
        where: { id: session!.organization!.id },
        data: parsed.data,
      }),
    null,
  )

  return json({ organization })
}
