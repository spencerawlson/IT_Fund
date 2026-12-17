# Localization QA — FR-FR / ES (phase 2C, 2026-12-17)

Companions: `docs/LOCALIZATION.md` (phases), `docs/LOCALIZATION-GLOSSARY.md`
(terminology, do-not-translate, voice casting, pronunciation),
`docs/LOCALIZATION-VIDEO-QUEUE.md` (lesson video render queue).

## Automated gate (every localization PR)

```bash
node scripts/locale-qa.mjs          # human-readable; exit 1 on any error
node scripts/locale-qa.mjs --json   # machine-readable for CI/tooling
node ./node_modules/vitest/vitest.mjs run scripts/locale-qa.test.js src/i18n/locales.test.js src/data/briefingAudio.test.js
```

`scripts/locale-qa.mjs` checks, FR and ES against EN:

- [ ] **Missing keys** — in EN, absent in FR/ES (error). English fallback
      keeps the UI usable, but a shipped locale must not silently fall back.
- [ ] **Extra keys** — in FR/ES, absent in EN (error): usually a renamed
      key whose EN twin now falls back.
- [ ] **Empty values** (error).
- [ ] **Placeholder mismatch** — `{name}` sets must match EN exactly
      (error). `translate()` substitutes `{name}`; a dropped/renamed
      placeholder renders literally to the learner.
- [ ] **Untranslated strings** — byte-identical to EN (error) unless the
      key is in `IDENTICAL_ALLOWLIST` in the script **with a reason**
      (do-not-translate content per the glossary, e.g. ES `Labs`).
      Adding an allowlist entry is a reviewable decision, not a shortcut.
- [ ] **Mission parity** — FR/ES carry the same mission ids, fields,
      brief-line counts and beat keys; no spoken line identical across
      FR and ES (error). A missing spoken line is silent at runtime —
      parity plus the `briefingAudio` coverage test are the only guards.
- Warnings (edge/double whitespace) do not fail the run; fix them anyway.

Existing tests stay authoritative for their surfaces: `locales.test.js`
(key parity, fallback, detection, localized missions) and
`briefingAudio.test.js` (every FR/ES scripted line has registered audio).

## Human checklist (translator / reviewer, per PR)

Terminology and register:

- [ ] Every cybersecurity term matches `LOCALIZATION-GLOSSARY.md`; new
      terms were added to the glossary in this PR, not invented inline.
- [ ] First mention in a lesson: localized term + (English exam term);
      acronyms stay English and are expanded once, localized.
- [ ] Do-not-translate list respected: brands, callsigns, character
      names, typed commands, ids/UUIDs, URLs, CAD amounts.
- [ ] FR is fr-FR (not fr-CA), `vous` register; ES is neutral, `tú`
      register, no `vosotros`/Spain-only vocabulary.
- [ ] No calques: FR `chiffrement` (never `cryptage`), ES `cifrado`;
      `briefing` stays `briefing` in both.

Text surfaces:

- [ ] UI strings checked in situ at mobile width: FR/ES run ~15–25%
      longer than EN — no clipped nav, buttons or mission actions, no
      horizontal scroll.
- [ ] `<html lang>` follows the choice (`fr-FR` / `es`); `localStorage`
      `r2c-lang` persists; first visit follows `navigator.language`.
- [ ] FR typographic spaces before `: ; ! ?` on screen; numbers/dates
      localized; prices still CAD with the amount unchanged.
- [ ] Premium lesson bodies arrive via the entitled content API (`lang`
      parameter) — never bundled into the public bundle. Card UUIDs are
      shared across languages so progress carries over.

Spoken surfaces (SOC, missions, Ask Cypher, lesson narration):

- [ ] Every new/edited spoken line is pre-rendered in its speaker's voice
      (`--language fr-FR` / `es`) and registered in `briefingAudio.js`;
      coverage test green. No captions for SOC speech — a line without
      audio is a bug, not a fallback.
- [ ] Voice passes the native bar in the glossary casting table; ES
      native-speaker pass done before any marketing spend; FR reviewed
      by Spencer.
- [ ] Pronunciation notes applied: hostnames spoken (`target point lab`
      / `target punto lab`), acronyms letter-by-letter in-language,
      objective numbers as words, commands announced as staying English.
- [ ] Listen end-to-end on a phone (the path learners walk): briefing,
      summary with objectives in order, closing, beats — no silent gaps,
      no wrong-language lines, no clipped first/last words.

Lesson videos (see `LOCALIZATION-VIDEO-QUEUE.md`):

- [ ] Script is verbatim the translated lesson text — no condensation,
      no added examples. A text edit after render re-queues the video.
- [ ] Burned-in subtitles in the narration language match the audio.
- [ ] Faststart MP4 (moov first, 48 kHz stereo AAC) — the EN
      `sec-malware` original showed black on iOS Safari without it.
- [ ] R2 object key and poster follow the manifest; player picks the
      video by UI language and falls back to EN only when the localized
      render does not exist yet (never a dead player).

Sign-off:

- [ ] Automated gate green, this checklist walked, glossary updated,
      queue manifest status updated in the same PR.
