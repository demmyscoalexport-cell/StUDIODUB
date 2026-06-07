import { Logo } from '@/components/ui'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#6C47FF] opacity-10 blur-[100px]" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#00D4FF] opacity-10 blur-[100px]" />
      </div>
      <div className="relative mb-8">
        <Logo size="lg" />
      </div>
      <div className="relative w-full max-w-md">{children}</div>
    </div>
  )
}
