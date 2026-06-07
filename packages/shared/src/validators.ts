import { z } from 'zod'

export const signUpSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(128),
})

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export const onboardingPersonaSchema = z.object({
  personas: z.array(z.string()).min(1),
})

export const onboardingLanguageSchema = z.object({
  sourceLanguage: z.string().min(2).max(5),
  targetLanguages: z.array(z.string()).min(1).max(20),
})

export const createJobSchema = z.object({
  sourceUrl: z.string().url(),
  title: z.string().min(1).max(500),
  channelName: z.string().optional(),
  thumbnailUrl: z.string().url().optional(),
  duration: z.number().int().positive().optional(),
  sourceLanguage: z.string().default('en'),
  targetLanguages: z.array(z.string()).min(1).max(20),
  quality: z.enum(['STANDARD', 'PROFESSIONAL', 'PREMIUM']).default('PROFESSIONAL'),
  voiceover: z.boolean().default(true),
  subtitles: z.boolean().default(true),
  srtExport: z.boolean().default(true),
  generateClips: z.boolean().default(false),
  voiceCloning: z.boolean().default(false),
  voiceStyle: z.enum(['NATURAL', 'EXPRESSIVE', 'FORMAL', 'ENERGETIC']).default('NATURAL'),
  speakingPace: z.number().min(0.5).max(2).default(1),
})

export const inviteMemberSchema = z.object({
  email: z.string().email(),
  role: z.enum(['ADMIN', 'EDITOR', 'VIEWER']).default('EDITOR'),
})

export const updateProfileSchema = z.object({
  name: z.string().min(2).max(100),
  company: z.string().max(200).optional(),
})

export const createApiKeySchema = z.object({
  name: z.string().min(1).max(100),
})

export const updateClipSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  hashtags: z.string().max(500).optional(),
  format: z.enum(['REELS', 'SHORTS', 'TIKTOK', 'LANDSCAPE']).optional(),
})

export type SignUpInput = z.infer<typeof signUpSchema>
export type SignInInput = z.infer<typeof signInSchema>
export type CreateJobInput = z.infer<typeof createJobSchema>
export type InviteMemberInput = z.infer<typeof inviteMemberSchema>
