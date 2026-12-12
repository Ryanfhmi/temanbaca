import { getAudioManifest, type AudioManifest } from './api'
import { PASSAGES } from './mock-data'
import { tokenize, tokenIndexAt } from './passage-tokens'

/**
 * Speech for the reading practice. Each entry point plays a recorded file under /public/audio
 * when /audio/manifest.json lists it, and otherwise goes straight to speechSynthesis with an
 * Indonesian voice, so unrecorded clips are never requested (no 404s).
 */

const SPEECH_LANG = 'id-ID'
const PASSAGE_RATE = 0.85
const WORD_RATE = 0.85
const SYLLABLE_RATE = 0.7
const SLOW_RATE = 0.6
const FALLBACK_WORD_MS = 600
const SLOW_SYLLABLE_MS = 650
const VOICE_WAIT_MS = 1500

export type SpeechSupport = 'ready' | 'no-voice' | 'unsupported'

export type Playback = {
  stop: () => void
  pause: () => void
  resume: () => void
}

export type PassageHandlers = {
  onWordStart?: (tokenIndex: number) => void
  onProgress?: (ratio: number) => void
  onEnd?: () => void
  onUnavailable?: (support: SpeechSupport) => void
}

type SpeechChunk = { text: string; offset: number }

type Session = {
  controller: AbortController
  audio: HTMLAudioElement | null
  paused: boolean
}

let activeSession: Session | null = null

function isSpeechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function beginSession(): Session {
  activeSession?.controller.abort()
  const session: Session = { controller: new AbortController(), audio: null, paused: false }
  const { signal } = session.controller
  activeSession = session
  signal.addEventListener(
    'abort',
    () => {
      session.audio?.pause()
      if (isSpeechAvailable()) window.speechSynthesis.cancel()
      if (activeSession === session) activeSession = null
    },
    { once: true },
  )
  return session
}

function controlsFor(session: Session): Playback {
  return {
    stop: () => session.controller.abort(),
    pause: () => {
      if (session.controller.signal.aborted) return
      session.paused = true
      session.audio?.pause()
      if (isSpeechAvailable()) window.speechSynthesis.pause()
    },
    resume: () => {
      if (session.controller.signal.aborted) return
      session.paused = false
      void session.audio?.play()
      if (isSpeechAvailable()) window.speechSynthesis.resume()
    },
  }
}

export function stopPlayback(): void {
  activeSession?.controller.abort()
}

type ClipKind = keyof AudioManifest

let audioManifest: AudioManifest | null = null
let audioManifestRequest: Promise<AudioManifest> | null = null

/** Loads the clip list once. Started at import so the first tap usually finds it ready. */
function loadAudioManifest(): Promise<AudioManifest> {
  audioManifestRequest ??= getAudioManifest().then((manifest) => (audioManifest = manifest))
  return audioManifestRequest
}

if (typeof window !== 'undefined') void loadAudioManifest()

/** The URL of a recorded clip listed in the manifest, or null to use speech instead. */
async function clipUrl(kind: ClipKind, key: string): Promise<string | null> {
  const manifest = audioManifest ?? (await loadAudioManifest())
  return manifest[kind].includes(key) ? `/audio/${kind}/${key}.mp3` : null
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function findIndonesianVoice(): SpeechSynthesisVoice | null {
  return window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('id')) ?? null
}

/** Voices load asynchronously in most browsers, so wait briefly for them before deciding. */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis
  const loaded = synth.getVoices()
  if (loaded.length > 0) return Promise.resolve(loaded)

  return new Promise((resolve) => {
    const finish = () => {
      synth.removeEventListener('voiceschanged', finish)
      window.clearTimeout(timeoutId)
      resolve(synth.getVoices())
    }
    const timeoutId = window.setTimeout(finish, VOICE_WAIT_MS)
    synth.addEventListener('voiceschanged', finish)
  })
}

export async function checkSpeechSupport(): Promise<SpeechSupport> {
  if (!isSpeechAvailable()) return 'unsupported'
  const voices = await loadVoices()
  return voices.some((voice) => voice.lang.toLowerCase().startsWith('id')) ? 'ready' : 'no-voice'
}

function createUtterance(text: string, rate: number): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = SPEECH_LANG
  utterance.rate = rate
  utterance.voice = findIndonesianVoice()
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
  session: Session,
  chunks: SpeechChunk[],
  rate: number,
  onBoundary?: (charIndex: number) => void,
): Promise<void> {
  if (!isSpeechAvailable()) return
  for (const chunk of chunks) {
    if (session.controller.signal.aborted) return
    await speakChunk(chunk, rate, onBoundary)
  }
}

