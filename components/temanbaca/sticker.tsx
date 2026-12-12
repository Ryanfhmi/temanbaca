import {
  BookOpen,
  Bike,
  Carrot,
  Egg,
  Fish,
  Mountain,
  Sailboat,
  Sun,
  Umbrella,
  type LucideIcon,
} from 'lucide-react'

type StickerDesign = { name: string; Icon: LucideIcon; color: string }

/* One sticker per passage. Warm colours only: no red, green or blue. */
const STICKERS: Record<string, StickerDesign> = {
  p01: { name: 'Telur ayam', Icon: Egg, color: '#FFE08A' },
  p02: { name: 'Ikan merah', Icon: Fish, color: '#F6C9A0' },
  p03: { name: 'Matahari', Icon: Sun, color: '#FFC83D' },
  p04: { name: 'Perahu', Icon: Sailboat, color: '#E9D9BD' },
  p05: { name: 'Sepeda', Icon: Bike, color: '#F2A900' },
  p06: { name: 'Payung', Icon: Umbrella, color: '#F6E7D2' },
  p07: { name: 'Buku cerita', Icon: BookOpen, color: '#FFD86B' },
  p08: { name: 'Gunung', Icon: Mountain, color: '#D9A47E' },
  p09: { name: 'Wortel', Icon: Carrot, color: '#F8B97A' },
}

const FALLBACK: StickerDesign = { name: 'Bintang', Icon: Sun, color: '#FFC83D' }

export function stickerFor(passageId: string): StickerDesign {
  return STICKERS[passageId] ?? FALLBACK
}

type StickerProps = {
  passageId: string
  size?: 'sm' | 'lg'
  tilt?: number
}

const SIZES = {
  sm: { box: 'size-14 border-[3px]', icon: 'size-7' },
  lg: { box: 'size-24 border-[5px]', icon: 'size-12' },
}

/** A die-cut sticker: coloured disc, thick white rim, slight tilt. */
export function Sticker({ passageId, size = 'sm', tilt = -6 }: StickerProps) {
  const { Icon, color } = stickerFor(passageId)
  const classes = SIZES[size]

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border-white text-foreground shadow-soft ${classes.box}`}
      style={{ backgroundColor: color, rotate: `${tilt}deg` }}
    >
      <Icon className={classes.icon} strokeWidth={1.75} />
    </span>
  )
}
