'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Check } from 'lucide-react'
import type { AnalyzeResponse } from '@/lib/api'
import { recordPracticedWord } from '@/lib/app-storage'
import type { Passage } from '@/lib/mock-data'
import { readingTextStyle, type ReadingPreferences } from '@/lib/reading-preferences'
import { PassageText } from './passage-text'
import { PracticeSheet } from './practice-sheet'

type ResultScreenProps = {
  passage: Passage
  analysis: AnalyzeResponse
  preferences: ReadingPreferences
  demoMode: boolean
  onEnableDemo: () => void
  onReread: () => void
  onHome: () => void
  onOpenSettings: () => void
  onComplete: () => void
}

function headlineFor(total: number, allPracticed: boolean): string {
  if (total === 0) return 'Hebat! Tidak ada kata yang perlu dilatih.'
  if (allPracticed) return 'Hebat! Semua kata sudah lancar.'
  return `Bagus! Ada ${total} kata untuk dilatih.`
}

export function ResultScreen({
  passage,
  analysis,
  preferences,
  demoMode,
  onEnableDemo,
  onReread,
  onHome,
  onOpenSettings,
  onComplete,
}: ResultScreenProps) {
  const [practicedIndexes, setPracticedIndexes] = useState<ReadonlySet<number>>(() => new Set())
  const [activeOrder, setActiveOrder] = useState<number | null>(null)

  const practiceWords = useMemo(() => analysis.words.filter((word) => word.status === 'practice'), [analysis])
  const practiceIndexes = useMemo(() => new Set(practiceWords.map((word) => word.i)), [practiceWords])
  const allPracticed = practiceWords.length > 0 && practiceWords.every((word) => practicedIndexes.has(word.i))

  const markPracticed = (wordIndex: number) => {
    setPracticedIndexes((previous) => new Set(previous).add(wordIndex))
    const word = analysis.words.find((item) => item.i === wordIndex)
    if (word) recordPracticedWord({ passageId: passage.id, wordIndex, text: word.text })
  }

  const openPracticeAt = (wordIndex: number) => {
    const order = practiceWords.findIndex((word) => word.i === wordIndex)
    if (order !== -1) setActiveOrder(order)
  }

  return (
    <main className="min-h-dvh pb-12">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-5 pt-5 sm:px-8">
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onHome}
            aria-label="Kembali ke beranda"
            className="flex size-12 items-center justify-center rounded-full bg-card shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="size-6" />
          </button>
          <p className="text-lg font-semibold">Hasil membacamu</p>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Pengaturan tampilan"
            className="flex size-12 items-center justify-center rounded-full bg-card text-lg font-semibold shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
          >
            Aa
          </button>
        </header>

        <section aria-labelledby="result-heading" className="flex flex-col gap-4 rounded-3xl bg-card p-6 shadow-sm">
          <h2 id="result-heading" aria-live="polite" className="text-2xl font-semibold leading-snug">
            {headlineFor(practiceWords.length, allPracticed)}
          </h2>

          {practiceWords.length > 0 && (
            <ul aria-label="Kata untuk dilatih" className="flex flex-wrap gap-2">
              {practiceWords.map((word) => {
                const isDone = practicedIndexes.has(word.i)
                return (
                  <li key={word.i}>
                    <button
                      type="button"
                      onClick={() => openPracticeAt(word.i)}
                      className={`flex min-h-12 items-center gap-2 rounded-full px-4 text-lg font-semibold transition focus-visible:outline-offset-4 ${
                        isDone ? 'bg-secondary' : 'bg-background ring-2 ring-accent'
                      }`}
                    >
                      {word.text}
                      {isDone && <Check aria-label="sudah lancar" className="size-5 text-accent" strokeWidth={3} />}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            {practiceWords.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveOrder(0)}
                className="min-h-12 flex-1 rounded-full bg-primary px-6 text-lg font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-offset-4"
              >
                Latih kata
              </button>
            )}
            <button
              type="button"
              onClick={onReread}
              className="min-h-12 flex-1 rounded-full bg-card px-6 text-lg font-semibold shadow-sm ring-1 ring-border transition hover:bg-secondary focus-visible:outline-offset-4"
            >
              Baca ulang paragraf
            </button>
          </div>

          {allPracticed && (
            <button
              type="button"
              onClick={onComplete}
              className="min-h-12 rounded-full bg-foreground px-6 text-lg font-semibold text-background shadow-sm transition hover:brightness-110 focus-visible:outline-offset-4"
            >
              Selesai
            </button>
          )}
        </section>

        <article className="flex flex-col gap-5 rounded-3xl bg-card p-6 shadow-sm sm:p-8">
          <motion.img
            layoutId={`passage-art-${passage.id}`}
            src={passage.illustration}
            alt=""
            className="mx-auto h-40 w-auto max-w-full object-contain sm:h-48"
          />
          <h1 className="text-2xl font-semibold leading-snug sm:text-3xl">{passage.title}</h1>
          <PassageText
            text={passage.text}
            style={readingTextStyle(preferences)}
            practiceIndexes={practiceIndexes}
            practicedIndexes={practicedIndexes}
            onPracticeSelect={openPracticeAt}
          />
        </article>
      </div>

      <AnimatePresence>
        {activeOrder !== null && (
          <PracticeSheet
            key="practice"
            passageId={passage.id}
            words={practiceWords}
            order={activeOrder}
            practicedIndexes={practicedIndexes}
            demoMode={demoMode}
            onEnableDemo={onEnableDemo}
            onOrderChange={setActiveOrder}
            onPracticed={markPracticed}
            onClose={() => setActiveOrder(null)}
          />
        )}
      </AnimatePresence>
    </main>
  )
}
