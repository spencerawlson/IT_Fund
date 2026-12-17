import { createContext, useContext, useEffect } from 'react';

// Per-route SEO for the SPA: sets the title, description, canonical, and the
// Open Graph / Twitter tags that change per page, plus optional JSON-LD. No
// dependency (no react-helmet) — it upserts tags into <head> directly. Google
// renders JS so it sees these; for non-JS crawlers, prerendering is the proper
// fix (see docs/SEO.md). index.html holds the sensible site-wide defaults, so
// a page without <Seo> still has valid tags.
//
// Server rendering: the prerender script wraps the app in
// <SeoCollectorContext.Provider value={collector}>. During a server render
// each <Seo> registers its props into the collector (instead of touching
// document, which does not exist there), and the prerender script injects
// them into the static page's <head>. The page component stays the single
// source of truth for its own tags — the client path below is untouched.
export const SeoCollectorContext = createContext(null);

const SITE = 'https://www.road2cissp.com';

// schema.org BreadcrumbList from [{name, path?}]; the last crumb usually has no path.
// Shared by every detail page that renders breadcrumbs (courses, modules,
// paths, lessons) so the JSON-LD always matches the visible trail.
export const breadcrumbLd = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    ...(it.path ? { item: `${SITE}${it.path}` } : {}),
  })),
});

// The site-wide default, matching the <meta name="robots"> in index.html.
// Pages that pass no `robots` prop get this, so navigating away from a
// noindex page (e.g. a 404) never leaves "noindex" behind in <head>.
export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large';

/**
 * Truncate a meta description to ~160 chars at a word boundary, with an
 * ellipsis when cut. Short text passes through untouched; a single word
 * longer than the limit is hard-cut (never happens with real paragraphs).
 * The result is at most maxLength + 1 chars (the ellipsis).
 */
export function truncateDescription(text, maxLength = 160) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * @param {string} title        full <title>
 * @param {string} description  meta description (<=~160 chars)
 * @param {string} path         route path, e.g. "/pricing" (canonical = SITE + path)
 * @param {object} [jsonLd]     optional schema.org object injected as ld+json
 * @param {string} [robots]     robots meta content, e.g. "noindex" for 404
 *                              states (defaults to the site-wide index rule)
 * @param {Array}  [alternates] hreflang cluster [{hreflang, href}] from
 *                              src/seo/localizedSeo.js seoFor(); pages outside
 *                              the localized cluster pass none and any stale
 *                              alternate links are removed
 * @param {string} [htmlLang]   <html lang> for this page (fr-FR / es / en)
 * @param {string} [ogLocale]   og:locale, e.g. "fr_FR"
 * @param {Array}  [ogLocaleAlternates] og:locale:alternate values
 */
export default function Seo({
  title, description, path = '/', jsonLd, robots,
  alternates, htmlLang, ogLocale, ogLocaleAlternates,
}) {
  const collector = useContext(SeoCollectorContext);
  if (typeof window === 'undefined' && collector) {
    collector.register({
      title, description, path, jsonLd, robots: robots || DEFAULT_ROBOTS,
      alternates: alternates || [], htmlLang, ogLocale,
      ogLocaleAlternates: ogLocaleAlternates || [],
    });
  }

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const url = `${SITE}${path}`;
    if (title) document.title = title;
    if (htmlLang) document.documentElement.lang = htmlLang;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots || DEFAULT_ROBOTS);
    upsertLink('canonical', url);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    if (ogLocale) upsertMeta('property', 'og:locale', ogLocale);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    // hreflang + og:locale:alternate are multi-valued: rebuild the whole
    // set each navigation so a localized page never leaves its alternates
    // behind on the next (English-only) page.
    const managed = [];
    document.head.querySelectorAll?.(
      'link[rel="alternate"][hreflang], meta[property="og:locale:alternate"]',
    ).forEach((el) => el.remove());
    for (const alt of alternates || []) {
      const el = document.createElement('link');
      el.setAttribute('rel', 'alternate');
      el.setAttribute('hreflang', alt.hreflang);
      el.setAttribute('href', alt.href);
      document.head.appendChild(el);
      managed.push(el);
    }
    for (const locale of ogLocaleAlternates || []) {
      const el = document.createElement('meta');
      el.setAttribute('property', 'og:locale:alternate');
      el.setAttribute('content', locale);
      document.head.appendChild(el);
      managed.push(el);
    }

    let script;
    if (jsonLd) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-route', path);
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => {
      if (script) script.remove();
      managed.forEach((el) => el.remove());
    };
  }, [title, description, path, jsonLd, robots, alternates, htmlLang, ogLocale, ogLocaleAlternates]);

  return null;
}
