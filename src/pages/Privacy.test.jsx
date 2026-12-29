import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AuthProvider } from '../lib/AuthContext';
import { ThemeProvider } from '../components/ThemeProvider';
import { SeoCollectorContext } from '../components/Seo';
import Privacy from './Privacy';
import Terms from './Terms';

const ANON_AUTH = { user: null, isLoadingAuth: false, authChecked: true };
const SIGNED_IN_AUTH = {
  user: { display_name: 'Test User', avatar_url: null, providers: ['google'] },
  isLoadingAuth: false,
  authChecked: true,
};

function renderPage(Page, path, auth = ANON_AUTH) {
  const collector = { seo: null, register(data) { this.seo = data; } };
  const html = renderToString(
    <SeoCollectorContext.Provider value={collector}>
      <ThemeProvider>
        <AuthProvider initialAuth={auth}>
          <StaticRouter location={path}>
            <Page />
          </StaticRouter>
        </AuthProvider>
      </ThemeProvider>
    </SeoCollectorContext.Provider>,
  );
  return { html, seo: collector.seo };
}

describe('Privacy page (audit F-06)', () => {
  const { html, seo } = renderPage(Privacy, '/privacy');

  it('renders with a Privacy title and one h1', () => {
    expect(seo.title).toContain('Privacy Policy');
    expect(seo.description).toBeTruthy();
    expect(html.match(/<h1/g)).toHaveLength(1);
  });

  it('covers only what the codebase does', () => {
    expect(html).toContain('Google, GitHub, or Apple');
    // Sign in with Apple (Guideline 4.8, 2026-11-23): the policy names the
    // Hide My Email relay address and says it is stored as the account email.
    expect(html).toContain('Hide My Email');
    expect(html).toContain('private relay address');
    expect(html).toContain('HttpOnly session cookie');
    expect(html).toContain('Stripe Checkout');
    expect(html).toContain('never touch this site');
    expect(html).toContain('Plausible Analytics');
    expect(html).toContain('do not sell your personal data');
    // Self-service delete (Guideline 5.1.1(v), 2026-11-23): the account
    // page has the control; the policy says what it does and is honest
    // about Apple subscriptions (managed by Apple, not by the site).
    expect(html).toContain('delete your account yourself');
    expect(html).toContain('account page');
    expect(html).toContain('cancels your subscription');
    expect(html).toContain('iOS Settings');
    expect(html).toContain('does not cancel an Apple subscription');
    expect(html).not.toContain('no self-serve way to delete your account');
  });

  it('covers what Quebec’s Law 25 asks a site to publish', () => {
    expect(html).toContain('person in charge of the protection of personal information');
    for (const text of ['OpenAI', 'ElevenLabs', 'Vercel', 'Cloudflare', 'Outside Quebec', 'within 14 days',
      'within 30 days', 'withdraw your consent', 'Commission d’accès à l’information', 'under 14']) {
      expect(html).toContain(text);
    }
  });

  it('publishes the real support address and no other', () => {
    const addresses = html.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || [];
    expect(new Set(addresses)).toEqual(new Set(['support@road2cissp.com']));
  });
});

describe('Terms page (audit F-06)', () => {
  const { html, seo } = renderPage(Terms, '/terms');

  it('renders with a Terms title and one h1', () => {
    expect(seo.title).toContain('Terms of Service');
    expect(seo.description).toBeTruthy();
    expect(html.match(/<h1/g)).toHaveLength(1);
  });

  it('covers the plan, cancellation, refunds, free tier, and non-affiliation', () => {
    expect(html).toContain('$29 USD per month');
    expect(html).toContain('Stripe Customer Portal');
    expect(html).toContain('end of the billing period');
    expect(html).toContain('5 sample lessons, 57 flashcards');
    expect(html).toContain('first subscription');
    expect(html).toContain('within 14 days');
    expect(html).toContain('past due');
    expect(html).toContain('7 days');
    expect(html).toContain('personal study');
    expect(html).toContain('not a prediction');
    expect(html).toContain('700/1000 scaled score');
    expect(html).toContain('not affiliated with, endorsed by, or sponsored by ISC2 or CompTIA');
    expect(html).toContain('CISSP is a registered certification mark of ISC2, Inc.');
  });

  it('publishes the real support address (refund requests) and no other address', () => {
    // The audit's "no invented contact channel" rule still holds — the only
    // address on the page is the real one Spencer decided (2026-11-11).
    expect(html).toContain('support@road2cissp.com');
    const addresses = html.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || [];
    expect(new Set(addresses)).toEqual(new Set(['support@road2cissp.com']));
  });
});

describe('Public-page footers (2026-11-13)', () => {
  it('links signed-out visitors to the pricing page', () => {
    const { html } = renderPage(Privacy, '/privacy');
    expect(html).toContain('href="/pricing"');
    expect(html).toContain('>Pricing<');
  });

  it('links signed-in users to their account page, never to pricing', () => {
    for (const [Page, path] of [[Privacy, '/privacy'], [Terms, '/terms']]) {
      const { html } = renderPage(Page, path, SIGNED_IN_AUTH);
      expect(html).toContain('href="/signin"');
      expect(html).toContain('>Account<');
      expect(html).not.toContain('href="/pricing"');
      expect(html).not.toContain('>Pricing<');
    }
  });
});
