// Localized study guides (2026-12-17): Security+ + CISSP guides in
// en/fr-FR/es. Pins the hreflang cluster, native-language rendering from
// the URL prefix, translated-lesson-only internal links, and the copy
// rules ($29/month, free start, no annual claim, no pass/job guarantee).
import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AuthProvider } from '../../lib/AuthContext';
import { ThemeProvider } from '../../components/ThemeProvider';
import { LanguageProvider } from '../../i18n/LanguageContext';
import { SeoCollectorContext } from '../../components/Seo';
import { COUNTS } from '../../data/counts';
import SecurityPlusStudyGuide from './SecurityPlusStudyGuide';
import CisspStudyGuide from './CisspStudyGuide';
import { GUIDES } from './guideContent';

const ANON_AUTH = { user: null, isLoadingAuth: false, authChecked: true };

function renderPage(Component, path) {
  const collector = { seo: null, register(data) { this.seo = data; } };
  const html = renderToString(
    <SeoCollectorContext.Provider value={collector}>
      <ThemeProvider>
        <LanguageProvider initialLang={path.startsWith('/fr') ? 'fr' : path.startsWith('/es') ? 'es' : 'en'}>
          <AuthProvider initialAuth={ANON_AUTH}>
            <StaticRouter location={path}>
              <Component />
            </StaticRouter>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SeoCollectorContext.Provider>,
  );
  return { html, seo: collector.seo };
}

const CASES = [
  { Component: SecurityPlusStudyGuide, guide: GUIDES.securityPlus, lessonPrefix: 'sec-' },
  { Component: CisspStudyGuide, guide: GUIDES.cissp, lessonPrefix: 'cissp-' },
];

describe.each(CASES)('localized guide $guide.basePath', ({ Component, guide, lessonPrefix }) => {
  for (const lang of ['en', 'fr', 'es']) {
    const path = lang === 'en' ? guide.basePath : `/${lang}${guide.basePath}`;
    const { html, seo } = renderPage(Component, path);
    const copy = guide[lang];

    it(`${lang}: renders its own language with one h1 and a direct answer`, () => {
      expect(html.match(/<h1/g)).toHaveLength(1);
      expect(html).toContain(copy.h1.replace(/&/g, '&amp;'));
      const firstP = html.match(/<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/)[1]
        .replace(/<[^>]+>/g, '').trim();
      expect(firstP.length).toBeGreaterThanOrEqual(15);
      expect(firstP.length).toBeLessThanOrEqual(500);
      expect(html).not.toContain('{labs}');
      expect(html).not.toContain('{cards}');
    });

    it(`${lang}: carries the reciprocal hreflang cluster and localized meta`, () => {
      expect(seo.path).toBe(path);
      expect(seo.alternates.map((a) => a.hreflang)).toEqual(['en', 'fr-FR', 'es', 'x-default']);
      expect(seo.alternates.map((a) => a.href)).toEqual([
        `https://www.road2cissp.com${guide.basePath}`,
        `https://www.road2cissp.com/fr${guide.basePath}`,
        `https://www.road2cissp.com/es${guide.basePath}`,
        `https://www.road2cissp.com${guide.basePath}`,
      ]);
      expect(seo.htmlLang).toBe(lang === 'fr' ? 'fr-FR' : lang);
      expect(seo.description).toContain(String(COUNTS.labs));
      expect(seo.description.length).toBeGreaterThan(50);
      if (lang !== 'en') expect(seo.title).not.toBe(guide.en.title);
    });

    it(`${lang}: JSON-LD is Article + FAQPage + BreadcrumbList in-language`, () => {
      const types = seo.jsonLd['@graph'].map((n) => n['@type']);
      expect(types).toEqual(['Article', 'FAQPage', 'BreadcrumbList']);
      for (const node of seo.jsonLd['@graph']) {
        expect(node.inLanguage).toBe(lang === 'fr' ? 'fr-FR' : lang);
      }
      const faq = seo.jsonLd['@graph'].find((n) => n['@type'] === 'FAQPage');
      expect(faq.mainEntity).toHaveLength(3);
    });

    it(`${lang}: links only to translated lessons and same-language pages`, () => {
      const hrefs = [...html.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
      const lessonHrefs = hrefs.filter((h) => h.startsWith('/academy/lessons/'));
      expect(lessonHrefs).toHaveLength(copy.lessons.length);
      for (const href of lessonHrefs) {
        expect(href.replace('/academy/lessons/', '')).toMatch(new RegExp(`^${lessonPrefix}`));
      }
      // No internal link leaves the language cluster except lesson pages
      // (whose bodies are translated and follow the UI language).
      for (const href of hrefs) {
        if (href.startsWith('/academy/lessons/')) continue;
        if (lang === 'en') expect(href).not.toMatch(/^\/(fr|es)(\/|$)/);
        else expect(href.startsWith(`/${lang}`)).toBe(true);
      }
      expect(hrefs).toContain(lang === 'en' ? guide.otherPath : `/${lang}${guide.otherPath}`);
    });

    it(`${lang}: states $29/month, free start, cancel terms — no annual or guarantee claim`, () => {
      expect(html).toMatch(/\$29|29 \$/);
      expect(html).toContain(String(COUNTS.labs));
      expect(html).not.toMatch(/\$250|annual plan|plan annuel|plan anual/i);
      expect(html).not.toMatch(/we guarantee|guaranteed (pass|job)|nous garantissons|garantizamos/i);
    });
  }
});
