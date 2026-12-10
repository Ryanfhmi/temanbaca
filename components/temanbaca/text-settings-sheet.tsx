'use client'

import { useId } from 'react'
import {
  BACKGROUND_OPTIONS,
  FONT_SIZE_OPTIONS,
  LETTER_SPACING_OPTIONS,
  readingTextStyle,
  type ReadingPreferences,
} from '@/lib/reading-preferences'
import { BottomSheet } from './bottom-sheet'

type TextSettingsSheetProps = {
  preferences: ReadingPreferences
  onChange: (next: ReadingPreferences) => void
  onClose: () => void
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

export function TextSettingsSheet({ preferences, onChange, onClose }: TextSettingsSheetProps) {
  const titleId = useId()

  return (
    <BottomSheet labelledBy={titleId} onClose={onClose}>
      <h2 id={titleId} className="text-center text-xl font-semibold">
        Pengaturan tampilan
      </h2>

      <div className="flex flex-col gap-2">
        <p className="text-base text-muted-foreground">Contoh tulisan</p>
        <p
          lang="id"
          className="max-w-[38ch] rounded-2xl p-4 text-left text-foreground transition-colors duration-300 motion-reduce:transition-none"
          style={{ ...readingTextStyle(preferences), backgroundColor: preferences.background }}
        >
          Pagi ini ayam kecil pergi ke kebun.
        </p>
      </div>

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

      <button
        type="button"
        onClick={onClose}
        className="min-h-12 rounded-full bg-card px-6 text-lg font-semibold shadow-sm ring-1 ring-border transition hover:bg-secondary focus-visible:outline-offset-4"
      >
        Tutup
      </button>
    </BottomSheet>
  )
}
