'use client'

import { useState } from 'react'
import { Check, Star } from 'lucide-react'
import { loadTodayPractice } from '@/lib/app-storage'
import { Confetti } from './confetti'

type CompletionScreenProps = {
  onRestart: () => void
  onHome: () => void
}

function headlineFor(count: number): string {
  if (count === 0) return 'Hebat! Kamu sudah membaca hari ini.'
  return `Hebat! Kamu melatih ${count} kata hari ini.`
}

export function CompletionScreen({ onRestart, onHome }: CompletionScreenProps) {
  const [entries] = useState(() => loadTodayPractice())

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-6 px-5 pb-12 pt-10 sm:px-8">
      <section
        aria-labelledby="completion-heading"
        className="relative flex flex-col items-center gap-5 overflow-hidden rounded-3xl bg-card p-8 text-center shadow-sm"
      >
        <Confetti />
        <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-primary">
          <Star className="size-8" />
        </span>
        <h1 id="completion-heading" className="text-3xl font-semibold leading-tight">
          {headlineFor(entries.length)}
        </h1>

        {entries.length > 0 && (
          <ul aria-label="Kata yang sudah dilatih" className="flex flex-wrap justify-center gap-2">
            {entries.map((entry) => (
              <li
                key={`${entry.passageId}-${entry.wordIndex}`}
                className="flex min-h-12 items-center gap-2 rounded-full bg-secondary px-4 text-lg font-semibold"
              >
                <Check aria-hidden="true" className="size-5 text-accent" strokeWidth={3} />
                {entry.text}
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRestart}
          className="min-h-12 flex-1 rounded-full bg-primary px-6 text-lg font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-offset-4"
        >
          Baca ulang dari awal
        </button>
        <button
          type="button"
          onClick={onHome}
          className="min-h-12 flex-1 rounded-full bg-card px-6 text-lg font-semibold shadow-sm ring-1 ring-border transition hover:bg-secondary focus-visible:outline-offset-4"
        >
          Pilih bacaan lain
        </button>
      </div>
    </main>
  )
}
