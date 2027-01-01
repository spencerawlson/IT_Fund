// Localized SEO routes (SEO phase, 2026-12-17): the public front door in
// English, France French (fr-FR) and Spanish, each at its own crawlable URL.
//
//   /                       /fr                       /es
//   /pricing                /fr/pricing               /es/pricing
//   /schools                /fr/schools               /es/schools
//   /academy/courses        /fr/academy/courses       /es/academy/courses
//   /academy/paths          /fr/academy/paths         /es/academy/paths
//   /guides/security-plus-study-guide  (+ /fr, /es prefixes)
//   /guides/cissp-study-guide          (+ /fr, /es prefixes)
//
// Why only these: they are the indexable surfaces whose visible body is
// already translated (core UI + landing/pricing/catalogue chrome, Phase
// 2A; the two study guides were written in en/fr-FR/es together and link
// only to lessons whose bodies are fully translated — Security+ 9/9,
// CISSP 19/19). Lesson, course-detail and roadmap bodies are still being
// translated — advertising a /fr lesson URL whose body is English would
// be a hreflang lie and a thin duplicate. Add a base path here only when
// its page body renders in fr/es; App.jsx routes, the sitemap generator,
// prerender head injection and the checks all derive from this table, so
// one entry wires the whole cluster.
//
// Language targeting, not country targeting: hreflang values are `en`,
// `fr-FR` and `es` (+ x-default -> English). One fr-FR version serves
// France, francophone Canada, Haiti and francophone Africa; one `es`
// version serves Spain, Latin America and Spanish speakers in the US and
// Canada; `en` serves Canada, the US and everyone else. Country variants
// (fr-CA, fr-HT, es-MX, ...) with identical copy would only split signals
// across duplicates. See docs/SEO.md ("Geo / language targeting").
//
// Pure data + string helpers, no imports: scripts/generate-sitemap.mjs
// imports this file in plain Node, and pages import it in the bundle.

export const SITE = 'https://www.road2cissp.com';

export const SEO_LOCALES = {
  en: { code: 'en', hreflang: 'en', htmlLang: 'en', ogLocale: 'en_US', prefix: '' },
  fr: { code: 'fr', hreflang: 'fr-FR', htmlLang: 'fr-FR', ogLocale: 'fr_FR', prefix: '/fr' },
  es: { code: 'es', hreflang: 'es', htmlLang: 'es', ogLocale: 'es_ES', prefix: '/es' },
};

export const SEO_LANGS = Object.keys(SEO_LOCALES);

// Base (English) paths that have fr/es alternates.
export const LOCALIZED_BASE_PATHS = [
  '/', '/pricing', '/schools', '/academy/courses', '/academy/paths',
  '/guides/security-plus-study-guide', '/guides/cissp-study-guide',
];

// Last content change for the localized cluster; the sitemap generator
// stamps the fr/es entries with it. Bump when the copy below changes.
export const LOCALIZED_LASTMOD = '2027-01-01';

