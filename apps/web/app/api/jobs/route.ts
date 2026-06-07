import { createJobSchema, estimateMinutesCost } from '@studiodub/shared'
import { prisma } from '@studiodub/database'
import { requireApiOrganization, json, error } from '@/lib/api'
import { safeDb } from '@/lib/db'
import { enqueueTranslationJob } from '@/lib/queue'

export async function GET() {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const orgId = session!.organization!.id

  const jobs = await safeDb(
    () =>
      prisma.translationJob.findMany({
        where: { organizationId: orgId },
        orderBy: { createdAt: 'desc' },
        take: 50,
        include: {
          outputs: true,
          _count: { select: { clips: true } },
        },
      }),
    [],
  )

  return json({ jobs })
}

export async function POST(request: Request) {
  const { session, response } = await requireApiOrganization()
  if (response) return response

  const orgId = session!.organization!.id
  const body = await request.json()
  const parsed = createJobSchema.safeParse(body)

  if (!parsed.success) {
    return error(parsed.error.errors[0]?.message ?? 'Invalid input', 400)
  }

  const data = parsed.data
  const org = session!.organization!

  const minutesCost = estimateMinutesCost(
    data.duration ?? 600,
    data.targetLanguages.length,
    data.quality,
    { voiceover: data.voiceover, generateClips: data.generateClips },
  )

  if (org.minutesUsed + minutesCost > org.minutesAllowance) {
    return error('Insufficient minutes remaining on your plan', 402)
  }

  const job = await safeDb(
    () =>
      prisma.translationJob.create({
        data: {
          organizationId: orgId,
          title: data.title,
          sourceUrl: data.sourceUrl,
          channelName: data.channelName,
          thumbnailUrl: data.thumbnailUrl,
          duration: data.duration,
          sourceLanguage: data.sourceLanguage,
          targetLanguages: data.targetLanguages,
          quality: data.quality,
          voiceover: data.voiceover,
          subtitles: data.subtitles,
          srtExport: data.srtExport,
          generateClips: data.generateClips,
          voiceCloning: data.voiceCloning,
          voiceStyle: data.voiceStyle,
          speakingPace: data.speakingPace,
          status: 'QUEUED',
          progress: 0,
          minutesCost,
          estimatedMinutes: Math.ceil(minutesCost * 0.6),
        },
      }),
    null,
  )

  if (!job) {
    return error('Failed to create job', 500)
  }

  await safeDb(
    () =>
      prisma.translationJob.update({
        where: { id: job.id },
        data: { status: 'QUEUED', startedAt: new Date() },
      }),
    null,
  )

  await enqueueTranslationJob(job.id)

  return json({ job }, 201)
}
