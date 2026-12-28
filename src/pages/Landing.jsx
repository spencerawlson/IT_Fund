import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import {
  ArrowRight, Award, Bot, Check, FlaskConical, TerminalSquare,
} from 'lucide-react';
import { Button } from '@/components/ui-glass';
import { useAuth } from '@/lib/AuthContext';
import Seo from '@/components/Seo';
import ThemeToggle from '@/components/ThemeToggle';
import SeatsPill from '@/components/SeatsPill';
import { fetchSeats } from '@/api/seats';
import { openConsentSettings } from '@/lib/consent';
import { isNative } from '@/lib/native';
import { COUNTS } from '@/data/counts';
import { useLanguage, LanguageSwitcher } from '@/i18n/LanguageContext';
import { seoFor, localizeJsonLd, localizedPath } from '@/seo/localizedSeo';

// Public front door: what Road to CISSP is, and a path to sign up / sign in.
// Signed-in visitors go straight to the app.
//
// Style: the AWS Training and Certification page (per Spencer, 2026-12-07) —
// white page, black text, generous whitespace, flat hairline rules, and
// large soft-tinted role cards (pale peach) with a title, one line, and an
// arrow link. No search, no category tabs, no photos. The landing page is
// light-only: the slate classes below don't follow the dark theme (the rest
// of the app still does). The one primary CTA is the hero's solid black
// "Start learning free" (R-11); every other action is outline or text.

// The five official social profiles. Single source of truth for the footer
// links below and the Organization sameAs in HOME_JSON_LD — one list, no drift.
const SOCIAL_LINKS = [
  { label: 'YouTube', href: 'https://www.youtube.com/@road2cissp' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596190452892' },
  { label: 'X', href: 'https://x.com/road2cissp' },
  { label: 'Instagram', href: 'https://www.instagram.com/road2cissp/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/road2cissp' },
];

// Homepage JSON-LD: WebSite + Organization (sameAs = the five social
// profiles). The prerender script splits @graph nodes into
// separate ld+json blocks in the static HTML (same pattern as Pricing).
const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.road2cissp.com/#website',
      url: 'https://www.road2cissp.com/',
      name: 'Road to CISSP',
      description: 'Go from IT fundamentals to the CISSP: objective-mapped flashcards, hands-on labs, and timed exam simulators. Start free.',
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.road2cissp.com/#organization',
      name: 'Road to CISSP',
      url: 'https://www.road2cissp.com/',
      sameAs: SOCIAL_LINKS.map((s) => s.href),
    },
  ],
};

// The seven cert tracks, as AWS-style role cards: a title, one line, and an
// arrow link. The cards carry NO numbers and NO prices — the stats strip
// below the hero is the numbers' one home, and the hero price line is the
// price's one home. `exam` is kept only so the stats strip can count the
// timed exam simulators (5 of the 7); it is not rendered on the cards.
const COURSE_CARDS = [
  {
    code: 'SY0-701', name: 'Security+', badgeKey: 'landing.badge.popular',
    exam: true, to: '/academy/courses/cybersecurity-operations',
    detailKey: 'landing.course.securityplus',
  },
  {
    code: 'N10-009', name: 'Network+', badgeKey: null,
    exam: false, to: '/academy/courses/network-engineering',
    detailKey: 'landing.course.networkplus',
  },
  {
    code: 'XK0-005', name: 'Linux+', badgeKey: null,
    exam: false, to: '/academy/courses/linux-administration',
    detailKey: 'landing.course.linuxplus',
  },
  {
    code: 'CS0-004', name: 'CySA+', badgeKey: null,
    exam: true, to: '/academy/courses/cysa-plus',
    detailKey: 'landing.course.cysa',
  },
  {
    code: 'SAA-C03', name: 'AWS Solutions Architect', badgeKey: null,
    exam: true, to: '/academy/courses/aws-solutions-architect',
    detailKey: 'landing.course.awsSaa',
  },
  {
    code: 'SCS-C03', name: 'AWS Security Specialty', badgeKey: null,
    exam: true, to: '/academy/courses/aws-security-specialty',
    detailKey: 'landing.course.awsSec',
  },
  {
    code: 'CISSP', name: 'CISSP', badgeKey: 'landing.badge.capstone',
    exam: true, to: '/academy/courses/cissp-domains',
    detailKey: 'landing.course.cissp',
  },
];

const FEATURES = [
  { icon: Bot, titleKey: 'landing.feature.tutorTitle', textKey: 'landing.feature.tutorText' },
  { icon: TerminalSquare, titleKey: 'landing.feature.skillsTitle', textKey: 'landing.feature.skillsText', vars: { n: COUNTS.tracks.linux.decks } },
  { icon: Award, titleKey: 'landing.feature.progressTitle', textKey: 'landing.feature.progressText' },
];

const STEPS = [
  { titleKey: 'landing.step.learn', textKey: 'landing.step.learnText' },
  { titleKey: 'landing.step.do', textKey: 'landing.step.doText' },
  { titleKey: 'landing.step.pass', textKey: 'landing.step.passText' },
];

