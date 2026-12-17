import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button, Card } from '@/components/ui-glass';
import Seo, { breadcrumbLd } from '@/components/Seo';
import ThemeToggle from '@/components/ThemeToggle';
import FaqSection, { faqJsonLd } from '@/components/FaqSection';
import { LanguageSwitcher } from '@/i18n/LanguageContext';
import { COUNTS } from '@/data/counts';
import {
  localeFromPath, localizeJsonLd, localizedPath, seoFor,
} from '@/seo/localizedSeo';

// Renderer for the localized study guides (guideContent.js). The language
// comes from the URL prefix, not the stored UI preference: /fr/guides/…
// must always render French and the unprefixed URL always English, or the
// hreflang cluster would be lying. (The language switcher navigates
// between the cluster URLs, and LocaleRouteSync keeps the UI language —
// and therefore the translated lessons linked below — in step.)
const fill = (text) => String(text)
  .replaceAll('{labs}', String(COUNTS.labs))
  .replaceAll('{cards}', COUNTS.totalCardsPlus);

export default function LocalizedGuidePage({ guide }) {
  const { pathname } = useLocation();
  const lang = localeFromPath(pathname) || 'en';
  const copy = guide[lang];
  const en = guide.en;

  const seo = seoFor(lang, guide.basePath, en, {
    labs: COUNTS.labs, cards: COUNTS.totalCardsPlus,
  });
  const faqs = copy.faqs.map((f) => ({ q: f.q, a: fill(f.a) }));
  const jsonLd = useMemo(() => localizeJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: copy.h1,
        description: seo.description,
        url: `https://www.road2cissp.com${seo.path}`,
        author: { '@type': 'Organization', name: 'Road to CISSP', url: 'https://www.road2cissp.com' },
      },
      faqJsonLd(faqs),
      breadcrumbLd([
        { name: 'Road to CISSP', path: localizedPath(lang, '/') },
        { name: copy.h1 },
      ]),
    ],
  }, lang, guide.basePath), [copy.h1, faqs, guide.basePath, lang, seo.description, seo.path]);

  const linkClass = 'font-semibold text-ink-1 underline decoration-black/30 underline-offset-4 hover:text-ink-1';

  return (
    <div className="min-h-screen text-ink-1">
      <Seo {...seo} jsonLd={jsonLd} />
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <Link to={localizedPath(lang, '/')} className="text-body font-bold tracking-tight">Road to CISSP</Link>
        <div className="flex flex-wrap items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button variant="ghost" size="sm" to={localizedPath(lang, '/academy/courses')}>{copy.navCourses}</Button>
          <Button variant="secondary" size="sm" to={localizedPath(lang, '/pricing')}>{copy.navPricing}</Button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h1 className="text-[clamp(2rem,1.75rem+2vw,3rem)] font-bold leading-[1.1] tracking-tight text-ink-1">
          {copy.h1}
        </h1>
        <p className="mt-4 text-body text-ink-2">{fill(copy.intro)}</p>

        {copy.sections.map((section) => (
          <section key={section.h} className="mt-10">
            <h2 className="text-heading font-semibold text-ink-1">{section.h}</h2>
            {section.paras.map((para) => (
              <p key={para.slice(0, 40)} className="mt-2 text-body text-ink-2">{fill(para)}</p>
            ))}
            {section.bullets && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-body text-ink-1 marker:text-ink-3">
                {section.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 40)}>{fill(bullet)}</li>
                ))}
              </ul>
            )}
            {section.link && (
              <p className="mt-3 text-body text-ink-2">
                <a href={section.link.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {section.link.label}
                </a>
              </p>
            )}
          </section>
        ))}

        <Card level={2} padding="md" className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{copy.lessonsTitle}</h2>
          <p className="mt-2 text-body text-ink-2">{copy.lessonsIntro}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-body marker:text-ink-3">
            {copy.lessons.map((lesson) => (
              <li key={lesson.id}>
                <Link to={`/academy/lessons/${lesson.id}`} className={linkClass}>{lesson.label}</Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card level={2} padding="md" className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{copy.ctaTitle}</h2>
          <p className="mt-2 text-body text-ink-2">{fill(copy.ctaText)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="primary" size="sm" to={localizedPath(lang, '/pricing')}>{copy.ctaPrimary}</Button>
            <Button variant="secondary" size="sm" to={localizedPath(lang, '/academy/courses')}>{copy.ctaSecondary}</Button>
          </div>
          <p className="mt-4 text-body text-ink-2">
            <Link to={localizedPath(lang, guide.otherPath)} className={linkClass}>{copy.otherGuide}</Link>
          </p>
        </Card>

        <div className="mt-10">
          <FaqSection faqs={faqs} title={copy.faqTitle} id="guide-faq" />
        </div>
      </main>

      <footer className="border-t border-black/10 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-caption text-ink-3 sm:px-6">
          <span>Road to CISSP</span>
          <div className="flex gap-4">
            <Link to={localizedPath(lang, '/')} className="hover:text-ink-1">Road to CISSP</Link>
            <Link to={localizedPath(lang, '/academy/courses')} className="hover:text-ink-1">{copy.navCourses}</Link>
            <Link to={localizedPath(lang, '/academy/paths')} className="hover:text-ink-1">{copy.navPaths}</Link>
            <Link to={localizedPath(lang, '/pricing')} className="hover:text-ink-1">{copy.navPricing}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
