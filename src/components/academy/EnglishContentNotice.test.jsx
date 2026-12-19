import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { MESSAGES } from '@/i18n/locales';
import {
  ExamEnglishNotice, ExamStartEnglishNotice, PracticeEnglishNotice,
} from './EnglishContentNotice';

// SSR render checks (effects never run, so the start-screen notice shows
// its honest conditional wording): the notice appears in fr/es, in that
// language, and never in the English UI or for translated content.

const inLang = (lang, node) => renderToString(
  <LanguageProvider initialLang={lang}>{node}</LanguageProvider>,
).replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/<!-- -->/g, '');

describe('ExamEnglishNotice (running exam / report)', () => {
  it('shows the French notice when questions are served in English', () => {
    const html = inLang('fr', <ExamEnglishNotice servedLang="en" />);
    expect(html).toContain('Questions en anglais pour le moment');
    expect(html).toContain('role="note"');
  });

  it('shows the Spanish notice when questions are served in English', () => {
    const html = inLang('es', <ExamEnglishNotice servedLang="en" />);
    expect(html).toContain('Preguntas en inglés por ahora');
  });

  it('shows nothing in the English UI', () => {
    expect(inLang('en', <ExamEnglishNotice servedLang="en" />)).toBe('');
  });

  it('shows nothing once the pool serves the UI language', () => {
    expect(inLang('fr', <ExamEnglishNotice servedLang="fr" />)).toBe('');
    expect(inLang('es', <ExamEnglishNotice servedLang="es" />)).toBe('');
  });
});

describe('ExamStartEnglishNotice (start screen)', () => {
  it('shows the conditional French wording before the pool lang answers', () => {
    const html = inLang('fr', <ExamStartEnglishNotice certId="cissp" />);
    expect(html).toContain('Questions peut-être en anglais');
  });

  it('shows the conditional Spanish wording', () => {
    const html = inLang('es', <ExamStartEnglishNotice certId="aws-saa" />);
    expect(html).toContain('Las preguntas pueden estar en inglés');
  });

  it('shows nothing in the English UI', () => {
    expect(inLang('en', <ExamStartEnglishNotice certId="cissp" />)).toBe('');
  });
});

describe('PracticeEnglishNotice', () => {
  const englishDeck = {
    lang: 'en', translatedCards: 0, cardCount: 12, translatedPuzzles: 0, puzzleCount: 2,
  };

  it('warns in French when practice is all English', () => {
    const html = inLang('fr', <PracticeEnglishNotice practice={englishDeck} showCounts />);
    expect(html).toContain('Pratique en anglais pour le moment');
  });

  it('warns in Spanish with exact counts when practice is partial', () => {
    const html = inLang('es', (
      <PracticeEnglishNotice
        practice={{ lang: 'en', translatedCards: 12, cardCount: 12, translatedPuzzles: 0, puzzleCount: 2 }}
        showCounts
      />
    ));
    expect(html).toContain('Práctica en parte en inglés: 12 de 14');
  });

  it('warns generically without counts for multi-deck sessions', () => {
    const html = inLang('fr', (
      <PracticeEnglishNotice
        practice={{ translatedCards: 12, cardCount: 22, translatedPuzzles: 2, puzzleCount: 3 }}
      />
    ));
    expect(html).toContain('Pratique en partie en anglais');
    expect(html).not.toContain('sur 25');
  });

  it('shows nothing in English UI or when practice is fully translated', () => {
    expect(inLang('en', <PracticeEnglishNotice practice={englishDeck} />)).toBe('');
    expect(inLang('fr', (
      <PracticeEnglishNotice
        practice={{ lang: 'fr', translatedCards: 12, cardCount: 12, translatedPuzzles: 2, puzzleCount: 2 }}
      />
    ))).toBe('');
  });
});

describe('notice catalogue', () => {
  it('every notice key exists in EN/FR/ES and FR/ES differ from EN', () => {
    for (const key of [
      'exam.englishNotice', 'exam.englishNoticeMaybe',
      'lesson.practiceEnglishNotice', 'lesson.practicePartialNotice',
      'lesson.practicePartialNoticeCount',
    ]) {
      for (const lang of ['en', 'fr', 'es']) {
        expect(MESSAGES[lang][key], `${lang} ${key}`).toBeTruthy();
      }
      expect(MESSAGES.fr[key], `fr ${key}`).not.toBe(MESSAGES.en[key]);
      expect(MESSAGES.es[key], `es ${key}`).not.toBe(MESSAGES.en[key]);
    }
  });
});
