import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import LabGuide, { guideFor } from './LabGuide';

describe('LabGuide', () => {
  it('answers what / try / notice for every kind, legend for device subjects', () => {
    for (const kind of ['3d', 'blueprint', 'tool', 'flow', 'anim']) {
      const g = guideFor({ kind, category: 'Networking', blurb: 'B' });
      expect(g.lookingAt).toBe('B');
      expect(g.tryThis.length).toBeGreaterThan(10);
      expect(g.notice).toContain('labelled');
      expect(g.showLegend).toBe(true);
    }
    expect(guideFor({ kind: 'anim', category: 'DevOps' }).showLegend).toBe(false);
  });

  it('renders the three steps and every labelled device icon', () => {
    const html = renderToStaticMarkup(<LabGuide meta={{ kind: 'blueprint', category: 'Hardware', blurb: 'A switch.' }} />);
    expect(html).toContain('What you’re looking at');
    expect(html).toContain('Try this first');
    expect(html).toContain('What to notice');
    for (const label of ['PC / host', 'Router', 'Switch', 'Firewall', 'Server', 'Cloud / internet']) {
      expect(html).toContain(label);
    }
  });
});
