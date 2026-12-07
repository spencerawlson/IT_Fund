import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, Award, BookOpen, Bot, Check, ChevronDown, Cloud, FlaskConical,
  Lock, Network, Radar, Search, Shield, Target, TerminalSquare,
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
// Style: Udemy's landing language on the 2026-12-05 ShipItAyiti look —
// Inter, slate text on a plain slate-50 page, white cards with a slate
// border and shadow-sm, rounded-full navy primary buttons. No glass panels,
// no violet accents, no heavy shadows. The landing page is light-only: the
// slate classes below don't follow the dark theme (the rest of the app
// still does). Course thumbnails are CSS gradients + icons, never photos.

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
      description: 'Go from IT fundamentals to the CISSP: objective-mapped flashcards, hands-on labs in real terminals, and timed exam simulators. Start free.',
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

// The seven cert tracks, as Udemy-style course cards. Every number reads
// from the generated COUNTS (audit F-14) — a track's decks are its lessons.
// "Timed exam simulator" only where a timed sim ships (5 of the 7 — the
// proof line below counts them); the other tracks show their real contents
// instead. Prices are the live monthly plan only ($29/mo): the annual
// price is still being set up, so it is never asserted on a card.
const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security' },
  { id: 'networking', label: 'Networking' },
  { id: 'linux', label: 'Linux' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'cissp', label: 'CISSP' },
];

const COURSE_CARDS = [
  {
    code: 'SY0-701', name: 'Security+', category: 'security', badge: 'Most popular',
    exam: true, to: '/academy/courses/cybersecurity-operations', icon: Shield,
    detail: 'Our flagship course — the entry-level security cert and the first step on the road.',
    cards: COUNTS.tracks.cyber.cardsPlus, lessons: COUNTS.tracks.cyber.decks,
  },
  {
    code: 'N10-009', name: 'Network+', category: 'networking', badge: null,
    exam: false, to: '/academy/courses/network-engineering', icon: Network,
    detail: 'Networking lessons, subnetting practice, and routing labs.',
    cards: COUNTS.tracks.network.cardsPlus, lessons: COUNTS.tracks.network.decks,
  },
  {
    code: 'XK0-005', name: 'Linux+', category: 'linux', badge: null,
    exam: false, to: '/academy/courses/linux-administration', icon: TerminalSquare,
    detail: 'Linux lessons and terminal labs — the skills certs assume you have.',
    cards: COUNTS.tracks.linux.cardsPlus, lessons: COUNTS.tracks.linux.decks,
  },
  {
    code: 'CS0-004', name: 'CySA+', category: 'security', badge: null,
    exam: true, to: '/academy/courses/cysa-plus', icon: Radar,
    detail: 'Threat detection, SIEM telemetry, and incident response.',
    cards: COUNTS.tracks.cysa.cardsPlus, lessons: COUNTS.tracks.cysa.decks,
  },
  {
    code: 'SAA-C03', name: 'AWS Solutions Architect', category: 'cloud', badge: null,
    exam: true, to: '/academy/courses/aws-solutions-architect', icon: Cloud,
    detail: 'Cloud architecture: resilient, cost-aware AWS design.',
    cards: COUNTS.tracks['aws-saa'].cardsPlus, lessons: COUNTS.tracks['aws-saa'].decks,
  },
  {
    code: 'SCS-C02', name: 'AWS Security Specialty', category: 'cloud', badge: null,
    exam: true, to: '/academy/courses/aws-security-specialty', icon: Lock,
    detail: 'Cloud security: IAM, logging, detection, and response.',
    cards: COUNTS.tracks['aws-security'].cardsPlus, lessons: COUNTS.tracks['aws-security'].decks,
  },
  {
    code: 'CISSP', name: 'CISSP', category: 'cissp', badge: 'The capstone',
    exam: true, to: '/academy/courses/cissp-domains', icon: Award,
    detail: 'All 8 domains, timed exam engine, 19 deep-dive lessons.',
    cards: COUNTS.tracks.cissp.cardsPlus, lessons: COUNTS.tracks.cissp.decks,
  },
];

const FEATURES = [
  {
    icon: BookOpen,
    title: `${COUNTS.totalCardsPlus} flashcards, mapped to objectives`,
    text: 'Every card tied to a real cert objective — IT fundamentals through CISSP domains. Learn, quiz, and boss-fight your way up.',
  },
  {
    icon: FlaskConical,
    title: 'Hands-on labs, for real',
    text: 'Real terminals, real tools: Cisco IOS, Linux triage, Python automation, cloud sandboxes — some running in live containers, not simulations.',
  },
  {
    icon: Bot,
    title: 'An AI tutor that knows the material',
    text: 'Stuck on a concept? Get hints, explanations, and worked examples grounded in the actual lessons.',
  },
  {
    icon: Target,
    title: 'CISSP practice exams',
    text: 'Timed exam engine with the real domains, adaptive review, and weak-spot analysis before test day.',
  },
  {
    icon: TerminalSquare,
    title: 'Linux & Python tracks',
    text: 'Ten Linux decks and a full Python automation path — the hands-on skills certs assume you have.',
  },
  {
    icon: Award,
    title: 'Progress that sticks',
    text: 'Streaks, XP, badges, and Leitner-spaced review. Sign in and it syncs across your devices.',
  },
];

