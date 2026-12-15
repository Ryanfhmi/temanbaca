'use client'

import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { animate as animateValue, motion, stagger, type PanInfo } from 'motion/react'
import { useCalmMotion } from '@/hooks/use-calm-motion'
import { ChevronLeft, ChevronRight, LoaderCircle, Mic, Square, Star } from 'lucide-react'
import { practiceWord, type AnalyzedWord } from '@/lib/api'
import { playSyllable, playWordSlowly, type Playback } from '@/lib/audio'
import { DURATION, EASE_OUT } from '@/lib/motion-tokens'
import { withSyllableBreaks } from '@/lib/syllable-breaks'
import { useRecorder, type RecordingResult } from '@/hooks/use-recorder'
import { useSimulatedRecorder } from '@/hooks/use-simulated-recorder'
import { buttonClass } from '@/components/ui/button'
import { BottomSheet } from './bottom-sheet'
import { KataHidup } from './kata-hidup'
import { Cil, type CilState } from './cil'
import { DemoNote } from './demo-note'
import { MicrophoneNotice } from './microphone-notice'
import { SessionSteps } from './session-steps'
import { SpeakerWaves } from './speaker-waves'

const MIN_RECORDING_MS = 800
const PRACTICE_DEMO_MS = 3000
const SWIPE_DISTANCE_PX = 60
const SWIPE_VELOCITY = 500
const POP_SPRING = { type: 'spring', stiffness: 420, damping: 22 } as const
const STAR_OFFSETS = [
  { x: -40, y: -26 },
  { x: -14, y: -48 },
  { x: 14, y: -46 },
  { x: 40, y: -24 },
]

type PracticeSheetProps = {
  passageId: string
  words: AnalyzedWord[]
  order: number
  practicedIndexes: ReadonlySet<number>
  demoMode: boolean
  onEnableDemo: () => void
  onOrderChange: (order: number) => void
  onPracticed: (wordIndex: number) => void
  onClose: () => void
}

type PracticeFeedback = 'idle' | 'recording' | 'checking' | 'retry' | 'success' | 'short'
type Burst = { wordIndex: number; id: number }

const FEEDBACK_TEXT: Record<Exclude<PracticeFeedback, 'idle'>, string> = {
  recording: 'Sedang mendengarkanmu. Tekan Selesai bicara kalau sudah.',
  checking: 'Sebentar, kami cek dulu',
  retry: 'Hampir! Dengar sekali lagi',
  success: 'Sudah pas!',
  short: 'Coba ucapkan lebih lama, ya.',
}

/** Small stars float up once and fade out (under 1.2s). */
function StarBurst() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {STAR_OFFSETS.map((offset, index) => (
        <motion.span
          key={index}
          className="absolute"
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
          animate={{ x: offset.x, y: offset.y, opacity: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: index * 0.03 }}
        >
          <Star className="size-5 fill-primary stroke-foreground" />
        </motion.span>
      ))}
    </span>
  )
}

