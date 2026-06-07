import { prisma } from '@studiodub/database'

export { prisma }

export async function safeDb<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!process.env.DATABASE_URL) return fallback
  try {
    return await fn()
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('[db]', error)
    }
    return fallback
  }
}
