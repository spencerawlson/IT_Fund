import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

// Visual Lab text wall: brief/exercises/debrief/checks must be collapsed
// by default (simulator first) in every simulator, labels via tr() FR/ES.
const dir = join(process.cwd(), 'src/components/viz');
const files = readdirSync(dir).filter((f) => f.endsWith('Simulator.jsx'));

describe('visual lab sections collapsed by default', () => {
  it('no simulator renders an always-open section', () => {
    for (const f of files) {
      const src = readFileSync(join(dir, f), 'utf8');
      expect(src.includes('<section'), f).toBe(false);
      expect(/<details[^>]*\bopen\b/.test(src), f).toBe(false);
    }
  });
  it('brief/exercises/debrief are details with translated summaries', () => {
    let total = 0;
    for (const f of files) {
      const src = readFileSync(join(dir, f), 'utf8');
      const summaries = src.match(/<summary className="cursor-pointer[^>]*>\{tr\(/g) || [];
      if (src.includes('Lab brief')) {
        expect(summaries.length, f).toBeGreaterThanOrEqual(3);
        total += summaries.length;
      }
    }
    expect(total).toBeGreaterThanOrEqual(34);
  });
});
