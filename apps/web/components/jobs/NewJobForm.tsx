'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LANGUAGES } from '@studiodub/shared'
import { Button, Card, CardTitle, Input } from '@/components/ui'
import { cn } from '@/lib/utils'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'

const STEPS = ['Source', 'Languages', 'Options', 'Review']

const QUALITY_OPTIONS = [
  { value: 'STANDARD', label: 'Standard', desc: 'Fast, good for drafts' },
  { value: 'PROFESSIONAL', label: 'Professional', desc: 'Balanced quality & speed' },
  { value: 'PREMIUM', label: 'Premium', desc: 'Highest fidelity' },
] as const

const VOICE_STYLES = [
  { value: 'NATURAL', label: 'Natural' },
  { value: 'EXPRESSIVE', label: 'Expressive' },
  { value: 'FORMAL', label: 'Formal' },
  { value: 'ENERGETIC', label: 'Energetic' },
] as const

export function NewJobForm() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [sourceUrl, setSourceUrl] = useState('')
  const [title, setTitle] = useState('')
  const [sourceLanguage, setSourceLanguage] = useState('en')
  const [targetLanguages, setTargetLanguages] = useState<string[]>(['es'])
  const [quality, setQuality] = useState<'STANDARD' | 'PROFESSIONAL' | 'PREMIUM'>('PROFESSIONAL')
  const [voiceover, setVoiceover] = useState(true)
  const [subtitles, setSubtitles] = useState(true)
  const [generateClips, setGenerateClips] = useState(false)
  const [voiceStyle, setVoiceStyle] = useState<'NATURAL' | 'EXPRESSIVE' | 'FORMAL' | 'ENERGETIC'>('NATURAL')

  function toggleLanguage(code: string) {
    setTargetLanguages((prev) =>
      prev.includes(code) ? prev.filter((l) => l !== code) : [...prev, code],
    )
  }

  async function handleSubmit() {
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceUrl,
          title: title || `Translation — ${sourceUrl}`,
          sourceLanguage,
          targetLanguages,
          quality,
          voiceover,
          subtitles,
          srtExport: true,
          generateClips,
          voiceStyle,
          speakingPace: 1,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Failed to create job')
        return
      }

      router.push(`/jobs/${data.job.id}`)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium',
                i < step && 'gradient-bg text-white',
                i === step && 'border-2 border-[#6C47FF] text-[#6C47FF]',
                i > step && 'border border-[var(--border-subtle)] text-[var(--text-tertiary)]',
              )}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={cn(
                'hidden text-sm sm:inline',
                i === step ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]',
              )}
            >
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <div className="mx-2 hidden h-px w-8 bg-[var(--border-subtle)] sm:block" />
            )}
          </div>
        ))}
      </div>

      <Card>
        {step === 0 && (
          <>
            <CardTitle>Video source</CardTitle>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Paste a YouTube or video URL to translate
            </p>
            <div className="mt-6 space-y-4">
              <Input
                label="Video URL"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                required
              />
              <Input
                label="Job title (optional)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="My video translation"
              />
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <CardTitle>Languages</CardTitle>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Select source and target languages
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Source language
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
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {LANGUAGES.filter((l) => l.code !== sourceLanguage).map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => toggleLanguage(lang.code)}
                      className={cn(
                        'rounded-lg border px-3 py-2 text-left text-sm transition-colors',
                        targetLanguages.includes(lang.code)
                          ? 'border-[#6C47FF] bg-[#6C47FF15] text-[#6C47FF]'
                          : 'border-[var(--border-subtle)] hover:border-[var(--border-default)]',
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
            <CardTitle>Options</CardTitle>
            <div className="mt-6 space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Quality
                </label>
                <div className="space-y-2">
                  {QUALITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setQuality(opt.value)}
                      className={cn(
                        'w-full rounded-lg border p-3 text-left transition-colors',
                        quality === opt.value
                          ? 'border-[#6C47FF] bg-[#6C47FF15]'
                          : 'border-[var(--border-subtle)] hover:border-[var(--border-default)]',
                      )}
                    >
                      <p className="font-medium">{opt.label}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'AI voiceover', value: voiceover, set: setVoiceover },
                  { label: 'Subtitles', value: subtitles, set: setSubtitles },
                  { label: 'Generate clips', value: generateClips, set: setGenerateClips },
                ].map(({ label, value, set }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => set(!value)}
                    className={cn(
                      'rounded-lg border p-3 text-sm transition-colors',
                      value
                        ? 'border-[#6C47FF] bg-[#6C47FF15] text-[#6C47FF]'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)]',
                    )}
                  >
                    {label}: {value ? 'On' : 'Off'}
                  </button>
                ))}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Voice style
                </label>
                <div className="flex flex-wrap gap-2">
                  {VOICE_STYLES.map((style) => (
                    <button
                      key={style.value}
                      type="button"
                      onClick={() => setVoiceStyle(style.value)}
                      className={cn(
                        'rounded-lg border px-3 py-1.5 text-sm transition-colors',
                        voiceStyle === style.value
                          ? 'border-[#6C47FF] bg-[#6C47FF15] text-[#6C47FF]'
                          : 'border-[var(--border-subtle)]',
                      )}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <CardTitle>Review</CardTitle>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[var(--text-tertiary)]">Source</dt>
                <dd className="max-w-[60%] truncate text-right">{sourceUrl}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--text-tertiary)]">Languages</dt>
                <dd>{sourceLanguage.toUpperCase()} → {targetLanguages.join(', ').toUpperCase()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--text-tertiary)]">Quality</dt>
                <dd>{quality}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--text-tertiary)]">Voiceover</dt>
                <dd>{voiceover ? 'Yes' : 'No'}</dd>
              </div>
            </dl>
          </>
        )}

        {error && <p className="mt-4 text-sm text-[#FF4D6A]">{error}</p>}

        <div className="mt-8 flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button
              onClick={() => setStep((s) => s + 1)}
              disabled={step === 0 && !sourceUrl}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} loading={loading} disabled={targetLanguages.length === 0}>
              Start translation
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}
