import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderToString } from 'react-dom/server';
import TestRenderer from 'react-test-renderer';
import { StaticRouter } from 'react-router-dom';
import { LanguageProvider } from '@/i18n/LanguageContext';

// react-test-renderer needs the act environment flag in a DOM-less run.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// Auth is mocked (the real AuthProvider needs a DOM); the page only reads
// isAuthenticated. ThemeToggle is chrome, not under test here.
const authState = vi.hoisted(() => ({ isAuthenticated: false }));
vi.mock('@/lib/AuthContext', () => ({
  useAuth: () => ({ isAuthenticated: authState.isAuthenticated }),
}));
vi.mock('@/components/ThemeToggle', () => ({ default: () => null }));

import CramKit from './CramKit';

const jsonRes = (data, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => data,
  blob: async () => new Blob(['%PDF-1.4 fake'], { type: 'application/pdf' }),
});

// Route the three contract endpoints; anything else 404s.
function mockKitFetch({ configured = true, owned = false, statusSequence = null, checkoutStatus = 200 } = {}) {
  const calls = [];
  let statusCalls = 0;
  const fetchMock = vi.fn(async (url, options = {}) => {
    calls.push({ url: String(url), options });
    if (String(url).endsWith('/billing/cram-kit')) {
      return jsonRes({ configured, display: '$9.99', unit_amount: 999, currency: 'usd' });
    }
    if (String(url).endsWith('/billing/cram-kit/status')) {
      if (statusSequence) {
        const next = statusSequence[Math.min(statusCalls, statusSequence.length - 1)];
        statusCalls += 1;
        return next === 'anon' ? jsonRes({}, 401) : jsonRes({ owned: next, configured });
      }
      return authState.isAuthenticated
        ? jsonRes({ owned, configured })
        : jsonRes({}, 401);
    }
    if (String(url).endsWith('/billing/cram-kit/checkout')) {
      return checkoutStatus === 200
        ? jsonRes({ checkout_url: 'https://checkout.stripe.com/c/pay/cs_test_123' })
        : jsonRes({ detail: 'nope' }, checkoutStatus);
    }
    return jsonRes({}, 404);
  });
  vi.stubGlobal('fetch', fetchMock);
  return calls;
}

function stubWindow() {
  const location = { href: '' };
  vi.stubGlobal('window', { location });
  return location;
}

const page = (location = '/cram-kit', lang = 'en') => (
  <LanguageProvider initialLang={lang}>
    <StaticRouter location={location}>
      <CramKit />
    </StaticRouter>
  </LanguageProvider>
);

async function mount(location = '/cram-kit') {
  let renderer;
  await TestRenderer.act(async () => { renderer = TestRenderer.create(page(location)); });
  await TestRenderer.act(async () => { await new Promise((r) => setTimeout(r, 0)); });
  await TestRenderer.act(async () => { await new Promise((r) => setTimeout(r, 0)); });
  return renderer;
}

function textOf(node) {
  if (node == null) return '';
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(textOf).join('');
  return textOf(node.children);
}

function buttonByText(renderer, text) {
  const found = renderer.root.findAllByType('button')
    .find((b) => textOf(b.children).includes(text));
  if (!found) throw new Error(`no button with text: ${text}`);
  return found;
}

beforeEach(() => { authState.isAuthenticated = false; });
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

describe('CramKit (SSR / prerender state)', () => {
  it('renders the price, contents, sample, FAQ and trademark line at the $9.99 fallback', () => {
    // Effects never run under SSR: no live fetch, so the fallback price and
    // the not-configured state render — exactly what the prerender ships.
    const html = renderToString(page());
    expect(html).toContain('CISSP Exam Cram Kit');
    expect(html).toContain('$9.99');
    expect(html).toContain('one-time payment');
    expect(html).toContain('62-objective checklist');
    expect(html).toContain('Cheat sheets');
    expect(html).toContain('7-day and 30-day cram plans');
    expect(html).toContain('Exam traps');
    expect(html).toContain('Mnemonics');
    expect(html).toContain('64 printable flashcards');
    expect(html).toContain('443');
    expect(html).toContain('HTTPS');
    expect(html).toContain('Is this official ISC2 material?');
    expect(html).toContain('support@road2cissp.com');
    expect(html).toContain('CISSP is a registered trademark of ISC2');
    expect(html).toContain('href="/academy/cissp/diagnostic"');
    expect(html).toContain('href="/pricing"');
    expect(html).toContain('$29/month');
    // No annual-plan claim and no outcome promises anywhere on the page.
    expect(html).not.toContain('$250');
    expect(html).not.toMatch(/guarantee|pass the exam|get hired/i);
  });

  it('disables the buy button as Coming soon until the price is configured', () => {
    const html = renderToString(page());
    expect(html).toContain('Coming soon');
    expect(html).toMatch(/<button[^>]*disabled[^>]*>/);
    expect(html).not.toContain('Buy the Cram Kit');
  });

  it('renders in French without leaking the English copy', () => {
    const html = renderToString(page('/cram-kit', 'fr'));
    expect(html).toContain('Kit de révision pour l’examen CISSP');
    expect(html).toContain('Ce que contient le kit');
    expect(html).not.toContain("What's inside");
    expect(html).not.toContain('Instant PDF download');
  });
});

