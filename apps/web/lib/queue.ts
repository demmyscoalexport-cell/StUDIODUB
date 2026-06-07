import { Queue } from 'bullmq'

const QUEUE_NAME = 'translation-jobs'

let queue: Queue | null = null

export function getTranslationQueue(): Queue | null {
  const redisUrl = process.env.REDIS_URL
  if (!redisUrl) return null

  if (!queue) {
    queue = new Queue(QUEUE_NAME, {
      connection: {
        url: redisUrl,
        maxRetriesPerRequest: null,
      },
    })
  }
  return queue
}

export async function enqueueTranslationJob(jobId: string): Promise<boolean> {
  const q = getTranslationQueue()
  if (!q) return false

  try {
    await q.add(
      'process',
      { jobId },
      {
        jobId,
        removeOnComplete: 100,
        removeOnFail: 50,
        attempts: 3,
        backoff: { type: 'exponential', delay: 5000 },
      },
    )
    return true
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('[queue]', error)
    }
    return false
  }
}
