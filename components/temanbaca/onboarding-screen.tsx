'use client'

import { useState } from 'react'
import { BACKGROUND_OPTIONS, readingTextStyle, type ReadingPreferences } from '@/lib/reading-preferences'
import { FontSizeSlider } from './font-size-slider'
import { buttonClass } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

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
        <ToggleGroup
          aria-label="Warna latar"
          value={[draft.background]}
          onValueChange={(next) => {
            if (next[0]) setDraft({ ...draft, background: next[0] })
          }}
          className="grid gap-3 sm:grid-cols-3"
        >
          {BACKGROUND_OPTIONS.map((option) => (
            <ToggleGroupItem
              key={option.value}
              value={option.value}
              className="h-auto flex-col items-stretch gap-3 rounded-3xl border-2 border-warm-border bg-card p-4 text-left whitespace-normal shadow-soft hover:border-foreground/40 hover:bg-card data-pressed:border-foreground data-pressed:bg-card data-pressed:text-foreground"
            >
              <span
                lang="id"
                className="rounded-2xl p-4 text-foreground"
                style={{ ...readingTextStyle(draft), backgroundColor: option.value }}
              >
                {PREVIEW_SENTENCE}
              </span>
              <span className="text-base font-semibold">{option.label}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </fieldset>

      <Card as="section">
        <CardContent>
          <FontSizeSlider value={draft.fontSize} onChange={(fontSize) => setDraft({ ...draft, fontSize })} />
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => onDone(draft)}
          className={buttonClass('default', 'pill', 'flex-1 focus-visible:outline-offset-4')}
        >
          Pakai tampilan ini
        </button>
        <button
          type="button"
          onClick={onSkip}
          className={buttonClass('secondary', 'pill', 'focus-visible:outline-offset-4')}
        >
          Lewati
        </button>
      </div>
    </main>
  )
}
