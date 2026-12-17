import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import TestRenderer from 'react-test-renderer';
import { readFileSync } from 'node:fs';
import LabTerminal from './LabTerminal';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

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

// Live 2026-12-17: spaces vanished from multi-word terminal commands, and the
// flashcard front showed mirrored through the back. Pin both fixes.
describe('LabTerminal space key + flashcard backface', () => {
  it('inserts a space at the caret and stops it reaching page handlers', async () => {
    vi.stubGlobal('requestAnimationFrame', (cb) => cb());
    let renderer;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(<LabTerminal runner={async () => ({ output: '' })} />);
    });
    const input = () => renderer.root.findByProps({ 'aria-label': 'Terminal command' });
    await TestRenderer.act(async () => {
      input().props.onChange({ target: { value: 'labstart' } });
    });
    let prevented = false;
    let stopped = false;
    await TestRenderer.act(async () => {
      input().props.onKeyDown({
        key: ' ',
        code: 'Space',
        preventDefault: () => { prevented = true; },
        stopPropagation: () => { stopped = true; },
        currentTarget: { selectionStart: 3, selectionEnd: 3, setSelectionRange: () => {} },
      });
    });
    expect(prevented).toBe(true);
    expect(stopped).toBe(true);
    expect(input().props.value).toBe('lab start');
    vi.unstubAllGlobals();
  });

  it('flip faces drop backdrop blur and swap visibility at the midpoint', () => {
    const css = readFileSync(new URL('../../index.css', import.meta.url), 'utf8');
    const flip = css.slice(css.indexOf('.flip-front,'), css.indexOf('/* ---------- Mission Console'));
    expect(flip).toContain('backface-visibility: hidden');
    expect(flip).toContain('backdrop-filter: none');
    expect(flip).toContain('transition: visibility 0s linear 0.3s');
    expect(flip).toMatch(/\.flip-inner\.flipped \.flip-front \{\s*visibility: hidden;/);
    expect(flip).toMatch(/\.flip-inner\.flipped \.flip-back \{\s*visibility: visible;/);
  });
});
