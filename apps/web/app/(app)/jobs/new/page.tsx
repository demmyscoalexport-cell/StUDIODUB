import { NewJobForm } from '@/components/jobs/NewJobForm'
import { requireOrganization } from '@/lib/session'

export const metadata = { title: 'New Job' }

export default async function NewJobPage() {
  await requireOrganization()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">New translation job</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Configure your video translation pipeline
        </p>
      </div>
      <NewJobForm />
    </div>
  )
}
