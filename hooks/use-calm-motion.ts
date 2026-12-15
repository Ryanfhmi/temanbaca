'use client'

import { useSyncExternalStore } from 'react'
import { isMotionCalm, subscribeToMotion } from '@/lib/motion-preference'

/**
 * Use this instead of Motion's useReducedMotion: it also honours the "Gerakan" setting.
 * The server and the hydration render always get false, so effects that hide things should check isMotionCalm().
 */
export function useCalmMotion(): boolean {
  return useSyncExternalStore(subscribeToMotion, isMotionCalm, () => false)
}
