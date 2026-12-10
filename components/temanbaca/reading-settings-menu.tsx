'use client'

import { useId, useState, type KeyboardEvent } from 'react'
import { EllipsisVertical } from 'lucide-react'
import {
  BACKGROUND_OPTIONS,
  FONT_SIZE_OPTIONS,
  LETTER_SPACING_OPTIONS,
  type ReadingPreferences,
} from '@/lib/reading-preferences'

type ReadingSettingsMenuProps = {
  preferences: ReadingPreferences
  onChange: (next: ReadingPreferences) => void
}

type OptionGroupProps<T extends string | number> = {
  legend: string
  options: { label: string; value: T }[]
  selected: T
  onSelect: (value: T) => void
}

function OptionGroup<T extends string | number>({ legend, options, selected, onSelect }: OptionGroupProps<T>) {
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

export function ReadingSettingsMenu({ preferences, onChange }: ReadingSettingsMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  const handlePanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Pengaturan tampilan"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="flex size-12 items-center justify-center rounded-full bg-card shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
      >
        <EllipsisVertical aria-hidden="true" className="size-6" />
      </button>

      {isOpen && (
        <div
          id={panelId}
          onKeyDown={handlePanelKeyDown}
          className="absolute right-0 top-14 z-20 flex w-80 max-w-[calc(100vw-2.5rem)] flex-col gap-5 rounded-3xl bg-card p-5 shadow-lg"
        >
          <OptionGroup
            legend="Ukuran huruf"
            options={FONT_SIZE_OPTIONS}
            selected={preferences.fontSize}
            onSelect={(fontSize) => onChange({ ...preferences, fontSize })}
          />
          <OptionGroup
            legend="Jarak huruf"
            options={LETTER_SPACING_OPTIONS}
            selected={preferences.letterSpacing}
            onSelect={(letterSpacing) => onChange({ ...preferences, letterSpacing })}
          />
          <OptionGroup
            legend="Warna latar"
            options={BACKGROUND_OPTIONS}
            selected={preferences.background}
            onSelect={(background) => onChange({ ...preferences, background })}
          />
        </div>
      )}
    </div>
  )
}
