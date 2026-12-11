'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export const MAX_RECORDING_MS = 60_000
const TICK_MS = 100
const LEVEL_GAIN = 4

export type RecorderStatus = 'idle' | 'recording' | 'denied' | 'unsupported'

export type RecordingResult = {
  blob: Blob | null
  durationMs: number
}

type RecorderOptions = {
  maxDurationMs?: number
  onStopped?: (result: RecordingResult) => void
}

type Meter = {
  context: AudioContext
  analyser: AnalyserNode
}

function isPermissionError(error: unknown): boolean {
  return error instanceof DOMException && (error.name === 'NotAllowedError' || error.name === 'SecurityError')
}

function measureLevel(analyser: AnalyserNode): number {
  const samples = new Uint8Array(analyser.fftSize)
  analyser.getByteTimeDomainData(samples)
  let energy = 0
  for (const sample of samples) {
    const normalized = (sample - 128) / 128
    energy += normalized * normalized
  }
  return Math.min(1, Math.sqrt(energy / samples.length) * LEVEL_GAIN)
}

/** Microphone recording with a live level meter. Calls onStopped for manual and automatic stops alike. */
export function useRecorder({ maxDurationMs = MAX_RECORDING_MS, onStopped }: RecorderOptions = {}) {
  const [status, setStatus] = useState<RecorderStatus>('idle')
  const [elapsedMs, setElapsedMs] = useState(0)
  const [level, setLevel] = useState(0)

  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const meterRef = useRef<Meter | null>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const startedAtRef = useRef(0)
  const onStoppedRef = useRef(onStopped)

  useEffect(() => {
    onStoppedRef.current = onStopped
  })

  const releaseResources = useCallback(() => {
    window.clearInterval(timerRef.current)
    timerRef.current = undefined
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    void meterRef.current?.context.close()
    meterRef.current = null
    recorderRef.current = null
    setLevel(0)
  }, [])

  const start = useCallback(async () => {
    if (recorderRef.current?.state === 'recording') return
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setStatus('unsupported')
      return
    }

    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch (error) {
      setStatus(isPermissionError(error) ? 'denied' : 'unsupported')
      return
    }

    const chunks: Blob[] = []
    const recorder = new MediaRecorder(stream)
    const context = new AudioContext()
    const analyser = context.createAnalyser()
    analyser.fftSize = 256
    context.createMediaStreamSource(stream).connect(analyser)

    streamRef.current = stream
    recorderRef.current = recorder
    meterRef.current = { context, analyser }
    startedAtRef.current = Date.now()

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data)
    }
    recorder.onstop = () => {
      const result: RecordingResult = {
        blob: chunks.length > 0 ? new Blob(chunks, { type: recorder.mimeType }) : null,
        durationMs: Date.now() - startedAtRef.current,
      }
      releaseResources()
      setElapsedMs(0)
      setStatus('idle')
      onStoppedRef.current?.(result)
    }

    recorder.start()
    setElapsedMs(0)
    setStatus('recording')
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAtRef.current
      setElapsedMs(Math.min(elapsed, maxDurationMs))
      setLevel(measureLevel(analyser))
      if (elapsed >= maxDurationMs && recorder.state === 'recording') recorder.stop()
    }, TICK_MS)
  }, [maxDurationMs, releaseResources])

  const stop = useCallback(() => {
    const recorder = recorderRef.current
    if (recorder?.state === 'recording') recorder.stop()
  }, [])

  useEffect(() => {
    return () => {
      onStoppedRef.current = undefined
      if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
      releaseResources()
    }
  }, [releaseResources])

  return {
    status,
    isRecording: status === 'recording',
    elapsedMs,
    maxDurationMs,
    level,
    start,
    stop,
  }
}
