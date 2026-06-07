import { MoreHorizontal, Mail } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button, IconButton } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { teamMembers } from '../data/mock'
const roleColors: Record<string, string> = {
  Owner: '#6C47FF',
  Admin: '#00D4FF',
  Editor: '#00C896',
  Viewer: '#9CA3B0',
}

export function Team() {
  return (
    <AppShell breadcrumb={['Studio', 'Team']}>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[var(--text-primary)]">Team</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">Manage members and permissions</p>
          </div>
        </div>

        <Card className="p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Invite Member</h2>
          <div className="flex gap-3">
            <Input placeholder="colleague@company.com" className="flex-1" icon={<Mail className="w-4 h-4" />} />
            <select className="h-10 px-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-sm text-[var(--text-primary)]">
              <option>Editor</option>
              <option>Admin</option>
              <option>Viewer</option>
            </select>
            <Button>Send Invite</Button>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[var(--bg-tertiary)] text-left">
                {['', 'Member', 'Role', 'Joined', 'Last Active', ''].map((h) => (
                  <th key={h} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((m) => (
                <tr key={m.email} className="border-t border-[var(--border-subtle)] hover:bg-[var(--bg-tertiary)] transition-colors h-[52px]">
                  <td className="px-4"><input type="checkbox" className="rounded" /></td>
                  <td className="px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-[10px] font-semibold text-white">{m.avatar}</div>
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{m.name}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">{m.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4">
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold uppercase" style={{ backgroundColor: `${roleColors[m.role]}20`, color: roleColors[m.role] }}>{m.role}</span>
                  </td>
                  <td className="px-4 text-sm text-[var(--text-secondary)]">{m.joined}</td>
                  <td className="px-4 text-sm text-[var(--text-tertiary)]">{m.active}</td>
                  <td className="px-4"><IconButton size="sm"><MoreHorizontal className="w-4 h-4" /></IconButton></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Pending Invites</h2>
          <div className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-tertiary)]">
            <div>
              <p className="text-sm text-[var(--text-primary)]">jordan@northlight.media</p>
              <p className="text-xs text-[var(--text-tertiary)]">Editor · Sent 2 days ago</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">Resend</Button>
              <Button variant="danger" size="sm">Revoke</Button>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
