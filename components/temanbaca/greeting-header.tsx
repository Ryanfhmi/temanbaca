import { Cil } from './cil'

type GreetingHeaderProps = {
  onOpenSettings: () => void
}

export function GreetingHeader({ onOpenSettings }: GreetingHeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-3xl border border-warm-border bg-card px-6 pb-8 pt-5 shadow-sm sm:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 size-40 rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-primary/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -left-8 size-32 rounded-[58%_42%_55%_45%/44%_56%_44%_56%] bg-leaf/50"
      />
      <div className="relative flex flex-col gap-3">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Pengaturan tampilan"
            className="flex size-12 items-center justify-center rounded-full bg-card text-lg font-semibold shadow-sm ring-1 ring-border transition hover:bg-secondary focus-visible:outline-offset-4"
          >
            Aa
          </button>
        </div>
        <h1 className="max-w-[22ch] text-balance text-3xl font-semibold leading-tight sm:text-4xl">
          Halo! Mau baca apa hari ini?
        </h1>
        <p className="max-w-[30ch] pr-20 text-lg leading-relaxed text-muted-foreground sm:pr-0">
          Pilih satu bacaan. Tekan Dengar contoh untuk mendengarkannya dulu.
        </p>
      </div>
      <Cil state="wave" facing="left" size={104} className="absolute -bottom-1 right-4 sm:right-10" />
    </header>
  )
}
