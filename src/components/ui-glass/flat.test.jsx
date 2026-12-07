// AWS-style flat variants for the academy shell (2026-12-07): Card
// variant="flat" (+ peach tone), ProgressBar tone="ink", LessonRow ink
// markers. The glass defaults are unchanged, so the game screens keep
// their look.
import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Card, ProgressBar, LessonRow } from '@/components/ui-glass';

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
