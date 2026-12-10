'use client'

import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import {
  BACKGROUND_OPTIONS,
  DEFAULT_PREFERENCES,
  FONT_SIZE_OPTIONS,
  LETTER_SPACING_OPTIONS,
  readingTextStyle,
  type ReadingPreferences,
} from '@/lib/reading-preferences'
import { OptionGroup } from './option-group'

type SettingsScreenProps = {
  preferences: ReadingPreferences
  onChange: (next: ReadingPreferences) => void
  onBack: () => void
}

const SAMPLE_TEXT = 'Pagi ini ayam kecil pergi ke kebun. Ia makan biji dan minum air segar.'

export function SettingsScreen({ preferences, onChange, onBack }: SettingsScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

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
