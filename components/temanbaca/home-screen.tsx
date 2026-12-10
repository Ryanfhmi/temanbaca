'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { getPassages } from '@/lib/api'
import type { Passage } from '@/lib/mock-data'
import { GreetingHeader } from './greeting-header'
import { InstallPrompt } from './install-prompt'
import { LevelChips, type LevelFilter } from './level-chips'
import { OnboardingSteps } from './onboarding-steps'
import { PassageCard } from './passage-card'

type HomeScreenProps = {
  onSelect: (passage: Passage) => void
  onOpenSettings: () => void
}

const SKELETON_COUNT = 6

export function HomeScreen({ onSelect, onOpenSettings }: HomeScreenProps) {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('semua')
  const { data: passages, error, isLoading, mutate } = useSWR('/passages', () => getPassages())

  const visiblePassages = passages?.filter((passage) => levelFilter === 'semua' || passage.level === levelFilter)

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-6 px-5 pb-12 pt-6 sm:px-8">
      <GreetingHeader onOpenSettings={onOpenSettings} />
      <OnboardingSteps />

      <section aria-labelledby="level-heading" className="flex flex-col gap-3">
        <h2 id="level-heading" className="text-lg font-semibold">
          Pilih tingkat bacaan
        </h2>
        <LevelChips value={levelFilter} onChange={setLevelFilter} />
      </section>

      <section aria-labelledby="passages-heading" aria-busy={isLoading} className="flex flex-col gap-3">
        <h2 id="passages-heading" className="sr-only">
          Daftar bacaan
        </h2>

        {error && (
          <div role="alert" className="flex flex-col items-start gap-3 rounded-3xl bg-card p-6 shadow-sm">
            <p className="text-lg">Daftar bacaan belum bisa dimuat.</p>
            <button
              type="button"
              onClick={() => mutate()}
              className="min-h-12 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition hover:brightness-95 focus-visible:outline-offset-4"
            >
              Coba lagi
            </button>
          </div>
        )}

        {isLoading && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <li key={index} className="h-64 animate-pulse rounded-3xl bg-card shadow-sm motion-reduce:animate-none" />
            ))}
          </ul>
        )}

        {visiblePassages && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePassages.map((passage) => (
              <li key={passage.id}>
                <PassageCard passage={passage} onSelect={onSelect} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <InstallPrompt />
    </main>
  )
}
