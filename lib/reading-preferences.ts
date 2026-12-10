import type { CSSProperties } from 'react'

export type ReadingPreferences = {
  fontSize: number
  letterSpacing: number
  background: string
}

export const FONT_SIZE_OPTIONS = [
  { label: 'Kecil', value: 22 },
  { label: 'Sedang', value: 26 },
  { label: 'Besar', value: 30 },
  { label: 'Sangat besar', value: 34 },
]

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
