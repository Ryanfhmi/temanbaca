'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { motion, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight, LoaderCircle, Mic, Square } from 'lucide-react'
import { practiceWord, type AnalyzedWord } from '@/lib/api'
import { playSyllable, playWordSlowly, type Playback } from '@/lib/audio'
import { DURATION, EASE_OUT } from '@/lib/motion-tokens'
import { useRecorder, type RecordingResult } from '@/hooks/use-recorder'
import { BottomSheet } from './bottom-sheet'
import { MicrophoneNotice } from './microphone-notice'

const MIN_RECORDING_MS = 800
const SWIPE_DISTANCE_PX = 60
const SWIPE_VELOCITY = 500

type PracticeSheetProps = {
  passageId: string
  words: AnalyzedWord[]
  order: number
  practicedIndexes: ReadonlySet<number>
  onOrderChange: (order: number) => void
  onPracticed: (wordIndex: number) => void
  onClose: () => void
}

type PracticeFeedback = 'idle' | 'recording' | 'checking' | 'retry' | 'success' | 'short'

const FEEDBACK_TEXT: Record<Exclude<PracticeFeedback, 'idle'>, string> = {
  recording: 'Sedang mendengarkanmu. Tekan Selesai bicara kalau sudah.',
  checking: 'Sebentar, kami cek dulu',
  retry: 'Hampir! Dengar sekali lagi',
  success: 'Sudah pas! ⭐',
  short: 'Coba ucapkan lebih lama, ya.',
}

