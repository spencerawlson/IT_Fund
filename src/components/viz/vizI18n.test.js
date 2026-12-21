import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { VIZ_MESSAGES, translateViz } from './vizI18n';

// Spencer, 2026-12-19: French UI over an English "Restore rack power"
// panel. Every Visual Lab interior string wrapped in tr() must carry a
// fr-FR and an ES translation — a missing entry is silent English leakage.
const DIRS = [
  'src/components/viz',
  'src/components/lab',
  'src/components/tools',
  'src/components/three',
  'src/pages',
];

function trLiterals() {
  const found = new Map();
  for (const dir of DIRS) {
    for (const name of readdirSync(dir)) {
      if (!/\.(jsx|js)$/.test(name) || name.includes('.test.')) continue;
      if (name.startsWith('vizI18n')) continue;
      const src = readFileSync(join(dir, name), 'utf8');
      for (const m of src.matchAll(/\btr\(\s*'((?:[^'\\]|\\.)*)'/g)) {
        found.set(m[1].replace(/\\'/g, "'").replace(/\\t/g, '\t').replace(/\\n/g, '\n'), `${dir}/${name}`);
      }
      for (const m of src.matchAll(/\btr\(\s*"((?:[^"\\]|\\.)*)"/g)) {
        found.set(m[1].replace(/\\"/g, '"').replace(/\\t/g, '\t').replace(/\\n/g, '\n'), `${dir}/${name}`);
      }
    }
  }
  return found;
}

describe('vizI18n coverage', () => {
  it('every tr() literal has fr and es translations', () => {
    const missing = [];
    for (const [text, file] of trLiterals()) {
      if (/^[a-z]+\.[a-zA-Z.]+$/.test(text)) continue; // locale-catalogue key, not viz text
      const entry = VIZ_MESSAGES[text];
      if (!entry?.fr || !entry?.es) missing.push(`${file}: ${text}`);
    }
    expect(missing).toEqual([]);
  });

  it('benchmark: server-rack panel translates', () => {
    expect(translateViz('fr', 'Restore rack power')).not.toBe('Restore rack power');
    expect(translateViz('es', 'Restore rack power')).not.toBe('Restore rack power');
    expect(translateViz('en', 'Restore rack power')).toBe('Restore rack power');
  });

  it('placeholders substitute after translation', () => {
    const key = Object.keys(VIZ_MESSAGES).find((k) => k.includes('{'));
    expect(key).toBeTruthy();
    const name = key.match(/\{(\w+)\}/)[1];
    const out = translateViz('fr', key, { [name]: 'ZZZ' });
    expect(out).toContain('ZZZ');
    expect(out).not.toContain(`{${name}}`);
  });

  it('equipment model chrome translates (dynamic view keys, 2026-12-20)', () => {
    // EquipmentModel renders tr(key) for its view buttons, so the literal
    // scan above never sees Angle/Front/Rear/Top/Internal/Exploded.
    for (const text of ['Equipment model', 'Angle', 'Front', 'Rear', 'Top', 'Internal', 'Exploded',
      'Equipment preview', 'Loading equipment model', 'Select a component',
      '3D model unavailable. Showing the equipment preview.']) {
      expect(VIZ_MESSAGES[text]?.fr, text).toBeTruthy();
      expect(VIZ_MESSAGES[text]?.es, text).toBeTruthy();
      if (text !== 'Angle') expect(translateViz('fr', text), text).not.toBe(text); // Angle is the same word in French
      expect(translateViz('es', text), text).not.toBe(text);
    }
  });

  it('dictionary has no empty translations', () => {
    const bad = Object.entries(VIZ_MESSAGES)
      .filter(([, v]) => !v.fr?.trim() || !v.es?.trim())
      .map(([k]) => k);
    expect(bad).toEqual([]);
  });
});
