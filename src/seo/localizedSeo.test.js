// Localized SEO cluster (2026-12-17): /fr + /es front-door routes with
// reciprocal hreflang (en / fr-FR / es / x-default). These tests pin the
// URL scheme every other piece derives from — App.jsx routes, the sitemap
// generator, prerender head injection and check-prerender.
import { describe, it, expect } from 'vitest';
import {
  LOCALIZED_BASE_PATHS, alternatesFor, basePathFromLocalized,
  isLocalizedBasePath, localeFromPath, localizeJsonLd, localizedPath, seoFor,
} from './localizedSeo';

describe('localizedSeo URL scheme', () => {
  it('prefixes fr/es and leaves English unprefixed', () => {
    expect(localizedPath('en', '/')).toBe('/');
    expect(localizedPath('en', '/pricing')).toBe('/pricing');
    expect(localizedPath('fr', '/')).toBe('/fr');
    expect(localizedPath('es', '/')).toBe('/es');
    expect(localizedPath('fr', '/pricing')).toBe('/fr/pricing');
    expect(localizedPath('es', '/academy/courses')).toBe('/es/academy/courses');
  });

  it('round-trips locale + base path', () => {
    for (const base of LOCALIZED_BASE_PATHS) {
      for (const lang of ['fr', 'es']) {
        const path = localizedPath(lang, base);
        expect(localeFromPath(path)).toBe(lang);
        expect(basePathFromLocalized(path)).toBe(base);
      }
    }
    expect(localeFromPath('/pricing')).toBeNull();
    expect(localeFromPath('/france')).toBeNull();
    expect(basePathFromLocalized('/pricing')).toBe('/pricing');
  });

  it('builds a reciprocal hreflang cluster with x-default -> English', () => {
    expect(alternatesFor('/pricing')).toEqual([
      { hreflang: 'en', href: 'https://www.road2cissp.com/pricing' },
      { hreflang: 'fr-FR', href: 'https://www.road2cissp.com/fr/pricing' },
      { hreflang: 'es', href: 'https://www.road2cissp.com/es/pricing' },
      { hreflang: 'x-default', href: 'https://www.road2cissp.com/pricing' },
    ]);
    expect(alternatesFor('/')[1].href).toBe('https://www.road2cissp.com/fr');
    // Outside the cluster there are no alternates to claim.
    expect(alternatesFor('/faq')).toEqual([]);
    expect(isLocalizedBasePath('/academy/roadmap')).toBe(false);
  });
});

describe('seoFor', () => {
  const en = { title: 'Pricing — Road to CISSP', description: 'One subscription.' };
  const vars = {
    labs: 61, monthly: '$29', monthlyShort: 'mois', annual: '$250', annualShort: 'an',
  };

  it('passes English copy through with the full cluster attached', () => {
    const seo = seoFor('en', '/pricing', en, vars);
    expect(seo.title).toBe(en.title);
    expect(seo.path).toBe('/pricing');
    expect(seo.htmlLang).toBe('en');
    expect(seo.ogLocale).toBe('en_US');
    expect(seo.ogLocaleAlternates).toEqual(['fr_FR', 'es_ES']);
    expect(seo.alternates).toHaveLength(4);
  });

  it('serves France French copy with live prices filled in', () => {
    const seo = seoFor('fr', '/pricing', en, vars);
    expect(seo.title).toContain('Tarifs');
    expect(seo.title).toContain('$29/mois');
    expect(seo.description).toContain('61 laboratoires pratiques');
    expect(seo.path).toBe('/fr/pricing');
    expect(seo.htmlLang).toBe('fr-FR');
    expect(seo.ogLocale).toBe('fr_FR');
    expect(seo.ogLocaleAlternates).toEqual(['en_US', 'es_ES']);
  });

  it('serves Spanish copy for the landing page', () => {
    const seo = seoFor('es', '/', { title: 'Home', description: 'Home.' }, { cards: '3,000+' });
    expect(seo.title).toContain('en español');
    expect(seo.description).toContain('3,000+ tarjetas');
    expect(seo.description).toContain('América Latina');
    expect(seo.path).toBe('/es');
  });

  it('has fr/es copy for every cluster page, with no unfilled placeholders', () => {
    for (const base of LOCALIZED_BASE_PATHS) {
      for (const lang of ['fr', 'es']) {
        const seo = seoFor(lang, base, en, { ...vars, cards: '3,000+' });
        expect(seo.title, `${lang} ${base}`).not.toBe(en.title);
        expect(seo.title).not.toMatch(/\{\w+\}/);
        expect(seo.description).not.toMatch(/\{\w+\}/);
        expect(seo.description.length).toBeGreaterThan(50);
      }
    }
  });
});

describe('localizeJsonLd', () => {
  it('sets inLanguage and localized URLs without mutating the source', () => {
    const source = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', url: 'https://www.road2cissp.com/', name: 'Road to CISSP' },
        {
          '@type': 'Product',
          name: 'Road to CISSP membership',
          offers: [{ '@type': 'Offer', price: '29.00', url: 'https://www.road2cissp.com/pricing' }],
        },
      ],
    };
    const fr = localizeJsonLd(source, 'fr', '/pricing');
    expect(fr['@graph'][0].inLanguage).toBe('fr-FR');
    expect(fr['@graph'][0].url).toBe('https://www.road2cissp.com/fr/pricing');
    expect(fr['@graph'][1].offers[0].url).toBe('https://www.road2cissp.com/fr/pricing');
    expect(source['@graph'][0].inLanguage).toBeUndefined();
    expect(source['@graph'][1].offers[0].url).toBe('https://www.road2cissp.com/pricing');
  });
});
