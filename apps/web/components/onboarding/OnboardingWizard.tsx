'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LANGUAGES } from '@studiodub/shared'
import { Button, Card, CardTitle } from '@/components/ui'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

const PERSONAS = [
  { id: 'creator', label: 'Content Creator', desc: 'YouTubers, podcasters, influencers' },
  { id: 'studio', label: 'Production Studio', desc: 'Agencies and post-production teams' },
  { id: 'enterprise', label: 'Enterprise', desc: 'Large organisations with global reach' },
  { id: 'educator', label: 'Educator', desc: 'Courses, training, and e-learning' },
]

export function OnboardingWizard() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [personas, setPersonas] = useState<string[]>([])
  const [sourceLanguage, setSourceLanguage] = useState('en')
  const [targetLanguages, setTargetLanguages] = useState<string[]>(['es', 'fr'])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function togglePersona(id: string) {
    setPersonas((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    )
  }

  function toggleLanguage(code: string) {
    setTargetLanguages((prev) =>
      prev.includes(code) ? prev.filter((l) => l !== code) : [...prev, code],
    )
  }

  async function saveStep(body: Record<string, unknown>) {
    const res = await fetch('/api/onboarding', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (!res.ok) {
      const data = await res.json()
      throw new Error(data.error ?? 'Failed to save')
    }
  }

  async function handleNext() {
    setError('')
    setLoading(true)
    try {
      if (step === 0) {
        await saveStep({ step: 'persona', personas })
      } else if (step === 1) {
        await saveStep({ step: 'languages', sourceLanguage, targetLanguages })
      } else if (step === 2) {
        await saveStep({
          step: 'complete',
          personas,
          sourceLanguage,
          targetLanguages,
        })
        router.push('/dashboard')
        router.refresh()
        return
      }
      setStep((s) => s + 1)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Welcome to Studiodub</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Let&apos;s set up your workspace in a few steps
        </p>
      </div>

      <div className="flex justify-center gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              'h-2 w-8 rounded-full transition-colors',
              i <= step ? 'gradient-bg' : 'bg-[var(--bg-tertiary)]',
            )}
          />
        ))}
      </div>

      <Card>
        {step === 0 && (
          <>
            <CardTitle>What describes you best?</CardTitle>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Select all that apply</p>
            <div className="mt-4 space-y-2">
              {PERSONAS.map((persona) => (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => togglePersona(persona.id)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg border p-4 text-left transition-colors',
                    personas.includes(persona.id)
                      ? 'border-[#6C47FF] bg-[#6C47FF15]'
                      : 'border-[var(--border-subtle)] hover:border-[var(--border-default)]',
                  )}
                >
                  <div
                    className={cn(
                      'flex h-5 w-5 items-center justify-center rounded border',
                      personas.includes(persona.id)
                        ? 'border-[#6C47FF] bg-[#6C47FF] text-white'
                        : 'border-[var(--border-default)]',
                    )}
                  >
                    {personas.includes(persona.id) && <Check className="h-3 w-3" />}
                  </div>
                  <div>
                    <p className="font-medium">{persona.label}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{persona.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <CardTitle>Your languages</CardTitle>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              What languages do you work with?
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Primary source language
                </label>
                <select
                  value={sourceLanguage}
                  onChange={(e) => setSourceLanguage(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-3 py-2.5 text-sm"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Target languages
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {LANGUAGES.filter((l) => l.code !== sourceLanguage).map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => toggleLanguage(lang.code)}
                      className={cn(
                        'rounded-lg border px-3 py-2 text-sm transition-colors',
                        targetLanguages.includes(lang.code)
                          ? 'border-[#6C47FF] bg-[#6C47FF15] text-[#6C47FF]'
                          : 'border-[var(--border-subtle)]',
                      )}
                    >
                      {lang.flag} {lang.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <CardTitle>You&apos;re all set!</CardTitle>
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              Your workspace is ready. You&apos;ll start with 120 free minutes on the Creator plan.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>✓ {personas.length} persona{personas.length !== 1 ? 's' : ''} selected</li>
              <li>✓ Source: {sourceLanguage.toUpperCase()}</li>
              <li>✓ Targets: {targetLanguages.join(', ').toUpperCase()}</li>
            </ul>
          </>
        )}

        {error && <p className="mt-4 text-sm text-[#FF4D6A]">{error}</p>}

        <div className="mt-8 flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0 || loading}
          >
            Back
          </Button>
          <Button
            onClick={handleNext}
            loading={loading}
            disabled={
              (step === 0 && personas.length === 0) ||
              (step === 1 && targetLanguages.length === 0)
            }
          >
            {step === 2 ? 'Go to dashboard' : 'Continue'}
          </Button>
        </div>
      </Card>
    </div>
  )
}
