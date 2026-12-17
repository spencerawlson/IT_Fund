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
- Callsigns stay English (operation names). Terminal commands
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

## Phase 2 — lessons: mechanism + Security+ start (2026-12-17)

Lesson-body mechanism is live; Security+ is first, as planned. The first
three lessons are fully translated fr-FR + es; the remaining six are the
queue below (exact counts, pinned by test).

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
- Translated now (fr + es, complete bodies): `sec-concepts` (free),
  `sec-threats`, `sec-malware`.
- Not yet: lesson titles/summaries in the catalogue, flashcards/exams,
  Cypher notes, lesson videos, marketing/SEO routes — later phase-2 items
  above, unchanged.

### Security+ translation queue (exact English-source counts, per language)

Source of truth: `LESSON_I18N_QUEUE` in
`src/data/catalog/lessonContentI18n.js`, verified against
`src/data/catalog/lessons/security.js` by `lessonI18n.test.js`.
Each row is the work for ONE language; fr and es each need it.

| Lesson | Overview paras | Learn sections | Learn paras | Stacks (items) | Examples | Cheat rows | Further reading | Source chars | Source words |
|---|---|---|---|---|---|---|---|---|---|
| sec-crypto | 2 | 5 | 10 | 0 (0) | 2 | 11 | 3 | 4,637 | 573 |
| sec-iam | 2 | 4 | 9 | 0 (0) | 1 | 11 | 3 | 4,462 | 525 |
| sec-architecture | 2 | 4 | 8 | 0 (0) | 1 | 10 | 3 | 4,217 | 526 |
| sec-ops | 2 | 5 | 9 | 1 (4) | 1 | 11 | 3 | 4,701 | 535 |
| sec-governance | 2 | 4 | 9 | 0 (0) | 1 | 12 | 3 | 4,388 | 593 |
| sec-ai-apps | 2 | 3 | 9 | 0 (0) | 1 | 12 | 3 | 4,153 | 518 |
| **Total per language** | **12** | **25** | **54** | **1 (4)** | **7** | **67** | **18** | **26,558** | **3,270** |

Security+ total: 9 lessons — 3 translated, 6 queued, in each of fr/es.
