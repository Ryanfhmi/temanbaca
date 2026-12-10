import { useMemo, type CSSProperties } from 'react'
import { Check } from 'lucide-react'
import { tokenize, type PassageToken } from '@/lib/passage-tokens'

type PassageTextProps = {
  text: string
  style: CSSProperties
  highlightedIndex?: number | null
  practiceIndexes?: ReadonlySet<number>
  practicedIndexes?: ReadonlySet<number>
  onPracticeSelect?: (index: number) => void
}

const UNDERLINE_STAGGER_MS = 150

export function PassageText({
  text,
  style,
  highlightedIndex = null,
  practiceIndexes,
  practicedIndexes,
  onPracticeSelect,
}: PassageTextProps) {
  const tokens = useMemo(() => tokenize(text), [text])
  const drawOrder = new Map<number, number>()
  tokens
    .filter((token) => practiceIndexes?.has(token.index))
    .forEach((token, order) => drawOrder.set(token.index, order))

  const renderPracticeWord = (token: PassageToken) => {
    const isPracticed = practicedIndexes?.has(token.index) ?? false
    const order = drawOrder.get(token.index) ?? 0
    const underlineClass = isPracticed ? 'practice-word-done' : 'practice-word-draw'
    const drawStyle = { '--draw-delay': `${order * UNDERLINE_STAGGER_MS}ms` } as CSSProperties

    return (
      <button
        type="button"
        onClick={() => onPracticeSelect?.(token.index)}
        aria-label={`${token.word}, ${isPracticed ? 'sudah lancar' : 'kata untuk dilatih'}. Buka kartu latihan`}
        style={drawStyle}
        className={`practice-word ${underlineClass} inline-flex min-h-12 items-center gap-1 rounded-md px-0.5 align-middle focus-visible:outline-offset-4`}
      >
        {token.raw}
        {isPracticed && <Check aria-hidden="true" strokeWidth={3} className="size-5 shrink-0 text-accent" />}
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
              <span
                aria-current={isHighlighted ? 'true' : undefined}
                className={
                  isHighlighted
                    ? 'rounded-md bg-primary px-0.5 text-primary-foreground box-decoration-clone transition-colors duration-150'
                    : undefined
                }
              >
                {token.raw}
              </span>
            )}
          </span>
        )
      })}
    </p>
  )
}
