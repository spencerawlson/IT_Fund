// AWS-style flat variants for the academy shell (2026-12-07): Card
// variant="flat" (+ peach tone), ProgressBar tone="ink", LessonRow ink
// markers. The glass defaults are unchanged, so the game screens keep
// their look.
import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Card, ProgressBar, LessonRow } from '@/components/ui-glass';
import { contrast, hexToRgb, DARK_INK } from '@/lib/design/tokens';

// The dark remap rules live in index.css (html[data-theme="dark"] block),
// not in the component's class list, so this file reads the stylesheet the
// same way src/lib/design/tokens.test.js does.
const css = readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'index.css'), 'utf8');

function render(node) {
  return renderToString(<StaticRouter location="/">{node}</StaticRouter>);
}

describe('Card flat variant', () => {
  it('renders white with a hairline border and no glass or rounding', () => {
    const html = render(<Card variant="flat">Hello</Card>);
    expect(html).toContain('border border-slate-200 bg-white');
    expect(html).not.toContain('glass-');
    expect(html).not.toContain('rounded-card');
  });

  it('renders the peach role tile without a border', () => {
    const html = render(<Card variant="flat" tone="peach">Hello</Card>);
    expect(html).toContain('bg-[#fdf0e4]');
    expect(html).not.toContain('border border-slate-200');
    expect(html).not.toContain('glass-');
  });

  it('keeps the glass default for callers that do not opt in', () => {
    const html = render(<Card>Hello</Card>);
    expect(html).toContain('glass-1');
    expect(html).toContain('rounded-card');
  });

  it('a flat linked card hovers to a black border, never violet', () => {
    const html = render(<Card variant="flat" to="/academy/courses">Hello</Card>);
    expect(html).toContain('hover:border-slate-900');
    expect(html).not.toContain('violet');
  });
});

describe('peach tile in dark mode', () => {
  // 2026-12-07: the tile kept its pale peach fill in dark mode while the ink
  // tokens flipped to white, so the Networking path card was white-on-peach
  // and unreadable (Spencer's phone photo). The dark remap must exist, and
  // its background must pass AA against the dark ink colours. Light mode is
  // covered by the test above: the tile still renders bg-[#fdf0e4].
  it('remaps the peach fill to a dark card with a hairline border', () => {
    // Plain string match: the selector carries Tailwind's escaping
    // (.bg-\[\#fdf0e4\]), which is fiddly as a regex.
    const at = css.indexOf('html[data-theme="dark"] .bg-\\[\\#fdf0e4\\] {');
    expect(at, 'dark remap for the peach tile').toBeGreaterThanOrEqual(0);
    const body = css.slice(at, css.indexOf('}', at));
    expect(body).toContain('background-color: #121212');
    expect(body).toContain('border: 1px solid');
    // Hover must not flash light peach either.
    expect(css).toContain('html[data-theme="dark"] .hover\\:bg-\\[\\#fbe9d2\\]:hover { background-color: #1C1C1E; }');
  });

  it('dark tile background passes WCAG AA against the dark ink colours', () => {
    expect(contrast(hexToRgb(DARK_INK.ink1), hexToRgb('#121212')), 'title on dark tile').toBeGreaterThanOrEqual(4.5);
    expect(contrast(hexToRgb(DARK_INK.ink2), hexToRgb('#121212')), 'description/meta on dark tile').toBeGreaterThanOrEqual(4.5);
    expect(contrast(hexToRgb(DARK_INK.ink1), hexToRgb('#1C1C1E')), 'title on hovered dark tile').toBeGreaterThanOrEqual(4.5);
  });
});

describe('ProgressBar ink tone', () => {
  it('fills near-black instead of violet', () => {
    const html = render(<ProgressBar value={42} label="Test progress" tone="ink" />);
    expect(html).toContain('bg-ink-1');
    expect(html).not.toContain('bg-action');
  });

  it('keeps the violet default and the green complete state', () => {
    const html = render(<ProgressBar value={42} label="Test progress" />);
    expect(html).toContain('bg-action');
    const done = render(<ProgressBar value={100} label="Test progress" tone="ink" />);
    expect(done).toContain('bg-success');
  });
});

describe('LessonRow ink markers', () => {
  it('marks in-progress and current rows in ink, not violet', () => {
    const html = render(<LessonRow number="1.1" title="Intro" status="in-progress" minutes={5} to="/x" current />);
    expect(html).toContain('bg-ink-1');
    expect(html).not.toContain('bg-action');
    expect(html).not.toContain('ring-action');
  });
});
