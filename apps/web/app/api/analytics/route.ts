import { prisma } from '@studiodub/database'
import { requireApiOrganization, json } from '@/lib/api'
import { safeDb } from '@/lib/db'

export async function GET() {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const orgId = session!.organization!.id
  const org = session!.organization!

  const [jobsByStatus, recentJobs, clipCount, languageStats] = await Promise.all([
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
          take: 10,
          select: {
            id: true,
            title: true,
            status: true,
            targetLanguages: true,
            minutesCost: true,
            createdAt: true,
          },
        }),
      [],
    ),
    safeDb(() => prisma.clip.count({ where: { organizationId: orgId } }), 0),
    safeDb(
      () =>
        prisma.translationJob.findMany({
          where: { organizationId: orgId, status: 'COMPLETE' },
          select: { targetLanguages: true, minutesCost: true },
        }),
      [],
    ),
  ])

  const totalMinutes = languageStats.reduce((sum, j) => sum + j.minutesCost, 0)
  const languageCounts: Record<string, number> = {}
  for (const job of languageStats) {
    for (const lang of job.targetLanguages) {
      languageCounts[lang] = (languageCounts[lang] ?? 0) + 1
    }
  }

  const topLanguages = Object.entries(languageCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([code, count]) => ({ code, count }))

  return json({
    usage: {
      minutesUsed: org.minutesUsed,
      minutesAllowance: org.minutesAllowance,
      percentUsed:
        org.minutesAllowance > 0
          ? Math.round((org.minutesUsed / org.minutesAllowance) * 100)
          : 0,
    },
    jobsByStatus: jobsByStatus.map((s) => ({
      status: s.status,
      count: s._count.id,
    })),
    recentJobs,
    clipCount,
    totalMinutesProcessed: totalMinutes,
    topLanguages,
  })
}
