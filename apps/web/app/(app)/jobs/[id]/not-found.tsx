import Link from 'next/link'
import { Button, Card } from '@/components/ui'

export default function JobNotFound() {
  return (
    <Card className="py-16 text-center">
      <h2 className="text-xl font-semibold">Job not found</h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        This job doesn&apos;t exist or you don&apos;t have access.
      </p>
      <Link href="/jobs" className="mt-6 inline-block">
        <Button variant="secondary">Back to jobs</Button>
      </Link>
    </Card>
  )
}
