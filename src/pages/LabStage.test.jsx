import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { MemoryRouter } from 'react-router-dom';
import { SUBJECTS, RENDERERS, Stage, stageVisibility } from './Lab';
import { VISUAL_EXERCISES } from '@/components/lab/visualExercises';
import { translateViz } from '@/components/viz/vizI18n';

import { EQUIPMENT_BY_SUBJECT } from '@/components/three/equipmentCatalog';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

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

  it('keeps practice reachable for subjects outside the equipment gallery', () => {
    for (const id of Object.keys(VISUAL_EXERCISES).filter(id => !EQUIPMENT_BY_SUBJECT[id])) {
      expect(stageVisibility(id).showViewTabs, id).toBe(true);
      expect(stageVisibility(id, 'practice').showExercise, id).toBe(true);
      expect(stageVisibility(id, 'practice').showVisualization, id).toBe(false);
    }
  });

  it('keeps every equipment subject on its 3D stage even when practice is requested', () => {
    for (const id of Object.keys(EQUIPMENT_BY_SUBJECT)) {
      expect(stageVisibility(id, 'practice'), id).toMatchObject({
        view: 'inspect', showViewTabs: false, showExercise: false, showVisualization: true,
      });
    }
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

  it('UPS offers a battery demonstration and a link to Interactive Labs', () => {
    const renderer = renderStage('ups');
    const root = renderer.root;
    expect(root.findAllByType('button').map(textOf)).toEqual(['Watch battery backup']);
    expect(root.findAllByType('a').some(link => link.props.href === '/labs')).toBe(true);
    expect(hasText(root, 'UPS topology')).toBe(false);
    act(() => renderer.unmount());
  });

  it('rack demonstration pauses, resumes, and replays its power sequence', () => {
    const renderer = renderStage('server-rack');
    const root = renderer.root;
    act(() => buttonWithText(root, 'Watch rack power').props.onClick());
    expect(hasText(root, 'Feed A powers PDU A.')).toBe(true);
    act(() => buttonWithText(root, 'Pause').props.onClick());
    act(() => vi.advanceTimersByTime(3000));
    expect(hasText(root, 'Feed A powers PDU A.')).toBe(true);
    act(() => buttonWithText(root, 'Resume').props.onClick());
    act(() => vi.advanceTimersByTime(2700));
    expect(hasText(root, 'Feed B powers PDU B.')).toBe(true);
    act(() => vi.advanceTimersByTime(2700));
    expect(hasText(root, 'Feed A trips. Feed B stays on.')).toBe(true);
    act(() => vi.advanceTimersByTime(2700));
    expect(hasText(root, 'Feed A is restored. Both PDUs are on.')).toBe(true);
    act(() => buttonWithText(root, 'Replay').props.onClick());
    expect(hasText(root, 'Feed A powers PDU A.')).toBe(true);
    act(() => renderer.unmount());
  });
});
