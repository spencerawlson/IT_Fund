import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

// Visual Labs slice C (42U benchmark): hero object first in the DOM,
// inspector mission second, brief/exercises/debrief collapsed below —
// mobile opens on the device, never on controls or a text wall.
const dir = join(process.cwd(), 'src/components/viz');
const read = (f) => readFileSync(join(dir, f), 'utf8');

const CASES = [
  { file: 'RackServerSimulator.jsx', hero: '2U chassis', mission: 'Rack server mission' },
  { file: 'CloudSimulator.jsx', hero: 'VPC 10.0.0.0/16', mission: 'Cloud mission' },
  { file: 'LoadBalancerSimulator.jsx', hero: 'LoadBalancerDiagram', mission: 'Load balancer mission' },
  { file: 'GitWorkflowSimulator.jsx', hero: 'Working tree → staging', mission: 'Git mission' },
];

describe('slice C workbench order', () => {
  it.each(CASES)('$file: hero, then mission, then collapsed depth', ({ file, hero, mission }) => {
    const src = read(file);
    expect(src).toContain('lg:grid-cols-[minmax(0,1fr)_340px]');
    const heroAt = src.indexOf(hero);
    const missionAt = src.indexOf(mission);
    const depthAt = src.indexOf('<details className');
    expect(heroAt).toBeGreaterThan(-1);
    expect(missionAt).toBeGreaterThan(heroAt);
    expect(depthAt).toBeGreaterThan(missionAt);
    expect(src).toContain('aria-live="polite"');
  });

  it('rack server: front/rear/angle views and tap-to-select parts', () => {
    const src = read('RackServerSimulator.jsx');
    expect(src).toContain("'front', 'rear', 'angle'");
    expect(src).toContain('Select bay {bay}');
    expect(src).not.toContain('mb-4 text-sm text-ink-2');
  });

  it('load balancer: brief exists and the diagram grows with the pool', () => {
    expect(read('LoadBalancerSimulator.jsx')).toContain('Lab brief — the load balancer');
    expect(read('LoadBalancerDiagram.jsx')).toContain('servers.length * 68');
    expect(read('LoadBalancerAnimation.jsx')).not.toContain('mb-4');
  });

  it('git: commit graph with parents and branch tips', () => {
    const src = read('GitWorkflowSimulator.jsx');
    expect(src).toContain('Commit graph: every commit, its parents');
    expect(src).toContain('commit.parents.map');
  });
});
