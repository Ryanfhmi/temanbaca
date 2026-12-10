'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { LoaderCircle, Mic, Square } from 'lucide-react'
import { practiceWord, type AnalyzedWord } from '@/lib/api'
import { playSyllable, playWordSlowly, type Playback } from '@/lib/audio'
import { useRecorder } from '@/hooks/use-recorder'

type PracticeSheetProps = {
  passageId: string
  word: AnalyzedWord
  isPracticed: boolean
  onPracticed: () => void
  onClose: () => void
}

type PracticeFeedback = 'idle' | 'checking' | 'retry' | 'success'

export function PracticeSheet({ passageId, word, isPracticed, onPracticed, onClose }: PracticeSheetProps) {
  const reduceMotion = useReducedMotion()
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const slowPlaybackRef = useRef<Playback | null>(null)
  const [slowSyllable, setSlowSyllable] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<PracticeFeedback>('idle')
  const [attempts, setAttempts] = useState(0)
  const recorder = useRecorder()
  const isSlowPlaying = slowSyllable !== null

  useEffect(() => {
    dialogRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  useEffect(() => () => slowPlaybackRef.current?.stop(), [])

  const stopSlowPlayback = () => {
    slowPlaybackRef.current?.stop()
    slowPlaybackRef.current = null
    setSlowSyllable(null)
  }

  const toggleSlowPlayback = () => {
    if (isSlowPlaying) {
      stopSlowPlayback()
      return
    }
    slowPlaybackRef.current = playWordSlowly(word.text, word.syllables.length, setSlowSyllable)
  }

  const toggleRecording = async () => {
    if (!recorder.isRecording) {
      stopSlowPlayback()
      setFeedback('idle')
      await recorder.start()
      return
    }

    setFeedback('checking')
    await recorder.stop()
    const nextAttempt = attempts + 1
    setAttempts(nextAttempt)
    const response = await practiceWord({ passage_id: passageId, word_index: word.i, attempt: nextAttempt })
    if (response.ok) {
      setFeedback('success')
      onPracticed()
    } else {
      setFeedback('retry')
    }
  }

  const feedbackText =
    recorder.status === 'unavailable'
      ? 'Mikrofon belum aktif. Izinkan mikrofon di browser, lalu coba lagi.'
      : feedback === 'success' || (feedback === 'idle' && isPracticed)
        ? 'Sudah pas! ⭐'
        : feedback === 'retry'
          ? 'Hampir! Dengar sekali lagi'
          : feedback === 'checking'
            ? 'Sebentar, kami cek dulu'
            : recorder.isRecording
              ? 'Sedang mendengarkanmu. Tekan Selesai bicara kalau sudah.'
              : 'Tekan Ucapkan katanya, lalu ucapkan kata itu.'

  const isChecking = feedback === 'checking'

  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-end justify-center"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-foreground/30" onClick={onClose} />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={reduceMotion ? false : { y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
        className="relative flex max-h-[90dvh] w-full max-w-xl flex-col gap-6 overflow-y-auto rounded-t-3xl bg-card px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 shadow-2xl focus:outline-none"
      >
        <p className="text-center text-base font-medium text-muted-foreground">Kartu latihan</p>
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
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-secondary px-6 text-lg font-semibold transition hover:bg-muted focus-visible:outline-offset-4"
        >
          {isSlowPlaying ? <Square aria-hidden="true" className="size-5 fill-current" /> : null}
          {isSlowPlaying ? 'Berhenti' : 'Dengar pelan'}
        </button>

        <section aria-labelledby={`${titleId}-giliran`} className="flex flex-col items-center gap-3 border-t border-border pt-6">
          <h3 id={`${titleId}-giliran`} className="text-xl font-semibold">
            Giliranmu
          </h3>
          <button
            type="button"
            onClick={toggleRecording}
            disabled={isChecking}
            aria-pressed={recorder.isRecording}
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
          <p role="status" aria-live="polite" className="text-center text-lg leading-relaxed">
            {feedbackText}
          </p>
        </section>

        <button
          type="button"
          onClick={onClose}
          className="min-h-12 rounded-full bg-card px-6 text-lg font-semibold shadow-sm ring-1 ring-border transition hover:bg-secondary focus-visible:outline-offset-4"
        >
          Tutup
        </button>
      </motion.div>
    </motion.div>
  )
}
