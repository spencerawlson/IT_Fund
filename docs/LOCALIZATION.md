# Localization — FR / ES (phase 1, 2026-12-17)

Spencer's call: French and Spanish markets, including the spoken SOC
introduction and conclusion — speech is translated, not just text.

## Phase 1 (this PR)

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

## Phase 2 — lessons (planned, not in this PR)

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
4. Marketing/landing + SEO: `/fr` and `/es` prerendered routes with
   hreflang once landing copy is translated; pricing in CAD stays.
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
