# CISSP Phase 2 — first slice + queue-1 batch

Status: first slice merged in PR #294; queue-1 batch implemented in its own
PR, not merged/deployed by the author.
Marketing copy is unchanged: the platform still "covers all 8 CISSP domains".

## What shipped in the first slice (PR #294)

1. **Versioned objective map** (`src/data/academy/cisspPhase2.js`, exporter-only):
   the current ISC2 outline (effective 15 April 2024) is the production map;
   the outline effective 15 April 2027 (Domain 1 renamed, all domains
   reweighted) is recorded separately with `production: false`. Production
   exam weights do **not** switch to 2027. 2027 objective wording is carried
   forward and marked `carried-forward-pending-verification` — verify against
   the published 2027 outline before any switch. Served to subscribers only
   at `GET /api/content/cissp-phase2` (no judgment-question bodies there).
2. **Relevance tiers**: CISSP-track cards + reviewed judgment questions are
   `core`; other tracks' domain-tagged cards are `supplementary`. The exam
   sampler fills at least half of each domain quota from core when supply
   allows. Domain quotas/weights are untouched (Phase 1 audit: pool was
   2,296 cards, only 214 CISSP-track).
3. **Six reviewed judgment questions** (2 each in Domains 2, 5, 6): original
   fictional scenarios, 4 options with a rationale per option, objective
   ID + outline version, difficulty, takeaway, stable UUIDs, varied correct
   positions (authored order preserved server-side). Premium bodies are
   API-only: they live in `backend/data/content.json` via the exporter and
   reach learners only inside a built exam. English-first; FR/ES are
   `translationsPending`, and judgment questions join only English-served
   exams so a future FR/ES exam never mixes them in untranslated.
4. **Two decision-board missions** (premium-only, SOC briefing, 2D
   evidence/decision board, phone-playable, English-first with FR/ES
   follow-up identified in the UI):
   - `op-access-after-transfer` — Access After the Transfer (Domain 5)
   - `op-restore-before-signoff` — Restore Before You Sign Off (Domain 6)

   Framework extension: explicit `shape` dispatch (`lab-soc` /
   `lab-terminal` / `decision-board`), lab-optional attempts
   (`mission_attempts.lab_session_id` is now nullable — migration
   `c15sp2027ph2`), server-side findings gating (decisions locked until
   every evidence card is inspected; report filing gated on the other
   objectives), score parity (complete run totals 100 like lab missions)
   and XP parity (80 XP on first completion only, replay 0). Operation
   Broken Shield and Operation Packet Flood are unchanged in behaviour.

## Queue-1 batch (this PR)

5. **Six more reviewed judgment questions** (the next 2 each in Domains
   2, 5, 6 from the backlog below), same format as the first six — 12 in
   total, 4 per domain:
   - Domain 2: The acquisition data room (objective 2.1); Labels nobody
     applied (2.5).
   - Domain 5: Dormant service accounts (5.5); MFA fatigue at the help
     desk (5.2).
   - Domain 6: The pentest scope argument (6.2); Metrics that hide the
     breach (6.5).

   Original fictional wording, per-option rationales, difficulty, takeaway,
   fresh stable UUIDs (no existing UUID reused or edited), varied correct
   positions, premium bodies API-only via the exporter (public-bundle
   canary-tested), English-first with FR/ES `translationsPending`.
   The sampler now serves **2 judgment questions per domain per exam**
   (rotating through the pool of 4) instead of repeating the whole set
   every attempt; exam length, domain quotas and the core floor are
   unchanged.
6. **Seen-card deprioritisation** in the exam sampler (all certs): cards
   and judgment questions from a learner's prior exams are deprioritised
   — unseen first within every pool (judgment, core, supplementary,
   other certs, shortfall filler), seen only as filler. Never excluded:
   with everything seen, quotas still fill. No DB migration and no
   billing/auth/access change: the seen set is read server-side from the
   learner's existing progress JSON (the current/last exam session's
   questions plus `questionIds` now recorded on finished attempts,
   kept on the 3 newest attempts per cert to bound the progress payload;
   merge strips them from older attempts). Any progress-read failure
   degrades to no deprioritisation, never a failed exam. Caveat: the
   server reads the synced progress copy, so an attempt finished seconds
   earlier on a device that has not synced yet (2s debounce) may not be
   reflected — the following exam will be.

