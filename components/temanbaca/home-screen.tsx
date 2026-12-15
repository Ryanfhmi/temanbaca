'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import useSWR from 'swr'
import { getPassages } from '@/lib/api'
import { loadLastReadPassageId, loadOpenedPassageIds } from '@/lib/app-storage'
import type { Passage } from '@/lib/mock-data'
import { DURATION, EASE_OUT } from '@/lib/motion-tokens'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { useOnlineStatus } from '@/hooks/use-online-status'
import { buttonClass } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { GreetingHeader } from './greeting-header'
import { InstallPrompt } from './install-prompt'
import { LastReadCard } from './last-read-card'
import { LevelChips, type LevelFilter } from './level-chips'
import { OnboardingSteps } from './onboarding-steps'
import { PassageCard } from './passage-card'
import { StickerShelf } from './sticker-shelf'

type HomeScreenProps = {
  onSelect: (passage: Passage) => void
  onOpenSettings: () => void
}

const SKELETON_COUNT = 6
const CARD_STAGGER_S = 0.04

export function HomeScreen({ onSelect, onOpenSettings }: HomeScreenProps) {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('semua')
  const [lastReadId, setLastReadId] = useState<string | null>(null)
  const [openedIds, setOpenedIds] = useState<string[]>([])
  const isOnline = useOnlineStatus()
  const calm = useCalmMotion()
  const { data: passages, error, isLoading, mutate } = useSWR('/passages', () => getPassages())

  useEffect(() => {
    setLastReadId(loadLastReadPassageId())
    setOpenedIds(loadOpenedPassageIds())
  }, [])

  const visiblePassages = passages?.filter((passage) => levelFilter === 'semua' || passage.level === levelFilter)
  const lastReadPassage = passages?.find((passage) => passage.id === lastReadId)

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-6 px-4 pb-12 pt-6 sm:px-8">
      <GreetingHeader onOpenSettings={onOpenSettings} />

      {lastReadPassage && <LastReadCard passage={lastReadPassage} onResume={onSelect} />}

      <StickerShelf />

      {!isOnline && (
        <p role="status" className="rounded-2xl border border-warm-border bg-card p-4 text-base leading-relaxed shadow-soft">
          Kamu sedang offline. Bacaan yang sudah dibuka tetap bisa dibaca.
        </p>
      )}

      <OnboardingSteps />

      <section aria-labelledby="level-heading" className="flex flex-col gap-4">
        <h2 id="level-heading" className="text-lg font-semibold">
          Pilih tingkat bacaan
        </h2>
        <LevelChips value={levelFilter} onChange={setLevelFilter} />
      </section>

      <section aria-labelledby="passages-heading" aria-busy={isLoading} className="flex flex-col gap-4">
        <h2 id="passages-heading" className="sr-only">
          Daftar bacaan
        </h2>

        {error && (
          <Card role="alert">
            <CardContent className="flex flex-col items-start gap-4">
              <p className="text-lg">Daftar bacaan belum bisa dimuat.</p>
              <button
                type="button"
                onClick={() => mutate()}
                className={buttonClass('default', 'pill', 'focus-visible:outline-offset-4')}
              >
                Coba lagi
              </button>
            </CardContent>
          </Card>
        )}

        {isLoading && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <li
                key={index}
                className="skeleton-shimmer h-64 rounded-3xl border border-warm-border shadow-soft motion-reduce:animate-none"
              />
            ))}
          </ul>
        )}

        {visiblePassages && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePassages.map((passage, index) => (
              <motion.li
                key={passage.id}
                initial={calm ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION.base, ease: EASE_OUT, delay: index * CARD_STAGGER_S }}
              >
                <PassageCard passage={passage} isNew={!openedIds.includes(passage.id)} onSelect={onSelect} />
              </motion.li>
            ))}
          </ul>
        )}
      </section>

      <InstallPrompt />
    </main>
  )
}
