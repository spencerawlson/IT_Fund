import { describe, it, expect } from 'vitest';
import { SUBJECTS, RENDERERS } from './Lab';

// The Visual Lab gallery registry: every 3D subject id must resolve to a
// renderer, ids must be unique, and the equipment subjects must be present
// with their current kind in their categories (2026-12-20: the #347 3D
// equipment integration moved the equipment subjects from kind 'blueprint'
// to kind '3d'; OSI, cloud and git-workflow remain blueprint subjects).
// Importing the page module only — nothing renders.
const EQUIPMENT_SUBJECTS = [
  ['switch', 'Hardware', '3d'],
  ['server-rack', 'Hardware', '3d'],
  ['rack-server', 'Hardware', '3d'],
  ['ups', 'Hardware', '3d'],
  ['patch-panel', 'Hardware', '3d'],
  ['osi', 'Networking', 'blueprint'],
  ['router', 'Networking', '3d'],
  ['access-point', 'Networking', '3d'],
  ['cloud', 'Cloud & Scale', 'blueprint'],
  ['firewall-3d', 'Security', '3d'],
  ['nas', 'Data & Systems', '3d'],
  ['git-workflow', 'DevOps', 'blueprint'],
];

describe('Lab subject registry', () => {
  it('has unique subject ids', () => {
    const ids = SUBJECTS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('lists the equipment subjects and OSI with their kinds in their categories', () => {
    for (const [id, category, kind] of EQUIPMENT_SUBJECTS) {
      const subject = SUBJECTS.find((s) => s.id === id);
      expect(subject, id).toBeDefined();
      expect(subject.kind, id).toBe(kind);
      expect(subject.category).toBe(category);
    }
  });


  it('has a renderer for every 3D and blueprint subject', () => {
    for (const subject of SUBJECTS) {
      if (subject.kind !== '3d' && subject.kind !== 'blueprint') continue;
      expect(RENDERERS[subject.id], subject.id).toBeDefined();
    }
  });

  it('keeps the load balancer subject in Cloud & Scale with a renderer', () => {
    const subject = SUBJECTS.find((s) => s.id === 'load-balancer');
    expect(subject).toBeDefined();
    expect(subject.kind).toBe('3d');
    expect(subject.category).toBe('Cloud & Scale');
    expect(RENDERERS['load-balancer']).toBeDefined();
  });
});
