'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { analyzePassage, type AnalyzeResponse } from '@/lib/api'
import { playPassage, type Playback } from '@/lib/audio'
import type { Passage } from '@/lib/mock-data'
import { tokenize } from '@/lib/passage-tokens'
import { readingTextStyle, type ReadingPreferences } from '@/lib/reading-preferences'
import { useRecorder } from '@/hooks/use-recorder'
import { PassageText } from './passage-text'
import { ReadingDock } from './reading-dock'
import { ReadingSettingsMenu } from './reading-settings-menu'

type ReadingScreenProps = {
  passage: Passage
  preferences: ReadingPreferences
  onPreferencesChange: (next: ReadingPreferences) => void
  onBack: () => void
  onFinished: (analysis: AnalyzeResponse) => void
}

export function ReadingScreen({
  passage,
  preferences,
  onPreferencesChange,
  onBack,
  onFinished,
}: ReadingScreenProps) {
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null)
  const [progress, setProgress] = useState(0)
  const [isListening, setIsListening] = useState(false)
  const [isFinishing, setIsFinishing] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const playbackRef = useRef<Playback | null>(null)
  const recorder = useRecorder()

  const tokens = useMemo(() => tokenize(passage.text), [passage.text])
  const highlightedWord = highlightedIndex === null ? null : tokens[highlightedIndex]?.word

  useEffect(() => () => playbackRef.current?.stop(), [])

  const stopListening = () => {
    playbackRef.current?.stop()
    playbackRef.current = null
    setIsListening(false)
    setHighlightedIndex(null)
    setProgress(0)
  }

  const toggleListening = () => {
    if (isListening) {
      stopListening()
      return
    }
    if (recorder.isRecording) void recorder.stop()
    setIsListening(true)
    playbackRef.current = playPassage(passage.id, {
      onWordStart: setHighlightedIndex,
      onProgress: setProgress,
      onEnd: stopListening,
    })
  }

  const toggleRecording = async () => {
    if (recorder.isRecording) {
      await recorder.stop()
      return
    }
    stopListening()
    await recorder.start()
  }

  const finishReading = async () => {
    stopListening()
    if (recorder.isRecording) await recorder.stop()
    setIsFinishing(true)
    setErrorMessage(null)
    try {
      onFinished(await analyzePassage(passage.id))
    } catch {
      setIsFinishing(false)
      setErrorMessage('Hasil belum bisa disiapkan. Tekan Selesai sekali lagi.')
    }
  }

  return (
    <main
      className="min-h-dvh pb-64 transition-colors duration-300 motion-reduce:transition-none"
      style={{ backgroundColor: preferences.background }}
    >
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
          <ReadingSettingsMenu preferences={preferences} onChange={onPreferencesChange} />
        </header>

        <article className="flex flex-col gap-5 rounded-3xl bg-card p-6 shadow-sm sm:p-8">
          <img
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

        <p aria-live="polite" className="sr-only">
          {highlightedWord ? `Sedang dibaca: ${highlightedWord}` : ''}
        </p>
        {errorMessage && (
          <p role="alert" className="rounded-2xl bg-card p-4 text-base shadow-sm">
            {errorMessage}
          </p>
        )}
      </div>

      <ReadingDock
        isListening={isListening}
        progress={progress}
        onToggleListening={toggleListening}
        isRecording={recorder.isRecording}
        isRecordingUnavailable={recorder.status === 'unavailable'}
        elapsedMs={recorder.elapsedMs}
        maxDurationMs={recorder.maxDurationMs}
        onToggleRecording={toggleRecording}
        isFinishing={isFinishing}
        onFinish={finishReading}
      />
    </main>
  )
}
