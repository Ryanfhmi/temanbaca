'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'
import { loadTodayPractice } from '@/lib/app-storage'
import { EASE_OUT } from '@/lib/motion-tokens'
import { Cil } from './cil'
import { Confetti } from './confetti'

type CompletionScreenProps = {
  onRestart: () => void
  onHome: () => void
}

const ORBIT_RADIUS_PX = 150

function headlineFor(count: number): string {
  if (count === 0) return 'Hebat! Kamu sudah membaca hari ini.'
  return `Hebat! Kamu melatih ${count} kata hari ini.`
}

/** Each card starts on a circle around the centre and flies in to its place in the row. */
function orbitOffset(index: number, count: number): { x: number; y: number } {
  const angle = (index / Math.max(count, 1)) * Math.PI * 2 - Math.PI / 2
  return { x: Math.cos(angle) * ORBIT_RADIUS_PX, y: Math.sin(angle) * ORBIT_RADIUS_PX }
}

export function CompletionScreen({ onRestart, onHome }: CompletionScreenProps) {
  const [entries] = useState(() => loadTodayPractice())
  const reduceMotion = useReducedMotion()

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-6 px-5 pb-12 pt-10 sm:px-8">
      <section
        aria-labelledby="completion-heading"
        className="relative flex flex-col items-center gap-5 overflow-hidden rounded-3xl border border-warm-border bg-card p-8 text-center shadow-sm"
      >
        <Confetti />
        <Cil mood="cheer" size={150} />
        <h1 id="completion-heading" className="text-3xl font-semibold leading-tight">
          {headlineFor(entries.length)}
        </h1>

        {entries.length > 0 && (
          <ul aria-label="Kata yang sudah dilatih" className="flex flex-wrap justify-center gap-2">
            {entries.map((entry, index) => {
              const offset = orbitOffset(index, entries.length)
              return (
                <motion.li
                  key={`${entry.passageId}-${entry.wordIndex}`}
                  initial={reduceMotion ? false : { x: offset.x, y: offset.y, scale: 0.5, opacity: 0 }}
                  animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.4 + index * 0.15 }}
                  className="flex min-h-12 items-center gap-2 rounded-full border border-warm-border bg-secondary px-4 text-lg font-semibold"
                >
                  <Check aria-hidden="true" className="size-5 text-accent" strokeWidth={3} />
                  {entry.text}
                </motion.li>
              )
            })}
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
