# Disclosure: work before build week

The hackathon asks teams to build their project substantially during build week (6–12 Feb 2027) and to disclose anything that existed before it. This file lists everything TemanBaca had before 6 Feb 2027, what was built during build week, and which outside tools, models and data we used.

**How to check:** everything committed before build week is tagged [`pre-buildweek`](https://github.com/Ryanfhmi/temanbaca/tree/pre-buildweek). Compare it with the final version here: [`pre-buildweek...main`](https://github.com/Ryanfhmi/temanbaca/compare/pre-buildweek...main).

<!-- TODO before submitting: create the tag on the last commit before 6 Feb 2027 (git tag pre-buildweek <commit> && git push origin pre-buildweek) and check both links. -->

---

## 1. Before build week (Dec 2026 – 5 Feb 2027)

### Planning and research
- Idea, problem research, team plan and pitch outline (internal team documents).
- User research: interviews with teachers and parents. <!-- TODO: number of interviews and dates -->
- Consent form for parents, a recording protocol and a labelling guide for the speech data.

### UI prototype (in this repository, up to tag `pre-buildweek`)
- A clickable front-end prototype in Next.js, TypeScript, Tailwind CSS and shadcn/ui (on Base UI). It includes the landing page, onboarding, home, reading, results, practice, completion and settings screens, and the "Cil" mascot.
- **It used mock data only.** There was no backend, no speech recognition, and no real analysis. `lib/api.ts` returned fake results after fixed delays, and syllables came from `lib/mock-data`. The only network requests were for the app's own static files (such as `/audio/manifest.json`) and the offline service worker. Recorded audio stayed in the browser. The "listen" button used the browser's built-in speech synthesis; in some browsers that voice may come from an online service.
- First generated with v0.app and explored in Google Stitch, then edited with Claude Code. The original v0 version is kept on the branch `v0-original`.
- Accessibility and design fixes from a design audit, December 2026.
- Landing page redesign (colour system, Cil intro animation), December 2026.

### ML exploration (separate notebooks, not part of this repository's code)
- Fase 0 (Dec 2026): checked that a pretrained Indonesian wav2vec2 model runs on our laptop GPU and CPU, and measured latency, VRAM, WER/CER and rough word timestamps from greedy CTC decoding. A small batch script tested which simulated mistakes plain greedy decoding can see.
- Audio used: 5 public clips from Google FLEURS (Indonesian, CC BY 4.0), plus versions where we simulated reading mistakes (inserted pauses, repeated words, changed or extra words in the target text).
- Fase 1 (Dec 2026): our own CTC forced aligner (numpy, with unit tests), per-word features, tested on simulated mistakes and team recordings; latency tests of chunked processing in a local Docker container limited to 2 CPUs.
- Fase 2 (Dec 2026): 15 reading passages and A/B/C miscue scripts (drafted with AI help, pending review by a teacher and the team), a local labelling tool, and labelled recordings from one team member used only for a dry run of the classifier.
- **None of this notebook code is copied into the final app.** Only what we learned, such as which model to use, latency numbers and known problems, informed the build-week code.

### Data collected before build week
<!-- TODO: e.g. "N team recordings (X words), labelled by hand; Y children's recordings with written parental consent, used only as test data" -->

---

## 2. Built during build week (6–12 Feb 2027)

<!-- TODO: replace this plan with what was actually built, with links to commits or PRs. -->
- Backend API (FastAPI): `/health`, `/passages`, `/analyze`, `/practice`.
- Final ML pipeline: audio preprocessing, CTC emissions, free decoding, our own forced alignment, word-level comparison, rule-based syllable splitting.
- Our own per-word classifier (LightGBM) that predicts whether a word needs practice, with a decision threshold tuned for precision.
- Evaluation against an "ASR diff only" baseline on children's recordings: precision, recall, F1 and latency.
- Connecting the front end to the real API: audio upload, results from the backend, and syllables from the backend.
- Deployment of a live demo (hosting decided before build week).
- Two user-testing sessions with children and teachers, and the changes we made because of them.
- Demo video and write-up.

---

## 3. Third-party tools, models and data

| What | Used for | Licence / note |
|---|---|---|
| [Wikidepia/wav2vec2-xls-r-300m-indonesian](https://huggingface.co/Wikidepia/wav2vec2-xls-r-300m-indonesian) | Pretrained Indonesian speech recognition (main) | See model card |
| [indonesian-nlp/wav2vec2-large-xlsr-indonesian](https://huggingface.co/indonesian-nlp/wav2vec2-large-xlsr-indonesian) | Planned comparison model (not run yet) <!-- TODO: update if the comparison model is run --> | See model card |
| [Google FLEURS](https://huggingface.co/datasets/google/fleurs) (id_id) | Exploration audio only | CC BY 4.0 |
| PyTorch, Hugging Face Transformers, librosa, jiwer, LightGBM | ML code | Open source |
| Next.js, React, Tailwind CSS, shadcn/ui, Base UI, Motion, SWR, lucide-react, plus small utility libraries (clsx, tailwind-merge, class-variance-authority, tw-animate-css) | Front end | Open source |
| Lexend font | Reading text | SIL Open Font License |
| v0.app, Google Stitch | UI design exploration and first UI code | AI design tools |
| Claude and Claude Code | Planning, coding help and code review | AI assistant; all code was reviewed and run by the team |

The pretrained speech model is used as-is. Our own contribution is the verification pipeline around it, the per-word features, the classifier, the evaluation and the app.
