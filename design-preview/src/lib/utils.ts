import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const LANG_COLORS: Record<string, string> = {
  English: '#4D9EFF',
  Spanish: '#FF6B35',
  French: '#6C47FF',
  Arabic: '#00C896',
  Portuguese: '#FFB020',
  Mandarin: '#FF4D6A',
  German: '#9CA3B0',
  Hindi: '#F59E0B',
  Korean: '#EC4899',
}
