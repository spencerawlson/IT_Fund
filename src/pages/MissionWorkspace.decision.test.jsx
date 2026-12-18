import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import MissionWorkspace from './MissionWorkspace';

// Decision-board mission (CISSP Phase 2: Access After the Transfer): the
// workspace must render the evidence/decision board and the report form —
// with NO lab session, NO terminal, and none of the SOC/flood surfaces.
// Shape dispatch comes from the definition's `shape` field.

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const MISSION_DEF = {
  id: 'op-access-after-transfer',
  lab_id: null,
  lesson_id: 'cissp-d5',
  shape: 'decision-board',
  language: 'en',
  translations_pending: ['fr', 'es'],
  callsign: 'ACCESS AFTER THE TRANSFER',
  title: 'Access After the Transfer',
  briefing: [
    'Orion Technologies — an internal transfer went through last week.',
    'Inspect the evidence, then decide.',
    'Correct the access with least privilege, then document and file.',
    'This mission runs on the decision board below, not a lab terminal.',
  ],
  xp: 80,
  board: {
    evidence: [
      { id: 'transfer-ticket', title: 'Transfer ticket', body: 'Add Sales role; nothing removed.' },
      { id: 'entitlement-report', title: 'Entitlement report', body: 'Both approval roles held.' },
    ],
    decisions: [
      {
        id: 'inherited-access',
        prompt: 'What happens to the payroll rights?',
        options: [
          { id: 'keep', label: 'Leave them until the annual review' },
          { id: 'remove-now', label: 'Remove them now' },
        ],
      },
    ],
  },
  objectives: [
    { id: 'evidence', label: 'Inspect every evidence card', hints: [] },
    { id: 'decisions', label: 'Make every decision correctly', hints: [] },
    { id: 'document', label: 'Document the incident', hints: [] },
    { id: 'report', label: 'Submit the mission report', hints: [] },
  ],
};

const OBJECTIVES = MISSION_DEF.objectives.map((o) => ({
  id: o.id, label: o.label, passed: false, message: '',
}));

const ATTEMPT = {
  id: 'att-dec-1',
  mission_id: 'op-access-after-transfer',
  status: 'in_progress',
  score: null,
  xp_awarded: 0,
  objectives_passed: [],
  findings: {
    version: 1,
    topology: { inspected: [] },
    firewall: { inspected: false },
    incident_report: { summary: '', root_cause: '', fix: '', submitted: false },
    incident_report_draft: { summary: '', root_cause: '', fix: '' },
    flood: { source_ip: '', flood_type: '' },
    evidence_inspected: [],
    decisions: {},
  },
  choices: [],
  lab_session_id: null,
  started_at: null,
  completed_at: null,
};

const START_RESPONSE = {
  attempt: ATTEMPT,
  resumed: true,
  session: null,
  objectives: OBJECTIVES,
  mission: MISSION_DEF,
};

const actionCalls = vi.hoisted(() => []);

vi.mock('@/api/missions', () => ({
  missionsApi: {
    getMission: vi.fn(async () => MISSION_DEF),
    start: vi.fn(async () => START_RESPONSE),
    getAttempt: vi.fn(async () => ({ attempt: ATTEMPT, session: null, objectives: OBJECTIVES })),
    action: vi.fn(async (_id, body) => {
      actionCalls.push(body);
      return { attempt: ATTEMPT, session: null, objectives: OBJECTIVES };
    }),
    complete: vi.fn(async () => ({})),
    listDefinitions: vi.fn(async () => ({ missions: [] })),
    history: vi.fn(async () => []),
  },
}));

vi.mock('@/api/labs', () => ({
  labsApi: {
    listDefinitions: vi.fn(async () => []),
    history: vi.fn(async () => []),
    start: vi.fn(async () => ({ id: 'sess-1' })),
    getSession: vi.fn(async () => null),
    recordFindings: vi.fn(async () => ({})),
    exec: vi.fn(async () => ({ output: '', exit_code: 0 })),
    validate: vi.fn(async () => null),
    reset: vi.fn(async () => null),
    destroy: vi.fn(async () => null),
  },
}));

