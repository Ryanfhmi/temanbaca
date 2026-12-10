import { LoaderCircle, Mic, Square, Volume2 } from 'lucide-react'

type ReadingDockProps = {
  isListening: boolean
  progress: number
  onToggleListening: () => void
  isRecording: boolean
  isRecordingUnavailable: boolean
  elapsedMs: number
  maxDurationMs: number
  onToggleRecording: () => void
  isFinishing: boolean
  onFinish: () => void
}

function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`
}

export function ReadingDock({
  isListening,
  progress,
  onToggleListening,
  isRecording,
  isRecordingUnavailable,
  elapsedMs,
  maxDurationMs,
  onToggleRecording,
  isFinishing,
  onFinish,
}: ReadingDockProps) {
  const percent = Math.round(progress * 100)

  const statusText = isRecordingUnavailable
    ? 'Mikrofon belum aktif. Izinkan mikrofon di browser, lalu coba lagi.'
    : isRecording
      ? `Sedang merekam ${formatTime(elapsedMs)} dari ${formatTime(maxDurationMs)}`
      : 'Tekan tombol kuning untuk merekam suaramu.'

  return (
    <section
      aria-label="Dengar contoh dan rekam suara"
      className="fixed inset-x-0 bottom-0 z-10 rounded-t-3xl bg-card px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_-8px_24px_rgba(31,41,51,0.08)]"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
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

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <button
            type="button"
            onClick={onToggleListening}
            aria-pressed={isListening}
            aria-label={isListening ? 'Berhenti mendengarkan contoh' : 'Dengar contoh bacaan'}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-secondary px-3 py-2 text-center text-base font-semibold leading-tight transition hover:bg-muted focus-visible:outline-offset-4"
          >
            {isListening ? (
              <Square aria-hidden="true" className="size-5 shrink-0 fill-current" />
            ) : (
              <Volume2 aria-hidden="true" className="size-5 shrink-0" />
            )}
            <span>{isListening ? 'Berhenti' : 'Dengar contoh'}</span>
          </button>

          <div className="relative flex size-20 items-center justify-center">
            {isRecording && (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-primary motion-safe:animate-pulse-ring"
              />
            )}
            <button
              type="button"
              onClick={onToggleRecording}
              aria-label={isRecording ? 'Berhenti merekam' : 'Mulai merekam'}
              aria-pressed={isRecording}
              className="relative flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition hover:brightness-95 focus-visible:outline-offset-4"
            >
              {isRecording ? (
                <Square aria-hidden="true" className="size-7 fill-current" />
              ) : (
                <Mic aria-hidden="true" className="size-9" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onFinish}
            disabled={isFinishing}
            aria-busy={isFinishing}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-3 py-2 text-center text-base font-semibold leading-tight text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-offset-4 disabled:opacity-80"
          >
            {isFinishing && <LoaderCircle aria-hidden="true" className="size-5 shrink-0 motion-safe:animate-spin" />}
            <span>{isFinishing ? 'Menyiapkan' : 'Selesai'}</span>
          </button>
        </div>

        <p role="status" aria-live="polite" className="text-center text-base text-muted-foreground">
          {statusText}
        </p>
      </div>
    </section>
  )
}
