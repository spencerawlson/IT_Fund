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
    code: 'SY0-701', name: 'Security+', badge: 'Most popular',
    exam: true, to: '/academy/courses/cybersecurity-operations',
    detail: 'The entry-level security cert and the first step on the road.',
  },
  {
    code: 'N10-009', name: 'Network+', badge: null,
    exam: false, to: '/academy/courses/network-engineering',
    detail: 'Networking lessons, subnetting practice, and routing labs.',
  },
  {
    code: 'XK0-005', name: 'Linux+', badge: null,
    exam: false, to: '/academy/courses/linux-administration',
    detail: 'Linux lessons and terminal labs — the skills certs assume you have.',
  },
  {
    code: 'CS0-004', name: 'CySA+', badge: null,
    exam: true, to: '/academy/courses/cysa-plus',
    detail: 'Threat detection, SIEM telemetry, and incident response.',
  },
  {
    code: 'SAA-C03', name: 'AWS Solutions Architect', badge: null,
    exam: true, to: '/academy/courses/aws-solutions-architect',
    detail: 'Cloud architecture: resilient, cost-aware AWS design.',
  },
  {
    code: 'SCS-C02', name: 'AWS Security Specialty', badge: null,
    exam: true, to: '/academy/courses/aws-security-specialty',
    detail: 'Cloud security: IAM, logging, detection, and response.',
  },
  {
    code: 'CISSP', name: 'CISSP', badge: 'The capstone',
    exam: true, to: '/academy/courses/cissp-domains',
    detail: 'All 8 domains, in depth.',
  },
];

const FEATURES = [
  {
    icon: Bot,
    title: 'An AI tutor that knows the material',
    text: 'Stuck on a concept? Get hints, explanations, and worked examples grounded in the actual lessons.',
  },
  {
    icon: TerminalSquare,
    title: 'Skills tracks',
    text: `${COUNTS.tracks.linux.decks} Linux decks and a full Python automation path, plus Docker, Kubernetes, Terraform, SQL, and Git.`,
  },
  {
    icon: Award,
    title: 'Progress that sticks',
    text: 'Streaks, XP, badges, and Leitner-spaced review. Sign in and it syncs across your devices.',
  },
];

const STEPS = [
  { n: '01', title: 'Learn', text: 'Start with Security+ and follow the road in order — each course builds on the last.' },
  { n: '02', title: 'Do', text: 'After each lesson, practise the skill in a lab instead of moving straight on.' },
  { n: '03', title: 'Pass', text: 'Take a timed practice exam. It scores you against the real domains, so you know when you\u2019re ready.' },
];

