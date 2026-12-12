import type { Level } from '@/lib/mock-data'
import { LEVEL_LABELS } from '@/lib/mock-data'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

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

/** Single-choice level filter. Pressing the chosen chip again keeps it chosen. */
export function LevelChips({ value, onChange }: LevelChipsProps) {
  return (
    <ToggleGroup
      aria-label="Filter tingkat bacaan"
      variant="surface"
      value={[value]}
      onValueChange={(next) => {
        const picked = FILTERS.find((filter) => filter.value === next[0])
        if (picked) onChange(picked.value)
      }}
    >
      {FILTERS.map((filter) => (
        <ToggleGroupItem key={filter.value} value={filter.value}>
          {filter.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
