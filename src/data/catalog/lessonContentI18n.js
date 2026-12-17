// Translated lesson bodies, keyed by language then lesson id.
// AUTHORING SOURCE ONLY: read by scripts/export-content.mjs, which ships
// premium translations behind the entitled content API (backend/content.py,
// ?lang=fr|es) and bundles only the FREE lessons' translations into
// src/data/content-public.js. The app must never import this module
// directly — it would bundle every premium translated body for anonymous
// visitors (audit P0-1, same rule as lessonContent.js). Frontend reads
// lesson bodies via src/lib/content.js with a lang argument; a lesson with
// no translation in the requested language falls back to English and the
// API/frontend report the language actually served, never a silent mix.
//
// Adding a translation: author src/data/catalog/lessons/i18n/<track>.<lang>.js
// with structure strictly parallel to the English source (same sections,
// paragraphs, stacks, examples, cheat-sheet rows and further-reading URLs),
// register it below, remove the lesson from LESSON_I18N_QUEUE, then run
// node scripts/export-content.mjs. src/i18n/lessonI18n.test.js pins parity
// and the queue counts against the English sources.
import securityFr from './lessons/i18n/security.fr.js';
import securityEs from './lessons/i18n/security.es.js';

/** Languages with lesson-body translations (English is the source). */
export const LESSON_I18N_LANGS = ['fr', 'es'];

/** @type {Record<string, Record<string, import('./schema').LessonContent>>} */
export const LESSON_CONTENT_I18N = {
  fr: { ...securityFr },
  es: { ...securityEs },
};

// Translation queue: Security+ lessons not yet translated, in lesson order,
// with exact English-source counts (verified by lessonI18n.test.js against
// src/data/catalog/lessons/security.js — update both together). Counts are
// per lesson, per language: fr and es each need this much work.
//   overview/learnParagraphs: prose paragraphs to translate
//   stacks/stackItems: LayerStack blocks and their rows
//   examples/cheatSheet/furtherReading: example blocks, cheat rows, links
//   sourceChars/sourceWords: JSON size of the English lesson body
export const LESSON_I18N_QUEUE = [
  { lessonId: 'sec-crypto', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 10, stacks: 0, stackItems: 0, examples: 2, cheatSheet: 11, furtherReading: 3, sourceChars: 4637, sourceWords: 573 },
  { lessonId: 'sec-iam', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 11, furtherReading: 3, sourceChars: 4462, sourceWords: 525 },
  { lessonId: 'sec-architecture', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 8, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 10, furtherReading: 3, sourceChars: 4217, sourceWords: 526 },
  { lessonId: 'sec-ops', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 9, stacks: 1, stackItems: 4, examples: 1, cheatSheet: 11, furtherReading: 3, sourceChars: 4701, sourceWords: 535 },
  { lessonId: 'sec-governance', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 12, furtherReading: 3, sourceChars: 4388, sourceWords: 593 },
  { lessonId: 'sec-ai-apps', langs: ['fr', 'es'], overview: 2, learnSections: 3, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 12, furtherReading: 3, sourceChars: 4153, sourceWords: 518 },
];