vi.mock('@/api/voice', async () => {
  const React = await import('react');
  function useCypherVoice() {
    const [playing] = React.useState(false);
    const [loading] = React.useState(false);
    return {
      play: React.useCallback(async () => {}, []),
      stop: React.useCallback(() => {}, []),
      playing, loading, fallback: false, error: '', subtitle: '',
      muted: false, setMuted: () => {}, volume: 0.9, setVolume: () => {},
      unlock: () => {}, pause: () => {}, resume: () => {}, paused: false,
    };
  }
  return {
    useCypherVoice, unlockVoiceAudio: () => {},
    hasVoiceGesture: () => false, subscribeVoiceUnlock: () => () => {},
    isVoiceAudioUnlocked: () => false, __clearVoiceCache: () => {},
  };
});

vi.mock('@/api/analytics', () => ({ logCypherEvent: vi.fn() }));
vi.mock('@/lib/academy', async (importOriginal) => ({
  ...(await importOriginal()),
  recordMissionCompletion: vi.fn(),
  recordVerifiedLabCompletion: vi.fn(),
}));
vi.mock('@/hooks/useDocumentTitle', () => ({ default: () => {} }));
vi.mock('@/components/ThemeProvider', () => ({
  useTheme: () => ({ theme: 'light' }),
  ThemeProvider: ({ children }) => children,
}));
vi.mock('@/components/UpgradePrompt', () => ({ default: () => null }));

function hasText(root, text) {
  return root.findAll(
    (node) => Array.isArray(node.children)
      && node.children.some((c) => typeof c === 'string' && c.includes(text)),
  ).length > 0;
}

async function flush() {
  await act(async () => {});
  await act(async () => {});
  await act(async () => {});
}

describe('MissionWorkspace — decision-board mission (no lab)', () => {
  beforeEach(() => { actionCalls.length = 0; });
  afterEach(() => { vi.clearAllMocks(); });

  it('renders the board + report, and no terminal/SOC/flood surface', async () => {
    let renderer;
    await act(async () => {
      renderer = TestRenderer.create(
        <StaticRouter location={{ pathname: '/missions/op-access-after-transfer/terminal', state: { briefed: true } }}>
          <Routes>
            <Route path="/missions/:missionId/terminal" element={<MissionWorkspace />} />
          </Routes>
        </StaticRouter>,
      );
    });
    await flush();
    const root = renderer.root;
    expect(hasText(root, 'ACCESS AFTER THE TRANSFER')).toBe(true);
    expect(hasText(root, 'Transfer ticket')).toBe(true);
    expect(hasText(root, 'What happens to the payroll rights?')).toBe(true);
    expect(hasText(root, 'Locked until every evidence card is inspected.')).toBe(true);
    expect(hasText(root, 'Incident report')).toBe(true);
    // No lab surfaces at all.
    expect(hasText(root, 'Mission Console')).toBe(false);
    expect(hasText(root, 'Firewall console')).toBe(false);
    expect(hasText(root, 'Report the flooder')).toBe(false);
    expect(hasText(root, 'Packet analysis')).toBe(false);
    expect(hasText(root, 'Traffic test')).toBe(false);

    // Inspecting evidence posts the gated board action.
    const textOf = (node) => (Array.isArray(node) ? node.map(textOf).join(' ')
      : typeof node === 'string' ? node
        : node?.props ? textOf(node.props.children) : '');
    const evidenceBtn = root.findAllByType('button').find(
      (b) => textOf(b.props.children).includes('Transfer ticket'),
    );
    expect(evidenceBtn).toBeTruthy();
    await act(async () => { evidenceBtn.props.onClick(); });
    await flush();
    expect(actionCalls).toContainEqual(
      { type: 'inspect_evidence', evidence_id: 'transfer-ticket' },
    );
    await act(async () => { renderer.unmount(); });
  });
});
