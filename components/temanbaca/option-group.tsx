type OptionGroupProps<T extends string | number> = {
  legend: string
  options: { label: string; value: T }[]
  selected: T
  onSelect: (value: T) => void
}

export function OptionGroup<T extends string | number>({ legend, options, selected, onSelect }: OptionGroupProps<T>) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-base font-semibold text-foreground">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = option.value === selected
          return (
            <button
              key={String(option.value)}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.value)}
              className={`min-h-12 rounded-full px-4 text-base font-medium transition focus-visible:outline-offset-4 ${
                isSelected ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-muted'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
