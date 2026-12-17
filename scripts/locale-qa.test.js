// Locale QA gate (phase 2C): the shipped catalogues and mission scripts
// must pass, and each check must actually catch its failure mode — a QA
// script that cannot fail is decoration.
import { describe, it, expect } from 'vitest';
import {
  placeholders, checkCatalogues, checkMissionParity, runLocaleQa,
} from './locale-qa.mjs';

describe('locale-qa', () => {
  it('shipped EN/FR/ES catalogues and mission scripts pass', () => {
    const { errors } = runLocaleQa();
    expect(errors).toEqual([]);
  });

  it('extracts sorted placeholder names', () => {
    expect(placeholders('Hi {name}, {count} labs for {name}')).toEqual(['count', 'name', 'name']);
    expect(placeholders('no placeholders')).toEqual([]);
  });

  it('flags missing, extra and empty keys', () => {
    const { errors } = checkCatalogues({
      en: { a: 'A', b: 'B' },
      fr: { a: 'Un', c: 'Extra' },
      es: { a: 'Uno', b: '  ' },
    }, { fr: {}, es: {} });
    const kinds = errors.map((e) => `${e.lang}:${e.key}:${e.kind}`).sort();
    expect(kinds).toEqual(['es:b:empty', 'fr:b:missing-key', 'fr:c:extra-key']);
  });

  it('flags placeholder mismatch in both directions', () => {
    const { errors } = checkCatalogues({
      en: { greet: 'Hi {name}', plain: 'Plain' },
      fr: { greet: 'Salut', plain: 'Simple {name}' },
      es: { greet: 'Hola {nombre}', plain: 'Simple' },
    }, { fr: {}, es: {} });
    expect(errors.filter((e) => e.kind === 'placeholder-mismatch')).toHaveLength(3);
  });

  it('flags untranslated strings unless allowlisted with a reason', () => {
    const messages = {
      en: { 'nav.labs': 'Labs', 'nav.home': 'Home' },
      fr: { 'nav.labs': 'Labos', 'nav.home': 'Home' },
      es: { 'nav.labs': 'Labs', 'nav.home': 'Inicio' },
    };
    const strict = checkCatalogues(messages, { fr: {}, es: {} });
    expect(strict.errors.map((e) => `${e.lang}:${e.key}`)).toEqual(['fr:nav.home', 'es:nav.labs']);
    const allowed = checkCatalogues(messages, { fr: {}, es: { 'nav.labs': 'shipped short form' } });
    expect(allowed.errors.map((e) => `${e.lang}:${e.key}`)).toEqual(['fr:nav.home']);
  });

  it('flags mission parity breaks and untranslated spoken lines', () => {
    const mission = (summary, beats) => ({
      summary, closingExplain: `${summary} closing`, brief: ['one', 'two'], beats,
    });
    const { errors } = checkMissionParity({
      'm-1': { fr: mission('Résumé', { a: 'A' }), es: mission('Resumen', { a: 'A', b: 'B' }) },
      'm-2': { fr: mission('Same line', { a: 'A' }), es: mission('Same line', { a: 'A' }) },
      'm-3': { fr: mission('Résumé', { a: 'A' }) },
    }, { fr: 'Clôture', es: 'Cierre' });
    const kinds = errors.map((e) => `${e.key}:${e.kind}`);
    expect(kinds).toContain('m-1.beats:parity');
    expect(kinds).toContain('m-2[0]:untranslated');
    expect(kinds).toContain('m-3:missing-key');
  });
});