## Backlog — remaining 12 scenarios (not implemented)

Titles/domains only, mirrored in `CISSP_SCENARIO_BACKLOG`
(`src/data/academy/cisspPhase2.js`). None is served as a question or
mission yet. Done in queue-1: The acquisition data room, Labels nobody
applied, Dormant service accounts, MFA fatigue at the help desk, The
pentest scope argument, Metrics that hide the breach.

| # | Scenario | Domain |
|---|----------|--------|
| 1 | The executive exception that never expires | 1 |
| 2 | Risk acceptance signed by the wrong owner | 1 |
| 3 | The key ceremony shortcut | 3 |
| 4 | Fail-open by design | 3 |
| 5 | The flat network merger | 4 |
| 6 | DNS as the exfiltration road | 4 |
| 7 | The incident nobody declared | 7 |
| 8 | Evidence handled like IT tickets | 7 |
| 9 | Change freeze, emergency patch | 7 |
| 10 | The dependency nobody vetted | 8 |
| 11 | Secrets in the build pipeline | 8 |
| 12 | The AI feature with no owner | 8 |

## Follow-ups (explicit, not silently assumed done)

- FR/ES translation of both missions (briefing voices included) — until
  then they are labelled English-first. (The twenty-four judgment
  questions and the 62 diagnostic questions are translated; see below.)
- Verify 2027 objective wording against the published outline; switch
  production weights only on/after 15 April 2027 as its own change.
