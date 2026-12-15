const SOFT_HYPHEN = '­'
/** Shorter words fit the reading column even at 34px with the widest spacing. */
const MIN_WORD_LENGTH = 8
/** A single letter is never left alone on a line. */
const MIN_FRAGMENT_LENGTH = 2

/**
 * Puts soft hyphens at the syllable boundaries of a long word, so a word wider than its box
 * breaks there and nowhere else. Text whose letters do not match the syllables is returned unchanged.
 */
export function withSyllableBreaks(text: string, syllables: string[] = []): string {
  const word = syllables.join('')
  const start = text.toLowerCase().indexOf(word.toLowerCase())
  if (word.length < MIN_WORD_LENGTH || start === -1) return text

  let result = text.slice(0, start)
  let position = 0
  for (const syllable of syllables) {
    const canBreak = position >= MIN_FRAGMENT_LENGTH && word.length - position >= MIN_FRAGMENT_LENGTH
    if (canBreak) result += SOFT_HYPHEN
    result += text.slice(start + position, start + position + syllable.length)
    position += syllable.length
  }
  return result + text.slice(start + word.length)
}
