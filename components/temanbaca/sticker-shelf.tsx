'use client'

import { useEffect, useState } from 'react'
import { STICKERS_ENABLED } from '@/lib/feature-flags'
import { loadUnlockedStickers } from '@/lib/stickers'
import { Sticker, stickerFor } from './sticker'

const TILTS = [-6, 4, -3, 7, -8, 2]

/** "Stikerku": the stickers earned so far. Hidden until the first one; no counts, totals or empty slots. */
export function StickerShelf() {
  const [unlocked, setUnlocked] = useState<string[]>([])

  useEffect(() => {
    if (STICKERS_ENABLED) setUnlocked(loadUnlockedStickers())
  }, [])

  if (!STICKERS_ENABLED || unlocked.length === 0) return null

  return (
    <section aria-labelledby="stickers-heading" className="flex flex-col gap-4">
      <h2 id="stickers-heading" className="text-lg font-semibold">
        Stikerku
      </h2>
      <ul className="-mx-4 -my-4 flex gap-4 overflow-x-auto px-4 py-6 sm:-mx-8 sm:px-8 [scrollbar-width:none]">
        {unlocked.map((passageId, index) => (
          <li key={passageId} aria-label={stickerFor(passageId).name}>
            <Sticker passageId={passageId} tilt={TILTS[index % TILTS.length]} />
          </li>
        ))}
      </ul>
    </section>
  )
}
