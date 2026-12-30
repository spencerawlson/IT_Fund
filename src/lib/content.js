// Entitled content service: the only way the app reads premium lesson bodies,
// card answers, module notes, and exam questions. Those are served by the
// backend (/api/content/*) after an entitlement check — they never enter the
// public JS bundle. Free content is bundled (src/data/content-public.js) and
// is never fetched.
//
// All fetches send credentials (the session cookie), so they also work from
// Capacitor origins. Responses are cached in-memory for the session: a deck
// fetched once is reused by the flashcards, the guided lesson, the boss, and
// the review queue without another round trip.
import { getDeck } from '../data/academy';
import {
  freeLessonContent,
  freeCipherNotes,
  freeLessonContentI18n,
  freeDeckContentI18n,
  deckTitlesI18n,
} from '../data/content-public';
import { isLessonFree, isDeckFree } from './subscription';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export class ContentError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'ContentError';
    this.status = status;
  }
}

const cache = new Map(); // key -> Promise (in-flight or resolved)

/** Fetch JSON with the session cookie; non-2xx becomes a ContentError. */
async function fetchJson(path) {
  const res = await fetch(`${API_BASE}${path}`, { credentials: 'include' });
  if (!res.ok) {
    throw new ContentError(res.status, `Content request failed: ${res.status} ${path}`);
  }
  return res.json();
}

function cached(key, load) {
  if (!cache.has(key)) cache.set(key, load().catch((err) => { cache.delete(key); throw err; }));
  return cache.get(key);
}

/** Test-only: drop the in-memory cache (fetch is mocked per test). */
export function clearContentCache() {
  cache.clear();
}

/** A free deck's cards + puzzles with the bundled fr/es overlay applied,
 * plus the served-lang counts. Shared by getDeckContent and the SSR sync
 * path so both report (and serve) exactly the same practice language. */
function freeDeckPractice(deck, lang) {
  const overlay = lang !== 'en' ? freeDeckContentI18n?.[lang]?.[deck.id] : null;
  const cards = deck.cards.map((card) => {
    const t = overlay?.cards?.[card.id];
    return t ? { ...card, q: t.q, a: t.a, x: t.x, wrong: [...t.wrong] } : card;
  });
  const puzzles = (deck.puzzles || []).map((puzzle) => {
    const t = overlay?.puzzles?.[puzzle.id];
    return t ? { ...puzzle, ...t, ...(t.items ? { items: [...t.items] } : {}) } : puzzle;
  });
  const translatedCards = cards.filter((c) => overlay?.cards?.[c.id]).length;
  const translatedPuzzles = puzzles.filter((pz) => overlay?.puzzles?.[pz.id]).length;
  return {
    cards,
    puzzles,
    lang: translatedCards && translatedCards === cards.length ? lang : 'en',
    translatedCards,
    cardCount: cards.length,
    translatedPuzzles,
    puzzleCount: puzzles.length,
  };
}

/**
 * Full cards + puzzles for one deck, in `lang` when translations exist
 * (flashcards i18n mechanism: fr/es overlays on the same card UUIDs, so
 * progress keyed by id carries across languages). Free decks come from
 * the bundle (translated free cards are bundled too; no network); premium
 * decks come from the API with ?lang= (401 anonymous, 402 signed-in
 * non-subscriber — premium translations never enter the bundle).
 * Returns { deck, cards, puzzles, lang, translatedCards, cardCount,
 * translatedPuzzles, puzzleCount } where `lang` names the language the
 * cards are served in: a deck not yet fully translated falls back
 * per-card and reports `lang: 'en'` plus the translated counts (cards
 * and puzzles), never a silent mix — the UI warns from those counts
 * (src/lib/englishNotice.js). Cache is per-language, so a language
 * switch refetches in the new language.
 */
export function getDeckContent(deckId, lang = 'en') {
  return cached(`deck:${deckId}:${lang}`, async () => {
    if (isDeckFree(deckId)) {
      const deck = getDeck(deckId);
      if (!deck) throw new ContentError(404, `Unknown deck: ${deckId}`);
      const titleOverlay = lang !== 'en' ? deckTitlesI18n?.[lang]?.[deckId] : null;
      return {
        deck: titleOverlay ? { ...deck, ...titleOverlay } : deck,
        ...freeDeckPractice(deck, lang),
      };
    }
    const query = lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : '';
    const data = await fetchJson(`/content/deck/${deckId}${query}`);
    return { ...data, lang: data.lang || 'en' };
  });
}

/** Just the cards for one deck (the common case). */
export function getDeckCards(deckId, lang = 'en') {
  return getDeckContent(deckId, lang).then((d) => d.cards);
}

