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
import introItFr from './lessons/i18n/intro-it.fr.js';
import introItEs from './lessons/i18n/intro-it.es.js';
import networkFr from './lessons/i18n/network.fr.js';
import networkEs from './lessons/i18n/network.es.js';
import linuxFr from './lessons/i18n/linux.fr.js';
import linuxEs from './lessons/i18n/linux.es.js';
import routingFr from './lessons/i18n/routing.fr.js';
import routingEs from './lessons/i18n/routing.es.js';
import cyberFr from './lessons/i18n/cyber.fr.js';
import cyberEs from './lessons/i18n/cyber.es.js';

/** Languages with lesson-body translations (English is the source). */
export const LESSON_I18N_LANGS = ['fr', 'es'];

/** @type {Record<string, Record<string, import('./schema').LessonContent>>} */
export const LESSON_CONTENT_I18N = {
  fr: { ...securityFr, ...cisspFr, ...introItFr, ...networkFr, ...linuxFr, ...routingFr, ...cyberFr },
  es: { ...securityEs, ...cisspEs, ...introItEs, ...networkEs, ...linuxEs, ...routingEs, ...cyberEs },
};

// Translation queue: empty — Security+ (9/9), CISSP (19/19, incl.
// cissp-d6..cissp-d8 and cissp-cap-d1..cissp-cap-d8), Introduction to IT
// (6/6), Networking (9/9) and Linux & Systems Administration (10/10) are
// fully translated fr-FR + es (2026-12-17), plus rt-routing-security
// (2026-12-18), plus first 8 Cybersecurity Operations lessons
// (cy-linux..cy-ad-cloud-attacks, 2026-12-18; 62 lessons per language). Kept as the manifest a future
// track fills in:
// lessons not yet translated, in lesson order, with exact English-source
// counts (verified by lessonI18n.test.js). Counts are per lesson, per
// language: fr and es each need this much work.
export const LESSON_I18N_QUEUE = [{ lessonId: "cissp-d3b", langs: ["fr", "es"], overview: 2, learnSections: 5, learnParagraphs: 10, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 10, furtherReading: 3, sourceChars: 6805, sourceWords: 867 }, { lessonId: "cissp-d4b", langs: ["fr", "es"], overview: 2, learnSections: 6, learnParagraphs: 12, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 12, furtherReading: 3, sourceChars: 12727, sourceWords: 1690 }, { lessonId: "cissp-d5b", langs: ["fr", "es"], overview: 2, learnSections: 6, learnParagraphs: 14, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 12, furtherReading: 3, sourceChars: 14346, sourceWords: 2013 }, { lessonId: "cissp-d6b", langs: ["fr", "es"], overview: 2, learnSections: 6, learnParagraphs: 12, stacks: 0, stackItems: 0, examples: 1, cheatSheet: 12, furtherReading: 3, sourceChars: 12225, sourceWords: 1683 }];
