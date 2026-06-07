import { Check, CreditCard } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { PlanBadge } from '../components/ui/Badge'
import { pricingPlans } from '../data/mock'

const billingHistory = [
  { date: 'Jun 1, 2026', desc: 'Pro Plan — Monthly', amount: '$79.00' },
  { date: 'May 1, 2026', desc: 'Pro Plan — Monthly', amount: '$79.00' },
  { date: 'Apr 1, 2026', desc: 'Pro Plan — Monthly', amount: '$79.00' },
  { date: 'Mar 1, 2026', desc: 'Creator → Pro Upgrade', amount: '$50.00' },
]

export function Billing() {
  return (
    <AppShell breadcrumb={['Studio', 'Billing']}>
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">Billing & Plans</h1>

        <Card gradient className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <PlanBadge plan="Pro" />
              <p className="text-3xl font-semibold text-[var(--text-primary)] mt-3">$79<span className="text-sm text-[var(--text-secondary)] font-normal">/month</span></p>
              <p className="text-sm text-[var(--text-secondary)] mt-1">500 minutes · Renews Jul 1, 2026</p>
            </div>
            <div className="text-right space-y-1 text-sm">
              <p className="text-[var(--text-secondary)]">358 / 500 min used</p>
              <p className="text-[var(--text-secondary)]">847 videos processed</p>
              <p className="text-[var(--text-secondary)]">4 / 5 team seats</p>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button>Upgrade Plan</Button>
            <Button variant="ghost">Cancel Plan</Button>
          </div>
        </Card>

        <div>
          <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Compare Plans</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {pricingPlans.map((plan) => (
              <Card key={plan.name} gradient={plan.name === 'Pro'} className={cn('p-5', plan.name === 'Pro' && 'ring-1 ring-[#6C47FF]')}>
                <p className="font-semibold text-[var(--text-primary)]">{plan.name}</p>
                <p className="text-2xl font-semibold text-[var(--text-primary)] mt-2">${plan.price}<span className="text-sm font-normal text-[var(--text-secondary)]">/mo</span></p>
                <p className="text-xs text-[var(--text-tertiary)] mt-1">{plan.minutes} min/month</p>
                <ul className="mt-4 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"><Check className="w-3 h-3 text-[#00C896]" />{f}</li>
                  ))}
                </ul>
                <Button variant={plan.name === 'Pro' ? 'primary' : 'secondary'} size="sm" className="w-full mt-4" disabled={plan.name === 'Pro'}>
                  {plan.name === 'Pro' ? 'Current Plan' : 'Switch'}
                </Button>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Payment Method</h2>
          <div className="flex items-center justify-between p-4 rounded-lg bg-[var(--bg-tertiary)]">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-[var(--text-secondary)]" />
              <div>
                <p className="text-sm text-[var(--text-primary)]">Visa ending in 4242</p>
                <p className="text-xs text-[var(--text-tertiary)]">Expires 12/2027</p>
              </div>
            </div>
            <Button variant="ghost" size="sm">Update</Button>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="p-4 border-b border-[var(--border-subtle)]">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Billing History</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-[var(--bg-tertiary)]">
                {['Date', 'Description', 'Amount', ''].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {billingHistory.map((row) => (
                <tr key={row.date} className="border-t border-[var(--border-subtle)] hover:bg-[var(--bg-tertiary)] h-[52px]">
                  <td className="px-4 text-sm text-[var(--text-secondary)]">{row.date}</td>
                  <td className="px-4 text-sm text-[var(--text-primary)]">{row.desc}</td>
                  <td className="px-4 text-sm font-mono text-[var(--text-primary)]">{row.amount}</td>
                  <td className="px-4"><Button variant="ghost" size="sm">Invoice</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </AppShell>
  )
}

function cn(...c: (string | boolean | undefined)[]) { return c.filter(Boolean).join(' ') }