export default function Landing() {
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
  const fmt = (n) => n.toLocaleString('en-CA');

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
        title="Road to CISSP — Networking, Security & Cloud Training"
        description={`Go from IT fundamentals to the CISSP: ${COUNTS.totalCardsPlus} objective-mapped flashcards, hands-on labs, and timed exam simulators. Start free.`}
        path="/"
        jsonLd={HOME_JSON_LD}
      />
      {/* Nav: logo, plain links, Sign in / Create free account. The signup
          action is outline, not solid — the hero's "Start learning free"
          is the page's one solid black CTA (R-11). */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6">
          <span className="whitespace-nowrap text-body font-bold tracking-tight">Road to CISSP</span>
          <nav className="ml-4 hidden items-center gap-5 md:flex" aria-label="Primary">
            <Link to="/#courses" className="text-small font-semibold text-slate-900 hover:text-slate-600">Courses</Link>
            <Link to="/labs" className="text-small font-semibold text-slate-900 hover:text-slate-600">Labs</Link>
            <Link to="/pricing" className="text-small font-semibold text-slate-900 hover:text-slate-600">Pricing</Link>
          </nav>
          <div className="ml-auto flex items-center gap-1 whitespace-nowrap sm:gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" to="/signin">Sign in</Button>
            {!seatsFull && (
              <Button variant="plain" size="sm" to="/signin?signup=1">
                <span className="sm:hidden">Sign up</span>
                <span className="hidden sm:inline">Create free account</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero: headline, price line, seats pill, two buttons. */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-20 sm:py-28">
          <h1 className="max-w-3xl text-[clamp(2.25rem,2rem+3vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-slate-900">
            Learn IT by doing it — all the way to CISSP.
          </h1>
          <p className="mt-5 max-w-2xl text-body text-slate-600">
            <Link to="/pricing" className="font-semibold text-slate-900 underline underline-offset-2 hover:text-slate-600">
              From $29/month — everything included, cancel anytime.
            </Link>
          </p>
          {/* Live seats pill — the counter's one home on the page.
              Renders nothing until the fetch resolves. */}
          <div className="mt-8 flex">
            <SeatsPill seats={seats} />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="lg" variant="navy" to="/signin" icon={ArrowRight} disabled={seatsFull}>
              Start learning free
            </Button>
            <Button size="lg" variant="plain" to="/labs" icon={FlaskConical}>
              Try a lab
            </Button>
          </div>
          {/* At the cap the pill above reads "10,000 of 10,000" and this
              note explains sign-ups are closed. */}
          {seatsFull && (
            <p className="mt-2 text-small font-semibold text-slate-900" role="status">
              All {fmt(seats.cap)} seats are taken — sign-ups are closed.
            </p>
          )}
        </section>

        {/* Stats: the real numbers, as a flat strip. */}
        <section className="grid grid-cols-2 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-4" aria-label="Highlights">
          {[
            [COUNTS.totalCardsPlus, 'flashcards'],
            [String(COUNTS.labs), 'hands-on labs'],
            ['8', 'CISSP domains'],
            [String(examSimCount), 'timed exam simulators'],
          ].map(([n, label]) => (
            <div key={label} className="bg-white px-6 py-8">
              <p className="text-3xl font-bold tracking-tight text-slate-900">{n}</p>
              <p className="mt-1 text-small text-slate-600">{label}</p>
            </div>
          ))}
        </section>

        {/* Courses: AWS's "training by role or domain" — large tinted cards,
            one line each, arrow link. No tabs, no numbers, no prices. */}
        <section id="courses" className="scroll-mt-20 py-16 sm:py-20" aria-label="Courses">
          <p className="text-caption font-semibold uppercase tracking-[0.2em] text-slate-500">
            Courses
          </p>
          <h2 className="mt-2 text-title font-bold text-slate-900">
            Get started by certification
          </h2>
          <p className="mt-3 max-w-2xl text-body text-slate-600">
            One subscription covers the whole journey — Security+ first, then
            Network+, Linux+, CySA+, AWS, and the CISSP capstone.
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COURSE_CARDS.map((c) => (
              <li key={c.code} className="flex flex-col bg-[#fdf0e4] p-8">
                {c.badge && (
                  <p className="text-caption font-bold uppercase tracking-[0.15em] text-slate-900">
                    {c.badge}
                  </p>
                )}
                <p className="mt-2 font-mono text-caption text-slate-500">{c.code}</p>
                <h3 className="mt-1 text-heading font-bold text-slate-900">{c.name}</h3>
                <p className="mt-2 text-small text-slate-600">{c.detail}</p>
                <Link to={c.to} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-semibold text-slate-900 hover:text-slate-600">
                  View course
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Features */}
        <section className="pb-16 sm:pb-20" aria-label="Features">
          <h2 className="text-title font-bold text-slate-900">Also included</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="border border-slate-200 bg-white p-6">
                <f.icon size={22} className="text-slate-900" aria-hidden="true" />
                <h3 className="mt-3 text-body font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-small text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works, condensed */}
        <section className="pb-16 sm:pb-20" aria-label="How it works">
          <h2 className="text-title font-bold text-slate-900">How it works</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="border-t-2 border-slate-900 pt-6">
                <p className="text-2xl font-bold text-slate-900">{s.n}</p>
                <h3 className="mt-3 text-body font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-small text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Built by — a face and a reason. Draft copy (2026-12-04 audit):
            Spencer edits this before it reads as his words. */}
        <section className="border-t border-slate-200 pb-16 pt-10 sm:pb-20" aria-label="Built by">
          <p className="max-w-2xl text-body text-slate-600">
            Built by Spencer Spady, a cybersecurity student in Montréal who got
            tired of courses that teach you to pass a quiz instead of do the job
            — so he built the course he wished existed.
          </p>
        </section>

        {/* Final CTA */}
        <section className="pb-20 text-center" aria-label="Get started">
          <div className="border border-slate-200 bg-white px-6 py-12">
            <h2 className="text-title font-bold text-slate-900">Your first cert is closer than you think.</h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {/* R-11: the hero's "Start learning free" is the page's one
                  primary CTA; this closing action is secondary. Disabled
                  when seats are full — sign-ups are closed. */}
              <Button size="lg" variant="plain" to="/signin" icon={ArrowRight} disabled={seatsFull}>Create free account</Button>
              <Button size="lg" variant="ghost" to="/signin">Sign in</Button>
            </div>
            <ul className="mx-auto mt-6 flex max-w-md flex-col gap-2 text-left text-small text-slate-600">
              {['Free to start — no credit card', 'No password — Google or GitHub sign-in', 'Works without an account too'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={16} className="shrink-0 text-success" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div>
            <h3 className="text-small font-semibold text-slate-900">Learn</h3>
            <ul className="mt-3 space-y-2 text-small text-slate-500">
              <li><Link to="/labs" className="hover:text-slate-900">Labs</Link></li>
              <li><Link to="/library" className="hover:text-slate-900">Library</Link></li>
              <li><Link to="/academy/courses" className="hover:text-slate-900">Courses</Link></li>
              <li><Link to="/tracks" className="hover:text-slate-900">Tracks</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-small font-semibold text-slate-900">Company</h3>
            <ul className="mt-3 space-y-2 text-small text-slate-500">
              <li><Link to="/pricing" className="hover:text-slate-900">Pricing</Link></li>
              <li><Link to="/faq" className="hover:text-slate-900">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900">Contact</Link></li>
              <li><Link to="/signin" className="hover:text-slate-900">Sign in</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-small font-semibold text-slate-900">Legal</h3>
            <ul className="mt-3 space-y-2 text-small text-slate-500">
              <li><Link to="/privacy" className="hover:text-slate-900">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-slate-900">Terms</Link></li>
              {!isNative() && (<li><button type="button" onClick={openConsentSettings} className="hover:text-slate-900">Cookie settings</button></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-small font-semibold text-slate-900">Follow us</h3>
            <ul className="mt-3 space-y-2 text-small text-slate-500">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={`Road to CISSP on ${s.label}`} className="hover:text-slate-900">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <span className="text-caption text-slate-500">Road to CISSP — learn IT by doing it.</span>
        </div>
      </footer>
    </div>
  );
}
