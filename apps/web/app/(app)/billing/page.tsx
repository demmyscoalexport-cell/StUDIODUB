import { requireOrganization } from '@/lib/session'
import { getOrganizationDetails } from '@/lib/data'
import { PLAN_LIMITS } from '@studiodub/shared'
import { Card, CardTitle, Badge, Button } from '@/components/ui'

export const metadata = { title: 'Billing' }

export default async function BillingPage() {
  const session = await requireOrganization()
  const org = await getOrganizationDetails(session.organization.id)
  const plan = session.organization.plan
  const limits = PLAN_LIMITS[plan]

  const usagePercent = limits.minutes > 0
    ? Math.round((session.organization.minutesUsed / limits.minutes) * 100)
    : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Billing</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Manage your plan and usage
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="gradient-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                Current plan
              </p>
              <p className="mt-1 text-2xl font-semibold">{plan}</p>
              {limits.price > 0 && (
                <p className="mt-1 text-[var(--text-secondary)]">
                  ${(limits.price / 100).toFixed(0)}/month
                </p>
              )}
            </div>
            <Badge variant="purple">{plan}</Badge>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-[var(--text-secondary)]">Minutes</span>
                <span>
                  {session.organization.minutesUsed} / {limits.minutes}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
                <div
                  className="h-full rounded-full gradient-bg"
                  style={{ width: `${usagePercent}%` }}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[var(--text-tertiary)]">Languages</p>
                <p className="font-medium">{limits.languages}</p>
              </div>
              <div>
                <p className="text-[var(--text-tertiary)]">Team seats</p>
                <p className="font-medium">{limits.seats}</p>
              </div>
            </div>
          </div>

          <Button className="mt-6" variant="outline">
            Upgrade plan
          </Button>
        </Card>

        <Card>
          <CardTitle>Billing history</CardTitle>
          {!org?.billingEvents?.length ? (
            <p className="mt-4 text-sm text-[var(--text-tertiary)]">No billing events yet</p>
          ) : (
            <div className="mt-4 divide-y divide-[var(--border-subtle)]">
              {org.billingEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p>{event.description}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">
                      {new Date(event.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="font-mono">
                    ${(event.amount / 100).toFixed(2)} {event.currency.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
