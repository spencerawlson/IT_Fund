import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import TestRenderer, { act } from 'react-test-renderer';
import DecisionBoard from './DecisionBoard';
import { LanguageProvider } from '@/i18n/LanguageContext';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const BOARD = {
  evidence: [
    { id: 'ticket', title: 'Transfer ticket', body: 'Added the new role, removed nothing.' },
    { id: 'log', title: 'Approval log', body: 'Three approvals under both roles.' },
  ],
  decisions: [
    {
      id: 'inherited',
      prompt: 'What happens to the inherited rights?',
      options: [
        { id: 'keep', label: 'Keep them until the annual review' },
        { id: 'remove', label: 'Remove them now' },
      ],
    },
  ],
};
const OBJECTIVES = [
  { id: 'evidence', label: 'Inspect every evidence card', passed: false, message: '' },
  { id: 'decisions', label: 'Make every decision correctly', passed: false, message: '0 of 1 decisions are correct' },
];

describe('DecisionBoard', () => {
  it('renders evidence, locked decisions and objectives (phone single column)', () => {
    const html = renderToString(
      <DecisionBoard board={BOARD} objectives={OBJECTIVES} />,
    );
    expect(html).toContain('Transfer ticket');
    expect(html).toContain('What happens to the inherited rights?');
    expect(html).toContain('Locked until every evidence card is inspected.');
    expect(html).toContain('Inspect every evidence card');
    // Single column on a phone, two columns only from sm up.
    expect(html).toContain('grid-cols-1');
    expect(html).toContain('sm:grid-cols-2');
    // Decision fieldset disabled while evidence is incomplete.
    expect(html).toMatch(/<fieldset[^>]*disabled/);
  });

  it('unlocks decisions once evidence is complete and reports choices', async () => {
    const onMakeDecision = vi.fn();
    const onInspectEvidence = vi.fn();
    let renderer;
    await act(async () => {
      renderer = TestRenderer.create(
        <DecisionBoard
          board={BOARD}
          evidenceInspected={['ticket', 'log']}
          decisions={{ inherited: 'remove' }}
          objectives={OBJECTIVES}
          onInspectEvidence={onInspectEvidence}
          onMakeDecision={onMakeDecision}
        />,
      );
    });
    const fieldset = renderer.root.findByType('fieldset');
    expect(fieldset.props.disabled).toBeFalsy();
    const buttons = renderer.root.findAllByType('button');
    const textOf = (node) => (Array.isArray(node) ? node.map(textOf).join(' ')
      : typeof node === 'string' ? node : '');
    const removeBtn = buttons.find((b) => b.props['aria-pressed'] === true
      && textOf(b.props.children).includes('Remove them now'));
    expect(removeBtn).toBeTruthy();
    await act(async () => { removeBtn.props.onClick(); });
    expect(onMakeDecision).toHaveBeenCalledWith('inherited', 'remove');
    await act(async () => { renderer.unmount(); });
  });

  it('labels English-first content honestly in French, never as translated', () => {
    const html = renderToString(
      <LanguageProvider initialLang="fr">
        <DecisionBoard
          board={BOARD}
          objectives={OBJECTIVES}
          language="en"
          translationsPending={['fr', 'es']}
        />
      </LanguageProvider>,
    );
    expect(html).toContain('en anglais pour le moment');
    // Board content itself stays English (it is not translated yet).
    expect(html).toContain('Transfer ticket');
  });
});
