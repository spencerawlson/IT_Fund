import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { modules } from './modules';

// Paywall bundle canaries (Dec 28 leak audit). Premium material must not
// be enumerable from the public JS bundle:
//  - no R2 lesson-video MP4 URLs anywhere in app source (the entitled
//    endpoint serves them; only has-video metadata + posters are bundled)
//  - legacy-library modules carry no detail bodies or quiz/session answers
//  - no extracted-PDF fullText module is imported by app code
const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    if (!/\.(js|jsx)$/.test(entry.name) || /\.test\.(js|jsx)$/.test(entry.name)) return [];
    return [full];
  });
}

describe('paywall bundle canaries', () => {
  it('no r2.dev video URLs in app source', () => {
    const offenders = sourceFiles(SRC).filter((file) =>
      /r2\.dev\/[^\s'"]*\.mp4/.test(fs.readFileSync(file, 'utf8')));
    expect(offenders).toEqual([]);
  });

  it('bundled library modules have no detail bodies or answers', () => {
    expect(modules).toHaveLength(38);
    for (const mod of modules) {
      for (const concept of mod.concepts) {
        expect(concept).not.toHaveProperty('detail');
        expect(concept.term).toBeTruthy();
        expect(concept.summary).toBeTruthy();
      }
      for (const q of mod.quiz || []) {
        expect(q).not.toHaveProperty('correct');
        expect(q).not.toHaveProperty('explanation');
        expect(q.question).toBeTruthy();
        expect(q.options.length).toBeGreaterThan(1);
      }
      for (const sess of mod.sessions || []) {
        expect(sess).not.toHaveProperty('a');
      }
    }
  });

  it('no app source imports the deleted fullText module', () => {
    const offenders = sourceFiles(SRC).filter((file) =>
      /from\s+['"][^'"]*\/courseKnowledge['"]/.test(fs.readFileSync(file, 'utf8')));
    expect(offenders).toEqual([]);
    expect(fs.existsSync(path.join(SRC, 'data/courseKnowledge.js'))).toBe(false);
  });
});
