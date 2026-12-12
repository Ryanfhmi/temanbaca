import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

type OptionGroupProps<T extends string | number> = {
  legend: string
  options: { label: string; value: T }[]
  selected: T
  onSelect: (value: T) => void
}

/** A labelled single-choice row of chips. Pressing the chosen chip again keeps it chosen. */
export function OptionGroup<T extends string | number>({ legend, options, selected, onSelect }: OptionGroupProps<T>) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-base font-semibold text-foreground">{legend}</legend>
      <ToggleGroup
        aria-label={legend}
        value={[String(selected)]}
        onValueChange={(next) => {
          const picked = options.find((option) => String(option.value) === next[0])
          if (picked) onSelect(picked.value)
        }}
      >
        {options.map((option) => (
          <ToggleGroupItem key={String(option.value)} value={String(option.value)}>
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </fieldset>
  )
}