describe('CramKit (mounted, mocked API)', () => {
  it('shows Sign in to buy when configured but signed out', async () => {
    mockKitFetch({ configured: true });
    const renderer = await mount();
    try {
      const text = textOf(renderer.toJSON());
      expect(text).toContain('Sign in to buy');
      expect(text).not.toContain('Buy the Cram Kit');
      const signIn = renderer.root.findAllByType('a')
        .find((a) => textOf(a.children).includes('Sign in to buy'));
      expect(signIn.props.href).toBe('/signin');
    } finally {
      TestRenderer.act(() => { renderer.unmount(); });
    }
  });

  it('keeps Coming soon when the API says not configured, even signed in', async () => {
    authState.isAuthenticated = true;
    mockKitFetch({ configured: false });
    const renderer = await mount();
    try {
      const text = textOf(renderer.toJSON());
      expect(text).toContain('Coming soon');
      expect(buttonByText(renderer, 'Coming soon').props.disabled).toBe(true);
      expect(text).not.toContain('Buy the Cram Kit');
    } finally {
      TestRenderer.act(() => { renderer.unmount(); });
    }
  });

  it('posts to checkout and redirects to Stripe when a signed-in buyer clicks Buy', async () => {
    authState.isAuthenticated = true;
    const calls = mockKitFetch({ configured: true, owned: false });
    const location = stubWindow();
    const renderer = await mount();
    try {
      await TestRenderer.act(async () => {
        buttonByText(renderer, 'Buy the Cram Kit').props.onClick();
        await new Promise((r) => setTimeout(r, 0));
      });
      const checkout = calls.find((c) => c.url.endsWith('/billing/cram-kit/checkout'));
      expect(checkout).toBeTruthy();
      expect(checkout.options.method).toBe('POST');
      expect(checkout.options.credentials).toBe('include');
      expect(location.href).toBe('https://checkout.stripe.com/c/pay/cs_test_123');
    } finally {
      TestRenderer.act(() => { renderer.unmount(); });
    }
  });

  it('shows the three language downloads instead of Buy when already owned', async () => {
    authState.isAuthenticated = true;
    mockKitFetch({ configured: true, owned: true });
    const renderer = await mount();
    try {
      const text = textOf(renderer.toJSON());
      expect(text).toContain('You own the Cram Kit');
      expect(text).toContain('Download in English (PDF)');
      expect(text).toContain('Download in French (PDF)');
      expect(text).toContain('Download in Spanish (PDF)');
      expect(text).not.toContain('Buy the Cram Kit');
    } finally {
      TestRenderer.act(() => { renderer.unmount(); });
    }
  });

  it('treats a 409 from checkout as already owned and shows the downloads', async () => {
    authState.isAuthenticated = true;
    mockKitFetch({ configured: true, owned: false, checkoutStatus: 409 });
    stubWindow();
    const renderer = await mount();
    try {
      await TestRenderer.act(async () => {
        buttonByText(renderer, 'Buy the Cram Kit').props.onClick();
        await new Promise((r) => setTimeout(r, 0));
      });
      expect(textOf(renderer.toJSON())).toContain('Download in English (PDF)');
    } finally {
      TestRenderer.act(() => { renderer.unmount(); });
    }
  });

  it('polls status after ?purchase=success until ownership lands', async () => {
    authState.isAuthenticated = true;
    mockKitFetch({ configured: true, statusSequence: [false, false, true] });
    vi.useFakeTimers();
    let renderer;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(page('/cram-kit?purchase=success'));
    });
    try {
      expect(textOf(renderer.toJSON())).toContain('Confirming your payment');
      for (let i = 0; i < 4; i += 1) {
        await TestRenderer.act(async () => { vi.advanceTimersByTime(2000); });
      }
      const text = textOf(renderer.toJSON());
      expect(text).not.toContain('Confirming your payment');
      expect(text).toContain('Download in English (PDF)');
    } finally {
      TestRenderer.act(() => { renderer.unmount(); });
    }
  });

  it('gives up polling after five tries and points at support', async () => {
    authState.isAuthenticated = true;
    mockKitFetch({ configured: true, statusSequence: [false] });
    vi.useFakeTimers();
    let renderer;
    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(page('/cram-kit?purchase=success'));
    });
    try {
      expect(textOf(renderer.toJSON())).toContain('Confirming your payment');
      for (let i = 0; i < 6; i += 1) {
        await TestRenderer.act(async () => { vi.advanceTimersByTime(2000); });
      }
      const text = textOf(renderer.toJSON());
      expect(text).not.toContain('Confirming your payment');
      expect(text).toContain('support@road2cissp.com');
    } finally {
      TestRenderer.act(() => { renderer.unmount(); });
    }
  });
});
