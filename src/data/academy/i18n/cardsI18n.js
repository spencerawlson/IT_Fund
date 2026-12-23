// Translated flashcard / puzzle / deck-title overlays, keyed by language,
// then deck id, then card (or puzzle) UUID.
// AUTHORING SOURCE ONLY: read by scripts/export-content.mjs, which ships
// premium translations behind the entitled content API (backend/content.py,
// ?lang=fr|es on /content/deck and /content/exam) and bundles only the FREE
// decks' translations plus translated deck titles/summaries (already-public
// structure) into src/data/content-public.js. The app must never import this
// module directly — it would bundle every premium translated answer for
// anonymous visitors (audit P0-1, the premium-bundle rule, same as
// lessonContentI18n.js). Frontend reads cards via src/lib/content.js with a
// lang argument.
//
// THE SHARED-UUID RULE: a card's identity is its UUID (tuple element 0 in
// src/data/academy/<track>.js); progress (Leitner box, mastery, review
// queue) is keyed by that UUID. A translation is an overlay ON THE SAME
// UUID — never a new card, never a new UUID, never a bumped `rev` for
// translation alone — so switching language mid-deck keeps progress
// untouched. Same for puzzles (uuid in src/data/academy/interactive.js).
// Keying by UUID (not position) means reordering/inserting English cards
// never misaligns a translation, and a missing UUID simply means "not
// translated yet" (detectable, reported — never a silent mix).
//
// Shape per language (all fields optional except a card's q/a/x/wrong,
// which travel together):
//   {
//     '<deck-id>': {
//       title: '…', summary: '…',              // structure overlay (public)
//       cards:   { '<card-uuid>':   { q, a, x, wrong: [/* same count as EN */] } },
//       puzzles: { '<puzzle-uuid>': { prompt, x, items? } },
//     },
//   }
// Puzzle `items` is only for `order` puzzles, translated IN THE SAME
// correct order; answer/tolerance/unit/goal/widget are language-neutral
// and are never duplicated here.
//
// Adding a translation: author src/data/academy/i18n/<track>.<lang>.js in
// the shape above, spread it into the language below, then run
// node scripts/export-content.mjs. The exporter validates every UUID
// exists in its deck and every `wrong`/`items` array has the English
// length — an unknown UUID or a wrong-length array is a hard export error
// (typo guard), so a translation can never silently attach to the wrong
// card. Fallback contract (same as lessons): unknown/absent lang, or
// content not yet translated, serves English and the response names the
// language actually served ("lang": "en").
//
// Mechanism landed 2026-12-17 (PR #263) with empty overlays. First
// content tranche (2026-12-17): the five FREE decks are fully translated
// fr-FR + es (57/57 cards, 7/7 puzzles, deck titles/summaries —
// free-decks.<lang>.js). Second tranche (2026-12-17): the nine Security+
// decks (124/124 cards, 6/6 puzzles — security.<lang>.js), so every
// Security+ deck serves whole in fr/es. Third tranche (2026-12-17): the
// CISSP decks (214/214 cards then, 5/5 puzzles — cissp.<lang>.js), so
// every CISSP deck serves whole in fr/es; the four deep-dive decks
// cissp-d3b/d4b/d5b/d6b (80 more cards, 294 CISSP cards total) followed
// 2026-12-19. Fourth tranche (2026-12-17):
// the six remaining Cyber beginner decks (182/182 cards, 1/1 puzzle —
// cyber.<lang>.js; cy-linux was already in the free tranche), so the
// whole Cyber beginner tier serves in fr/es. Rollout next
// (docs/LOCALIZATION.md): the remaining tracks; an exam flips to fr/es
// only when its whole cert pool is translated (all-or-nothing — see
// backend/content.py; the cissp pool spans 136 decks / 2,296 cards across
// tracks and the secplus pool also spans cyber-track decks), so exams
// still serve English and report it. Catalogue tranche (2026-12-17):
// title/summary-only overlays for the remaining decks (189 then;
// cissp-d3b/d4b/d5b/d6b left this file when their cards landed 2026-12-19)
// (catalogue-titles.<lang>.js), so every lesson/deck title renders in
// fr/es while untranslated cards still serve English and report it.
// Fifth tranche (2026-12-19): the whole Git track (8 decks, 80/80
// cards, 2/2 puzzles — git.<lang>.js, with its 8 lesson bodies), so
// Git serves whole in fr/es; census 777 cards / 53 decks per language.
// Sixth tranche (2026-12-19): Python py-flow … py-testing-packaging
// (7 decks, 75/75 cards, 6/6 puzzles — python.<lang>.js, with the 8
// Python lesson bodies; py-basics cards were already in the free
// tranche and py-security-tools remains), so Python serves whole in
// fr/es except its last lesson; census 852 cards / 60 decks.
// Seventh tranche (2026-12-20): py-security-tools (10 cards, 1 puzzle
// — Python complete 9/9 lessons and decks) plus the first 6 Routing
// decks rt-fundamentals … rt-isis (61/61 cards, no puzzles —
// routing.<lang>.js), with their lesson bodies and the free
// cl-concepts lesson body (its cards were already in the free
// tranche); census 923 cards / 67 decks / 28 puzzles. Eighth
// tranche (2026-12-20): the last 4 Routing decks rt-bgp,
// rt-redistribution, rt-routing-security and
// rt-routing-troubleshooting (41/41 cards — Routing complete 10/10
// lessons and decks) plus Cloud cl-core-services …
// cl-containers-iac (70/70 cards, 2 puzzles — cloud.<lang>.js),
// with their lesson bodies; census 1,034 cards / 76 decks /
// 30 puzzles. Ninth tranche (2026-12-21): Cloud finisher
// cl-security, cl-ccsp, cl-sre (31/31 cards, 1 puzzle — Cloud
// complete 9/9 lessons and decks) plus Cyber cy-threat-intel,
// cy-detection-labs and cy-vulns (60/60 cards — cyber.<lang>.js;
// cy-threat-actors/cy-malware cards were already translated),
// with their lesson bodies (Cyber 13/37 lessons); census 1,125
// cards / 82 decks / 31 puzzles. Tenth tranche (2026-12-21):
// Cyber cy-cloud-arch … secplus-soc-scenarios (213/213 cards —
// Cyber 21/37 lessons; census 1,338 cards / 88 decks).
// Eleventh tranche (2026-12-21): secplus-hardening-vuln …
// secplus-cloud-scenarios (200/200
// cards, no puzzles — Cyber 29/37 lessons), with their lesson
// bodies; census 1,538 cards / 96 decks / 31 puzzles (1,564 after
// the 26 CISSP audit cards). Twelfth tranche (2026-12-22):
// secplus-netarch-scenarios … secplus-thirdparty-scenarios
// (191/191 cards, no puzzles — Cyber complete 37/37 lessons),
// with their lesson bodies; census 1,755 cards / 104 decks /
// 31 puzzles. Correct-answer length ranks in this tranche are
// near-uniform per language (fr 50/46/48/47, es 46/48/49/48,
// longest→shortest), keeping every overlay pool inside the
// exporter's 20–30% per-rank guard. Thirteenth tranche
// (2026-12-22): AWS SAA saa-iam … saa-databases (144/144 cards, no
// puzzles — AWS SAA 8/11 lessons), with their lesson bodies; census
// 1,899 cards / 112 decks / 31 puzzles. Correct-answer length ranks
// in this tranche are uniform per language (36/36/36/36,
// longest→shortest). Fourteenth tranche (2026-12-22): AWS SAA
// finisher saa-caching-cdn, saa-compute-cost, saa-storage-cost
// (54/54 cards — AWS SAA complete 11/11 lessons) plus CySA+
// cysa-soc-foundations … cysa-vuln-management (130/130 cards —
// CySA+ 5/8 lessons), no puzzles, with their lesson bodies; census
// 2,083 cards / 120 decks / 31 puzzles. Correct-answer length ranks
// in this tranche are near-uniform per language (47/45/47/45,
// longest→shortest; AWS SAA 14/13/14/13, CySA+ 33/32/33/32).
// Fifteenth tranche (2026-12-22): CySA+ finisher
// cysa-incident-response, cysa-attack-frameworks, cysa-reporting
// (69/69 cards — CySA+ complete 8/8 lessons) plus AWS Security
// awss-threat-detect … awss-monitor-analyze (67/67 cards — AWS
// Security 5/10 lessons), no puzzles, with their lesson bodies;
// census 2,219 cards / 128 decks / 31 puzzles. Correct-answer
// length ranks in this tranche are near-uniform per language
// (36/36/32/32, longest→shortest; CySA+ 19/18/16/16, AWS Security
// 17/18/16/16). With the CySA+ pool complete, the CySA+ exam now
// serves fr/es under the all-or-nothing pool rule (pinned in
// backend/test_content.py); the AWS Security pool is not complete
// yet and still reports English. Sixteenth tranche (2026-12-22):
// AWS Security finisher awss-network-security … awss-governance
// (94/94 cards — AWS Security complete 10/10 lessons) plus AI
// Engineering ai-ml-basics … ai-llm-basics (34/34 cards, 2 puzzles —
// AI 3/9 lessons), with their lesson bodies; census 2,347 cards /
// 136 decks / 33 puzzles. Correct-answer length ranks in this
// tranche are near-uniform per language (33/33/32/30,
// longest→shortest; AWS Security 24/24/23/23, AI 9/9/9/7). With
// the AWS Security pool complete, the AWS Security exam now serves
// fr/es under the all-or-nothing pool rule (pinned in
// backend/test_content.py); the AI pool is not an exam pool and its
// remaining decks still report English. Seventeenth tranche
// (2026-12-22): AI Engineering finisher ai-rag … ai-governance
// (64/64 cards, 1 puzzle — AI complete 9/9 lessons) plus Terraform
// tf-iac-basics, tf-core-workflow (22/22 cards, 2 puzzles —
// Terraform 2/9 lessons), with their lesson bodies; census 2,433
// cards / 144 decks / 36 puzzles. Correct-answer length ranks in
// this tranche are near-uniform per language (22/21/22/21,
// longest→shortest; AI 16/16/16/16, Terraform 6/5/6/5). Eighteenth
// tranche (2026-12-22): Terraform finisher tf-resources …
// tf-prod-security (71/71 cards, 1 puzzle — Terraform complete
// 9/9 lessons) plus C++ cpp-basics (10/10 cards, 2 puzzles — C++
// 1/9 lessons), with their lesson bodies; census 2,514 cards /
// 152 decks / 39 puzzles. Correct-answer length ranks in this
// tranche are near-uniform per language (fr 22/19/20/20, es
// 21/19/20/21, longest→shortest; Terraform 18/18/18/17). Nineteenth
// tranche (2026-12-22): C++ finisher cpp-types … cpp-safety (80/80
// cards, 1 puzzle — C++ complete 9/9 lessons), with their lesson
// bodies; census 2,594 cards / 160 decks / 40 puzzles. Correct-
// answer length ranks in this tranche are uniform per language
// (20/20/20/20, longest→shortest). C++ is not an exam pool, so no
// exam flips under the all-or-nothing pool rule. Twentieth
// tranche (2026-12-23): Go go-basics … go-stdlib-testing (80/80
// cards, 3 puzzles — Go complete 8/8 lessons), with their lesson
// bodies; census 2,674 cards / 168 decks / 43 puzzles. Correct-
// answer length ranks in this tranche are uniform per language
// (20/20/20/20, longest→shortest). Go is not an exam pool, so no
// exam flips under the all-or-nothing pool rule. Twenty-first
// tranche (2026-12-23): Rust rust-basics … rust-concurrency (80/80
// cards, 3 puzzles — Rust complete 8/8 lessons), with their lesson
// bodies; census 2,754 cards / 176 decks / 46 puzzles. Correct-
// answer length ranks in this tranche are uniform per language
// (20/20/20/20, longest→shortest). Rust is not an exam pool, so no
// exam flips under the all-or-nothing pool rule. Twenty-second
// tranche (2026-12-23): SQL sql-basics … sql-transactions-security
// (80/80 cards, 3 puzzles — SQL complete 8/8 lessons), with their
// lesson bodies; census 2,834 cards / 184 decks / 49 puzzles.
// Correct-answer length ranks in this tranche are uniform per
// language (20/20/20/20, longest→shortest). SQL is not an exam
// pool, so no exam flips under the all-or-nothing pool rule.
// Twenty-third tranche (2026-12-23): Docker docker-basics …
// docker-ops (80/80 cards, 2 puzzles — Docker complete 8/8
// lessons), with their lesson bodies; census 2,914 cards / 192
// decks / 51 puzzles. Correct-answer length ranks in this tranche
// are uniform per language (20/20/20/20, longest→shortest).
// Docker is not an exam pool, so no exam flips under the
// all-or-nothing pool rule. Twenty-fourth (final lesson) tranche
// (2026-12-23): Kubernetes k8s-basics … k8s-security (80/80 cards,
// 2 puzzles — Kubernetes complete 8/8 lessons, 228/228 lesson
// bodies per language), with their lesson bodies; census 2,994
// cards / 200 decks / 53 puzzles. Correct-answer length ranks in
// this tranche are uniform per language (20/20/20/20,
// longest→shortest). Kubernetes is not an exam pool (k8s-security
// is CISSP D8-tagged supplementary material), so no exam flips
// under the all-or-nothing pool rule.

