import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AuthProvider } from '../lib/AuthContext';
import { ThemeProvider } from '../components/ThemeProvider';
import { SeoCollectorContext } from '../components/Seo';
import Landing from './Landing';

const ANON_AUTH = { user: null, isLoadingAuth: false, authChecked: true };

function renderLanding() {
  const collector = { seo: null, register(data) { this.seo = data; } };
  const html = renderToString(
    <SeoCollectorContext.Provider value={collector}>
      <ThemeProvider>
        <AuthProvider initialAuth={ANON_AUTH}>
          <StaticRouter location="/">
            <Landing />
          </StaticRouter>
        </AuthProvider>
      </ThemeProvider>
    </SeoCollectorContext.Provider>,
  );
  return html;
}

describe('Landing primary CTA (R-11)', () => {
  // Whole class tokens: 'hover:bg-slate-800' contains the substring
  // 'bg-slate-800', so match tokens, not raw text.
  const classTokens = (attrs) => ((attrs.match(/class="([^"]*)"/) || [])[1] || '').split(/\s+/);
  const anchorsOf = (html) => [...html.matchAll(/<a([^>]*)>([\s\S]*?)<\/a>/g)];

  it('has exactly one primary CTA: the hero "Start Security+ free"', () => {
    const html = renderLanding();
    const primary = anchorsOf(html).filter(([, attrs]) =>
      classTokens(attrs).includes('bg-slate-900'),
    );
    expect(primary).toHaveLength(1);
    expect(primary[0][1]).toContain('href="/signin"');
    expect(primary[0][2]).toContain('Start Security+ free');
    expect(classTokens(primary[0][1])).toContain('rounded-full');
  });

  it('demotes the competing "Create free account" and "Try a hands-on lab" actions to secondary', () => {
    const html = renderLanding();
    const competing = anchorsOf(html).filter(
      ([, , inner]) => inner.includes('Create free account') || inner.includes('Try a hands-on lab'),
    );
    expect(competing.length).toBeGreaterThanOrEqual(2);
    for (const [, attrs] of competing) {
      expect(classTokens(attrs)).toContain('bg-white');
      expect(classTokens(attrs)).not.toContain('bg-slate-900');
    }
  });
});

describe('Landing navigation (audit F-05)', () => {
  it('links to /pricing from the header, the hero price line, and the footer', () => {
    const html = renderLanding();
    const pricingLinks = html.match(/href="\/pricing"/g) || [];
    expect(pricingLinks).toHaveLength(3);
    expect(html).toContain('Pricing');
    expect(html).toContain('From $29/month');
  });

  it('links to the Privacy and Terms pages from the footer', () => {
    const html = renderLanding();
    expect(html).toContain('href="/privacy"');
    expect(html).toContain('href="/terms"');
  });

  it('offers a Cookie settings control in the footer (R-04)', () => {
    const html = renderLanding();
    expect(html).toContain('Cookie settings');
  });
});

describe('Landing simple structure (skillsbuild-style)', () => {
  it('keeps the hero H1 and both CTAs', () => {
    const html = renderLanding();
    expect(html).toContain('Learn IT by doing it — all the way to CISSP.');
    expect(html).toContain('Start Security+ free');
    expect(html).toContain('Try a hands-on lab');
    expect(html).toContain('5 lessons free — no card');
    expect(html).toContain('chmod 777');
    // Eyebrow and signup note removed (the closing band carries the sign-in copy).
    expect(html).not.toContain('IT fundamentals → cloud expert');
    expect(html).not.toContain('Sign up with Google or GitHub — no password needed.');
  });

  it('keeps the header to logo + plain links + Sign in + Create free account — no search, no Categories', () => {
    const html = renderLanding();
    const header = (html.match(/<header[\s\S]*?<\/header>/) || [])[0] || '';
    expect(header).toContain('Road to CISSP');
    expect(header).toContain('Courses');
    expect(header).toContain('Labs');
    expect(header).toContain('Pricing');
    expect(header).toContain('href="/labs"');
    expect(header).toContain('href="/pricing"');
    expect(header).toContain('Sign in');
    expect(header).toContain('Create free account');
    expect(header).not.toContain('Categories');
    expect(header).not.toContain('role="search"');
    expect(header).not.toContain('Search for anything');
  });

  it('shows the proof as a stats strip with the real numbers', () => {
    const html = renderLanding();
    expect(html).toContain('aria-label="Highlights"');
    expect(html).toContain('>3,000+<');
    expect(html).toContain('>61<');
    expect(html).toContain('>8<');
    expect(html).toContain('>5<');
    expect(html).toContain('flashcards');
    expect(html).toContain('hands-on labs');
    expect(html).toContain('CISSP domains');
    expect(html).toContain('timed exam simulators');
  });

  it('shows the road as a waypoint spine: one line each, no tabs, no prices (2027-01-01)', () => {
    const html = renderLanding();
    expect(html).toContain('Get started by certification');
    expect(html).toContain('One subscription covers the whole journey');
    expect(html).toContain('Security+ first, then');
    // All seven cert tracks get a card.
    for (const code of ['SY0-701', 'N10-009', 'XK0-005', 'CS0-004', 'SAA-C03', 'SCS-C03', 'CISSP']) {
      expect(html).toContain(code);
    }
    expect(html.match(/Most popular/g)).toHaveLength(1);
    expect(html.match(/The capstone/g)).toHaveLength(1);
    // The cards carry no numbers, no exam-sim markers, no prices — the
    // stats strip is the numbers' one home, the hero price line the price's.
    expect(html).not.toContain('Timed exam simulator');
    expect(html).not.toContain('Lessons, labs &amp; flashcards');
    expect(html).not.toContain('flashcards ·');
    // No category tabs.
    expect(html).not.toContain('Course categories');
    expect(html).not.toContain('>All<');
  });

  it('has an Also included section (3 cards) and a condensed how-it-works — still no testimonials or Who it\'s for', () => {
    const html = renderLanding();
    expect(html).toContain('Also included');
    // Only what the numbers do not cover: AI tutor, skills tracks, progress.
    expect(html).toContain('An AI tutor that knows the material');
    expect(html).toContain('Skills tracks');
    expect(html).toContain('Python automation path');
    expect(html).toContain('Progress that sticks');
    // The cut cards must stay gone — their claims live in the stats strip
    // and the course cards already.
    expect(html).not.toContain('Hands-on labs, for real');
    expect(html).not.toContain('CISSP practice exams');
    expect(html).not.toContain('mapped to objectives');
    expect(html).toContain('How it works');
    expect(html).toContain('>Learn<');
    expect(html).toContain('>Do<');
    expect(html).toContain('>Pass<');
    // Mile-marker numbers belong to the road spine (2027-01-01), where the
    // sequence is real; Learn / Do / Pass stay unnumbered words.
    expect(html).toContain('>01<');
    expect(html).toContain('>07<');
    // The steps describe the journey now, not the same three features.
    expect(html).toContain('Start with Security+');
    expect(html).toContain('follow the road in order');
    expect(html).not.toContain('Who it&#x27;s for'); // React SSR escapes the apostrophe
    expect(html).not.toContain('Starting out');
    expect(html).not.toContain('Working in IT');
    expect(html).not.toContain('Switching careers');
    expect(html).not.toContain('Real stories');
  });
});

describe('Landing homepage simplicity (2026-12-04)', () => {
  it('states the price in the hero, linked to /pricing', () => {
    const html = renderLanding();
    expect(html).toContain('From $29/month');
    expect(html).toContain('everything included, cancel anytime');
    const anchors = [...html.matchAll(/<a([^>]*)>([\s\S]*?)<\/a>/g)];
    const priceLink = anchors.find(([, , inner]) => inner.includes('From $29/month'));
    expect(priceLink).toBeDefined();
    expect(priceLink[1]).toContain('href="/pricing"');
  });

});

describe('Landing restyle (ShipItAyiti style, 2026-12-05)', () => {
  it('has no glass panels, violet accents, or action-surface classes', () => {
    const html = renderLanding();
    expect(html).not.toContain('glass-');
    expect(html).not.toContain('violet');
    expect(html).not.toContain('bg-action-surface');
    expect(html).not.toContain('text-action');
    // The decorative background (gradient blobs + scattered glyphs) is gone.
    expect(html).not.toContain('landing-glyphs');
  });

  it('is the approved road design: green spine, yellow centre-line, terminal hero (2027-01-01)', () => {
    const html = renderLanding();
    expect(html).toContain('min-h-screen bg-white');
    expect(html).not.toContain('shadow-sm');
    expect(html).not.toContain('rounded-3xl');
    // The one solid black CTA (R-11), highway green + road yellow, and the
    // Solarized terminal hero.
    expect(html).toContain('bg-slate-900');
    expect(html).toContain('bg-[#176b4d]');
    expect(html).toContain('border-[#f2b705]');
    expect(html).toContain('bg-[#002b36]');
    // The glyph layer's inline blur was the only blur in the rendered HTML.
    expect(html).not.toContain('blur(');
  });
});

describe('Landing seats counter (limited seats)', () => {
  it('renders no counter under SSR — the live count arrives client-side, never hardcoded', () => {
    const html = renderLanding();
    expect(html).not.toContain('seats taken');
    expect(html).not.toContain('seats are taken');
    expect(html).not.toContain('data-testid="seats-counter"');
    expect(html).not.toContain('10,000');
  });

  it('keeps the signup CTAs enabled under SSR (seats state unknown until the fetch resolves)', () => {
    const html = renderLanding();
    expect(html).not.toContain('aria-disabled="true"');
  });
});

const SOCIAL_URLS = [
  'https://www.youtube.com/@road2cissp',
  'https://www.facebook.com/profile.php?id=61596190452892',
  'https://x.com/road2cissp',
  'https://www.linkedin.com/company/road2cissp',
];

function renderLandingWithSeo() {
  const collector = { seo: null, register(data) { this.seo = data; } };
  const html = renderToString(
    <SeoCollectorContext.Provider value={collector}>
      <ThemeProvider>
        <AuthProvider initialAuth={ANON_AUTH}>
          <StaticRouter location="/">
            <Landing />
          </StaticRouter>
        </AuthProvider>
      </ThemeProvider>
    </SeoCollectorContext.Provider>,
  );
  return { html, seo: collector.seo };
}

describe('Landing social profiles', () => {
  it('links all four social profiles from the footer, no Instagram', () => {
    const { html } = renderLandingWithSeo();
    for (const url of SOCIAL_URLS) {
      expect(html).toContain(`href="${url}"`);
    }
    expect(html).toContain('Follow us');
    expect(html).not.toContain('instagram.com');
    expect(html).not.toContain('>Instagram<');
  });

  it('declares all four profiles in the Organization sameAs JSON-LD', () => {
    const { seo } = renderLandingWithSeo();
    const graph = seo.jsonLd['@graph'];
    expect(Array.isArray(graph)).toBe(true);
    const org = graph.find((node) => node['@type'] === 'Organization');
    expect(org).toBeDefined();
    expect(org.sameAs).toEqual(SOCIAL_URLS);
    // The FAQPage moved to /faq with the rest of the FAQs (2026-11-13) —
    // the homepage graph keeps only WebSite + Organization now.
    expect(graph.some((node) => node['@type'] === 'FAQPage')).toBe(false);
  });
});

describe('Landing header sign-in (mobile, 2026-11-23)', () => {
  // The header Sign in was `hidden sm:inline-flex` unless seats were full,
  // so phones saw no Sign in anywhere in the header.
  const headerHtml = () => {
    const html = renderLanding();
    return (html.match(/<header[\s\S]*?<\/header>/) || [])[0] || '';
  };
  const anchorsOf = (html) => [...html.matchAll(/<a([^>]*)>([\s\S]*?)<\/a>/g)];
  const classTokens = (attrs) => ((attrs.match(/class="([^"]*)"/) || [])[1] || '').split(/\s+/);

  it('shows "Sign in" on all sizes — never hidden on phones', () => {
    const header = headerHtml();
    const signIn = anchorsOf(header).find(([, , inner]) => inner.trim() === 'Sign in');
    expect(signIn).toBeDefined();
    expect(classTokens(signIn[1])).not.toContain('hidden');
    expect(classTokens(signIn[1])).toContain('inline-flex');
  });

  it('shortens the signup label to "Sign up" on phones, full label from sm up', () => {
    const header = headerHtml();
    expect(header).toContain('>Sign up<');
    expect(header).toContain('Create free account');
    expect(header).toContain('sm:hidden');
    expect(header).toContain('hidden sm:inline');
  });
});

describe('Landing AWS-style: no search, no tabs (2026-12-07)', () => {
  it('has no search anywhere and no category tabs', () => {
    const html = renderLanding();
    expect(html.match(/role="search"/g) || []).toHaveLength(0);
    expect(html).not.toContain('Search for');
    expect(html).not.toContain('Categories');
    expect(html).not.toContain('Course categories');
  });

  it('states the price once, in the hero — never on a card, never annual', () => {
    const html = renderLanding();
    // The hero price line ("From $29/month") is the only "$29/mo".
    expect(html.match(/\$29\/mo/g)).toHaveLength(1);
    expect(html).not.toContain('$250');
    const anchors = [...html.matchAll(/<a([^>]*)>([\s\S]*?)<\/a>/g)];
    const priceLinks = anchors.filter(([, , inner]) => inner.includes('$29/mo'));
    expect(priceLinks).toHaveLength(1); // the hero price line only
    expect(priceLinks[0][1]).toContain('href="/pricing"');
  });

  it('shows all seven role cards', () => {
    const html = renderLanding();
    expect(html.match(/Start (Security\+|Network\+|Linux\+|CySA\+|AWS|CISSP)/g)).toHaveLength(8); // hero CTA + 7 road waypoints
  });
});

describe('Landing dedupe (2026-12-07)', () => {
  it('states each selling point once: no repeated trio, hype, or duplicated claims', () => {
    const html = renderLanding();
    // Hero subtext is the price line only — the feature trio is gone.
    expect(html).not.toContain('Flashcards mapped to real cert objectives');
    expect(html).not.toContain('hands-on labs in real terminals');
    // Global claims that duplicated the cards are gone.
    expect(html).not.toContain('all courses included');
    expect(html).not.toContain('Plus skills tracks:');
    // The final CTA no longer restates the hero or the Progress card.
    expect(html).not.toContain('Your progress syncs');
    expect(html).not.toContain('from day one');
    // Hype and chatty phrasing gone.
    expect(html).not.toContain('for real');
    expect(html).not.toContain('real mistakes');
    expect(html).not.toContain('boss-fight');
    // No repeated product claims anywhere on the page.
    expect(html).not.toContain('one subscription from first cert to CISSP');
  });
});
