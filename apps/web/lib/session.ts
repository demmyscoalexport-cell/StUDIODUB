import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { safeDb } from '@/lib/db'
import { prisma } from '@studiodub/database'
import type { MemberRole, Organization, PlanTier, User } from '@studiodub/database'

export type SessionUser = {
  id: string
  name: string
  email: string
  image?: string | null
}

export type SessionOrg = {
  id: string
  name: string
  slug: string
  plan: PlanTier
  minutesAllowance: number
  minutesUsed: number
  role: MemberRole
}

export type AppSession = {
  user: SessionUser
  organization: SessionOrg | null
}

export async function getSession(): Promise<AppSession | null> {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })
    if (!session?.user) return null

    const user: SessionUser = {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
    }

    const membership = await safeDb(
      () =>
        prisma.organizationMember.findFirst({
          where: { userId: session.user.id },
          include: { organization: true },
          orderBy: { joinedAt: 'asc' },
        }),
      null,
    )

    if (!membership) {
      return { user, organization: null }
    }

    const org = membership.organization
    return {
      user,
      organization: {
        id: org.id,
        name: org.name,
        slug: org.slug,
        plan: org.plan,
        minutesAllowance: org.minutesAllowance,
        minutesUsed: org.minutesUsed,
        role: membership.role,
      },
    }
  } catch {
    return null
  }
}

export async function requireSession(): Promise<AppSession> {
  const session = await getSession()
  if (!session) {
    redirect('/sign-in')
  }
  return session
}

export async function requireOrganization(): Promise<AppSession & { organization: SessionOrg }> {
  const session = await requireSession()
  if (!session.organization) {
    redirect('/onboarding')
  }
  return session as AppSession & { organization: SessionOrg }
}

export async function getOrganizationId(): Promise<string | null> {
  const session = await getSession()
  return session?.organization?.id ?? null
}

export type { User, Organization }