/** Languages with card overlays (English is the source). */
export const CARDS_I18N_LANGS = ['fr', 'es'];

/** @type {Record<string, Record<string, {title?: string, summary?: string, cards?: Record<string, {q: string, a: string, x: string, wrong: string[]}>, puzzles?: Record<string, {prompt?: string, x?: string, items?: string[]}>}>>} */
import freeDecksFr from './free-decks.fr.js';
import freeDecksEs from './free-decks.es.js';
import securityFr from './security.fr.js';
import securityEs from './security.es.js';
import cisspFr from './cissp.fr.js';
import cisspEs from './cissp.es.js';
import cyberFr from './cyber.fr.js';
import cyberEs from './cyber.es.js';
import gitFr from './git.fr.js';
import gitEs from './git.es.js';
import pythonFr from './python.fr.js';
import pythonEs from './python.es.js';
import routingFr from './routing.fr.js';
import routingEs from './routing.es.js';
import cloudFr from './cloud.fr.js';
import cloudEs from './cloud.es.js';
import awsSaaFr from './aws-saa.fr.js';
import awsSaaEs from './aws-saa.es.js';
import cysaFr from './cysa.fr.js';
import cysaEs from './cysa.es.js';
import awsSecurityFr from './aws-security.fr.js';
import awsSecurityEs from './aws-security.es.js';
import aiFr from './ai.fr.js';
import aiEs from './ai.es.js';
import terraformFr from './terraform.fr.js';
import terraformEs from './terraform.es.js';
import cppFr from './cpp.fr.js';
import cppEs from './cpp.es.js';
import goFr from './go.fr.js';
import goEs from './go.es.js';
import rustFr from './rust.fr.js';
import rustEs from './rust.es.js';
import sqlFr from './sql.fr.js';
import sqlEs from './sql.es.js';
import dockerFr from './docker.fr.js';
import dockerEs from './docker.es.js';
import kubernetesFr from './kubernetes.fr.js';
import kubernetesEs from './kubernetes.es.js';
import catalogueTitlesFr from './catalogue-titles.fr.js';
import catalogueTitlesEs from './catalogue-titles.es.js';

export const CARDS_I18N = {
  // Catalogue title/summary overlays first: card-complete deck overlays
  // spread after them replace their title-only entries whole.
  fr: { ...catalogueTitlesFr, ...freeDecksFr, ...securityFr, ...cisspFr, ...cyberFr, ...gitFr, ...pythonFr, ...routingFr, ...cloudFr, ...awsSaaFr, ...cysaFr, ...awsSecurityFr, ...aiFr, ...terraformFr, ...cppFr, ...goFr, ...rustFr, ...sqlFr, ...dockerFr, ...kubernetesFr },
  es: { ...catalogueTitlesEs, ...freeDecksEs, ...securityEs, ...cisspEs, ...cyberEs, ...gitEs, ...pythonEs, ...routingEs, ...cloudEs, ...awsSaaEs, ...cysaEs, ...awsSecurityEs, ...aiEs, ...terraformEs, ...cppEs, ...goEs, ...rustEs, ...sqlEs, ...dockerEs, ...kubernetesEs },
};