export function PracticeSheet({
  passageId,
  words,
  order,
  practicedIndexes,
  demoMode,
  onEnableDemo,
  onOrderChange,
  onPracticed,
  onClose,
}: PracticeSheetProps) {
  const titleId = useId()
  const calm = useCalmMotion()
  const word = words[order]
  const total = words.length
  const isPracticed = practicedIndexes.has(word.i)
  const slowPlaybackRef = useRef<Playback | null>(null)
  const wordRef = useRef<HTMLHeadingElement>(null)
  const [slowSyllable, setSlowSyllable] = useState<number | null>(null)
  const [tappedSyllable, setTappedSyllable] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<PracticeFeedback>('idle')
  const [attempts, setAttempts] = useState(0)
  const [burst, setBurst] = useState<Burst | null>(null)
  const syllableListRef = useRef<HTMLUListElement>(null)
  const wasSlowPlayingRef = useRef(false)

  const celebrate = () => {
    setBurst({ wordIndex: word.i, id: Date.now() })
    if (wordRef.current && !calm) {
      void animateValue(wordRef.current, { scale: [1, 1.08, 1] }, { duration: 0.5, ease: EASE_OUT })
    }
  }

  const handleRecordingStopped = async (result: RecordingResult) => {
    if (result.blob === null || result.durationMs < MIN_RECORDING_MS) {
      setFeedback('short')
      return
    }
    if (isPracticed) {
      setFeedback('success')
      celebrate()
      return
    }
    setFeedback('checking')
    const nextAttempt = attempts + 1
    setAttempts(nextAttempt)
    const response = await practiceWord({ passage_id: passageId, word_index: word.i, attempt: nextAttempt })
    if (response.ok) {
      setFeedback('success')
      celebrate()
      onPracticed(word.i)
      return
    }
    setFeedback('retry')
    slowPlaybackRef.current = playWordSlowly(word.text, word.syllables.length, setSlowSyllable)
  }

  const microphone = useRecorder({ onStopped: handleRecordingStopped })
  const simulated = useSimulatedRecorder({ durationMs: PRACTICE_DEMO_MS, onStopped: handleRecordingStopped })
  const recorder = demoMode ? simulated : microphone

  useEffect(() => () => slowPlaybackRef.current?.stop(), [])

  /* When "Dengar pelan" finishes, the syllable pieces click back together. */
  useEffect(() => {
    if (slowSyllable !== null) {
      wasSlowPlayingRef.current = true
      return
    }
    if (!wasSlowPlayingRef.current) return
    wasSlowPlayingRef.current = false
    const pieces = syllableListRef.current?.querySelectorAll('li')
    if (!pieces || calm) return
    void animateValue(
      Array.from(pieces),
      { x: [-10, 0], scale: [0.92, 1] },
      { duration: 0.4, ease: EASE_OUT, delay: stagger(0.06) },
    )
  }, [slowSyllable, calm])

  const stopSlowPlayback = () => {
    slowPlaybackRef.current?.stop()
    slowPlaybackRef.current = null
    setSlowSyllable(null)
  }

  const goTo = (nextOrder: number) => {
    const clamped = Math.min(Math.max(nextOrder, 0), total - 1)
    if (clamped === order || recorder.isRecording) return
    stopSlowPlayback()
    setTappedSyllable(null)
    setFeedback('idle')
    setAttempts(0)
    setBurst(null)
    onOrderChange(clamped)
  }

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE_PX || info.velocity.x < -SWIPE_VELOCITY) goTo(order + 1)
    else if (info.offset.x > SWIPE_DISTANCE_PX || info.velocity.x > SWIPE_VELOCITY) goTo(order - 1)
  }

  const speakSyllable = (event: MouseEvent<HTMLButtonElement>, syllable: string, index: number) => {
    setTappedSyllable(index)
    void playSyllable(syllable).finally(() => setTappedSyllable((current) => (current === index ? null : current)))
    if (!calm)
      void animateValue(event.currentTarget, { scale: [1, 1.12, 1] }, { duration: 0.35, ease: EASE_OUT })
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
  const cilState: CilState = recorder.isRecording
    ? 'listening'
    : isChecking
      ? 'thinking'
      : feedback === 'success'
        ? 'cheer'
        : feedback === 'retry'
          ? 'encourage'
          : 'idle'
  const micUnavailable = !demoMode && (microphone.status === 'denied' || microphone.status === 'unsupported')
  const feedbackText = recorder.isRecording
    ? FEEDBACK_TEXT.recording
    : feedback === 'idle'
      ? isPracticed
        ? 'Sudah pas!'
        : 'Tekan Ucapkan katanya, lalu ucapkan kata itu.'
      : FEEDBACK_TEXT[feedback]
  const showStar = !recorder.isRecording && (feedback === 'success' || (feedback === 'idle' && isPracticed))

  return (
    <BottomSheet labelledBy={titleId} onClose={onClose}>
      <SessionSteps current="latih" />
      <div className="flex items-center justify-between gap-4">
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
          {/* `once`: the sound waves and the checking spinner are the only things that may loop here. */}
          <Cil once state={cilState} size="md" className="mx-auto" />
          <div className="relative flex justify-center">
            <div className="relative">
              <h2
                id={titleId}
                ref={wordRef}
                tabIndex={-1}
                className="text-balance text-center text-display font-semibold tracking-[0.12em] focus:outline-none"
              >
                {withSyllableBreaks(word.text, word.syllables)}
              </h2>
              {burst && burst.wordIndex === word.i && (
                <KataHidup key={burst.id} word={word.text} className="absolute -right-4 -top-10" />
              )}
            </div>
            {burst && burst.wordIndex === word.i && !calm && <StarBurst key={burst.id} />}
          </div>

          <ul ref={syllableListRef} aria-label="Suku kata" className="flex flex-wrap items-center justify-center gap-2">
            {word.syllables.map((syllable, index) => (
              <motion.li
                key={`${syllable}-${index}`}
                initial={calm ? false : { scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ ...POP_SPRING, delay: index * 0.06 }}
              >
                <button
                  type="button"
                  onClick={(event) => speakSyllable(event, syllable, index)}
                  aria-label={`Dengar suku kata ${syllable}`}
                  className={`flex min-h-12 min-w-14 items-center justify-center gap-2 rounded-2xl px-4 text-2xl font-semibold transition focus-visible:outline-offset-4 ${
                    slowSyllable === index ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-muted'
                  }`}
                >
                  {syllable}
                  <SpeakerWaves
                    playing={!isSlowPlaying && tappedSyllable === index}
                    className="size-4 opacity-60"
                  />
                </button>
              </motion.li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleSlowPlayback}
            aria-pressed={isSlowPlaying}
            className={buttonClass('secondary', 'pill', 'mx-auto focus-visible:outline-offset-4')}
          >
            <SpeakerWaves playing={isSlowPlaying} />
            {isSlowPlaying ? 'Berhenti' : 'Dengar pelan'}
          </button>
        </motion.div>
      </motion.div>

      <section
        aria-labelledby={`${titleId}-giliran`}
        className="flex flex-col items-center gap-4 border-t border-border pt-6"
      >
        <h3 id={`${titleId}-giliran`} className="text-lg font-semibold">
          Giliranmu
        </h3>
        <DemoNote className="justify-center text-center">Suaramu belum diperiksa.</DemoNote>
        {micUnavailable ? (
          <MicrophoneNotice
            status={microphone.status === 'denied' ? 'denied' : 'unsupported'}
            onEnableDemo={onEnableDemo}
          />
        ) : (
          <button
            type="button"
            onClick={toggleRecording}
            disabled={isChecking}
            className={buttonClass('default', 'pill-lg', 'focus-visible:outline-offset-4 disabled:opacity-70')}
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
        <p
          role="status"
          aria-live="polite"
          className="flex items-center justify-center gap-2 text-center text-lg leading-relaxed"
        >
          {feedbackText}
          {showStar && <Star aria-hidden="true" className="size-5 shrink-0 fill-primary" />}
        </p>
      </section>

      <nav aria-label="Pindah kata latihan" className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => goTo(order - 1)}
          disabled={order === 0 || recorder.isRecording}
          aria-label="Kata sebelumnya"
          className={buttonClass('secondary', 'icon-lg', 'focus-visible:outline-offset-4 disabled:opacity-40')}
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
          className={buttonClass('secondary', 'icon-lg', 'focus-visible:outline-offset-4 disabled:opacity-40')}
        >
          <ChevronRight aria-hidden="true" className="size-6" />
        </button>
      </nav>

      <button
        type="button"
        onClick={onClose}
        className={buttonClass('secondary', 'pill', 'focus-visible:outline-offset-4')}
      >
        Tutup
      </button>
    </BottomSheet>
  )
}
