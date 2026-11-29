import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import LabTerminal from './LabTerminal';

// iOS zooms the page when an input below 16px takes focus. The terminal
// input is 13px by inheritance and autofocused, so the native app zoomed on
// every visit to Practice (terminal off the screen's right edge, last tab
// missing) — and re-zoomed on the next visit. The command line must stay
// at 16px so iOS never zooms. This test pins that, not the terminal's 13px
// body text (banner and output stay 13px by design).
describe('LabTerminal iOS input zoom', () => {
  it('keeps the command input (and its prompt) at 16px', () => {
    const html = renderToString(
      <LabTerminal
        runner={async () => ({ output: '' })}
        banner={['Road to CISSP — Interactive Labs']}
        prompt="roadtocissp@lab:~$ "
      />,
    );
    const input = html.match(/<input[^>]*aria-label="Terminal command"[^>]*>/);
    expect(input, 'terminal command input renders').not.toBeNull();
    expect(input[0]).toContain('text-[16px]');
    // The prompt sits on the same line as the input: same size, or the
    // command line renders lopsided.
    expect(html).toMatch(/<span[^>]*text-\[16px\][^>]*>roadtocissp@lab:~\$ /);
  });
});