function sentenceChunks(text: string): SpeechChunk[] {
  return Array.from(text.matchAll(/[^.!?]+[.!?]*/g), (match) => {
    const leadingSpaces = match[0].length - match[0].trimStart().length
    return { text: match[0].trim(), offset: (match.index ?? 0) + leadingSpaces }
  })
}

/** Resolves true when the file was played or the session stopped, false when the file could not be played. */
function playStaticFile(
  session: Session,
  src: string,
  rate: number,
  onTimeUpdate?: (ratio: number) => void,
): Promise<boolean> {
  return new Promise((resolve) => {
    const { signal } = session.controller
    if (signal.aborted) return resolve(true)

    const audio = new Audio(src)
    audio.playbackRate = rate
    audio.ontimeupdate = () => {
      if (audio.duration > 0) onTimeUpdate?.(audio.currentTime / audio.duration)
    }
    audio.onended = () => resolve(true)
    audio.onerror = () => resolve(false)
    session.audio = audio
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

async function playClip(kind: ClipKind, text: string, rate: number): Promise<void> {
  const session = beginSession()
  const src = await clipUrl(kind, slugify(text))
  if (session.controller.signal.aborted) return
  const played = src ? await playStaticFile(session, src, rate) : false
  if (!session.controller.signal.aborted && !played) await speakChunks(session, [{ text, offset: 0 }], rate)
}

export function playWord(word: string): Promise<void> {
  return playClip('words', word, WORD_RATE)
}

export function playSyllable(syllable: string): Promise<void> {
  return playClip('syllables', syllable, SYLLABLE_RATE)
}

/** Speaks the word slowly and reports which syllable is being said (null when finished). */
export function playWordSlowly(
  word: string,
  syllableCount: number,
  onSyllable: (syllableIndex: number | null) => void,
): Playback {
  const session = beginSession()
  const { signal } = session.controller
  let syllableIndex = 0
  onSyllable(0)

  const timer = window.setInterval(() => {
    syllableIndex += 1
    if (syllableIndex < syllableCount) onSyllable(syllableIndex)
  }, SLOW_SYLLABLE_MS)
  signal.addEventListener('abort', () => window.clearInterval(timer), { once: true })

  const run = async () => {
    const src = await clipUrl('words', slugify(word))
    if (signal.aborted) return
    const played = src ? await playStaticFile(session, src, SLOW_RATE) : false
    if (!signal.aborted && !played) await speakChunks(session, [{ text: word, offset: 0 }], SLOW_RATE)
    if (signal.aborted) return
    window.clearInterval(timer)
    onSyllable(null)
  }
  void run()

  return controlsFor(session)
}

export function playPassage(passageId: string, handlers: PassageHandlers = {}): Playback {
  const passage = PASSAGES.find((item) => item.id === passageId)
  const session = beginSession()
  const { signal } = session.controller
  const playback = controlsFor(session)
  if (!passage) {
    handlers.onEnd?.()
    return playback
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
    window.clearInterval(fallbackTimer)
    handlers.onEnd?.()
  }

  /** Highlights words on a timer until the browser reports real word boundaries. */
  const startFallbackTimer = () => {
    fallbackTimer = window.setInterval(() => {
      if (sawBoundary || session.paused) return
      if (currentIndex < total - 1) {
        showWord(currentIndex + 1)
        return
      }
      window.clearInterval(fallbackTimer)
    }, FALLBACK_WORD_MS)
  }

  const run = async () => {
    const src = await clipUrl('passages', passage.id)
    if (signal.aborted) return
    const playedFile = src
      ? await playStaticFile(session, src, PASSAGE_RATE, (ratio) =>
          showWord(Math.min(total - 1, Math.floor(ratio * total))),
        )
      : false
    if (signal.aborted) return
    if (playedFile) return finish()

    const support = await checkSpeechSupport()
    if (signal.aborted) return
    if (support !== 'ready') return handlers.onUnavailable?.(support)

    startFallbackTimer()
    await speakChunks(session, sentenceChunks(passage.text), PASSAGE_RATE, (charIndex) => {
      sawBoundary = true
      showWord(tokenIndexAt(tokens, charIndex))
    })
    finish()
  }
  void run()

  return playback
}
