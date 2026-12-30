// Content export: splits the curriculum into the public subset (bundled with the
// app) and the full dataset (served by the entitled content API, backend/content.py).
//
// SOURCE OF TRUTH for content: the JS data files under src/data/ (edited by hand,
// as before). This module imports them, normalises them exactly like
// src/data/academy/index.js used to, and produces two artifacts:
//
//   backend/data/content.json  — EVERYTHING (all decks/cards, lesson bodies,
//                                module notes, puzzles, cypher notes). The
//                                backend loads it and gates premium items
//                                behind an active subscription.
//   src/data/content-public.js — the PUBLIC subset only: full structure
//                                (tracks/tiers/decks, titles, summaries, tags,
//                                card ids + counts) plus the FREE tier's card
//                                bodies, lesson bodies, puzzles and cypher
//                                notes. Premium bodies NEVER appear here.
//
// The app bundle imports only the public module (via src/data/academy/index.js),
// so an anonymous visitor's JS contains no premium lesson text, card answers,
// or exam questions. Run `node scripts/export-content.mjs` after any curriculum
// edit; scripts/export-content.test.js fails the build if the artifacts drift
// from the sources.
//
// FREE TIER (must match src/lib/subscription.js exactly — the test enforces it):
// 3 free lessons (reading) and 5 free decks (flashcards). Lesson-free and
// deck-free are different sets by design (see subscription.js).

import python from '../src/data/academy/python.js';
import network from '../src/data/academy/network.js';
import routing from '../src/data/academy/routing.js';
import security from '../src/data/academy/security.js';
import cyber from '../src/data/academy/cyber.js';
import cloud from '../src/data/academy/cloud.js';
import awsSaa from '../src/data/academy/aws-saa.js';
import cysa from '../src/data/academy/cysa.js';
import awsSecurity from '../src/data/academy/aws-security.js';
import ai from '../src/data/academy/ai.js';
import cissp from '../src/data/academy/cissp.js';
import linux from '../src/data/academy/linux.js';
import terraform from '../src/data/academy/terraform.js';
import cpp from '../src/data/academy/cpp.js';
import go from '../src/data/academy/go.js';
import rust from '../src/data/academy/rust.js';
import sql from '../src/data/academy/sql.js';
import docker from '../src/data/academy/docker.js';
import kubernetes from '../src/data/academy/kubernetes.js';
import git from '../src/data/academy/git.js';
import introIt from '../src/data/academy/intro-it.js';
import interactive from '../src/data/academy/interactive.js';
import {
  TIERS,
  RESOURCES,
  CISSP_DOMAINS,
  CISSP_DOMAINS_2027,
  SECURITY_PLUS_DOMAINS,
  SECURITY_PLUS_801_DOMAINS,
  SAA_DOMAINS,
  CYSA_DOMAINS,
  AWS_SECURITY_DOMAINS,
} from '../src/data/academy/meta.js';
// CISSP Phase 2 (exporter-only authoring, premium bodies): versioned
// objective map, relevance tiers, reviewed judgment questions, backlog.
// Exported ONLY into backend/data/content.json — never the public bundle.
import {
  CISSP_OBJECTIVE_MAP,
  CISSP_RELEVANCE,
  CISSP_JUDGMENT_QUESTIONS,
  CISSP_DIAGNOSTIC_QUESTIONS,
  CISSP_OBJECTIVE_TRACEABILITY,
  CISSP_SCENARIO_BACKLOG,
} from '../src/data/academy/cisspPhase2.js';
// Security+ hands-on exam tasks (premium): exported ONLY into
// backend/data/content.json, never the public bundle.
import SECPLUS_TASKS from '../src/data/academy/secplusTasks.js';
import { SECPLUS_801 } from '../src/data/academy/secplus801.js';
import { LESSON_CONTENT } from '../src/data/catalog/lessonContent.js';
import { LESSON_CONTENT_I18N } from '../src/data/catalog/lessonContentI18n.js';
import { CARDS_I18N, CARDS_I18N_LANGS } from '../src/data/academy/i18n/cardsI18n.js';
// CISSP judgment-question translations (exporter-only, premium): shared-UUID
// overlays keyed by question id, options in authored order. Validated in
// validateCisspPhase2 and exported ONLY into backend/data/content.json
// (cisspPhase2.judgmentI18n) — never the public bundle.
import CISSP_JUDGMENT_FR from '../src/data/academy/i18n/cissp-judgment.fr.js';
import CISSP_JUDGMENT_ES from '../src/data/academy/i18n/cissp-judgment.es.js';

export const CISSP_JUDGMENT_I18N = { fr: CISSP_JUDGMENT_FR, es: CISSP_JUDGMENT_ES };
// CISSP diagnostic translations (exporter-only): same shared-UUID overlay
// rule as the judgment questions. Validated in validateCisspPhase2 and
// exported ONLY into backend/data/content.json
// (cisspPhase2.diagnosticI18n) — never the public bundle.
import CISSP_DIAGNOSTIC_FR from '../src/data/academy/i18n/cissp-diagnostic.fr.js';
import CISSP_DIAGNOSTIC_ES from '../src/data/academy/i18n/cissp-diagnostic.es.js';

export const CISSP_DIAGNOSTIC_I18N = { fr: CISSP_DIAGNOSTIC_FR, es: CISSP_DIAGNOSTIC_ES };
import { CATALOGUE_I18N, CATALOGUE_I18N_LANGS } from '../src/data/catalog/i18n/catalogueI18n.js';
import { COURSE_META } from '../src/data/catalog/courses.js';
import { PATHS } from '../src/data/catalog/paths.js';
import { SKILLS } from '../src/data/catalog/certifications.js';
import { MODULE_NOTES } from '../src/data/moduleNotes/index.js';
import { CYPHER_NOTES } from '../src/data/cypherNotes.js';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Frozen legacy map (PR 2, plan v2.2 §4): pre-migration positional ids paired
// with their UUIDs. CLOSED — it never grows. A card/puzzle whose UUID is not
// in the map is a NEW one: it exports with the UUID and no legacyId (never
// an invented positional id). Loaded lazily so importing this module never
// fails at import time; the first normaliseTrack call fails loudly instead —
// silently exporting without legacyIds would corrupt the migration.
const LEGACY_MAP_PATH = join(dirname(fileURLToPath(import.meta.url)), 'legacy-card-ids.json');
let legacyByUuid = null;
function loadLegacyMap() {
  if (legacyByUuid) return legacyByUuid;
  let raw;
  try {
    raw = JSON.parse(readFileSync(LEGACY_MAP_PATH, 'utf8'));
  } catch {
    throw new Error('export-content: frozen legacy map missing — run node scripts/assign-card-ids.mjs first');
  }
  legacyByUuid = new Map();
  for (const entries of [raw.cards || [], raw.puzzles || []]) {
    for (const e of entries) {
      if (legacyByUuid.has(e.id)) throw new Error(`export-content: duplicate uuid ${e.id} in the legacy map`);
      legacyByUuid.set(e.id, e);
    }
  }
  return legacyByUuid;
}

