'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { ArrowLeft, EllipsisVertical } from 'lucide-react'
import type { AnalyzeResponse } from '@/lib/api'
import type { Passage } from '@/lib/mock-data'
import { readingTextStyle, type ReadingPreferences } from '@/lib/reading-preferences'
import { PassageText } from './passage-text'
import { PracticeSheet } from './practice-sheet'

type ResultScreenProps = {
  passage: Passage
  analysis: AnalyzeResponse
  preferences: ReadingPreferences
  onReread: () => void
  onHome: () => void
  onOpenSettings: () => void
}

function summarize(total: number, practicedCount: number): string {
  if (total === 0) return 'Tidak ada kata untuk dilatih. Hebat!'
  if (practicedCount === 0) return `${total} kata untuk dilatih`
  if (practicedCount === total) return 'Semua kata sudah lancar!'
  return `${practicedCount} dari ${total} kata sudah lancar`
}

export function ResultScreen({ passage, analysis, preferences, onReread, onHome, onOpenSettings }: ResultScreenProps) {
  const [practicedIndexes, setPracticedIndexes] = useState<ReadonlySet<number>>(() => new Set())
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const practiceWords = useMemo(() => analysis.words.filter((word) => word.status === 'practice'), [analysis])
  const practiceIndexes = useMemo(() => new Set(practiceWords.map((word) => word.i)), [practiceWords])
  const activeWord = analysis.words.find((word) => word.i === activeIndex)

  const practicedCount = practiceWords.filter((word) => practicedIndexes.has(word.i)).length

  const markPracticed = (index: number) => {
    setPracticedIndexes((previous) => new Set(previous).add(index))
  }

  return (
    <main className="min-h-dvh pb-12">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-5 pt-5 sm:px-8">
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={onHome}
            aria-label="Kembali ke beranda"
            className="flex size-12 items-center justify-center rounded-full bg-card shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="size-6" />
          </button>
          <p className="flex-1 text-lg font-semibold">Hasil membacamu</p>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Pengaturan tampilan"
            className="flex size-12 items-center justify-center rounded-full bg-card shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
          >
            <EllipsisVertical aria-hidden="true" className="size-6" />
          </button>
        </header>

        <article className="flex flex-col gap-5 rounded-3xl bg-card p-6 shadow-sm sm:p-8">
          <img src={passage.illustration} alt="" className="mx-auto h-40 w-auto max-w-full object-contain sm:h-48" />
          <h1 className="text-2xl font-semibold leading-snug sm:text-3xl">{passage.title}</h1>
          <PassageText
            text={passage.text}
            style={readingTextStyle(preferences)}
            practiceIndexes={practiceIndexes}
            practicedIndexes={practicedIndexes}
            onPracticeSelect={setActiveIndex}
          />
        </article>

        <p
          role="status"
          aria-live="polite"
          className="w-fit rounded-full border-2 border-accent bg-card px-5 py-2 text-lg font-semibold text-accent"
        >
          {summarize(practiceWords.length, practicedCount)}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onReread}
            className="min-h-12 flex-1 rounded-full bg-primary px-6 text-lg font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-offset-4"
          >
            Baca ulang paragraf
          </button>
          <button
            type="button"
            onClick={onHome}
            className="min-h-12 flex-1 rounded-full bg-card px-6 text-lg font-semibold shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
          >
            Kembali ke beranda
          </button>
        </div>
      </div>

      <AnimatePresence>
        {activeWord && (
          <PracticeSheet
            key={activeWord.i}
            passageId={passage.id}
            word={activeWord}
            isPracticed={practicedIndexes.has(activeWord.i)}
            onPracticed={() => markPracticed(activeWord.i)}
            onClose={() => setActiveIndex(null)}
          />
        )}
      </AnimatePresence>
    </main>
  )
}
