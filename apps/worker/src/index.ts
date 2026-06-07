import { Worker } from 'bullmq'
import { QUEUE_NAME, redisConnection } from './queue'
import { processTranslationJob } from './processor'

console.log(`[worker] Starting Studiodub translation worker`)
console.log(`[worker] Queue: ${QUEUE_NAME}`)
console.log(`[worker] Redis: ${process.env.REDIS_URL ?? 'redis://localhost:6379'}`)

const worker = new Worker(QUEUE_NAME, processTranslationJob, {
  connection: redisConnection,
  concurrency: 2,
})

worker.on('completed', (job) => {
  console.log(`[worker] Job ${job.id} completed (translation job: ${job.data.jobId})`)
})

worker.on('failed', (job, error) => {
  console.error(`[worker] Job ${job?.id ?? 'unknown'} failed:`, error.message)
})

worker.on('error', (error) => {
  console.error('[worker] Worker error:', error)
})

async function shutdown(): Promise<void> {
  console.log('[worker] Shutting down...')
  await worker.close()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