// Mirror of src/lib/subscription.js (the single source of truth for the free
// tier). Duplicated here because subscription.js imports React/AuthContext and
// cannot be imported by plain Node; scripts/export-content.test.js asserts the
// two stay identical.
export const FREE_LESSON_IDS = ['net-osi', 'sec-concepts', 'py-basics', 'lx-cli', 'cl-concepts'];
export const FREE_DECK_IDS = ['net-osi', 'cy-linux', 'py-basics', 'lx-cli', 'cl-concepts'];

const FREE_DECKS = new Set(FREE_DECK_IDS);

// Normalises the raw track files into tracks -> tiers -> decks -> cards with
// stable UUID ids (PR 2). Card tuples are 6 elements:
//   [uuid, question, answer, explanation, wrongOptions, revision]
// and puzzles carry `uuid` + `rev`. The identity is the UUID: inserting or
// reordering cards never re-numbers an existing card. `legacyId` is attached
// only for pre-migration cards/puzzles found in the frozen map.
export function normaliseTrack(raw) {
  const legacy = loadLegacyMap();
  const tiers = TIERS.map((tier) => ({
    ...tier,
    decks: (raw.tiers[tier.id] || []).map((deck) => ({
      ...deck,
      trackId: raw.id,
      tierId: tier.id,
      resources: (deck.sources || []).map((id) => ({ id, ...RESOURCES[id] })).filter((r) => r.url),
      puzzles: (interactive[deck.id] || []).map((p) => {
        const { uuid, rev, ...rest } = p;
        if (!uuid || !UUID_V4.test(uuid)) {
          throw new Error(`export-content: deck ${deck.id} has a puzzle without a UUID v4 id`);
        }
        const entry = legacy.get(uuid);
        return {
          ...rest,
          id: uuid,
          deckId: deck.id,
          rev: rev ?? 1,
          ...(entry ? { legacyId: entry.legacyId } : {}),
        };
      }),
      cards: deck.cards.map(([uuid, q, a, x, wrong, rev = 1]) => {
        if (!uuid || !UUID_V4.test(uuid)) {
          throw new Error(`export-content: deck ${deck.id} has a card without a UUID v4 id (tuple: ${JSON.stringify([uuid, q])})`);
        }
        const entry = legacy.get(uuid);
        return {
          id: uuid,
          deckId: deck.id,
          trackId: raw.id,
          q,
          a,
          x,
          wrong,
          rev,
          ...(entry ? { legacyId: entry.legacyId } : {}),
        };
      }),
    })),
  }));
  return { ...raw, tiers };
}

const RAW_TRACKS = [
  python, network, routing, security, cyber, cloud, awsSaa, cysa, awsSecurity, ai,
  cissp, linux, terraform, cpp, go, rust, sql, docker, kubernetes, git, introIt,
];

export const tracks = RAW_TRACKS.map(normaliseTrack);
export const allDecks = tracks.flatMap((t) => t.tiers.flatMap((tier) => tier.decks));
export const allCards = allDecks.flatMap((d) => d.cards);

// ---- Answer-length bias guard (audit 2026-12-21, B-001/B-011/B-012) ----
// The correct option's length rank among the 4 options (1 = longest,
// 4 = shortest) must be ~uniform: a one-sided "correct is never the
// longest" rule manufactured the inverse cue (diagnostic correct was
// shortest in 85% of items; cards correct was second-longest in 58%,
// so "always pick the second-longest" scored 45.5/100 on the CISSP
// simulator with zero knowledge). Every pool/language below asserts
// each rank within tolerance of the 25% chance level instead.
export function lengthRankShares(items) {
  const counts = [0, 0, 0, 0];
  for (const { a, wrong } of items) {
    const rank = 1 + wrong.filter((w) => w.length > a.length).length;
    counts[rank - 1] += 1;
  }
  return counts.map((c) => (items.length ? c / items.length : 0));
}

export function assertLengthRankDistribution(label, items, { min = 0.2, max = 0.3 } = {}) {
  if (items.length < 40) return;
  const shares = lengthRankShares(items);
  shares.forEach((share, i) => {
    if (share < min || share > max) {
      throw new Error(
        `export-content: answer-length bias in ${label}: correct option is `
        + `${['longest', 'second-longest', 'third-longest', 'shortest'][i]} in `
        + `${(share * 100).toFixed(1)}% of ${items.length} items `
        + `(allowed ${(min * 100).toFixed(0)}-${(max * 100).toFixed(0)}% per rank; `
        + `shares ${shares.map((x) => (x * 100).toFixed(1)).join('/')}) — `
        + 'rebalance option lengths, do not just pad one distractor',
      );
    }
  });
}

function validateCardsLengthBias(cardsI18n) {
  const asItems = (cards) => cards.map((c) => ({ a: c.a, wrong: c.wrong }));
  assertLengthRankDistribution('cards (en, all)', asItems(allCards));
  for (const track of tracks) {
    const cards = track.tiers.flatMap((tier) => tier.decks.flatMap((deck) => deck.cards));
    assertLengthRankDistribution(`cards (en, track ${track.id})`, asItems(cards), { min: 0.15, max: 0.35 });
  }
  for (const tag of ['cissp', 'secplus', 'saa', 'cysa', 'awss']) {
    const pool = allDecks.filter((deck) => (deck[tag] || [null])[0])
      .flatMap((deck) => deck.cards);
    assertLengthRankDistribution(`exam pool ${tag} (en)`, asItems(pool));
  }
  const cardById = new Map(allCards.map((c) => [c.id, c]));
  for (const lang of CARDS_I18N_LANGS) {
    const overlay = cardsI18n[lang] || {};
    const entries = Object.entries(overlay);
    assertLengthRankDistribution(`cards (${lang} overlay, all)`,
      entries.map(([, c]) => ({ a: c.a, wrong: c.wrong })));
    const byTrack = new Map();
    for (const [id, c] of entries) {
      const trackId = cardById.get(id)?.trackId;
      if (!byTrack.has(trackId)) byTrack.set(trackId, []);
      byTrack.get(trackId).push({ a: c.a, wrong: c.wrong });
    }
    for (const [trackId, items] of byTrack) {
      assertLengthRankDistribution(`cards (${lang} overlay, track ${trackId})`, items, { min: 0.15, max: 0.35 });
    }
    const cisspPool = allDecks.filter((deck) => (deck.cissp || [null])[0])
      .flatMap((deck) => deck.cards)
      .filter((c) => overlay[c.id])
      .map((c) => ({ a: overlay[c.id].a, wrong: overlay[c.id].wrong }));
    assertLengthRankDistribution(`exam pool cissp (${lang} overlay)`, cisspPool);
  }
}

