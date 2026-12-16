import { PASSAGES, SYLLABLES, type Passage } from './mock-data'
import { tokenize, type PassageToken } from './passage-tokens'

/**
 * Mock backend for GET /passages, POST /analyze and POST /practice.
 * Replace the function bodies with fetch calls to the real endpoints; the
 * response shapes match the contract the screens already use. Then set USES_MOCK_RESULTS to false.
 * Audio must be processed and never stored: see "Promises the backend must keep" in DESIGN.md.
 */

/** While true, every screen that shows a result carries a "Mode demo" note. */
export const USES_MOCK_RESULTS: boolean = true

export type AnalyzedWord = {
  i: number
  text: string
  syllables: string[]
  status: 'ok' | 'practice'
  p?: number
}

export type AnalyzeResponse = {
  passage_id: string
  latency_ms: number
  words: AnalyzedWord[]
}

export type PracticeRequest = {
  passage_id: string
  word_index: number
  attempt: number
}

export type PracticeResponse = {
  ok: boolean
}

const ANALYZE_DELAY_MS = 2000
const PRACTICE_DELAY_MS = 900
const MAX_PRACTICE_WORDS = 3
const PRACTICE_CONFIDENCE = [0.87, 0.82, 0.79]
const PRACTICE_ATTEMPTS_TO_PASS = 2

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

function findPassage(passageId: string): Passage {
  const passage = PASSAGES.find((item) => item.id === passageId)
  if (!passage) throw new Error(`Passage not found: ${passageId}`)
  return passage
}

function lookupSyllables(word: string): string[] {
  const key = word.toLowerCase()
  return SYLLABLES[key] ?? [key]
}

/** Picks the longest multi-syllable words, earliest first on ties. */
function pickPracticeWords(tokens: PassageToken[]): Map<number, number> {
  const candidates = tokens
    .map((token) => ({ index: token.index, count: SYLLABLES[token.word.toLowerCase()]?.length ?? 0 }))
    .filter((candidate) => candidate.count >= 3)
    .sort((a, b) => b.count - a.count || a.index - b.index)
    .slice(0, MAX_PRACTICE_WORDS)

  return new Map(candidates.map((candidate, rank) => [candidate.index, PRACTICE_CONFIDENCE[rank]]))
}

/**
 * Recorded clips that exist under /public/audio: word and syllable slugs, and passage ids.
 * Only listed clips are requested; everything else goes straight to speech synthesis.
 */
export type AudioManifest = { words: string[]; syllables: string[]; passages: string[] }

const EMPTY_AUDIO_MANIFEST: AudioManifest = { words: [], syllables: [], passages: [] }

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

/** GET /audio/manifest.json (a static file). A missing or broken manifest means no recorded clips. */
export async function getAudioManifest(): Promise<AudioManifest> {
  try {
    const response = await fetch('/audio/manifest.json')
    if (!response.ok) return EMPTY_AUDIO_MANIFEST
    const data = (await response.json()) as Partial<Record<keyof AudioManifest, unknown>>
    return { words: stringList(data.words), syllables: stringList(data.syllables), passages: stringList(data.passages) }
  } catch {
    return EMPTY_AUDIO_MANIFEST
  }
}

export async function getPassages(): Promise<Passage[]> {
  await wait(300)
  return PASSAGES.map((passage) => ({
    ...passage,
    syllables: tokenize(passage.text).map((token) => lookupSyllables(token.word)),
  }))
}

export type DemoSentence = {
  text: string
  syllables: string[][]
  practiceIndexes: number[]
}

/** The first sentence of a passage and its practice words, for the mini demo on the landing page. */
export async function getDemoSentence(): Promise<DemoSentence> {
  const text = findPassage('p03').text.split('.')[0] + '.'
  const tokens = tokenize(text)
  return {
    text,
    syllables: tokens.map((token) => lookupSyllables(token.word)),
    practiceIndexes: [...pickPracticeWords(tokens).keys()],
  }
}

export async function analyzePassage(passageId: string): Promise<AnalyzeResponse> {
  const startedAt = performance.now()
  const passage = findPassage(passageId)
  await wait(ANALYZE_DELAY_MS)

  const tokens = tokenize(passage.text)
  const practiceWords = pickPracticeWords(tokens)

  const words: AnalyzedWord[] = tokens.map((token) => {
    const confidence = practiceWords.get(token.index)
    return {
      i: token.index,
      text: token.word,
      syllables: lookupSyllables(token.word),
      status: confidence === undefined ? 'ok' : 'practice',
      ...(confidence === undefined ? {} : { p: confidence }),
    }
  })

  return {
    passage_id: passage.id,
    latency_ms: Math.round(performance.now() - startedAt),
    words,
  }
}

export async function practiceWord(request: PracticeRequest): Promise<PracticeResponse> {
  findPassage(request.passage_id)
  await wait(PRACTICE_DELAY_MS)
  return { ok: request.attempt >= PRACTICE_ATTEMPTS_TO_PASS }
}
