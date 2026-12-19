import { describe, it, expect } from 'vitest';
import { examServedInEnglish, practiceNotice, aggregatePracticeLang } from './englishNotice';

// Dec 19, 2026 audit P1: fr/es learners were served English exams and
// English practice under translated lesson bodies with no notice. These
// pin the decision logic every notice surface shares.

describe('examServedInEnglish', () => {
  it('warns in fr/es when the pool serves English', () => {
    expect(examServedInEnglish('fr', 'en')).toBe(true);
    expect(examServedInEnglish('es', 'en')).toBe(true);
  });

  it('never warns in the English UI', () => {
    expect(examServedInEnglish('en', 'en')).toBe(false);
  });

  it('stops warning once the pool serves the UI language', () => {
    expect(examServedInEnglish('fr', 'fr')).toBe(false);
    expect(examServedInEnglish('es', 'es')).toBe(false);
  });

  it('treats a pre-tracking session (no stored lang) as English', () => {
    expect(examServedInEnglish('fr', undefined)).toBe(true);
    expect(examServedInEnglish('en', undefined)).toBe(false);
  });
});

describe('practiceNotice', () => {
  it('never warns in the English UI', () => {
    expect(practiceNotice('en', { lang: 'en', translatedCards: 0, cardCount: 12 })).toBeNull();
  });

  it('warns "english" when nothing is translated', () => {
    expect(practiceNotice('fr', {
      lang: 'en', translatedCards: 0, cardCount: 12, translatedPuzzles: 0, puzzleCount: 2,
    })).toEqual({ kind: 'english', translated: 0, total: 14 });
  });

  it('warns "partial" with counts when only some practice is translated', () => {
    expect(practiceNotice('es', {
      lang: 'en', translatedCards: 12, cardCount: 12, translatedPuzzles: 0, puzzleCount: 2,
    })).toEqual({ kind: 'partial', translated: 12, total: 14 });
    expect(practiceNotice('fr', {
      lang: 'en', translatedCards: 3, cardCount: 10, translatedPuzzles: 1, puzzleCount: 2,
    })).toEqual({ kind: 'partial', translated: 4, total: 12 });
  });

  it('is silent when cards and puzzles are fully translated', () => {
    expect(practiceNotice('fr', {
      lang: 'fr', translatedCards: 12, cardCount: 12, translatedPuzzles: 2, puzzleCount: 2,
    })).toBeNull();
  });

  it('unreported puzzle counts count as untranslated, never silent', () => {
    // An older deck payload without puzzle counts: cards complete in fr,
    // puzzles unknown — warn partial rather than assume translated.
    expect(practiceNotice('fr', {
      lang: 'fr', translatedCards: 12, cardCount: 12, puzzleCount: 2,
    })).toEqual({ kind: 'partial', translated: 12, total: 14 });
  });

  it('falls back to the served deck lang when counts are absent', () => {
    expect(practiceNotice('fr', { lang: 'en' })?.kind).toBe('english');
    expect(practiceNotice('fr', { lang: 'fr' })).toBeNull();
    expect(practiceNotice('es', undefined)?.kind).toBe('english');
  });
});

describe('aggregatePracticeLang', () => {
  it('sums counts across decks for boss/review sessions', () => {
    const agg = aggregatePracticeLang([
      { translatedCards: 12, cardCount: 12, translatedPuzzles: 2, puzzleCount: 2 },
      { translatedCards: 0, cardCount: 10, translatedPuzzles: 0, puzzleCount: 1 },
      null,
    ]);
    expect(agg).toEqual({
      translatedCards: 12, cardCount: 22, translatedPuzzles: 2, puzzleCount: 3,
    });
    expect(practiceNotice('fr', agg)).toEqual({ kind: 'partial', translated: 14, total: 25 });
  });
});
