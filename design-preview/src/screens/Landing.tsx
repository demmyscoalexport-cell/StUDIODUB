import { Link } from 'react-router-dom'
import { Play, Star, Check, ArrowRight } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Logo } from '../components/ui/Logo'
import { Card } from '../components/ui/Card'
import { LanguagePill } from '../components/ui/Badge'
import { testimonials, pricingPlans } from '../data/mock'

const stats = [
  { value: '50+', label: 'Languages' },
  { value: '10,000+', label: 'Creators' },
  { value: '2M+', label: 'Videos Translated' },
  { value: '99.2%', label: 'Accuracy' },
]

const steps = [
  { num: '01', title: 'Paste Your Link', desc: 'Drop any YouTube URL and we instantly fetch your video metadata.' },
  { num: '02', title: 'Choose Languages', desc: 'Select from 50+ languages with AI voice cloning and subtitle options.' },
  { num: '03', title: 'Download or Publish', desc: 'Get dubbed videos, SRT files, and auto-generated short clips.' },
]

const features = [
  { title: 'Translation + Voiceover', desc: 'AI voices that sound human in every language. Natural pacing, emotion, and clarity preserved.', img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop', reverse: false },
  { title: 'Short Clip Generation', desc: 'Turn one long video into 20+ vertical clips optimised for Reels, Shorts, and TikTok.', img: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=400&fit=crop', reverse: true },
  { title: 'Voice Cloning', desc: 'Clone your voice or your presenter\'s voice for consistent brand identity across all languages.', img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&h=400&fit=crop', reverse: false },
  { title: 'Team Collaboration', desc: 'Invite editors, reviewers, and clients. Role-based access with shared project workspaces.', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop', reverse: true },
]

export function Landing() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-40 h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between">
          <Logo />
          <div className="hidden md:flex items-center gap-8 text-sm text-[var(--text-secondary)]">
            <a href="#features" className="hover:text-[var(--text-primary)]">Features</a>
            <a href="#pricing" className="hover:text-[var(--text-primary)]">Pricing</a>
            <a href="#testimonials" className="hover:text-[var(--text-primary)]">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/auth/signin"><Button variant="ghost" size="sm">Sign In</Button></Link>
            <Link to="/auth/signup"><Button size="sm">Start Free</Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20 orb pointer-events-none"
          style={{ background: 'radial-gradient(circle, #6C47FF 0%, #00D4FF 50%, transparent 70%)' }} />
        <div className="max-w-4xl mx-auto text-center relative">
          <p className="text-sm font-medium gradient-text mb-4">AI-Powered Video Localisation</p>
          <h1 className="text-5xl md:text-[56px] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.1] mb-6">
            Your Content. Every Language.<br />Every Market.
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-8">
            Translate, dub, and repurpose your videos into 50+ languages with AI voices that sound human. Built for creators who think globally.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <Link to="/auth/signup"><Button size="lg">Start Free — No Credit Card</Button></Link>
            <Button variant="ghost" size="lg" icon={<Play className="w-4 h-4" />}>Watch Demo</Button>
          </div>
          <div className="flex items-center justify-center gap-4 text-sm text-[var(--text-secondary)]">
            <span>Trusted by 10,000+ creators in 80 countries</span>
            <div className="flex -space-x-2">
              {['AC', 'SK', 'MW', 'ER', 'JR'].map((a) => (
                <div key={a} className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-[10px] font-semibold text-white border-2 border-[var(--bg-primary)]">{a}</div>
              ))}
            </div>
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((i) => <Star key={i} className="w-4 h-4 fill-[#FFB020] text-[#FFB020]" />)}
              <span className="ml-1">4.9</span>
            </div>
          </div>
        </div>

        {/* Hero mockup */}
        <div className="max-w-5xl mx-auto mt-16 relative">
          <Card className="p-1 overflow-hidden shadow-lg">
            <div className="rounded-lg bg-[var(--bg-tertiary)] p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#FF4D6A]" />
                <div className="w-3 h-3 rounded-full bg-[#FFB020]" />
                <div className="w-3 h-3 rounded-full bg-[#00C896]" />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2 rounded-lg overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800&h=450&fit=crop" alt="" className="w-full h-48 object-cover" />
                  <div className="absolute bottom-3 left-3 right-3 flex gap-2 flex-wrap">
                    {['Spanish', 'French', 'Arabic', 'Portuguese'].map((l, i) => (
                      <span key={l} className="animate-bounce" style={{ animationDelay: `${i * 200}ms` }}>
                        <LanguagePill lang={l} />
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-3 w-3/4 rounded shimmer" />
                  <div className="h-3 w-1/2 rounded shimmer" />
                  <div className="h-20 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-3">
                    <div className="flex gap-1 mb-2">{['Extract','Transcribe','Translate','Render'].map((s,i) => (
                      <div key={s} className={`flex-1 h-1 rounded-full ${i < 3 ? 'gradient-bg' : 'bg-[var(--border-subtle)]'}`} />
                    ))}</div>
                    <p className="text-xs text-[var(--text-secondary)]">Translating to 4 languages...</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-semibold gradient-text">{s.value}</p>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold text-center text-[var(--text-primary)] mb-16">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <p className="text-5xl font-semibold gradient-text mb-4">{s.num}</p>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{s.title}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-12 px-6 space-y-24">
        {features.map((f) => (
          <div key={f.title} className={`max-w-5xl mx-auto flex flex-col ${f.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-[var(--text-primary)] mb-4">{f.title}</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">{f.desc}</p>
            </div>
            <div className="flex-1">
              <img src={f.img} alt="" className="rounded-xl shadow-lg w-full" />
            </div>
          </div>
        ))}
      </section>

      {/* Globe section */}
      <section className="py-24 px-6 bg-[var(--bg-secondary)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-4">Reach audiences in every region</h2>
          <p className="text-[var(--text-secondary)] mb-12">From Tokyo to São Paulo, your message travels without borders.</p>
          <div className="relative w-80 h-80 mx-auto">
            <div className="absolute inset-0 rounded-full border border-[var(--border-subtle)]" />
            <div className="absolute inset-4 rounded-full border border-[var(--border-default)] opacity-50" />
            <div className="absolute inset-8 rounded-full border border-dashed border-[#6C47FF] opacity-30 animate-spin-slow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Globe className="w-24 h-24 text-[#6C47FF] opacity-40" />
            </div>
            {['🇬🇧','🇪🇸','🇫🇷','🇧🇷','🇸🇦','🇨🇳','🇰🇷','🇮🇳'].map((f, i) => {
              const angle = (i / 8) * Math.PI * 2
              return (
                <span key={f} className="absolute text-2xl" style={{ left: `${50 + 42 * Math.cos(angle)}%`, top: `${50 + 42 * Math.sin(angle)}%`, transform: 'translate(-50%,-50%)' }}>{f}</span>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold text-center text-[var(--text-primary)] mb-4">Simple, transparent pricing</h2>
          <p className="text-center text-[var(--text-secondary)] mb-12">Start free. Scale as you grow.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <Card key={plan.name} gradient={plan.popular} className={`p-6 ${plan.popular ? '' : ''}`}>
                {plan.popular && <span className="text-xs font-semibold gradient-text uppercase tracking-wide">Most Popular</span>}
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-2">{plan.name}</h3>
                <p className="text-4xl font-semibold text-[var(--text-primary)] mt-2">${plan.price}<span className="text-sm text-[var(--text-secondary)] font-normal">/mo</span></p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">{plan.minutes} minutes/month</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                      <Check className="w-4 h-4 text-[#00C896] shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <Button variant={plan.popular ? 'primary' : 'secondary'} className="w-full mt-8">{plan.popular ? 'Get Started' : 'Choose Plan'}</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-[var(--bg-secondary)]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="p-6">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-xs font-semibold text-white">{t.avatar}</div>
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{t.name}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{t.channel} · {t.subs} subs</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto rounded-2xl gradient-bg p-12 text-center">
          <h2 className="text-3xl font-semibold text-white mb-4">Ready to globalise your voice?</h2>
          <p className="text-white/80 mb-8">Join 10,000+ creators already reaching global audiences with Studiodub.</p>
          <Link to="/auth/signup"><Button size="lg" className="bg-white text-[#0A0C10] hover:bg-white/90">Start Free Today <ArrowRight className="w-4 h-4" /></Button></Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-12 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8">
          <div><Logo /><p className="text-xs text-[var(--text-tertiary)] mt-3">Globalise Your Voice</p></div>
          {['Product', 'Company', 'Legal'].map((col, i) => (
            <div key={col}>
              <p className="text-sm font-semibold text-[var(--text-primary)] mb-3">{col}</p>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                {['Features', 'Pricing', 'API', 'Changelog'].slice(0, i === 2 ? 3 : 4).map((l) => <li key={l}><a href="#" className="hover:text-[var(--text-primary)]">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-[var(--text-tertiary)] mt-12">© 2026 Studiodub. studiodub.com</p>
      </footer>
    </div>
  )
}

function Globe(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}
