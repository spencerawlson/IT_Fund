# Localization — FR / ES (phases 1 + 2A, 2026-12-17)

Spencer's call: French and Spanish markets, including the spoken SOC
introduction and conclusion — speech is translated, not just text.

## Phase 1

- `src/i18n/locales.js` — message catalogue (EN/FR/ES), English fallback.
- `src/i18n/LanguageContext.jsx` — `LanguageProvider`, `useLanguage()`,
  EN|FR|ES `LanguageSwitcher` (desktop sidebar + mobile top bar).
  Choice persists in `localStorage` (`r2c-lang`); first visit follows
  `navigator.language`; `<html lang>` follows the choice.
- Core UI translated: app-shell navigation, search, tutor/account/theme,
  mission briefing screen, mission workspace header actions.
- SOC + missions fully spoken in FR/ES: `src/data/missionsI18n.js`
  carries brief, summary (objectives read in order), closing explain and
  beats for all three curated missions, the generic closing, and the
  closing-scene/hand-off/debrief lines. Every line is pre-rendered in
  its speaker's voice (Cypher Helio, Sentinel Magnus, Patch Ronan) with
  `--language fr-FR` (France French) / `es` and registered in `src/data/briefingAudio.js`
  (`<speaker>-<lang>-<hash>.mp3`). No captions (Spencer, 2026-12-17):
  the voice is the content, so a line without audio is a bug — the
  briefingAudio test pins coverage for every FR/ES scripted line.
- Mission titles/callsigns translate like everything else (Spencer, 2026-12-17: FR « Opération Bouclier brisé », ES « Operación Escudo roto »; see MISSION_TITLES in src/data/missionsI18n.js). Terminal commands
  (`objectives`, `progress`, `hint`, `check`) stay English — they are
  typed commands, and the spoken script says so.

## Phase 2A — remaining core UI (2026-12-17)

- Catalogue grew from 31 to 605 keys, all three locales complete (the
  `locales.test.js` completeness suite pins: same keys, no empty FR/ES,
  placeholder parity, every key referenced in `src` exists, FR/ES are
  not copies of English beyond brand/short strings).
- Translated surfaces: landing/home marketing + footer (incl. the shared
  `SiteFooter` on the public pages), academy dashboard + first-run
  landing, academy catalogue (courses/paths/modules, search, progress,
  prerequisites, status/difficulty badges), concept library, lesson-view
  chrome (sections, practice card, paywall prompt, Read/Slides switch,
  copy-code), labs list (terminal console banner/help/lists/errors,
  Visual Lab gallery filters/categories, lab-hours meter), pricing,
  auth + account settings (subscription, delete account), cookie consent.
- `useLanguage()` also exposes `tn(base, n)` (count strings,
  `<base>.one`/`.other`; French treats 0 and 1 as singular),
  `tOr(key, fallback)` for catalogue-data values (difficulty/level) and
  `locale` for Intl number/date formatting (`fr-FR` / `es` / `en-CA`).
- The EN|FR|ES switcher also appears on the landing and pricing headers
  and the labs launcher, so a first-time visitor can switch before
  entering the app shell.
- Still English by design until the content phase: lesson bodies,
  course/module/lesson titles and summaries, lab titles/descriptions,
  Visual Lab subject titles/blurbs, SEO titles/descriptions, brand and
  certification names, and typed terminal commands.

## Phase 2 — lessons (planned)

1. Lesson bodies: translate track by track, Security+ first (the wedge),
   then CISSP. Content pipeline: authoring sources in
   `src/data/academy/` + exporter; premium bodies come from the entitled
   content API, so the API needs a `lang` parameter and per-language
   bodies — never bundle premium translations into the public bundle.
2. Lesson videos: re-render narration per language (verbatim script =
   translated lesson text), separate R2 objects per language, player
   picks by UI language.
3. Flashcards/exams: same content-API route; keep card UUIDs shared
   across languages so progress carries over.
4. SEO: `/fr` and `/es` prerendered routes with hreflang (landing
   copy is translated as of phase 2A); pricing in CAD stays.
5. Ask Cypher dynamic voice: pass language to the backend voice route.
6. Native-speaker QA pass for ES before marketing spend; FR is France French (fr-FR) in text and voice;
   reviewed by Spencer (fluent).

## Phase 2C — glossary, QA, video queue (2026-12-17)

- `docs/LOCALIZATION-GLOSSARY.md` — FR-FR/ES cybersecurity terminology,
  do-not-translate list, native voice casting (Cypher/Sentinel/Patch +
  lesson narrator), pronunciation notes.
- `docs/LOCALIZATION-QA.md` + `scripts/locale-qa.mjs` — human checklist
  and the automated gate (missing/extra keys, placeholder mismatch,
  untranslated strings, mission parity).
- `docs/LOCALIZATION-VIDEO-QUEUE.md` + `docs/localization-video-queue.json`
  — FR/ES lesson video render queue, Security+ first, verbatim script,
  R2 paths, 3 renders/day.

## Adding a string

Add the key to all three catalogues in `locales.js`, use `t('key')`.
For a new spoken line: add text to `missionsI18n.js`, render it in the
speaker's voice, register it in `briefingAudio.js` — the coverage test
fails until the audio exists.

## Phase 2 — lessons: Security+ + CISSP complete (2026-12-17)

Lesson-body mechanism is live. Security+ is fully translated fr-FR + es
(9/9) and CISSP is fully translated fr-FR + es (19/19: cissp-mindset,
cissp-d1, cissp-d1b..cissp-d8, cissp-cap-d1..cissp-cap-d8).
LESSON_I18N_QUEUE is empty (pinned by test). Commands and code stay
English; illustrative record labels are translated.

- Authoring: `src/data/catalog/lessons/i18n/<track>.<lang>.js`, registered
  in `src/data/catalog/lessonContentI18n.js` (authoring-only, like
  `lessonContent.js` — the app never imports it). Structure is strictly
  parallel to English: same sections, paragraphs, stacks, examples,
  cheat-sheet rows and further-reading URLs (`src/i18n/lessonI18n.test.js`
  pins parity, so a translation can never silently drop a paragraph).
- Exporter (`scripts/export-content.mjs`): full translated bodies go to
  `backend/data/content.json` under `lessonsI18n` (slides derived from the
  translated body, localized Overview title); the public bundle gets only
  the FREE lessons' translated bodies (`freeLessonContentI18n`) plus
  translated public excerpts (`lessonExcerptsI18n`, overview first
  paragraph — same decision (b) as English). Premium translations never
  enter the public bundle (canary test in `scripts/export-content.test.js`).
- API: `GET /content/lesson/{id}?lang=fr|es` serves the translated body
  behind the same entitlement gate; untranslated lessons (and unknown
  lang values) serve English and report `"lang": "en"` — the response
  always names the language actually served. Cypher notes are not
  translated yet; the English note rides along.
- Frontend: `getLessonContent(id, lang)` / `getFreeLessonContentSync(id,
  lang)` in `src/lib/content.js` (cache keyed by language);
  `LessonView` follows the UI language, localizes section headings, uses
  the translated paywall excerpt, and shows a "not translated yet" note
  when the served language differs from the UI language.
- Translated now (fr + es, complete bodies): all 9 Security+ lessons
  (`sec-concepts` free + 8 premium) and all 19 CISSP lessons
  (`cissp-mindset` + domains 1–8, all premium/API-only, +
  capstones `cissp-cap-d1`..`cissp-cap-d8`).
- Not yet: lesson titles/summaries in the catalogue, flashcard/exam/lab
  translations (mechanism below, overlays empty), Cypher notes, lesson
  videos, marketing/SEO routes — later phase-2 items above, unchanged.

CISSP queue: empty — 0 lessons remaining per language; `LESSON_I18N_QUEUE` is `[]`.

## Phase 2 — labs + flashcards/exams mechanism (2026-12-17)

Mechanism only: no card or lab translations yet (every overlay below is
empty, so decks/exams/labs serve English and report it). Two rules govern
both surfaces, extending the lesson contract (English fallback always
reported, never a silent mix):

1. **Shared-UUID rule.** A card's identity is its UUID; progress
   (Leitner box, mastery, review queue) is keyed by it. A translation is
   an overlay on the same UUID — never a new card, never a new UUID,
   never a bumped `rev` for translation alone — so switching language
   mid-deck keeps progress untouched. Same for puzzles, and for labs
   (lab id + objective id).
2. **Premium-bundle rule.** Translated premium card bodies obey the
   lesson rule: authoring files are read only by the exporter, the
   public bundle gets free decks' translations only, premium
   translations live behind the entitled API. Lab text is server-served
   and stays that way — nothing premium enters the bundle.

### Flashcards + exams

