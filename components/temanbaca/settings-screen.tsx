'use client'

import { useEffect, useId, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import {
  BACKGROUND_OPTIONS,
  DEFAULT_PREFERENCES,
  LETTER_SPACING_OPTIONS,
  readingTextStyle,
  type ReadingPreferences,
} from '@/lib/reading-preferences'
import { FontSizeSlider } from './font-size-slider'
import { OptionGroup } from './option-group'

type SettingsScreenProps = {
  preferences: ReadingPreferences
  demoMode: boolean
  onChange: (next: ReadingPreferences) => void
  onDemoModeChange: (enabled: boolean) => void
  onBack: () => void
}

const SAMPLE_TEXT = 'Pagi ini ayam kecil pergi ke kebun. Ia makan biji dan minum air segar.'

export function SettingsScreen({ preferences, demoMode, onChange, onDemoModeChange, onBack }: SettingsScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const demoHeadingId = useId()

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-6 px-5 pb-12 pt-5 sm:px-8">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali"
          className="flex size-12 items-center justify-center rounded-full bg-card shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
        >
          <ArrowLeft aria-hidden="true" className="size-6" />
        </button>
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold focus:outline-none sm:text-3xl">
          Pengaturan tampilan
        </h1>
      </header>

      <section aria-labelledby="preview-heading" className="flex flex-col gap-4 rounded-3xl bg-card p-6 shadow-sm">
        <h2 id="preview-heading" className="text-lg font-semibold">
          Contoh tulisan
        </h2>
        <p
          lang="id"
          className="max-w-[38ch] rounded-2xl p-5 text-left text-foreground transition-colors duration-300 motion-reduce:transition-none"
          style={{ ...readingTextStyle(preferences), backgroundColor: preferences.background }}
        >
          {SAMPLE_TEXT}
        </p>
        <p className="text-base leading-relaxed text-muted-foreground">
          Warna latar berlaku di semua layar. Ukuran dan jarak huruf berlaku pada tulisan bacaan.
        </p>
      </section>

      <section aria-label="Pilihan tampilan" className="flex flex-col gap-6 rounded-3xl bg-card p-6 shadow-sm">
        <FontSizeSlider value={preferences.fontSize} onChange={(fontSize) => onChange({ ...preferences, fontSize })} />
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
      </section>

      <section aria-labelledby={demoHeadingId} className="flex items-center justify-between gap-4 rounded-3xl bg-card p-6 shadow-sm">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 id={demoHeadingId} className="text-lg font-semibold">
            Mode demo (tanpa mikrofon)
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Rekaman disimulasikan selama beberapa detik. Cocok untuk mencoba tanpa mikrofon.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={demoMode}
          aria-labelledby={demoHeadingId}
          onClick={() => onDemoModeChange(!demoMode)}
          className={`relative h-12 w-20 shrink-0 rounded-full transition focus-visible:outline-offset-4 ${
            demoMode ? 'bg-primary' : 'bg-secondary'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute left-1 top-1 size-10 rounded-full bg-card shadow-sm transition-transform duration-150 motion-reduce:transition-none ${
              demoMode ? 'translate-x-9' : 'translate-x-0'
            }`}
          />
        </button>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="min-h-12 flex-1 rounded-full bg-primary px-6 text-lg font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-offset-4"
        >
          Selesai
        </button>
        <button
          type="button"
          onClick={() => onChange(DEFAULT_PREFERENCES)}
          className="min-h-12 flex-1 rounded-full bg-card px-6 text-lg font-semibold shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
        >
          Kembalikan ke awal
        </button>
      </div>
    </main>
  )
}
