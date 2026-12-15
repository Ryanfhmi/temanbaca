import { loadMotionPreference, saveMotionPreference } from './app-storage'

export type MotionPreference = 'tenang' | 'hidup'

export const MOTION_OPTIONS: { label: string; value: MotionPreference }[] = [
  { label: 'Tenang', value: 'tenang' },
  { label: 'Hidup', value: 'hidup' },
]

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const listeners = new Set<() => void>()

/** null: nothing chosen yet, so the device setting decides. undefined: not read from storage yet. */
let chosen: MotionPreference | null | undefined

function chosenPreference(): MotionPreference | null {
  if (chosen === undefined) chosen = loadMotionPreference()
  return chosen
}

/** True when the app must stay still: Tenang was chosen, or nothing was and the device asks for reduced motion. */
export function isMotionCalm(): boolean {
  const preference = chosenPreference()
  return preference === null ? window.matchMedia(REDUCED_MOTION_QUERY).matches : preference === 'tenang'
}

/** globals.css reads `data-motion` on <html>, so CSS animations follow the same choice. */
export function applyMotionAttribute(): void {
  const preference = chosenPreference()
  if (preference === null) document.documentElement.removeAttribute('data-motion')
  else document.documentElement.setAttribute('data-motion', preference)
}

/** Pass null to follow the device setting again. */
export function setMotionPreference(next: MotionPreference | null): void {
  chosen = next
  saveMotionPreference(next)
  applyMotionAttribute()
  listeners.forEach((listener) => listener())
}

export function subscribeToMotion(listener: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION_QUERY)
  listeners.add(listener)
  query.addEventListener('change', listener)
  return () => {
    listeners.delete(listener)
    query.removeEventListener('change', listener)
  }
}
