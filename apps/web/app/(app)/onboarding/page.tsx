import { redirect } from 'next/navigation'
import { requireSession } from '@/lib/session'
import { getOnboardingForUser } from '@/lib/data'
import { OnboardingWizard } from '@/components/onboarding/OnboardingWizard'

export const metadata = { title: 'Onboarding' }

export default async function OnboardingPage() {
  const session = await requireSession()

  if (session.organization) {
    redirect('/dashboard')
  }

  const onboarding = await getOnboardingForUser(session.user.id)
  if (onboarding?.completed) {
    redirect('/dashboard')
  }

  return <OnboardingWizard />
}
