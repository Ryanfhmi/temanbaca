import {
  Anchor,
  Bike,
  Bird,
  BookOpen,
  BookUp,
  CloudRain,
  Eye,
  Fish,
  Footprints,
  Gift,
  Hand,
  Library,
  Mountain,
  Music,
  Rainbow,
  Sailboat,
  Search,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  Star,
  Store,
  Sun,
  ToyBrick,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

/** How the little icon moves once while it is shown. */
export type WordIconMotion = 'rise' | 'flap' | 'swim' | 'roll' | 'bob' | 'twinkle' | 'wiggle'

export type WordIcon = { Icon: LucideIcon; motion: WordIconMotion }

/**
 * Icons for the words the analyzer tends to pick for practice in the nine passages
 * (the longest words, three or more syllables), plus a few common nouns from the stories.
 * Keys are lowercase words as they appear in the passages.
 */
const WORD_ICONS: Record<string, WordIcon> = {
  matahari: { Icon: Sun, motion: 'rise' },
  bersinar: { Icon: Sparkles, motion: 'twinkle' },
  berjalan: { Icon: Footprints, motion: 'bob' },
  melewati: { Icon: Footprints, motion: 'bob' },
  bermain: { Icon: ToyBrick, motion: 'bob' },
  melambaikan: { Icon: Hand, motion: 'wiggle' },
  berenang: { Icon: Fish, motion: 'swim' },
  mencari: { Icon: Search, motion: 'wiggle' },
  pelabuhan: { Icon: Anchor, motion: 'bob' },
  bersandar: { Icon: Sailboat, motion: 'bob' },
  memperbaiki: { Icon: Wrench, motion: 'wiggle' },
  bersepeda: { Icon: Bike, motion: 'roll' },
  mengelilingi: { Icon: Bike, motion: 'roll' },
  mendapat: { Icon: Gift, motion: 'rise' },
  perlahan: { Icon: CloudRain, motion: 'bob' },
  bernyanyi: { Icon: Music, motion: 'bob' },
  perpustakaan: { Icon: Library, motion: 'rise' },
  ensiklopedia: { Icon: BookOpen, motion: 'rise' },
  mengembalikannya: { Icon: BookUp, motion: 'rise' },
  keadaannya: { Icon: Eye, motion: 'twinkle' },
  keselamatan: { Icon: ShieldCheck, motion: 'rise' },
  geologi: { Icon: Mountain, motion: 'rise' },
  berbelanja: { Icon: ShoppingBasket, motion: 'bob' },
  pengunjung: { Icon: Users, motion: 'bob' },
  pedagang: { Icon: Store, motion: 'rise' },
  burung: { Icon: Bird, motion: 'flap' },
  ikan: { Icon: Fish, motion: 'swim' },
  perahu: { Icon: Sailboat, motion: 'bob' },
  sepeda: { Icon: Bike, motion: 'roll' },
  pelangi: { Icon: Rainbow, motion: 'rise' },
}

const FALLBACK: WordIcon = { Icon: Star, motion: 'twinkle' }

export function iconForWord(word: string): WordIcon {
  return WORD_ICONS[word.toLowerCase()] ?? FALLBACK
}
