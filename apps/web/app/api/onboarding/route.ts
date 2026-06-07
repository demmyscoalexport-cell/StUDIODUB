import { onboardingLanguageSchema, onboardingPersonaSchema } from '@studiodub/shared'
import { prisma } from '@studiodub/database'
import { requireApiSession, json, error } from '@/lib/api'
import { safeDb } from '@/lib/db'

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48)
}

export async function GET() {
  const { session, response } = await requireApiSession()
  if (response) return response

  const onboarding = await safeDb(
    () =>
      prisma.userOnboarding.findUnique({
        where: { userId: session!.user.id },
      }),
    null,
  )

  return json({ onboarding })
}

export async function POST(request: Request) {
  const { session, response } = await requireApiSession()
  if (response) return response

  const body = await request.json()
  const step = body.step as string

  if (step === 'persona') {
    const parsed = onboardingPersonaSchema.safeParse(body)
    if (!parsed.success) {
      return error(parsed.error.errors[0]?.message ?? 'Invalid input', 400)
    }

    const onboarding = await safeDb(
      () =>
        prisma.userOnboarding.upsert({
          where: { userId: session!.user.id },
          create: {
            userId: session!.user.id,
            personas: parsed.data.personas,
          },
          update: { personas: parsed.data.personas },
        }),
      null,
    )

    return json({ onboarding })
  }

  if (step === 'languages') {
    const parsed = onboardingLanguageSchema.safeParse(body)
    if (!parsed.success) {
      return error(parsed.error.errors[0]?.message ?? 'Invalid input', 400)
    }

    const onboarding = await safeDb(
      () =>
        prisma.userOnboarding.upsert({
          where: { userId: session!.user.id },
          create: {
            userId: session!.user.id,
            personas: [],
            sourceLanguage: parsed.data.sourceLanguage,
            targetLanguages: parsed.data.targetLanguages,
          },
          update: {
            sourceLanguage: parsed.data.sourceLanguage,
            targetLanguages: parsed.data.targetLanguages,
          },
        }),
      null,
    )

    return json({ onboarding })
  }

  if (step === 'complete') {
    const userId = session!.user.id
    const userName = session!.user.name

    const result = await safeDb(async () => {
      const onboarding = await prisma.userOnboarding.upsert({
        where: { userId },
        create: {
          userId,
          personas: body.personas ?? [],
          sourceLanguage: body.sourceLanguage ?? 'en',
          targetLanguages: body.targetLanguages ?? ['es'],
          completed: true,
          completedAt: new Date(),
        },
        update: {
          completed: true,
          completedAt: new Date(),
        },
      })

      const existingMembership = await prisma.organizationMember.findFirst({
        where: { userId },
      })

      if (!existingMembership) {
        const baseSlug = slugify(userName || 'workspace')
        let slug = baseSlug
        let attempt = 0
        while (await prisma.organization.findUnique({ where: { slug } })) {
          attempt += 1
          slug = `${baseSlug}-${attempt}`
        }

        const org = await prisma.organization.create({
          data: {
            name: `${userName}'s Workspace`,
            slug,
            plan: 'CREATOR',
          },
        })

        await prisma.organizationMember.create({
          data: {
            organizationId: org.id,
            userId,
            role: 'OWNER',
          },
        })
      }

      return onboarding
    }, null)

    if (!result) {
      return error('Failed to complete onboarding', 500)
    }

    return json({ onboarding: result, completed: true })
  }

  return error('Invalid step', 400)
}