const STEPS = [
  { n: '1', title: 'Learn', text: 'Guided lessons and flashcards take you from zero to the cert objectives.' },
  { n: '2', title: 'Do', text: 'Prove it in hands-on labs — real commands, real output, real mistakes.' },
  { n: '3', title: 'Pass', text: 'Timed practice exams tell you exactly when you\u2019re ready for the real thing.' },
];

// Search that actually searches: submits to the courses index with ?q=,
// where CoursesIndex filters the real catalogue (title, cert, skills).
function SearchForm({ id, inputClassName, placeholder }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/academy/courses?q=${encodeURIComponent(q)}` : '/academy/courses');
  };
  return (
    <form role="search" aria-label="Search courses" onSubmit={submit}>
      <label htmlFor={id} className="sr-only">Search courses</label>
      <div className="relative">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={inputClassName}
        />
      </div>
    </form>
  );
}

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

  // Course category tabs. The Categories menu links here with
  // ?category=<id>#courses; the tab follows the param when it changes.
  const [searchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const validCategory = (v) => (CATEGORIES.some((c) => c.id === v) ? v : 'all');
  const [category, setCategory] = useState(() => validCategory(paramCategory));
  useEffect(() => {
    const next = validCategory(paramCategory);
    setCategory((cur) => (cur === next ? cur : next));
  }, [paramCategory]);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === '#courses') document.getElementById('courses')?.scrollIntoView();
  }, [hash]);
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleCourses = category === 'all'
    ? COURSE_CARDS
    : COURSE_CARDS.filter((c) => c.category === category);
  const examSimCount = COURSE_CARDS.filter((c) => c.exam).length;

  if (!isLoadingAuth && isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Seo
        title="Road to CISSP — Networking, Security & Cloud Training"
        description={`Go from IT fundamentals to the CISSP: ${COUNTS.totalCardsPlus} objective-mapped flashcards, hands-on labs in real terminals, and timed exam simulators. Start free.`}
        path="/"
        jsonLd={HOME_JSON_LD}
      />
      {/* Nav: logo, Categories, search, Sign in / Create free account.
          Sticky like Udemy's; search and Categories hide on phones, where
          the hero search takes over. No /labs or /pricing links here. */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6">
          <span className="whitespace-nowrap text-body font-bold tracking-tight">Road to CISSP</span>
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-small font-semibold text-slate-900 hover:bg-slate-100"
            >
              Categories
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            {menuOpen && (
              <div className="absolute left-0 top-full z-20 mt-2 w-48 rounded-2xl border border-slate-200 bg-white py-2 shadow-sm">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    to={`/?category=${c.id}#courses`}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 text-small text-slate-700 hover:bg-slate-50"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="hidden min-w-0 flex-1 md:block">
            <SearchForm
              id="nav-search"
              placeholder="Search for anything"
              inputClassName="w-full max-w-md rounded-full border border-slate-300 bg-white py-2 pl-10 pr-3 text-small text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
            />
          </div>
          <div className="ml-auto flex items-center gap-1 whitespace-nowrap sm:gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" to="/signin" className="rounded-full">Sign in</Button>
            {!seatsFull && (
              <Button variant="plain" size="sm" to="/signin?signup=1">
                <span className="sm:hidden">Sign up</span>
                <span className="hidden sm:inline">Create free account</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero: left-aligned, search-first. */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-14 sm:py-20">
          <h1 className="max-w-3xl text-[clamp(2.25rem,2rem+3vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-slate-900">
            Learn IT by doing it — all the way to CISSP.
          </h1>
          <p className="mt-5 max-w-2xl text-body text-slate-600">
            Flashcards mapped to real cert objectives, hands-on labs in real
            terminals, and timed practice exams.{' '}
            <Link to="/pricing" className="font-semibold text-slate-900 underline underline-offset-2 hover:text-slate-600">
              From $29/month — everything included, cancel anytime.
            </Link>
          </p>
          <div className="mt-6 max-w-xl">
            <SearchForm
              id="hero-search"
              placeholder="Search for courses, certs, and skills"
              inputClassName="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-body text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
            />
          </div>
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

        {/* Stats: the real numbers, as a strip. */}
        <section className="grid grid-cols-2 gap-3 pb-16 sm:grid-cols-4" aria-label="Highlights">
          {[
            [COUNTS.totalCardsPlus, 'flashcards'],
            [String(COUNTS.labs), 'hands-on labs'],
            ['8', 'CISSP domains'],
            [String(examSimCount), 'timed exam simulators'],
          ].map(([n, label]) => (
            <div key={label} className="rounded-3xl border border-slate-200 bg-white px-4 py-5 text-center shadow-sm">
              <p className="text-heading font-bold text-slate-900">{n}</p>
              <p className="mt-1 text-caption text-slate-600">{label}</p>
            </div>
          ))}
        </section>

        {/* Courses: Udemy's "broad selection" — category tabs + cards. */}
        <section id="courses" className="scroll-mt-20 pb-16 sm:pb-20" aria-label="Courses">
          <p className="text-caption font-semibold uppercase tracking-[0.2em] text-slate-500">
            Courses
          </p>
          <h2 className="mt-2 text-title font-bold text-slate-900">
            A broad selection of courses
          </h2>
          <p className="mt-3 max-w-2xl text-body text-slate-600">
            One subscription covers the whole journey — Security+ first, then
            Network+, Linux+, CySA+, AWS, and the CISSP capstone.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-b border-slate-200" role="group" aria-label="Course categories">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                aria-pressed={category === c.id}
                className={category === c.id
                  ? 'border-b-2 border-slate-900 pb-2 text-small font-bold text-slate-900'
                  : 'border-b-2 border-transparent pb-2 text-small font-semibold text-slate-500 hover:text-slate-900'}
              >
                {c.label}
              </button>
            ))}
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((c) => (
              <li key={c.code} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="relative flex h-28 items-center justify-center bg-gradient-to-br from-slate-800 to-slate-600">
                  <c.icon size={40} className="text-white" aria-hidden="true" />
                  {c.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-2.5 py-1 text-caption font-bold text-amber-900">
                      {c.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <p className="font-mono text-caption text-slate-500">{c.code}</p>
                  <h3 className="mt-1 text-body font-semibold text-slate-900">{c.name}</h3>
                  <p className="mt-1.5 text-small text-slate-600">{c.detail}</p>
                  <p className="mt-3 text-caption text-slate-600">
                    {c.cards} flashcards · {c.lessons} lessons
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-caption text-slate-600">
                    {c.exam ? (
                      <>
                        <Check size={14} className="shrink-0 text-success" aria-hidden="true" /> Timed exam simulator
                      </>
                    ) : (
                      <>
                        <BookOpen size={14} className="shrink-0 text-slate-500" aria-hidden="true" /> Lessons, labs &amp; flashcards
                      </>
                    )}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200 pt-4">
                    <p className="text-small text-slate-600">
                      <span className="text-body font-bold text-slate-900">$29/mo</span>
                      {' '}· all courses included
                    </p>
                    <Link to={c.to} className="shrink-0 text-small font-semibold text-slate-900 underline underline-offset-2 hover:text-slate-600">
                      View course
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-small text-slate-500">
            Plus skills tracks: Python, Docker, Kubernetes, Terraform, SQL, and more.
          </p>
        </section>

        {/* Features */}
        <section className="pb-16 sm:pb-20" aria-label="Features">
          <h2 className="text-title font-bold text-slate-900">Everything you need, in one place</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <f.icon size={22} className="text-slate-600" aria-hidden="true" />
                <h3 className="mt-3 text-body font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-small text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works, condensed */}
        <section className="pb-16 sm:pb-20" aria-label="How it works">
          <h2 className="text-title font-bold text-slate-900">How it works</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm">
                <p className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-heading font-bold text-slate-900">
                  {s.n}
                </p>
                <h3 className="mt-3 text-body font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-small text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Built by — a face and a reason. Draft copy (2026-12-04 audit):
            Spencer edits this before it reads as his words. */}
        <section className="pb-16 text-center sm:pb-20" aria-label="Built by">
          <p className="mx-auto max-w-2xl text-body text-slate-600">
            Built by Spencer Spady, a cybersecurity student in Montréal who got
            tired of courses that teach you to pass a quiz instead of do the job
            — so he built the course he wished existed: real terminals, real
            practice, one subscription from first cert to CISSP.
          </p>
        </section>

        {/* Final CTA */}
        <section className="pb-20 text-center" aria-label="Get started">
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-12 shadow-sm">
            <h2 className="text-title font-bold text-slate-900">Your first cert is closer than you think.</h2>
            <p className="mx-auto mt-3 max-w-xl text-body text-slate-600">
              Join with Google or GitHub in one click. Your progress syncs
              across devices from day one.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {/* R-11: the hero's "Start learning free" is the page's one
                  primary CTA; this closing action is secondary. Disabled
                  when seats are full — sign-ups are closed. */}
              <Button size="lg" variant="plain" to="/signin" icon={ArrowRight} disabled={seatsFull}>Create free account</Button>
              <Button size="lg" variant="ghost" to="/signin" className="rounded-full">Sign in</Button>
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

      <footer className="border-t border-slate-200 bg-white py-10">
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
