import { readFlag, removeFlag, writeFlag } from './local-storage'
import type { MotionPreference } from './motion-preference'
import { isReadingPreferences, type ReadingPreferences } from './reading-preferences'

const PREFERENCES_KEY = 'temanbaca.preferences'
const ONBOARDED_KEY = 'temanbaca.onboarded'
const LAST_READ_KEY = 'temanbaca.lastRead'
const PRACTICE_LOG_KEY = 'temanbaca.practiceLog'
const DEMO_MODE_KEY = 'temanbaca.demoMode'
const MOTION_KEY = 'temanbaca.motion'
const MAX_PRACTICE_ENTRIES = 500

export type PracticeEntry = {
  date: string
  passageId: string
  wordIndex: number
  text: string
}

function readJson(key: string): unknown {
  const raw = readFlag(key)
  if (raw === null) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown): void {
  writeFlag(key, JSON.stringify(value))
}

export function todayKey(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function loadPreferences(): ReadingPreferences | null {
  const value = readJson(PREFERENCES_KEY)
  return isReadingPreferences(value) ? value : null
}

export function savePreferences(preferences: ReadingPreferences): void {
  writeJson(PREFERENCES_KEY, preferences)
}

export function hasCompletedOnboarding(): boolean {
  return readFlag(ONBOARDED_KEY) === 'true'
}

export function markOnboardingComplete(): void {
  writeFlag(ONBOARDED_KEY, 'true')
}

export function loadLastReadPassageId(): string | null {
  const value = readJson(LAST_READ_KEY)
  return typeof value === 'string' ? value : null
}

export function saveLastReadPassageId(passageId: string): void {
  writeJson(LAST_READ_KEY, passageId)
}

function isPracticeEntry(value: unknown): value is PracticeEntry {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Record<string, unknown>
  return (
    typeof entry.date === 'string' &&
    typeof entry.passageId === 'string' &&
    typeof entry.wordIndex === 'number' &&
    typeof entry.text === 'string'
  )
}

function loadPracticeLog(): PracticeEntry[] {
  const value = readJson(PRACTICE_LOG_KEY)
  return Array.isArray(value) ? value.filter(isPracticeEntry) : []
}

/** Stores a practised word once per day and passage. */
export function recordPracticedWord(entry: { passageId: string; wordIndex: number; text: string }): void {
  const date = todayKey()
  const log = loadPracticeLog()
  const alreadyLogged = log.some(
    (item) => item.date === date && item.passageId === entry.passageId && item.wordIndex === entry.wordIndex,
  )
  if (alreadyLogged) return
  writeJson(PRACTICE_LOG_KEY, [...log, { ...entry, date }].slice(-MAX_PRACTICE_ENTRIES))
}

const OPENED_KEY = 'temanbaca.opened'

export function loadOpenedPassageIds(): string[] {
  const value = readJson(OPENED_KEY)
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

export function markPassageOpened(passageId: string): void {
  const opened = loadOpenedPassageIds()
  if (opened.includes(passageId)) return
  writeJson(OPENED_KEY, [...opened, passageId])
}

export function loadDemoMode(): boolean {
  return readFlag(DEMO_MODE_KEY) === 'true'
}

export function saveDemoMode(enabled: boolean): void {
  writeFlag(DEMO_MODE_KEY, enabled ? 'true' : 'false')
}

export function loadMotionPreference(): MotionPreference | null {
  const value = readFlag(MOTION_KEY)
  return value === 'tenang' || value === 'hidup' ? value : null
}

export function saveMotionPreference(preference: MotionPreference | null): void {
  if (preference === null) removeFlag(MOTION_KEY)
  else writeFlag(MOTION_KEY, preference)
}

export function loadTodayPractice(): PracticeEntry[] {
  const date = todayKey()
  return loadPracticeLog().filter((item) => item.date === date)
}
