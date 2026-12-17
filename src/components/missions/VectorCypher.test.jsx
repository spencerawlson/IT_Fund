import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import VectorCypher from './VectorCypher';

describe('VectorCypher', () => {
  it('renders the flat vector Cypher: white head, dark face, arc eyes, hands — no image asset', () => {
    const html = renderToString(<VectorCypher />);
    expect(html).toContain('data-vector-cypher="true"');
    expect(html).toContain('<svg');
    expect(html).not.toContain('<img');
    expect(html).toContain('aria-label="Cypher"');
    // dark face panel + white head from Spencer's reference
    expect(html).toContain('#111827');
    expect(html).toContain('#ffffff');
  });

  it('scales by size prop', () => {
    const html = renderToString(<VectorCypher size={72} />);
    expect(html).toContain('width="72"');
  });
});
