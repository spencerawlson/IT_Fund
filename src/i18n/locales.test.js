import { describe, expect, it } from 'vitest';
import { MESSAGES, translate, detectLanguage } from './locales';
import { getMission, splitBriefing, closingTurns, summaryWithObjectives } from '@/data/missions';

describe('i18n phase 1', () => {
  it('every catalogue has the same keys', () => {
    const en = Object.keys(MESSAGES.en).sort();
    expect(Object.keys(MESSAGES.fr).sort()).toEqual(en);
    expect(Object.keys(MESSAGES.es).sort()).toEqual(en);
  });
  it('translates and falls back to English', () => {
    expect(translate('fr', 'nav.home')).toBe('Accueil');
    expect(translate('es', 'nav.home')).toBe('Inicio');
    expect(translate('fr', 'nope.key')).toBe('nope.key');
  });
  it('detects stored then navigator language', () => {
    expect(detectLanguage('es', 'fr-CA')).toBe('es');
    expect(detectLanguage(null, 'fr-CA')).toBe('fr');
    expect(detectLanguage(null, 'de-DE')).toBe('en');
  });
  it('localized missions carry brief, summary, closing and beats', () => {
    for (const lang of ['fr', 'es']) {
      for (const id of ['sec-pentest-web-001', 'net-acl-001', 'tools-wireshark-001']) {
        const m = getMission({ id }, lang);
        expect(m.brief.length).toBeGreaterThan(2);
        expect(m.summary).toBeTruthy();
        expect(m.closingExplain).toBeTruthy();
        expect(Object.keys(m.beats).length).toBeGreaterThan(5);
        expect(m.callsign).toMatch(/^OPERATION /);
      }
    }
    expect(getMission({ id: 'net-acl-001' }, 'fr').brief[0]).toContain('trafic non autorisé');
    expect(getMission({ id: 'net-acl-001' }, 'es').summary).toContain('Tus objetivos, en orden');
  });
  it('splitBriefing assigns Sentinel/Patch in FR and ES', () => {
    for (const lang of ['fr', 'es']) {
      const turns = splitBriefing(getMission({ id: 'net-acl-001' }, lang).brief);
      expect(turns.map((t) => t.speaker)).toEqual(['cypher', 'sentinel', 'patch', 'cypher']);
    }
  });
  it('closing turns and objective numbers localize', () => {
    const fr = closingTurns('Operation Broken Shield', null, 'EXPLIQUE', 'fr');
    expect(fr[0].text).toContain('Mission terminée');
    expect(fr[2].speaker).toBe('sentinel');
    expect(summaryWithObjectives('Résumé.', [{ label: 'Bloquer' }], 'fr')).toContain("Un: bloquer.");
    expect(summaryWithObjectives('Resumen.', [{ label: 'Bloquear' }], 'es')).toContain('Uno: bloquear.');
  });
});
