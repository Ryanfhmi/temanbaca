import type { Level } from '@/lib/mock-data'
import { LEVEL_LABELS } from '@/lib/mock-data'

export type LevelFilter = 'semua' | Level

const FILTERS: { value: LevelFilter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'mudah', label: LEVEL_LABELS.mudah },
  { value: 'sedang', label: LEVEL_LABELS.sedang },
  { value: 'sulit', label: LEVEL_LABELS.sulit },
]

type LevelChipsProps = {
  value: LevelFilter
  onChange: (value: LevelFilter) => void
}

export function LevelChips({ value, onChange }: LevelChipsProps) {
  return (
    <div role="group" aria-label="Filter tingkat bacaan" className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => {
        const isSelected = filter.value === value
        return (
          <button
            key={filter.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(filter.value)}
            className={`min-h-12 rounded-full px-5 text-base font-medium transition focus-visible:outline-offset-4 ${
              isSelected ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-card text-foreground shadow-sm hover:bg-secondary'
            }`}
          >
            {filter.label}
          </button>
        )
      })}
    </div>
  )
}