// ---- Flashcard / puzzle / deck-title i18n overlays (mechanism, 2026-12-17) ----
// Authoring shape (src/data/academy/i18n/cardsI18n.js, exporter-only):
//   { fr: { '<deck-id>': { title?, summary?,
//                          cards:   { '<card-uuid>':   { q, a, x, wrong[] } },
//                          puzzles: { '<puzzle-uuid>': { prompt?, x?, items? } } } },
//     es: { … } }
// The shared-UUID rule: a translation overlays the SAME card UUID progress is
// keyed by — never a new card/UUID/rev. The premium-bundle rule: flattened
// premium card bodies go only to backend/data/content.json (cardsI18n /
// puzzlesI18n, flat by UUID so the deck endpoint and the exam pool both look
// up by card id); the public bundle gets free decks' translations
// (freeDeckContentI18n) plus translated deck titles/summaries for ALL decks
// (deckTitlesI18n — titles are already public structure in English, so this
// leaks nothing). Validation is a hard export error, never a silent drop:
// an unknown deck/UUID (typo guard — including a UUID filed under the wrong
// deck) or a wrong-length `wrong`/`items` array aborts the export.
const isText = (s) => typeof s === 'string' && s.trim().length > 0;

/**
 * Validate + flatten card overlays. Returns
 * { cardsI18n, puzzlesI18n, deckI18n } keyed { lang: { uuid|deckId: overlay } }
 * with every language in CARDS_I18N_LANGS present (possibly empty), so the
 * backend/frontend fallback never has to guess whether a language exists.
 */
export function flattenCardsI18n(raw = CARDS_I18N) {
  const deckById = new Map(allDecks.map((d) => [d.id, d]));
  const cardsI18n = {};
  const puzzlesI18n = {};
  const deckI18n = {};
  for (const lang of Object.keys(raw || {})) {
    if (!CARDS_I18N_LANGS.includes(lang)) {
      throw new Error(`export-content: cardsI18n has unknown language "${lang}" (expected ${CARDS_I18N_LANGS.join('/')})`);
    }
  }
  for (const lang of CARDS_I18N_LANGS) {
    cardsI18n[lang] = {};
    puzzlesI18n[lang] = {};
    deckI18n[lang] = {};
    for (const [deckId, overlay] of Object.entries(raw?.[lang] || {})) {
      const deck = deckById.get(deckId);
      if (!deck) throw new Error(`export-content: cardsI18n.${lang} names unknown deck "${deckId}"`);
      if (!overlay || typeof overlay !== 'object') {
        throw new Error(`export-content: cardsI18n.${lang}.${deckId} must be an object`);
      }
      const titleOverlay = {};
      for (const field of ['title', 'summary']) {
        if (overlay[field] !== undefined) {
          if (!isText(overlay[field])) {
            throw new Error(`export-content: cardsI18n.${lang}.${deckId}.${field} must be non-empty text`);
          }
          titleOverlay[field] = overlay[field];
        }
      }
      if (Object.keys(titleOverlay).length) deckI18n[lang][deckId] = titleOverlay;

      const cardById = new Map(deck.cards.map((c) => [c.id, c]));
      for (const [uuid, card] of Object.entries(overlay.cards || {})) {
        const english = cardById.get(uuid);
        if (!english) {
          throw new Error(`export-content: cardsI18n.${lang}.${deckId} names card UUID ${uuid} which is not in that deck`);
        }
        for (const field of ['q', 'a', 'x']) {
          if (!isText(card?.[field])) {
            throw new Error(`export-content: cardsI18n.${lang}.${deckId} card ${uuid} needs non-empty ${field}`);
          }
        }
        if (!Array.isArray(card.wrong) || card.wrong.length !== (english.wrong || []).length
          || !card.wrong.every(isText)) {
          throw new Error(
            `export-content: cardsI18n.${lang}.${deckId} card ${uuid} wrong[] must have `
            + `${(english.wrong || []).length} non-empty entries (the English count)`,
          );
        }
        cardsI18n[lang][uuid] = { q: card.q, a: card.a, x: card.x, wrong: [...card.wrong] };
      }

      const puzzleById = new Map((deck.puzzles || []).map((p) => [p.id, p]));
      for (const [uuid, puzzle] of Object.entries(overlay.puzzles || {})) {
        const english = puzzleById.get(uuid);
        if (!english) {
          throw new Error(`export-content: cardsI18n.${lang}.${deckId} names puzzle UUID ${uuid} which is not in that deck`);
        }
        const out = {};
        for (const field of ['prompt', 'x']) {
          if (puzzle?.[field] !== undefined) {
            if (!isText(puzzle[field])) {
              throw new Error(`export-content: cardsI18n.${lang}.${deckId} puzzle ${uuid} ${field} must be non-empty text`);
            }
            out[field] = puzzle[field];
          }
        }
        if (puzzle?.items !== undefined) {
          // `items` only for order puzzles, translated in the same correct
          // order; answer/tolerance/goal/widget never travel in the overlay.
          if (!Array.isArray(english.items) || !Array.isArray(puzzle.items)
            || puzzle.items.length !== english.items.length || !puzzle.items.every(isText)) {
            throw new Error(
              `export-content: cardsI18n.${lang}.${deckId} puzzle ${uuid} items[] must have `
              + `${Array.isArray(english.items) ? english.items.length : 0} non-empty entries (the English count)`,
            );
          }
          out.items = [...puzzle.items];
        }
        if (!Object.keys(out).length) {
          throw new Error(`export-content: cardsI18n.${lang}.${deckId} puzzle ${uuid} overlay is empty`);
        }
        puzzlesI18n[lang][uuid] = out;
      }
    }
  }
  return { cardsI18n, puzzlesI18n, deckI18n };
}

// ---- Catalogue structure i18n (paths/courses/modules/tracks/skills) ----
// Authoring: src/data/catalog/i18n/catalogue.<lang>.js. Titles/summaries are
// already-public structure, so the overlay ships in the public bundle as
// `catalogueI18n`. Completeness is a hard export error: every path, course
// (title/description/objectives/module title+summary), track and skill must
// be translated in every language, so a new course can never silently render
// English in fr/es (Spencer, 2026-12-17: "titles such as Network Engineering
// should also be translated").
export function validateCatalogueI18n(raw = CATALOGUE_I18N) {
  for (const lang of CATALOGUE_I18N_LANGS) {
    const o = raw?.[lang];
    if (!o) throw new Error(`export-content: catalogueI18n missing language "${lang}"`);
    const need = (cond, what) => { if (!cond) throw new Error(`export-content: catalogueI18n.${lang} missing ${what}`); };
    for (const path of PATHS) {
      need(isText(o.paths?.[path.slug]?.title), `path ${path.slug} title`);
      need(isText(o.paths?.[path.slug]?.summary), `path ${path.slug} summary`);
    }
    for (const course of COURSE_META) {
      const c = o.courses?.[course.slug];
      need(isText(c?.title), `course ${course.slug} title`);
      need(isText(c?.description), `course ${course.slug} description`);
      need(Array.isArray(c?.objectives) && c.objectives.length === course.objectives.length
        && c.objectives.every(isText), `course ${course.slug} objectives (${course.objectives.length})`);
      for (const tier of Object.keys(course.modules || {})) {
        need(isText(c?.modules?.[tier]?.title), `course ${course.slug} module ${tier} title`);
        need(isText(c?.modules?.[tier]?.summary), `course ${course.slug} module ${tier} summary`);
      }
    }
    for (const track of tracks) {
      need(isText(o.tracks?.[track.id]?.title), `track ${track.id} title`);
      need(isText(o.tracks?.[track.id]?.tagline), `track ${track.id} tagline`);
    }
    for (const skill of Object.keys(SKILLS)) need(isText(o.skills?.[skill]), `skill ${skill}`);
  }
  return raw;
}
const CATALOGUE_I18N_VALIDATED = validateCatalogueI18n();

