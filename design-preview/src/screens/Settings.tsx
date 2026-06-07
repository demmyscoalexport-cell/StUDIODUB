import { useState } from 'react'
import { Copy, Trash2, Key, Palette } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button, IconButton } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { cn } from '../lib/utils'

const sections = ['Profile', 'Notifications', 'API Keys', 'Integrations', 'White Label', 'Danger Zone']

const apiKeys = [
  { name: 'Production', key: 'sd_live_••••••••••••4f2a', usage: '12,847 requests', created: 'Mar 2025' },
  { name: 'Development', key: 'sd_test_••••••••••••8b1c', usage: '342 requests', created: 'Jan 2025' },
]

export function Settings() {
  const [active, setActive] = useState('Profile')

  return (
    <AppShell breadcrumb={['Studio', 'Settings']}>
      <div className="max-w-4xl mx-auto flex gap-8">
        <nav className="w-48 shrink-0 space-y-1">
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => setActive(s)}
              className={cn(
                'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                active === s ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] font-medium' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
              )}
            >
              {s}
            </button>
          ))}
        </nav>

        <div className="flex-1 space-y-6">
          {active === 'Profile' && (
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Profile</h2>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center text-lg font-semibold text-white">AC</div>
                <Button variant="secondary" size="sm">Change Avatar</Button>
              </div>
              <Input label="Full Name" defaultValue="Alex Chen" />
              <Input label="Email" defaultValue="alex@northlight.media" />
              <Input label="Company" defaultValue="Northlight Media" />
              <Button>Save Changes</Button>
            </Card>
          )}

          {active === 'Notifications' && (
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Notifications</h2>
              {['Job completed', 'Job failed', 'Team invite accepted', 'Usage at 80%', 'Weekly digest'].map((n) => (
                <label key={n} className="flex items-center justify-between p-3 rounded-lg hover:bg-[var(--bg-tertiary)]">
                  <span className="text-sm text-[var(--text-primary)]">{n}</span>
                  <input type="checkbox" defaultChecked className="rounded accent-[#6C47FF]" />
                </label>
              ))}
            </Card>
          )}

          {active === 'API Keys' && (
            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">API Keys</h2>
                <Button size="sm" icon={<Key className="w-4 h-4" />}>Generate Key</Button>
              </div>
              {apiKeys.map((k) => (
                <div key={k.name} className="p-4 rounded-lg border border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-[var(--text-primary)]">{k.name}</p>
                    <div className="flex gap-1">
                      <IconButton size="sm"><Copy className="w-4 h-4" /></IconButton>
                      <IconButton size="sm"><Trash2 className="w-4 h-4 text-[#FF4D6A]" /></IconButton>
                    </div>
                  </div>
                  <p className="text-sm font-mono text-[var(--text-secondary)]">{k.key}</p>
                  <p className="text-xs text-[var(--text-tertiary)] mt-2">{k.usage} · Created {k.created}</p>
                </div>
              ))}
            </Card>
          )}

          {active === 'Integrations' && (
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Integrations</h2>
              {['YouTube', 'Vimeo', 'Dropbox', 'Google Drive', 'Slack'].map((name) => (
                <div key={name} className="flex items-center justify-between py-3 border-b border-[var(--border-subtle)] last:border-0">
                  <span className="text-sm text-[var(--text-primary)]">{name}</span>
                  <Button variant="secondary" size="sm">Connect</Button>
                </div>
              ))}
            </Card>
          )}

          {active === 'White Label' && (
            <Card className="p-6 space-y-4">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">White Label</h2>
                <span className="text-xs px-2 py-0.5 rounded-full gradient-bg text-white">Studio</span>
              </div>
              <Input label="Custom Domain" placeholder="studio.yourbrand.com" />
              <div>
                <label className="text-sm font-medium text-[var(--text-secondary)]">Logo Upload</label>
                <div className="mt-2 h-24 rounded-lg border-2 border-dashed border-[var(--border-default)] flex items-center justify-center text-sm text-[var(--text-tertiary)]">
                  Drop logo here or click to upload
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-[var(--text-secondary)]">Brand Colour</label>
                <div className="flex items-center gap-3 mt-2">
                  <input type="color" defaultValue="#6C47FF" className="w-10 h-10 rounded cursor-pointer" />
                  <Input defaultValue="#6C47FF" className="flex-1" />
                </div>
              </div>
              <Card className="p-4 mt-4">
                <p className="text-xs text-[var(--text-tertiary)] mb-2 flex items-center gap-1"><Palette className="w-3 h-3" /> Preview</p>
                <div className="h-20 rounded-lg bg-[var(--bg-tertiary)] flex items-center px-4 gap-3">
                  <div className="w-8 h-8 rounded gradient-bg" />
                  <span className="text-sm font-semibold">yourbrand.studio</span>
                </div>
              </Card>
            </Card>
          )}

          {active === 'Danger Zone' && (
            <Card className="p-6 border-[#FF4D6A40]">
              <h2 className="text-lg font-semibold text-[#FF4D6A] mb-2">Danger Zone</h2>
              <p className="text-sm text-[var(--text-secondary)] mb-4">Permanently delete your account and all associated data.</p>
              <Button variant="danger">Delete Account</Button>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  )
}
