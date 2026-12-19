import { describe, expect, it } from 'vitest';
import { scoreDiagnostic, objectiveTitlesFromMap } from './cisspDiagnostic';

const domains = [
  { id: 1, title: 'Security and Risk Management', weight: 16 },
  { id: 2, title: 'Asset Security', weight: 10 },
  { id: 6, title: 'Security Assessment and Testing', weight: 12 },
];

const q = (id, domain, objectiveId, lessonId, correct = 0) => ({
  id, domain, objectiveId, lessonId, correct,
  card: { q: `Q${id}`, x: 'takeaway' },
  options: ['a', 'b', 'c', 'd'],
});

describe('scoreDiagnostic', () => {
  it('ranks weak domains first and routes missed objectives to lessons', () => {
    const questions = [
      q('1', 1, '1.1', 'cissp-d1'),
      q('2', 1, '1.2', 'cissp-d1b'),
      q('3', 6, '6.1', 'cissp-d6b'),
      q('4', 6, '6.2', 'cissp-d6b'),
      q('5', 2, '2.1', 'cissp-d2b'),
    ];
    const answers = { 1: 0, 2: 1, 3: 1, 4: 1, 5: 0 };
    const result = scoreDiagnostic(questions, answers, domains, { '6.1': 'Strategies', '6.2': 'Testing' });
    expect(result.correct).toBe(2);
    expect(result.pct).toBe(40);
    expect(result.rankedDomains[0].domain).toBe(6);
    expect(result.weakObjectives.map((o) => o.objectiveId)).toEqual(['6.1', '6.2', '1.2']);
    expect(result.studyPlan).toEqual([
      { lessonId: 'cissp-d6b', domain: 6, objectives: ['6.1', '6.2'] },
      { lessonId: 'cissp-d1b', domain: 1, objectives: ['1.2'] },
    ]);
    expect(result.missed).toHaveLength(3);
  });

  it('a perfect run has no weak objectives and an empty study plan', () => {
    const questions = [q('1', 1, '1.1', 'cissp-d1'), q('2', 2, '2.1', 'cissp-d2b')];
    const result = scoreDiagnostic(questions, { 1: 0, 2: 0 }, domains);
    expect(result.pct).toBe(100);
    expect(result.weakObjectives).toEqual([]);
    expect(result.studyPlan).toEqual([]);
  });

  it('unanswered questions count as missed, never as correct', () => {
    const result = scoreDiagnostic([q('1', 1, '1.1', 'cissp-d1')], {}, domains);
    expect(result.correct).toBe(0);
    expect(result.weakObjectives).toHaveLength(1);
  });
});

describe('objectiveTitlesFromMap', () => {
  it('flattens the current outline objectives', () => {
    expect(objectiveTitlesFromMap({
      domains: [{ id: 6, objectives: [{ id: '6.1', title: 'Strategies' }] }],
    })).toEqual({ '6.1': 'Strategies' });
    expect(objectiveTitlesFromMap(null)).toEqual({});
  });
});
