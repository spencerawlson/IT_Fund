# CISSP Phase 2 — first slice

Status: implemented in this PR; not merged/deployed by the author.
Marketing copy is unchanged: the platform still "covers all 8 CISSP domains".

## What shipped in this slice

1. **Versioned objective map** (`src/data/academy/cisspPhase2.js`, exporter-only):
   the current ISC2 outline (effective 15 April 2024) is the production map;
   the outline effective 15 April 2027 (Domain 1 renamed, all domains
   reweighted) is recorded separately with `production: false`. Production
   exam weights do **not** switch to 2027 in this slice. 2027 objective
   wording is carried forward and marked
   `carried-forward-pending-verification` — verify against the published
   2027 outline before any switch. Served to subscribers only at
   `GET /api/content/cissp-phase2` (no judgment-question bodies there).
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

## Backlog — remaining 18 scenarios (not implemented)

Titles/domains only, mirrored in `CISSP_SCENARIO_BACKLOG`
(`src/data/academy/cisspPhase2.js`). None is served as a question or
mission in this slice.

| # | Scenario | Domain |
|---|----------|--------|
| 1 | The executive exception that never expires | 1 |
| 2 | Risk acceptance signed by the wrong owner | 1 |
| 3 | The acquisition data room | 2 |
| 4 | Labels nobody applied | 2 |
| 5 | The key ceremony shortcut | 3 |
| 6 | Fail-open by design | 3 |
| 7 | The flat network merger | 4 |
| 8 | DNS as the exfiltration road | 4 |
| 9 | Dormant service accounts | 5 |
| 10 | MFA fatigue at the help desk | 5 |
| 11 | The pentest scope argument | 6 |
| 12 | Metrics that hide the breach | 6 |
| 13 | The incident nobody declared | 7 |
| 14 | Evidence handled like IT tickets | 7 |
| 15 | Change freeze, emergency patch | 7 |
| 16 | The dependency nobody vetted | 8 |
| 17 | Secrets in the build pipeline | 8 |
| 18 | The AI feature with no owner | 8 |

## Follow-ups (explicit, not silently assumed done)

- FR/ES translation of the six judgment questions and both missions
  (briefing voices included) — until then they are labelled English-first.
- Verify 2027 objective wording against the published outline; switch
  production weights only on/after 15 April 2027 as its own change.
- Signed-in + phone visual verification of the decision board after merge
  (unit tests cover rendering/gating; no live check was done in this PR).
