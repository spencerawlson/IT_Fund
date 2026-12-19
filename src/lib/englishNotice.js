// Honest English-content notices (Dec 19, 2026 audit P1): where content is
// not yet translated into the UI language, the learner gets a visible notice
// in their language — never silent English. Pure decision logic, shared by
// the exam pages, LessonView's practice section, the guided lesson player,
// and AcademyPlay; rendering lives in
// src/components/academy/EnglishContentNotice.jsx.

const TRANSLATED_UI_LANGS = ['fr', 'es'];

/**
 * True when a fr/es UI is being served English exam questions. Exams are
 * all-or-nothing per cert pool server-side (backend/content.py
 * _exam_served_lang), so the served `lang` is definitive. A missing
 * servedLang is a session persisted before lang tracking existed — every
 * pool served English then (Dec 19 audit), so it counts as English.
 */
export function examServedInEnglish(uiLang, servedLang) {
  return TRANSLATED_UI_LANGS.includes(uiLang) && (servedLang || 'en') === 'en';
}

/**
 * Practice (flashcards + puzzles) notice decision for one deck or an
 * aggregate of decks. Counts come from getDeckContent
 * (translatedCards/cardCount/translatedPuzzles/puzzleCount).
 * Returns null when nothing needs warning (English UI, or everything
 * translated), else { kind: 'english' | 'partial', translated, total }.
 * 'english' = nothing translated yet; 'partial' = some translated, the
 * rest still English. When counts are absent the served deck `lang`
 * decides (complete in the UI language, or English).
 */
export function practiceNotice(uiLang, {
  lang, translatedCards, cardCount, translatedPuzzles, puzzleCount,
} = {}) {
  if (!TRANSLATED_UI_LANGS.includes(uiLang)) return null;
  if (typeof cardCount !== 'number' && typeof puzzleCount !== 'number') {
    return lang === uiLang ? null : { kind: 'english', translated: 0, total: 0 };
  }
  const cards = cardCount || 0;
  const puzzles = puzzleCount || 0;
  // A count the server/bundle did not report counts as untranslated, never
  // as silently translated (the deck `lang` only vouches for cards).
  const translated = (translatedCards ?? (lang === uiLang ? cards : 0))
    + (translatedPuzzles ?? 0);
  const total = cards + puzzles;
  if (!total || translated >= total) return null;
  return { kind: translated > 0 ? 'partial' : 'english', translated, total };
}

/** Sum getDeckContent results into one practiceNotice input (boss/review). */
export function aggregatePracticeLang(deckContents) {
  const sum = (key) => deckContents.reduce((n, d) => n + (d?.[key] || 0), 0);
  return {
    translatedCards: sum('translatedCards'),
    cardCount: sum('cardCount'),
    translatedPuzzles: sum('translatedPuzzles'),
    puzzleCount: sum('puzzleCount'),
  };
}
