'use client'

import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import type { AnalyzeResponse } from '@/lib/api'
import type { Passage } from '@/lib/mock-data'
import { DEFAULT_PREFERENCES, type ReadingPreferences } from '@/lib/reading-preferences'
import { HomeScreen } from './home-screen'
import { ReadingScreen } from './reading-screen'
import { ResultScreen } from './result-screen'
import { ServiceWorkerRegistration } from './service-worker-registration'
import { TextSettingsSheet } from './text-settings-sheet'

type Screen =
  | { name: 'home' }
  | { name: 'reading'; passage: Passage }
  | { name: 'result'; passage: Passage; analysis: AnalyzeResponse }

export function TemanBacaApp() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [preferences, setPreferences] = useState<ReadingPreferences>(DEFAULT_PREFERENCES)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  const openSettings = () => setIsSettingsOpen(true)
  const closeSettings = () => setIsSettingsOpen(false)

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-dvh transition-colors duration-300 motion-reduce:transition-none"
        style={{ backgroundColor: preferences.background }}
      >
        <ServiceWorkerRegistration />

        {screen.name === 'home' && (
          <HomeScreen onSelect={(passage) => setScreen({ name: 'reading', passage })} onOpenSettings={openSettings} />
        )}

        {screen.name === 'reading' && (
          <ReadingScreen
            passage={screen.passage}
            preferences={preferences}
            onBack={() => setScreen({ name: 'home' })}
            onOpenSettings={openSettings}
            onFinished={(analysis) => setScreen({ name: 'result', passage: screen.passage, analysis })}
          />
        )}

        {screen.name === 'result' && (
          <ResultScreen
            passage={screen.passage}
            analysis={screen.analysis}
            preferences={preferences}
            onReread={() => setScreen({ name: 'reading', passage: screen.passage })}
            onHome={() => setScreen({ name: 'home' })}
            onOpenSettings={openSettings}
          />
        )}
      </div>

      <AnimatePresence>
        {isSettingsOpen && (
          <TextSettingsSheet preferences={preferences} onChange={setPreferences} onClose={closeSettings} />
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