const FLAT_CARDS_I18N = flattenCardsI18n();
validateCardsLengthBias(FLAT_CARDS_I18N.cardsI18n);

// ---- Lesson slide decks (carousel, 2026-11-23) ----
// Derived per lesson from its own body text: one Overview slide plus one
// slide per learn section (cap 5). Captions are verbatim paragraphs — an
// overview paragraph or a learn section's first paragraph — never invented
// copy. Each slide's visual (SlideDiagram.jsx) is drawn from lesson text too:
// the Overview shows the deck's section headings as a roadmap; a section shows
// its LayerStack, its "X vs Y" sides, the cheat-sheet rows it teaches, or its
// inline code terms (2026-11-23 redesign: no more generic placeholder shapes). Pure + deterministic, so the export test can pin it and
// the committed artifacts must match a fresh build. The deck rides inside
// the lesson object: the entitled API serves it with exactly the lesson's
// own gating, and the public build carries it only for the free lessons.
const SLIDE_MAX = 5;
// The kit the carousel can draw (src/components/academy/lesson/SlideDiagram.jsx).
// Every label/item below is lesson text — headings, stack names, cheat-sheet
// rows or inline code from the section itself — never invented copy.
//   roadmap   the Overview slide: the deck's own section headings, in order
//   layers    a section carrying a LayerStack: the stack's real item names
//   compare   a "X vs Y" heading: the two sides as the heading names them
//   terms     the lesson cheat-sheet rows this section teaches (term + meaning)
//   keywords  no cheat-sheet match: the section's own inline `code` terms
//   text      nothing to draw: the caption carries the slide on its own
export const SLIDE_TEMPLATES = ['roadmap', 'layers', 'compare', 'terms', 'keywords', 'text'];
const TERMS_PER_SLIDE = 3;
const KEYWORDS_PER_SLIDE = 4;
const KEYWORD_MAX_CHARS = 28;

// Words too common to tie a cheat-sheet row to one section.
const STOP = new Set(
  ('the and for with from that this into your you are can not only its when then than what which how why '
  + 'use used uses using all any one two each per via vs versus also more most less like just does did '
  + 'has have had was were will would should could must may might get gets set sets new old run runs '
  + 'out off over under after before about between other others same different instead always never '
  + 'every some many much very too own make makes made way ways time times data value values thing things '
  + 'first last next code file files type types name names list lists').split(' '),
);

