import { PrismaClient, PlanTier, MemberRole, JobStatus, PipelineStage, TranslationQuality, OutputType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Studiodub database...')

  const user = await prisma.user.upsert({
    where: { email: 'alex@northlight.media' },
    update: {},
    create: {
      name: 'Alex Chen',
      email: 'alex@northlight.media',
      emailVerified: true,
      onboarding: {
        create: {
          personas: ['creator', 'agency'],
          sourceLanguage: 'en',
          targetLanguages: ['es', 'fr', 'ar', 'pt'],
          completed: true,
          completedAt: new Date(),
        },
      },
    },
  })

  const org = await prisma.organization.upsert({
    where: { slug: 'northlight-media' },
    update: {},
    create: {
      name: 'Northlight Media',
      slug: 'northlight-media',
      plan: PlanTier.PRO,
      minutesAllowance: 500,
      minutesUsed: 358,
    },
  })

  await prisma.organizationMember.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: user.id } },
    update: {},
    create: {
      organizationId: org.id,
      userId: user.id,
      role: MemberRole.OWNER,
    },
  })

  const jobs = [
    {
      title: 'How to Build a Global Brand in 2025',
      channelName: 'Northlight Media',
      thumbnailUrl: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=640&h=360&fit=crop',
      duration: 1122,
      status: JobStatus.PROCESSING,
      currentStage: PipelineStage.SYNTHESISE,
      progress: 68,
      targetLanguages: ['es', 'fr', 'ar', 'pt'],
      minutesCost: 38,
    },
    {
      title: 'Sunday Service — Faith Over Fear',
      channelName: 'Grace Community Church',
      thumbnailUrl: 'https://images.unsplash.com/photo-1438232992991-995b8418c877?w=640&h=360&fit=crop',
      duration: 2535,
      status: JobStatus.COMPLETE,
      currentStage: PipelineStage.READY,
      progress: 100,
      targetLanguages: ['es', 'pt'],
      minutesCost: 42,
    },
    {
      title: 'Product Launch Keynote 2026',
      channelName: 'TechVision Inc',
      thumbnailUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=640&h=360&fit=crop',
      duration: 3750,
      status: JobStatus.COMPLETE,
      currentStage: PipelineStage.READY,
      progress: 100,
      targetLanguages: ['zh', 'ko', 'de'],
      minutesCost: 62,
    },
    {
      title: 'Quarterly Earnings Review Q2',
      channelName: 'Finance Daily',
      thumbnailUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=640&h=360&fit=crop',
      duration: 2120,
      status: JobStatus.FAILED,
      currentStage: PipelineStage.TRANSLATE,
      progress: 45,
      targetLanguages: ['zh'],
      minutesCost: 18,
      errorMessage: 'Translation service timeout — please retry',
    },
  ]

  for (const jobData of jobs) {
    const existing = await prisma.translationJob.findFirst({
      where: { organizationId: org.id, title: jobData.title },
    })
    if (existing) continue

    const job = await prisma.translationJob.create({
      data: {
        organizationId: org.id,
        sourceUrl: 'https://youtube.com/watch?v=demo',
        sourceLanguage: 'en',
        quality: TranslationQuality.PROFESSIONAL,
        voiceover: true,
        subtitles: true,
        srtExport: true,
        generateClips: jobData.status === JobStatus.COMPLETE,
        ...jobData,
        startedAt: jobData.status !== JobStatus.DRAFT ? new Date() : undefined,
        completedAt: jobData.status === JobStatus.COMPLETE ? new Date() : undefined,
      },
    })

    await prisma.jobLog.createMany({
      data: [
        { jobId: job.id, message: 'Job queued — priority: normal' },
        { jobId: job.id, message: 'Extracting audio from source video...' },
        { jobId: job.id, message: `Audio extracted — ${Math.floor((jobData.duration ?? 0) / 60)}:${String((jobData.duration ?? 0) % 60).padStart(2, '0')} duration` },
        { jobId: job.id, message: 'Transcription complete — 2,847 words detected' },
      ],
    })

    if (jobData.status === JobStatus.COMPLETE || jobData.status === JobStatus.PROCESSING) {
      for (const lang of jobData.targetLanguages.slice(0, jobData.status === JobStatus.PROCESSING ? 2 : undefined)) {
        await prisma.jobOutput.create({
          data: {
            jobId: job.id,
            language: lang,
            type: OutputType.VIDEO_DUBBED,
            fileName: `${lang}_dubbed.mp4`,
            fileSize: 842000000,
            ready: true,
          },
        })
      }
    }
  }

  await prisma.billingEvent.createMany({
    data: [
      { organizationId: org.id, description: 'Pro Plan — Monthly', amount: 7900 },
      { organizationId: org.id, description: 'Pro Plan — Monthly', amount: 7900 },
    ],
    skipDuplicates: true,
  })

  console.log('✅ Seed complete')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
