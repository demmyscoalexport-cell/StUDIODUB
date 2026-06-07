'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'

type ApiKey = {
  id: string
  name: string
  keyPrefix: string
  lastUsedAt: Date | null
  requestCount: number
  createdAt: Date
}

export function ApiKeyManager({ initialKeys }: { initialKeys: ApiKey[] }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [newKey, setNewKey] = useState<string | null>(null)
  const [error, setError] = useState('')

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    setNewKey(null)

    try {
      const res = await fetch('/api/api-keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Failed to create key')
        return
      }

      setNewKey(data.key)
      setName('')
      router.refresh()
    } catch {
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleCreate} className="flex gap-3">
        <div className="flex-1">
          <Input
            label="Key name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Production API"
            required
          />
        </div>
        <div className="flex items-end">
          <Button type="submit" loading={loading}>
            Create key
          </Button>
        </div>
      </form>

      {error && <p className="text-sm text-[#FF4D6A]">{error}</p>}

      {newKey && (
        <div className="rounded-lg border border-[#00C89640] bg-[#00C89610] p-4">
          <p className="text-sm font-medium text-[#00C896]">
            Copy your API key now — it won&apos;t be shown again
          </p>
          <code className="mt-2 block break-all rounded bg-[var(--bg-tertiary)] p-2 font-mono text-xs">
            {newKey}
          </code>
        </div>
      )}

      {initialKeys.length > 0 && (
        <div className="divide-y divide-[var(--border-subtle)]">
          {initialKeys.map((key) => (
            <div key={key.id} className="flex items-center justify-between py-3 text-sm">
              <div>
                <p className="font-medium">{key.name}</p>
                <p className="font-mono text-xs text-[var(--text-tertiary)]">
                  {key.keyPrefix}...
                </p>
              </div>
              <div className="text-right text-xs text-[var(--text-tertiary)]">
                <p>{key.requestCount} requests</p>
                <p>Created {new Date(key.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