/**
 * Reading body + cypher note for one lesson, in `lang` when a translation
 * exists (phase 2 i18n: fr/es Security+ first). Free lessons come from the
 * bundle (translated free bodies are bundled too); premium lessons from
 * the API with ?lang= — premium translations never enter the bundle.
 * Returns { content, cipherNote, lang } where `lang` names the language
 * actually served: an untranslated lesson falls back to English and says
 * so, so the UI can show a translation-pending note instead of silently
 * mixing languages. Content is null for practice-only lessons.
 */
export function getLessonContent(lessonId, lang = 'en') {
  return cached(`lesson:${lessonId}:${lang}`, async () => {
    if (isLessonFree(lessonId)) {
      const translated = lang !== 'en' ? freeLessonContentI18n?.[lang]?.[lessonId] : null;
      return {
        content: translated || freeLessonContent[lessonId] || null,
        cipherNote: freeCipherNotes[lessonId] || null,
        lang: translated ? lang : 'en',
      };
    }
    const query = lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : '';
    const data = await fetchJson(`/content/lesson/${lessonId}${query}`);
    return { ...data, lang: data.lang || 'en' };
  });
}

/**
 * Synchronous free-lesson reading body, for server-side rendering only.
 * The free tier is already in the public bundle, so a free lesson's body can
 * be read during render — this is what lets prerender emit the full article
 * instead of the "Loading lesson…" branch (effects never run during SSR).
 * Returns the same shape the async path sets ({ content, cipherNote,
 * lang, puzzles, deckCards, deckLang, translatedCards, cardCount,
 * translatedPuzzles, puzzleCount }), or null for premium lessons. The
 * practice cards/puzzles carry the bundled overlay in `lang` (they used
 * to stay English here even for translated free decks). Never reads the API
 * and never touches premium content: a premium lesson id returns null.
 */
export function getFreeLessonContentSync(lessonId, lang = 'en') {
  if (!isLessonFree(lessonId)) return null;
  const deck = getDeck(lessonId);
  const translated = lang !== 'en' ? freeLessonContentI18n?.[lang]?.[lessonId] : null;
  const practice = deck ? freeDeckPractice(deck, lang) : null;
  return {
    content: translated || freeLessonContent[lessonId] || null,
    cipherNote: freeCipherNotes[lessonId] || null,
    lang: translated ? lang : 'en',
    puzzles: practice?.puzzles || [],
    deckCards: practice?.cards || [],
    deckLang: practice?.lang || 'en',
    translatedCards: practice?.translatedCards || 0,
    cardCount: practice?.cardCount || 0,
    translatedPuzzles: practice?.translatedPuzzles || 0,
    puzzleCount: practice?.puzzleCount || 0,
  };
}

/**
 * Flatten one lesson's reading body into plain text for the AI tutor, so
 * Cypher explains ONLY what that lesson covers: Overview + Learn sections
 * (headings, paragraphs, and LayerStack rows) + architecture caption +
 * examples + cheat sheet. The ASCII architecture diagram itself is skipped
 * (the caption says what it shows); the deck cards and puzzles are not
 * reading body and stay out. Truncated at 12,000 chars — the longest
 * lesson body is ~7,400, so this only ever bites on a malformed payload.
 * Returns '' when there is no reading body (practice-only lessons).
 */
const LESSON_TEXT_MAX_CHARS = 12000;

export function lessonTextFromContent(content) {
  if (!content || typeof content !== 'object') return '';
  const parts = [];
  const push = (text) => {
    if (typeof text === 'string' && text.trim()) parts.push(text.trim());
  };
  (content.overview || []).forEach(push);
  for (const part of content.learn || []) {
    push(part.heading);
    for (const p of part.body || []) {
      if (typeof p === 'string') {
        push(p);
      } else if (p && typeof p === 'object' && p.stack) {
        push(p.stack.title);
        for (const item of p.stack.items || []) {
          const bits = [item.name, item.does, item.examples ? `Examples: ${item.examples}` : '']
            .filter(Boolean);
          if (bits.length) parts.push(bits.join(' — '));
        }
      }
    }
  }
  if (content.architecture) push(content.architecture.caption);
  for (const ex of content.examples || []) {
    push(ex.title);
    push(ex.code);
    push(ex.explanation);
  }
  for (const [term, meaning] of content.cheatSheet || []) {
    parts.push(`${term}: ${meaning}`);
  }
  const text = parts.join('\n\n');
  return text.length > LESSON_TEXT_MAX_CHARS
    ? `${text.slice(0, LESSON_TEXT_MAX_CHARS)}\n[Lesson text truncated]`
    : text;
}

