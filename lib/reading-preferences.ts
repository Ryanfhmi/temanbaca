import type { CSSProperties } from 'react'

export type ReadingPreferences = {
  fontSize: number
  letterSpacing: number
  background: string
}

export const FONT_SIZE_MIN = 22
export const FONT_SIZE_MAX = 34
export const FONT_SIZE_STEP = 2

export const LETTER_SPACING_OPTIONS = [
  { label: 'Biasa', value: 0.12 },
  { label: 'Lebar', value: 0.16 },
  { label: 'Lebih lebar', value: 0.2 },
]

export const BACKGROUND_OPTIONS = [
  { label: 'Krem', value: '#FBF7EE' },
  { label: 'Biru muda', value: '#E8F1FC' },
  { label: 'Abu muda', value: '#EEF0F2' },
]

export const DEFAULT_PREFERENCES: ReadingPreferences = {
  fontSize: 26,
  letterSpacing: 0.12,
  background: BACKGROUND_OPTIONS[0].value,
}

export function readingTextStyle({ fontSize, letterSpacing }: ReadingPreferences): CSSProperties {
  return {
    fontSize: `${fontSize}px`,
    letterSpacing: `${letterSpacing}em`,
    lineHeight: 1.7,
  }
}

export function isReadingPreferences(value: unknown): value is ReadingPreferences {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.fontSize === 'number' &&
    candidate.fontSize >= FONT_SIZE_MIN &&
    candidate.fontSize <= FONT_SIZE_MAX &&
    LETTER_SPACING_OPTIONS.some((option) => option.value === candidate.letterSpacing) &&
    BACKGROUND_OPTIONS.some((option) => option.value === candidate.background)
  )
}