- Signed-in + phone visual verification of the decision board after merge
  (unit tests cover rendering/gating; no live check was done in PR #294).
- Next scenario batch from the 12 above (Domains 1/3/4/7/8 have no
  judgment questions yet).

## Game-plan slice 1 (Dec 19, 2026)
- Domain 3 Deep Dive (`cissp-d3b`): objectives-first lesson (3.2/3.3/3.5–3.10) + 30 original cards. FR/ES body + cards translated 2026-12-19 (queue entry removed).
- Six more judgment questions (2 each D2/D5/D6): 18 total, 6 per domain. Original fictional scenarios, FR/ES pending.

## Game-plan slice 2 (Dec 19, 2026)
- Domain 5 Deep Dive (`cissp-d5b`): objectives-first lesson (5.1–5.6) + 20 original cards. FR/ES body + cards translated 2026-12-19 (queue entry removed).
- Final six judgment questions (2 each D2/D5/D6): 24 total, 8 per domain — original 24-scenario plan complete. Original fictional scenarios, FR/ES pending.
- Distractor repair: earlier 12 judgment questions rewritten length-balanced (correct was longest in 12/12); length test now covers all 24 (correct never longest, shortest ≥80% of longest).

## Game-plan slice 3 (Dec 19, 2026)
- Diagnostic pre-test (`/academy/cissp/diagnostic`): 62 original questions, exactly one per official ISC2 objective (outline effective 15 April 2024, 62 objectives 12/6/10/3/6/5/15/5; audit item 3 replaced the invented 35-objective internal map), each routed to the lesson that teaches it. Counts follow objective counts, not exam weights. Objective traceability (`CISSP_OBJECTIVE_TRACEABILITY`) maps every objective to lessons/decks/labs plus judgment/diagnostic question ids in the export. The exporter asserts full objective coverage so none can silently drop out. No timer, no pass/fail; report ranks weak domains/objectives weakest-first with an ordered study plan. Free with a signed-in account (Spencer, 2026-12-19): `GET /api/content/cissp-diagnostic` serves questions with answers withheld, `POST /api/content/cissp-diagnostic/score` scores server-side — breakdown + study plan free, missed-question review subscriber-only. Correct option is never the longest (exporter + backend tests pin this). FR/ES shipped 2026-12-19 (see Diagnostic FR/ES below).
- Domain 6 Deep Dive (`cissp-d6b`): objectives-first lesson (6.1–6.5) + 20 original cards. FR/ES body + cards translated 2026-12-19 (queue entry removed).
- Census: 225 decks/lessons, 3,289 cards, sitemap 359.

## Game-plan slice 4 (Dec 19, 2026)
- Domain 4 Deep Dive (`cissp-d4b`): objectives-first lesson (4.1–4.3; ISC2 has no 4.4) + 20 original cards (correct never longest). FR/ES body + cards translated 2026-12-19 (queue entry removed; CISSP 23/24 with cissp-d8b still queued, 66 translated lessons/lang, 657 translated cards/lang).
- Census: 226 decks/lessons, 3,309 cards, sitemap 360.
## Judgment FR/ES (Dec 19, 2026)
- All 24 judgment questions translated fr-FR (`vous`) + neutral es (`tú`): stem, 4 options, 4 rationales and takeaway each, in exporter-only `src/data/academy/i18n/cissp-judgment.{fr,es}.js`, keyed by the shared question UUID with options in authored order (`correctIndex` unchanged). Commands/code and exam acronyms (MFA, DLP, SSD, RTO/RPO, ABAC…) stay English per `docs/LOCALIZATION-GLOSSARY.md`.
- Exporter validates completeness (every UUID, no extras, 4 options) and the length-bias guard in each language (correct never longest/tied, shortest ≥80% of longest); overlays ship only in `backend/data/content.json` (`cisspPhase2.judgmentI18n`), never the public bundle (canary-tested). `translationsPending` is now `[]` for judgment questions (and, since the diagnostic slice below, for the diagnostic too).
- Serving: judgment questions join the CISSP exam in the served language. The exam flip stays all-or-nothing — a fr/es CISSP exam serves only when the whole card pool AND every judgment overlay are complete in that language; until the card pool completes (555/2,356 pool cards translated at this slice), a fr/es request still serves the English exam labelled `en`, judgment questions included in English. No language mixing, no silently dropped judgment questions.

## Game-plan slice 5 (Dec 19, 2026)
- Domain 8 Deep Dive (`cissp-d8b`): objectives-first lesson (8.1–8.5) + 20 original cards (4 per objective, correct never longest). FR/ES body + cards translated 2026-12-19 (queue entry removed; CISSP 25/25, 68 translated lessons/lang, 697 translated cards/lang, queue empty).
- Census: 227 decks/lessons, 3,329 cards, sitemap 361.

## Game-plan slice 6 (Dec 19, 2026)
- Domain 7 Deep Dive (`cissp-d7b`): objectives-first lesson (7.1–7.15) + 20 original cards (covering all 15 objectives, correct never longest, shortest ≥80% of longest). FR/ES body + cards translated 2026-12-19 (queue entry removed; CISSP 25/25, queue empty).
- Census: 228 decks/lessons, 3,349 cards, sitemap 362.

## Diagnostic FR/ES (Dec 19, 2026)
- All 62 diagnostic questions translated fr-FR (`vous`) + neutral es (`tú`): stem, 4 options, 4 rationales and takeaway each, in exporter-only `src/data/academy/i18n/cissp-diagnostic.{fr,es}.js`, keyed by the shared question UUID with options in authored order (`correctIndex` unchanged). Commands/code and exam acronyms (MFA, DLP, SSD, BIA, SIEM, SBOM…) stay English.
- Exporter validates completeness (40/40 per language, no extras, 4 options) and the length-bias guard in each translated language (correct never longest/tied, shortest ≥80% of longest); overlays ship only in `backend/data/content.json` (`cisspPhase2.diagnosticI18n`), never the public bundle (canary-tested). `translationsPending` is now `[]` for the diagnostic; census reports `cisspDiagnosticTranslated {fr: 40, es: 40}`.
- Serving: `GET /content/cissp-diagnostic?lang=fr|es` and `POST .../score?lang=fr|es` serve the overlay (all-or-nothing per language, unknown language → English); the response `lang` names what was served. Answers stay withheld in the GET payload in every language; the subscriber missed review is translated, scoring unchanged. The page passes the UI language; domain titles localize via `exam.domain.cissp.*` and objective titles via `diagnostic.objectiveTitle.*` locale keys. The old "questions are in English" note is removed.

## Audit P2 slice A — judgment D1/D3/D4/D7/D8 (Dec 19, 2026)
- Ten more reviewed judgment questions (2 each D1/D3/D4/D7/D8) from the
  backlog above: D1 executive exception (1.1), wrong-owner risk acceptance
  (1.2); D3 key ceremony (3.2), fail-open (3.1); D4 flat-network merger
  (4.1), DNS exfiltration (4.2); D7 undeclared incident (7.2), evidence
  handling (7.4); D8 unvetted dependency (8.1), pipeline secrets (8.2).
  34 total (8 each D2/D5/D6, 2 each D1/D3/D4/D7/D8), original fictional
  scenarios, per-option rationales, length-balanced EN (correct never
  longest, shortest ≥80% of longest).
- All 10 translated fr-FR (`vous`) + neutral es (`tú`) in the same
  exporter-only overlays, shared UUIDs, same option order, same length
  guard; census `cisspJudgmentTranslated {fr: 34, es: 34}`.
- Sampler: already domain-generic (2 judgment questions per domain quota),
  so the new domains rotate in with no wiring change — a 100-question exam
  now serves 16 judgment questions (2 per domain × 8 domains). Seen
  deprioritisation still applies; D1/D3/D4/D7/D8 pools hold exactly the 2
  served, so those repeat across attempts until the pools grow.
- Remaining backlog: 2 scenarios (Change freeze, emergency patch — D7;
  The AI feature with no owner — D8).

## Judgment grow batch — D1/D3/D4/D7/D8 to 4 each (Dec 19, 2026)
- Ten more reviewed judgment questions (2 each D1/D3/D4/D7/D8), including
  the last two backlog scenarios: D1 new sub-processor abroad (1.3),
  backups succeed / recovery misses RTO (1.4); D3 colocation tailgating
  (3.3), lift-and-shift cloud (3.4); D4 IPv6 firewall bypass (4.1),
  contractor VPN reach (4.3); D7 change freeze / emergency patch (7.1),
  stale-data failover (7.3); D8 AI feature with no owner (8.1), rebuilt
  untested release artifact (8.3). 44 total (8 each D2/D5/D6, 4 each
  D1/D3/D4/D7/D8), original fictional scenarios, per-option rationales,
  length-balanced EN/FR/ES (correct never longest, shortest ≥80% of
  longest; the exporter now gates EN length too, not only FR/ES).
- All 10 translated fr-FR (`vous`) + neutral es (`tú`) in the same
  exporter-only overlays, shared UUIDs, same option order, same length
  guard; census `cisspJudgmentTranslated {fr: 44, es: 44}`.
- Sampler unchanged (2 judgment questions per domain, 16 per exam);
  every pool now holds at least twice the served count, so seen-question
  deprioritisation rotates all domains to unseen questions.
- Backlog refreshed to 2 new ideas (D1 acquisition due diligence, D4
  lookalike domain / email authentication).

## Audit B-013 — CISSP exam is 100% CISSP material (Dec 21, 2026)
- Supersedes the 50% core floor above: only 52 of 100 exam questions were
  CISSP material (16 judgment + 36 CISSP-track cards); the other 48 were
  other tracks' domain-tagged recall cards. The core pool is now 334
  CISSP-track cards (D1 42, D2 44, D3 35, D4 35, D5 49, D6 49, D7 35,
  D8 45) + 64 judgment questions (8/domain), so every domain fills its
  quota from core alone with at least twice the needed card supply.
- Sampler (`backend/content.py`): CISSP pool = CISSP-track cards only;
  supplementary cards are excluded entirely, including shortfall filler
  and fallback distractors. A domain whose core supply ever fell short
  serves short and is named in `shortfalls` instead of padding. The
  payload reports `composition` (core/supplementary/judgment/cards,
  per-domain counts, outline version) so the guarantee is checkable.
- Weights unchanged: current ISC2 outline effective 15 April 2024
  (16/10/13/13/13/12/13/10). The 15 April 2027 weights are NOT adopted
  early. `coreFloorFraction` is 1 and the exporter hard-fails below 1.
- FR/ES (B-019): every core card and judgment question is translated, so
  fr/es requests now serve a real fr/es CISSP exam; the all-or-nothing
  flip still returns honest English (`lang: "en"`, notice up) if any
  core overlay is missing or incomplete. Note ISC2 offers the real exam
  in Spanish but not French — the French exam is a study aid.