- Authoring: `src/data/academy/i18n/cardsI18n.js` (registry, exporter-only
  — the app must never import it), shape
  `{ fr|es: { '<deck-id>': { title?, summary?, cards: { '<uuid>': {q,a,x,wrong} }, puzzles: { '<uuid>': {prompt?,x?,items?} } } } }`.
  Future per-track files (`<track>.<lang>.js`) spread into the registry.
  Puzzle `items` only for `order` puzzles, in the same correct order;
  answer/tolerance/goal/widget are language-neutral, never duplicated.
- Exporter (`scripts/export-content-lib.mjs`): validates every UUID
  exists in its deck and every `wrong`/`items` array has the English
  length (unknown UUID / wrong length = hard export error); emits
  `cardsI18n`/`puzzlesI18n` (flat by UUID) + `deckI18n` to
  `backend/data/content.json`, and `freeDeckContentI18n` (free decks
  only) + `deckTitlesI18n` (all decks — titles are already public
  structure) to `src/data/content-public.js`. Census reports
  `translatedCards`/`translatedDecks` per language (0/0 today).
- API (`backend/content.py`, `CONTENT_LANGS = ("fr","es")`):
  `GET /content/deck/{id}?lang=fr|es` overlays per-card (+ puzzles +
  deck title/summary) behind the same entitlement gate, and reports
  `lang` (the requested language only when the deck is complete in it,
  else `"en"`) plus `translatedCards`/`cardCount`, so a partial deck is
  visible, never silent. `GET /content/exam/{cert}?lang=fr|es` is
  **all-or-nothing per cert pool**: the whole pool is overlaid before
  `build_exam` (fallback distractors come from other cards' answers, so
  a half-translated pool would mix languages inside one question), and
  until every pool card is translated the full English exam serves with
  `"lang": "en"`.
- Frontend (`src/lib/content.js`): `getDeckContent(deckId, lang)` /
  `getDeckCards(deckId, lang)` / `resolveCards(stubs, lang)` /
  `fetchExam(certId, lang)`, cache keyed per language; free decks read
  `freeDeckContentI18n` from the bundle. Callers still default to
  English — threading `useLanguage().lang` through AcademyPlay /
  LessonPlayer / exam entry points lands with the first translations.

### Labs

- Overlay: `backend/labs/i18n.py` — `LAB_I18N` keyed
  `{ fr|es: { '<lab-id>': { title, description, targets: {hostname: {role}}, objectives: { '<objective-id>': {label, description, hints} } } } }`,
  empty today. `overlay_lab(view, lang)` is **all-or-nothing per lab**
  (a lab is one sitting; partial = English whole, reported).
  `validate_lab_i18n` runs at registry import: unknown lab/objective/
  target ids or a hints-count mismatch fail at startup.
- API: `GET /labs/definitions?lang=fr|es` overlays each lab, adds
  top-level `lang` + per-lab `translated` (true when served in the
  requested language) so the launcher can badge untranslated labs.
  Entitlement is language-blind; definitions are public in every
  language, starting a lab is what is gated.
- Frontend: `labsApi.listDefinitions(lang)` (`src/api/labs.js`); callers
  still default to English until lab translations land.
- Not in this mechanism: validator feedback messages (need an
  interpolation audit + session-pinned lang), shell banners, mission
  written briefing/debrief text (spoken scripts already translated in
  `missionsI18n.js`). Typed commands/prompts/simulated output are never
  translated.

Rollout order: free decks (57 cards) + free labs (`net-vlan-001`,
`py-basics-001`) first, then Security+ decks, then CISSP decks (214
cards; the CISSP exam flips only at pool completeness), labs aligned to
translated lessons, validator messages last.

## Phase 2 — first card/lab content (2026-12-17, stacked on #263)

First translations on the #263 mechanism, fr-FR (`vous`) + neutral es
(`tú`), glossary terms, commands/hostnames/paths/acronyms untranslated:

- **Free decks complete**: `py-basics`, `net-osi`, `cy-linux`,
  `cl-concepts`, `lx-cli` — 57/57 cards + 7/7 puzzles + deck
  titles/summaries per language, authored in
  `src/data/academy/i18n/free-decks.<lang>.js`, keyed by the shared card
  UUIDs (progress/rev untouched). Census: `translatedCards` 57/57,
  `translatedDecks` 5/5. OSI layer names and the mnemonic are localized
  (« Pour Le Réseau, Tout Se Passe Automatiquement » / « Física Enlaza
  Redes, Transporta Sesiones, Presenta Aplicaciones »); order-puzzle
  items match the translated card answers.
- **Security labs complete**: the 14 cybersecurity-category labs
  (including PortBlast, which the console merges into that track) plus
  the two free labs (`net-vlan-001`, `py-basics-001`) — 16 labs, every
  title/description/target role/objective label+description/hint in
  `backend/labs/i18n_data.py`, so each passes the all-or-nothing check
  and serves whole in fr/es. Objective/lab ids unchanged.
