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
import cisspFr from './lessons/i18n/cissp.fr.js';
import cisspEs from './lessons/i18n/cissp.es.js';

/** Languages with lesson-body translations (English is the source). */
export const LESSON_I18N_LANGS = ['fr', 'es'];

/** @type {Record<string, Record<string, import('./schema').LessonContent>>} */
export const LESSON_CONTENT_I18N = {
  fr: { ...securityFr, ...cisspFr },
  es: { ...securityEs, ...cisspEs },
};

// Translation queue: CISSP lessons not yet translated (Security+ complete
// 2026-12-17; cissp-mindset + cissp-d1 translated), in lesson order,
// with exact English-source counts (verified by lessonI18n.test.js against
// src/data/catalog/lessons/cissp.js — update both together). Counts are
// per lesson, per language: fr and es each need this much work.
//   overview/learnParagraphs: prose paragraphs to translate
//   stacks/stackItems: LayerStack blocks and their rows
//   examples/cheatSheet/furtherReading: example blocks, cheat rows, links
//   sourceChars/sourceWords: JSON size of the English lesson body
export const LESSON_I18N_QUEUE = [
  { lessonId: 'cissp-d1b', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 13, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 11, furtherReading: 3, sourceChars: 6423, sourceWords: 806 },
  { lessonId: 'cissp-d2', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 10, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 11, furtherReading: 3, sourceChars: 5083, sourceWords: 610 },
  { lessonId: 'cissp-d2b', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 12, stacks: 1, stackItems: 6, examples: 1, cheatSheet: 13, furtherReading: 3, sourceChars: 6703, sourceWords: 825 },
  { lessonId: 'cissp-d3', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 12, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 12, furtherReading: 3, sourceChars: 5440, sourceWords: 675 },
  { lessonId: 'cissp-d4', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 10, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 12, furtherReading: 3, sourceChars: 4790, sourceWords: 590 },
  { lessonId: 'cissp-d5', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 10, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 11, furtherReading: 3, sourceChars: 5264, sourceWords: 630 },
  { lessonId: 'cissp-d6', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 10, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 11, furtherReading: 3, sourceChars: 5044, sourceWords: 628 },
  { lessonId: 'cissp-d7', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 10, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 11, furtherReading: 3, sourceChars: 5159, sourceWords: 617 },
  { lessonId: 'cissp-d8', langs: ['fr', 'es'], overview: 2, learnSections: 5, learnParagraphs: 9, stacks: 1, stackItems: 5, examples: 1, cheatSheet: 11, furtherReading: 3, sourceChars: 5402, sourceWords: 617 },
  { lessonId: 'cissp-cap-d1', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 5, furtherReading: 3, sourceChars: 4871, sourceWords: 634 },
  { lessonId: 'cissp-cap-d2', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 5, furtherReading: 3, sourceChars: 4415, sourceWords: 554 },
  { lessonId: 'cissp-cap-d3', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 5, furtherReading: 3, sourceChars: 4505, sourceWords: 600 },
  { lessonId: 'cissp-cap-d4', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 5, furtherReading: 3, sourceChars: 4499, sourceWords: 585 },
  { lessonId: 'cissp-cap-d5', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 5, furtherReading: 3, sourceChars: 4752, sourceWords: 582 },
  { lessonId: 'cissp-cap-d6', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 5, furtherReading: 3, sourceChars: 4598, sourceWords: 586 },
  { lessonId: 'cissp-cap-d7', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 5, furtherReading: 3, sourceChars: 4511, sourceWords: 601 },
  { lessonId: 'cissp-cap-d8', langs: ['fr', 'es'], overview: 2, learnSections: 4, learnParagraphs: 9, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 5, furtherReading: 3, sourceChars: 4319, sourceWords: 582 },
];
