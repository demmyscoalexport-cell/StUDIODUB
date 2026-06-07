import { useState } from 'react'
import { Download, Link2, Share2 } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button, IconButton } from '../components/ui/Button'
import { Textarea, Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { cn } from '../lib/utils'

const clips = [
  { id: '1', title: 'Global Brand Tip #1', start: '02:14', duration: '0:32', thumb: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=120&h=213&fit=crop' },
  { id: '2', title: 'Why Localisation Matters', start: '05:42', duration: '0:45', thumb: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=120&h=213&fit=crop' },
  { id: '3', title: 'Market Expansion 2025', start: '08:18', duration: '0:28', thumb: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=120&h=213&fit=crop' },
  { id: '4', title: 'Voice AI Demo', start: '12:05', duration: '0:38', thumb: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=120&h=213&fit=crop' },
]

const formats = ['Reels', 'Shorts', 'TikTok', 'Landscape']

export function ClipEditor() {
  const [selected, setSelected] = useState('1')
  const [format, setFormat] = useState('Reels')
  const clip = clips.find((c) => c.id === selected)!

  return (
    <AppShell breadcrumb={['Studio', 'Clips', 'Editor']}>
      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
        {/* Player */}
        <div className="flex-1 flex flex-col">
          <Card className="flex-1 overflow-hidden relative bg-black">
            <img src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=1280&h=720&fit=crop" alt="" className="w-full h-full object-contain" />
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="h-1 rounded-full bg-white/20 mb-2">
                <div className="h-full w-1/3 rounded-full gradient-bg" />
              </div>
              <div className="flex justify-between text-xs font-mono text-white/80">
                <span>{clip.start}</span><span>{clip.duration}</span>
              </div>
            </div>
          </Card>
          <p className="text-xs text-[var(--text-tertiary)] mt-2 font-mono">Playing clip at {clip.start} — Original 16:9</p>
        </div>

        {/* Clip list + editor */}
        <div className="w-full lg:w-96 flex flex-col gap-4">
          <div className="flex-1 overflow-y-auto space-y-2">
            {clips.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c.id)}
                className={cn('w-full flex gap-3 p-2 rounded-lg text-left transition-colors', selected === c.id ? 'bg-[#6C47FF15] border border-[#6C47FF40]' : 'hover:bg-[var(--bg-tertiary)]')}
              >
                <img src={c.thumb} alt="" className="w-12 h-20 rounded object-cover shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{c.title}</p>
                  <p className="text-xs text-[var(--text-tertiary)] font-mono mt-1">{c.start} · {c.duration}</p>
                </div>
              </button>
            ))}
          </div>

          <Card className="p-4 space-y-3">
            <Input label="Title" defaultValue={clip.title} />
            <Textarea label="Description" defaultValue="Key insight about building a global brand in 2025..." rows={3} />
            <Input label="Hashtags" defaultValue="#globalbrand #localisation #studiodub" />
          </Card>

          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)] mb-2">Export format</p>
            <div className="flex gap-1">
              {formats.map((f) => (
                <button key={f} onClick={() => setFormat(f)} className={cn('flex-1 py-2 rounded-lg text-xs font-medium transition-colors', format === f ? 'gradient-bg text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]')}>{f}</button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1" icon={<Download className="w-4 h-4" />}>Download</Button>
            <IconButton><Link2 className="w-4 h-4" /></IconButton>
            <IconButton><Share2 className="w-4 h-4" /></IconButton>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
