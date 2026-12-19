// Catalogue localization: every path/course/module/lesson/track title and
// summary renders in fr-FR/es (Spencer, 2026-12-17 — "titles such as Network
// Engineering should also be translated"); English fallback only for en.
import { describe, it, expect } from 'vitest';
import {
  PATHS, COURSES, allLessons, localizePath, localizeCourse, localizeModule,
  localizeLesson, localizeTrack, skillLabel, SKILLS,
} from './index';
import { tracks } from '@/data/academy';

describe('catalogue i18n', () => {
  it('translates Network Engineering and every course/path/track', () => {
    const net = COURSES.find((c) => c.slug === 'network-engineering');
    expect(localizeCourse(net, 'fr').title).toBe('Ingénierie réseau');
    expect(localizeCourse(net, 'es').title).toBe('Ingeniería de redes');
    expect(localizeCourse(net, 'en').title).toBe('Network Engineering');
    for (const lang of ['fr', 'es']) {
      for (const course of COURSES) {
        const c = localizeCourse(course, lang);
        expect(c.title, `${lang} ${course.slug}`).toBeTruthy();
        expect(c.description).toBeTruthy();
        expect(c.objectives).toHaveLength(course.objectives.length);
        for (const m of course.modules) {
          expect(localizeModule(m, lang).title).toBeTruthy();
          expect(localizeModule(m, lang).summary).toBeTruthy();
        }
      }
      for (const path of PATHS) {
        expect(localizePath(path, lang).title).toBeTruthy();
        expect(localizePath(path, lang).summary).toBeTruthy();
      }
      for (const track of tracks) {
        expect(localizeTrack(track, lang).title).toBeTruthy();
        expect(localizeTrack(track, lang).tagline).toBeTruthy();
      }
      for (const skill of Object.keys(SKILLS)) expect(skillLabel(skill, lang)).toBeTruthy();
    }
  });

  it('translates every lesson title/summary (226/226)', () => {
    expect(allLessons).toHaveLength(226);
    for (const lang of ['fr', 'es']) {
      for (const lesson of allLessons) {
        const l = localizeLesson(lesson, lang);
        expect(l.title, `${lang} ${lesson.id}`).toBeTruthy();
        expect(l.summary, `${lang} ${lesson.id}`).toBeTruthy();
      }
    }
    const osi = allLessons.find((l) => l.id === 'net-osi');
    expect(localizeLesson(osi, 'fr').title).toBe('Modèles OSI et TCP/IP');
    expect(localizeLesson(osi, 'es').title).toBe('Modelos OSI y TCP/IP');
  });
});
