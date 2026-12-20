import React from 'react';
import { describe, it, expect } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import LabGallery from './LabGallery';
import { SUBJECTS as LAB_SUBJECTS, SIMULATOR_IDS, displayLabel, isSimulator } from '../../pages/Lab';

// react-test-renderer needs the act environment flag in a DOM-less run.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const CATEGORIES = ['Hardware', 'Networking', 'Data & Systems'];

// Small fixture with equipment, a simulator, a blueprint, an animation and a tool.
const SUBJECTS = [
  { id: 'switch', category: 'Hardware', kind: '3d', label: 'Network Switch', blurb: 'Switch.' },
  { id: 'rack-server', category: 'Hardware', kind: '3d', label: 'Rack Server', blurb: 'Rack server.' },
  { id: 'osi', category: 'Networking', kind: 'blueprint', label: 'OSI Model Blueprint', blurb: 'OSI.' },
  { id: 'tcp', category: 'Networking', kind: 'anim', label: 'TCP Handshake', blurb: 'TCP.' },
  { id: 'cloud', category: 'Data & Systems', kind: 'blueprint', label: 'Cloud Architecture Blueprint', blurb: 'Cloud.' },
  { id: 'subnet', category: 'Networking', kind: 'tool', label: 'Subnet Calculator', blurb: 'Subnet.' },
];

function textOf(node) {
  const children = node.props?.children;
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.filter((c) => typeof c === 'string' || typeof c === 'number').join('');
  return '';
}

function cardLabels(renderer) {
  return renderer.root.findAllByType('h3').map((h) => textOf(h).trim());
}

function clickFilter(renderer, label) {
  const match = renderer.root.findAllByType('button').find((b) => textOf(b).trim() === label);
  expect(match, `filter button "${label}"`).toBeDefined();
  act(() => {
    match.props.onClick();
  });
}

// Pills render as a span whose text child is the label.
function tagCount(renderer, tag) {
  return renderer.root.findAll((node) => node.type === 'span' && textOf(node).trim() === tag).length;
}

function renderGallery(props = {}) {
  let root;
  act(() => {
    root = TestRenderer.create(
      <LabGallery subjects={SUBJECTS} categories={CATEGORIES} onSelect={() => {}} isSimulator={isSimulator} displayLabel={displayLabel} {...props} />,
    );
  });
  return root;
}

describe('LabGallery simulator tags + Interactive filter', () => {
  it('tags simulator cards Simulator and leaves the other kinds alone', () => {
    const root = renderGallery();
    expect(cardLabels(root)).toEqual([
      'Network Switch', 'Rack Server',
      'OSI Model Blueprint', 'TCP Handshake', 'Subnet Calculator',
      'Cloud Architecture Simulator',
    ]);
    expect(tagCount(root, 'Simulator')).toBe(1);
    expect(tagCount(root, 'Blueprint')).toBe(1);
    expect(tagCount(root, 'Animated')).toBe(1);
    expect(tagCount(root, 'Interactive')).toBe(1);
    act(() => root.unmount());
  });

  it('the Interactive filter shows simulators and tools, and hides the rest', () => {
    const root = renderGallery();
    clickFilter(root, 'Interactive');
    expect(cardLabels(root)).toEqual([
      'Subnet Calculator', 'Cloud Architecture Simulator',
    ]);
    act(() => root.unmount());
  });

  it('the Blueprints filter still shows simulators (their kind stays blueprint)', () => {
    const root = renderGallery();
    clickFilter(root, 'Blueprints');
    expect(cardLabels(root)).toEqual([
      'OSI Model Blueprint', 'Cloud Architecture Simulator',
    ]);
    act(() => root.unmount());
  });

  it('without an isSimulator prop, cards fall back to their kind tag', () => {
    let root;
    act(() => {
      root = TestRenderer.create(
        <LabGallery subjects={SUBJECTS} categories={CATEGORIES} onSelect={() => {}} isSimulator={undefined} displayLabel={undefined} />,
      );
    });
    expect(tagCount(root, 'Simulator')).toBe(0);
    expect(tagCount(root, 'Blueprint')).toBe(2);
    // The display-label default is the stored label, so titles stay put too.
    expect(cardLabels(root)).toEqual([
      'Network Switch', 'Rack Server',
      'OSI Model Blueprint', 'TCP Handshake', 'Subnet Calculator',
      'Cloud Architecture Blueprint',
    ]);
    act(() => root.unmount());
  });
});