export default function Landing() {
  const { t, locale, lang } = useLanguage();
  const { isAuthenticated, isLoadingAuth } = useAuth();
  // Live seats counter (public /public/seats): total accounts vs the 10,000
  // seat cap. null = not loaded (or the fetch failed) — the hero pill
  // renders nothing rather than a wrong number. When the cap is reached,
  // sign-ups are closed: the signup CTAs are disabled and the hero says so
  // plainly. Returning users can still sign in, and labs still work without
  // an account. The fetched value is passed to the hero pill so the page
  // makes only one seats request.
  const [seats, setSeats] = useState(null);
  useEffect(() => {
    let live = true;
    fetchSeats().then((s) => { if (live) setSeats(s); });
    return () => { live = false; };
  }, []);
  const seatsFull = seats !== null && seats.totalAccounts >= seats.cap;
  const fmt = (n) => n.toLocaleString(locale);

  // The nav Courses link targets #courses; scroll to it when the hash lands.
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === '#courses') document.getElementById('courses')?.scrollIntoView();
  }, [hash]);
  const examSimCount = COURSE_CARDS.filter((c) => c.exam).length;

  if (!isLoadingAuth && isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Seo
        {...seoFor(lang, '/', {
          title: 'Road to CISSP — Networking, Security & Cloud Training',
          description: `Go from IT fundamentals to the CISSP: ${COUNTS.totalCardsPlus} objective-mapped flashcards, hands-on labs, and timed exam simulators. Start free.`,
        }, { cards: COUNTS.totalCardsPlus })}
        jsonLd={localizeJsonLd(HOME_JSON_LD, lang, '/')}
      />
      {/* Nav: logo, plain links, Sign in / Create free account. The signup
          action is outline, not solid — the hero's "Start learning free"
          is the page's one solid black CTA (R-11). */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6">
          <span className="whitespace-nowrap text-body font-bold tracking-tight">Road to CISSP</span>
          <nav className="ml-4 hidden items-center gap-5 md:flex" aria-label={t('common.primary')}>
            <Link to="/#courses" className="text-small font-semibold text-slate-900 hover:text-slate-600">{t('nav.courses')}</Link>
            <Link to="/labs" className="text-small font-semibold text-slate-900 hover:text-slate-600">{t('nav.labs')}</Link>
            <Link to={localizedPath(lang, '/pricing')} className="text-small font-semibold text-slate-900 hover:text-slate-600">{t('nav.pricing')}</Link>
          </nav>
          <div className="ml-auto flex items-center gap-1 whitespace-nowrap sm:gap-2">
            <LanguageSwitcher className="hidden sm:flex" />
            <ThemeToggle />
            <Button variant="ghost" size="sm" to="/signin">{t('nav.signIn')}</Button>
            {!seatsFull && (
              <Button variant="plain" size="sm" to="/signin?signup=1">
                <span className="sm:hidden">{t('landing.signUp')}</span>
                <span className="hidden sm:inline">{t('landing.createFree')}</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero: headline, price line, seats pill, two buttons. */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-20 sm:py-28">
          <h1 className="max-w-3xl text-[clamp(2.25rem,2rem+3vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-slate-900">
            {t('landing.hero')}
          </h1>
          <p className="mt-5 max-w-2xl text-body text-slate-600">
            <Link to={localizedPath(lang, '/pricing')} className="font-semibold text-slate-900 underline underline-offset-2 hover:text-slate-600">
              {t('landing.priceLine')}
            </Link>
          </p>
          {/* Live seats pill — the counter's one home on the page.
              Renders nothing until the fetch resolves. */}
          <div className="mt-8 flex">
            <SeatsPill seats={seats} />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="lg" variant="navy" to="/signin" icon={ArrowRight} disabled={seatsFull}>
              {t('landing.startFree')}
            </Button>
            <Button size="lg" variant="plain" to="/labs" icon={FlaskConical}>
              {t('landing.tryLab')}
            </Button>
          </div>
          {/* At the cap the pill above reads "10,000 of 10,000" and this
              note explains sign-ups are closed. */}
          {seatsFull && (
            <p className="mt-2 text-small font-semibold text-slate-900" role="status">
              {t('landing.seatsFull', { cap: fmt(seats.cap) })}
            </p>
          )}
        </section>

        {/* Stats: the real numbers, as a flat strip. */}
        <section className="grid grid-cols-2 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-4" aria-label={t('landing.highlights')}>
          {[
            [COUNTS.totalCardsPlus, t('landing.stat.flashcards')],
            [String(COUNTS.labs), t('landing.stat.labs')],
            ['8', t('landing.stat.domains')],
            [String(examSimCount), t('landing.stat.exams')],
          ].map(([n, label]) => (
            <div key={label} className="bg-white px-6 py-8">
              <p className="text-3xl font-bold tracking-tight text-slate-900">{n}</p>
              <p className="mt-1 text-small text-slate-600">{label}</p>
            </div>
          ))}
        </section>

        {/* Courses: AWS's "training by role or domain" — large tinted cards,
            one line each, arrow link. No tabs, no numbers, no prices. */}
        <section id="courses" className="scroll-mt-20 py-16 sm:py-20" aria-label={t('landing.coursesEyebrow')}>
          <p className="text-caption font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('landing.coursesEyebrow')}
          </p>
          <h2 className="mt-2 text-title font-bold text-slate-900">
            {t('landing.coursesTitle')}
          </h2>
          <p className="mt-3 max-w-2xl text-body text-slate-600">
            {t('landing.coursesText')}
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COURSE_CARDS.map((c) => (
              <li key={c.code} className="flex flex-col bg-[#fdf0e4] p-8">
                {c.badgeKey && (
                  <p className="text-caption font-bold uppercase tracking-[0.15em] text-slate-900">
                    {t(c.badgeKey)}
                  </p>
                )}
                <p className="mt-2 font-mono text-caption text-slate-500">{c.code}</p>
                <h3 className="mt-1 text-heading font-bold text-slate-900">{c.name}</h3>
                <p className="mt-2 text-small text-slate-600">{t(c.detailKey)}</p>
                <Link to={c.to} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-semibold text-slate-900 hover:text-slate-600">
                  {t('landing.viewCourse')}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Features */}
        <section className="pb-16 sm:pb-20" aria-label={t('landing.features')}>
          <h2 className="text-title font-bold text-slate-900">{t('landing.alsoIncluded')}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.titleKey} className="border border-slate-200 bg-white p-6">
                <f.icon size={22} className="text-slate-900" aria-hidden="true" />
                <h3 className="mt-3 text-body font-semibold text-slate-900">{t(f.titleKey)}</h3>
                <p className="mt-1.5 text-small text-slate-600">{t(f.textKey, f.vars)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works, condensed */}
        <section className="pb-16 sm:pb-20" aria-label={t('landing.how')}>
          <h2 className="text-title font-bold text-slate-900">{t('landing.how')}</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.titleKey} className="border-t-2 border-slate-900 pt-6">
                <h3 className="text-body font-semibold text-slate-900">{t(s.titleKey)}</h3>
                <p className="mt-1.5 text-small text-slate-600">{t(s.textKey)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="pb-20 text-center" aria-label={t('landing.getStarted')}>
          <div className="border border-slate-200 bg-white px-6 py-12">
            <h2 className="text-title font-bold text-slate-900">{t('landing.finalTitle')}</h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {/* R-11: the hero's "Start learning free" is the page's one
                  primary CTA; this closing action is secondary. Disabled
                  when seats are full — sign-ups are closed. */}
              <Button size="lg" variant="plain" to="/signin" icon={ArrowRight} disabled={seatsFull}>{t('landing.createFree')}</Button>
              <Button size="lg" variant="ghost" to="/signin">{t('nav.signIn')}</Button>
            </div>
            <ul className="mx-auto mt-6 flex max-w-md flex-col gap-2 text-left text-small text-slate-600">
              {['landing.check.free', 'landing.check.noPassword', 'landing.check.noAccount'].map((k) => (
                <li key={k} className="flex items-center gap-2">
                  <Check size={16} className="shrink-0 text-success" aria-hidden="true" /> {t(k)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div>
            <h3 className="text-small font-semibold text-slate-900">{t('footer.learn')}</h3>
            <ul className="mt-3 space-y-2 text-small text-slate-500">
              <li><Link to="/labs" className="hover:text-slate-900">{t('nav.labs')}</Link></li>
              <li><Link to="/library" className="hover:text-slate-900">{t('footer.library')}</Link></li>
              <li><Link to={localizedPath(lang, '/academy/courses')} className="hover:text-slate-900">{t('nav.courses')}</Link></li>
              <li><Link to="/tracks" className="hover:text-slate-900">{t('footer.tracks')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-small font-semibold text-slate-900">{t('footer.company')}</h3>
            <ul className="mt-3 space-y-2 text-small text-slate-500">
              <li><Link to={localizedPath(lang, '/pricing')} className="hover:text-slate-900">{t('nav.pricing')}</Link></li>
              <li><Link to="/faq" className="hover:text-slate-900">{t('footer.faq')}</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900">{t('footer.contact')}</Link></li>
              <li><Link to="/signin" className="hover:text-slate-900">{t('nav.signIn')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-small font-semibold text-slate-900">{t('footer.legal')}</h3>
            <ul className="mt-3 space-y-2 text-small text-slate-500">
              <li><Link to="/privacy" className="hover:text-slate-900">{t('footer.privacy')}</Link></li>
              <li><Link to="/terms" className="hover:text-slate-900">{t('footer.terms')}</Link></li>
              {!isNative() && (<li><button type="button" onClick={openConsentSettings} className="hover:text-slate-900">{t('footer.cookieSettings')}</button></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-small font-semibold text-slate-900">{t('footer.follow')}</h3>
            <ul className="mt-3 space-y-2 text-small text-slate-500">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={t('footer.onSocial', { name: s.label })} className="hover:text-slate-900">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <span className="text-caption text-slate-500">{t('footer.copyright', { year: new Date().getFullYear() })} {t('footer.tagline')}</span>
          <LanguageSwitcher />
        </div>
      </footer>
    </div>
  );
}
