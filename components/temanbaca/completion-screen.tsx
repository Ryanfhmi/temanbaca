'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { Check } from 'lucide-react'
import { loadTodayPractice } from '@/lib/app-storage'
import { STICKERS_ENABLED } from '@/lib/feature-flags'
import { DURATION, EASE_OUT } from '@/lib/motion-tokens'
import { unlockSticker } from '@/lib/stickers'
import { buttonClass } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Cil } from './cil'
import { Confetti } from './confetti'
import { DemoNote } from './demo-note'
import { Sticker, stickerFor } from './sticker'

type CompletionScreenProps = {
  passageId: string
  onRestart: () => void
  onHome: () => void
}

const ORBIT_RADIUS_PX = 150
/** The whole celebration is over within 1.5s, however many words there are. */
const CHIP_DELAY_S = 0.2
const CHIP_FLIGHT_S = 0.6
const CHIP_SPREAD_S = 0.6
const CHIP_STAGGER_S = 0.12

function headlineFor(count: number): string {
  if (count === 0) return 'Hebat! Kamu sudah membaca hari ini.'
  return `Hebat! Kamu melatih ${count} kata hari ini.`
}

/** Each card starts on a circle around the centre and flies in to its place in the row. */
function orbitOffset(index: number, count: number): { x: number; y: number } {
  const angle = (index / Math.max(count, 1)) * Math.PI * 2 - Math.PI / 2
  return { x: Math.cos(angle) * ORBIT_RADIUS_PX, y: Math.sin(angle) * ORBIT_RADIUS_PX }
}

export function CompletionScreen({ passageId, onRestart, onHome }: CompletionScreenProps) {
  const [entries] = useState(() => loadTodayPractice())
  const calm = useCalmMotion()
  const chipStagger = Math.min(CHIP_STAGGER_S, CHIP_SPREAD_S / Math.max(entries.length - 1, 1))

  useEffect(() => {
    if (STICKERS_ENABLED) unlockSticker(passageId)
  }, [passageId])

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-6 px-4 pb-12 pt-10 sm:px-8">
      <Card as="section" aria-labelledby="completion-heading" className="relative bg-primary-soft sm:[--card-spacing:--spacing(8)]">
        <CardContent className="flex flex-col items-center gap-6 text-center">
          <Confetti />
          <Cil state="cheer" size="lg" />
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
                    initial={calm ? { opacity: 0 } : { x: offset.x, y: offset.y, scale: 0.5, opacity: 0 }}
                    animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    transition={
                      calm
                        ? { duration: DURATION.base }
                        : { duration: CHIP_FLIGHT_S, ease: EASE_OUT, delay: CHIP_DELAY_S + index * chipStagger }
                    }
                    className="flex min-h-12 items-center gap-2 rounded-full border border-warm-border bg-card px-4 text-lg font-semibold"
                  >
                    <Check aria-hidden="true" className="size-5 text-accent" />
                    {entry.text}
                  </motion.li>
                )
              })}
            </ul>
          )}

          {entries.length > 0 && <DemoNote className="justify-center">Kata-kata ini dari contoh hasil.</DemoNote>}

          {STICKERS_ENABLED && (
            <figure className="flex flex-col items-center gap-2">
              <motion.div
                initial={calm ? { opacity: 0 } : { scale: 0.3, rotate: -30, opacity: 0 }}
                animate={calm ? { opacity: 1 } : { scale: 1, rotate: 0, opacity: 1 }}
                transition={
                  calm
                    ? { duration: 0.3, delay: 0.4 }
                    : { type: 'spring', stiffness: 300, damping: 20, delay: 0.4 }
                }
              >
                <Sticker passageId={passageId} size="lg" />
              </motion.div>
              <figcaption className="text-lg font-semibold">Stiker {stickerFor(passageId).name} untukmu</figcaption>
            </figure>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 sm:flex-row">
        <button
          type="button"
          onClick={onRestart}
          className={buttonClass('default', 'pill', 'flex-1 focus-visible:outline-offset-4')}
        >
          Baca ulang dari awal
        </button>
        <button
          type="button"
          onClick={onHome}
          className={buttonClass('secondary', 'pill', 'flex-1 focus-visible:outline-offset-4')}
        >
          Pilih bacaan lain
        </button>
      </div>
    </main>
  )
}
