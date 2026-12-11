import type { Passage } from '@/lib/mock-data'

type LastReadCardProps = {
  passage: Passage
  onResume: (passage: Passage) => void
}

export function LastReadCard({ passage, onResume }: LastReadCardProps) {
  return (
    <section aria-labelledby="last-read-heading" className="flex items-center gap-4 rounded-3xl bg-card p-4 shadow-sm">
      <img src={passage.illustration} alt="" className="size-20 shrink-0 rounded-2xl object-cover" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 id="last-read-heading" className="text-base font-semibold text-muted-foreground">
          Terakhir dibaca
        </h2>
        <p className="truncate text-lg font-semibold">{passage.title}</p>
      </div>
      <button
        type="button"
        onClick={() => onResume(passage)}
        className="min-h-12 shrink-0 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-offset-4"
      >
        Lanjut baca
      </button>
    </section>
  )
}