describe('displayLabel (src/pages/Lab.jsx)', () => {
  it('rewrites a simulator title from Blueprint to Simulator', () => {
    expect(displayLabel({ id: 'cloud', label: 'Cloud Architecture Blueprint' })).toBe('Cloud Architecture Simulator');
  });

  it('leaves non-simulators and titles without a Blueprint suffix alone', () => {
    expect(displayLabel({ id: 'osi', label: 'OSI Model Blueprint' })).toBe('OSI Model Blueprint');
    expect(displayLabel({ id: 'load-balancer', label: 'Load Balancer' })).toBe('Load Balancer');
    expect(displayLabel({ id: 'tcp', label: 'TCP Handshake' })).toBe('TCP Handshake');
  });
});

describe('SIMULATOR_IDS (src/pages/Lab.jsx)', () => {
  it('lists equipment under 3D and leaves cloud and Git under simulators', () => {
    expect(LAB_SUBJECTS.find(subject => subject.id === 'server-rack')).toMatchObject({ kind: '3d', label: 'Server Rack' });
    expect(LAB_SUBJECTS.find(subject => subject.id === 'patch-panel')).toMatchObject({ kind: '3d', label: 'Patch Panel' });
    expect(SIMULATOR_IDS).toEqual(new Set(['cloud', 'git-workflow']));
  });
});

describe('LabGallery search + sticky bar (slice 3)', () => {
  function typeQuery(renderer, value) {
    const input = renderer.root.findByType('input');
    act(() => input.props.onChange({ target: { value } }));
  }

  it('search narrows by name and keyword, accent-insensitively', () => {
    const root = renderGallery();
    typeQuery(root, 'tcp');
    expect(cardLabels(root)).toEqual(['TCP Handshake']);
    typeQuery(root, 'SUBNET calculator');
    expect(cardLabels(root)).toEqual(['Subnet Calculator']);
    typeQuery(root, 'blueprint');
    expect(cardLabels(root)).toContain('OSI Model Blueprint');
    act(() => root.unmount());
  });

  it('no match shows the empty state and Clear search restores all', () => {
    const root = renderGallery();
    typeQuery(root, 'zzzz');
    expect(cardLabels(root)).toEqual([]);
    const clear = root.root.findAllByType('button').find((b) => textOf(b).trim() === 'Clear search');
    expect(clear).toBeDefined();
    act(() => clear.props.onClick());
    expect(cardLabels(root)).toHaveLength(SUBJECTS.length);
    act(() => root.unmount());
  });

  it('controlled search/filter survive unmount and remount (return from a subject)', () => {
    function Harness() {
      const [filter, setFilter] = React.useState('all');
      const [query, setQuery] = React.useState('');
      const [open, setOpen] = React.useState(false);
      if (open) {
        return <button type="button" onClick={() => setOpen(false)}>back</button>;
      }
      return (
        <LabGallery
          subjects={SUBJECTS} categories={CATEGORIES}
          onSelect={() => setOpen(true)} isSimulator={isSimulator} displayLabel={displayLabel}
          filter={filter} onFilterChange={setFilter} query={query} onQueryChange={setQuery}
        />
      );
    }
    let root;
    act(() => { root = TestRenderer.create(<Harness />); });
    typeQuery(root, 'tcp');
    expect(cardLabels(root)).toEqual(['TCP Handshake']);
    // Open the subject (gallery unmounts), then come back.
    const card = root.root.findAllByType('button')
      .find((b) => b.findAllByType('h3').some((h) => textOf(h).trim() === 'TCP Handshake'));
    act(() => card.props.onClick());
    const back = root.root.findAllByType('button').find((b) => textOf(b).trim() === 'back');
    expect(back).toBeDefined();
    act(() => back.props.onClick());
    expect(root.root.findByType('input').props.value).toBe('tcp');
    expect(cardLabels(root)).toEqual(['TCP Handshake']);
    act(() => root.unmount());
  });
});
