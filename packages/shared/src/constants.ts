export const APP_NAME = 'Studiodub'
export const APP_TAGLINE = 'Globalise Your Voice'
export const APP_DOMAIN = 'studiodub.com'

export const PIPELINE_STAGES = [
  'EXTRACT',
  'TRANSCRIBE',
  'TRANSLATE',
  'SYNTHESISE',
  'RENDER',
  'READY',
] as const

export const PIPELINE_STAGE_LABELS: Record<string, string> = {
  EXTRACT: 'Extract',
  TRANSCRIBE: 'Transcribe',
  TRANSLATE: 'Translate',
  SYNTHESISE: 'Synthesise',
  RENDER: 'Render',
  READY: 'Ready',
}

export const LANG_COLORS: Record<string, string> = {
  en: '#4D9EFF', es: '#FF6B35', fr: '#6C47FF', ar: '#00C896',
  pt: '#FFB020', zh: '#FF4D6A', de: '#9CA3B0', hi: '#F59E0B', ko: '#EC4899',
  ja: '#EC4899', it: '#6C47FF', sw: '#00C896',
}

export const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', flag: '🇬🇧', region: 'European' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸', region: 'European' },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷', region: 'European' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪', region: 'European' },
  { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇧🇷', region: 'Americas' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦', region: 'Middle Eastern' },
  { code: 'zh', name: 'Mandarin', native: '中文', flag: '🇨🇳', region: 'Asian' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳', region: 'Asian' },
  { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷', region: 'Asian' },
  { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵', region: 'Asian' },
  { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹', region: 'European' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', flag: '🇰🇪', region: 'African' },
] as const

export const PLAN_LIMITS = {
  CREATOR: { minutes: 120, languages: 5, seats: 1, price: 2900 },
  PRO: { minutes: 500, languages: 20, seats: 3, price: 7900 },
  STUDIO: { minutes: 2000, languages: 50, seats: 5, price: 19900 },
  ENTERPRISE: { minutes: 10000, languages: 50, seats: 50, price: 0 },
} as const

export function getLanguage(code: string) {
  return LANGUAGES.find((l) => l.code === code)
}

export function getLanguageName(code: string) {
  return getLanguage(code)?.name ?? code.toUpperCase()
}

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export function estimateMinutesCost(
  durationSeconds: number,
  targetLanguageCount: number,
  quality: 'STANDARD' | 'PROFESSIONAL' | 'PREMIUM' = 'PROFESSIONAL',
  options?: { voiceover?: boolean; generateClips?: boolean },
) {
  const durationMinutes = Math.max(1, Math.ceil(durationSeconds / 60))
  const qualityMultiplier = { STANDARD: 0.8, PROFESSIONAL: 1, PREMIUM: 1.4 }[quality]
  let cost = durationMinutes * targetLanguageCount * qualityMultiplier
  if (options?.voiceover) cost *= 1.2
  if (options?.generateClips) cost += Math.ceil(durationMinutes * 0.3)
  return Math.max(1, Math.ceil(cost))
}

export function formatFileSize(bytes: number) {
  if (bytes >= 1_000_000_000) return `${(bytes / 1_000_000_000).toFixed(1)} GB`
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(0)} MB`
  if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(0)} KB`
  return `${bytes} B`
}