export function PracticeSheet({
  passageId,
  words,
  order,
  practicedIndexes,
  onOrderChange,
  onPracticed,
  onClose,
}: PracticeSheetProps) {
  const titleId = useId()
  const word = words[order]
  const total = words.length
  const isPracticed = practicedIndexes.has(word.i)
  const slowPlaybackRef = useRef<Playback | null>(null)
  const [slowSyllable, setSlowSyllable] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<PracticeFeedback>('idle')
  const [attempts, setAttempts] = useState(0)

  const handleRecordingStopped = async (result: RecordingResult) => {
    if (result.blob === null || result.durationMs < MIN_RECORDING_MS) {
      setFeedback('short')
      return
    }
    if (isPracticed) {
      setFeedback('success')
      return
    }
    setFeedback('checking')
    const nextAttempt = attempts + 1
    setAttempts(nextAttempt)
    const response = await practiceWord({ passage_id: passageId, word_index: word.i, attempt: nextAttempt })
    if (response.ok) {
      setFeedback('success')
      onPracticed(word.i)
      return
    }
    setFeedback('retry')
    slowPlaybackRef.current = playWordSlowly(word.text, word.syllables.length, setSlowSyllable)
  }

  const recorder = useRecorder({ onStopped: handleRecordingStopped })

  useEffect(() => () => slowPlaybackRef.current?.stop(), [])

  const stopSlowPlayback = () => {
    slowPlaybackRef.current?.stop()
    slowPlaybackRef.current = null
    setSlowSyllable(null)
  }

  const goTo = (nextOrder: number) => {
    const clamped = Math.min(Math.max(nextOrder, 0), total - 1)
    if (clamped === order || recorder.isRecording) return
    stopSlowPlayback()
    setFeedback('idle')
    setAttempts(0)
    onOrderChange(clamped)
  }

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE_PX || info.velocity.x < -SWIPE_VELOCITY) goTo(order + 1)
    else if (info.offset.x > SWIPE_DISTANCE_PX || info.velocity.x > SWIPE_VELOCITY) goTo(order - 1)
  }

  const toggleSlowPlayback = () => {
    if (slowSyllable !== null) {
      stopSlowPlayback()
      return
    }
    slowPlaybackRef.current = playWordSlowly(word.text, word.syllables.length, setSlowSyllable)
  }

  const toggleRecording = async () => {
    if (recorder.isRecording) {
      recorder.stop()
      return
    }
    stopSlowPlayback()
    setFeedback('idle')
    await recorder.start()
  }

  const isSlowPlaying = slowSyllable !== null
  const isChecking = feedback === 'checking'
  const micUnavailable = recorder.status === 'denied' || recorder.status === 'unsupported'
  const feedbackText = recorder.isRecording
    ? FEEDBACK_TEXT.recording
    : feedback === 'idle'
      ? isPracticed
        ? 'Sudah pas! ⭐'
        : 'Tekan Ucapkan katanya, lalu ucapkan kata itu.'
      : FEEDBACK_TEXT[feedback]

  return (
    <BottomSheet labelledBy={titleId} onClose={onClose}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-base font-medium text-muted-foreground">Kartu latihan</p>
        <p className="text-base font-medium text-muted-foreground">
          Kata {order + 1} dari {total}
        </p>
      </div>

      <motion.div
        drag={recorder.isRecording ? false : 'x'}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        className="flex touch-pan-y flex-col gap-6"
      >
        <motion.div
          key={word.i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: DURATION.base, ease: EASE_OUT }}
          className="flex flex-col gap-6"
        >
          <h2 id={titleId} className="text-center text-5xl font-semibold leading-tight tracking-[0.12em]">
            {word.text}
          </h2>

          <ul aria-label="Suku kata" className="flex flex-wrap items-center justify-center gap-2">
            {word.syllables.map((syllable, index) => (
              <li key={`${syllable}-${index}`}>
                <button
                  type="button"
                  onClick={() => void playSyllable(syllable)}
                  aria-label={`Dengar suku kata ${syllable}`}
                  className={`min-h-12 min-w-14 rounded-2xl px-4 text-2xl font-semibold transition focus-visible:outline-offset-4 ${
                    slowSyllable === index ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-muted'
                  }`}
                >
                  {syllable}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleSlowPlayback}
            aria-pressed={isSlowPlaying}
            className="mx-auto flex min-h-12 items-center justify-center gap-2 rounded-full bg-secondary px-6 text-lg font-semibold transition hover:bg-muted focus-visible:outline-offset-4"
          >
            {isSlowPlaying ? <Square aria-hidden="true" className="size-5 fill-current" /> : null}
            {isSlowPlaying ? 'Berhenti' : 'Dengar pelan'}
          </button>
        </motion.div>
      </motion.div>

      <section
        aria-labelledby={`${titleId}-giliran`}
        className="flex flex-col items-center gap-3 border-t border-border pt-6"
      >
        <h3 id={`${titleId}-giliran`} className="text-xl font-semibold">
          Giliranmu
        </h3>
        {micUnavailable ? (
          <MicrophoneNotice status={recorder.status === 'denied' ? 'denied' : 'unsupported'} />
        ) : (
          <button
            type="button"
            onClick={toggleRecording}
            disabled={isChecking}
            className="flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-md transition hover:brightness-95 focus-visible:outline-offset-4 disabled:opacity-70"
          >
            {isChecking ? (
              <LoaderCircle aria-hidden="true" className="size-6 motion-safe:animate-spin" />
            ) : recorder.isRecording ? (
              <Square aria-hidden="true" className="size-5 fill-current" />
            ) : (
              <Mic aria-hidden="true" className="size-6" />
            )}
            {recorder.isRecording ? 'Selesai bicara' : 'Ucapkan katanya'}
          </button>
        )}
        <p role="status" aria-live="polite" className="text-center text-lg leading-relaxed">
          {feedbackText}
        </p>
      </section>

      <nav aria-label="Pindah kata latihan" className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => goTo(order - 1)}
          disabled={order === 0 || recorder.isRecording}
          aria-label="Kata sebelumnya"
          className="flex size-12 items-center justify-center rounded-full bg-secondary transition hover:bg-muted focus-visible:outline-offset-4 disabled:opacity-40"
        >
          <ChevronLeft aria-hidden="true" className="size-6" />
        </button>
        <ol className="flex items-center justify-center gap-1">
          {words.map((item, index) => (
            <li key={item.i}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Kata ${index + 1} dari ${total}: ${item.text}`}
                aria-current={index === order ? 'step' : undefined}
                className="flex size-12 items-center justify-center focus-visible:outline-offset-4"
              >
                <span
                  aria-hidden="true"
                  className={`size-3 rounded-full ${index === order ? 'bg-foreground' : 'bg-muted'}`}
                />
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => goTo(order + 1)}
          disabled={order === total - 1 || recorder.isRecording}
          aria-label="Kata berikutnya"
          className="flex size-12 items-center justify-center rounded-full bg-secondary transition hover:bg-muted focus-visible:outline-offset-4 disabled:opacity-40"
        >
          <ChevronRight aria-hidden="true" className="size-6" />
        </button>
      </nav>

      <button
        type="button"
        onClick={onClose}
        className="min-h-12 rounded-full bg-card px-6 text-lg font-semibold shadow-sm ring-1 ring-border transition hover:bg-secondary focus-visible:outline-offset-4"
      >
        Tutup
      </button>
    </BottomSheet>
  )
}
