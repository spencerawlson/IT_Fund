import { describe, it, expect } from 'vitest';
import { CISSP_GLOSSARY, GLOSSARY_LANGS, searchGlossary } from './cisspGlossary';
import { MESSAGES } from '@/i18n/locales';

describe('CISSP glossary data', () => {
  it('covers all 8 domains with 8 terms each (64 total)', () => {
    expect(CISSP_GLOSSARY).toHaveLength(64);
    for (let domain = 1; domain <= 8; domain += 1) {
      expect(
        CISSP_GLOSSARY.filter((e) => e.domain === domain),
        `domain ${domain}`,
      ).toHaveLength(8);
    }
  });

  it('every term has a unique id and complete EN/fr-FR/ES term + definition', () => {
    const ids = CISSP_GLOSSARY.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const entry of CISSP_GLOSSARY) {
      for (const lang of GLOSSARY_LANGS) {
        expect(entry.term[lang], `${entry.id} term.${lang}`).toBeTruthy();
        expect(entry.definition[lang], `${entry.id} definition.${lang}`).toBeTruthy();
        expect(entry.definition[lang].length, `${entry.id} definition.${lang}`).toBeGreaterThan(40);
      }
      // No silent English leakage in the definitions: fr/es are real
      // translations, never a copy of the English text.
      expect(entry.definition.fr, entry.id).not.toBe(entry.definition.en);
      expect(entry.definition.es, entry.id).not.toBe(entry.definition.en);
      expect(entry.definition.fr, entry.id).not.toBe(entry.definition.es);
    }
  });

  it('includes the Domain 2 ownership roles behind objective 2.2', () => {
    const d2 = CISSP_GLOSSARY.filter((e) => e.domain === 2).map((e) => e.id);
    expect(d2).toEqual(expect.arrayContaining(['data-owner', 'data-steward', 'data-custodian']));
  });
});

describe('searchGlossary', () => {
  it('finds terms by English exam acronym in every language', () => {
    for (const lang of GLOSSARY_LANGS) {
      const hits = searchGlossary({ query: 'SIEM', lang });
      expect(hits.map((h) => h.id), lang).toContain('siem');
    }
  });

  it('searches the localized term and definition, accent-insensitively', () => {
    expect(searchGlossary({ query: 'conservation legale', lang: 'fr' }).map((h) => h.id))
      .toContain('legal-hold');
    expect(searchGlossary({ query: 'retención legal', lang: 'es' }).map((h) => h.id))
      .toContain('legal-hold');
    expect(searchGlossary({ query: 'legal hold', lang: 'en' }).map((h) => h.id))
      .toContain('legal-hold');
  });

  it('filters by domain and returns everything for an empty query', () => {
    expect(searchGlossary({ lang: 'en' })).toHaveLength(64);
    const d5 = searchGlossary({ lang: 'fr', domain: 5 });
    expect(d5).toHaveLength(8);
    expect(d5.every((e) => e.domain === 5)).toBe(true);
    expect(searchGlossary({ query: 'zzzz-not-a-term', lang: 'en' })).toEqual([]);
  });
});

describe('glossary + diagnostic locale completeness', () => {
  it('glossary chrome exists in EN, fr-FR and ES with no missing keys', () => {
    const glossaryKeys = Object.keys(MESSAGES.en).filter((k) => k.startsWith('glossary.'));
    expect(glossaryKeys.length).toBeGreaterThanOrEqual(13);
    for (const lang of GLOSSARY_LANGS) {
      for (const key of glossaryKeys) {
        expect(MESSAGES[lang][key], `${lang} ${key}`).toBeTruthy();
      }
    }
  });

  it('every diagnostic objective title exists in all three languages, incl. 2.2', () => {
    const objectives = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11', '1.12', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8', '3.9', '3.10', '4.1', '4.2', '4.3', '5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '6.1', '6.2', '6.3', '6.4', '6.5', '7.1', '7.2', '7.3', '7.4', '7.5', '7.6', '7.7', '7.8', '7.9', '7.10', '7.11', '7.12', '7.13', '7.14', '7.15', '8.1', '8.2', '8.3', '8.4', '8.5'];
    expect(objectives).toHaveLength(62);
    for (const lang of GLOSSARY_LANGS) {
      for (const id of objectives) {
        expect(MESSAGES[lang][`diagnostic.objectiveTitle.${id}`], `${lang} ${id}`).toBeTruthy();
      }
      expect(MESSAGES[lang]['diagnostic.questions'], lang).toContain('62');
    }
  });
});
