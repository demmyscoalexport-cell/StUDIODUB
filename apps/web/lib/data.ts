import { prisma } from '@studiodub/database'
import { safeDb } from '@/lib/db'

export async function getJobsForOrg(orgId: string) {
  return safeDb(
    () =>
      prisma.translationJob.findMany({
        where: { organizationId: orgId },
        orderBy: { createdAt: 'desc' },
        take: 50,
        include: { _count: { select: { clips: true } } },
      }),
    [],
  )
}

export async function getJobForOrg(orgId: string, jobId: string) {
  return safeDb(
    () =>
      prisma.translationJob.findFirst({
        where: { id: jobId, organizationId: orgId },
        include: {
          logs: { orderBy: { createdAt: 'desc' }, take: 50 },
          outputs: true,
          clips: true,
        },
      }),
    null,
  )
}

export async function getClipsForOrg(orgId: string) {
  return safeDb(
    () =>
      prisma.clip.findMany({
        where: { organizationId: orgId },
        orderBy: { createdAt: 'desc' },
        take: 100,
        include: { job: { select: { title: true, thumbnailUrl: true } } },
      }),
    [],
  )
}

export async function getTeamForOrg(orgId: string) {
  const [members, invites] = await Promise.all([
    safeDb(
      () =>
        prisma.organizationMember.findMany({
          where: { organizationId: orgId },
          include: { user: { select: { id: true, name: true, email: true, image: true } } },
          orderBy: { joinedAt: 'asc' },
        }),
      [],
    ),
    safeDb(
      () =>
        prisma.organizationInvite.findMany({
          where: { organizationId: orgId, expiresAt: { gt: new Date() } },
        }),
      [],
    ),
  ])
  return { members, invites }
}

export async function getAnalyticsForOrg(orgId: string) {
  const [jobsByStatus, recentJobs, clipCount] = await Promise.all([
    safeDb(
      () =>
        prisma.translationJob.groupBy({
          by: ['status'],
          where: { organizationId: orgId },
          _count: { id: true },
        }),
      [],
    ),
    safeDb(
      () =>
        prisma.translationJob.findMany({
          where: { organizationId: orgId },
          orderBy: { createdAt: 'desc' },
          take: 5,
          select: { id: true, title: true, status: true, createdAt: true },
        }),
      [],
    ),
    safeDb(() => prisma.clip.count({ where: { organizationId: orgId } }), 0),
  ])

  return { jobsByStatus, recentJobs, clipCount }
}

export async function getOrganizationDetails(orgId: string) {
  return safeDb(
    () =>
      prisma.organization.findUnique({
        where: { id: orgId },
        include: {
          _count: { select: { members: true, jobs: true } },
          billingEvents: { orderBy: { createdAt: 'desc' }, take: 10 },
        },
      }),
    null,
  )
}

export async function getApiKeysForOrg(orgId: string) {
  return safeDb(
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
}

export async function getOnboardingForUser(userId: string) {
  return safeDb(
    () => prisma.userOnboarding.findUnique({ where: { userId } }),
    null,
  )
}
