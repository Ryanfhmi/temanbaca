'use client'

import { useState } from 'react'
import {
  BACKGROUND_OPTIONS,
  readingTextStyle,
  type ReadingPreferences,
} from '@/lib/reading-preferences'
import { FontSizeSlider } from './font-size-slider'

const PREVIEW_SENTENCE = 'Budi membaca buku di taman.'

type OnboardingScreenProps = {
  initialPreferences: ReadingPreferences
  onDone: (preferences: ReadingPreferences) => void
  onSkip: () => void
}

export function OnboardingScreen({ initialPreferences, onDone, onSkip }: OnboardingScreenProps) {
  const [draft, setDraft] = useState(initialPreferences)

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-8 px-5 pb-12 pt-10 sm:px-8">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold leading-tight">Atur tampilan</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Pilih warna dan ukuran huruf yang paling nyaman dibaca. Kamu bisa mengubahnya lagi lewat tombol Aa.
        </p>
      </header>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-lg font-semibold">Warna latar</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {BACKGROUND_OPTIONS.map((option) => {
            const isSelected = option.value === draft.background
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setDraft({ ...draft, background: option.value })}
                className={`flex flex-col gap-3 rounded-3xl bg-card p-4 text-left shadow-sm ring-2 transition focus-visible:outline-offset-4 ${
                  isSelected ? 'ring-foreground' : 'ring-transparent hover:ring-border'
                }`}
              >
                <span
                  lang="id"
                  className="rounded-2xl p-4 text-foreground"
                  style={{ ...readingTextStyle(draft), backgroundColor: option.value }}
                >
                  {PREVIEW_SENTENCE}
                </span>
                <span className="text-base font-semibold">{option.label}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <section className="rounded-3xl bg-card p-6 shadow-sm">
        <FontSizeSlider value={draft.fontSize} onChange={(fontSize) => setDraft({ ...draft, fontSize })} />
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => onDone(draft)}
          className="min-h-12 flex-1 rounded-full bg-primary px-6 text-lg font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-offset-4"
        >
          Pakai tampilan ini
        </button>
        <button
          type="button"
          onClick={onSkip}
          className="min-h-12 rounded-full bg-card px-6 text-lg font-semibold shadow-sm ring-1 ring-border transition hover:bg-secondary focus-visible:outline-offset-4"
        >
          Lewati
        </button>
      </div>
    </main>
  )
}
