# TemanBaca design direction

TemanBaca is a reading-practice PWA for Indonesian children aged 7 to 12 with dyslexia. A child listens to a
passage, reads it aloud, then practises the few words that need another try, with Cil the kancil beside them.
Teachers and parents set it up and look over the child's shoulder.

This file is the design direction: who we design for, how it should feel, and the rules that are not up for
negotiation. The exact tokens and component specs live in [docs/design-system.md](docs/design-system.md); the
values in the code (`app/globals.css`, `lib/reading-preferences.ts`, `lib/motion-tokens.ts`) are the source of
truth. If this file and those disagree, raise it and fix one of them: do not pick silently.

Reading this as: a calm reading-practice app for children with dyslexia (and a short landing page for their
teachers and parents), in a warm picture-book style on cream paper.

```
Dial (app):     ENERGY 1 / RHYTHM 1 / MOTION 2
Dial (landing): ENERGY 2 / RHYTHM 2 / MOTION 2
```

- **ENERGY 1 in the app**: the passage is the loudest thing on every reading screen. Warmth comes from Cil, the
  yellow tactile buttons and the copy, never from decoration or motion near the text.
- **RHYTHM 1 in the app**: every screen has the same shape (header, session steps, one main card, one primary
  action), so a child never has to relearn where things are.
- **MOTION 2**: motion explains a change of state (a sheet rising, a word being read aloud, a word practised).
  It is calm and short, and it is never on or next to the passage, apart from the two exceptions below.
- The landing page speaks to adults and may say hello a little louder (ENERGY 2), with sections that vary.

The dials (1 to 3) set the overall register. The **energy curve** sets how lively each screen may be, from 1 (calm)
to 5 (lively). Energy rises after the child has read, never while they read:

| Screen | Energy | What that allows |
| --- | --- | --- |
| Landing | 3 | Big short headlines, a large Cil who greets once, drifting syllable tiles in the hero, sections that appear once on scroll |
| Home | 2 | A greeting wave, Cil's idle state |
| Reading | 1 | Nothing, apart from the karaoke pill, the practice underline and the microphone dots |
| Results | 2 | Underlines drawing in, one calm headline |
| Practice | 3 | Syllables popping in, a small celebration per word |
| Completion | 4 | One celebration of at most 1.5 seconds, then calm |

## Non-negotiables (dyslexia rules)