/**
 * One module study note. Any failure — no full note (404), anonymous (401),
 * or non-subscriber (402) — falls back to the concept's short detail, which
 * is the same fallback the bundled getNote() has always used.
 */
export async function getModuleNote(key, fallbackDetail) {
  const fallback = { body: fallbackDetail };
  try {
    const note = await fetchJson(`/content/note/${encodeURIComponent(key)}`);
    return { body: note.body, example: note.example, tip: note.tip };
  } catch {
    return fallback;
  }
}

/**
 * Verbatim lesson-video URL (+ music-free twin + poster) for one lesson.
 * The URL map lives server-side (backend/data/lesson_videos.json): free
 * lessons are open, premium lessons 401 (anonymous) / 402 (signed-in
 * non-subscriber) — the 438 public R2 URLs are no longer enumerable from
 * the bundle. `lang` fr/es serves that language's video when one exists;
 * the response `lang` names what was served. Not cached across sessions
 * beyond the in-memory map (URLs may be presigned with a short TTL).
 */
export function getLessonVideo(lessonId, lang = 'en') {
  return cached(`video:${lessonId}:${lang}`, async () => {
    const query = lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : '';
    return fetchJson(`/content/lesson/${lessonId}/video${query}`);
  });
}

/**
 * Legacy-library premium payload for one module: concept detail bodies,
 * quiz correct/explanation, session answers. The bundled modules.js
 * carries only the public catalogue (titles/terms/summaries/questions);
 * this is subscriber-only server-side (401/402 otherwise).
 * Returns { moduleId, concepts: {id: detail}, quiz: [{correct,
 * explanation}], sessions: {id: answer} }.
 */
export function getLibraryModule(moduleId) {
  return cached(`library-module:${moduleId}`, async () =>
    fetchJson(`/content/library-module/${encodeURIComponent(moduleId)}`));
}

/**
 * A freshly built timed exam for one cert (server-side pools), in `lang`
 * when the cert's whole pool is translated — exams are all-or-nothing
 * server-side, so an incomplete pool serves the full English exam and
 * the response `lang` says so. Not cached: every call is a fresh exam.
 */
/** The 62-question CISSP diagnostic pre-test (one per official ISC2
 * objective, objective-
 * mapped, routed to lessons). Free with a signed-in account; answers are
 * withheld server-side. `lang` fr/es serves the translated overlay; the
 * response `lang` names what was actually served. */
export function fetchDiagnostic(lang = 'en') {
  const query = lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : '';
  return fetchJson(`/content/cissp-diagnostic${query}`);
}

/** Score the diagnostic server-side: breakdown is free for any signed-in
 * account; the missed-question review rides along only for subscribers,
 * in `lang` when translated. */
export async function submitDiagnostic(answers, lang = 'en') {
  const query = lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : '';
  const res = await fetch(`${API_BASE}/content/cissp-diagnostic/score${query}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers }),
  });
  if (!res.ok) throw new ContentError(res.status, `Content request failed: ${res.status} diagnostic score`);
  return res.json();
}

/** `tasks`: this page can show hands-on tasks (questions with a `task`), so the server may include them. */
export function fetchExam(certId, lang = 'en', tasks = false) {
  const query = new URLSearchParams({ ...(lang && lang !== 'en' && { lang }), ...(tasks && { tasks: '1' }) }).toString();
  return fetchJson(`/content/exam/${certId}${query && `?${query}`}`);
}

/**
 * Which language a cert's exam pool currently serves in `lang`, without
 * building an exam — the start screen's English notice is dynamic on
 * this, so it never claims a pool is English once it serves translated.
 * Returns { cert, requestedLang, lang }.
 */
export function fetchExamLang(certId, lang = 'en') {
  const query = lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : '';
  return fetchJson(`/content/exam/${certId}/lang${query}`);
}

/**
 * Resolve stub cards ({ id, deckId, trackId }) to full cards, in `lang`
 * when translations exist (same UUIDs either way). Decks are fetched once
 * each (cached per language); stubs whose deck cannot be read (e.g. a
 * lapsed subscription mid-session) are dropped, never faked.
 */
export async function resolveCards(stubCards, lang = 'en') {
  const deckIds = [...new Set((stubCards || []).map((s) => s.deckId))];
  const byId = new Map();
  for (const deckId of deckIds) {
    let cards;
    try {
      cards = await getDeckCards(deckId, lang);
    } catch {
      continue; // deck unreadable: drop its stubs, keep the rest
    }
    for (const card of cards) byId.set(card.id, card);
  }
  // Stubs whose card no longer exists (content changed since the review
  // queue was built) are dropped, never faked.
  return (stubCards || []).map((s) => byId.get(s.id)).filter(Boolean);
}
