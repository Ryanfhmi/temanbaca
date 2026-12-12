'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { analyzePassage, type AnalyzeResponse } from '@/lib/api'
import { markPassageOpened, saveLastReadPassageId } from '@/lib/app-storage'
import { playPassage, type Playback, type SpeechSupport } from '@/lib/audio'
import type { Passage } from '@/lib/mock-data'
import { tokenize } from '@/lib/passage-tokens'
import { readingTextStyle, type ReadingPreferences } from '@/lib/reading-preferences'
import { useRecorder, type RecordingResult } from '@/hooks/use-recorder'
import { useSimulatedRecorder } from '@/hooks/use-simulated-recorder'
import { ListeningCard } from './listening-card'
import { MicrophoneNotice } from './microphone-notice'
import { PassageText } from './passage-text'
import { ReadingDock, type KaraokeState } from './reading-dock'
import { SessionSteps } from './session-steps'

const MIN_RECORDING_MS = 1500

type UnavailableSpeech = Exclude<SpeechSupport, 'ready'>
type ReadingNotice = 'too-short' | 'analysis-failed'

const SPEECH_NOTICES: Record<UnavailableSpeech, string> = {
  'no-voice': 'Suara bahasa Indonesia belum ada di perangkat ini. Kamu tetap bisa membaca dan merekam.',
  unsupported: 'Perangkat ini belum bisa membacakan teks. Kamu tetap bisa membaca dan merekam.',
}

const READING_NOTICES: Record<ReadingNotice, string> = {
  'too-short': 'Rekamannya terlalu pendek. Coba baca sampai selesai, ya.',
  'analysis-failed': 'Hasil belum bisa disiapkan. Coba rekam lagi.',
}

type ReadingScreenProps = {
  passage: Passage
  preferences: ReadingPreferences
  demoMode: boolean
  onEnableDemo: () => void
  onBack: () => void
  onOpenSettings: () => void
  onFinished: (analysis: AnalyzeResponse) => void
}

export function ReadingScreen({
  passage,
  preferences,
  demoMode,
  onEnableDemo,
  onBack,
  onOpenSettings,
  onFinished,
}: ReadingScreenProps) {
  const [phase, setPhase] = useState<'reading' | 'listening'>('reading')
  const [karaoke, setKaraoke] = useState<KaraokeState>('idle')
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null)
  const [progress, setProgress] = useState(0)
  const [speechNotice, setSpeechNotice] = useState<UnavailableSpeech | null>(null)
  const [readingNotice, setReadingNotice] = useState<ReadingNotice | null>(null)
  const [hasListened, setHasListened] = useState(false)
  const playbackRef = useRef<Playback | null>(null)

  const finishRecording = async (result: RecordingResult) => {
    if (result.blob === null || result.durationMs < MIN_RECORDING_MS) {
      setReadingNotice('too-short')
      return
    }
    setReadingNotice(null)
    setPhase('listening')
    try {
      onFinished(await analyzePassage(passage.id))
    } catch {
      setPhase('reading')
      setReadingNotice('analysis-failed')
    }
  }

  const microphone = useRecorder({ onStopped: finishRecording })
  const simulated = useSimulatedRecorder({ onStopped: finishRecording })
  const recorder = demoMode ? simulated : microphone

  useEffect(() => {
    saveLastReadPassageId(passage.id)
    markPassageOpened(passage.id)
  }, [passage.id])

  useEffect(() => () => playbackRef.current?.stop(), [])

  const stopKaraoke = () => {
    playbackRef.current?.stop()
    playbackRef.current = null
    setKaraoke('idle')
    setHighlightedIndex(null)
    setProgress(0)
  }

  const startKaraoke = () => {
    playbackRef.current?.stop()
    setSpeechNotice(null)
    setHasListened(true)
    setKaraoke('playing')
    setProgress(0)
    playbackRef.current = playPassage(passage.id, {
      onWordStart: setHighlightedIndex,
      onProgress: setProgress,
      onEnd: () => {
        playbackRef.current = null
        setKaraoke('idle')
        setHighlightedIndex(null)
        setProgress(0)
      },
      onUnavailable: (support) => {
        playbackRef.current = null
        setKaraoke('idle')
        setHighlightedIndex(null)
        if (support !== 'ready') setSpeechNotice(support)
      },
    })
  }

  const pauseKaraoke = () => {
    playbackRef.current?.pause()
    setKaraoke('paused')
  }

  const resumeKaraoke = () => {
    playbackRef.current?.resume()
    setKaraoke('playing')
  }

  const startRecording = async () => {
    stopKaraoke()
    setReadingNotice(null)
    await recorder.start()
  }

  const highlightedWord = highlightedIndex === null ? null : tokenize(passage.text)[highlightedIndex]?.word
  const isListening = phase === 'listening'
  const micUnavailable = !demoMode && (microphone.status === 'denied' || microphone.status === 'unsupported')

  return (
    <main className="min-h-dvh pb-72">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-5 pt-5 sm:px-8">
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke daftar bacaan"
            className="flex size-12 items-center justify-center rounded-full bg-card shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="size-6" />
          </button>
          <p className="flex items-center gap-2 text-lg font-semibold">
            Membaca
            {demoMode && (
              <span className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
                Mode demo
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Pengaturan tampilan"
            className="flex size-12 items-center justify-center rounded-full bg-card text-lg font-semibold shadow-sm transition hover:bg-secondary focus-visible:outline-offset-4"
          >
            Aa
          </button>
        </header>

        <SessionSteps current={hasListened || recorder.isRecording || isListening ? 'baca' : 'dengar'} />

        {isListening ? (
          <ListeningCard />
        ) : (
          <article className="flex flex-col gap-5 rounded-3xl bg-card p-6 shadow-sm sm:p-8">
            <motion.img
              layoutId={`passage-art-${passage.id}`}
              src={passage.illustration}
              alt=""
              className="mx-auto h-40 w-auto max-w-full object-contain sm:h-48"
            />
            <h1 className="text-2xl font-semibold leading-snug sm:text-3xl">{passage.title}</h1>
            <PassageText
              text={passage.text}
              style={readingTextStyle(preferences)}
              highlightedIndex={highlightedIndex}
            />
          </article>
        )}

        <p aria-live="polite" className="sr-only">
          {highlightedWord ? `Sedang dibaca: ${highlightedWord}` : ''}
        </p>

        {!isListening && (
          <div className="flex flex-col gap-3">
            {micUnavailable && (
              <MicrophoneNotice
                status={microphone.status === 'denied' ? 'denied' : 'unsupported'}
                onEnableDemo={onEnableDemo}
              />
            )}
            {speechNotice && (
              <p role="status" className="rounded-2xl bg-card p-4 text-base leading-relaxed shadow-sm">
                {SPEECH_NOTICES[speechNotice]}
              </p>
            )}
            {readingNotice && (
              <p role="alert" className="rounded-2xl bg-card p-4 text-base leading-relaxed shadow-sm">
                {READING_NOTICES[readingNotice]}
              </p>
            )}
          </div>
        )}
      </div>

      {!isListening && (
        <ReadingDock
          isRecording={recorder.isRecording}
          elapsedMs={recorder.elapsedMs}
          maxDurationMs={recorder.maxDurationMs}
          level={recorder.level}
          karaoke={karaoke}
          progress={progress}
          onPlay={startKaraoke}
          onPause={pauseKaraoke}
          onResume={resumeKaraoke}
          onReplay={startKaraoke}
          onStartRecording={startRecording}
          onStopRecording={recorder.stop}
        />
      )}
    </main>
  )
}
