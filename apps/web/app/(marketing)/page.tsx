import Link from 'next/link'
import { APP_TAGLINE, PLAN_LIMITS } from '@studiodub/shared'
import { Button, Card } from '@/components/ui'
import { Check, Globe, Languages, Shield, Zap, Star } from 'lucide-react'

const stats = [
  { value: '50+', label: 'Languages' },
  { value: '10,000+', label: 'Creators' },
  { value: '2M+', label: 'Videos Translated' },
  { value: '99.2%', label: 'Accuracy' },
]

const steps = [
  { num: '01', title: 'Paste Your Link', desc: 'Drop any YouTube URL and we instantly fetch your video metadata.' },
  { num: '02', title: 'Choose Languages', desc: 'Select from 50+ languages with AI voice cloning and subtitles.' },
  { num: '03', title: 'Download or Publish', desc: 'Get dubbed videos, SRT files, and auto-generated short clips.' },
]

const features = [
  { icon: Languages, title: 'Translation + Voiceover', desc: 'AI voices that sound human in every language.' },
  { icon: Zap, title: 'Short Clip Generation', desc: 'One video becomes 20+ vertical clips for social.' },
  { icon: Globe, title: 'Global Reach', desc: 'Reach audiences in every region without borders.' },
  { icon: Shield, title: 'Enterprise Ready', desc: 'Teams, API access, white-label, and SSO-ready architecture.' },
]

const plans = [
  { key: 'CREATOR' as const, popular: false },
  { key: 'PRO' as const, popular: true },
  { key: 'STUDIO' as const, popular: false },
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
          <p className="mb-4 text-sm font-medium gradient-text">AI-Powered Video Localisation</p>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight md:text-[56px]">
            Your Content. Every Language.<br />Every Market.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-secondary)]">
            {APP_TAGLINE} — Translate, dub, and repurpose your videos into 50+ languages with AI voices that sound human.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/sign-up"><Button size="lg">Start Free — No Credit Card</Button></Link>
            <Link href="/sign-in"><Button variant="ghost" size="lg">Sign In</Button></Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-[var(--text-secondary)]">
            <span>Trusted by 10,000+ creators in 80 countries</span>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FFB020] text-[#FFB020]" />
              ))}
              <span className="ml-1">4.9</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-semibold gradient-text md:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">How It Works</h2>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <p className="text-5xl font-semibold gradient-text">{s.num}</p>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-[var(--border-subtle)] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-semibold">Built for scale</h2>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <Card key={title} hover>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#6C47FF15]">
                  <Icon className="h-5 w-5 text-[#6C47FF]" />
                </div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">Simple, transparent pricing</h2>
          <p className="mt-4 text-center text-[var(--text-secondary)]">Start free. Scale as you grow.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map(({ key, popular }) => {
              const plan = PLAN_LIMITS[key]
              const name = key.charAt(0) + key.slice(1).toLowerCase()
              return (
                <Card key={key} gradient={popular} className="p-6">
                  {popular && (
                    <span className="text-xs font-semibold uppercase tracking-wide gradient-text">
                      Most Popular
                    </span>
                  )}
                  <h3 className="mt-2 text-lg font-semibold">{name}</h3>
                  <p className="mt-2 text-4xl font-semibold">
                    ${plan.price / 100}
                    <span className="text-sm font-normal text-[var(--text-secondary)]">/mo</span>
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{plan.minutes} minutes/month</p>
                  <ul className="mt-6 space-y-2 text-sm text-[var(--text-secondary)]">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#00C896]" />{plan.languages} languages</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#00C896]" />{plan.seats} team seat{plan.seats > 1 ? 's' : ''}</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#00C896]" />API access</li>
                  </ul>
                  <Link href="/sign-up" className="mt-8 block">
                    <Button variant={popular ? 'primary' : 'secondary'} className="w-full">
                      Get Started
                    </Button>
                  </Link>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-2xl gradient-bg p-12 text-center">
          <h2 className="text-3xl font-semibold text-white">Ready to globalise your voice?</h2>
          <p className="mt-4 text-white/80">Join thousands of creators reaching global audiences with Studiodub.</p>
          <Link href="/sign-up" className="mt-8 inline-block">
            <Button size="lg" className="bg-white text-[#0A0C10] hover:bg-white/90">
              Start Free Today
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
