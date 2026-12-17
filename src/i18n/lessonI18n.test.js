import { describe, expect, it } from 'vitest';
import securityEn from '@/data/catalog/lessons/security';
import cisspEn from '@/data/catalog/lessons/cissp';
import { LESSON_CONTENT_I18N, LESSON_I18N_QUEUE } from '@/data/catalog/lessonContentI18n';
import { freeLessonContentI18n, lessonExcerptsI18n } from '@/data/content-public';
import { getLessonContent, getFreeLessonContentSync, clearContentCache } from '@/lib/content';
import { getLessonExcerpt } from '@/data/academy';

// Phase 2 lesson i18n: Security+ complete (9/9), CISSP in progress
// (cissp-mindset, cissp-d1, cissp-d1b..cissp-d5), fr-FR + es.
// Remaining CISSP is the queue.
const TRANSLATED = [...Object.keys(securityEn), 'cissp-mindset', 'cissp-d1', 'cissp-d1b', 'cissp-d2', 'cissp-d2b', 'cissp-d3', 'cissp-d4', 'cissp-d5'];
const EN = { ...securityEn, ...cisspEn };

function shape(lesson) {
  return {
    overview: lesson.overview?.length,
    learnSections: lesson.learn?.length,
    learnBody: lesson.learn?.map((s) => s.body.map((p) => (typeof p === 'string' ? 'p' : `stack:${p.stack.items.length}:${p.stack.items.map((i) => i.tone).join(',')}`))),
    examples: lesson.examples?.length,
    cheatSheet: lesson.cheatSheet?.length,
    furtherReadingUrls: lesson.further_reading?.map((r) => r.url),
  };
}

describe('lesson i18n (Security+ complete + CISSP batch 2, fr/es)', () => {
  it('translates all Security+ plus eight CISSP lessons in fr and es', () => {
    for (const lang of ['fr', 'es']) {
      expect(Object.keys(LESSON_CONTENT_I18N[lang]).sort()).toEqual([...TRANSLATED].sort());
    }
  });

  it('translated bodies are structurally parallel to English', () => {
    for (const lang of ['fr', 'es']) {
      for (const id of TRANSLATED) {
        expect(shape(LESSON_CONTENT_I18N[lang][id]), `${lang}:${id}`).toEqual(shape(EN[id]));
        // No paragraph left in English by accident (headings may share
        // proper nouns, bodies may not be verbatim copies).
        const enParas = EN[id].learn.flatMap((s) => s.body.filter((p) => typeof p === 'string'));
        const trParas = LESSON_CONTENT_I18N[lang][id].learn.flatMap((s) => s.body.filter((p) => typeof p === 'string'));
        trParas.forEach((p, i) => expect(p, `${lang}:${id} para ${i}`).not.toBe(enParas[i]));
        expect(LESSON_CONTENT_I18N[lang][id].overview[0]).not.toBe(EN[id].overview[0]);
      }
    }
  });

  it('queue manifest counts match the English sources exactly', () => {
    expect(LESSON_I18N_QUEUE.map((q) => q.lessonId)).toEqual(
      Object.keys(cisspEn).filter((id) => !TRANSLATED.includes(id)),
    );
    for (const q of LESSON_I18N_QUEUE) {
      const lesson = cisspEn[q.lessonId];
      const stacks = lesson.learn.flatMap((s) => s.body.filter((p) => typeof p === 'object'));
      expect(q.langs).toEqual(['fr', 'es']);
      expect(q.overview).toBe(lesson.overview.length);
      expect(q.learnSections).toBe(lesson.learn.length);
      expect(q.learnParagraphs).toBe(lesson.learn.flatMap((s) => s.body.filter((p) => typeof p === 'string')).length);
      expect(q.stacks).toBe(stacks.length);
      expect(q.stackItems).toBe(stacks.reduce((a, p) => a + p.stack.items.length, 0));
      expect(q.examples).toBe(lesson.examples.length);
      expect(q.cheatSheet).toBe(lesson.cheatSheet.length);
      expect(q.furtherReading).toBe(lesson.further_reading.length);
      const json = JSON.stringify(lesson);
      expect(q.sourceChars).toBe(json.length);
      expect(q.sourceWords).toBe(json.split(/\s+/).length);
      // Queued lessons are not half-translated.
      expect(LESSON_CONTENT_I18N.fr[q.lessonId]).toBeUndefined();
      expect(LESSON_CONTENT_I18N.es[q.lessonId]).toBeUndefined();
    }
    // Every CISSP lesson is either translated or queued, never both/neither.
    const covered = [...TRANSLATED.filter((id) => id in cisspEn),
      ...LESSON_I18N_QUEUE.map((q) => q.lessonId)].sort();
    expect(covered).toEqual(Object.keys(cisspEn).sort());
  });

  it('public bundle carries only the free lesson translation + excerpts', () => {
    for (const lang of ['fr', 'es']) {
      // sec-concepts is the free Security+ lesson; sec-threats/sec-malware
      // are premium and must never be bundled, in any language.
      expect(Object.keys(freeLessonContentI18n[lang])).toEqual(['sec-concepts']);
      expect(freeLessonContentI18n[lang]['sec-concepts'].overview[0])
        .toBe(LESSON_CONTENT_I18N[lang]['sec-concepts'].overview[0]);
      expect(Object.keys(lessonExcerptsI18n[lang]).sort()).toEqual([...TRANSLATED].sort());
      expect(lessonExcerptsI18n[lang]['sec-malware'])
        .toBe(LESSON_CONTENT_I18N[lang]['sec-malware'].overview[0]);
    }
  });

  it('free lesson serves fr/es from the bundle and reports the language', async () => {
    clearContentCache();
    const fr = await getLessonContent('sec-concepts', 'fr');
    expect(fr.lang).toBe('fr');
    expect(fr.content.overview[0]).toContain('Chaque décision de sécurité');
    const es = getFreeLessonContentSync('sec-concepts', 'es');
    expect(es.lang).toBe('es');
    expect(es.content.learn[0].heading).toContain('no repudio');
    const en = getFreeLessonContentSync('sec-concepts');
    expect(en.lang).toBe('en');
  });

  it('excerpt falls back to English for untranslated lessons', () => {
    expect(getLessonExcerpt('sec-malware', 'fr')).toContain('Les logiciels malveillants');
    expect(getLessonExcerpt('sec-crypto', 'fr')).not.toBe(getLessonExcerpt('sec-crypto', 'en'));
    expect(getLessonExcerpt('cissp-d6', 'fr')).toBe(getLessonExcerpt('cissp-d6', 'en'));
  });
});
