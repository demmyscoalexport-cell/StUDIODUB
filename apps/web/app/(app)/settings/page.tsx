import { requireOrganization } from '@/lib/session'
import { getOrganizationDetails, getApiKeysForOrg } from '@/lib/data'
import { Card, CardTitle } from '@/components/ui'
import { ApiKeyManager } from '@/components/settings/ApiKeyManager'

export const metadata = { title: 'Settings' }

export default async function SettingsPage() {
  const session = await requireOrganization()
  const [org, apiKeys] = await Promise.all([
    getOrganizationDetails(session.organization.id),
    getApiKeysForOrg(session.organization.id),
  ])

  const canManageKeys = ['OWNER', 'ADMIN'].includes(session.organization.role)

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Workspace and account settings
        </p>
      </div>

      <Card>
        <CardTitle>Workspace</CardTitle>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-[var(--text-tertiary)]">Name</dt>
            <dd>{org?.name ?? session.organization.name}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--text-tertiary)]">Slug</dt>
            <dd className="font-mono">{org?.slug ?? session.organization.slug}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--text-tertiary)]">Plan</dt>
            <dd>{session.organization.plan}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--text-tertiary)]">Members</dt>
            <dd>{org?._count.members ?? 0}</dd>
          </div>
        </dl>
      </Card>

      <Card>
        <CardTitle>Account</CardTitle>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-[var(--text-tertiary)]">Name</dt>
            <dd>{session.user.name}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--text-tertiary)]">Email</dt>
            <dd>{session.user.email}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--text-tertiary)]">Role</dt>
            <dd>{session.organization.role}</dd>
          </div>
        </dl>
      </Card>

      {canManageKeys && (
        <Card>
          <CardTitle>API Keys</CardTitle>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Programmatic access to the Studiodub API
          </p>
          <div className="mt-4">
            <ApiKeyManager initialKeys={apiKeys} />
          </div>
        </Card>
      )}
    </div>
  )
}
