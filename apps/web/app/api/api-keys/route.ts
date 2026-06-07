import { createHash, randomBytes } from 'crypto'
import { createApiKeySchema } from '@studiodub/shared'
import { prisma } from '@studiodub/database'
import { requireApiOrganization, json, error } from '@/lib/api'
import { safeDb } from '@/lib/db'

export async function GET() {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const orgId = session!.organization!.id

  const apiKeys = await safeDb(
    () =>
      prisma.apiKey.findMany({
        where: { organizationId: orgId, revokedAt: null },
        select: {
          id: true,
          name: true,
          keyPrefix: true,
          lastUsedAt: true,
          requestCount: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
    [],
  )

  return json({ apiKeys })
}

export async function POST(request: Request) {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const role = session!.organization!.role
  if (!['OWNER', 'ADMIN'].includes(role)) {
    return error('Insufficient permissions', 403)
  }

  const body = await request.json()
  const parsed = createApiKeySchema.safeParse(body)

  if (!parsed.success) {
    return error(parsed.error.errors[0]?.message ?? 'Invalid input', 400)
  }

  const rawKey = `sd_${randomBytes(24).toString('hex')}`
  const keyHash = createHash('sha256').update(rawKey).digest('hex')
  const keyPrefix = rawKey.slice(0, 12)

  const apiKey = await safeDb(
    () =>
      prisma.apiKey.create({
        data: {
          organizationId: session!.organization!.id,
          userId: session!.user.id,
          name: parsed.data.name,
          keyHash,
          keyPrefix,
        },
        select: {
          id: true,
          name: true,
          keyPrefix: true,
          createdAt: true,
        },
      }),
    null,
  )

  if (!apiKey) {
    return error('Failed to create API key', 500)
  }

  return json({ apiKey, key: rawKey }, 201)
}
