import { Sidebar, TopBar } from '@/components/ui'
import { requireSession } from '@/lib/session'

export const dynamic = 'force-dynamic'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession()
  const org = session.organization

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        organizationName={org?.name}
        plan={org?.plan}
        minutesUsed={org?.minutesUsed}
        minutesAllowance={org?.minutesAllowance}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar userName={session.user.name} userEmail={session.user.email} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
