import type { ReactNode } from 'react'

const TONES = {
  cream: 'bg-background',
  matahari: 'bg-primary-soft',
  senja: 'bg-senja',
  'senja-soft': 'bg-senja-soft',
} as const

export type TileTone = keyof typeof TONES

type SyllableTileProps = {
  tone: TileTone
  className?: string
  children: ReactNode
}

/** A rounded tile with one syllable: the landing page's small building block. */
export function SyllableTile({ tone, className = '', children }: SyllableTileProps) {
  return (
    <span
      lang="id"
      className={`inline-flex min-h-12 min-w-14 items-center justify-center rounded-lg px-3 text-2xl font-semibold text-foreground ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
