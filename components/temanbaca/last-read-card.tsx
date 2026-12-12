import type { Passage } from '@/lib/mock-data'
import { buttonClass } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

type LastReadCardProps = {
  passage: Passage
  onResume: (passage: Passage) => void
}

export function LastReadCard({ passage, onResume }: LastReadCardProps) {
  return (
    <Card as="section" size="sm" aria-labelledby="last-read-heading">
      <CardContent className="flex items-center gap-4">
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
          className={buttonClass('default', 'pill', 'px-5 text-base focus-visible:outline-offset-4')}
        >
          Lanjut baca
        </button>
      </CardContent>
    </Card>
  )
}
