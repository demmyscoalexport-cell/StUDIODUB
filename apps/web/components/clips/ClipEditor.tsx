'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Download, Link2, Share2 } from 'lucide-react'
import { Button, Card, Input, IconButton } from '@/components/ui'

type ClipData = {
  id: string
  title: string
  description: string
  hashtags: string
  format: string
  language: string
  startTime: number
  duration: number
  thumbnailUrl: string | null
  jobTitle: string
  jobThumbnail: string | null
}

type Sibling = { id: string; title: string; duration: string; thumbnailUrl: string | null }

const FORMATS = ['REELS', 'SHORTS', 'TIKTOK', 'LANDSCAPE'] as const

export function ClipEditor({
  clip,
  siblings,
}: {
  clip: ClipData
  siblings: Sibling[]
}) {
  const router = useRouter()
  const [title, setTitle] = useState(clip.title)
  const [description, setDescription] = useState(clip.description)
  const [hashtags, setHashtags] = useState(clip.hashtags)
  const [format, setFormat] = useState(clip.format)
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    setSaving(true)
    try {
      await fetch(`/api/clips/${clip.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, hashtags, format }),
      })
      router.refresh()
    } finally {
      setSaving(false)
    }
  }

  const preview = clip.jobThumbnail ?? clip.thumbnailUrl

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:h-[calc(100vh-8rem)]">
      <div className="flex-1">
        <Card padding="none" className="overflow-hidden bg-black">
          <div className="relative aspect-video">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="h-full w-full object-contain" />
            ) : (
              <div className="flex h-full items-center justify-center text-[var(--text-tertiary)]">
                No preview
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="h-1 rounded-full bg-white/20">
                <div className="h-full w-1/3 rounded-full gradient-bg" />
              </div>
              <p className="mt-2 font-mono text-xs text-white/70">
                {Math.floor(clip.startTime / 60)}:{String(clip.startTime % 60).padStart(2, '0')} ·{' '}
                {Math.floor(clip.duration / 60)}:{String(clip.duration % 60).padStart(2, '0')}
              </p>
            </div>
          </div>
        </Card>
        <p className="mt-2 text-xs text-[var(--text-tertiary)]">{clip.jobTitle}</p>
      </div>

      <div className="flex w-full flex-col gap-4 lg:w-96">
        <div className="max-h-48 space-y-2 overflow-y-auto">
          {siblings.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => router.push(`/clips/${s.id}`)}
              className={`flex w-full gap-3 rounded-lg p-2 text-left transition-colors ${
                s.id === clip.id
                  ? 'border border-[#6C47FF40] bg-[#6C47FF15]'
                  : 'hover:bg-[var(--bg-tertiary)]'
              }`}
            >
              <div className="h-16 w-10 shrink-0 overflow-hidden rounded bg-[var(--bg-tertiary)]">
                {s.thumbnailUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{s.title}</p>
                <p className="text-xs text-[var(--text-tertiary)]">{s.duration}</p>
              </div>
            </button>
          ))}
        </div>

        <Card className="space-y-3">
          <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#6C47FF] focus:outline-none"
            />
          </div>
          <Input label="Hashtags" value={hashtags} onChange={(e) => setHashtags(e.target.value)} />
        </Card>

        <div>
          <p className="mb-2 text-xs font-medium text-[var(--text-secondary)]">Export format</p>
          <div className="flex gap-1">
            {FORMATS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFormat(f)}
                className={`flex-1 rounded-lg py-2 text-xs font-medium transition-colors ${
                  format === f ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                }`}
              >
                {f.charAt(0) + f.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1" onClick={handleSave} loading={saving}>
            <Download className="h-4 w-4" />
            Save & Export
          </Button>
          <IconButton aria-label="Copy link">
            <Link2 className="h-4 w-4" />
          </IconButton>
          <IconButton aria-label="Share">
            <Share2 className="h-4 w-4" />
          </IconButton>
        </div>
      </div>
    </div>
  )
}
