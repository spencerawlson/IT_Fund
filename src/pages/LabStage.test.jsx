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
  it('opens non-equipment subjects on Inspect and equipment on the showcase Preview, never on the exercise', () => {
    for (const id of Object.keys(RENDERERS)) {
      const shell = stageVisibility(id);
      if (EQUIPMENT_BY_SUBJECT[id]) {
        expect(shell.view, id).toBe('preview');
        expect(shell.showShowcase, id).toBe(true);
      } else {
        expect(shell.view, id).toBe('inspect');
        expect(shell.showVisualization, id).toBe(true);
      }
      expect(shell.showExercise, id).toBe(false);
    }
  });

  it('keeps practice reachable for every subject with an exercise, equipment included', () => {
    for (const id of Object.keys(VISUAL_EXERCISES)) {
      expect(stageVisibility(id).showViewTabs, id).toBe(true);
      expect(stageVisibility(id, 'practice').showExercise, id).toBe(true);
      expect(stageVisibility(id, 'practice').showVisualization, id).toBe(false);
      expect(stageVisibility(id, 'practice').showShowcase, id).toBe(false);
    }
  });

  it('reconnects every equipment simulator under Inspect while keeping the showcase Preview', () => {
    // The 11 gallery equipment subjects plus the lb-3d deep-link alias.
    const equipmentIds = Object.keys(EQUIPMENT_BY_SUBJECT);
    expect(equipmentIds).toHaveLength(12);
    for (const id of equipmentIds) {
      expect(RENDERERS[id], id).toBeDefined();
      expect(stageVisibility(id), id).toMatchObject({
        view: 'preview', showViewTabs: true, showShowcase: true, showVisualization: false,
      });
      expect(stageVisibility(id, 'inspect'), id).toMatchObject({
        view: 'inspect', showShowcase: false, showVisualization: true, showExercise: false,
      });
    }
    const galleryEquipment = SUBJECTS.filter((subject) => EQUIPMENT_BY_SUBJECT[subject.id]);
    expect(galleryEquipment.map((subject) => subject.id)).toEqual([
      'motherboard', 'switch', 'server-rack', 'rack-server', 'ups', 'patch-panel',
      'router', 'access-point', 'load-balancer', 'firewall-3d', 'nas',
    ]);
  });

  it('falls back to the default view for an unknown view', () => {
    expect(stageVisibility('ups', 'bogus').view).toBe('preview');
    expect(stageVisibility('ups', undefined).view).toBe('preview');
    expect(stageVisibility('tcp', 'bogus').view).toBe('inspect');
    expect(stageVisibility('tcp', 'preview').view).toBe('inspect');
  });

  it('shell tab labels carry exact fr-FR and ES vizI18n entries', () => {
    expect(translateViz('fr', 'Inspect')).toBe('Inspecter');
    expect(translateViz('es', 'Inspect')).toBe('Inspeccionar');
    expect(translateViz('fr', 'Practice')).toBe('Pratique');
    expect(translateViz('es', 'Practice')).toBe('Práctica');
    expect(translateViz('fr', 'Lab view')).toBe('Vue du labo');
    expect(translateViz('es', 'Lab view')).toBe('Vista del laboratorio');
    expect(translateViz('fr', 'Preview')).toBe('Aperçu');
    expect(translateViz('es', 'Preview')).toBe('Vista previa');
    expect(translateViz('fr', 'Advanced switching')).toBe('Commutation avancée');
    expect(translateViz('es', 'Advanced switching')).toBe('Conmutación avanzada');
  });
});

describe('Visual Lab stage shell (rendered)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('equipment opens on Preview with Inspect (and Practice where an exercise exists) one tap away', () => {
    const ups = renderStage('ups');
    expect(ups.root.findAllByType('button').map(textOf).slice(0, 3)).toEqual(['Preview', 'Inspect', 'Practice']);
    expect(buttonWithText(ups.root, 'Preview').props['aria-pressed']).toBe(true);
    expect(ups.root.findAllByType('a').some(link => link.props.href === '/labs')).toBe(true);
    expect(hasText(ups.root, 'UPS topology')).toBe(false);
    act(() => buttonWithText(ups.root, 'Inspect').props.onClick());
    expect(buttonWithText(ups.root, 'Inspect').props['aria-pressed']).toBe(true);
    expect(buttonWithText(ups.root, 'Preview').props['aria-pressed']).toBe(false);
    // The reconnected UPS simulator is mounted, not the static showcase.
    expect(hasText(ups.root, 'UPS topology')).toBe(true);
    act(() => ups.unmount());

    // Server rack has no exercise: Preview + Inspect only, no dead Practice tab.
    const rack = renderStage('server-rack');
    expect(rack.root.findAllByType('button').map(textOf).slice(0, 2)).toEqual(['Preview', 'Inspect']);
    expect(rack.root.findAllByType('button').some(b => textOf(b).trim() === 'Practice')).toBe(false);
    act(() => rack.unmount());
  });

  it('patch panel keeps its panel/cable toggle on Preview', () => {
    const renderer = renderStage('patch-panel');
    const root = renderer.root;
    expect(root.findAllByType('button').map(textOf)).toEqual(['Preview', 'Inspect', 'Practice', 'Patch panel', 'Ethernet cable', 'Reset']); // Reset: hidden-mounted Practice exercise
    act(() => buttonWithText(root, 'Ethernet cable').props.onClick());
    expect(buttonWithText(root, 'Ethernet cable').props['aria-pressed']).toBe(true);
    expect(buttonWithText(root, 'Patch panel').props['aria-pressed']).toBe(false);
    act(() => renderer.unmount());
  });
});
