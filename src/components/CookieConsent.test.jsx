import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import TestRenderer from 'react-test-renderer';
import { readFileSync } from 'node:fs';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
import { renderToString } from 'react-dom/server';
import CookieConsent from './CookieConsent';

// Server render (no window): consent is undecided, so the banner is in the
// HTML — this is also what the prerender ships, which is what the curl
// retest greps for. Effects never run under renderToString.
function renderBanner() {
  return renderToString(<CookieConsent />);
}

describe('CookieConsent banner (R-04)', () => {
  it('renders the banner with the consent marker for the curl retest', () => {
    const html = renderBanner();
    expect(html).toContain('data-cookie-consent="banner"');
    expect(html).toContain('cookie-consent-banner');
    expect(html).toContain('Cookies &amp; analytics');
  });

  it('offers accept and decline as equal one-click choices, plus preferences', () => {
    const html = renderBanner();
    expect(html).toContain('Accept analytics');
    expect(html).toContain('Decline');
    expect(html).toContain('Manage preferences');
    expect(html).toContain('Privacy Policy');
  });

  it('ships NO analytics script tag — the tags load only after consent', () => {
    const html = renderBanner();
    expect(html).not.toContain('plausible.io');
    expect(html).not.toContain('ventoryn.app/v.js');
    expect(html).not.toContain('<script');
  });
});

describe('CookieConsent banner in the native app', () => {
  beforeEach(() => {
    // The banner must never appear in the Capacitor app: Apple rejects
    // apps that show a cookie prompt without App Tracking Transparency
    // (Guideline 5.1.2(i); Kay Ayiti v1.0, Nov 23, 2026).
    globalThis.Capacitor = { isNativePlatform: () => true };
  });

  afterEach(() => {
    delete globalThis.Capacitor;
  });

  it('renders nothing when running natively', () => {
    const html = renderBanner();
    expect(html).not.toContain('data-cookie-consent="banner"');
    expect(html).not.toContain('Cookies &amp; analytics');
    expect(html).not.toContain('Accept analytics');
  });
});

describe('CookieConsent buttons actually dismiss (2026-12-17 regression)', () => {
  let store;
  beforeEach(() => {
    store = {};
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (k) => (k in store ? store[k] : null),
        setItem: (k, v) => { store[k] = String(v); },
      },
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
      location: { reload: vi.fn() },
    });
    vi.stubGlobal('document', { querySelector: () => null, head: { appendChild: vi.fn() }, createElement: () => ({}) });
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  async function renderAndClick(action) {
    let renderer;
    await TestRenderer.act(async () => { renderer = TestRenderer.create(<CookieConsent />); });
    const btn = renderer.root.findByProps({ 'data-consent-action': action });
    await TestRenderer.act(async () => { btn.props.onClick(); });
    const html = JSON.stringify(renderer.toJSON());
    TestRenderer.act(() => { renderer.unmount(); });
    return html;
  }

  it('Accept hides the banner and stores accepted', async () => {
    const html = await renderAndClick('accept');
    expect(html).not.toContain('Cookies & analytics');
    expect(store['r2c-consent']).toBe('accepted');
  });

  it('Decline hides the banner and stores declined', async () => {
    const html = await renderAndClick('decline');
    expect(html).not.toContain('Cookies & analytics');
    expect(store['r2c-consent']).toBe('declined');
  });

  it('banner sits above overlays and receives taps', () => {
    const html = renderBanner();
    expect(html).toContain('z-[90]');
    expect(html).toContain('pointer-events-auto');
    expect(html).toContain('data-consent-action="accept"');
    expect(html).toContain('data-consent-action="decline"');
  });

  it('index.html carries the pre-hydration fallback delegation', () => {
    const shell = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
    expect(shell).toContain('__r2cConsentMounted');
    expect(shell).toContain("localStorage.setItem('r2c-consent'");
  });
});
