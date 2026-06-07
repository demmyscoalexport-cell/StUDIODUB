import { prisma } from '@studiodub/database'
import { requireApiSession, json } from '@/lib/api'
import { safeDb } from '@/lib/db'

export async function GET() {
  const { session, response } = await requireApiSession()
  if (response) return response

  const notifications = await safeDb(
    () =>
      prisma.notification.findMany({
        where: { userId: session!.user.id },
        orderBy: { createdAt: 'desc' },
        take: 50,
      }),
    [],
  )

  const unreadCount = notifications.filter((n) => !n.read).length

  return json({ notifications, unreadCount })
}
