import Link from 'next/link'
import { requireOrganization } from '@/lib/session'
import { getClipsForOrg } from '@/lib/data'
import { Card, Badge } from '@/components/ui'
import { formatDuration } from '@studiodub/shared'
import { Scissors } from 'lucide-react'

export const metadata = { title: 'Clips' }

export default async function ClipsPage() {
  const session = await requireOrganization()
  const clips = await getClipsForOrg(session.organization.id)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Clips</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Short-form clips generated from your translations
        </p>
      </div>

      {clips.length === 0 ? (
        <Card className="py-16 text-center">
          <Scissors className="mx-auto h-12 w-12 text-[var(--text-tertiary)]" />
          <p className="mt-4 text-[var(--text-secondary)]">No clips yet</p>
          <p className="mt-1 text-sm text-[var(--text-tertiary)]">
            Enable clip generation when creating a new job
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clips.map((clip) => (
            <Link key={clip.id} href={`/clips/${clip.id}`}>
            <Card padding="none" hover className="overflow-hidden">
              <div className="aspect-[9/16] bg-[var(--bg-tertiary)]">
                {clip.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={clip.thumbnailUrl}
                    alt={clip.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Scissors className="h-8 w-8 text-[var(--text-tertiary)]" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="font-medium line-clamp-2">{clip.title}</p>
                <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                  {clip.job.title} · {formatDuration(clip.duration)}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <Badge variant="purple">{clip.format}</Badge>
                  <Badge>{clip.language.toUpperCase()}</Badge>
                </div>
              </div>
            </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
