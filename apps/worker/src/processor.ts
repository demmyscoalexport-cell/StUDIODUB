import type { Job } from 'bullmq'
import {
  prisma,
  JobStatus,
  PipelineStage,
  OutputType,
  type TranslationJob,
} from '@studiodub/database'
import { PIPELINE_STAGES } from '@studiodub/shared'

export interface TranslationJobPayload {
  jobId: string
}

const STAGE_LOG_MESSAGES: Record<(typeof PIPELINE_STAGES)[number], string> = {
  EXTRACT: 'Extracting audio from source video...',
  TRANSCRIBE: 'Transcribing audio — detecting speech segments...',
  TRANSLATE: 'Translating content to target languages...',
  SYNTHESISE: 'Synthesising voiceover for each language...',
  RENDER: 'Rendering dubbed video and subtitle files...',
  READY: 'Finalising outputs — job complete',
}

function stageProgress(stageIndex: number): number {
  if (stageIndex >= PIPELINE_STAGES.length - 1) return 100
  return Math.round(((stageIndex + 1) / PIPELINE_STAGES.length) * 100)
}

function randomDelay(): Promise<void> {
  const ms = 2000 + Math.floor(Math.random() * 1001)
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function createTranslationOutputs(job: TranslationJob): Promise<void> {
  const outputs: Array<{
    jobId: string
    language: string
    type: OutputType
    fileName: string
    fileSize: number
  }> = []

  for (const language of job.targetLanguages) {
    if (job.voiceover) {
      outputs.push({
        jobId: job.id,
        language,
        type: OutputType.VIDEO_DUBBED,
        fileName: `${language}_dubbed.mp4`,
        fileSize: 420_000_000 + Math.floor(Math.random() * 500_000_000),
      })
    }
    if (job.srtExport) {
      outputs.push({
        jobId: job.id,
        language,
        type: OutputType.SRT,
        fileName: `${language}_subtitles.srt`,
        fileSize: 12_000 + Math.floor(Math.random() * 40_000),
      })
    }
    if (job.subtitles && !job.srtExport) {
      outputs.push({
        jobId: job.id,
        language,
        type: OutputType.VTT,
        fileName: `${language}_subtitles.vtt`,
        fileSize: 14_000 + Math.floor(Math.random() * 40_000),
      })
    }
  }

  if (outputs.length > 0) {
    await prisma.jobOutput.createMany({ data: outputs })
  }
}

async function markOutputsReady(jobId: string): Promise<void> {
  const outputs = await prisma.jobOutput.findMany({ where: { jobId } })

  await Promise.all(
    outputs.map((output) =>
      prisma.jobOutput.update({
        where: { id: output.id },
        data: {
          ready: true,
          fileUrl: `https://cdn.studiodub.com/jobs/${jobId}/${output.fileName}`,
        },
      }),
    ),
  )
}

async function failJob(jobId: string, error: unknown): Promise<void> {
  const message = error instanceof Error ? error.message : 'Unknown processing error'

  await prisma.translationJob.update({
    where: { id: jobId },
    data: {
      status: JobStatus.FAILED,
      errorMessage: message,
    },
  })

  await prisma.jobLog.create({
    data: {
      jobId,
      message: `Job failed — ${message}`,
      level: 'error',
    },
  })
}

export async function processTranslationJob(bullJob: Job<TranslationJobPayload>): Promise<void> {
  const { jobId } = bullJob.data

  const job = await prisma.translationJob.findUnique({
    where: { id: jobId },
  })

  if (!job) {
    throw new Error(`Translation job not found: ${jobId}`)
  }

  try {
    await prisma.translationJob.update({
      where: { id: jobId },
      data: {
        status: JobStatus.PROCESSING,
        startedAt: job.startedAt ?? new Date(),
        errorMessage: null,
      },
    })

    await prisma.jobLog.create({
      data: {
        jobId,
        message: 'Worker picked up job — starting pipeline',
      },
    })

    for (let i = 0; i < PIPELINE_STAGES.length; i++) {
      const stageName = PIPELINE_STAGES[i]
      const stage = stageName as PipelineStage
      const progress = stageProgress(i)

      await prisma.translationJob.update({
        where: { id: jobId },
        data: {
          currentStage: stage,
          progress,
        },
      })

      await prisma.jobLog.create({
        data: {
          jobId,
          message: STAGE_LOG_MESSAGES[stageName],
        },
      })

      await randomDelay()

      if (stage === PipelineStage.TRANSLATE) {
        await createTranslationOutputs(job)
        await prisma.jobLog.create({
          data: {
            jobId,
            message: `Translation complete — ${job.targetLanguages.length} language(s) processed`,
          },
        })
      }

      if (stage === PipelineStage.RENDER) {
        await markOutputsReady(jobId)
        await prisma.jobLog.create({
          data: {
            jobId,
            message: 'All output files rendered and uploaded',
          },
        })
      }
    }

    const updatedJob = await prisma.translationJob.findUnique({ where: { id: jobId } })
    const minutesCost = updatedJob?.minutesCost ?? job.minutesCost ?? 1

    await prisma.$transaction([
      prisma.translationJob.update({
        where: { id: jobId },
        data: {
          status: JobStatus.COMPLETE,
          currentStage: PipelineStage.READY,
          progress: 100,
          completedAt: new Date(),
        },
      }),
      prisma.organization.update({
        where: { id: job.organizationId },
        data: {
          minutesUsed: { increment: minutesCost },
        },
      }),
    ])

    if (job.generateClips) {
      const clipTitles = [
        'Key insight highlight',
        'Top takeaway clip',
        'Audience hook',
        'Call to action',
      ]
      const duration = job.duration ?? 600
      await prisma.clip.createMany({
        data: clipTitles.slice(0, Math.min(4, job.targetLanguages.length + 1)).map((title, i) => ({
          organizationId: job.organizationId,
          jobId: job.id,
          title: `${title} — ${job.targetLanguages[i % job.targetLanguages.length]?.toUpperCase() ?? 'EN'}`,
          language: job.targetLanguages[i % job.targetLanguages.length] ?? 'en',
          startTime: Math.floor((duration / clipTitles.length) * i),
          duration: Math.min(45, Math.floor(duration / 10)),
          format: 'REELS',
          thumbnailUrl: job.thumbnailUrl ?? undefined,
        })),
      })
      await prisma.jobLog.create({
        data: { jobId, message: `Generated ${clipTitles.length} short clips` },
      })
    }

    await prisma.jobLog.create({
      data: {
        jobId,
        message: `Job complete — ${minutesCost} minutes deducted from allowance`,
      },
    })
  } catch (error) {
    await failJob(jobId, error)
    throw error
  }
}
