'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Mic, Play, RotateCcw, Square } from 'lucide-react'
import { Cil } from './cil'
import { buttonClass } from '@/components/ui/button'
import { SpeakerWaves } from './speaker-waves'

export type KaraokeState = 'idle' | 'playing' | 'paused'

type ReadingDockProps = {
  isRecording: boolean
  elapsedMs: number
  maxDurationMs: number
  level: number
  karaoke: KaraokeState
  progress: number
  onPlay: () => void
  onPause: () => void
  onResume: () => void
  onReplay: () => void
  onStartRecording: () => void
  onStopRecording: () => void
}

const LEVEL_FACTORS = [0.5, 0.9, 0.7, 1, 0.6]
const BAR_MAX_PX = 24
const RIPPLE_DELAYS = [0, 0.8]

function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`
}

function MicLevelBars({ level }: { level: number }) {
  return (
    <div aria-hidden="true" className="flex h-6 items-end gap-1">
      {LEVEL_FACTORS.map((factor, index) => (
        <span
          key={index}
          className="w-1.5 rounded-full bg-foreground transition-[height] duration-100 motion-reduce:transition-none"
          style={{ height: `${Math.max(6, Math.round(level * factor * BAR_MAX_PX))}px` }}
        />
      ))}
    </div>
  )
}

/** Floating bar at the bottom: Cil on the left, listen controls, then the big record button. */
export function ReadingDock({
  isRecording,
  elapsedMs,
  maxDurationMs,
  level,
  karaoke,
  progress,
  onPlay,
  onPause,
  onResume,
  onReplay,
  onStartRecording,
  onStopRecording,
}: ReadingDockProps) {
  const [isHelpOpen, setHelpOpen] = useState(false)
  const percent = Math.round(progress * 100)
  const hint = isRecording ? 'Baca pelan-pelan saja.' : 'Tekan Mulai baca, lalu bacakan bacaan dengan suaramu.'

  const askCilForHelp = () => {
    setHelpOpen(false)
    onPlay()
  }

  return (
    <section
      aria-label="Dengar dan rekam"
      className="fixed inset-x-4 bottom-4 z-10 mx-auto flex max-w-2xl flex-col gap-2 rounded-3xl border border-warm-border bg-card px-4 pb-4 pt-4 shadow-soft sm:inset-x-6 sm:bottom-6 sm:px-6"
    >
      <div
        role="progressbar"
        aria-label="Kemajuan dengar contoh"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-foreground transition-[width] duration-200 motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
        <div className="relative">
          {isHelpOpen && (
            <div className="absolute bottom-full left-0 mb-4">
              <button
                type="button"
                onClick={askCilForHelp}
                className={buttonClass('secondary', 'pill', 'shadow-soft focus-visible:outline-offset-4')}
              >
                Bantu aku
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => setHelpOpen((open) => !open)}
            aria-expanded={isHelpOpen}
            aria-label="Cil, teman latihanmu. Tekan untuk minta bantuan"
            className={buttonClass('secondary', 'icon-lg', 'items-end overflow-hidden focus-visible:outline-offset-4')}
          >
            <Cil state={isRecording ? 'listening' : 'idle'} size="sm" className="size-10" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {karaoke === 'idle' ? (
            <button
              type="button"
              onClick={onPlay}
              disabled={isRecording}
              className={buttonClass(
                'secondary',
                'pill',
                'max-w-full px-4 text-base leading-tight whitespace-normal focus-visible:outline-offset-4',
              )}
            >
              <SpeakerWaves playing={false} />
              Dengar contoh
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={karaoke === 'playing' ? onPause : onResume}
                className={buttonClass('secondary', 'pill', 'text-base focus-visible:outline-offset-4')}
              >
                {karaoke === 'playing' ? (
                  <SpeakerWaves playing />
                ) : (
                  <Play aria-hidden="true" className="size-5 shrink-0 fill-current" />
                )}
                {karaoke === 'playing' ? 'Jeda' : 'Lanjut'}
              </button>
              <button
                type="button"
                onClick={onReplay}
                aria-label="Ulang dari awal"
                className={buttonClass('secondary', 'pill', 'w-12 px-0 focus-visible:outline-offset-4')}
              >
                <RotateCcw aria-hidden="true" className="size-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex w-16 flex-col items-center gap-1 sm:w-20">
          <motion.button
            type="button"
            onClick={isRecording ? onStopRecording : onStartRecording}
            aria-label={isRecording ? 'Selesai baca' : 'Mulai baca'}
            animate={isRecording ? { scale: 1 } : { scale: [1, 1.04, 1] }}
            transition={isRecording ? { duration: 0.2 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft transition-[filter] hover:brightness-95 focus-visible:outline-offset-4 sm:size-20"
          >
            {isRecording &&
              RIPPLE_DELAYS.map((delay) => (
                <motion.span
                  key={delay}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-primary"
                  initial={{ scale: 1, opacity: 0.7 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut', delay }}
                />
              ))}
            <span className="relative flex items-center justify-center">
              {isRecording ? (
                <Square aria-hidden="true" className="size-7 fill-current" />
              ) : (
                <Mic aria-hidden="true" className="size-9" />
              )}
            </span>
          </motion.button>
          <span className="whitespace-nowrap text-base font-semibold">{isRecording ? 'Berhenti' : 'Mulai baca'}</span>
        </div>
      </div>

      <div className="flex min-h-6 items-center justify-center gap-2">
        {isRecording && (
          <>
            <MicLevelBars level={level} />
            <span className="text-base font-semibold tabular-nums">
              {formatTime(elapsedMs)} / {formatTime(maxDurationMs)}
            </span>
          </>
        )}
      </div>

      <p role="status" aria-live="polite" className="text-center text-base leading-relaxed text-muted-foreground">
        {hint}
      </p>
    </section>
  )
}
