'use client'

import { Activity, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import type { AnalyzeResponse } from '@/lib/api'
import {
  hasCompletedOnboarding,
  loadDemoMode,
  loadPreferences,
  markOnboardingComplete,
  saveDemoMode,
  savePreferences,
} from '@/lib/app-storage'
import type { Passage } from '@/lib/mock-data'
import { DURATION, EASE_OUT } from '@/lib/motion-tokens'
import { DEFAULT_PREFERENCES, type ReadingPreferences } from '@/lib/reading-preferences'
import { CompletionScreen } from './completion-screen'
import { HomeScreen } from './home-screen'
import { OnboardingScreen } from './onboarding-screen'
import { ReadingScreen } from './reading-screen'
import { ResultScreen } from './result-screen'
import { ServiceWorkerRegistration } from './service-worker-registration'
import { SettingsScreen } from './settings-screen'

type MainScreen =
  | { name: 'onboarding' }
  | { name: 'home' }
  | { name: 'reading'; passage: Passage }
  | { name: 'result'; passage: Passage; analysis: AnalyzeResponse }
  | { name: 'completion'; passage: Passage }

type Screen = MainScreen | { name: 'settings'; returnTo: MainScreen }

/** Reading, result and completion are separate pages per passage, so each passage gets its own key. */
function pageKey(page: MainScreen): string {
  return page.name === 'home' || page.name === 'onboarding' ? page.name : `${page.name}-${page.passage.id}`
}

/** The screens share one browser page, so a new one would otherwise open at the old scroll position. */
function useStartAtTop(key: string | null) {
  const previousKey = useRef(key)

  useLayoutEffect(() => {
    if (previousKey.current !== null && previousKey.current !== key) window.scrollTo(0, 0)
    previousKey.current = key
  }, [key])
}

export function TemanBacaApp() {
  const [screen, setScreen] = useState<Screen | null>(null)
  const [preferences, setPreferences] = useState<ReadingPreferences>(DEFAULT_PREFERENCES)
  const [demoMode, setDemoMode] = useState(false)
  const calm = useCalmMotion()

  useEffect(() => {
    const saved = loadPreferences()
    if (saved) setPreferences(saved)
    setDemoMode(loadDemoMode())
    setScreen(hasCompletedOnboarding() ? { name: 'home' } : { name: 'onboarding' })
  }, [])

  const page = screen?.name === 'settings' ? screen.returnTo : screen
  useStartAtTop(page && pageKey(page))

  if (screen === null || page === null) return null

  const isSettingsOpen = screen.name === 'settings'

  const updatePreferences = (next: ReadingPreferences) => {
    setPreferences(next)
    savePreferences(next)
  }

  const updateDemoMode = (enabled: boolean) => {
    setDemoMode(enabled)
    saveDemoMode(enabled)
  }

  const openSettings = () => setScreen({ name: 'settings', returnTo: page })
  const closeSettings = () => setScreen(page)

  const finishOnboarding = (next: ReadingPreferences) => {
    updatePreferences(next)
    markOnboardingComplete()
    setScreen({ name: 'home' })
  }

  const skipOnboarding = () => {
    markOnboardingComplete()
    setScreen({ name: 'home' })
  }

  const renderPage = (current: MainScreen) => {
    switch (current.name) {
      case 'onboarding':
        return (
          <OnboardingScreen
            initialPreferences={preferences}
            onDone={finishOnboarding}
            onSkip={skipOnboarding}
          />
        )
      case 'home':
        return <HomeScreen onSelect={(passage) => setScreen({ name: 'reading', passage })} onOpenSettings={openSettings} />
      case 'reading':
        return (
          <ReadingScreen
            passage={current.passage}
            preferences={preferences}
            demoMode={demoMode}
            onEnableDemo={() => updateDemoMode(true)}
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
            demoMode={demoMode}
            onEnableDemo={() => updateDemoMode(true)}
            onReread={() => setScreen({ name: 'reading', passage: current.passage })}
            onHome={() => setScreen({ name: 'home' })}
            onOpenSettings={openSettings}
            onComplete={() => setScreen({ name: 'completion', passage: current.passage })}
          />
        )
      case 'completion':
        return (
          <CompletionScreen
            passageId={current.passage.id}
            onRestart={() => setScreen({ name: 'reading', passage: current.passage })}
            onHome={() => setScreen({ name: 'home' })}
          />
        )
    }
  }

  return (
    <MotionConfig reducedMotion={calm ? 'always' : 'never'}>
      <div
        className="min-h-dvh transition-colors duration-300 motion-reduce:transition-none"
        style={{ backgroundColor: preferences.background }}
      >
        <ServiceWorkerRegistration />

        <Activity mode={isSettingsOpen ? 'hidden' : 'visible'}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={pageKey(page)}
              // Set here as well as in MotionConfig, which only reaches elements created after the setting changes.
              initial={calm ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.base, ease: EASE_OUT }}
            >
              {renderPage(page)}
            </motion.div>
          </AnimatePresence>
        </Activity>

        {isSettingsOpen && (
          <SettingsScreen
            preferences={preferences}
            demoMode={demoMode}
            onChange={updatePreferences}
            onDemoModeChange={updateDemoMode}
            onBack={closeSettings}
          />
        )}
      </div>
    </MotionConfig>
  )
}
