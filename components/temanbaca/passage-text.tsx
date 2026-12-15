import { useMemo, type CSSProperties } from 'react'
import { Check } from 'lucide-react'
import { motion } from 'motion/react'
import { tokenize, type PassageToken } from '@/lib/passage-tokens'
import { withSyllableBreaks } from '@/lib/syllable-breaks'

type PassageTextProps = {
  text: string
  /** Syllables of each word, in order, so a word that is too wide breaks between syllables. */
  syllables?: string[][]
  style: CSSProperties
  highlightedIndex?: number | null
  practiceIndexes?: ReadonlySet<number>
  practicedIndexes?: ReadonlySet<number>
  onPracticeSelect?: (index: number) => void
  /** What tapping a practice word does, for its accessible name. */
  practiceHint?: string
}

const UNDERLINE_STAGGER_MS = 150
const PILL_SPRING = { type: 'spring', stiffness: 420, damping: 36 } as const

export function PassageText({
  text,
  syllables,
  style,
  highlightedIndex = null,
  practiceIndexes,
  practicedIndexes,
  onPracticeSelect,
  practiceHint = 'Buka kartu latihan',
}: PassageTextProps) {
  const tokens = useMemo(() => tokenize(text), [text])
  const drawOrder = new Map<number, number>()
  tokens
    .filter((token) => practiceIndexes?.has(token.index))
    .forEach((token, order) => drawOrder.set(token.index, order))

  const renderWord = (token: PassageToken) => withSyllableBreaks(token.raw, syllables?.[token.index])

  const renderPracticeWord = (token: PassageToken) => {
    const isPracticed = practicedIndexes?.has(token.index) ?? false
    const order = drawOrder.get(token.index) ?? 0
    const underlineClass = isPracticed ? 'practice-word-done' : 'practice-word-draw'
    const drawStyle = { '--draw-delay': `${order * UNDERLINE_STAGGER_MS}ms` } as CSSProperties

    return (
      <button
        type="button"
        onClick={() => onPracticeSelect?.(token.index)}
        aria-label={`${token.word}, ${isPracticed ? 'sudah lancar' : 'kata untuk dilatih'}. ${practiceHint}`}
        className="inline-flex min-h-12 max-w-full items-center gap-1 rounded-md px-0.5 text-left align-baseline focus-visible:outline-offset-4"
      >
        <span className="min-w-0">
          <span style={drawStyle} className={`practice-word ${underlineClass} pb-[0.2em]`}>
            {renderWord(token)}
          </span>
        </span>
        {isPracticed && <Check aria-hidden="true" className="size-5 shrink-0 text-accent" />}
      </button>
    )
  }

  return (
    <p lang="id" className="max-w-[38ch] text-left text-foreground" style={style}>
      {tokens.map((token, position) => {
        const separator = position > 0 ? ' ' : null
        const isPracticeWord = practiceIndexes?.has(token.index) ?? false
        const isHighlighted = highlightedIndex === token.index

        return (
          <span key={token.index}>
            {separator}
            {isPracticeWord ? (
              renderPracticeWord(token)
            ) : (
              <span aria-current={isHighlighted ? 'true' : undefined} className="relative isolate inline-block max-w-full rounded-md">
                {renderWord(token)}
                {isHighlighted && (
                  <motion.span
                    layoutId="karaoke-pill"
                    aria-hidden="true"
                    transition={PILL_SPRING}
                    className="absolute -inset-x-1 inset-y-[0.2em] -z-10 rounded-md bg-primary/50"
                  />
                )}
              </span>
            )}
          </span>
        )
      })}
    </p>
  )
}
