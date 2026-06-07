import Link from 'next/link'
import { APP_TAGLINE } from '@studiodub/shared'
import { Button, Card } from '@/components/ui'
import { Globe, Zap, Shield, Languages } from 'lucide-react'

const features = [
  {
    icon: Languages,
    title: '50+ Languages',
    description: 'Professional dubbing and subtitles in every major language.',
  },
  {
    icon: Zap,
    title: 'AI Pipeline',
    description: 'Extract, transcribe, translate, synthesise, and render — automatically.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Turn one video into a multilingual content library overnight.',
  },
  {
    icon: Shield,
    title: 'Enterprise Ready',
    description: 'Team workspaces, API access, and white-label options.',
  },
]

export default function LandingPage() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pb-24 pt-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="orb absolute -right-20 top-20 h-[600px] w-[600px] rounded-full bg-[#6C47FF] opacity-20 blur-[120px]" />
          <div className="orb absolute -left-20 bottom-0 h-[400px] w-[400px] rounded-full bg-[#00D4FF] opacity-15 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-[#6C47FF]">
            Enterprise SaaS
          </p>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight md:text-[56px]">
            <span className="gradient-text">{APP_TAGLINE}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-secondary)]">
            AI-powered video dubbing and translation for creators, studios, and enterprises.
            Scale your content globally with one click.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/sign-up">
              <Button size="lg">Start free trial</Button>
            </Link>
            <Link href="/sign-in">
              <Button variant="secondary" size="lg">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-[var(--border-subtle)] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-semibold">Built for scale</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[var(--text-secondary)]">
            Everything you need to localise video content at enterprise quality.
          </p>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description }) => (
              <Card key={title} hover>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#6C47FF15]">
                  <Icon className="h-5 w-5 text-[#6C47FF]" />
                </div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-semibold">Simple pricing</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            Start with 120 free minutes. Upgrade as you grow.
          </p>
          <Link href="/sign-up" className="mt-8 inline-block">
            <Button size="lg">Create your workspace</Button>
          </Link>
        </div>
      </section>
    </>
  )
}