- **Language threading landed with the content** (the #263 follow-up):
  AcademyPlay, LessonPlayer (cards/puzzles/warm-ups/slides), LessonView
  deck read, practice-exam starters (`startPracticeExam(lang)` etc. —
  exams still serve English until a cert pool is complete), lab console,
  lab workspace and lab progress all pass `useLanguage().lang`.
- **Remaining**: 217/222 decks (3,172/3,229 cards, 69/76 puzzles) —
  next Security+ decks (9 decks, 124 cards, 6 puzzles; the Security+
  exam flips only at pool completeness), then CISSP (19 decks, 214
  cards, 5 puzzles); 45/61 labs; validator messages last. Untranslated
  content keeps serving English and reporting it (`lang: "en"`,
  per-lab `translated: false`).

## English-leakage chrome pass (2026-12-17)

Chrome/framing only — no content translation. The rule for every surface
below: **only typed commands and code stay English** (plus
brand/certification names, hostnames, IPs, paths, acronyms, device IDs,
operation callsigns, and the robot names Cypher/Sentinel/Patch). French
is France French (fr-FR, `vous`); Spanish is neutral (`tú`).

- **Missions/SOC**: story-topology device/segment labels, story beats,
  BLOCKED/ALLOWED state and legend; SOC signs, equipment subtitles,
  parts-bin and printer labels, vision-wall/screen labels (sign text
  shrink-to-fits its plate; object names/geometry unchanged, language
  switch rebuilds the scene); mission workspace/briefing/closing/
  report/firewall/voice chrome and every browser-generated console
  line (meta-command prose localizes, the typed commands themselves —
  `objectives`, `hint`, `check`, `complete`, `attest`, `lab reset`… —
  stay English, as do IOS rule lines in the firewall console). The
  mission hand-off speaks and shows the localized closing line.
  SOC intro/conclusion stay voice-only, no captions.
- **Exams**: start/running/report chrome on all three exam pages,
  domain labels (CISSP, Security+, AWS SAA, CySA+, AWS Security) and
  cert blurbs, navigator/flag/announcer aria text, previous-attempt
  dates in the UI locale; CISSP roadmap domain-readiness labels.
- **Labs**: workspace/progress/practice/challenge/launcher chrome,
  terminal meta-command prose, topology-builder, lab guide, Break It,
  WebGL fallback, document/SEO titles on those surfaces.
- **Academy**: play/flashcards/quiz chrome, lesson player, feedback
  praise, steps, widgets (bit/CIDR/hash readouts, localized hash seed),
  slide carousel/diagram chrome, badges (title + description),
  celebration chrome.
- **Tutor**: panel/chat/slide-explain chrome, preset labels and preset
  question templates, starter questions; every tutor request now
  carries `lang` (the backend already answers in fr-FR/ES when told).
- **Video titles**: all 15 lesson videos have EN/FR/ES title + blurb in
  the catalogue (`video.<id>.title/.blurb`). The player stays a bare
  YouTube-style player — no visible heading/title/blurb; the localized
  title is the accessible name (section aria-label, play-button
  aria-label, video `title` attribute).

### Remaining leaks (content phase, by design)

- Lesson bodies beyond the translated set above; course/module/lesson/
  deck titles and summaries except existing content overlays; Cypher
  notes.
- Flashcard/exam question bodies, answers, explanations beyond the
  translated decks; challenge prompts/options/explanations.
- Lab titles/descriptions/objectives/hints beyond the 16 translated
  labs; backend validator messages and server error `detail` strings;
  simulated terminal/tool output from the backend.
- Visual Lab subject titles/blurbs and detailed simulator explanations
  (e.g. PacketBuilder, PacketJourney, most `src/components/three/*3D.jsx`
  blueprint/part labels); scenario labels passed into Break It.
- Roadmap/catalogue content (ROADMAP step descriptions/milestones,
  exam-facts list), guides/marketing/SEO body copy not already
  localized, milestone celebration titles/subtitles generated in
  `src/lib/milestones.js`.
- Dynamic tutor answers are backend/model output (language follows the
  `lang` now sent with every request); dead legacy session components
  (`FlashcardSession`, `QuizSession`, `StudySheet`) and admin surfaces
  were left untouched.

## Phase 2 — second card/lab content: Security+ decks + cloud labs (2026-12-17)

- **Security+ decks complete**: all nine decks (`sec-concepts` …
  `sec-ai-apps`) — 124/124 cards + 6/6 puzzles + deck titles/summaries
  per language, authored in `src/data/academy/i18n/security.<lang>.js`,
  keyed by the shared card/puzzle UUIDs (progress/rev untouched).
  Census: `translatedCards` 181/181 (57 free + 124 Security+),
  `translatedDecks` 14/14. Every Security+ deck now serves whole in
  fr/es behind the same entitlement gate; only the translated deck
  titles/summaries join the public bundle (already-public structure),
  card bodies stay behind the entitled API. The Security+ **exam still
  serves English**: the secplus cert pool also spans cyber-track decks
  (all-or-nothing per pool), so it flips only when those are translated
  too.
- **Cloud labs complete**: the four cloud-category labs
  (`cloud-aws-audit-001`, `cloud-terraform-001`, `aws-cli-001`,
  `aws-iam-001`) — every title/description/target role/objective
  label+description/hint in `backend/labs/i18n_data.py` (26 objectives,
  44 hints per language), so each passes the all-or-nothing check and
  serves whole in fr/es. Commands, hostnames, paths and ARNs stay
  English. Lab total: 20/61 translated.
- **Remaining**: 208/222 decks (3,048/3,229 cards, 63/76 puzzles) —
  next CISSP decks (19 decks, 214 cards, 5 puzzles; the CISSP exam
  flips only at pool completeness), then the remaining tracks;
  41/61 labs (networking 17, devops 10, linux 9, python 5);
  validator messages last. Untranslated content keeps serving English
  and reporting it (`lang: "en"`, per-lab `translated: false`).

## English-leakage batch 2 — visual catalogue, legal, celebrations (2026-12-17)

Base: fresh `main` (not stacked). Catalogue grew 1,403 → 1,583 keys/locale (180 new keys; rebased onto the Security+ video merge before push).
Rule unchanged: only typed commands/code/callsigns (plus brand/certification
and provider names, hostnames, paths, acronyms) stay English. French is
France French (fr-FR, `vous`); Spanish is neutral (`tú`).

- **Visual Lab catalogue**: all 43 gallery subjects now have
  `visual.subject.<id>.label` + `.blurb` in EN/FR/ES, rendered in the
  gallery cards, the stage heading/blurb, and the LabGuide "what am I
  looking at" card. The stored English `SUBJECTS` label/blurb remains the
  fallback for non-gallery deep-link ids. Simulator titles read
  "Simulateur de… / Simulador de…" (not a literal "Blueprint" swap).
- **Legal/contact**: Privacy, Terms and Contact are fully localized
  (headings, bodies, SEO title/description, header Labs/Sign-in) and now
  carry the EN|FR|ES switcher like Landing/Pricing. Prices, provider
  names (Stripe, Apple, Plausible, Ventoryn) and the support address are
  unchanged in every language; the English text is byte-for-byte the
  previous copy, so the audit F-06 assertions still pin it.
- **Celebrations/ranks**: milestone titles/subtitles (exam pass, level-up,
  streak, badge, lab complete) localize via `milestone.*`; badge
  title/description reuse the existing `badge.<id>.*` keys; academy rank
  titles localize via `academy.rank.*` on the dashboard and in the
  level-up celebration. `detectMilestones`/`detectLabMilestones`/
  `nextCelebrations` take an optional `lang` (default `en`).
- **Module chrome + 404**: module page tabs, progress labels, "See it in
  the Visual Lab", not-found state and document title; the client-side
  404 page (including the admin note).
- **locale-qa back to 0 errors**: fresh main had 30 `untranslated` errors
  from the previous chrome pass (FR/ES cognates and loanwords identical
  to English — Volume, Question, Terminal, Normal, Quiz, Badges, ES
  Cables/Router/Switch…). Each is now allowlisted in
  `scripts/locale-qa.mjs` with its reason (cognate/loanword, proper noun,
  or placeholder-only template); no string was changed to game the check.
  Warnings (128, pre-existing edge-whitespace/double-space in console
  prose) are unchanged.

### Remaining English (audited 2026-12-17, in impact order)

1. **Catalogue titles/summaries** — course/module/lesson/deck titles and
   summaries still serve English (authoring in `src/data/catalog/` +
   generated `content-public.js`/`backend/data/content.json`). This is
   the largest learner-visible leak and belongs to the content pipeline
   (exporter + entitled API), not chrome keys; it must not be hand-edited
   in generated files. Lesson/deck/lab *bodies* are the parallel content
   batches (see phases above) — untouched here to avoid conflicts.
2. **Visual simulator interiors** — the 12 `src/components/viz/*Simulator.jsx`
   (switch, router, NAS, NGFW, cloud, Git workflow, …), 18 animation
   components, PacketBuilder/PacketJourney, flow/journey/scenario data
   (`labFlows.js`, `protocolJourneys.js`, `routingScenarios.js`), tools
   (subnet/number converters, terminal simulators' prose) and most
   `src/components/three/*` blueprint/part labels are still English
   inside the stage. Subject titles/blurbs (this batch) are the frame;
   interiors are per-simulator batches — each needs its own keys because
   labels are interleaved with simulated device output, which stays
   English where it is typed commands/code.
3. **Backend user-facing prose** — lab validator/feedback messages and
   server error `detail` strings (≈118 `detail=` sites in `backend/`)
   still serve English. Typed shell commands and simulated tool output
   stay English by rule; validator *prose* should translate, but it needs
   a session-pinned `lang` (the lab session, not just the request) plus
   an interpolation audit — deliberately not bolted on here.
4. **FAQ, guides, reviews, roadmap** — `src/data/faqs.js` (397 lines) +
   FAQ page chrome, the four `src/pages/guides/*` marketing guides,
   Reviews, Roadmap/LearningPath content (ROADMAP steps/milestones,
   exam-facts) remain English. SEO body copy beyond the localized
   landing/pricing/legal surfaces is in the same bucket.
5. **Admin/internal** — `src/pages/admin/*` (Admin ≈1,000 lines,
   AdminGate), RegistryEditor and DesignSystem remain English. Lowest
   learner impact (operator-only); localize only if a non-English
   operator needs it.
6. **Dead legacy components** — `FlashcardSession`, `QuizSession`,
   `StudySheet` (module page) still render English chrome; they are
   legacy surfaces slated for replacement, so they were left rather than
   translated in place.

## Phase 2 — third card content: CISSP decks (2026-12-17)

- **CISSP decks complete**: all nineteen decks (`cissp-mindset`,
  `cissp-d1`…`cissp-d8` incl. `cissp-d1b`/`cissp-d2b`, capstones
  `cissp-cap-d1`…`cissp-cap-d8`) — 214/214 cards + 5/5 puzzles + deck
  titles/summaries per language, authored in
  `src/data/academy/i18n/cissp.<lang>.js`, keyed by the shared
  card/puzzle UUIDs (progress/rev untouched). Census:
  `translatedCards` 395/395 (57 free + 124 Security+ + 214 CISSP),
  `translatedDecks` 33/33, puzzles 18/18. Every CISSP deck now serves
  whole in fr/es behind the same entitlement gate; only the translated
  deck titles/summaries join the public bundle (already-public
  structure), card bodies stay behind the entitled API (canary-checked).
- **Exams still serve English** (reported `lang: "en"`): exam pools are
  all-or-nothing per cert and span tracks — the CISSP pool is 136 decks /
  2,296 cards (373 translated so far) and the Security+ pool is
  43 decks / 1,069 cards (124 translated), so neither flips until the
  cyber/network/cloud/etc. decks in those pools are translated too.
- **Remaining**: 189/222 decks (2,834/3,229 cards, 58/76 puzzles) —
  next the remaining tracks (cyber first: it carries most of both the
  Security+ and CISSP exam pools); 41/61 labs (networking 17, devops 10,
  linux 9, python 5); validator messages last. Untranslated content
  keeps serving English and reporting it (`lang: "en"`, per-lab
  `translated: false`).
## Phase 2 — lessons: Introduction to IT + Networking complete (2026-12-17)

Next tracks after Security+/CISSP, in path order (IT Foundations, then
Networking; `LESSON_I18N_QUEUE` was empty). Introduction to IT is fully
translated fr-FR + es (6/6: `it-what-is-it` … `it-files-cli`, all
premium/API-only) and Networking is fully translated fr-FR + es (9/9:
`net-osi` … `net-switch-route`; `net-osi` is a free lesson, so its
translated body joins the public bundle like `sec-concepts`, the other
eight are premium/API-only). Translated-lesson census: 43 per language
(9 Security+ + 19 CISSP + 6 Intro IT + 9 Networking);
`LESSON_I18N_QUEUE` stays empty, pinned by test.

- Authoring: `src/data/catalog/lessons/i18n/intro-it.<lang>.js` and
  `network.<lang>.js`, registered in `lessonContentI18n.js`, structure
  strictly parallel to English — including LayerStack rows (OSI layer
  names and the bottom-up mnemonic localized: FR « Pour Le Réseau, Tout
  Se Passe Automatiquement », ES « Física Enlaza Redes, Transporta
  Sesiones, Presenta Aplicaciones », matching the free-deck cards),
  architecture captions/diagram labels, examples and cheat sheets.
  Typed commands, code, hostnames and acronyms stay English;
  illustrative record labels are translated.
- Exporter regenerated `backend/data/content.json` (full bodies under
  `lessonsI18n`, slides derived) and `src/data/content-public.js`
  (free bodies `net-osi` + `sec-concepts`, translated excerpts for all
  43). Premium Intro IT/Networking bodies never enter the public
  bundle (canary assertions extended in `scripts/export-content.test.js`).
- Serving is unchanged: `GET /content/lesson/{id}?lang=fr|es` behind
  the same entitlement gate, language actually served always reported.
  Deploy: FedServ pull + restart `itfund-backend` for the premium
  bodies in `content.json`; the frontend (free `net-osi` body +
  excerpts) ships via Vercel.
- Not yet: lesson titles/summaries in the catalogue, Cypher notes,
  lesson videos for these tracks, remaining tracks' lessons (Linux &
  Systems Administration is the next path), remaining decks/labs.
## Phase 2 — lessons: Linux & Systems Administration complete (2026-12-17)

Next track after Introduction to IT + Networking, in path order. Linux &
Systems Administration is fully translated fr-FR + es (10/10: `lx-cli` …
`lx-secure`; `lx-cli` is a free lesson, so its translated body joins the
public bundle like `sec-concepts`/`net-osi`, the other nine are
premium/API-only). Translated-lesson census: 53 per language
(9 Security+ + 19 CISSP + 6 Intro IT + 9 Networking + 10 Linux);
`LESSON_I18N_QUEUE` stays empty, pinned by test.

- Authoring: `src/data/catalog/lessons/i18n/linux.<lang>.js`, registered
  in `lessonContentI18n.js`, structure strictly parallel to English —
  headings, prose, example titles/explanations, code comments,
  cheat-sheet descriptions and descriptive further-reading titles
  translated. Typed commands, code, paths, hostnames and acronyms stay
  English (Spencer's rule: only commands are not translated); literal
  system output (`Failed password`, `permission denied`) is kept verbatim
  so it matches what learners see on a real box.
- Exporter regenerated `backend/data/content.json` (full bodies under
  `lessonsI18n`, slides derived) and `src/data/content-public.js`
  (free bodies `sec-concepts` + `net-osi` + `lx-cli`, translated excerpts
  for all 53). Premium Linux bodies never enter the public bundle
  (canary assertions extended in `scripts/export-content.test.js`).
- Serving is unchanged: `GET /content/lesson/{id}?lang=fr|es` behind
  the same entitlement gate, language actually served always reported.
  Deploy: FedServ pull + restart `itfund-backend` for the premium
  bodies in `content.json`; the frontend (free `lx-cli` body +
  excerpts) ships via Vercel.
- Not yet: lesson titles/summaries in the catalogue, Cypher notes,
  lesson videos for this track, remaining tracks' lessons, remaining
  decks/labs.
## Phase 2 — fourth card content + linux labs (2026-12-17)

- **Cyber beginner decks complete**: the six remaining beginner-tier
  decks (`cy-frameworks`, `cy-crypto`, `cy-concepts`, `cy-soc`,
  `cy-threat-actors`, `cy-malware`; `cy-linux` was already in the free
  tranche) — 182/182 cards + 1/1 puzzle (Kill Chain order, phases
  localized) + deck titles/summaries per language, authored in
  `src/data/academy/i18n/cyber.<lang>.js`, keyed by the shared
  card/puzzle UUIDs (progress/rev untouched). Census:
  `translatedCards` 577/577 (57 free + 124 Security+ + 214 CISSP + 182
  Cyber beginner), `translatedDecks` 39/39, puzzles 19/19. Every Cyber
  beginner deck now serves whole in fr/es behind the same entitlement
  gate; only translated deck titles/summaries join the public bundle,
  card bodies stay behind the entitled API. ATT&CK tactic names stay
  English as exam terms; commands/paths/acronyms untranslated.
- **Linux labs complete**: all nine linux-category labs
  (`linux-terminal-001`, `linux-users-001`, `linux-permissions-001`,
  `linux-ssh-001`, `linux-firewall-001`, `linux-services-001`,
  `linux-cron-001`, `linux-audit-001`, `linux-hardening-001`) — every
  title/description/target role/objective label+description/hint in
  `backend/labs/i18n_data.py` (50 objectives, 72 hints per language),
  so each passes the all-or-nothing check and serves whole in fr/es,
  aligned with the just-translated Linux lessons. Commands, paths,
  usernames and literal output stay English. Lab total: 29/61
  translated.
- **Exams still serve English** (reported `lang: "en"`): pools are
  all-or-nothing per cert and span tracks — Cyber intermediate/advanced
  and the `secplus-*-scenarios` decks are the bulk of both pools.
- **Remaining**: 183/222 decks (2,652/3,229 cards, 57/76 puzzles) —
  next Cyber intermediate/advanced + scenario decks, then the
  remaining tracks; 32/61 labs (networking 17, devops 10, python 5);
  validator messages last. Untranslated content keeps serving English
  and reporting it (`lang: "en"`, per-lab `translated: false`).
  Deploy: FedServ pull + restart `itfund-backend` for premium card
  bodies and lab overlays; frontend (deck titles) via Vercel.

## Phase 2 — catalogue titles/summaries complete (2026-12-17)

Spencer: "titles such as Network Engineering should also be translated."
The whole catalogue structure now renders fr-FR/es:

- **Paths 13/13, courses 21/21** (title, description, objectives),
  **modules 63/63** (title + summary), **tracks 21/21** (title +
  tagline), **skills 32/32** — authored in
  `src/data/catalog/i18n/catalogue.<lang>.js`, registered in
  `catalogueI18n.js`. The exporter validates completeness against
  `courses.js`/`paths.js`/`certifications.js`/track files (a new course
  without translations is a hard export error) and emits `catalogueI18n`
  into the public bundle (already-public structure).
- **Lesson/deck titles + summaries 222/222**: title/summary-only overlays
  for the then-189 not-yet-card-translated decks (six Cyber beginner decks have since become card-complete; their card overlays win over these title-only entries)
  (`src/data/academy/i18n/catalogue-titles.<lang>.js`, spread into
  `cardsI18n.js`), so `deckTitlesI18n` covers every deck. Census:
  `translatedDeckTitles` 222/222; `translatedDecks` still means
  card-complete decks (39, after the Cyber beginner tranche above). Untranslated cards still serve English and
  report it — a translated title never claims a translated deck.
- Rendering: `localizePath/Course/Module/Lesson/Track` + `skillLabel`
  in `src/data/catalog/index.js`, wired through course/path/module/
  lesson pages, cards, dashboard hero, lesson player, flashcards,
  CISSP roadmap deck lists and landing pillars. Course search matches
  localized titles/skills too. Commands/code/acronyms/cert names stay
  English; everything else translated.
- Not in this tranche: legacy concept-library pages (`/library`,
  `/tracks`, `/learning-path`, `/roadmap`, module notes), ROADMAP step
  titles/descriptions, exam domain titles beyond existing locale keys,
  resource titles.

## Phase 2 — Git track complete (2026-12-19)

Whole-track tranche, chosen over continuing Cyber Operations (whose
next 8 lessons carry 149 untranslated cards and would still leave that
track 16/37): Git is foundational for every other track and now serves
whole in fr-FR (`vous`) + neutral es (`tú`), lessons and cards alike.

- **Lesson bodies 8/8** (`git-basics` … `git-internals-hygiene`),
  authored in `src/data/catalog/lessons/i18n/git.<lang>.js`, structure
  strictly parallel to the English source (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 76/228 translated lessons
  per language.
- **Cards 80/80 + puzzles 2/2** (8 decks), authored in
  `src/data/academy/i18n/git.<lang>.js`, keyed by the shared card/
  puzzle UUIDs (progress/rev untouched), deck titles/summaries reused
  from the catalogue tranche. Options are length-balanced: the correct
  answer is never the longest and the shortest option is at least 80%
  of the longest. Census: `translatedCards` 777/3,349,
  `translatedDecks` 53/228, puzzles 21 per language.
- Commands, code, paths and acronyms stay English; comments and labels
  are translated. Premium bodies/card answers stay behind the entitled
  content API; only excerpts and deck titles join the public bundle.
- Remaining: 152/228 lesson bodies and 2,572/3,349 cards per language
  (Cyber Operations 8/37 lessons is the largest partial track).
  Untranslated content keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium lesson/
  card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Python first 8 lessons (2026-12-19)

Next batch after Git, chosen by learner-path order: IT Foundations,
Networking and Linux lesson bodies are done, and Python & Automation
is the next beginner path in `paths.js` (recommended before Cloud,
Cybersecurity, DevSecOps, AI and Software Development). Continuing
Cyber Operations was again deferred — its next 8 lessons carry 149
untranslated cards and would still leave that track 16/37. Python's
first 8 lessons also close a free-funnel gap: `py-basics` is a free
lesson whose cards were translated but whose body was English-only.

- **Lesson bodies 8/9** (`py-basics` … `py-testing-packaging`;
  `py-security-tools` remains), authored in
  `src/data/catalog/lessons/i18n/python.<lang>.js`, structure strictly
  parallel to the English source (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 84/228 translated lessons
  per language. `py-basics` joins `freeLessonContentI18n` in the
  public bundle (4 of 5 free lessons now translated; `cl-concepts`
  is the last English-only free lesson).
- **Cards 75/75 + puzzles 6/6** (7 decks `py-flow` …
  `py-testing-packaging`; `py-basics` cards/puzzles were already in
  the free tranche), authored in `src/data/academy/i18n/python.<lang>.js`,
  keyed by the shared card/puzzle UUIDs (progress/rev untouched),
  deck titles/summaries reused from the catalogue tranche. Options
  are length-balanced: the correct answer is never the longest and
  the shortest option is at least 80% of the longest (short code
  options carry a translated gloss). Census: `translatedCards`
  852/3,349, `translatedDecks` 60/228, puzzles 27 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind the
  entitled content API; only excerpts, deck titles and the free
  `py-basics` body join the public bundle.
- Remaining: 144/228 lesson bodies and 2,497/3,349 cards per
  language (Cyber Operations 8/37 lessons is still the largest
  partial track; Python's last lesson `py-security-tools` is a
  one-lesson finisher). Untranslated content keeps serving English
  and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium lesson/
  card bodies; frontend (excerpts, free lesson, deck titles) via Vercel.

## Phase 2 — Python finisher, free-tier finisher, Routing first 6 (2026-12-20)

Next batch of 8 lessons, chosen by learner-path order: the two
finishers first (`py-security-tools` completes Python 9/9;
`cl-concepts` was the last English-only free lesson, so all five
free lessons now serve fr-FR/es), then the earliest incomplete
beginner path — Networking's second course, Routing Protocols
(`paths.js` order; IT Foundations, Networking, Linux and Python
lesson bodies were already done). Continuing Cyber Operations was
again deferred (8/37, its next lessons carry far more cards).

- **Lesson bodies 8** (`py-security-tools`, `cl-concepts`,
  `rt-fundamentals` … `rt-isis`; routing 7/10 with the earlier
  `rt-routing-security`), authored in
  `src/data/catalog/lessons/i18n/{python,cloud,routing}.<lang>.js`,
  structure strictly parallel to the English sources (parity pinned
  by `src/i18n/lessonI18n.test.js`). Census: 92/228 translated
  lessons per language. `cl-concepts` joins `freeLessonContentI18n`
  in the public bundle (5 of 5 free lessons translated).
- **Cards 71/71 + puzzles 1/1** (7 decks: `py-security-tools` with
  its hash puzzle, plus `rt-fundamentals` … `rt-isis`, which have
  no puzzles; `cl-concepts` cards/puzzle were already in the free
  tranche), authored in
  `src/data/academy/i18n/{python,routing}.<lang>.js`, keyed by the
  shared card/puzzle UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche. Options are
  length-balanced: the correct answer is never the longest and the
  shortest option is at least 80% of the longest (short code
  options carry a translated gloss). Census: `translatedCards`
  923/3,349, `translatedDecks` 67/228, puzzles 28 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts, deck titles and the free
  `cl-concepts` body join the public bundle (canary-pinned in
  `scripts/export-content.test.js`).
- Remaining: 136/228 lesson bodies and 2,426/3,349 cards per
  language (Routing's last 3 lessons `rt-bgp`,
  `rt-redistribution`, `rt-routing-troubleshooting` plus the
  `rt-routing-security` deck are the nearest finishers; Cyber
  Operations 8/37 lessons is still the largest partial track).
  Untranslated content keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, free lesson, deck
  titles) via Vercel.

## Phase 2 — Routing finisher, Cloud next 5 (2026-12-20)

Next batch of 8 lessons, chosen by learner-path order: finish
Routing first (`rt-bgp`, `rt-redistribution`,
`rt-routing-troubleshooting` bodies plus the
`rt-routing-security` deck, whose body was already translated —
Routing complete 10/10 lessons and decks), then the next path in
`paths.js` order, Cloud Computing (`cl-core-services` …
`cl-containers-iac`; Cloud 6/9 with the free `cl-concepts`).
Cyber Operations (8/37) deferred again.

- **Lesson bodies 8** (`rt-bgp` … `rt-routing-troubleshooting`,
  `cl-core-services` … `cl-containers-iac`), authored in
  `src/data/catalog/lessons/i18n/{routing,cloud}.<lang>.js`,
  structure strictly parallel to the English sources (parity pinned
  by `src/i18n/lessonI18n.test.js`, including the `cl-networking`
  architecture diagram). Census: 100/228 translated lessons per
  language.
- **Cards 111/111 + puzzles 2/2** (9 decks: the 4 remaining
  Routing decks, 41 cards, no puzzles, plus 5 Cloud decks, 70
  cards with the `cl-networking` CIDR and `cl-architecture` DR
  puzzles), authored in
  `src/data/academy/i18n/{routing,cloud}.<lang>.js`, keyed by the
  shared card/puzzle UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche. Options are
  length-balanced: the correct answer is never the longest and
  the shortest option is at least 80% of the longest (short code
  options carry a translated gloss). Census: `translatedCards`
  1,034/3,349, `translatedDecks` 76/228, puzzles 30 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 128/228 lesson bodies and 2,315/3,349 cards per
  language (Cloud's last 3 lessons `cl-security`, `cl-ccsp`,
  `cl-sre` are the nearest finishers; Cyber Operations 8/37
  lessons is still the largest partial track). Untranslated
  content keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Cloud finisher, Cyber next 5 (2026-12-21)

Next batch of 8 lessons, chosen by learner-path order: finish
Cloud first (`cl-security`, `cl-ccsp`, `cl-sre` — Cloud complete
9/9 lessons and decks), then the next path in `paths.js` order,
Cybersecurity: Security Fundamentals is already complete, so
Cybersecurity Operations continues in lesson order
(`cy-threat-intel` … `cy-vulns`; Cyber 13/37 lessons).

- **Lesson bodies 8** (`cl-security` … `cl-sre`,
  `cy-threat-intel` … `cy-vulns`), authored in
  `src/data/catalog/lessons/i18n/{cloud,cyber}.<lang>.js`,
  structure strictly parallel to the English sources (parity pinned
  by `src/i18n/lessonI18n.test.js`, including the
  `cy-threat-intel` level/lifecycle stacks). Census: 108/228
  translated lessons per language.
- **Cards 91/91 + puzzles 1/1** (6 decks with new cards: the 3
  remaining Cloud decks, 31 cards with the `cl-sre` error-budget
  puzzle, plus `cy-threat-intel`, `cy-detection-labs` and
  `cy-vulns`, 60 cards, no puzzles; `cy-threat-actors` and
  `cy-malware` cards were already translated in the beginner
  tranche), authored in
  `src/data/academy/i18n/{cloud,cyber}.<lang>.js`, keyed by the
  shared card/puzzle UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche. Options are
  length-balanced: the correct answer is never the longest and
  the shortest option is at least 80% of the longest (short
  options carry a translated gloss). Census: `translatedCards`
  1,125/3,349, `translatedDecks` 82/228, puzzles 31 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 120/228 lesson bodies and 2,224/3,349 cards per
  language (Cyber Operations 13/37 lessons is still the largest
  partial track; its next lessons are `cy-cloud-arch` …
  `cy-governance`, then the secplus scenario decks).
  Untranslated content keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Cyber next 8 (2026-12-21)

Next batch of 8 lessons, continuing Cybersecurity Operations in
lesson order after the Cloud finisher: `cy-cloud-arch` …
`cy-governance` plus the first Security+ scenario deck,
`secplus-soc-scenarios` (Cyber 21/37 lessons).

- **Lesson bodies 8** (`cy-cloud-arch`, `cy-net-arch`,
  `cy-secure-proto`, `cy-crypto`, `cy-concepts`, `cy-risk`,
  `cy-governance`, `secplus-soc-scenarios`), authored in
  `src/data/catalog/lessons/i18n/cyber.<lang>.js`, structure strictly
  parallel to the English sources (parity pinned by
  `src/i18n/lessonI18n.test.js`, including the `cy-governance`
  RMF/CSF stacks). Census: 116/228 translated lessons per language.
- **Cards 213/213, no puzzles** (6 decks with new cards:
  `cy-cloud-arch`, `cy-net-arch`, `cy-secure-proto`, `cy-risk`,
  `cy-governance` and `secplus-soc-scenarios`; `cy-crypto` and
  `cy-concepts` cards were already translated in the beginner
  tranche), authored in `src/data/academy/i18n/cyber.<lang>.js`,
  keyed by the shared card UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche. Census:
  `translatedCards` 1,338/3,349, `translatedDecks` 88/228,
  puzzles 31 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 112/228 lesson bodies and 2,011/3,349 cards per
  language (Cyber Operations 21/37 lessons is still the largest
  partial track; its next lessons are the remaining secplus
  scenario decks, `secplus-hardening-vuln` onward).
  Untranslated content keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Cyber secplus scenarios next 8 (2026-12-21)

Next batch of 8 lessons, continuing Cybersecurity Operations in
lesson order: the Security+ scenario decks
`secplus-hardening-vuln` … `secplus-cloud-scenarios`
(Cyber 29/37 lessons).

- **Lesson bodies 8** (`secplus-hardening-vuln`,
  `secplus-secops-tooling`, `secplus-ir-scenarios`,
  `secplus-threat-scenarios`, `secplus-malware-scenarios`,
  `secplus-social-web-scenarios`, `secplus-vuln-scenarios`,
  `secplus-cloud-scenarios`), authored in
  `src/data/catalog/lessons/i18n/cyber.<lang>.js`, structure strictly
  parallel to the English sources (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 124/228 translated
  lessons per language.
- **Cards 200/200, no puzzles** (the same 8 decks, 25 cards each),
  authored in `src/data/academy/i18n/cyber.<lang>.js`, keyed by the
  shared card UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche. Options are
  hand-balanced in length: the correct answer is never the longest
  option in this tranche, by words or by characters, in either
  language. Census: `translatedCards` 1,538/3,349,
  `translatedDecks` 96/228, puzzles 31 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 104/228 lesson bodies and 1,811/3,349 cards per
  language (Cyber Operations 29/37 lessons; its next lessons are
  the remaining secplus scenario decks,
  `secplus-netarch-scenarios` onward).
  Untranslated content keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Cyber finisher, last 8 secplus scenarios (2026-12-22)

Final batch of 8 lessons, completing Cybersecurity Operations in
lesson order: the remaining Security+ scenario decks
`secplus-netarch-scenarios` … `secplus-thirdparty-scenarios`
(Cyber 37/37 lessons).

- **Lesson bodies 8** (`secplus-netarch-scenarios`,
  `secplus-dataprotect-scenarios`, `secplus-resilience-scenarios`,
  `secplus-concepts-scenarios`, `secplus-crypto-scenarios`,
  `secplus-risk-scenarios`, `secplus-governance-scenarios`,
  `secplus-thirdparty-scenarios`), authored in
  `src/data/catalog/lessons/i18n/cyber.<lang>.js`, structure strictly
  parallel to the English sources (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 132/228 translated
  lessons per language.
- **Cards 191/191, no puzzles** (the same 8 decks: 25 cards each
  for netarch/dataprotect/resilience/concepts/crypto, 22 each for
  risk/governance/thirdparty), authored in
  `src/data/academy/i18n/cyber.<lang>.js`, keyed by the shared card
  UUIDs (progress/rev untouched), deck titles/summaries reused
  from the catalogue tranche. Correct-answer length ranks are
  near-uniform in this tranche (fr 50/46/48/47, es 46/48/49/48,
  longest→shortest), so every overlay pool stays inside the
  exporter's 20–30% per-rank guard (audit B-001/B-011/B-012).
  Census: `translatedCards` 1,755/3,375,
  `translatedDecks` 104/228, puzzles 31 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 96/228 lesson bodies and 1,620/3,375 cards per
  language (Cyber Operations complete; the remaining tracks are
  AWS SAA/Security, CySA+, AI, Terraform, C++, Go, Rust, SQL,
  Docker and Kubernetes).
  Untranslated content keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — AWS SAA first 8 (2026-12-22)

Next batch of 8 lessons, chosen by learner-path order: with
Cybersecurity Operations complete, the earliest incomplete course
in `paths.js` order is Cloud Computing's second course, AWS
Solutions Architect – Associate (`saa-iam` … `saa-databases`;
AWS SAA 8/11 lessons).

- **Lesson bodies 8** (`saa-iam`, `saa-network-security`,
  `saa-data-protection`, `saa-ha-compute`, `saa-decoupling`,
  `saa-backup-dr`, `saa-storage`, `saa-databases`), authored in
  `src/data/catalog/lessons/i18n/aws-saa.<lang>.js`, structure
  strictly parallel to the English sources (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 140/228 translated
  lessons per language.
- **Cards 144/144, no puzzles** (the same 8 decks, 18 cards
  each), authored in `src/data/academy/i18n/aws-saa.<lang>.js`,
  keyed by the shared card UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are uniform in this tranche
  (36/36/36/36 per language, longest→shortest), so every overlay
  pool stays inside the exporter's 20–30% per-rank guard (audit
  B-001/B-011/B-012). Census: `translatedCards` 1,899/3,375,
  `translatedDecks` 112/228, puzzles 31 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 88/228 lesson bodies and 1,476/3,375 cards per
  language (AWS SAA's last 3 lessons `saa-caching-cdn`,
  `saa-compute-cost`, `saa-storage-cost` are the nearest
  finishers; then CySA+, AWS Security, AI, Terraform, C++, Go,
  Rust, SQL, Docker and Kubernetes). Untranslated content keeps
  serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — AWS SAA finisher + CySA+ first 5 (2026-12-22)

Next batch of 8 lessons, chosen by learner-path order: AWS
Solutions Architect – Associate's last 3 lessons finish that
course (11/11), then the earliest incomplete course in
`paths.js` order is Cybersecurity's third course, CompTIA CySA+
(`cysa-soc-foundations` … `cysa-vuln-management`; CySA+ 5/8
lessons).

- **Lesson bodies 8** (`saa-caching-cdn`, `saa-compute-cost`,
  `saa-storage-cost`, `cysa-soc-foundations`, `cysa-vuln-basics`,
  `cysa-siem-soar`, `cysa-threat-hunting`,
  `cysa-vuln-management`), authored in
  `src/data/catalog/lessons/i18n/aws-saa.<lang>.js` (appended) and
  `src/data/catalog/lessons/i18n/cysa.<lang>.js` (new), structure
  strictly parallel to the English sources (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 148/228 translated
  lessons per language.
- **Cards 184/184, no puzzles** (the same 8 decks: 18 cards each
  for the 3 AWS SAA decks, 25/26/27/26/26 for the 5 CySA+ decks),
  authored in `src/data/academy/i18n/aws-saa.<lang>.js` (appended)
  and `src/data/academy/i18n/cysa.<lang>.js` (new), keyed by the
  shared card UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are near-uniform in this tranche
  (47/45/47/45 per language, longest→shortest; AWS SAA
  14/13/14/13, CySA+ 33/32/33/32), so every overlay pool stays
  inside the exporter's 20–30% per-rank guard (audit
  B-001/B-011/B-012). Census: `translatedCards` 2,083/3,375,
  `translatedDecks` 120/228, puzzles 31 per language. With the AWS
  SAA pool complete, the AWS SAA exam now serves fr/es under the
  all-or-nothing pool rule (pinned in `backend/test_content.py`);
  the CySA+ pool is not complete yet and still reports English.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 80/228 lesson bodies and 1,292/3,375 cards per
  language (CySA+'s last 3 lessons `cysa-incident-response`,
  `cysa-attack-frameworks`, `cysa-reporting` are the nearest
  finishers; then AWS Security, AI, Terraform, C++, Go, Rust,
  SQL, Docker and Kubernetes). Untranslated content keeps serving
  English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — CySA+ finisher + AWS Security first 5 (2026-12-22)

Next batch of 8 lessons, chosen by learner-path order: CompTIA
CySA+'s last 3 lessons finish that course (8/8), then the earliest
incomplete course in `paths.js` order is Cloud Security's AWS
Security – Specialty (`awss-threat-detect` …
`awss-monitor-analyze`; AWS Security 5/10 lessons).

- **Lesson bodies 8** (`cysa-incident-response`,
  `cysa-attack-frameworks`, `cysa-reporting`,
  `awss-threat-detect`, `awss-logging`, `awss-iam-foundations`,
  `awss-incident-response`, `awss-monitor-analyze`), authored in
  `src/data/catalog/lessons/i18n/cysa.<lang>.js` (appended) and
  `src/data/catalog/lessons/i18n/aws-security.<lang>.js` (new),
  structure strictly parallel to the English sources (parity pinned
  by `src/i18n/lessonI18n.test.js`). Census: 156/228 translated
  lessons per language.
- **Cards 136/136, no puzzles** (the same 8 decks: 24/20/25 for
  the 3 CySA+ decks, 12/14/14/12/15 for the 5 AWS Security decks),
  authored in `src/data/academy/i18n/cysa.<lang>.js` (appended)
  and `src/data/academy/i18n/aws-security.<lang>.js` (new), keyed
  by the shared card UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are near-uniform in this tranche
  (36/36/32/32 per language, longest→shortest; CySA+ 19/18/16/16,
  AWS Security 17/18/16/16), so every overlay pool stays inside the
  exporter's 20–30% per-rank guard (audit B-001/B-011/B-012).
  Census: `translatedCards` 2,219/3,375,
  `translatedDecks` 128/228, puzzles 31 per language. With the
  CySA+ pool complete, the CySA+ exam now serves fr/es under the
  all-or-nothing pool rule (pinned in `backend/test_content.py`);
  the AWS Security pool is not complete yet and still reports
  English.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 72/228 lesson bodies and 1,156/3,375 cards per
  language (AWS Security's last 5 lessons
  `awss-network-security`, `awss-iam-advanced`,
  `awss-data-protection`, `awss-secure-compute`, `awss-governance`
  are the nearest finishers; then AI, Terraform, C++, Go, Rust,
  SQL, Docker and Kubernetes). Untranslated content keeps serving
  English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — AWS Security finisher + AI first 3 (2026-12-22)

Next batch of 8 lessons, chosen by learner-path order: AWS
Security – Specialty's last 5 lessons finish that course (10/10),
then the earliest incomplete course in `paths.js` order is AI
Engineering (`ai-ml-basics` … `ai-llm-basics`; AI 3/9 lessons).

- **Lesson bodies 8** (`awss-network-security`,
  `awss-iam-advanced`, `awss-data-protection`,
  `awss-secure-compute`, `awss-governance`, `ai-ml-basics`,
  `ai-dl-basics`, `ai-llm-basics`), authored in
  `src/data/catalog/lessons/i18n/aws-security.<lang>.js`
  (appended) and `src/data/catalog/lessons/i18n/ai.<lang>.js`
  (new), structure strictly parallel to the English sources
  (parity pinned by `src/i18n/lessonI18n.test.js`). Census:
  164/228 translated lessons per language.
- **Cards 128/128, puzzles 2** (the same 8 decks:
  16/12/28/16/22 for the 5 AWS Security decks, 12/11/11 for the
  3 AI decks, plus 2 puzzles in `ai-ml-basics`), authored in
  `src/data/academy/i18n/aws-security.<lang>.js` (appended) and
  `src/data/academy/i18n/ai.<lang>.js` (new), keyed by the
  shared card UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are near-uniform in this tranche
  (33/33/32/30 per language, longest→shortest; AWS Security
  24/24/23/23, AI 9/9/9/7), so every overlay pool stays inside
  the exporter's 20–30% per-rank guard (audit
  B-001/B-011/B-012). Census: `translatedCards` 2,347/3,375,
  `translatedDecks` 136/228, puzzles 33 per language. With the
  AWS Security pool complete, the AWS Security exam now serves
  fr/es under the all-or-nothing pool rule (pinned in
  `backend/test_content.py`).
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 64/228 lesson bodies and 1,028/3,375 cards per
  language (AI's last 6 lessons `ai-rag` … `ai-governance` are
  the nearest finishers; then Terraform, C++, Go, Rust, SQL,
  Docker and Kubernetes). Untranslated content keeps serving
  English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — AI finisher + Terraform first 2 (2026-12-22)

Next batch of 8 lessons, chosen by learner-path order: AI
Engineering's last 6 lessons finish that course (9/9), then the
next track in the remaining queue is Terraform & Infrastructure
as Code (`tf-iac-basics`, `tf-core-workflow`; Terraform 2/9
lessons).

- **Lesson bodies 8** (`ai-rag`, `ai-apis-tools`,
  `ai-finetune-eval`, `ai-agents`, `ai-security`,
  `ai-governance`, `tf-iac-basics`, `tf-core-workflow`), authored
  in `src/data/catalog/lessons/i18n/ai.<lang>.js` (appended) and
  `src/data/catalog/lessons/i18n/terraform.<lang>.js` (new),
  structure strictly parallel to the English sources (parity
  pinned by `src/i18n/lessonI18n.test.js`, including the
  `ai-rag` architecture diagram). Census: 172/228 translated
  lessons per language.
- **Cards 86/86, puzzles 3** (the same 8 decks: 11/11/10/11/11/10
  for the 6 AI decks plus the `ai-rag` order puzzle, 11/11 for
  the 2 Terraform decks plus the `tf-core-workflow` order and
  numeric puzzles), authored in
  `src/data/academy/i18n/ai.<lang>.js` (appended) and
  `src/data/academy/i18n/terraform.<lang>.js` (new), keyed by the
  shared card/puzzle UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are near-uniform in this tranche
  (22/21/22/21 per language, longest→shortest; AI 16/16/16/16,
  Terraform 6/5/6/5), so every overlay pool stays inside the
  exporter's 20–30% per-rank guard (audit B-001/B-011/B-012).
  Census: `translatedCards` 2,433/3,375,
  `translatedDecks` 144/228, puzzles 36 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 56/228 lesson bodies and 942/3,375 cards per
  language (Terraform's last 7 lessons `tf-resources` …
  `tf-prod-security` are the nearest finishers; then C++, Go,
  Rust, SQL, Docker and Kubernetes). Untranslated content keeps
  serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Terraform finisher + C++ first 1 (2026-12-22)

Next batch of 8 lessons, chosen by learner-path order: Terraform &
Infrastructure as Code's last 7 lessons finish that course (9/9),
then the next track in the remaining queue is C++ Programming
(`cpp-basics`; C++ 1/9 lessons).

- **Lesson bodies 8** (`tf-resources`, `tf-variables`,
  `tf-expressions`, `tf-state-backends`, `tf-modules`,
  `tf-meta-lifecycle`, `tf-prod-security`, `cpp-basics`), authored
  in `src/data/catalog/lessons/i18n/terraform.<lang>.js`
  (appended) and `src/data/catalog/lessons/i18n/cpp.<lang>.js`
  (new), structure strictly parallel to the English sources
  (parity pinned by `src/i18n/lessonI18n.test.js`). Census:
  180/228 translated lessons per language.
- **Cards 81/81, puzzles 3** (the same 8 decks:
  10/11/10/10/10/10/10 for the 7 Terraform decks plus the
  `tf-prod-security` order puzzle, 10 for `cpp-basics` plus its
  order and numeric puzzles), authored in
  `src/data/academy/i18n/terraform.<lang>.js` (appended) and
  `src/data/academy/i18n/cpp.<lang>.js` (new), keyed by the
  shared card/puzzle UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are near-uniform in this tranche
  (fr 22/19/20/20, es 21/19/20/21, longest→shortest; Terraform
  18/18/18/17), so every overlay pool stays inside the
  exporter's 20–30% per-rank guard (audit B-001/B-011/B-012).
  Census: `translatedCards` 2,514/3,375,
  `translatedDecks` 152/228, puzzles 39 per language.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 48/228 lesson bodies and 861/3,375 cards per
  language (C++'s last 8 lessons `cpp-types` … `cpp-safety` are
  the nearest finishers; then Go, Rust, SQL, Docker and
  Kubernetes). Untranslated content keeps serving English and
  reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — C++ finisher (2026-12-22)

Next batch of 8 lessons, chosen by learner-path order: C++
Programming's last 8 lessons finish that course (9/9).

- **Lesson bodies 8** (`cpp-types`, `cpp-control-functions`,
  `cpp-pointers`, `cpp-oop`, `cpp-stl`, `cpp-raii`,
  `cpp-modern-templates`, `cpp-safety`), authored in
  `src/data/catalog/lessons/i18n/cpp.<lang>.js` (appended),
  structure strictly parallel to the English sources (parity pinned
  by `src/i18n/lessonI18n.test.js`). Census: 188/228 translated
  lessons per language.
- **Cards 80/80, puzzles 1** (the same 8 decks: 10 each, plus the
  `cpp-stl` numeric puzzle), authored in
  `src/data/academy/i18n/cpp.<lang>.js` (appended), keyed by the
  shared card/puzzle UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are uniform in this tranche
  (20/20/20/20 per language, longest→shortest), so every overlay
  pool stays inside the exporter's 20–30% per-rank guard (audit
  B-001/B-011/B-012). Census: `translatedCards` 2,594/3,375,
  `translatedDecks` 160/228, puzzles 40 per language. C++ is not an
  exam pool, so no exam flips under the all-or-nothing pool rule.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 40/228 lesson bodies and 781/3,375 cards per
  language (Go's lessons `go-basics` … are the nearest finishers;
  then Rust, SQL, Docker and Kubernetes). Untranslated content
  keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Go complete (2026-12-23)

Next batch of 8 lessons, chosen by learner-path order: Go
Programming's 8 lessons finish that course (8/8).

- **Lesson bodies 8** (`go-basics`, `go-types`,
  `go-control-functions`, `go-collections`, `go-structs-interfaces`,
  `go-errors`, `go-concurrency`, `go-stdlib-testing`), authored in
  `src/data/catalog/lessons/i18n/go.<lang>.js`, structure strictly
  parallel to the English sources (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 196/228 translated
  lessons per language.
- **Cards 80/80, puzzles 3** (the same 8 decks: 10 each, plus the
  `go-basics` order/numeric puzzles and the `go-concurrency` order
  puzzle), authored in `src/data/academy/i18n/go.<lang>.js`, keyed
  by the shared card/puzzle UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are uniform in this tranche
  (20/20/20/20 per language, longest→shortest), so every overlay
  pool stays inside the exporter's 20–30% per-rank guard (audit
  B-001/B-011/B-012). Census: `translatedCards` 2,674/3,375,
  `translatedDecks` 168/228, puzzles 43 per language. Go is not an
  exam pool, so no exam flips under the all-or-nothing pool rule.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 32/228 lesson bodies and 701/3,375 cards per
  language (Rust's lessons `rust-basics` … are the nearest
  finishers; then SQL, Docker and Kubernetes). Untranslated
  content keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Rust complete (2026-12-23)

Next batch of 8 lessons, chosen by learner-path order: Rust
Programming's 8 lessons finish that course (8/8).

- **Lesson bodies 8** (`rust-basics`, `rust-types`,
  `rust-control-functions`, `rust-ownership`, `rust-structs-enums`,
  `rust-errors`, `rust-traits-generics`, `rust-concurrency`),
  authored in `src/data/catalog/lessons/i18n/rust.<lang>.js`,
  structure strictly parallel to the English sources (parity pinned
  by `src/i18n/lessonI18n.test.js`). Census: 204/228 translated
  lessons per language.
- **Cards 80/80, puzzles 3** (the same 8 decks: 10 each, plus the
  `rust-basics` order/numeric puzzles and the `rust-ownership`
  order puzzle), authored in `src/data/academy/i18n/rust.<lang>.js`,
  keyed by the shared card/puzzle UUIDs (progress/rev untouched),
  deck titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are uniform in this tranche
  (20/20/20/20 per language, longest→shortest), so every overlay
  pool stays inside the exporter's 20–30% per-rank guard (audit
  B-001/B-011/B-012). Census: `translatedCards` 2,754/3,375,
  `translatedDecks` 176/228, puzzles 46 per language. Rust is not
  an exam pool, so no exam flips under the all-or-nothing pool rule.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 24/228 lesson bodies and 621/3,375 cards per
  language (SQL's lessons `sql-basics` … are the nearest
  finishers; then Docker and Kubernetes). Untranslated content
  keeps serving English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — SQL complete (2026-12-23)

Next batch of 8 lessons, chosen by learner-path order: SQL
Databases' 8 lessons finish that course (8/8).

- **Lesson bodies 8** (`sql-basics`, `sql-select`,
  `sql-aggregates`, `sql-joins`, `sql-ddl-dml`, `sql-subqueries`,
  `sql-indexes-norm`, `sql-transactions-security`), authored in
  `src/data/catalog/lessons/i18n/sql.<lang>.js`, structure strictly
  parallel to the English sources (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 212/228 translated
  lessons per language.
- **Cards 80/80, puzzles 3** (the same 8 decks: 10 each, plus the
  `sql-select` order/numeric puzzles and the
  `sql-transactions-security` order puzzle), authored in
  `src/data/academy/i18n/sql.<lang>.js`, keyed by the shared
  card/puzzle UUIDs (progress/rev untouched), deck titles/summaries
  reused from the catalogue tranche. Correct-answer length ranks
  are uniform in this tranche (20/20/20/20 per language,
  longest→shortest), so every overlay pool stays inside the
  exporter's 20–30% per-rank guard (audit B-001/B-011/B-012).
  Census: `translatedCards` 2,834/3,375, `translatedDecks`
  184/228, puzzles 49 per language. SQL is not an exam pool, so no
  exam flips under the all-or-nothing pool rule.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 16/228 lesson bodies and 541/3,375 cards per
  language (Docker's lessons `docker-basics` … are the nearest
  finishers; then Kubernetes). Untranslated content keeps serving
  English and reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Docker complete (2026-12-23)

Next batch of 8 lessons, chosen by learner-path order: Docker's
8 lessons finish that course (8/8).

- **Lesson bodies 8** (`docker-basics`, `docker-images`,
  `docker-run`, `docker-data-net`, `docker-compose`,
  `docker-registry`, `docker-optimization-security`,
  `docker-ops`), authored in
  `src/data/catalog/lessons/i18n/docker.<lang>.js`, structure
  strictly parallel to the English sources (parity pinned by
  `src/i18n/lessonI18n.test.js`). Census: 220/228 translated
  lessons per language.
- **Cards 80/80, puzzles 2** (the same 8 decks: 10 each, plus the
  `docker-images` and `docker-optimization-security` order
  puzzles), authored in `src/data/academy/i18n/docker.<lang>.js`,
  keyed by the shared card/puzzle UUIDs (progress/rev untouched),
  deck titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are uniform in this tranche
  (20/20/20/20 per language, longest→shortest), so every overlay
  pool stays inside the exporter's 20–30% per-rank guard (audit
  B-001/B-011/B-012). Census: `translatedCards` 2,914/3,375,
  `translatedDecks` 192/228, puzzles 51 per language. Docker is
  not an exam pool, so no exam flips under the all-or-nothing
  pool rule.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 8/228 lesson bodies and 461/3,375 cards per
  language (Kubernetes' lessons `k8s-basics` … are the final
  finishers). Untranslated content keeps serving English and
  reporting it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.

## Phase 2 — Kubernetes complete, final lesson batch (2026-12-23)

Final batch of 8 lessons, chosen by learner-path order:
Kubernetes' 8 lessons finish that course (8/8) and complete the
lesson-body catalogue.

- **Lesson bodies 8** (`k8s-basics`, `k8s-workloads`,
  `k8s-config`, `k8s-networking`, `k8s-storage`,
  `k8s-deployments`, `k8s-operations`, `k8s-security`), authored
  in `src/data/catalog/lessons/i18n/kubernetes.<lang>.js`,
  structure strictly parallel to the English sources (parity
  pinned by `src/i18n/lessonI18n.test.js`). Census: **228/228
  translated lessons per language** — every lesson body now
  serves fr-FR and es.
- **Cards 80/80, puzzles 2** (the same 8 decks: 10 each, plus the
  `k8s-workloads` and `k8s-networking` order puzzles), authored
  in `src/data/academy/i18n/kubernetes.<lang>.js`, keyed by the
  shared card/puzzle UUIDs (progress/rev untouched), deck
  titles/summaries reused from the catalogue tranche.
  Correct-answer length ranks are uniform in this tranche
  (20/20/20/20 per language, longest→shortest), so every overlay
  pool stays inside the exporter's 20–30% per-rank guard (audit
  B-001/B-011/B-012). Census: `translatedCards` 2,994/3,375,
  `translatedDecks` 200/228, puzzles 53 per language. Kubernetes
  is not an exam pool (`k8s-security` is CISSP D8-tagged
  supplementary material), so no exam flips under the
  all-or-nothing pool rule.
- Commands, code, paths and acronyms stay English; comments and
  labels are translated. Premium bodies/card answers stay behind
  the entitled content API; only excerpts and deck titles join the
  public bundle (canary-pinned in `scripts/export-content.test.js`).
- Remaining: 0/228 lesson bodies; 381/3,375 cards per language
  sit in decks whose lesson bodies are translated but whose
  cards are not yet (Intro IT / Networking / Linux non-free
  decks). Untranslated cards keep serving English and reporting
  it.
  Deploy: FedServ pull + restart `itfund-backend` for premium
  lesson/card bodies; frontend (excerpts, deck titles) via Vercel.
