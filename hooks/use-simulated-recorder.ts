'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { RecorderStatus, RecordingResult } from './use-recorder'

const TICK_MS = 100
const LEVEL_STEP_MS = 200
const DEFAULT_DURATION_MS = 6000

/** Stored level pattern for the simulated microphone, so the bars move like speech. */
const SIMULATED_LEVELS = [
  0.25, 0.55, 0.4, 0.8, 0.6, 0.9, 0.35, 0.7, 0.5, 0.85, 0.3, 0.65, 0.45, 0.75, 0.6, 0.95, 0.4, 0.7, 0.5, 0.3, 0.8,
  0.55, 0.9, 0.4, 0.6, 0.35, 0.75, 0.5, 0.85, 0.45,
]

type SimulatedRecorderOptions = {
  durationMs?: number
  onStopped?: (result: RecordingResult) => void
}

/**
 * Demo-mode stand-in for useRecorder: no microphone is opened and no audio is captured.
 * It runs for a fixed duration (or until stopped) and reports the same result shape.
 */
export function useSimulatedRecorder({ durationMs = DEFAULT_DURATION_MS, onStopped }: SimulatedRecorderOptions = {}) {
  const [status, setStatus] = useState<RecorderStatus>('idle')
  const [elapsedMs, setElapsedMs] = useState(0)
  const [level, setLevel] = useState(0)
  const timerRef = useRef<number | undefined>(undefined)
  const startedAtRef = useRef(0)
  const onStoppedRef = useRef(onStopped)

  useEffect(() => {
    onStoppedRef.current = onStopped
  })

  const finish = useCallback(() => {
    window.clearInterval(timerRef.current)
    timerRef.current = undefined
    const elapsed = Math.min(Date.now() - startedAtRef.current, durationMs)
    setStatus('idle')
    setElapsedMs(0)
    setLevel(0)
    onStoppedRef.current?.({ blob: new Blob([], { type: 'audio/webm' }), durationMs: elapsed })
  }, [durationMs])

  const start = useCallback(() => {
    if (timerRef.current !== undefined) return
    startedAtRef.current = Date.now()
    setStatus('recording')
    setElapsedMs(0)
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAtRef.current
      setElapsedMs(Math.min(elapsed, durationMs))
      setLevel(SIMULATED_LEVELS[Math.floor(elapsed / LEVEL_STEP_MS) % SIMULATED_LEVELS.length])
      if (elapsed >= durationMs) finish()
    }, TICK_MS)
  }, [durationMs, finish])

  const stop = useCallback(() => {
    if (timerRef.current !== undefined) finish()
  }, [finish])

  useEffect(() => {
    return () => {
      onStoppedRef.current = undefined
      window.clearInterval(timerRef.current)
    }
  }, [])

  return {
    status,
    isRecording: status === 'recording',
    elapsedMs,
    maxDurationMs: durationMs,
    level,
    start,
    stop,
  }
}
