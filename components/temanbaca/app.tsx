'use client'

import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import type { AnalyzeResponse } from '@/lib/api'
import type { Passage } from '@/lib/mock-data'
import { DEFAULT_PREFERENCES, type ReadingPreferences } from '@/lib/reading-preferences'
import { HomeScreen } from './home-screen'
import { ReadingScreen } from './reading-screen'
import { ResultScreen } from './result-screen'

type Screen =
  | { name: 'home' }
  | { name: 'reading'; passage: Passage }
  | { name: 'result'; passage: Passage; analysis: AnalyzeResponse }

export function TemanBacaApp() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [preferences, setPreferences] = useState<ReadingPreferences>(DEFAULT_PREFERENCES)

  return (
    <MotionConfig reducedMotion="user">
      {screen.name === 'home' && <HomeScreen onSelect={(passage) => setScreen({ name: 'reading', passage })} />}

      {screen.name === 'reading' && (
        <ReadingScreen
          passage={screen.passage}
          preferences={preferences}
          onPreferencesChange={setPreferences}
          onBack={() => setScreen({ name: 'home' })}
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
        />
      )}
    </MotionConfig>
  )
}
