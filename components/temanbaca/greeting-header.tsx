export function GreetingHeader() {
  return (
    <header className="relative overflow-hidden rounded-3xl bg-card px-6 pb-8 pt-10 shadow-sm sm:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 size-40 rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-primary/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -left-8 size-32 rounded-[58%_42%_55%_45%/44%_56%_44%_56%] bg-leaf/50"
      />
      <div className="relative flex flex-col gap-3">
        <h1 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">
          Halo! Mau baca apa hari ini?
        </h1>
        <p className="max-w-[38ch] text-lg leading-relaxed text-muted-foreground">
          Pilih satu bacaan. Tekan Dengar contoh untuk mendengarkannya dulu.
        </p>
      </div>
    </header>
  )
}
