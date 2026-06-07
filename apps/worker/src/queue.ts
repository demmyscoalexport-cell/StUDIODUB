export const QUEUE_NAME = 'translation-jobs'

const REDIS_URL = process.env.REDIS_URL ?? 'redis://localhost:6379'

export const redisConnection = {
  url: REDIS_URL,
  maxRetriesPerRequest: null,
}
