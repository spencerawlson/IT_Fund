import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MESSAGES } from '@/i18n/locales';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const readSrc = (p) => readFileSync(join(ROOT, p), 'utf8');

// Source-level checks: rendering CisspRoadmap needs the full academy store,
// but the production build + check-prerender render this page for real, so
// these assertions guard the copy while the build guards the render.
describe('CisspRoadmap exam facts (audit F-03)', () => {
  const src = readSrc('src/pages/CisspRoadmap.jsx');

  it('states the real CISSP exam as 100–150 adaptive items, 3 hours, 700/1000 scaled', () => {
    expect(src).toContain('100–150 questions (adaptive CAT), 3 hours, 700/1000 scaled score to pass');
    expect(src).toContain('700/1000');
  });

  it('does not present "70% to pass" as an exam fact', () => {
    expect(src).not.toContain('70% to pass');
  });

  it('links the ISC2 exam outline next to the exam facts', () => {
    expect(src).toContain("RESOURCES['cissp-outline']");
  });
});

describe('CisspRoadmap AWS-style shell (2026-12-07)', () => {
  const src = readSrc('src/pages/CisspRoadmap.jsx');

  it('uses flat cards and ink progress, with one solid black CTA', () => {
    expect(src).toContain('variant="flat"');
    expect(src).toContain('tone="ink"');
    expect(src).toContain('variant="navy"');
  });

  it('has no glass panels and no violet action colour left on the page', () => {
    expect(src).not.toContain('glass-');
    expect(src).not.toContain('bg-action');
    expect(src).not.toContain('text-action');
    expect(src).not.toContain('border-action');
  });
});

describe('PracticeExam simulator labelling (audit F-03)', () => {
  const src = readSrc('src/pages/academy/PracticeExam.jsx');
  // The "passes this simulator" wording moved with the FAQs to the
  // consolidated data file on 2026-11-13 (one /faq page; the per-page
  // FAQ sections were removed).
  const faqs = readSrc('src/data/faqs.js');

  it('labels the 70% rule as the simulator’s own, not the real exam’s', () => {
    expect(faqs).toContain('passes this simulator');
    expect(src).toContain("t('exam.passCissp'"); // EN catalogue: 'to pass this simulator'
    expect(MESSAGES.en['exam.passCissp']).toContain('700/1000 scaled score, not a percentage');
  });

  it('never states 70% as the real CISSP pass mark', () => {
    expect(src).not.toMatch(/real CISSP.*70%/);
  });
});
