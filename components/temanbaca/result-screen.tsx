'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Check } from 'lucide-react'
import type { AnalyzeResponse } from '@/lib/api'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { recordPracticedWord } from '@/lib/app-storage'
import { withSyllableBreaks } from '@/lib/syllable-breaks'
import type { Passage } from '@/lib/mock-data'
import { readingTextStyle, type ReadingPreferences } from '@/lib/reading-preferences'
import { buttonClass } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DemoNote } from './demo-note'
import { PassageText } from './passage-text'
import { PracticeSheet } from './practice-sheet'
import { SessionSteps } from './session-steps'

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
  const calm = useCalmMotion()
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
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 pt-6 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onHome}
            aria-label="Kembali ke beranda"
            className={buttonClass('secondary', 'icon-lg', 'focus-visible:outline-offset-4')}
          >
            <ArrowLeft aria-hidden="true" className="size-6" />
          </button>
          <p className="text-lg font-semibold">Hasil membacamu</p>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Pengaturan tampilan"
            className={buttonClass('secondary', 'icon-lg', 'focus-visible:outline-offset-4')}
          >
            Aa
          </button>
        </header>

        <SessionSteps current={allPracticed || practiceWords.length === 0 ? 'selesai' : 'latih'} />

        <Card as="section" aria-labelledby="result-heading" className="bg-primary-soft">
          <CardHeader>
            <CardTitle id="result-heading" aria-live="polite" className="text-2xl">
              {headlineFor(practiceWords.length, allPracticed)}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <DemoNote>Ini contoh hasil. Suaramu belum diperiksa.</DemoNote>
            <div className="flex flex-col gap-4 sm:flex-row">
              {practiceWords.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveOrder(0)}
                  className={buttonClass(
                    allPracticed ? 'secondary' : 'default',
                    'pill',
                    'flex-1 focus-visible:outline-offset-4',
                  )}
                >
                  Latih kata
                </button>
              )}
              <button
                type="button"
                onClick={onReread}
                className={buttonClass('secondary', 'pill', 'flex-1 focus-visible:outline-offset-4')}
              >
                Baca ulang paragraf
              </button>
            </div>

            {allPracticed && (
              <button
                type="button"
                onClick={onComplete}
                className={buttonClass('default', 'pill', 'focus-visible:outline-offset-4')}
              >
                Selesai
              </button>
            )}
          </CardContent>
        </Card>

        {practiceWords.length > 0 && (
          <ul
            aria-label="Kata untuk dilatih"
            className="-mx-4 -mt-2 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 [scrollbar-width:none]"
          >
            {practiceWords.map((word, order) => {
              const isDone = practicedIndexes.has(word.i)
              return (
                <li key={word.i} className="shrink-0 snap-start">
                  <button
                    type="button"
                    onClick={() => setActiveOrder(order)}
                    aria-label={`${word.text}, ${isDone ? 'sudah lancar' : 'kata untuk dilatih'}`}
                    className={`flex h-28 w-40 flex-col justify-between rounded-3xl border p-4 text-left shadow-soft transition focus-visible:outline-offset-4 ${
                      isDone ? 'border-warm-border bg-secondary' : 'border-accent-soft bg-card'
                    }`}
                  >
                    <span className="flex items-center justify-between text-base font-semibold text-muted-foreground">
                      Kata {order + 1}
                      {isDone && <Check aria-hidden="true" className="size-5 text-accent" />}
                    </span>
                    <span className="text-balance text-2xl font-semibold leading-tight">{withSyllableBreaks(word.text, word.syllables)}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}

        <Card as="article" className="bg-transparent sm:[--card-spacing:--spacing(8)]">
          <CardContent className="flex flex-col gap-6">
            <motion.img
              layoutId={calm ? undefined : `passage-art-${passage.id}`}
              src={passage.illustration}
              alt=""
              className="mx-auto h-40 w-auto max-w-full object-contain sm:h-48"
            />
            <h1 className="text-2xl font-semibold leading-snug sm:text-3xl">{passage.title}</h1>
            <PassageText
              text={passage.text}
              syllables={passage.syllables}
              style={readingTextStyle(preferences)}
              practiceIndexes={practiceIndexes}
              practicedIndexes={practicedIndexes}
              onPracticeSelect={openPracticeAt}
            />
          </CardContent>
        </Card>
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
