import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import AwsAnimation from './AwsAnimation';
import TcpAnimation from './TcpAnimation';

// react-test-renderer needs the act environment flag in a DOM-less run.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function allText(root) {
  const out = [];
  root.findAll((node) => {
    const children = node.props?.children;
    if (typeof children === 'string') out.push(children);
    if (Array.isArray(children)) out.push(...children.filter((c) => typeof c === 'string'));
    return false;
  });
  return out;
}

function buttonByLabel(root, label) {
  const match = root.findAllByType('button').find((b) => b.props['aria-label'] === label);
  expect(match, `button aria-label "${label}"`).toBeDefined();
  return match;
}

function buttonWithText(root, text) {
  const match = root.findAllByType('button').find((b) => allText(b).join('').includes(text));
  expect(match, `button "${text}"`).toBeDefined();
  return match;
}

function render(node) {
  let root;
  act(() => { root = TestRenderer.create(node); });
  return root;
}

describe('AnimationShell transport (slice 3)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('Prev/Next step manually and pause autoplay', () => {
    const root = render(<TcpAnimation />);
    expect(allText(root.root).join(' ')).toContain('Step 1 / 10');
    expect(buttonByLabel(root.root, 'Previous step').props.disabled).toBe(true);
    act(() => vi.advanceTimersByTime(10000));
    expect(allText(root.root).join(' ')).toContain('Step 1 / 10');

    act(() => buttonByLabel(root.root, 'Next step').props.onClick());
    expect(allText(root.root).join(' ')).toContain('Step 2 / 10');
    // Manual navigation pauses: time passing must not advance the step.
    act(() => vi.advanceTimersByTime(10000));
    expect(allText(root.root).join(' ')).toContain('Step 2 / 10');

    act(() => buttonByLabel(root.root, 'Previous step').props.onClick());
    expect(allText(root.root).join(' ')).toContain('Step 1 / 10');
    act(() => root.unmount());
  });

  it('Play at the last step restarts instead of dead-ending', () => {
    const root = render(<TcpAnimation />);
    act(() => buttonByLabel(root.root, 'Go to step 10').props.onClick());
    expect(allText(root.root).join(' ')).toContain('Step 10 / 10');
    expect(buttonByLabel(root.root, 'Next step').props.disabled).toBe(true);

    act(() => buttonWithText(root.root, 'Play').props.onClick());
    expect(allText(root.root).join(' ')).toContain('Step 1 / 10');
    act(() => root.unmount());
  });

  it('brief/exercises/debrief render collapsed', () => {
    const root = render(<TcpAnimation />);
    const details = root.root.findAllByType('details');
    expect(details).toHaveLength(3);
    for (const d of details) expect(d.props.open).toBeUndefined();
    const summaries = root.root.findAllByType('summary').map((s) => allText(s).join(''));
    expect(summaries).toEqual(['Lab brief', 'Exercises', 'Debrief — what you should have seen']);
    act(() => root.unmount());
  });
});

describe('AnimationLanes lane-badge bug', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('each lane shows its own step badge, never the current one repeated', () => {
    const root = render(<AwsAnimation />);
    // Advance to step 3 (Load Balancer): lanes 1-3 filled.
    act(() => buttonByLabel(root.root, 'Go to step 3').props.onClick());
    const texts = allText(root.root);
    // Own badges per lane: Browser = lane title + its badge; CloudFront
    // appears once (its own lane only — the bug repeated the current
    // badge, ALB, in every lane); ALB = lane title + badge + note chip.
    expect(texts.filter((t) => t === 'Browser')).toHaveLength(2);
    expect(texts.filter((t) => t === 'CloudFront')).toHaveLength(1);
    expect(texts.filter((t) => t === 'ALB')).toHaveLength(3);
    expect(texts.filter((t) => t === 'EC2 / ECS / Lambda')).toHaveLength(0);
    act(() => root.unmount());
  });
});
