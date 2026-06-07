import { requireOrganization } from '@/lib/session'
import { getTeamForOrg } from '@/lib/data'
import { Card, CardTitle, Badge } from '@/components/ui'
import { InviteForm } from '@/components/team/InviteForm'

export const metadata = { title: 'Team' }

export default async function TeamPage() {
  const session = await requireOrganization()
  const { members, invites } = await getTeamForOrg(session.organization.id)
  const canInvite = ['OWNER', 'ADMIN'].includes(session.organization.role)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Team</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {members.length} member{members.length !== 1 ? 's' : ''}
        </p>
      </div>

      {canInvite && (
        <Card>
          <CardTitle>Invite member</CardTitle>
          <div className="mt-4">
            <InviteForm />
          </div>
        </Card>
      )}

      <Card>
        <CardTitle>Members</CardTitle>
        <div className="mt-4 divide-y divide-[var(--border-subtle)]">
          {members.map((member) => (
            <div key={member.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full gradient-bg text-xs font-semibold text-white">
                  {member.user.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <p className="font-medium">{member.user.name}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{member.user.email}</p>
                </div>
              </div>
              <Badge variant={member.role === 'OWNER' ? 'purple' : 'default'}>
                {member.role}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {invites.length > 0 && (
        <Card>
          <CardTitle>Pending invites</CardTitle>
          <div className="mt-4 divide-y divide-[var(--border-subtle)]">
            {invites.map((invite) => (
              <div key={invite.id} className="flex items-center justify-between py-3 text-sm">
                <span>{invite.email}</span>
                <div className="flex items-center gap-2">
                  <Badge>{invite.role}</Badge>
                  <span className="text-xs text-[var(--text-tertiary)]">
                    Expires {new Date(invite.expiresAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
