export type PassageToken = {
  index: number
  start: number
  raw: string
  word: string
}

const WORDS_PER_MINUTE_ESTIMATE = 35

export function tokenize(text: string): PassageToken[] {
  return Array.from(text.matchAll(/\S+/g), (match, index) => ({
    index,
    start: match.index ?? 0,
    raw: match[0],
    word: match[0].replace(/[^a-zA-Z]/g, ''),
  }))
}

export function tokenIndexAt(tokens: PassageToken[], charIndex: number): number {
  let found = 0
  for (const token of tokens) {
    if (token.start > charIndex) break
    found = token.index
  }
  return found
}

export function estimateMinutes(text: string): number {
  return Math.max(1, Math.round(tokenize(text).length / WORDS_PER_MINUTE_ESTIMATE))
}
