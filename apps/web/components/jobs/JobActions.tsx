'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui'

export function JobActions({ jobId, status }: { jobId: string; status: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  if (['COMPLETE', 'CANCELLED', 'FAILED'].includes(status)) {
    return null
  }

  async function handleCancel() {
    if (!confirm('Cancel this job?')) return
    setLoading(true)
    try {
      await fetch(`/api/jobs/${jobId}/cancel`, { method: 'POST' })
      router.refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button variant="danger" size="sm" onClick={handleCancel} loading={loading}>
      Cancel
    </Button>
  )
}
