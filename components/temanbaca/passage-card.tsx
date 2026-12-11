import { motion } from 'motion/react'
import { estimateMinutes } from '@/lib/passage-tokens'
import { LEVEL_LABELS, type Level, type Passage } from '@/lib/mock-data'

type PassageCardProps = {
  passage: Passage
  isNew: boolean
  onSelect: (passage: Passage) => void
}

const FILLED_DOTS: Record<Level, number> = { mudah: 1, sedang: 2, sulit: 3 }
const DOT_COUNT = 3

/** Filled and hollow dots show the level by shape as well as by the written level word. */
function LevelDots({ level }: { level: Level }) {
  const filled = FILLED_DOTS[level]
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-1">
      {Array.from({ length: DOT_COUNT }, (_, index) => (
        <span
          key={index}
          className={`size-2.5 rounded-full border-2 border-foreground ${index < filled ? 'bg-foreground' : 'bg-transparent'}`}
        />
      ))}
    </span>
  )
}

export function PassageCard({ passage, isNew, onSelect }: PassageCardProps) {
  const levelLabel = LEVEL_LABELS[passage.level]
  const minutes = estimateMinutes(passage.text)

  return (
    <button
      type="button"
      onClick={() => onSelect(passage)}
      aria-label={`Baca ${passage.title}, tingkat ${levelLabel}, sekitar ${minutes} menit${isNew ? ', baru' : ''}`}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-warm-border bg-card text-left shadow-sm transition-[transform,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-md focus-visible:outline-offset-4 motion-safe:hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:active:scale-100"
    >
      {isNew && (
        <span
          aria-hidden="true"
          className="absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground shadow-sm"
        >
          Baru
        </span>
      )}
      <span className="aspect-video w-full overflow-hidden bg-secondary">
        <motion.img
          layoutId={`passage-art-${passage.id}`}
          src={passage.illustration}
          alt=""
          loading="lazy"
          className="size-full object-cover object-center transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xl font-semibold leading-snug">{passage.title}</span>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            {levelLabel}
            <LevelDots level={passage.level} />
          </span>
          <span aria-hidden="true">·</span>
          <span>± {minutes} menit</span>
        </span>
      </span>
    </button>
  )
}
