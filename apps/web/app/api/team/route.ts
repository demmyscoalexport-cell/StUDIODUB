import { inviteMemberSchema } from '@studiodub/shared'
import { prisma } from '@studiodub/database'
import { requireApiOrganization, json, error } from '@/lib/api'
import { safeDb } from '@/lib/db'

export async function GET() {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const orgId = session!.organization!.id

  const [members, invites] = await Promise.all([
    safeDb(
      () =>
        prisma.organizationMember.findMany({
          where: { organizationId: orgId },
          include: {
            user: {
              select: { id: true, name: true, email: true, image: true },
            },
          },
          orderBy: { joinedAt: 'asc' },
        }),
      [],
    ),
    safeDb(
      () =>
        prisma.organizationInvite.findMany({
          where: { organizationId: orgId, expiresAt: { gt: new Date() } },
          orderBy: { createdAt: 'desc' },
        }),
      [],
    ),
  ])

  return json({ members, invites })
}

export async function POST(request: Request) {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const role = session!.organization!.role
  if (!['OWNER', 'ADMIN'].includes(role)) {
    return error('Insufficient permissions', 403)
  }

  const body = await request.json()
  const parsed = inviteMemberSchema.safeParse(body)

  if (!parsed.success) {
    return error(parsed.error.errors[0]?.message ?? 'Invalid input', 400)
  }

  const orgId = session!.organization!.id
  const { email, role: inviteRole } = parsed.data

  const invite = await safeDb(
    () =>
      prisma.organizationInvite.create({
        data: {
          organizationId: orgId,
          email,
          role: inviteRole,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      }),
    null,
  )

  if (!invite) {
    return error('Failed to create invite', 500)
  }

  return json({ invite }, 201)
}
