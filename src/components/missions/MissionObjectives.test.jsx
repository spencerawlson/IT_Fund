import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import MissionObjectives, { nextOpenObjective } from './MissionObjectives';

const OBJECTIVES = [
  { id: 'topology', label: 'Inspect every device', passed: true },
  { id: 'deny-guest', label: 'Block the intruder', passed: false },
  { id: 'report', label: 'File the report', passed: false },
];

describe('MissionObjectives', () => {
  it('renders the checklist generically with count, progress and vector Cypher', () => {
    const html = renderToString(<MissionObjectives objectives={OBJECTIVES} xp={80} />);
    expect(html).toContain('1 of 3 objectives complete');
    expect(html).toContain('first completion earns 80 XP');
    expect(html).toContain('Inspect every device');
    expect(html).toContain('Block the intruder');
    expect(html).toContain('data-vector-cypher="true"');
    expect(html).toContain('role="progressbar"');
    expect(html).toContain('aria-valuenow="33"');
  });

  it('highlights the next open objective as Cypher\u2019s pointer', () => {
    const html = renderToString(<MissionObjectives objectives={OBJECTIVES} />);
    expect(html).toContain('Next up: Block the intruder');
    expect(html).toContain('aria-current="step"');
    expect(nextOpenObjective(OBJECTIVES).id).toBe('deny-guest');
  });

  it('celebrates completion and handles the empty list', () => {
    const done = renderToString(
      <MissionObjectives objectives={OBJECTIVES.map((o) => ({ ...o, passed: true }))} />,
    );
    expect(done).toContain('Every objective is complete');
    const empty = renderToString(<MissionObjectives objectives={[]} />);
    expect(empty).toContain('0 of 0 objectives complete');
  });

  it('falls back to provided labels then the id', () => {
    const html = renderToString(
      <MissionObjectives objectives={[{ id: 'topology', passed: false }, { id: 'mystery', passed: false }]} labels={{ topology: 'Inspect every device in the topology' }} />,
    );
    expect(html).toContain('Inspect every device in the topology');
    expect(html).toContain('mystery');
  });
});
