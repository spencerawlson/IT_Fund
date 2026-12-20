import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  MESSAGES, translate, translateCount, translateOr, detectLanguage,
} from './locales';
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
        expect(m.callsign).toMatch(/^(OPÉRATION|OPERACIÓN) /);
        expect(m.title).not.toMatch(/^Operation /);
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

describe('i18n phase 2A core surfaces', () => {
  const enKeys = Object.keys(MESSAGES.en);

  it('covers the core surfaces (landing, catalogue, lesson, labs, pricing, auth, footer, cookie)', () => {
    for (const prefix of [
      'landing.', 'landingView.', 'academy.', 'catalog.', 'library.', 'lesson.',
      'labs.', 'console.', 'visual.', 'pricing.', 'auth.', 'settings.', 'footer.', 'cookie.',
    ]) {
      expect(enKeys.filter((k) => k.startsWith(prefix)).length, prefix).toBeGreaterThan(5);
    }
    expect(enKeys.length).toBeGreaterThan(500);
  });

  it('no missing or empty FR/ES strings, and placeholders match English', () => {
    const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const lang of ['fr', 'es']) {
      for (const key of enKeys) {
        expect(MESSAGES[lang][key], `${lang} ${key}`).toBeTruthy();
        expect(placeholders(MESSAGES[lang][key]), `${lang} ${key}`)
          .toEqual(placeholders(MESSAGES.en[key]));
      }
    }
  });

  it('FR/ES are real translations, not copies of English (brand/short strings aside)', () => {
    for (const lang of ['fr', 'es']) {
      const same = enKeys.filter((k) => MESSAGES[lang][k] === MESSAGES.en[k]);
      // Identical strings are only legit for brand names, codes and very
      // short cognates (FAQ, Linux, Module {n}, 3D...).
      expect(same.length / enKeys.length, `${lang}: ${same.join(', ')}`).toBeLessThan(0.08);
      for (const k of same) expect(MESSAGES.en[k].length, `${lang} ${k}`).toBeLessThan(40);
    }
  });

  it('every message key referenced in src exists in the catalogue', () => {
    const prefixes = [...new Set(enKeys.map((k) => k.split('.')[0]))];
    const keyRe = new RegExp(`['\"\`]((?:${prefixes.join('|')})\\.[A-Za-z0-9_.-]+)['\"\`]`, 'g');
    const missing = new Set();
    const walk = (dir) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) { walk(path); continue; }
        if (!/\.(jsx?|mjs)$/.test(name) || name.includes('.test.')) continue;
        if (path.endsWith('i18n/locales.js') || path.includes('/src/data/')) continue;
        const text = readFileSync(path, 'utf8');
        for (const m of text.matchAll(keyRe)) {
          const key = m[1];
          if (key.endsWith('.') || /\.(log|csv|json|js|jsx|md|txt|docx|glb)$/.test(key)) continue; // dynamic prefix / filenames
          if (!(key in MESSAGES.en) && !(`${key}.one` in MESSAGES.en)) {
            missing.add(`${key} (${path})`);
          }
        }
      }
    };
    walk(join(process.cwd(), 'src'));
    expect([...missing]).toEqual([]);
  });

  it('count strings pluralize per language (FR 0/1 singular)', () => {
    expect(translateCount('en', 'common.lessons', 1)).toBe('1 lesson');
    expect(translateCount('en', 'common.lessons', 2)).toBe('2 lessons');
    expect(translateCount('fr', 'common.lessons', 0)).toBe('0 leçon');
    expect(translateCount('fr', 'common.lessons', 2)).toBe('2 leçons');
    expect(translateCount('es', 'common.lessons', 1)).toBe('1 lección');
    expect(translateCount('es', 'common.lessons', 0)).toBe('0 lecciones');
  });

  it('translateOr falls back to the raw catalogue value', () => {
    expect(translateOr('fr', 'common.level.beginner', 'Beginner')).toBe('Débutant');
    expect(translateOr('fr', 'common.level.wizard', 'Wizard')).toBe('Wizard');
    expect(translate('es', 'cookie.accept')).toBe('Aceptar la analítica');
    expect(translate('fr', 'pricing.hero')).toContain('abonnement');
  });
});