const normText = (s) => ` ${String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[`*_]/g, '').replace(/[^a-z0-9.+#/-]+/g, ' ').trim()} `;
const tokensOf = (s) => [...new Set(normText(s).trim().split(/\s+/).map((w) => w.replace(/^[.\-/]+|[.\-/]+$/g, '')))]
  .filter((w) => w.length >= 3 && !STOP.has(w));

function sectionText(section) {
  return normText([section.heading, ...(section.body || []).filter((p) => typeof p === 'string')].join(' '));
}

/** Cheat-sheet rows assigned to the slide sections: each row goes to the ONE
 *  section that mentions most of its distinctive words (at least half), ties
 *  to the earliest, at most TERMS_PER_SLIDE rows per section, in sheet order. */
function assignCheatRows(sections, cheatSheet) {
  const texts = sections.map(sectionText);
  const out = sections.map(() => []);
  for (const row of cheatSheet || []) {
    if (!Array.isArray(row) || row.length < 2) continue;
    const [term, meaning] = row;
    const toks = tokensOf(term);
    if (!toks.length) continue;
    let best = -1;
    let bestScore = 0;
    texts.forEach((t, i) => {
      const hit = toks.filter((w) => t.includes(` ${w} `) || t.includes(` ${w}`)).length;
      const score = hit / toks.length;
      if (score >= 0.5 && score > bestScore) {
        best = i;
        bestScore = score;
      }
    });
    if (best >= 0 && out[best].length < TERMS_PER_SLIDE) out[best].push({ term: String(term), def: String(meaning) });
  }
  return out;
}

function inlineCodeTerms(section) {
  const seen = new Set();
  const out = [];
  for (const p of section.body || []) {
    if (typeof p !== 'string') continue;
    for (const m of p.matchAll(/`([^`]+)`/g)) {
      const term = m[1].trim();
      // A keyword must name something: skip bare symbols such as `/` or `+ - * /`.
      if (!term || term.length > KEYWORD_MAX_CHARS || !/[A-Za-z0-9]/.test(term) || seen.has(term)) continue;
      seen.add(term);
      out.push(term);
      if (out.length >= KEYWORDS_PER_SLIDE) return out;
    }
  }
  return out;
}

/** "Merge vs rebase" -> ["Merge", "rebase"]; "Services: now vs at boot" ->
 *  ["now", "at boot"]; ", and convergence" tails are dropped. Else null. */
function compareSides(heading) {
  const core = String(heading || '').replace(/^[^:]*:\s*/, '').split(/,\s*(?:and|or)\b/)[0];
  const m = /^(.+?)\s+(?:vs\.?|versus|ou|frente a|contra)\s+(.+)$/i.exec(core.trim());
  return m ? [m[1].trim(), m[2].trim()] : null;
}

const slideCache = new Map();

/**
 * Public lesson excerpt (SEO Phase 2, decision (b) — Spencer 2026-11-23):
 * the overview's FIRST paragraph, and only that paragraph. The overview is
 * a list of paragraph strings, so "first paragraph" is the first non-blank
 * string item; inline-code backticks are stripped (the only markup present
 * in first paragraphs — 11 of 222 carry backticks, no bold/link markup).
 * Measured 2026-11-23: 222/222 lessons have one, 25–78 words (mean 44.2,
 * median 43, chars 164–495), none empty, none single-paragraph. Returns ''
 * when there is no usable first paragraph — never invented copy, never a
 * later paragraph. The second paragraph and everything after it stay gated.
 */
export function deriveLessonExcerpt(lesson) {
  if (!lesson || typeof lesson !== 'object') return '';
  const first = (lesson.overview || []).find((p) => typeof p === 'string' && p.trim());
  if (!first) return '';
  return first.replace(/`/g, '').replace(/\s+/g, ' ').trim();
}

const OVERVIEW_SLIDE_TITLE = { en: 'Overview', fr: "Vue d'ensemble", es: 'Resumen' };

export function deriveLessonSlides(lessonId, lesson, lang = 'en') {
  const cacheKey = `${lang}:${lessonId}`;
  if (slideCache.has(cacheKey)) return slideCache.get(cacheKey);
  const slides = [];
  if (lesson && typeof lesson === 'object') {
    const overview = (lesson.overview || []).filter((p) => typeof p === 'string' && p.trim());
    const sections = (lesson.learn || [])
      .filter((s) => (s.body || []).some((p) => typeof p === 'string' && p.trim()))
      .slice(0, SLIDE_MAX - (overview.length ? 1 : 0));
    const cheat = assignCheatRows(sections, lesson.cheatSheet);
    if (overview.length) {
      // No diagram: the lesson outline lives only in the deck's outline
      // panel, never inside a slide card — the Overview slide is title +
      // caption, and the carousel gives the caption the stage.
      slides.push({
        title: OVERVIEW_SLIDE_TITLE[lang] || OVERVIEW_SLIDE_TITLE.en,
        caption: overview[0],
        diagram: { template: 'text', labels: [] },
      });
    }
    sections.forEach((section, i) => {
      const caption = section.body.find((p) => typeof p === 'string' && p.trim());
      const stack = (section.body || []).find((p) => p && typeof p === 'object' && p.stack)?.stack;
      const sides = compareSides(section.heading);
      const rows = cheat[i];
      const keywords = inlineCodeTerms(section);
      let diagram;
      if (stack) diagram = { template: 'layers', labels: stack.items.map((it) => it.name) };
      else if (sides) diagram = { template: 'compare', labels: sides };
      else if (rows.length) diagram = { template: 'terms', labels: rows.map((r) => r.term), items: rows };
      else if (keywords.length >= 2) diagram = { template: 'keywords', labels: keywords };
      else diagram = { template: 'text', labels: [] };
      slides.push({ title: section.heading, caption, diagram });
    });
  }
  slideCache.set(cacheKey, slides);
  return slides;
}

/** Validate the CISSP Phase 2 slice. Hard export errors, never silent
 *  drops: the objective map must keep current (production) and 2027
 *  weights separate and matching meta.js, and every judgment question
 *  must be a complete reviewed item mapped to a real objective. */
export function validateCisspPhase2(
  objectiveMap = CISSP_OBJECTIVE_MAP,
  relevance = CISSP_RELEVANCE,
  questions = CISSP_JUDGMENT_QUESTIONS,
  backlog = CISSP_SCENARIO_BACKLOG,
  diagnosticQuestions = CISSP_DIAGNOSTIC_QUESTIONS,
  judgmentI18n = CISSP_JUDGMENT_I18N,
  diagnosticI18n = CISSP_DIAGNOSTIC_I18N,
  traceability = CISSP_OBJECTIVE_TRACEABILITY,
) {
  const fail = (msg) => { throw new Error(`export-content: cisspPhase2 ${msg}`); };
  const checkWeights = (domains, expected, label) => {
    if (!Array.isArray(domains) || domains.length !== 8) fail(`${label} must list 8 domains`);
    const total = domains.reduce((s, d) => s + d.weight, 0);
    if (Math.abs(total - 100) > 0.001) fail(`${label} weights sum to ${total}, not 100`);
    for (const exp of expected) {
      const got = domains.find((d) => d.id === exp.id);
      if (!got || got.weight !== exp.weight || got.title !== exp.title) {
        fail(`${label} domain ${exp.id} drifted from meta.js (${JSON.stringify(got)})`);
      }
      if (!Array.isArray(got.objectives) || !got.objectives.length) {
        fail(`${label} domain ${exp.id} has no objectives`);
      }
    }
  };
  if (objectiveMap.current?.production !== true) fail('current outline must be the production one');
  if (objectiveMap.upcoming2027?.production !== false) fail('2027 outline must not be production yet');
  if (objectiveMap.current.version === objectiveMap.upcoming2027.version) fail('outline versions must differ');
  checkWeights(objectiveMap.current.domains, CISSP_DOMAINS, 'current outline');
  checkWeights(objectiveMap.upcoming2027.domains, CISSP_DOMAINS_2027, '2027 outline');
  if (relevance.weightsUnchanged !== true) fail('relevance tiering must not change exam weights');
  // Audit B-013: the CISSP exam is 100% CISSP material. A floor below 1
  // would re-admit other tracks' cards into the simulator, so it is a
  // hard export error, not a tuning knob.
  if (relevance.coreFloorFraction !== 1) {
    fail('coreFloorFraction must be 1 (CISSP exam is 100% core; supplementary cards are excluded)');
  }
  const objectiveIds = new Set(
    objectiveMap.current.domains.flatMap((d) => d.objectives.map((o) => o.id)),
  );
  // Official ISC2 outline effective 15 April 2024: 62 numbered objectives
  // (12+6+10+3+6+5+15+5). The pre-audit internal map had 35 invented
  // objectives reusing official ids with different meanings (A-001).
  const EXPECTED_OBJECTIVES = { 1: 12, 2: 6, 3: 10, 4: 3, 5: 6, 6: 5, 7: 15, 8: 5 };
  if (objectiveIds.size !== 62) fail(`current outline must list 62 objectives, got ${objectiveIds.size}`);
  for (const d of objectiveMap.current.domains) {
    if (d.objectives.length !== EXPECTED_OBJECTIVES[d.id]) {
      fail(`domain ${d.id} must list ${EXPECTED_OBJECTIVES[d.id]} objectives, got ${d.objectives.length}`);
    }
    for (const o of d.objectives) {
      if (!String(o.id).startsWith(`${d.id}.`) || !isText(o.title)) fail(`objective ${o.id} malformed`);
    }
  }
  const seen = new Set();
  const perDomain = {};
  for (const q of questions) {
    if (!UUID_V4.test(q.id || '')) fail(`judgment question ${q.id} needs a UUID v4 id`);
    if (seen.has(q.id)) fail(`duplicate judgment question id ${q.id}`);
    seen.add(q.id);
    perDomain[q.domain] = (perDomain[q.domain] || 0) + 1;
    if (!objectiveIds.has(q.objectiveId)) fail(`question ${q.id} maps to unknown objective ${q.objectiveId}`);
    if (!String(q.objectiveId).startsWith(`${q.domain}.`)) fail(`question ${q.id} objective/domain mismatch`);
    if (q.outlineVersion !== objectiveMap.current.version) fail(`question ${q.id} outlineVersion must be current`);
    if (!isText(q.stem) || !isText(q.takeaway) || !isText(q.difficulty)) fail(`question ${q.id} needs stem/takeaway/difficulty`);
    if (!Array.isArray(q.options) || q.options.length !== 4) fail(`question ${q.id} needs exactly 4 options`);
    for (const opt of q.options) {
      if (!isText(opt?.text) || !isText(opt?.rationale)) fail(`question ${q.id} option needs text + rationale`);
    }
    if (!(q.correctIndex >= 0 && q.correctIndex < 4)) fail(`question ${q.id} correctIndex out of range`);
    const enLengths = q.options.map((o) => o.text.length);
    if (Math.min(...enLengths) < 0.8 * Math.max(...enLengths)) {
      fail(`question ${q.id} option lengths are unbalanced (en)`);
    }
    if (q.language !== 'en' || JSON.stringify(q.translationsPending) !== JSON.stringify([])) {
      fail(`question ${q.id} must be English-authored with fr/es shipped (translationsPending [])`);
    }
  }
  for (let domain = 1; domain <= 8; domain += 1) {
    if (perDomain[domain] !== 8) fail(`expected 8 judgment questions for domain ${domain}, got ${perDomain[domain] || 0}`);
  }
  if (questions.length !== 64) fail(`expected 64 judgment questions, got ${questions.length}`);
  // Translation overlays (judgment + diagnostic): complete fr + es for
  // EVERY question, keyed by the shared UUID, options in authored order
  // (correctIndex is language-neutral). A missing/extra UUID, a short
  // option list or empty text is a hard error — the backend
  // serves these inside a fr/es exam/diagnostic, so a partial overlay
  // would mix languages inside one question.
  const validateI18nOverlay = (i18n, questionsList, label) => {
    const ids = new Set(questionsList.map((q) => q.id));
    for (const lang of ['fr', 'es']) {
      const overlay = i18n?.[lang];
      if (!overlay || typeof overlay !== 'object') fail(`${label}.${lang} missing`);
      for (const id of Object.keys(overlay)) {
        if (!ids.has(id)) fail(`${label}.${lang} names unknown question ${id}`);
      }
      for (const q of questionsList) {
        const t = overlay[q.id];
        if (!t) fail(`${label}.${lang} missing question ${q.id}`);
        if (!isText(t.stem) || !isText(t.takeaway)) fail(`${label}.${lang} ${q.id} needs stem/takeaway`);
        if (!Array.isArray(t.options) || t.options.length !== 4) {
          fail(`${label}.${lang} ${q.id} needs exactly 4 options`);
        }
        for (const opt of t.options) {
          if (!isText(opt?.text) || !isText(opt?.rationale)) {
            fail(`${label}.${lang} ${q.id} option needs text + rationale`);
          }
        }
        const lengths = t.options.map((o) => o.text.length);
        if (Math.min(...lengths) < 0.8 * Math.max(...lengths)) {
          fail(`${label}.${lang} ${q.id} option lengths are unbalanced`);
        }
      }
    }
  };
  validateI18nOverlay(judgmentI18n, questions, 'judgmentI18n');
  if (!Array.isArray(backlog) || backlog.length !== 2 || backlog.some((b) => b.status !== 'backlog')) {
    fail('scenario backlog must hold exactly 2 backlog-only entries');
  }
  // Diagnostic pre-test: exactly 62 questions — one per official ISC2
  // objective (12/6/10/3/6/5/15/5 per domain) — each mapped to a real
  // objective in its domain and routed to a lesson. Option-length ranks
  // are asserted ~uniform for the whole set below (audit B-011: the old
  // never-longest rule made the correct option the shortest in most
  // items). Coverage is asserted so no objective can silently drop out.
  const diagPerDomain = {};
  for (const q of diagnosticQuestions) {
    if (!UUID_V4.test(q.id || '')) fail(`diagnostic question ${q.id} needs a UUID v4 id`);
    if (seen.has(q.id)) fail(`duplicate question id ${q.id}`);
    seen.add(q.id);
    diagPerDomain[q.domain] = (diagPerDomain[q.domain] || 0) + 1;
    if (!objectiveIds.has(q.objectiveId)) fail(`diagnostic ${q.id} maps to unknown objective ${q.objectiveId}`);
    if (!String(q.objectiveId).startsWith(`${q.domain}.`)) fail(`diagnostic ${q.id} objective/domain mismatch`);
    if (!q.lessonId || !LESSON_CONTENT[q.lessonId]) fail(`diagnostic ${q.id} routes to unknown lesson ${q.lessonId}`);
    if (!isText(q.stem) || !isText(q.takeaway)) fail(`diagnostic ${q.id} needs stem/takeaway`);
    if (!Array.isArray(q.options) || q.options.length !== 4) fail(`diagnostic ${q.id} needs exactly 4 options`);
    for (const opt of q.options) {
      if (!isText(opt?.text) || !isText(opt?.rationale)) fail(`diagnostic ${q.id} option needs text + rationale`);
    }
    if (!(q.correctIndex >= 0 && q.correctIndex < 4)) fail(`diagnostic ${q.id} correctIndex out of range`);
    if (q.language !== 'en' || JSON.stringify(q.translationsPending) !== JSON.stringify([])) {
      fail(`diagnostic ${q.id} must be English-authored with fr/es shipped (translationsPending [])`);
    }
  }
  for (let domain = 1; domain <= 8; domain += 1) {
    const expected = EXPECTED_OBJECTIVES[domain];
    if (diagPerDomain[domain] !== expected) fail(`expected ${expected} diagnostic questions for domain ${domain}, got ${diagPerDomain[domain] || 0}`);
  }
  if (diagnosticQuestions.length !== 62) fail(`expected 62 diagnostic questions, got ${diagnosticQuestions.length}`);
  const diagObjectives = new Set(diagnosticQuestions.map((q) => q.objectiveId));
  for (const objectiveId of objectiveIds) {
    if (!diagObjectives.has(objectiveId)) fail(`diagnostic does not cover objective ${objectiveId}`);
  }
  validateI18nOverlay(diagnosticI18n, diagnosticQuestions, 'diagnosticI18n');
  // Traceability: all 62 objectives, lessons/decks must exist; enrich with
  // the judgment/diagnostic question ids mapped to each objective so
  // coverage is provable from the export alone (audit A-001/A-007).
  if (!Array.isArray(traceability) || traceability.length !== 62) {
    fail(`objective traceability must list 62 objectives, got ${traceability?.length}`);
  }
  const deckIds = new Set(allDecks.map((d) => d.id));
  const traced = new Set();
  const enrichedTraceability = traceability.map((entry) => {
    if (!objectiveIds.has(entry.objectiveId)) fail(`traceability names unknown objective ${entry.objectiveId}`);
    if (traced.has(entry.objectiveId)) fail(`traceability duplicates objective ${entry.objectiveId}`);
    traced.add(entry.objectiveId);
    if (!Array.isArray(entry.lessonIds) || !entry.lessonIds.length) fail(`traceability ${entry.objectiveId} needs lessons`);
    for (const id of entry.lessonIds) if (!LESSON_CONTENT[id]) fail(`traceability ${entry.objectiveId} names unknown lesson ${id}`);
    if (!Array.isArray(entry.deckIds) || !entry.deckIds.length) fail(`traceability ${entry.objectiveId} needs decks`);
    for (const id of entry.deckIds) if (!deckIds.has(id)) fail(`traceability ${entry.objectiveId} names unknown deck ${id}`);
    if (!Array.isArray(entry.labSlugs)) fail(`traceability ${entry.objectiveId} labSlugs must be a list`);
    return {
      ...entry,
      judgmentQuestionIds: questions.filter((q) => q.objectiveId === entry.objectiveId).map((q) => q.id),
      diagnosticQuestionIds: diagnosticQuestions.filter((q) => q.objectiveId === entry.objectiveId).map((q) => q.id),
    };
  });
  for (const objectiveId of objectiveIds) {
    if (!traced.has(objectiveId)) fail(`traceability missing objective ${objectiveId}`);
  }
  // Answer-length ranks ~uniform per set/language (B-011/B-012): the
  // correct option must be longest about as often as shortest.
  const asItems = (qs, overlay) => qs.map((q) => {
    const opts = overlay ? overlay[q.id].options : q.options;
    return {
      a: opts[q.correctIndex].text,
      wrong: opts.filter((_, i) => i !== q.correctIndex).map((o) => o.text),
    };
  });
  for (const [label, qs, i18n] of [
    ['judgment', questions, judgmentI18n],
    ['diagnostic', diagnosticQuestions, diagnosticI18n],
  ]) {
    assertLengthRankDistribution(`${label} (en)`, asItems(qs, null));
    for (const lang of ['fr', 'es']) {
      assertLengthRankDistribution(`${label} (${lang})`, asItems(qs, i18n[lang]));
    }
  }
  return { objectiveMap, relevance, judgmentQuestions: questions, judgmentI18n, diagnosticQuestions, diagnosticI18n, objectiveTraceability: enrichedTraceability, scenarioBacklog: backlog };
}
const CISSP_PHASE2 = validateCisspPhase2();

/** Hands-on tasks: every language has the same rows and choices, and every answer points at a real choice. */
export function validateSecplusTasks(tasks = SECPLUS_TASKS) {
  const ids = new Set();
  for (const task of tasks) {
    const fail = (msg) => { throw new Error(`export-content: secplus task ${task.id}: ${msg}`); };
    if (!UUID_V4.test(task.id || '') || ids.has(task.id)) fail('needs its own UUID v4 id');
    ids.add(task.id);
    if (!SECURITY_PLUS_DOMAINS.some((d) => d.id === task.domain)) fail(`unknown domain ${task.domain}`);
    const lists = (l) => task.answers.map((_, i) => (Array.isArray(l.choices[0]) ? l.choices[i] : l.choices));
    for (const lang of ['en', 'fr', 'es']) {
      const text = task[lang];
      if (!text?.prompt || !text.x || !text.exhibit !== !task.en.exhibit) fail(`${lang} text is incomplete`);
      if (text.rows.length !== task.answers.length) fail(`${lang} needs one row per answer`);
      lists(text).forEach((list, i) => {
        if (!list?.[task.answers[i]] || new Set(list).size !== list.length) fail(`${lang} row ${i + 1} has a bad answer or a repeated choice`);
        if (list.length !== lists(task.en)[i].length) fail(`${lang} row ${i + 1} differs from English`);
      });
    }
  }
  return tasks;
}

/** Every id in the SY0-801 map must exist, with a real domain (or null to leave it out). */
function validateSecplus801() {
  const fail = (msg) => { throw new Error(`export-content: secplus801: ${msg}`); };
  const deckIds = new Set(allDecks.map((d) => d.id));
  const questionIds = new Set([...allCards, ...SECPLUS_TASKS].map((q) => q.id));
  const domains = new Set(SECURITY_PLUS_801_DOMAINS.map((d) => d.id));
  for (const [id, domain] of Object.entries(SECPLUS_801.decks)) {
    if (!deckIds.has(id) || !domains.has(domain)) fail(`deck ${id}: ${domain}`);
  }
  for (const [id, domain] of Object.entries(SECPLUS_801.questions)) {
    if (!questionIds.has(id) || !(domain === null || domains.has(domain))) fail(`question ${id}: ${domain}`);
  }
  const pool = allDecks.filter((d) => d.secplus?.[0] || SECPLUS_801.decks[d.id])
    .flatMap((d) => d.cards).filter((c) => SECPLUS_801.questions[c.id] !== null);
  assertLengthRankDistribution('exam pool secplus-801 (en)', pool.map((c) => ({ a: c.a, wrong: c.wrong })));
  return SECPLUS_801;
}

/** Full dataset for the backend (backend/data/content.json). */
export function buildContentJson() {
  return {
    version: 2,
    generatedAt: new Date().toISOString(),
    source: 'scripts/export-content.mjs',
    freeDecks: [...FREE_DECK_IDS],
    freeLessons: [...FREE_LESSON_IDS],
    domains: {
      cissp: CISSP_DOMAINS,
      secplus: SECURITY_PLUS_DOMAINS,
      secplus801: SECURITY_PLUS_801_DOMAINS,
      saa: SAA_DOMAINS,
      cysa: CYSA_DOMAINS,
      awss: AWS_SECURITY_DOMAINS,
    },
    tracks,
    lessons: Object.fromEntries(
      Object.entries(LESSON_CONTENT).map(([id, lesson]) => [id, { ...lesson, slides: deriveLessonSlides(id, lesson) }]),
    ),
    // Translated lesson bodies (phase 2 i18n): { fr: {id: body}, es: {...} }.
    // Premium translations live ONLY here, behind the entitled API
    // (?lang=fr|es); the public build carries free lessons' translations
    // plus translated public excerpts, nothing more.
    lessonsI18n: Object.fromEntries(
      Object.entries(LESSON_CONTENT_I18N).map(([lang, lessons]) => [
        lang,
        Object.fromEntries(
          Object.entries(lessons).map(([id, lesson]) => [id, { ...lesson, slides: deriveLessonSlides(id, lesson, lang) }]),
        ),
      ]),
    ),
    // Translated card/puzzle bodies + deck titles (flashcards/exams i18n
    // mechanism): flat by UUID / deck id, { fr: {…}, es: {…} }. Premium
    // translations live ONLY here, behind the entitled API (?lang=fr|es on
    // deck/exam); the public build carries free decks' translations plus
    // deck titles, nothing more. Empty until card translations land.
    cardsI18n: FLAT_CARDS_I18N.cardsI18n,
    puzzlesI18n: FLAT_CARDS_I18N.puzzlesI18n,
    deckI18n: FLAT_CARDS_I18N.deckI18n,
    notes: MODULE_NOTES,
    cipherNotes: CYPHER_NOTES,
    // CISSP Phase 2 (premium, API-only): versioned objective map (current
    // production vs 2027, kept separate), relevance tiers, 24 reviewed
    // judgment questions + their fr/es overlays (judgmentI18n), diagnostic
    // questions + their fr/es overlays (diagnosticI18n), 12-scenario
    // backlog. Deliberately absent from
    // buildPublicData below.
    cisspPhase2: CISSP_PHASE2,
    secplusTasks: validateSecplusTasks(),
    secplus801: validateSecplus801(),
  };
}

/**
 * Public subset for the app bundle (src/data/content-public.js). Premium decks
 * keep their structure (id/title/summary/tags/card ids + count) but their card
 * bodies and puzzle bodies are replaced: cards become stubs (id, rev,
 * legacyId), puzzles become stubs ({id, legacyId, deckId}) — exactly those
 * keys, no restricted fields. Free decks keep their full cards and puzzles.
 * Free lessons keep their full reading bodies; premium lessons are absent
 * entirely — EXCEPT their public excerpt (lessonExcerpts, one per lesson:
 * the overview's first paragraph only, decision (b) — Spencer 2026-11-23).
 * No other premium text enters this file: no second paragraph, no learn
 * section, no card/puzzle body, no slide caption beyond the free tier.
 */
export function buildPublicData() {
  const publicTracks = tracks.map((track) => ({
    ...track,
    tiers: track.tiers.map((tier) => ({
      ...tier,
      decks: tier.decks.map((deck) => {
        if (FREE_DECKS.has(deck.id)) return deck;
        return {
          ...deck,
          puzzles: deck.puzzles.map((p) => ({
            id: p.id,
            ...(p.legacyId ? { legacyId: p.legacyId } : {}),
            deckId: deck.id,
          })),
          cards: deck.cards.map((c) => ({
            id: c.id,
            deckId: c.deckId,
            trackId: c.trackId,
            rev: c.rev,
            ...(c.legacyId ? { legacyId: c.legacyId } : {}),
          })),
        };
      }),
    })),
  }));
  const freeLessons = Object.fromEntries(
    FREE_LESSON_IDS.filter((id) => LESSON_CONTENT[id]).map((id) => [
      id,
      { ...LESSON_CONTENT[id], slides: deriveLessonSlides(id, LESSON_CONTENT[id]) },
    ]),
  );
  const freeCypherNotes = Object.fromEntries(
    FREE_LESSON_IDS.filter((id) => CYPHER_NOTES[id]).map((id) => [id, CYPHER_NOTES[id]]),
  );
  const lessonExcerpts = Object.fromEntries(
    Object.entries(LESSON_CONTENT).map(([id, lesson]) => [id, deriveLessonExcerpt(lesson)]),
  );
  // Translated public subset: FREE lessons' full translated bodies (they are
  // free in every language) + translated excerpts (overview first paragraph
  // only, same public decision (b) as English). Premium translated bodies
  // never enter this file.
  const freeLessonContentI18n = Object.fromEntries(
    Object.entries(LESSON_CONTENT_I18N).map(([lang, lessons]) => [
      lang,
      Object.fromEntries(
        FREE_LESSON_IDS.filter((id) => lessons[id]).map((id) => [
          id,
          { ...lessons[id], slides: deriveLessonSlides(id, lessons[id], lang) },
        ]),
      ),
    ]),
  );
  const lessonExcerptsI18n = Object.fromEntries(
    Object.entries(LESSON_CONTENT_I18N).map(([lang, lessons]) => [
      lang,
      Object.fromEntries(Object.entries(lessons).map(([id, lesson]) => [id, deriveLessonExcerpt(lesson)])),
    ]),
  );
  // Translated card subset (flashcards i18n mechanism): FREE decks'
  // translated cards/puzzles only (the freeLessonContentI18n analogue),
  // grouped by deck so the bundled free-deck read can overlay by UUID.
  // Premium translated q/a/x/wrong must never appear here (canary-tested).
  // Deck titles/summaries are already public structure in English for every
  // deck, so their translations for ALL decks are public too — that lets
  // the catalogue/paywall render localized titles without an API call.
  const freeDeckContentI18n = Object.fromEntries(
    CARDS_I18N_LANGS.map((lang) => [
      lang,
      Object.fromEntries(
        allDecks
          .filter((deck) => FREE_DECKS.has(deck.id))
          .map((deck) => {
            const cards = Object.fromEntries(
              deck.cards
                .filter((c) => FLAT_CARDS_I18N.cardsI18n[lang][c.id])
                .map((c) => [c.id, FLAT_CARDS_I18N.cardsI18n[lang][c.id]]),
            );
            const puzzles = Object.fromEntries(
              (deck.puzzles || [])
                .filter((p) => FLAT_CARDS_I18N.puzzlesI18n[lang][p.id])
                .map((p) => [p.id, FLAT_CARDS_I18N.puzzlesI18n[lang][p.id]]),
            );
            return [deck.id, { cards, puzzles }];
          })
          .filter(([, v]) => Object.keys(v.cards).length || Object.keys(v.puzzles).length),
      ),
    ]),
  );
  const deckTitlesI18n = Object.fromEntries(
    CARDS_I18N_LANGS.map((lang) => [lang, { ...FLAT_CARDS_I18N.deckI18n[lang] }]),
  );
  return {
    version: 2,
    tracks: publicTracks,
    freeLessonContent: freeLessons,
    freeCipherNotes: freeCypherNotes,
    lessonExcerpts,
    freeLessonContentI18n,
    lessonExcerptsI18n,
    freeDeckContentI18n,
    deckTitlesI18n,
    catalogueI18n: CATALOGUE_I18N_VALIDATED,
  };
}

/** Census of the full dataset (for the test + the CLI report). */
export function census() {
  const lessonCount = Object.keys(LESSON_CONTENT).length;
  const slideCount = Object.entries(LESSON_CONTENT).reduce(
    (sum, [id, lesson]) => sum + deriveLessonSlides(id, lesson).length,
    0,
  );
  return {
    tracks: tracks.length,
    decks: allDecks.length,
    cards: allCards.length,
    lessons: lessonCount,
    lessonsWithContent: Object.keys(LESSON_CONTENT).length,
    lessonsWithSlides: Object.entries(LESSON_CONTENT).filter(
      ([id, lesson]) => deriveLessonSlides(id, lesson).length > 0,
    ).length,
    slides: slideCount,
    notes: Object.keys(MODULE_NOTES).length,
    puzzles: allDecks.reduce((s, d) => s + (d.puzzles?.length || 0), 0),
    cisspJudgmentQuestions: CISSP_PHASE2.judgmentQuestions.length,
    cisspJudgmentTranslated: Object.fromEntries(
      Object.entries(CISSP_PHASE2.judgmentI18n).map(([lang, o]) => [lang, Object.keys(o).length]),
    ),
    cisspDiagnosticQuestions: CISSP_PHASE2.diagnosticQuestions.length,
    cisspDiagnosticTranslated: Object.fromEntries(
      Object.entries(CISSP_PHASE2.diagnosticI18n).map(([lang, o]) => [lang, Object.keys(o).length]),
    ),
    cisspScenarioBacklog: CISSP_PHASE2.scenarioBacklog.length,
    freeDecks: FREE_DECK_IDS.length,
    freeCards: allDecks
      .filter((d) => FREE_DECKS.has(d.id))
      .reduce((s, d) => s + d.cards.length, 0),
    freeLessons: FREE_LESSON_IDS.length,
    translatedLessons: Object.fromEntries(
      Object.entries(LESSON_CONTENT_I18N).map(([lang, lessons]) => [lang, Object.keys(lessons).length]),
    ),
    translatedCards: Object.fromEntries(
      CARDS_I18N_LANGS.map((lang) => [lang, Object.keys(FLAT_CARDS_I18N.cardsI18n[lang]).length]),
    ),
    translatedDecks: Object.fromEntries(
      CARDS_I18N_LANGS.map((lang) => [lang, allDecks.filter(
        (d) => d.cards.length && d.cards.every((c) => FLAT_CARDS_I18N.cardsI18n[lang][c.id]),
      ).length]),
    ),
    translatedDeckTitles: Object.fromEntries(
      CARDS_I18N_LANGS.map((lang) => [lang, Object.keys(FLAT_CARDS_I18N.deckI18n[lang]).length]),
    ),
    translatedCatalogue: Object.fromEntries(
      CATALOGUE_I18N_LANGS.map((lang) => [lang, {
        paths: Object.keys(CATALOGUE_I18N_VALIDATED[lang].paths).length,
        courses: Object.keys(CATALOGUE_I18N_VALIDATED[lang].courses).length,
        tracks: Object.keys(CATALOGUE_I18N_VALIDATED[lang].tracks).length,
      }]),
    ),
  };
}
