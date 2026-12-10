import { estimateMinutes } from '@/lib/passage-tokens'
import { LEVEL_LABELS, type Passage } from '@/lib/mock-data'

type PassageCardProps = {
  passage: Passage
  onSelect: (passage: Passage) => void
}

export function PassageCard({ passage, onSelect }: PassageCardProps) {
  const levelLabel = LEVEL_LABELS[passage.level]
  const minutes = estimateMinutes(passage.text)

  return (
    <button
      type="button"
      onClick={() => onSelect(passage)}
      aria-label={`Baca ${passage.title}, tingkat ${levelLabel}, sekitar ${minutes} menit`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-card text-left shadow-sm transition duration-200 hover:shadow-md focus-visible:outline-offset-4 motion-safe:hover:-translate-y-0.5"
    >
      <span className="aspect-[4/3] w-full overflow-hidden bg-secondary">
        <img
          src={passage.illustration}
          alt=""
          loading="lazy"
          className="size-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xl font-semibold leading-snug">{passage.title}</span>
        <span className="flex flex-wrap items-center gap-x-2 text-base text-muted-foreground">
          <span>{levelLabel}</span>
          <span aria-hidden="true">·</span>
          <span>± {minutes} menit</span>
        </span>
      </span>
    </button>
  )
}
