import { PASSAGES } from './mock-data'
import { tokenize, tokenIndexAt } from './passage-tokens'

/**
 * Speech for the reading practice. Each entry point first tries a recorded
 * file under /public/audio and falls back to speechSynthesis with an Indonesian voice.
 */

const SPEECH_LANG = 'id-ID'
const PASSAGE_RATE = 0.85
const WORD_RATE = 0.85
const SYLLABLE_RATE = 0.7
const SLOW_RATE = 0.6
const FALLBACK_WORD_MS = 600
const SLOW_SYLLABLE_MS = 650

export type Playback = { stop: () => void }

export type PassageHandlers = {
  onWordStart?: (tokenIndex: number) => void
  onProgress?: (ratio: number) => void
  onEnd?: () => void
}

type SpeechChunk = { text: string; offset: number }

let activePlayback: AbortController | null = null

function startPlayback(): AbortController {
  activePlayback?.abort()
  activePlayback = new AbortController()
  return activePlayback
}

export function stopPlayback(): void {
  activePlayback?.abort()
  activePlayback = null
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function isSpeechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function createUtterance(text: string, rate: number): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text)
  const indonesianVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('id'))
  utterance.lang = SPEECH_LANG
  utterance.rate = rate
  utterance.voice = indonesianVoice ?? null
  return utterance
}

function speakChunk(chunk: SpeechChunk, rate: number, onBoundary?: (charIndex: number) => void): Promise<void> {
  return new Promise((resolve) => {
    const utterance = createUtterance(chunk.text, rate)
    utterance.onboundary = (event) => {
      if (event.name === 'word') onBoundary?.(chunk.offset + event.charIndex)
    }
    utterance.onend = () => resolve()
    utterance.onerror = () => resolve()
    window.speechSynthesis.speak(utterance)
  })
}

/** Speaks sentence by sentence; browsers often cut off very long utterances. */
async function speakChunks(
  chunks: SpeechChunk[],
  rate: number,
  signal: AbortSignal,
  onBoundary?: (charIndex: number) => void,
): Promise<void> {
  if (!isSpeechAvailable()) return
  signal.addEventListener('abort', () => window.speechSynthesis.cancel(), { once: true })

  for (const chunk of chunks) {
    if (signal.aborted) return
    await speakChunk(chunk, rate, onBoundary)
  }
}

function sentenceChunks(text: string): SpeechChunk[] {
  return Array.from(text.matchAll(/[^.!?]+[.!?]*/g), (match) => {
    const leadingSpaces = match[0].length - match[0].trimStart().length
    return { text: match[0].trim(), offset: (match.index ?? 0) + leadingSpaces }
  })
}

/** Resolves true when the file was handled (played or stopped), false when it could not be played. */
function playStaticFile(
  src: string,
  rate: number,
  signal: AbortSignal,
  onTimeUpdate?: (ratio: number) => void,
): Promise<boolean> {
  return new Promise((resolve) => {
    if (signal.aborted) return resolve(true)

    const audio = new Audio(src)
    audio.playbackRate = rate
    audio.onended = () => resolve(true)
    audio.onerror = () => resolve(false)
    audio.ontimeupdate = () => {
      if (audio.duration > 0) onTimeUpdate?.(audio.currentTime / audio.duration)
    }
    signal.addEventListener(
      'abort',
      () => {
        audio.pause()
        resolve(true)
      },
      { once: true },
    )
    audio.play().catch(() => resolve(false))
  })
}

async function playClip(staticPath: string, text: string, rate: number): Promise<void> {
  const { signal } = startPlayback()
  const played = await playStaticFile(staticPath, rate, signal)
  if (!played && !signal.aborted) await speakChunks([{ text, offset: 0 }], rate, signal)
}

export function playWord(word: string): Promise<void> {
  return playClip(`/audio/words/${slugify(word)}.mp3`, word, WORD_RATE)
}

export function playSyllable(syllable: string): Promise<void> {
  return playClip(`/audio/syllables/${slugify(syllable)}.mp3`, syllable, SYLLABLE_RATE)
}

/** Speaks the word slowly and reports which syllable is being said (null when finished). */
export function playWordSlowly(
  word: string,
  syllableCount: number,
  onSyllable: (syllableIndex: number | null) => void,
): Playback {
  const controller = startPlayback()
  const { signal } = controller
  let syllableIndex = 0
  onSyllable(0)

  const timer = window.setInterval(() => {
    syllableIndex += 1
    if (syllableIndex < syllableCount) onSyllable(syllableIndex)
  }, SLOW_SYLLABLE_MS)
  signal.addEventListener('abort', () => window.clearInterval(timer), { once: true })

  const run = async () => {
    const played = await playStaticFile(`/audio/words/${slugify(word)}.mp3`, SLOW_RATE, signal)
    if (!played && !signal.aborted) await speakChunks([{ text: word, offset: 0 }], SLOW_RATE, signal)
    if (signal.aborted) return
    window.clearInterval(timer)
    onSyllable(null)
  }
  void run()

  return { stop: () => controller.abort() }
}

export function playPassage(passageId: string, handlers: PassageHandlers = {}): Playback {
  const passage = PASSAGES.find((item) => item.id === passageId)
  const controller = startPlayback()
  const { signal } = controller
  if (!passage) {
    handlers.onEnd?.()
    return { stop: () => controller.abort() }
  }

  const tokens = tokenize(passage.text)
  const total = tokens.length
  let currentIndex = -1
  let sawBoundary = false
  let finished = false
  let fallbackTimer: number | undefined
  signal.addEventListener('abort', () => window.clearInterval(fallbackTimer), { once: true })

  const showWord = (index: number) => {
    if (signal.aborted || index === currentIndex) return
    currentIndex = index
    handlers.onWordStart?.(index)
    handlers.onProgress?.((index + 1) / total)
  }

  const finish = () => {
    if (finished || signal.aborted) return
    finished = true
    clearInterval(fallbackTimer)
    handlers.onEnd?.()
  }

  /** Highlights words on a timer until the browser reports real word boundaries. */
  const startFallbackTimer = () => {
    fallbackTimer = window.setInterval(() => {
      if (sawBoundary) return
      if (currentIndex < total - 1) {
        showWord(currentIndex + 1)
        return
      }
      window.clearInterval(fallbackTimer)
      if (!isSpeechAvailable()) finish()
    }, FALLBACK_WORD_MS)
  }

  const run = async () => {
    const playedFile = await playStaticFile(`/audio/passages/${passage.id}.mp3`, PASSAGE_RATE, signal, (ratio) =>
      showWord(Math.min(total - 1, Math.floor(ratio * total))),
    )
    if (signal.aborted) return
    if (playedFile) return finish()

    startFallbackTimer()
    if (!isSpeechAvailable()) return

    await speakChunks(sentenceChunks(passage.text), PASSAGE_RATE, signal, (charIndex) => {
      sawBoundary = true
      showWord(tokenIndexAt(tokens, charIndex))
    })
    finish()
  }
  void run()

  return { stop: () => controller.abort() }
}
