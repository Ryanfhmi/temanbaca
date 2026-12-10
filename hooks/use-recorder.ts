'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export const MAX_RECORDING_MS = 60_000
const TICK_MS = 250

type RecorderStatus = 'idle' | 'recording' | 'unavailable'

/** Microphone recording with an elapsed timer and an automatic stop at `maxDurationMs`. */
export function useRecorder(maxDurationMs = MAX_RECORDING_MS) {
  const [status, setStatus] = useState<RecorderStatus>('idle')
  const [elapsedMs, setElapsedMs] = useState(0)

  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const pendingStopRef = useRef<((blob: Blob | null) => void) | null>(null)

  const releaseResources = useCallback(() => {
    window.clearInterval(timerRef.current)
    timerRef.current = undefined
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    recorderRef.current = null
  }, [])

  const stop = useCallback(
    () =>
      new Promise<Blob | null>((resolve) => {
        const recorder = recorderRef.current
        if (!recorder || recorder.state !== 'recording') {
          resolve(null)
          return
        }
        pendingStopRef.current = resolve
        recorder.stop()
      }),
    [],
  )

  const start = useCallback(async () => {
    if (recorderRef.current?.state === 'recording') return
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setStatus('unavailable')
      return
    }

    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setStatus('unavailable')
      return
    }

    const chunks: Blob[] = []
    const recorder = new MediaRecorder(stream)
    const startedAt = Date.now()
    streamRef.current = stream
    recorderRef.current = recorder

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data)
    }
    recorder.onstop = () => {
      const blob = chunks.length > 0 ? new Blob(chunks, { type: recorder.mimeType }) : null
      releaseResources()
      setElapsedMs(0)
      setStatus('idle')
      pendingStopRef.current?.(blob)
      pendingStopRef.current = null
    }

    recorder.start()
    setElapsedMs(0)
    setStatus('recording')
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt
      setElapsedMs(Math.min(elapsed, maxDurationMs))
      if (elapsed >= maxDurationMs && recorder.state === 'recording') recorder.stop()
    }, TICK_MS)
  }, [maxDurationMs, releaseResources])

  useEffect(() => {
    return () => {
      if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
      releaseResources()
    }
  }, [releaseResources])

  return {
    status,
    isRecording: status === 'recording',
    elapsedMs,
    maxDurationMs,
    start,
    stop,
  }
}