These start from the British Dyslexia Association style guide, plus the owner's own decisions for this app. They
win over any general design rule, including antislop (see [Conflicts with antislop](#conflicts-with-antislop)).

1. **Colours.** Background cream `#FBF7EE`, never pure white; text ink `#1F2933`; action yellow `#FFC83D`. Blue `#2563EB` is
   used **only** for words to practise: the practice underline, the check on a practised word and the border of
   a practice word card. Nothing else is blue.
2. **No red or green for right or wrong.** No red error states, no green ticks, no X marks, and no green at a
   moment of success. A practised word gets a blue check; "not yet" is said in words.
3. **No "wrong" language to the child.** The child never reads *salah*, *gagal*, *keliru*, *kurang tepat*,
   *nilai* or *skor*. We say what to do next: *Hampir! Dengar sekali lagi*.
4. **Reading text.** Lexend, 26px, line-height 1.7, letter-spacing 0.12em, left-aligned, ragged right. Never
   justified, never italic, never all caps. The child may change the size (22 to 34px), the letter spacing
   (0.12, 0.16 or 0.20em) and the background (Krem, Biru muda, Abu muda); line-height stays 1.7.
5. **A word is never split mid-syllable.** The reading column must fit every word at every size the child can
   choose. If a word cannot fit, it moves to its own line and breaks only at a syllable
   boundary, with a visible hyphen. The syllables come from the API (`lib/syllable-breaks.ts` places the breaks).
6. **Calm motion everywhere.** Every animation has a still version: Cil shows a still pose per state, sheets fade
   in without sliding, celebrations become a still image. It is used when the setting *Gerakan* is *Tenang*, or
   when nothing was chosen and the device asks for reduced motion (see [Motion principles](#motion-principles)).
7. **Nothing moves on or next to the passage** while it is on screen, except the karaoke pill that follows the
   voice and the practice underline drawing in once. Screens that show a passage enter with a fade only.
8. **Cil never covers reading text** or a practice word.

## Colour

**60 / 30 / 10** in the app, measured by area: mostly cream, some warm support, very little accent. The landing page
turns this around: saturated bands carry it and cream is the gap between them.

```yaml
# 60%, the base
background: "#FBF7EE"       # cream paper; card uses the same value, so cards are told apart by border and shadow
foreground: "#1F2933"       # soft ink text; softer than pure black
# 30%, support: two warm families and one dark
primary-soft: "#FFE7A3"     # Matahari band (soft yellow): bands and cards
senja-soft: "#FFD9C4"       # Senja band (soft peach): landing only
senja: "#FF9E6D"            # Senja solid: suns, tiles and Cil's book, landing only
cil-brown: "#4A3426"        # dark bands, footer, step badges, selected chips; cream text on it
# 10%, accent
primary: "#FFC83D"          # Matahari solid (action yellow): the one primary action per screen
primary-pressed: "#D9A21B"  # the bottom edge of the primary button
practice: "#2563EB"         # practice words only (token: accent)
practice-soft: "#BFD4F8"    # practised-word underline and practice card border (token: accent-soft)
# neutrals inside the cream family
muted-foreground: "#5B6472" # secondary text; never on action yellow
secondary: "#F3EEE2"        # unselected chips, syllable tiles, quiet badges
muted: "#EFE9DC"            # hover and tracks
```

- **No pure white.** Dyslexia guidance prefers cream or pastel over bright white, so no surface is `#FFFFFF`.
- **Two families, each with a band and a solid.** *Matahari* is sun yellow and *Senja* is dusk orange. The band is a
  surface for text; the solid is for shapes on it. Senja belongs to the landing page. It is never a button, a status or
  a result, and its solid never carries text smaller than 20px.
- **No decorative blue or green**, on the landing page either.
- **Action yellow means "press here".** It is used for primary buttons, and in places that cannot be taken for a
  button: the sun (hero, first step, closing, logo dot, stickers), the marker stroke under *Cil* in the headline, the
  large numbers on Cil brown, the marker that follows the voice (karaoke pill, spoken syllable), and the stars of a
  celebration.
- **Selected is Cil brown, not yellow**: chips, the switch, the slider, the language button and the session steps.
  Cream on brown is also far easier to see than yellow on cream (10.85:1 against 1.45:1).
- **Practice blue is never text and never decoration.** The word itself stays ink; blue is the line under it.
- The passage sits directly on the background the child chose, so *Biru muda* and *Abu muda* are really behind the words.
- Status is always told in words first. Colour only repeats what the words already say.

### Contrast

WCAG AA asks 4.5:1 for text and 3:1 for large text and for signs that carry meaning. Computed from the tokens, and
checked in the running app on the landing page and every app screen at 360 and 1280px.

| Text | Background | Ratio | Where |
| --- | --- | --- | --- |
| Ink | Cream | 13.80:1 | Most text |
| Ink | Biru muda `#E8F1FC` | 12.94:1 | Reading background |
| Ink | Abu muda `#EEF0F2` | 12.92:1 | Reading background |
| Ink | Secondary | 12.74:1 | Unselected chips, syllable tiles, *Mode demo* |
| Ink | Matahari band | 12.09:1 | Hero, safety and closing bands, first step, reading cards |
| Ink | Muted | 12.20:1 | Hovered chips |
| Ink | Senja band | 11.22:1 | Mini demo band, second step, syllable tiles |
| Ink | Karaoke pill | 10.94:1 or more | On all three reading backgrounds |
| Cream | Cil brown | 10.85:1 | Teachers band, footer, selected chips, step numbers |
| Ink | Action yellow | 9.54:1 | Primary buttons |
| Action yellow | Cil brown | 7.50:1 | Large numbers only |
| Ink | Senja solid | 7.28:1 | Syllable tiles |
| Grey | Cream | 5.59:1 | Secondary text |
| Grey | Biru muda / Abu muda | 5.25:1 / 5.24:1 | Secondary text |
| Grey | Secondary | 5.17:1 | Unselected language button |
| Grey | Matahari band | 4.90:1 | Secondary text on app cards; the landing uses ink on every band |

| Sign, not text | Background | Ratio |
| --- | --- | --- |
| Practice blue line or check | Cream / Matahari band / Senja band | 4.83:1 / 4.24:1 / 3.93:1 |
| Ink focus outline | Cream / Matahari band / Senja band | 13.80:1 / 12.09:1 / 11.22:1 |
| Cream focus outline | Cil brown | 10.85:1 |

Never use: grey on action yellow (3.87:1) or on Senja solid (2.95:1), blue as text on a coloured band (4.24:1 on
Matahari, 3.93:1 on Senja), ink on Cil brown (1.27:1), cream text on Senja solid (1.90:1), yellow text on cream or on
Matahari band (1.45:1, 1.27:1). Grey on Senja band only just passes (4.55:1), so use ink there. The yellow button face is also low against cream, so a button is never
recognised by colour alone: it always has an ink label, a darker edge and a pill shape.

## Typography

- **Lexend everywhere**, self-hosted with `next/font` so reading never waits
  for another server. Chosen for readers with dyslexia: open counters, a generous x-height, and spacing designed
  for reading fluency. One family, no second display font.
- Reading text: see non-negotiable 4. Practice word on its card: 40px, semibold, letter-spacing 0.12em.
- UI text: 30px screen headings, 24px titles, 18px buttons and card titles, 16px body. Nothing below 16px.
- At most two text sizes per card. Sentence case everywhere. No wide-tracked uppercase labels.
- Lines stay short: reading text is capped at about 38 characters per line.

## Layout and spacing

- Mobile first: designed at 390 to 414px, checked at 360px, with real states for tablet and desktop.
- One column in the app. Content width at most 672px (`max-w-2xl`) on reading screens.
- 8px spacing scale; page margin 16px on phones, 32px from 640px up; card padding 24px (16px for compact cards).
- Touch targets at least 48px (stricter than the usual 44px), with space between neighbouring targets.
- Fixed bars (the reading dock) reserve their height and respect the device safe area.

## Shape, depth and texture

- Base radius 20px. Cards 36px, inner tiles 30px, pills for buttons, chips and badges. Rounded because it reads
  as soft and safe to a child; the karaoke pill and practice word use a tighter 16px so they hug the word.
- One shadow token (`shadow-soft`) for cards, the dock and floating bubbles. Everything else sits flat.
- Surfaces are flat colour. No grain, no blur, no glass, no grids.
- **The landing motif is a sun and an edge**: a flat sun disc with Cil in front of it, on a hill, a card or a band edge.
  **Syllable tiles** are its small building block: one syllable on a rounded square, 20px radius.

## Landing page

A slow, friendly rhythm: one idea per section, then room to breathe.

- Each section has **one focus**: a short bold headline, one or two sentences, one Cil illustration. Cards appear in
  two places only: the three steps, each with its own colour and its own Cil, and the four safety promises.
- **The safety promises are scannable**: a small picture in a Senja circle, a bold title and one line of about eight words
  or fewer. Two pictures are the real thing from the app (a practice word with its underline, a sticker). Everything
  longer sits behind one *Selengkapnya* button, including what is still only planned.
- **Colour blocking.** Full-width bands, from top to bottom, with cream as the gap between them:

| Section | Band | Cil |
| --- | --- | --- |
| Hero | Matahari, with a Senja hill | Sitting in front of the sun with a small book, syllable tiles around |
| Mini demo | Senja | Peeking over the sentence card and pointing at the practice words |
| Three steps | Cream; cards in Matahari, Senja and Cil brown | Reading, thinking, encouraging |
| Safety | Matahari, with four cream cards | Says what a child hears instead of "wrong" |
| Teachers and parents | Cil brown, cream text, large yellow numbers | Listening |
| Closing | Matahari | Cheering |
| Footer | Cil brown | None |

- Text on a coloured band is ink (cream on Cil brown). Practice words sit on cream, so the blue
  line stays clear; the small example in the safety section sits on the Senja band colour (3.93:1).
- The practice word and syllables in the steps come from the same API data as the mini demo.
- The primary action has one name everywhere, *Mulai membaca*, and one yellow button per screen.
- The mini demo shows the real interaction with the real voice. Anything that describes checking a child's voice
  carries the *Mode demo* note, and plans are written as plans.

## Motion principles

- **Motion budget**: at most ONE thing on screen moves continuously at a time. Everything else animates once when it
  enters, then stays still. A wave, a pop or a reveal is a one-off; breathing, sound waves and a
  spinner are continuous. Loading cards are static.
- **Purposeful**: every animation answers "what changed?" Pressing, a sheet opening, the voice reaching a word,
  a word practised, Cil reacting. Decoration does not move.
- **Calm**: ease-out, no bounce on anything a child is reading, nothing flashes, shakes or loops urgently.
- **Short**: presses 120ms, UI transitions 150 to 400ms (`DURATION` in `lib/motion-tokens.ts`), a one-off
  celebration at most 1.5s. A sequence (for example practised words arriving) finishes within 1.5s in total.
- **Loops only while something real is happening**: audio playing, the app preparing results. When that stops, the
  motion stops. The exceptions are Cil's idle state and the hero tiles on the landing page (conflict 3).
- **The landing hero** plays one introduction on load, about 1.7 seconds: the sun rises behind the hill, Cil pops up,
  both ears wobble, one blink, one wave. After that the syllable tiles drift slowly, the only continuous motion on the
  page, and Cil blinks every 7 to 12 seconds. Both stop when the hero is off screen and when the visitor presses the
  pause button. Pressing Cil gives an ear wiggle and a big smile (0.7 seconds). With calm motion the scene fades in, the
  tiles stay still, and pressing Cil changes only the smile.
- **The child is in control: *Gerakan: Tenang / Hidup*.** This setting on the settings page is the motion control.
  - *Tenang*: no idle loops, and transitions change opacity only. Nothing slides, scales or bounces.
  - *Hidup*: the motion described in this file.
  - Until the child chooses, it follows the device's `prefers-reduced-motion`. A choice in the app wins over the
    device, in both directions. *Kembalikan ke awal* goes back to following the device.
  - In code: `useCalmMotion()` in components (not Motion's `useReducedMotion()`), and the `motion-safe` and
    `motion-reduce` variants in CSS, which read the same choice from `data-motion` on `<html>`.

## Cil

Cil is an original kancil (mouse-deer) from Indonesian folklore: a flat 2D, front-facing head-and-shoulders bust
with tall leaf-shaped ears, big dark eyes and a cream muzzle. Cil is a reading buddy, not a teacher: Cil never
judges, scores or hurries.

| State | When | What the child sees |
| --- | --- | --- |
| `idle` | waiting, nothing happening, on calm screens only | calm face; blinks once every 4 to 6 seconds and breathes very subtly (1.2% over 4.5 seconds) |
| `listening` | the whole reading screen (held still), and while the child says a practice word | one ear perks up, eyes look down toward the mic |
| `thinking` | the app is preparing results | eyes up and to the side, three dots |
| `cheer` | a word is practised, a session is done | happy eyes, ears bounce once, sparkles, hooves rise briefly |
| `encourage` | "not yet" moments | head tilts, brows up, gentle smile |
| `wave` | greeting on the home screen | one hoof rises and waves twice |

- Sizes: 40px in the reading dock, 96px on home and the practice sheet, 180px on completion, and up to 320px on the
  landing page.
- **Cil with a book** (`components/landing/cil-with-book.tsx`) shows the whole sitting Cil, for the landing hero and the
  first step only. The face and ears are the same drawing as the bust.
- Elsewhere on the landing page and in the practice card Cil uses the `once` prop: a pose plays once, then holds. No blink, no
  breathing, no looping dots. In the practice card only the sound waves or the checking spinner may loop.
- **While the child reads, Cil stays still in the `listening` pose** (the `still` prop), whether or not the
  microphone is on: no blink, no breathing, no change of pose.
- **The app icon is Cil's head** on action yellow: the same paths as `cil.tsx`. The browser tab icon (`public/icon.svg`,
  `public/favicon.ico`) is a simpler drawing with larger eyes, so it stays clear at 16px. The home screen icons are in
  `public/icons/`, with separate maskable versions that keep the ears inside the safe circle.
- Cil sits beside, above or in the dock. Every state and size is on the `/cil` page for review.

## Voice and copy

Child-facing copy is Bahasa Indonesia, warm, calm and encouraging, like a patient older sibling.

- **Short sentences.** One idea per sentence, about ten words or fewer, at most two sentences per message.
- **Say the next step**, not what went wrong: *Coba ucapkan lebih lama, ya.* rather than describing a failure.
- **Same name for the same action** through the whole flow: *Dengar contoh*, *Mulai baca*, *Selesai baca*,
  *Latih kata*, *Ucapkan katanya*, *Dengar pelan*. The visible label and the accessible name are the same words.
- **Praise effort, not accuracy**: *Hebat!*, *Sudah pas!*, *Hampir! Dengar sekali lagi*. One exclamation mark
  per message at most, and only for praise or a greeting.
- **Touch words**: *Tekan* or *Ketuk*, not *Klik*.
- **Honest**: the app never claims to have listened to or checked something it did not. Simulated results
  carry a visible label (*Mode demo*) with one plain sentence, on every screen that shows them, until the real
  API is connected (`USES_MOCK_RESULTS` in `lib/api.ts`).

Teacher- and parent-facing copy (landing page, notes) uses *Anda*, plain facts and sourced numbers. TemanBaca
is a practice companion, never described as a diagnosis tool. No buzzwords, no em dashes.

## Promises the backend must keep

The landing page says *Suara aman: Rekaman hanya dipakai untuk memeriksa bacaan*, and the home screen says *Suaramu tidak
disimpan*. In the prototype both hold because recordings never leave the device. **Requirement for build week: audio is
processed and never stored.** For `POST /analyze` and `POST /practice` this means:

- Audio is sent over HTTPS, used only to check that reading, and discarded as soon as the answer is ready, also when the
  check fails. If a decoder needs a temporary file, the same request deletes it.
- No audio in a database, file storage, cache, backup, log or error report, and none passed to another service.
- No child's recording from the app is used to train or test a model.
- A test sends a recording, then checks that nothing is left on disk or in the logs.

If any of this cannot be met, change the two sentences before the backend goes live.

## Components

Built on shadcn/ui primitives (Base UI) in `components/ui/`, rethemed to these rules; screens live in
`components/temanbaca/`.

| Component | File | Direction |
| --- | --- | --- |
| Button | `components/ui/button.tsx` | Tactile pills with a 4px bottom edge that collapses on press. One yellow primary per screen; secondary is cream with a border; ghost only for dismiss. |
| Card | `components/ui/card.tsx` | Cream paper with a 1px warm border; soft yellow for reading cards, the result headline and completion, `shadow-soft`. One card layer per group, no card in a card. |
| Toggle group (chips) | `components/ui/toggle-group.tsx` | 48px pills, selected = Cil brown. Level filter, letter spacing, background, *Gerakan*. |
| Slider | `components/ui/slider.tsx` | Font size, 22 to 34px in steps of 2, 48px hit area. |
| Switch | `components/ui/switch.tsx` | Mode demo only. |
| Bottom sheet | `components/temanbaca/bottom-sheet.tsx` | Practice card. Focus stays inside; Escape, the backdrop and swiping down close it. |
| Passage text | `components/temanbaca/passage-text.tsx` | The reading surface. Karaoke pill, blue practice underlines, nothing else moves. |
| Reading dock | `components/temanbaca/reading-dock.tsx` | Fixed bottom bar: Cil (still, listening), listen controls, the big record button (no pulse, no ripples). While recording, five small dots in the bottom row, the part furthest from the passage, fill with the child's voice. The dots stay in place and only fill: no looping animation. |
| Demo note | `components/temanbaca/demo-note.tsx` | Quiet *Mode demo* badge plus one sentence. Never yellow, so it is not mistaken for the primary button. |
| Session steps | `components/temanbaca/session-steps.tsx` | Dengar, Baca, Latih, Selesai, always in this order. |
| Cil | `components/temanbaca/cil.tsx` | See [Cil](#cil). |
| Icons | `lucide-react` | One stroke width (1.75px), always with a text label or an accessible name. Stars and sparkles only for celebration. No emoji. |

Every interactive element: a native `button` or `a`, `cursor: pointer`, a visible focus outline (3px ink,
offset 3px, on every reading background; cream on Cil brown), and distinct hover, pressed and disabled states.

## What we never do

- Red or green to mean right or wrong, or green anywhere near a success moment.
- Blue for anything other than a word to practise.
- Words like *salah*, *gagal*, *keliru*, scores, grades, timers that pressure, or streaks that can be lost.
- Justified, italic or all-caps reading text; reading text below 22px; line-height other than 1.7 in passages.
- Split a word mid-syllable, or let a word run out of its card.
- Motion on or next to the passage, apart from the karaoke pill and the practice underline.
- Endless loops that are not tied to something really happening.
- Cil covering text, or Cil judging the child.
- A dark theme. Children choose between three light reading backgrounds instead.
- Glassmorphism, backdrop blur, background grids, more than one shadow.
- Claim a result the app did not compute, or a privacy promise the code does not keep.
- Remove the focus outline without a stronger replacement.

## Conflicts with antislop

antislop is the filter we audit against ([docs/antislop-audit.md](docs/antislop-audit.md)). Where it and the
dyslexia rules above disagree, the dyslexia rules win. Each conflict, and how we resolve it:

1. **R-21 (build a light/dark toggle when there is no strong reason for a fixed theme).** We have a strong
   reason: the cream background is a dyslexia requirement. There is no dark mode; the child picks one of three
   light reading backgrounds.
2. **Exclamation stacking (antislop-copywriting).** Encouraging praise for children uses exclamation marks
   (*Hebat!*, *Sudah pas!*). We keep them, capped at one per message, only for praise and greetings.
3. **R-39 (anything moving longer than 5 seconds needs a pause control) against Cil's idle state.** On calm
   screens Cil may blink every 4 to 6 seconds and breathe very subtly. The pause control R-39 asks for is the
   setting *Gerakan: Tenang*, which stops both; it is on by default when the device asks for reduced motion. While
   the child reads, Cil holds still in the listening pose. *Approved by the owner on 2026-12-15.* The landing page has
   no settings, so its drifting tiles have their own pause button, which also stops Cil's blinking. *The owner asked for
   the tiles on 2026-12-16.*
4. **R-06 (wide letter-spacing as an AI typography tell).** Our reading text is tracked at 0.12em or more on
   purpose: letter spacing is an accessibility setting for readers with dyslexia. It applies to sentence-case
   reading text only, never to uppercase labels.
5. **Liveliness toolkit (add energy, avoid a sterile result) against calm reading screens.** Reading screens
   stay at ENERGY 1 by design. Identity comes from Cil, the tactile yellow buttons, the cream paper and the
   blue practice underline, not from motion or decoration near the text.
6. **R-04 (Star and Sparkle as generic AI icons).** We use stars and sparkles as the celebration mark because
   we do not use scores. They appear only when a word is practised or a session ends, never as feature icons or
   ratings.
7. **R-29 (2 to 3 core colours plus 1 accent).** Practice blue sits outside that budget: it is a reserved
   signal with one meaning, not an accent. The core colours are Matahari, Senja and Cil brown on a cream base, with
   action yellow as the accent. Senja is on the landing page only. *Senja added by the owner on 2026-12-16.*
8. **R-05 (three steps with numbers in circles).** The owner asked for step numbers in Cil-brown circles on the landing
   page, then for three coloured cards. The app really has these three steps, and each card has its own colour, picture
   and Cil, so they do not read as one card repeated. *Decided by the owner on 2026-12-15 and 2026-12-16.*
