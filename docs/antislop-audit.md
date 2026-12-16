# antislop audit: TemanBaca app and landing page

- **Date:** 2026-12-14
- **Updated:** 2026-12-15, after the approved fixes. See [Re-audit](#re-audit-2026-12-15) and the
  [landing audit](#landing-audit-2026-12-15).
- **Mode:** antislop `after` (the audit itself changed nothing). Rules: antislop 4.1.1 core plus the ui, copywriting,
  human, layoutmobile and code skills, measured against [DESIGN.md](../DESIGN.md).
- **Scope:** everything a person sees or uses: `app/`, `components/`, `lib/` (copy, API mock, tokens),
  `app/globals.css`, `public/sw.js`, and `docs/design-system.md` as the token spec.
- **File location:** saved here at the owner's request, instead of antislop's default
  `anti-slop/audit-001-2026-12-14.md`.

## How this was checked

- Every component and screen file was read. Contrast was computed with the antislop contrast checker, not
  estimated.
- Findings 16, 18, 19 and 24 were confirmed in a running app (`pnpm dev`, Chromium at 360 x 780): computed
  styles after keyboard Tab, and measured word and card widths.
- Everything else is from reading the code. Findings 26 and 27 are by calculation and need a check on a real
  device or width. A full click-through of every control (R-35) was **not** done for this audit.

## Severity

| Severity | Meaning |
| --- | --- |
| **HIGH** | Breaks a DESIGN.md non-negotiable or an antislop Hard Gate rule. |
| **MEDIUM** | Breaks a DESIGN.md principle or an antislop Purpose-Gate rule, or a Hard Gate case that something else on screen already covers. |
| **LOW** | Consistency, polish, or an antislop Quality Lock. |

## Top 10

Ranked by how much each one affects a child using the app.

| # | Finding | Severity |
| --- | --- | --- |
| 30 | Results are a mock but are shown as if the child's reading was checked | HIGH |
| 24 | Long words run out of the reading card on a 360px phone | HIGH |
| 16 | Chips (level, letter spacing, background) show no focus at all | HIGH |
| 17 | The Mode demo switch shows no focus | HIGH |
| 18 | Button focus is a faint ring (3:1 or less), not the 3px ink outline | HIGH |
| 1 | The record button pulses forever right under the passage | HIGH |
| 2 | Cil breathes and blinks in the reading dock while the child reads | HIGH |
| 3 | Green confetti at the moment of success | HIGH |
| 31 | Lexend comes from Google Fonts by CSS `@import` | HIGH |
| 20 | The record button says "Berhenti" but is named "Selesai baca" | HIGH |

## Findings

### UI

**1. The record button pulses forever under the passage.** HIGH
- **Status: fixed, 2026-12-15.** The idle pulse and the ripples while recording are both gone; the button does not move.
- File: `components/temanbaca/reading-dock.tsx:163-164`
- Rule: DESIGN.md non-negotiable 7, motion principles ("loops only while something real is happening"); R-19, R-39.
- Why: while the child reads, the idle mic button scales 1 to 1.04 every 2 seconds without end, in the dock right
  below the passage. That is peripheral motion during reading, with no pause control.
- Fix: keep the button still when idle. Draw attention once (a single pulse when the screen opens), or not at
  all; the ripples while recording are fine because they mark a real state.

**2. Cil breathes and blinks in the reading dock while the passage is on screen.** HIGH
- **Status: fixed, 2026-12-15.** Cil holds the still `listening` pose on the whole reading screen. Elsewhere the breathing is down to 1.2% over 4.5s.
- Files: `components/temanbaca/cil.tsx:153,172-173`, used from `components/temanbaca/reading-dock.tsx:113`
- Rule: DESIGN.md non-negotiable 7 and the Cil table ("holds still while a passage is on screen"); R-39.
- Why: `idle` loops a 3.2s breathing scale and a blink every 4 to 6 seconds forever, next to the text.
- Fix: add a `still` prop (or a `calm` idle) to `Cil` and use it in the reading dock and on the result screen.
  Keep breathing and blinking for home and the landing page.

**3. Green confetti at the moment of success.** HIGH
- **Status: fixed, 2026-12-15.** The round pieces are now the darker sun yellow (`primary-pressed`).
- File: `components/temanbaca/confetti.tsx:34`
- Rule: DESIGN.md non-negotiable 2 (no green near a success moment); `docs/design-system.md` says leaf is
  "decorative blobs only, never feedback".
- Why: half the confetti pieces are `bg-leaf` (#8BC34A) and fire exactly when the child finishes. Green at that
  moment reads as "green means right".
- Fix: use primary yellow, Cil's coat (#C8875A) or practice-soft for the round pieces.

**4. Reading and result screens slide in, and the illustration flies above the passage.** MEDIUM
- Status: open.
- Files: `components/temanbaca/app.tsx:139-145`, `components/temanbaca/reading-screen.tsx:177`,
  `components/temanbaca/result-screen.tsx:161`
- Rule: DESIGN.md non-negotiable 7 ("screens that show a passage enter with a fade only"); R-19.
- Why: every page enters with `y: 12` plus a fade, which moves the passage text itself, and the passage
  illustration uses a shared `layoutId` that flies from the home card into place above the text. Both are short
  (about 250ms) and are skipped under reduced motion, so this is MEDIUM, but it breaks the written rule.
- Fix: fade only (no `y`) for the reading, result and completion screens. Drop the `layoutId` on the reading and
  result illustrations, or keep it only on home.

**5. The landing hero moves forever without a pause control.** HIGH
- **Status: fixed, 2026-12-15.** The blobs are still and the demo plays once, then stops on the finished frame. There is no *Putar lagi* button.
- Files: `components/landing/hero.tsx:18-27`, `components/landing/phone-mockup.tsx:41-59`
- Rule: R-39 (anything moving longer than 5 seconds has a pause control), R-19.
- Why: two blobs drift on 20s and 24s loops, and the phone mockup replays its practice demo about every 6
  seconds, switching Cil's state each time. Reduced motion stops it, but nobody else can.
- Fix: keep the blobs still. Play the mockup cycle once or twice, then stop on the finished frame with a
  *Putar lagi* button.

**6. The landing header uses a backdrop blur.** MEDIUM
- **Status: fixed, 2026-12-15 (landing rework).** The header is solid.
- File: `components/landing/landing-header.tsx:17`
- Rule: DESIGN.md "Shape, depth and texture" and `docs/design-system.md` ("Don't use glassmorphism, backdrop
  blurs"); R-10.
- Why: `bg-background/90 backdrop-blur` is the one glass surface in the product, against our own direction.
- Fix: a solid `bg-background` header with the existing bottom border.

**7. The privacy badge is a check on a green circle.** MEDIUM
- **Status: fixed, 2026-12-15 (landing rework).** The privacy section and its badge are gone; privacy is now a plain
  sentence under *Aman untuk anak*.
- File: `components/landing/privacy-section.tsx:17`
- Rule: DESIGN.md "What we never do" (green ticks); R-31.
- Why: `ShieldCheck` on `bg-leaf` looks like the green tick we ban, even on the adults' page.
- Fix: put the icon on `bg-primary` or `bg-secondary`.

**8. The completion chips take up to about 2.7 seconds to arrive.** MEDIUM
- **Status: fixed, 2026-12-15.** The stagger shrinks as the list grows. With 12 words the whole celebration ends within 1.5s.
- File: `components/temanbaca/completion-screen.tsx:60-62`
- Rule: DESIGN.md motion principles (a sequence finishes within 1.5s); R-19.
- Why: each practised word flies in from an orbit for 0.9s after a 0.4s delay plus 0.15s per word. With ten
  words the last one lands at about 2.65s, and the buttons below wait under moving content.
- Fix: cap the stagger so the whole set lands within 1.5s (for example 0.05s per word, 0.5s each), or fade in.

**9. The level filter has no empty state.** LOW
- Status: open.
- File: `components/temanbaca/home-screen.tsx:98-111`
- Rule: R-27.
- Why: if a level has no passages, the list is just blank. The mock data has passages at every level today,
  but real content may not.
- Fix: when `visiblePassages` is empty, show one line and a way back: *Belum ada bacaan di tingkat ini.* with a
  *Lihat semua* chip.

### Copy

**10. An em dash in the Indonesian hero subtitle.** HIGH
- **Status: fixed, 2026-12-15.** Now *Dengarkan, baca, lalu latih kata yang sulit, dalam bahasa Indonesia.*
- File: `lib/landing-copy.ts:19`
- Rule: R-02.
- Why: the subtitle joins *latih kata yang sulit* and *dalam bahasa Indonesia* with an em dash (U+2014). The
  English version already uses a comma.
- Fix: *Dengarkan, baca, lalu latih kata yang sulit, dalam bahasa Indonesia.*

**11. The waiting screen says the app is still listening after the child has stopped.** LOW
- Status: open.
- File: `components/temanbaca/listening-card.tsx:24`
- Rule: DESIGN.md voice ("honest"); R-38.
- Why: *TemanBaca sedang mendengarkan bacaanmu…* shows after recording ends, while results are prepared. Cil,
  who has a `thinking` state for exactly this moment, is missing.
- Fix: show Cil `thinking` with *Sebentar, Cil menyiapkan kata latihanmu.*

**12. The privacy promises will stop being true once audio goes to the server.** MEDIUM
- Status: partly fixed, 2026-12-15 (landing rework). The landing page now says *Di versi ini, rekaman tetap di perangkat
  dan tidak dikirim ke mana pun*. It is true today and must change together with the real API. The onboarding line is still open.
- Files: `lib/landing-copy.ts:93,159,193`, `components/temanbaca/onboarding-steps.tsx:84`
- Rule: R-36, C-5; DESIGN.md "What we never do" (a privacy promise the code does not keep).
- Why: *Rekaman hanya dipakai untuk latihan di layarmu* and *Read it out loud while your voice stays on your
  device* are true today only because the analysis is a mock (finding 30). When `POST /analyze` uploads the
  recording, they become false.
- Fix: rewrite them in the same change that wires the real API, to say what will be true then (for example:
  the recording is sent once for checking, not stored, and deleted right after).

**13. The microphone help says "Klik" and packs three steps into one sentence.** LOW
- Status: open.
- File: `components/temanbaca/microphone-notice.tsx:19`
- Rule: DESIGN.md voice (short sentences, touch words).
- Fix: *Ketuk ikon gembok di atas. Pilih Mikrofon, lalu Izinkan. Setelah itu, tekan Mulai baca lagi.*

**14. Team placeholders on the public landing page.** LOW
- Status: open.
- File: `lib/landing-copy.ts:102,202`
- Rule: R-23, R-38 (an honest placeholder is allowed, but must not ship).
- Fix: fill in the real names before the landing page is shared.

**15. An em dash in the design-system title.** LOW
- Status: open.
- File: `docs/design-system.md:2`
- Rule: R-02.
- Fix: *TemanBaca: Calm Dyslexia Reading System*.

### Accessibility

**16. Chips show no focus at all.** HIGH
- **Status: fixed, 2026-12-15.** `outline-none` removed; the 3px ink outline shows.
- File: `components/ui/toggle.tsx:13` (used by `level-chips.tsx`, `option-group.tsx`, `onboarding-screen.tsx`)
- Rule: R-32.
- Why: the chip classes include `outline-none`. In Tailwind 4.3.3 that compiles to `outline-style: none` in the
  utilities layer, which beats the 3px ink outline in `@layer base`, and nothing replaces it.
- Evidence: Tab onto the *Semua* chip on home gives `outline-style: none`, `box-shadow: none`, with
  `:focus-visible` true.
- Fix: remove `outline-none` (and the unused `focus-visible:outline-offset-4`) from `toggleVariants`, so the
  global outline shows.

**17. The Mode demo switch shows no focus.** HIGH
- **Status: fixed, 2026-12-15.** `outline-none` removed; the 3px ink outline shows.
- File: `components/ui/switch.tsx:16`
- Rule: R-32.
- Why: same `outline-none` with no replacement (by code inspection; same classes as finding 16).
- Fix: remove `outline-none`.

**18. Button focus is a faint ring, not the documented 3px ink outline.** HIGH
- **Status: fixed, 2026-12-15.** The faint ring is gone; the 3px ink outline shows.
- File: `components/ui/button.tsx:20`
- Rule: R-32, non-text contrast; DESIGN.md components ("3px ink, on every reading background").
- Why: the base classes `outline-none focus-visible:ring-3 focus-visible:ring-ring/50` replace the outline with
  ink at 50% opacity: 3.06:1 on white, 3.01:1 on cream and 2.96:1 on Abu muda, which fails 3:1. The
  `focus-visible:outline-offset-4` class on about 40 buttons across the app has no effect.
- Evidence: Tab onto *Lihat* gives `outline-style: none` and a 3px box-shadow ring in `oklab(... / 0.5)`.
- Fix: drop `outline-none` and the `ring-3 ring-ring/50` pair from `buttonVariants`, and let the global 3px ink
  outline (offset 3 to 4px) do the job everywhere.

**19. No pointer cursor anywhere.** HIGH
- **Status: fixed, 2026-12-15.** One base rule in `app/globals.css`; disabled controls show `not-allowed`.
- File: `app/globals.css:65-79` (base layer)
- Rule: R-39.
- Why: Tailwind 4's preflight sets buttons to `cursor: default` and the codebase never sets `cursor: pointer`.
- Evidence: computed `cursor: default` on the *Aa* button and on a level chip.
- Fix: one base rule for enabled `button`, `[role="button"]`, `a[href]`, `summary`, `label[for]`, slider thumbs
  and switches, plus `cursor: not-allowed` for disabled controls. Disabled buttons also use
  `pointer-events-none`, which hides that cursor, so drop it in favour of the `disabled` attribute.

**20. The record button says "Berhenti" but its name is "Selesai baca".** HIGH
- **Status: fixed, 2026-12-15.** The visible label is *Selesai baca*, from the same string as the accessible name.
- File: `components/temanbaca/reading-dock.tsx:162,186`
- Rule: R-39 (the accessible name matches the visible word); DESIGN.md voice (same name for the same action).
- Why: while recording, the label under the button reads *Berhenti* and the `aria-label` reads *Selesai baca*.
  Voice-control users saying what they see miss, and the flow's own action name is *Selesai baca*.
- Fix: show *Selesai baca* under the button while recording.

**21. The practice-word dots mark the current word by colour only.** MEDIUM
- Status: open.
- File: `components/temanbaca/practice-sheet.tsx:360-363`
- Rule: R-39 (states never by colour alone), non-text contrast.
- Why: the current dot is ink and the others are `bg-muted`, which is 1.21:1 on the white sheet, so the other
  dots are close to invisible. The text *Kata 2 dari 3* above already says where the child is, so this is MEDIUM.
- Fix: make the current dot a wider pill, and give the other dots an ink outline.

**22. The "Bantu aku" bubble does not close with Escape and does not take focus.** LOW
- Status: open.
- File: `components/temanbaca/reading-dock.tsx:95-115`
- Rule: R-32.
- Fix: close on Escape and on a tap outside, and move focus to *Bantu aku* when it opens.

**23. `/app` has the same `<title>` as the landing page.** LOW
- Status: open.
- Files: `app/layout.tsx:6`, `app/app/page.tsx`
- Rule: R-39 (unique title).
- Fix: export `metadata` from `app/app/page.tsx` with its own title, for example *Latihan membaca, TemanBaca*.

### Mobile layout

**24. Long words run out of the reading card on a 360px phone.** HIGH
- **Status: fixed, 2026-12-15.** A word that does not fit moves to its own line and breaks only between syllables. The same breaks are used in the word cards and the practice card title, which also overflowed. Card padding was not changed.
- Files: `components/temanbaca/passage-text.tsx:53`, `lib/reading-preferences.ts`
- Rule: R-03; DESIGN.md non-negotiable 5.
- Why: at the default 26px and 0.12em, *mengembalikannya* (passage *Perpustakaan Desa*) is 300px wide, wider than
  its column. At 34px and 0.20em it is 436px, wider than the screen.
- Evidence: measured in Chromium. *Correction, 2026-12-15:* the first measurement had a 15px desktop scrollbar, so
  the layout was 345px wide, not 360px (paragraph 263px, word ending 12px past the card). At a true 360px the
  paragraph is 278px: the word still overflows its column by 22px, but it ends inside the card's padding.
- Fix: below about 400px, use the compact card padding (16px) on reading cards. For a word that still does not
  fit, insert soft hyphens at syllable boundaries (the API already returns `syllables`), so it breaks as
  *mengemba-likannya*, never mid-syllable. Test every passage at 22 to 34px and all three spacings.

**25. The landing language toggle is 40px tall.** HIGH
- **Status: fixed, 2026-12-15.** ID and EN are 48px tall.
- File: `components/landing/landing-header.tsx:46`
- Rule: R-03 (44px minimum); DESIGN.md (48px).
- Fix: `min-h-12` on the ID and EN buttons.

**26. The reading dock ignores the safe area.** MEDIUM
- Status: open.
- File: `components/temanbaca/reading-dock.tsx:77`
- Rule: R-03 (fixed bars respect safe areas).
- Why: the dock sits `bottom-4` with no `env(safe-area-inset-bottom)`. In the installed iOS app the home
  indicator overlaps its hint line. The practice sheet already handles this. By code inspection, not seen on a
  device.
- Fix: `bottom-[max(1rem,env(safe-area-inset-bottom))]`, and grow the page's bottom padding by the same amount.

**27. The onboarding background cards go three-up at 640px with large text.** MEDIUM
- Status: open.
- File: `components/temanbaca/onboarding-screen.tsx:38`
- Rule: R-03 (two-state layout).
- Why: from 640px, three preview cards share 672px, about 170px each, and each renders the preview sentence at
  the chosen size (up to 34px at 0.12em). Words like *membaca* are then wider than the card. By calculation;
  check at 640 to 760px.
- Fix: one column below `md`, three from `md` up, or stack the previews vertically.

**28. The landing navigation disappears on phones.** LOW
- Status: partly fixed, 2026-12-15 (landing rework). On phones the hero now links straight to the teachers and parents
  section, next to *Mulai membaca*. There is still no menu.
- File: `components/landing/landing-header.tsx:24,55`
- Rule: R-03 (mobile navigation).
- Why: below 768px the section links are hidden with no menu, and below 640px *Coba sekarang* is hidden too. The
  page is short and the hero has the main call to action, so this is LOW.
- Fix: keep *Coba sekarang* visible at every width, as a smaller pill.

**29. Horizontal strips hide their scrollbar and give no hint of more.** LOW
- Status: open.
- Files: `components/temanbaca/result-screen.tsx:133`, `components/temanbaca/sticker-shelf.tsx:25`
- Rule: R-03, C-4.
- Fix: let the next card peek in by 24px or more at every width, or wrap the cards on wide screens.

### Code

**30. Results are a mock but are shown as if the child's reading was checked.** HIGH
- **Status: deferred to build week** (needs the real API). Until then every screen with a mock result shows a
  *Mode demo* label, in every mode.
- Files: `lib/api.ts:93-123`, `components/temanbaca/result-screen.tsx:28-32`,
  `components/temanbaca/practice-sheet.tsx:47-51,111-114`
- Rule: R-38, R-26 (placebo), C-5; DESIGN.md voice ("honest").
- Why: `analyzePassage` never receives the recording: it always marks the passage's three longest words.
  `practiceWord` passes every word on the second try, and re-recording a practised word always shows
  *Sudah pas!*. The screens still say *Bagus! Ada 3 kata untuk dilatih* and *Sebentar, kami cek dulu*, with a
  label only in Mode demo. A teacher or a child sees an invented result as a real one.
- Fix: until the ML endpoint is wired, show a visible *Contoh hasil* (or *Mode demo*) badge on the result screen
  and the practice sheet in every mode. Then replace the mock bodies in `lib/api.ts` with the real calls, sending
  the recording.

**31. Lexend comes from Google Fonts by CSS `@import`.** HIGH
- **Status: fixed, 2026-12-15.** Self-hosted with `next/font`; the service worker no longer needs Google's hosts.
- File: `app/globals.css:1`
- Rule: R-40 (no render-blocking third party); DESIGN.md non-negotiable 4.
- Why: the `@import` blocks rendering on a third-party server and puts the reading typeface on someone else's
  uptime. Offline, the app depends on the service worker having cached Google's files (`public/sw.js`). If they
  are missing, passages render in `system-ui`.
- Fix: load Lexend with `next/font/google` in `app/layout.tsx` (self-hosted at build time) and point
  `--font-sans` at its CSS variable.

**32. The footer GitHub link goes nowhere.** HIGH
- **Status: fixed, 2026-12-15.** Links to the public repository.
- File: `components/landing/landing-footer.tsx:16-17`
- Rule: R-26, R-24.
- Why: `href="#"` with only a code comment; nothing tells a visitor the link is not ready.
- Fix: put in the repository URL, or remove the link until there is one.

**33. Template leftovers in metadata.** LOW
- **Status: partly fixed, 2026-12-15.** The `generator` tag is gone. The package is still named `my-project`.
- Files: `app/layout.tsx:9` (`generator: 'v0.app'`), `package.json:2` (`"name": "my-project"`)
- Rule: C-1.
- Fix: remove `generator`, and name the package `temanbaca`.

**34. Dead dark-mode and error classes in the primitives.** LOW
- Status: open.
- File: `components/ui/button.tsx:20` (also the `dark:` variants in `outline` and `ghost`)
- Rule: C-1; DESIGN.md (no dark theme, no error red).
- Why: `aria-invalid:border-destructive`, `ring-destructive` and `dark:*` classes come from the shadcn template.
  There is no dark theme and no `destructive` token, and *destructive* is a red error pattern we do not use.
- Fix: delete them.

**35. Two stacked comments, the first one stale.** LOW
- Status: open.
- File: `app/globals.css:138-139`
- Rule: antislop-code (comments that add nothing).
- Why: *Haptic-like press feedback for buttons...* sits above the `.press-3d` rule it no longer describes; the
  second comment is the accurate one.
- Fix: delete line 138.

## Delivery Gate (first audit, 2026-12-14)

This is the result before any fix. A full report, as antislop requires for a full `after` audit. FAIL lines point to findings.

### Block 1: Hard Gate

| Rule | Result | Evidence |
| --- | --- | --- |
| R-02 em dash | FAIL | 10, 15 |
| R-03 mobile | FAIL | 24, 25 (also 26, 27) |
| R-17 numbers | PASS | The three landing stats each link to a source (`lib/landing-copy.ts:29-46`) |
| R-18 testimonials | PASS | None on the page |
| R-23 assets | NOT VERIFIED | *Corrected 2026-12-15:* the first version said Cil and the illustrations are owner-made, which was never checked. Team names are marked placeholders (14) |
| R-24 navigation | FAIL | 32 |
| R-25 text contrast | PASS | Ink 9.54:1 on yellow; muted text 5.98:1 on white, 5.59:1 on cream, 5.17 to 5.25:1 on the secondary surface and the other reading backgrounds, 5.07:1 on the bottom of the hero wash |
| R-26 interactive | FAIL | 30, 32 |
| R-27 states | FAIL (minor) | Home has loading and error states; no empty state for a level (9) |
| R-28 FAQ | PASS | No FAQ |
| R-32 keyboard | FAIL | 16, 17, 18 |
| R-33 patch scripts | PASS | None |
| R-34 themes | PASS | Light only, by direction |
| R-35 verified | PARTIAL | App run; four findings measured in the browser; no full click-through |
| R-36 claims | FAIL (pending) | 12 becomes false when the API uploads audio |
| R-37 direction | PASS | DESIGN.md and `docs/design-system.md` |
| R-38 real content | FAIL | 30 |
| R-39 semantics | FAIL | 5, 19, 20 |
| R-40 performance | FAIL | 31 |

### Block 2: Purpose-Gate

| Rule | Result | Evidence |
| --- | --- | --- |
| R-01 gradients | PASS | One soft cream-to-yellow wash on the landing hero only |
| R-04 icons | PASS | Lucide with one stroke width, always labelled; stars only for celebration (DESIGN.md conflict 6) |
| R-06 typography | PASS | Lexend for dyslexia; wide tracking only on reading text (DESIGN.md conflict 4) |
| R-07 background | PASS | Paper grain only on the landing hero, as the picture-book motif |
| R-08 arrows | PASS | Arrows only on back buttons, where they mean "back" |
| R-09 badges | PASS | *Baru* and *Mode demo* mark real states |
| R-10 glass | FAIL | 6 (within antislop's dose cap, but against our direction) |
| R-12 shadow | PASS | One token, cards and floating elements only |
| R-13 glow | PASS | None |
| R-14 cards | PASS | Passage cards are content items, not feature cards |
| R-19 animation | FAIL | 1, 2, 4, 5, 8 |
| R-22 illustrations | PASS | One per passage, each showing that passage's subject (who made them was not checked) |

### Block 3: Liveliness

| Check | Result | Evidence |
| --- | --- | --- |
| Dials declared | PASS | DESIGN.md: app 1 / 1 / 2, landing 2 / 2 / 2 |
| Output matches dials | FAIL | Endless loops (1, 2, 5) go beyond MOTION 2 as DESIGN.md defines it |
| Focal point per screen | PASS | The passage on reading screens; one yellow primary elsewhere |
| Whitespace is structure | PASS | 8px scale, 24 to 32px between groups |
| One deliberate accent | PASS | Yellow for the one action; blue reserved for practice words |
| Identity motif | PASS | Cil, the blue practice underline, cream paper, tactile yellow press |
| Design Read declared | PASS | DESIGN.md opening |

### Block 4: Craftsmanship and Quality Locks

| Check | Result | Evidence |
| --- | --- | --- |
| C-1 intentionality | FAIL (minor) | 33, 34 |
| C-2 functional | FAIL | 30, 32 |
| C-3 content-driven | PASS | Landing sections each answer a real question; *Cara kerja* is the app's real three-step flow |
| C-4 resilience | FAIL | 16 to 18, 24 |
| C-5 evidence | FAIL | 30, pending 12 |
| R-05 layout | PASS | No template shapes; the three steps are the product's real flow |
| R-11 radius | PASS | Radius scale; pills for controls only |
| R-15 CTA | PASS | *Coba sekarang*, *Mulai latihan pertama*, *Lihat cara kerja* name the action |
| R-16 buzzwords | PASS | None |
| R-20 identity | PASS | Swap the name and Cil, the practice underline and the cream page still identify it |
| R-21 dark mode | PASS | Fixed light theme for a stated reason (DESIGN.md conflict 1) |
| R-29 palette | PASS | Cream, ink, yellow; blue is a reserved signal (DESIGN.md conflict 7) |
| R-30 clone | PASS | Not modelled on another product |
| R-31 reasons | PASS | Written in DESIGN.md |

**Gate result: FAIL.** 35 findings: 15 HIGH, 8 MEDIUM and 12 LOW.

## Re-audit, 2026-12-15

The owner approved findings 1, 2, 3, 5, 10, 16, 17, 18, 19, 20, 24, 25, 31 and 32, a motion setting, a still Cil
while reading, and a *Mode demo* label, and then the two new findings 36 and 37. Only those were changed. Line numbers in the findings above are from before
the fixes.

| | HIGH | MEDIUM | LOW | Total |
| --- | --- | --- | --- | --- |
| Fixed, first audit | 14 | 0 | 0 | 14 |
| Deferred to build week (30) | 1 | 0 | 0 | 1 |
| Open from the first audit | 0 | 8 | 12 | 20 |
| New, fixed (36, 37) | 0 | 1 | 1 | 2 |

### How this was checked

Production build (`pnpm build`, then `next start`) in Chromium, with a phone layout that is truly 360px wide.

- **Reading text:** all 9 passages at 22 to 34px and all three spacings (189 combinations). No word leaves its
  column, the page never scrolls sideways, and every break is at a syllable boundary.
- **Click-through in Mode demo:** home, settings, read, result, three words practised, completion. Console: no errors
  or warnings. Requests to other servers: none.
- **Motion:** every style change was recorded. On the reading screen nothing changed for 7 seconds while idle; while
  recording only the five dots changed. With *Tenang*, home and the practice card did not change for 6.5 seconds, and
  the page and the sheet only faded. The hero's last change came 3.5 seconds after loading.
- **Wider screens:** home, reading and landing at 640, 768 and 1280px have no sideways scroll.
- **Karaoke pill:** checked with a stand-in voice, because this browser has no Indonesian voice. The pill covers both
  halves of a broken word.

**Not checked:** a real phone, iOS Safari, a screen reader, and recording with a real microphone (the dots were seen
with the simulated level only). Performance scores were not measured.

### New findings

**36. Some syllables in the mock data look wrong.** MEDIUM
- **Status: fixed by hand, 2026-12-15, and waiting for a teacher's check.** All 70 stored words were checked against
  the syllable rule, and six were changed. The list for the teacher, with the doubtful cases, is
  [suku-kata-untuk-dicek-guru.md](suku-kata-untuk-dicek-guru.md). No splitter was written; that is build-week work.
  The 189 reading-text combinations were run again with the new list: no overflow.
- File: `lib/mock-data.ts` (`SYLLABLES`)
- Why: breaks and syllable tiles now both depend on this list. *mengelilingi* is stored as me-nge-li-ling-i (expected
  me-nge-li-li-ngi), *bernyanyi* as ber-nyan-yi (ber-nya-nyi) and *dongeng* as dong-eng (do-ngeng). These split the
  sounds *ng* and *ny*. *mengembalikannya* (meng-em-) should be checked too.
- Fix: have an Indonesian teacher check the list, and use it as test cases for the rule-based splitter.

**37. The focus outline of the word cards may be cut off at the top.** LOW
- **Status: fixed, 2026-12-15.** Measured at 360px: the outline needs 7px and now has 8px above and below, and at
  least 8px at the sides.
- File: `components/temanbaca/result-screen.tsx` (the sideways list of words)
- Rule: R-32.
- Why: the list scrolls sideways, so it also clips at the top, and the outline needs 7px there.
- Fix: add 8px of top padding to the list.

### Delivery Gate, scoped to the changed files

| Rule | Result | Evidence |
| --- | --- | --- |
| R-02 em dash | PASS | None left in `app/`, `components/`, `lib/` or `hooks/` (15 is in a doc and stays open) |
| R-03 mobile | PASS | 189 passage combinations, dock, sheet and landing header at 360px; language buttons 48px |
| R-24, R-26 links and controls | PASS | The GitHub link answers; *Gerakan* changes the app, is remembered, and resets |
| R-25 contrast | PASS | Hero subtitle over the now still yellow blob: 4.67:1. The demo badge is ink on the warm surface |
| R-32 keyboard | PASS | 3px ink outline measured on a button, a chip and the switch; Escape closes the practice card |
| R-35 verified | PASS | Build, type check and the click-through above |
| R-38 real content | PASS WITH LABEL | Results are still mock (30) and say so on the waiting, result, practice and completion screens |
| R-39 affordances, motion | PASS | Pointer and `not-allowed` cursors measured; label equals accessible name; *Tenang* is the pause control |
| R-40 performance | PASS | No third-party request; the font is served from our own domain |
| R-01, R-19 purpose | PASS | No green at success; loops left: Cil idle (DESIGN.md conflict 3), audio playing, preparing results, loading cards |
| R-09 badges | PASS | *Mode demo* marks a real state, in a quiet colour so it does not look like a button |
| R-15, R-16 copy | PASS | New copy is plain and short; no buzzwords |
| R-31 reasons | PASS | Written in DESIGN.md |

**Scoped result: PASS for the approved fixes.** The whole app still does not pass the full gate, because the open
findings above remain, with 30 the most important.

## Landing audit, 2026-12-15

The landing page was rebuilt in a calm, one-idea-per-section rhythm (antislop `during` mode), then audited again.

Reading this as: a short landing page for teachers and parents of children with dyslexia, in a warm picture-book
style, dial ENERGY 2 / RHYTHM 2 / MOTION 2 (energy curve: 3 of 5).

### Found and fixed in this round

- Header links were 24px tall. Now 48px. (R-03)
- The Indonesian navigation wrapped onto two lines at 1024px. (R-03)
- Underlined words sat about 4px lower than the words beside them, here and on the result screen. Now on one baseline.
- With reduced motion, Cil's eyes still jumped when a word was tapped. Cil now keeps still. (R-39)
- Findings 6 and 7 are fixed; 12 and 28 partly.

### Still open

- **14, team names.** The footer still shows *[nama anggota 1], [nama anggota 2]*. Only the team can fill this in.
- **33, template leftovers in metadata.** Site-wide, not part of this change.
- **38. Three app moments go over the new motion budget.** LOW. **Fixed, 2026-12-15** (see
  [Motion budget](#motion-budget-2026-12-15)). The budget (DESIGN.md) allows one continuously moving
  thing at a time. In the practice card Cil breathes while the sound waves play (`practice-sheet.tsx`), and Cil's dots
  loop next to a spinner while a word is checked. On home, several loading cards shimmer together. Found by reading
  the code. Finding 8 (completion chips, about 2.7 seconds) also goes over the 1.5 second limit in the energy curve.

### Delivery Gate, landing page

Production build in Chromium, at 360, 414, 640, 768, 1024, 1280 and 1600px, in both languages.

| Rule | Result | Evidence |
| --- | --- | --- |
| R-02 em dash | PASS | None in `app/`, `components/`, `lib/` or `hooks/` |
| R-03 mobile | PASS | No sideways scroll at any width; the headline stays on one line; every target is at least 48px |
| R-17, R-18, R-36, R-38 claims | PASS WITH LABEL | The three numbers link to their sources. Voice checking is written as a plan, and the steps carry *Mode demo* |
| R-23 assets | PASS | Cil, a sun disc and a book, drawn in code. Team names are a marked placeholder (14) |
| R-24, R-26 links and controls | PASS | Section links land below the header; every *Mulai membaca* button links to `/app` (the last one was clicked); a tapped word shows its syllables |
| R-25 contrast | PASS | Secondary text on the light yellow is 5.45:1 |
| R-27 states | PASS | The demo has a hint before the first tap and a message when the device has no Indonesian voice |
| R-28 FAQ, R-34 themes | N/A | No FAQ, one theme |
| R-32 keyboard | PASS | Tab reaches every control in visual order with a 3px outline; Enter and Space open the syllables |
| R-33 patch scripts | PASS | None in the repository |
| R-35 verified | PASS | Click-through above, no console errors, no requests to other servers |
| R-37 direction | PASS | DESIGN.md, updated first |
| R-39 affordances, motion | PASS | Pointer cursors. Nothing loops: the last change in the hero is at 2.5 seconds. With reduced motion no element moved while the page loaded, scrolled or played a word |
| R-40 performance | PASS | No images, no third-party requests. Scores not measured |
| R-01, R-07, R-10, R-12, R-13 surface effects | PASS | Flat colours, no gradient, blur or glow. The one shadow marks the selected language |
| R-04, R-22 icons and pictures | PASS | One icon (external link). Every pose is Cil's pose for that moment in the app |
| R-05, R-14 layout | PASS | Three steps, because the owner chose them and the app has them; shown as a path, without numbered circles |
| R-06, R-11, R-29 type, shape, colour | PASS | Lexend; pills only for buttons; cream, ink and yellow, with blue on the two practice words only |
| R-08, R-09 arrows and badges | PASS | No arrows, nothing above the headline; the one badge is *Mode demo* |
| R-15, R-16 copy | PASS | *Mulai membaca* names the action; no buzzwords |
| R-19 motion purpose | PASS | A greeting, a reveal per section, syllables appearing, one cheer at the end |
| R-20, R-30, R-31 identity | PASS | Cil looking over an edge in front of the sun. The rhythm is inspired by Duolingo; the colours, character and words are ours |
| Liveliness | PASS | One focus per section, sides and backgrounds alternate, one yellow button per screen |

**Not checked:** a real phone, iOS Safari, a screen reader, and the real Indonesian voice. This browser has none, so the
demo was tested with a stand-in voice and with no voice at all.

## Colour audit, 2026-12-15

The palette moved to 60/30/10 (DESIGN.md, Colour): cream base, soft yellow and Cil brown as support, action yellow and
practice blue as accents. Same reading and dials as before.

### Found and fixed in this round

- With white gone, the selected language button was cream on near-cream and could not be told apart. Selected states
  are now Cil brown with cream text, in the whole app. (R-25, R-39)
- The ink focus outline would have been 1.27:1 on Cil brown. It is cream on the brown bands. (R-32)
- Passage cards covered the reading background the child had chosen with white. The passage now sits on that colour.
- The tiles inside *Cara membaca* were a box in a box; they are gone. (R-12, R-14)

### Still open

- **The reading screen can open scrolled down.** MEDIUM, not new. Opening a passage from lower on the home page keeps the
  scroll position, so the child may start in the middle of the text (764px down at 360px wide, 365px at 1280px).
- **14, team names**, and the package name in 33.

### Delivery Gate, scoped to the colour change

Production build in Chromium at 360 and 1280px: landing, onboarding, home, settings, reading, result, practice and
completion, with the Krem and Biru muda backgrounds, and Abu muda on the settings page.

| Rule | Result | Evidence |
| --- | --- | --- |
| R-25 contrast | PASS | Every visible text measured against its real background; the lowest is 5.14:1 (4.94:1 on the darkest grain in the hero). Table in DESIGN.md |
| R-29 palette | PASS | Three core colours and one accent; blue is the reserved practice signal. No element has a white background or fill |
| R-01 colour purpose | PASS | One reason per colour, with the exceptions for action yellow listed, in DESIGN.md |
| R-03 mobile | PASS | No sideways scroll on any screen |
| R-05 layout | PASS | Step numbers in circles are the owner's choice (DESIGN.md conflict 8) |
| R-32 keyboard | PASS | 3px outline: ink on light bands, cream on Cil brown (measured on a source link and the footer link) |
| R-35 verified | PASS | Build, type check, and the whole practice flow in Mode demo; no console errors |
| R-02, R-38 copy | PASS | No copy changed; *Mode demo* is still on every screen with sample results |
| Liveliness | PASS | One action-yellow sun, in the hero; one yellow button per screen |

Untouched blocks (outside this edit): N/A.

**Not checked:** a real phone, iOS Safari, and a screen reader.

## Motion budget, 2026-12-15

Findings 8 and 38. Every frame was recorded in Chromium at 360px, with *Hidup* and with *Tenang*, using a stand-in
voice because this browser has no Indonesian one.

| Moment | Before | Now, *Hidup* | Now, *Tenang* |
| --- | --- | --- | --- |
| Home, loading | Six cards shimmer | Six still cards | Same |
| Practice card, idle for 7 seconds | Cil breathes and blinks | Nothing changes | Nothing changes |
| *Dengar pelan* playing | Waves in the button and in the syllable, and Cil breathes | Waves in the button only | The same waves, fading only |
| Checking a word | Spinner and Cil's dots | Spinner only; Cil changes pose once | Cil changes pose, no spinner |
| Completion, 12 words | About 2.95 seconds by its timings | Ends within 1.5 seconds, then still | One fade, done in about 0.7 seconds |

R-19 and R-39: PASS for these screens. The spoken syllable is still marked in yellow, so the child sees which part is
being said without a second animation.

## Landing redesign, 2026-12-16

Reading this as: a landing page for teachers and parents, in a warm picture-book style with calm colour blocking,
ENERGY 2 / RHYTHM 2 / MOTION 2. The owner chose the direction, the Senja colours, the order of the bands, the three step
cards and the drifting tiles.

### Found and fixed in this round

- The drifting tiles move for longer than 5 seconds, so the hero has a pause button. It stops the tiles and Cil's
  blinking, and is hidden when motion is already calm. (R-39)
- Grey text on the Senja band only just passes (4.55:1). All text on coloured bands is ink. (R-25)
- *5 million* broke over two lines at 1024px in English, and at 768px the syllable tiles touched the card edge and the
  safety list was four narrow columns. (R-03)

### Still open

- **The reading screen can open scrolled down**, **14, team names**, and the package name in 33, as before.

### Delivery Gate, landing page

Production build in Chromium at 320, 360, 390, 640, 768, 1024, 1280 and 1440px, in Indonesian and English.

| Rule | Result | Evidence |
| --- | --- | --- |
| R-02 em dash | PASS | None in the landing code, its copy, DESIGN.md or DISCLOSURE.md |
| R-03 mobile | PASS | No sideways scroll at any of the eight widths; every target is at least 48px |
| R-17, R-18, R-36, R-38 honesty | PASS | Three numbers, each with its source link; no testimonials; *Mode demo* note kept; the team names are a visible placeholder |
| R-23 assets | PASS | Cil with a book was asked for and is our own SVG drawing |
| R-24, R-26 links and controls | PASS | Four section links land on their section, three *Mulai membaca* open `/app`, both practice words show their syllables, the language button changes the copy, the pause button stops and restarts the tiles, Cil reacts. Source and GitHub addresses were read, not opened |
| R-25 contrast | PASS | Every text measured against its background in both languages; the lowest is 5.17:1 |
| R-27 states | PASS | The demo shows a hint before a tap, and a sentence when the device has no Indonesian voice |
| R-28, R-34 | N/A | No FAQ; one light theme (conflict 1) |
| R-32 keyboard | PASS | Tab follows the visual order; 3px outline in ink, cream on Cil brown; Enter and Space make Cil react |
| R-33 | PASS | Built in the source files |
| R-35 verified | PASS | Build, type check and every control clicked; no console errors |
| R-37 direction | PASS | DESIGN.md, updated in the same change |
| R-39 semantics and motion | PASS | Cil is a button named *Sapa Cil*, with a spoken status. With reduced motion and with *Tenang* nothing moves, the scene only fades |
| R-40 performance | PASS | No images, video or third-party scripts; no request leaves the site. Core Web Vitals: not measured |
| R-01 colour | PASS | No gradients or glow; one reason per colour in DESIGN.md |
| R-04, R-08, R-09 | PASS | Icons: pause, play and external link. No arrows on buttons, no badge above the headline |
| R-06, R-07, R-10, R-12, R-13 | PASS | Lexend; flat backgrounds, the hero grain is gone; no blur or glow; shadow only on the demo card and the word in step 2 |
| R-14 cards | PASS | Three cards, each with its own colour, picture and Cil |
| R-19 motion | PASS | Introduction about 1.7 seconds, once. Reaction 0.7 seconds. One loop (the tiles), and no animation runs when the hero is off screen |
| R-22 illustration | PASS | Every picture is Cil doing what the section describes |
| Liveliness | PASS | One focus per section; sun, hill and syllable tiles as the motif; yellow buttons as the accent |
| R-05 layout | PASS | Three numbered steps are the owner's choice (conflict 8); every section has its own layout |
| R-11 radius | PASS | Pills for buttons, 36px cards, 20px tiles |
| R-15, R-16 copy | PASS | *Mulai membaca* everywhere; no buzzwords |
| R-20, R-30 identity | PASS | Cil, the sun and Indonesian syllables belong to this product; the two named references gave mood, not layouts or characters |
| R-21 theme | PASS | Light only (conflict 1) |
| R-29 palette | PASS | Three core colours and one accent (conflict 7) |
| R-31 reasons | PASS | In DESIGN.md |

Without JavaScript the hero is complete and still.

**Not checked:** a real phone, iOS Safari, a screen reader, and the real Indonesian voice.

## Safety section, icons and scroll position, 2026-12-16

Same reading and dials as the landing redesign. The owner chose the four promises, their lines and the 2 by 2 grid.

### Fixed in this round

- **The reading screen opened scrolled down** (open since the colour audit). Before: 1050px down at 360px wide and 497px at
  1280px. Now 0 at both, with and without reduced motion.
- **v0's logo** was still the browser tab icon and the iOS icon. Both, and the install icons, are now Cil's head. (R-20)
- **The safety section was a grid of text.** It is now four cards with one line each.

### Still open

- **14, team names**, and the package name in 33.

### Delivery Gate, scoped to the changed parts

Production build in Chromium at 320, 360, 640, 768, 1024, 1280 and 1440px, with English checked at 360, 1024 and 1440px.

| Rule | Result | Evidence |
| --- | --- | --- |
| R-02, R-16 copy | PASS | No em dash, no buzzwords; every line is nine words or fewer |
| R-03 mobile | PASS | No sideways scroll; cards stack on a phone with Cil above them; the button is 48px high |
| R-04 icons | PASS | An ear for the voice checker and a lock for recordings. The other two pictures are from the app itself. No cross and no red |
| R-14 cards | PASS | One shape for four equal promises, so they can be compared at a glance; the owner's choice |
| R-23 assets | PASS | The icons were asked for and use our own drawing of Cil |
| R-25 contrast | PASS | Ink on cream 13.80:1, on the Matahari band 12.09:1, on the Senja circle 11.22:1; the blue line on the circle 3.93:1 (a sign needs 3:1) |
| R-26, R-32 keyboard | PASS | Tab reaches *Selengkapnya*, 3px ink outline, Enter opens and Space closes |
| R-36, R-38 honesty | PASS | *Suara aman* is true in this version, and is now a written requirement for the backend. The details say that the voice checker is not ready, with the *Mode demo* note |
| R-39 semantics and motion | PASS | `aria-expanded` and `aria-controls` on a real button; nothing moves with reduced motion; without JavaScript the details are shown |
| R-35 verified | PASS | Build, type check, no console errors; every icon address answers with the right size, and Chromium reports no install or manifest errors |
| Liveliness | PASS | Cil and the speech bubble stay the focus; the cards are quiet |

Untouched blocks (outside this edit): N/A.

**Not checked:** a real phone, the installed icon on Android or iOS, and a screen reader.
