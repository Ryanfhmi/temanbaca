'use client'

import { Activity, useState } from 'react'
import { MotionConfig } from 'motion/react'
import type { AnalyzeResponse } from '@/lib/api'
import type { Passage } from '@/lib/mock-data'
import { DEFAULT_PREFERENCES, type ReadingPreferences } from '@/lib/reading-preferences'
import { HomeScreen } from './home-screen'
import { ReadingScreen } from './reading-screen'
import { ResultScreen } from './result-screen'
import { ServiceWorkerRegistration } from './service-worker-registration'
import { SettingsScreen } from './settings-screen'

type MainScreen =
  | { name: 'home' }
  | { name: 'reading'; passage: Passage }
  | { name: 'result'; passage: Passage; analysis: AnalyzeResponse }

type Screen = MainScreen | { name: 'settings'; returnTo: MainScreen }

export function TemanBacaApp() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [preferences, setPreferences] = useState<ReadingPreferences>(DEFAULT_PREFERENCES)

  const openSettings = () =>
    setScreen((current) => (current.name === 'settings' ? current : { name: 'settings', returnTo: current }))
  const closeSettings = () => setScreen((current) => (current.name === 'settings' ? current.returnTo : current))

  const isSettingsOpen = screen.name === 'settings'
  const page: MainScreen = screen.name === 'settings' ? screen.returnTo : screen

  const renderPage = (current: MainScreen) => {
    switch (current.name) {
      case 'home':
        return <HomeScreen onSelect={(passage) => setScreen({ name: 'reading', passage })} onOpenSettings={openSettings} />
      case 'reading':
        return (
          <ReadingScreen
            passage={current.passage}
            preferences={preferences}
            onBack={() => setScreen({ name: 'home' })}
            onOpenSettings={openSettings}
            onFinished={(analysis) => setScreen({ name: 'result', passage: current.passage, analysis })}
          />
        )
      case 'result':
        return (
          <ResultScreen
            passage={current.passage}
            analysis={current.analysis}
            preferences={preferences}
            onReread={() => setScreen({ name: 'reading', passage: current.passage })}
            onHome={() => setScreen({ name: 'home' })}
            onOpenSettings={openSettings}
          />
        )
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-dvh transition-colors duration-300 motion-reduce:transition-none"
        style={{ backgroundColor: preferences.background }}
      >
        <ServiceWorkerRegistration />

        <Activity mode={isSettingsOpen ? 'hidden' : 'visible'}>{renderPage(page)}</Activity>

        {isSettingsOpen && (
          <SettingsScreen preferences={preferences} onChange={setPreferences} onBack={closeSettings} />
        )}
      </div>
    </MotionConfig>
  )
}