// fr/es title + description per base path. `{var}` placeholders are filled
// from the same live values the English page uses (card/lab counts, Stripe
// prices), so a price or count change can never strand a stale translation.
// English copy stays in the pages (it is the source the counts/prices were
// written against); seoFor() passes it through untouched.
const COPY = {
  '/': {
    fr: {
      title: 'Road to CISSP — Formation en réseaux, sécurité et cloud en français',
      description:
        'Des fondamentaux IT au CISSP, en français : {cards} cartes mémoire alignées sur les objectifs, laboratoires pratiques et simulateurs d’examen chronométrés. Commencez gratuitement — au Canada, en France, en Haïti et en Afrique francophone.',
    },
    es: {
      title: 'Road to CISSP — Formación en redes, seguridad y nube en español',
      description:
        'De los fundamentos de TI al CISSP, en español: {cards} tarjetas alineadas con los objetivos, laboratorios prácticos y simuladores de examen cronometrados. Empieza gratis — en América Latina, España y Estados Unidos.',
    },
  },
  '/pricing': {
    fr: {
      title: 'Tarifs — Abonnement Road to CISSP, {monthly}/{monthlyShort}',
      description:
        'Un seul abonnement débloque tous les parcours, {labs} laboratoires pratiques et les simulateurs Security+ et CISSP. {monthly}/{monthlyShort}, annulable à tout moment. 5 leçons gratuites, sans carte.',
    },
    es: {
      title: 'Precios — Suscripción a Road to CISSP, {monthly}/{monthlyShort}',
      description:
        'Una sola suscripción desbloquea todas las rutas, {labs} laboratorios prácticos y los simuladores de Security+ y CISSP. {monthly}/{monthlyShort}, cancela cuando quieras. 5 lecciones gratis, sin tarjeta.',
    },
  },
  '/schools': {
    fr: {
      title: 'Security+ en français pour les écoles et les enseignants · Road to CISSP',
      description:
        'Donnez à vos étudiants des leçons, des labos et des examens d’entraînement au même endroit, et suivez leur progression sur votre page enseignant.',
    },
    es: {
      title: 'Security+ en español para centros educativos y profesores · Road to CISSP',
      description:
        'Ofrece a tus estudiantes lecciones, laboratorios y exámenes de práctica en un solo lugar, y sigue su progreso en tu página de profesor.',
    },
  },
  '/academy/courses': {
    fr: {
      title: 'Cours — parcours guidés, des fondamentaux IT au CISSP',
      description:
        'Suivez des cours structurés en réseaux, Security+, Linux, Python, cloud et domaines du CISSP — leçons, fiches de révision et laboratoires pratiques dans chacun, en français.',
    },
    es: {
      title: 'Cursos — rutas guiadas, de los fundamentos de TI al CISSP',
      description:
        'Sigue cursos estructurados de redes, Security+, Linux, Python, nube y dominios del CISSP — lecciones, hojas de repaso y laboratorios prácticos en cada uno, en español.',
    },
  },
  '/academy/paths': {
    fr: {
      title: 'Parcours professionnels — des routes par métier vers le CISSP · Road to CISSP',
      description:
        'Chaque parcours regroupe les cours qui mènent à un métier. Tous sont ouverts dès le départ ; leurs prérequis indiquent le bagage qui facilite la route, en français.',
    },
    es: {
      title: 'Rutas profesionales — caminos por rol hacia el CISSP · Road to CISSP',
      description:
        'Cada ruta reúne los cursos que llevan a un rol. Todas están abiertas desde el inicio; sus requisitos previos indican la base que facilita el camino, en español.',
    },
  },
  '/guides/security-plus-study-guide': {
    fr: {
      title: 'Guide Security+ (SY0-701) en français — plan de révision · Road to CISSP',
      description:
        'Préparez CompTIA Security+ en français : les cinq domaines et leurs poids, un plan hebdomadaire, {labs} laboratoires pratiques et {cards} cartes mémoire. Commencez gratuitement, sans carte bancaire.',
    },
    es: {
      title: 'Guía de Security+ (SY0-701) en español — plan de estudio · Road to CISSP',
      description:
        'Prepara CompTIA Security+ en español: los cinco dominios y sus pesos, un plan semanal, {labs} laboratorios prácticos y {cards} tarjetas. Empieza gratis, sin tarjeta de crédito.',
    },
  },
  '/guides/cissp-study-guide': {
    fr: {
      title: 'Guide CISSP en français — les huit domaines, un plan réaliste · Road to CISSP',
      description:
        'Préparez le CISSP en français : les huit domaines, l’exigence d’expérience, un plan compatible avec un emploi, {labs} laboratoires pratiques et des simulateurs chronométrés. Commencez gratuitement.',
    },
    es: {
      title: 'Guía del CISSP en español — los ocho dominios, un plan realista · Road to CISSP',
      description:
        'Prepara el CISSP en español: los ocho dominios, el requisito de experiencia, un plan compatible con un trabajo, {labs} laboratorios prácticos y simuladores cronometrados. Empieza gratis.',
    },
  },
};

