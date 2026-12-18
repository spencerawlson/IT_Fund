# Lesson video render queue — FR / ES (phase 2C, 2026-12-17)

Machine-readable manifest: `docs/localization-video-queue.json` (18
entries). This doc is the human contract; the JSON is what a render job
or a status PR edits. Companions: `docs/LOCALIZATION.md`,
`docs/LOCALIZATION-GLOSSARY.md` (voice casting + pronunciation),
`docs/LOCALIZATION-QA.md` (checklist).

## Order and cadence

- **Security+ first** (the wedge, `docs/LOCALIZATION.md` phase 2), in
  lesson order: `sec-concepts`, `sec-threats`, `sec-malware`,
  `sec-crypto`, `sec-iam`, `sec-architecture`, `sec-ops`,
  `sec-governance`, `sec-ai-apps`. CISSP entries are added to the same
  manifest, same shape, once Security+ completes in both languages.
- **FR before ES within each lesson**, so a lesson finishes in both
  languages before the queue moves on.
- **3 renders/day** across both languages (Spencer's EN cadence). One
  entry = one render. 18 entries = 6 render days once unblocked.
  `batchDay` in the manifest is the earliest render day after unblock,
  not a calendar promise.
- Every entry starts `blocked-on-lesson-translation`: a video cannot
  render before its lesson body is translated, because of the verbatim
  rule below. Status flow: `blocked-on-lesson-translation` →
  `ready-to-render` → `rendering` → `qa` → `live`. Update the manifest
  in the same PR that changes the state.

## Verbatim script rule (non-negotiable)

Narration script = the translated lesson text, **word for word** — the
EN precedent (`sec-malware`, 7m20s, 1920×1080, script = lesson text).
No condensation, no added examples, no reordering for flow. Condensed
cuts are social-only and never enter this queue. Any edit to a
translated lesson after its render **re-queues that entry** (status back
to `ready-to-render`); a video that no longer matches the page is a bug
of the same class as a silent SOC line.

Spoken-form respellings from the glossary pronunciation notes (hostnames,
acronyms, numbers) are the only allowed script/page divergence, and each
one is noted in the render PR.

## Voice

One native narrator per language for the whole Security+ track — fr-FR
for FR, neutral ES for ES — per the glossary casting table. Lesson
narration is not Cypher/Sentinel/Patch; character voices stay in the
SOC/missions. A narrator who does not pass as native does not ship.

## Format and R2 paths

- 16:9, 1920×1080, MP4 **faststart** (moov first), 48 kHz stereo AAC,
  burned-in subtitles in the narration language. (The original EN
  `sec-malware` upload without faststart showed a black player on iOS
  Safari; do not repeat it.)
- Bucket `road2cissp-videos` (public, Spencer approved 2026-12-16 for
  EN). MP4s are never committed to git.
- EN keys are flat (`sec-malware-verbatim-16x9-faststart.mp4`). FR/ES
  keys are language-prefixed so locales never collide:
  `fr/<lessonId>-verbatim-16x9-fr-faststart.mp4`,
  `es/<lessonId>-verbatim-16x9-es-faststart.mp4`, under the same public
  base as EN. Confirm bucket/base before the first localized upload.
- Poster per language: `/<lessonId>-video-poster-<lang>.jpg` (EN pattern:
  `/sec-malware-video-poster.jpg`).

## Player behaviour (when entries go live)

The lesson player (`WALKTHROUGH_VIDEO_FOR` in
`src/pages/academy/LessonView.jsx`) picks the video by UI language.
Until a localized render is `live`, FR/ES learners see the EN video if
one exists (today: only `sec-malware`) or the honest coming-soon note —
never a dead player, never a wrong-language video presented as localized.
Wiring the per-language lookup is part of the first `live` entry's PR,
not this docs PR.

## Per-entry QA gates

Recorded in each manifest entry; summarized in `LOCALIZATION-QA.md`:
translation merged + `locale-qa` green → native voice check → verbatim
script diff → subtitles match audio → faststart/iOS phone playback →
manifest status + player entry updated in the same PR.

## Background-music toggle (2026-12-17)

Music is baked into each MP4's single AAC track, so the player cannot
unmix it. Every lesson video therefore also ships a music-free twin on
R2 — same video stream, voice stem only — keyed by inserting
`-nomusic` before `.mp4` (e.g. `net-osi-fr-verbatim-16x9-nomusic.mp4`).
Generate twins with `road2cissp-lessons/make_nomusic.py` (remux, no
visual re-render) and upload them alongside the music version; future
renders must produce both. The player toggle remembers the learner's
choice in localStorage (`r2c-lesson-video-music`, default on) and
falls back to the music version if a twin is missing.
