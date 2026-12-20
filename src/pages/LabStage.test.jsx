import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { MemoryRouter } from 'react-router-dom';
import { SUBJECTS, RENDERERS, Stage, stageVisibility } from './Lab';
import { VISUAL_EXERCISES } from '@/components/lab/visualExercises';
import { translateViz } from '@/components/viz/vizI18n';

// Visual Labs redesign slice 1 (P0 shell visibility): the visualization is
// the default view for every subject, the companion practice exercise is
// the secondary tab, and no simulator is unreachable from the shell.
// Before this, the stage defaulted to Practice and the equipment-face
// subjects (ups, patch-panel, router, access-point, firewall-3d, nas)
// plus osi got no view tabs at all, while rack-server rendered a toy
// workbench instead of its full simulator.
//
// react-test-renderer needs the act environment flag in a DOM-less run.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// The seven simulators the old shell hid, plus osi (same trap, blueprint).
const HIDDEN_SIMULATORS = [
  'rack-server', 'ups', 'patch-panel', 'router',
  'access-point', 'firewall-3d', 'nas',
];

function textOf(node) {
  const children = node.props?.children;
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) {
    return children.filter((c) => typeof c === 'string' || typeof c === 'number').join('');
  }
  return '';
}

function hasText(root, text) {
  return root.findAll((node) => textOf(node).includes(text)).length > 0;
}

function buttonWithText(root, text) {
  const match = root.findAllByType('button').find((b) => textOf(b).trim() === text);
  expect(match, `button "${text}"`).toBeDefined();
  return match;
}

function renderStage(id) {
  let renderer;
  act(() => {
    renderer = TestRenderer.create(
      <MemoryRouter>
        <Stage id={id} />
      </MemoryRouter>,
    );
  });
  return renderer;
}

describe('Visual Lab stage shell reachability', () => {
  it('opens every renderable subject on its visualization, never on the exercise', () => {
    for (const id of Object.keys(RENDERERS)) {
      const shell = stageVisibility(id);
      expect(shell.view, id).toBe('inspect');
      expect(shell.showVisualization, id).toBe(true);
      expect(shell.showExercise, id).toBe(false);
    }
    for (const subject of SUBJECTS) {
      expect(stageVisibility(subject.id).showVisualization, subject.id).toBe(true);
    }
  });

  it('keeps the practice exercise reachable as the secondary tab wherever one exists', () => {
    for (const id of Object.keys(VISUAL_EXERCISES)) {
      const inspect = stageVisibility(id, 'inspect');
      expect(inspect.showViewTabs, id).toBe(true);
      expect(inspect.showVisualization, id).toBe(true);
      const practice = stageVisibility(id, 'practice');
      expect(practice.showViewTabs, id).toBe(true);
      expect(practice.showExercise, id).toBe(true);
      expect(practice.showVisualization, id).toBe(false);
    }
  });

  it('makes the seven hidden simulators (and osi) reachable from the shell', () => {
    for (const id of [...HIDDEN_SIMULATORS, 'osi']) {
      expect(RENDERERS[id], id).toBeDefined();
      expect(stageVisibility(id).showVisualization, id).toBe(true);
    }
    // Six of the seven (plus osi) carry a companion exercise, so they get
    // Inspect/Practice tabs; rack-server's drills live inside its
    // simulator, so it shows the visualization with no tabs.
    for (const id of ['ups', 'patch-panel', 'router', 'access-point', 'firewall-3d', 'nas', 'osi']) {
      expect(stageVisibility(id).showViewTabs, id).toBe(true);
      expect(stageVisibility(id, 'practice').showExercise, id).toBe(true);
    }
    expect(stageVisibility('rack-server').showViewTabs).toBe(false);
    expect(stageVisibility('rack-server', 'practice').showVisualization).toBe(true);
  });

  it('falls back to Inspect for an unknown view', () => {
    expect(stageVisibility('ups', 'bogus').view).toBe('inspect');
    expect(stageVisibility('ups', undefined).view).toBe('inspect');
  });

  it('shell tab labels carry exact fr-FR and ES vizI18n entries', () => {
    expect(translateViz('fr', 'Inspect')).toBe('Inspecter');
    expect(translateViz('es', 'Inspect')).toBe('Inspeccionar');
    expect(translateViz('fr', 'Practice')).toBe('Pratique');
    expect(translateViz('es', 'Practice')).toBe('Práctica');
    expect(translateViz('fr', 'Lab view')).toBe('Vue du labo');
    expect(translateViz('es', 'Lab view')).toBe('Vista del laboratorio');
  });
});

describe('Visual Lab stage shell (rendered)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('ups opens on the simulator with 44px Inspect/Practice tabs, exercise secondary', () => {
    const renderer = renderStage('ups');
    const root = renderer.root;

    const inspect = buttonWithText(root, 'Inspect');
    const practice = buttonWithText(root, 'Practice');
    expect(inspect.props['aria-pressed']).toBe(true);
    expect(practice.props['aria-pressed']).toBe(false);
    expect(inspect.props.className).toContain('min-h-[44px]');
    expect(practice.props.className).toContain('min-h-[44px]');

    // The simulator itself, not just the exercise equipment face.
    expect(hasText(root, 'UPS topology')).toBe(true);
    expect(hasText(root, 'Simulate blackout')).toBe(true);

    // Practice is one tap away and swaps the object for the exercise.
    act(() => practice.props.onClick());
    expect(buttonWithText(root, 'Practice').props['aria-pressed']).toBe(true);
    expect(hasText(root, 'UPS topology')).toBe(false);
    expect(hasText(root, 'Practice scenario')).toBe(true);

    // And Inspect brings the simulator back.
    act(() => buttonWithText(root, 'Inspect').props.onClick());
    expect(hasText(root, 'UPS topology')).toBe(true);

    act(() => renderer.unmount());
  });

  it('rack-server opens on the full simulator, not the toy workbench', () => {
    const renderer = renderStage('rack-server');
    const root = renderer.root;

    expect(hasText(root, 'Out-of-band management')).toBe(true);
    expect(hasText(root, 'Power on (BMC)')).toBe(true);
    expect(hasText(root, 'Inspect power supplies')).toBe(false);
    // No companion exercise, so no view tabs to get lost behind.
    expect(root.findAllByType('button').some((b) => textOf(b).trim() === 'Practice')).toBe(false);

    act(() => renderer.unmount());
  });
});
