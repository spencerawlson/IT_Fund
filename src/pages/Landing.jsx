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
// Style: frontend-design pilot approved by Spencer 2027-01-01 — highway-sign
// green + road yellow on pale asphalt, a terminal hero (the chmod 777 lesson),
// and the cert tracks as a road/waypoint spine (exam codes are the mile
// markers; the sequence is real). Display type is Space Grotesk, body Inter,
// terminal mono. The landing page stays light-only (the rest of the app
// follows the dark theme). The one primary CTA is the hero's "Start
// Security+ free" (R-11); every other action is outline or text.

// The four official social profiles. No Instagram — @road2cissp does not
// exist there (Spencer, 2027-01-01); do not re-add a placeholder link. Single source of truth for the footer
// links below and the Organization sameAs in HOME_JSON_LD — one list, no drift.
const SOCIAL_LINKS = [
  { label: 'YouTube', href: 'https://www.youtube.com/@road2cissp' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596190452892' },
  { label: 'X', href: 'https://x.com/road2cissp' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/road2cissp' },
];

// Homepage JSON-LD: WebSite + Organization (sameAs = the four social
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
          action is outline, not solid — the hero's "Start Security+ free"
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

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero: headline + free-lessons pill + price line beside the
            terminal artifact — doing it, above the fold. */}
        <section className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#176b4d] px-3 py-1 text-small font-semibold text-white">
              <Check size={15} aria-hidden="true" /> {t('landing.freeLessons')}
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,2rem+3vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-[#14201c]">
              {t('landing.hero')}
            </h1>
            <p className="mt-5 max-w-2xl text-body text-slate-600">
              <Link to={localizedPath(lang, '/pricing')} className="font-semibold text-[#14201c] underline decoration-[#f2b705] decoration-2 underline-offset-4 hover:text-[#176b4d]">
                {t('landing.priceLine')}
              </Link>
            </p>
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
            {seatsFull && (
              <p className="mt-2 text-small font-semibold text-slate-900" role="status">
                {t('landing.seatsFull', { cap: fmt(seats.cap) })}
              </p>
            )}
          </div>
          {/* Terminal hero: commands stay English in every locale. */}
          <div className="overflow-hidden rounded-xl border border-[#073642] bg-[#002b36] shadow-xl" aria-hidden="true">
            <div className="flex items-center gap-2 border-b border-[#073642] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#dc322f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f2b705]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#859900]" />
              <span className="ml-2 font-mono text-caption text-[#93a1a1]">lab — linux-permissions</span>
            </div>
            <pre className="whitespace-pre-wrap break-words px-5 py-5 font-mono text-[0.78rem] leading-6 sm:text-[0.85rem] sm:leading-7 text-[#93a1a1]">{`$ chmod 777 server.key
`}<span className="text-[#ff7b72]">{`⚠ ${t('landing.terminalWarn')}`}</span>{`
$ chmod 600 server.key
$ ls -l server.key
-rw------- 1 you you server.key
`}<span className="text-[#859900]">{`✓ ${t('landing.terminalFix')}`}</span></pre>
          </div>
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
              <p className="font-display text-3xl font-bold tracking-tight text-[#176b4d]">{n}</p>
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
          <h2 className="mt-2 font-display text-title font-bold text-[#14201c]">
            {t('landing.coursesTitle')}
          </h2>
          <p className="mt-3 max-w-2xl text-body text-slate-600">
            {t('landing.coursesText')}
          </p>
          <ol className="relative mt-10 space-y-4 before:absolute before:bottom-6 before:left-[1.35rem] before:top-6 before:border-l-4 before:border-dashed before:border-[#f2b705] sm:before:left-1/2">
            {COURSE_CARDS.map((c, i) => {
              const capstone = c.code === 'CISSP';
              return (
                <li key={c.code} className={`relative flex sm:w-[calc(50%-2.5rem)] ${i % 2 ? 'sm:ml-auto' : ''}`}>
                  <span className={`absolute left-0 top-6 z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-white font-mono text-[0.6rem] font-bold text-white shadow ${capstone ? 'bg-[#14201c]' : 'bg-[#176b4d]'} ${i % 2 ? 'sm:-left-[3.65rem]' : 'sm:left-auto sm:-right-[3.65rem]'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className={`ml-16 flex w-full flex-col rounded-xl border p-6 sm:ml-0 ${capstone ? 'border-[#14201c] bg-[#14201c] text-white' : 'border-[#d7e8df] bg-[#eef1ea]'}`}>
                    {c.badgeKey && (
                      <p className={`text-caption font-bold uppercase tracking-[0.15em] ${capstone ? 'text-[#f2b705]' : 'text-[#176b4d]'}`}>
                        {t(c.badgeKey)}
                      </p>
                    )}
                    <p className={`mt-2 font-mono text-caption ${capstone ? 'text-[#b9c8bf]' : 'text-slate-500'}`}>{c.code}</p>
                    <h3 className="mt-1 font-display text-heading font-bold">{c.name}</h3>
                    <p className={`mt-2 text-small ${capstone ? 'text-[#d7e8df]' : 'text-slate-600'}`}>{t(c.detailKey)}</p>
                    <Link to={c.to} className={`mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-semibold hover:underline ${capstone ? 'text-[#f2b705]' : 'text-[#176b4d]'}`}>
                      {t('landing.viewCourse', { name: c.name })}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Features */}
        <section className="pb-16 sm:pb-20" aria-label={t('landing.features')}>
          <h2 className="font-display text-title font-bold text-[#14201c]">{t('landing.alsoIncluded')}</h2>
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
          <h2 className="font-display text-title font-bold text-[#14201c]">{t('landing.how')}</h2>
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
            <h2 className="font-display text-title font-bold text-[#14201c]">{t('landing.finalTitle')}</h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {/* R-11: the hero's "Start Security+ free" is the page's one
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
              <li><Link to={localizedPath(lang, '/schools')} className="hover:text-slate-900">{t('schools.footerLink')}</Link></li>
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
