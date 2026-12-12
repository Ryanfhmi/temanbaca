import { readFlag, writeFlag } from './local-storage'

const STICKERS_KEY = 'temanbaca.stickers'

/** Passage ids whose sticker has been unlocked, in the order they were earned. */
export function loadUnlockedStickers(): string[] {
  const raw = readFlag(STICKERS_KEY)
  if (raw === null) return []
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

/** Unlocks the sticker for a finished passage. Returns true when it was not unlocked before. */
export function unlockSticker(passageId: string): boolean {
  const unlocked = loadUnlockedStickers()
  if (unlocked.includes(passageId)) return false
  writeFlag(STICKERS_KEY, JSON.stringify([...unlocked, passageId]))
  return true
}
