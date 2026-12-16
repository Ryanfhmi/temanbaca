---
name: "TemanBaca — Calm Dyslexia Reading System"
description: "A warm, low-stress, dyslexia-friendly design system for Indonesian children (7–12) featuring cream paper surfaces, Lexend typography, and companion mouse-deer Cil."
---

> Based on the Stitch export (`temanbaca_design_system.md`), reconciled with the shipped app on
> 2026-12-12. When this file and the code disagree, the code wins: tokens live in `app/globals.css`,
> primitives in `components/ui/`, reading settings in `lib/reading-preferences.ts`.

## Overview

**TemanBaca** is a calm reading-practice application for Indonesian children aged 7–12 with dyslexia. The visual language feels like a warm, unhurried picture book: soft cream paper surfaces reduce visual glare, generous spacing prevents letter crowding, and rounded tactile controls invite gentle interaction without time pressure or punitive feedback.

The companion character **Cil**, an original small mouse-deer (*kancil*) from Indonesian folklore, is drawn as a friendly front-facing head-and-shoulders bust. Cil guides children warmly from the sidelines and **never covers reading text**. See [Cil](#cil).

### Do's and Don'ts

- **Do** keep the default background cream (`#FBF7EE`) and set the passage directly on it, with wide letter and line spacing. No surface is pure white. Children may switch the background to Biru muda or Abu muda.
- **Do** use `practice-blue` (`#2563EB`) **for practice words only**: practice-word underlines, the check on a practised word, and the borders of practice word cards.
- **Do** keep one primary (yellow) button per screen.
- **Do** keep Cil beside, above, or in the bottom dock, never overlapping reading passages or target words.
- **Do** respect the *Gerakan* setting and `prefers-reduced-motion` everywhere: every animation has a still version.
- **Don't** use red or green feedback anywhere in the UI: no error reds, no green ticks, no X marks. A practised word gets a **blue** check; "not yet" is said in words ("Hampir! Dengar sekali lagi").
- **Don't** put motion on or next to passage text, except the karaoke pill and the practice-word underlines.
- **Don't** use glassmorphism, backdrop blurs, sharp corners, or dense multi-column grids.

## Colors

The palette anchors on a warm cream paper ground (`#FBF7EE`) and soft charcoal ink (`#1F2933`) to minimize contrast glare. Soft yellow (`#FFE7A3`, the Matahari band) and Cil brown (`#4A3426`) support it, and the landing page adds a second warm family, Senja. **Action yellow** (`#FFC83D`) powers the one primary action per screen, while **Practice Blue** (`#2563EB`) is strictly reserved for practice words.

```yaml
colors:
  background: "#FBF7EE"          # cream ground, default reading background
  foreground: "#1F2933"          # ink text; also the focus ring (3px outline)
  card: "#FBF7EE"                # same cream; cards are told apart by border and shadow
  primary: "#FFC83D"             # action yellow: primary buttons (exceptions in DESIGN.md)
  primary-foreground: "#1F2933"
  primary-pressed: "#D9A21B"     # 3D bottom edge of primary buttons
  primary-soft: "#FFE7A3"        # Matahari band (soft yellow): bands and cards
  senja: "#FF9E6D"               # Senja solid: suns, tiles and Cil's book, landing only
  senja-soft: "#FFD9C4"          # Senja band, landing only
  cil-brown: "#4A3426"           # dark bands, footer, step badges, selected states; cream text
  secondary: "#F3EEE2"           # warm surface: hover, chips, syllable tiles
  muted: "#EFE9DC"
  muted-foreground: "#5B6472"    # secondary text
  accent: "#2563EB"              # practice blue, practice words only
  accent-soft: "#BFD4F8"         # practised-word underline, word-card border
  border: "#E7E0D0"
  warm-border: "#E9D9BD"         # 1px card border

reading-backgrounds:             # chosen by the child in Pengaturan tampilan
  krem: "#FBF7EE"
  biru-muda: "#E8F1FC"
  abu-muda: "#EEF0F2"
```

The 60/30/10 split, the exceptions for action yellow and every measured contrast ratio are in [DESIGN.md](../DESIGN.md#colour). Never put `muted-foreground` on action yellow (3.87:1) or any `senja` colour; text on the Senja family is ink.

## Typography

**Lexend** is used across all UI and reading roles, self-hosted with `next/font` (`app/layout.tsx`, variable `--font-lexend`). Its open counters and generous x-height keep both 26px reading passages and 40px practice words effortless to scan. There is one type scale; nothing is smaller than 16px.

```yaml
typography:
  reading:                       # passage, karaoke and result text
    fontFamily: "Lexend"
    fontSize: 26px               # default; the child can set 22–34px in steps of 2
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0.12em        # child can choose 0.12 / 0.16 / 0.20em
  hero:                          # landing h1 only, always one line
    fontFamily: "Lexend"
    fontSize: 34-64px            # scales with the screen
    fontWeight: 700
  display:                       # practice word, landing stats and section headlines (30px on phones, weight 700)
    fontFamily: "Lexend"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.12em        # practice word only; landing headings use 0
  heading-3xl:                   # hero headings (greeting, onboarding, completion)
    fontFamily: "Lexend"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.25
  heading-2xl:                   # screen titles, syllable tiles, result word cards
    fontFamily: "Lexend"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.375
  title-lg:                      # card titles, buttons
    fontFamily: "Lexend"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.375
  body:                          # body, meta, labels, badges
    fontFamily: "Lexend"
    fontSize: 16px
    fontWeight: 400              # 500–600 for labels
    lineHeight: 1.625
```

At most two text sizes per card.

A word wider than its box breaks only between syllables, with a hyphen (`lib/syllable-breaks.ts`). A word that fits is never broken; it moves to the next line whole.

## Layout & Spacing

Mobile-first single-column layout (`390px`–`414px` viewports, checked down to `360px`). Spacing is on the 8px scale; 4px is used only for inline icon-to-label gaps and inside chips. Interactive targets are at least `48px` tall.

```yaml
spacing:
  inline: 4px                    # icon to label, inside chips only
  gap-sm: 8px
  gap-md: 16px
  gap-lg: 24px
  section: 32px
  page-margin: 16px              # phones; 32px from the sm breakpoint
  card-padding: 24px             # 16px for compact cards and inner tiles
  touch-target: 48px             # icon buttons and pills; large pill 56px; mic 64px (80px on sm+)
```

The floating reading dock is inset 16px, so its edges line up with the page content.

## Elevation & Depth

Hierarchy relies on **tonal layering and soft warm borders**. Cards sit on the cream background with a `1px` `warm-border` and the single shadow token. There is no other shadow in the app.

```yaml
elevation:
  shadow-soft: "0 8px 24px rgba(31, 41, 51, 0.10)"   # cards, dock, floating bubbles
  sheet-scrim: "foreground at 30%"                  # behind the practice bottom sheet
```

## Shapes

Friendly, pillowy rounded corners reinforce a safe, storybook atmosphere. The base radius is `20px` (`--radius`).

```yaml
rounded:
  3xl: 36px      # cards, bottom-sheet top corners
  2xl: 30px      # inner tiles, text preview, syllable tiles
  md: 16px       # karaoke pill and practice word only
  full: 9999px   # pills, badges, chips, icon buttons, progress tracks, mic button
```

Landing syllable tiles use the base radius (`rounded-lg`, 20px). The landing sun disc and hills are illustration and use their own shapes.

## Buttons

Buttons are tactile: a 4px bottom edge that collapses while the face drops 4px when pressed (120ms, ease-out). Taps set `data-pressed` so the press also shows on iOS Safari, and is held for at least 120ms.

```yaml
button:
  variants:
    default:   "yellow face, primary-pressed edge; the one primary action per screen"
    secondary: "cream face, 1px border, bottom edge ink at 18% so it tints with any reading background"
    ghost:     "no fill; dismiss actions such as Nanti saja"
  sizes:
    pill:    "min-height 48px, 18px label"
    pill-lg: "min-height 56px"
    icon-lg: "48px round"
```

## Motion & Micro-interaction

Motion is gentle, unhurried, and never startling. Nothing flashes, shakes, or loops urgently.

The setting **Gerakan: Tenang / Hidup** (settings page, `lib/motion-preference.ts`) controls all of it. Until the child chooses, it follows `prefers-reduced-motion`. At most one thing on screen moves continuously at a time (the motion budget in DESIGN.md). With *Tenang* there are no idle loops, transitions change opacity only, and Cil shows a still pose per state.

```yaml
motion:
  press:
    duration: 120ms
    timingFunction: ease-out
  sheet:
    type: spring
    stiffness: 260
    damping: 30                  # swipe down to close; fades in with Gerakan: Tenang
  cil-pose:
    type: spring
    stiffness: 260
    damping: 18
  landing-hero:
    intro: "once, about 1.7s: sun (spring 0.6s), Cil (spring 0.65s), ears, one blink, one wave"
    tiles: "drift up to 12px over 7 to 9.5s; stop off screen, with the pause button and with calm motion"
    reaction: "ear wiggle 0.6s and a big smile 0.7s; calm motion: smile only"
  landing-reveal:
    note: "content is visible without JavaScript; the reveal only adds motion after hydration"
```

## Cil

An original kancil, drawn flat and front-on as a head-and-shoulders bust: a round head, two tall leaf-shaped ears angled outward with cream inner ears, big dark eyes with two cream highlights, a small cream muzzle with a dark nose, a simple smile and soft peach cheeks. The rounded shoulders and cream chest are cut off by the bottom edge, so Cil sits on whatever edge holds it (the dock button, the greeting card). The hooves stay hidden below that edge and only rise for cheer and wave.

```yaml
cil:
  colors:
    coat: "#C8875A"
    cream: "#F6E7D2"
    ink: "#1F2933"
    cheeks: "#F2A9A0"
    sparkles: "#FFC83D"
  sizes:
    sm: 40px     # reading dock
    md: 96px     # home greeting, practice sheet
    lg: 180px    # completion; the landing page scales it up to 320px
  states:
    idle: "blinks every 4–6s, shoulders breathe very subtly (1.2% over 4.5s)"
    listening: "one ear perks up, the other tilts toward the mic, eyes look down"
    thinking: "eyes look up-right, three dots beside the head"
    cheer: "^ ^ eyes, open smile, ears bounce once, sparkles, hooves rise briefly"
    encourage: "head tilts 8°, brows raised, gentle smile"
    wave: "one hoof rises from the bottom edge and waves twice"
  look: "left | right | center: eyes only, toward the content Cil sits next to"
  still: "holds the pose, no blink or breathing; always on in the reading dock (listening)"
  with-book: "the whole sitting Cil with a small book: components/landing/cil-with-book.tsx, landing only"
  once: "plays the pose once, then holds it; no blink, breathing or looping dots; used on the landing page and in the practice card"
```

Every state at every size is on the `/cil` showcase page.

## Voice & Content Strategy

All UI copy is written in warm, encouraging **Bahasa Indonesia** suited for 7–12 year olds:

- **Tone of voice:** Calm, patient, and encouraging, like a gentle older sibling or reading buddy. Never scold, rush, or grade.
- **Capitalisation:** Sentence case for headings, buttons, and prompts (`Dengar contoh`, `Dengar pelan`, `Giliranmu`).
- **Action labels:** Short, friendly verbs that keep the same name through the flow (`Dengar contoh`, `Mulai baca`, `Selesai baca`, `Latih kata`, `Ucapkan katanya`, `Dengar pelan`).
- **Feedback:** Neutral and supportive. Celebrate effort with warm words (`Sudah pas!`, `Hampir! Dengar sekali lagi`) rather than scores, red/green indicators, or timers.

Any promise about voice recordings must match [Promises the backend must keep](../DESIGN.md#promises-the-backend-must-keep): audio is processed and never stored.

## Components

Components are React (Next.js) built on shadcn/ui primitives (Base UI) in `components/ui/`, rethemed to the tokens above. Screens are composed from them in `components/temanbaca/`.

- **Button** → `components/ui/button.tsx` (`buttonVariants`, `buttonClass`): variants and sizes above.
- **Card** → `components/ui/card.tsx`: `Card` (`size` default 24px or `sm` 16px), `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`.
- **Badge** → `components/ui/badge.tsx`: "Baru", "Mode demo". Results from mock data use `components/temanbaca/demo-note.tsx`: a quiet (secondary) badge plus one sentence.
- **Sheet** → `components/ui/sheet.tsx`, wrapped by `components/temanbaca/bottom-sheet.tsx` (focus kept inside, Escape and swipe down close it).
- **Toggle group** → `components/ui/toggle-group.tsx`: level chips, option groups (letter spacing, background, Gerakan), background picker.
- **Switch** → `components/ui/switch.tsx`: Mode demo.
- **Slider** → `components/ui/slider.tsx`: Ukuran huruf.
- **Cil** → `components/temanbaca/cil.tsx`.
- **Icons**: lucide only, one 1.75px stroke everywhere; no emoji as icons.