const fill = (template, vars) =>
  template.replace(/\{(\w+)\}/g, (m, key) => (vars && key in vars ? String(vars[key]) : m));

/** '/fr/pricing' -> 'fr', '/es' -> 'es', anything else -> null. */
export function localeFromPath(pathname) {
  const m = /^\/(fr|es)(?:\/|$)/.exec(pathname || '');
  return m ? m[1] : null;
}

/** '/fr/pricing' -> '/pricing', '/fr' -> '/', '/pricing' -> '/pricing'. */
export function basePathFromLocalized(pathname) {
  const lang = localeFromPath(pathname);
  if (!lang) return pathname || '/';
  const rest = pathname.slice(SEO_LOCALES[lang].prefix.length);
  return rest === '' ? '/' : rest;
}

/** ('fr', '/pricing') -> '/fr/pricing'; ('fr', '/') -> '/fr'; ('en', p) -> p. */
export function localizedPath(lang, basePath) {
  const prefix = SEO_LOCALES[lang]?.prefix || '';
  if (!prefix) return basePath;
  return basePath === '/' ? prefix : `${prefix}${basePath}`;
}

export const isLocalizedBasePath = (basePath) => LOCALIZED_BASE_PATHS.includes(basePath);

/**
 * The full hreflang cluster for a base path: en + fr-FR + es + x-default
 * (x-default points at English, the fallback for unmatched languages).
 * Returns [] for paths outside the localized cluster.
 */
export function alternatesFor(basePath) {
  if (!isLocalizedBasePath(basePath)) return [];
  const alternates = SEO_LANGS.map((lang) => ({
    hreflang: SEO_LOCALES[lang].hreflang,
    href: `${SITE}${localizedPath(lang, basePath) === '/' ? '/' : localizedPath(lang, basePath)}`,
  }));
  alternates.push({ hreflang: 'x-default', href: `${SITE}${basePath === '/' ? '/' : basePath}` });
  return alternates;
}

/**
 * <Seo> props for one page in one language. `en` is the page's English
 * { title, description }; fr/es copy comes from COPY with `vars` filled in.
 * Outside the cluster (or in English) the English copy passes through, but
 * the alternates + og locale still describe the cluster correctly.
 */
export function seoFor(lang, basePath, en, vars) {
  const locale = SEO_LOCALES[lang] || SEO_LOCALES.en;
  const copy = COPY[basePath]?.[lang];
  return {
    title: copy ? fill(copy.title, vars) : en.title,
    description: copy ? fill(copy.description, vars) : en.description,
    path: localizedPath(locale.code, basePath),
    lang: locale.code,
    htmlLang: locale.htmlLang,
    ogLocale: locale.ogLocale,
    ogLocaleAlternates: SEO_LANGS.filter((l) => l !== locale.code).map((l) => SEO_LOCALES[l].ogLocale),
    alternates: alternatesFor(basePath),
  };
}

/**
 * Localize a page's JSON-LD for its language: inLanguage on every node,
 * and offer/site URLs pointed at the localized URL. The English object is
 * never mutated (pages memoize it). Product names stay English — they are
 * the brand/product name in every locale, same rule as the UI strings.
 */
export function localizeJsonLd(jsonLd, lang, basePath) {
  if (!jsonLd) return jsonLd;
  const locale = SEO_LOCALES[lang] || SEO_LOCALES.en;
  const url = `${SITE}${localizedPath(locale.code, basePath)}`;
  const clone = JSON.parse(JSON.stringify(jsonLd));
  const nodes = Array.isArray(clone['@graph']) ? clone['@graph'] : [clone];
  for (const node of nodes) {
    node.inLanguage = locale.hreflang;
    if (node['@type'] === 'WebSite') node.url = url;
    for (const offer of node.offers || []) offer.url = url;
  }
  return clone;
}
