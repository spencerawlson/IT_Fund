import React, { useEffect, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { FlaskConical, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui-glass';
import { useAuth } from '@/lib/AuthContext';
import Seo from '@/components/Seo';
import ThemeToggle from '@/components/ThemeToggle';
import SeatsPill from '@/components/SeatsPill';
import LandingBackground from '@/components/landing/LandingBackground';
import { fetchSeats } from '@/api/seats';
import { openConsentSettings } from '@/lib/consent';
import { isNative } from '@/lib/native';
import { COUNTS } from '@/data/counts';

// Public front door: what Road to CISSP is, and a path to sign up / sign in.
// Signed-in visitors go straight to the app.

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

  if (!isLoadingAuth && isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden text-ink-1">
      <LandingBackground />
      <Seo
        title="Road to CISSP — Networking, Security & Cloud Training"
        description={`Go from IT fundamentals to the CISSP: ${COUNTS.totalCardsPlus} objective-mapped flashcards, hands-on labs in real terminals, and timed exam simulators. Start free.`}
        path="/"
        jsonLd={HOME_JSON_LD}
      />
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <span className="whitespace-nowrap text-body font-bold tracking-tight">Road to CISSP</span>
        {/* "Sign in" is always visible, on every size; the signup label shortens to "Sign up" on phones. */}
        <div className="flex items-center gap-1 whitespace-nowrap sm:gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="sm" to="/signin">Sign in</Button>
          {!seatsFull && (
            <Button variant="secondary" size="sm" to="/signin?signup=1">
              <span className="sm:hidden">Sign up</span>
              <span className="hidden sm:inline">Create free account</span>
            </Button>
          )}
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-14 text-center sm:py-20">
          <h1 className="mx-auto max-w-3xl text-[clamp(2.25rem,2rem+3vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-ink-1">
            Learn IT by doing it — all the way to CISSP.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-body text-ink-2">
            Flashcards mapped to real cert objectives, hands-on labs in real
            terminals, and timed practice exams.{' '}
            <Link to="/pricing" className="font-semibold text-ink-1 underline underline-offset-2 hover:text-action">
              From $29/month — everything included, cancel anytime.
            </Link>
          </p>
          {/* Live seats pill — directly above the CTAs, the counter's one
              home on the page. Renders nothing until the fetch resolves. */}
          <div className="mt-8 flex justify-center">
            <SeatsPill seats={seats} />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" to="/signin" icon={ArrowRight} disabled={seatsFull}>
              Start learning free
            </Button>
            <Button size="lg" variant="secondary" to="/labs" icon={FlaskConical}>
              Try a lab
            </Button>
          </div>
          {/* At the cap the pill above reads "10,000 of 10,000" and this
              note explains sign-ups are closed. */}
          {seatsFull && (
            <p className="mt-2 text-center text-small font-semibold text-ink-1" role="status">
              All {fmt(seats.cap)} seats are taken — sign-ups are closed.
            </p>
          )}
        </section>

        {/* Proof: one quiet line, not a grid */}
        <p className="pb-4 text-center text-small text-ink-3">
          {COUNTS.totalCardsPlus} flashcards · {COUNTS.labs} hands-on labs · 8 CISSP domains · 5 timed exam simulators
        </p>

        {/* The road, collapsed: one line plus the flagship card. */}
        <section className="pb-16 sm:pb-20" aria-label="Certifications">
          <p className="text-center text-caption font-semibold uppercase tracking-[0.2em] text-ink-3">
            The road
          </p>
          <h2 className="mt-2 text-center text-title font-bold text-ink-1">
            Every cert on the way to CISSP
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-body text-ink-2">
            One subscription covers the whole journey — Security+ first, then
            Network+, Linux+, CySA+, AWS, and the CISSP capstone.
          </p>
          <div className="mx-auto mt-8 max-w-2xl">
            <div className="glass-2 rounded-card relative p-5 text-left">
              <span className="absolute right-4 top-4 text-caption font-semibold uppercase tracking-wider text-action">
                Start here
              </span>
              <p className="font-mono text-caption text-ink-3">SY0-701</p>
              <h3 className="mt-1 text-body font-semibold text-ink-1">Security+</h3>
              <p className="mt-1.5 text-small text-ink-2">
                Our flagship: {COUNTS.tracks.cyber.cardsPlus} flashcards, {COUNTS.tracks.cyber.decks} lessons, hands-on labs.
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-caption text-ink-2">
                <Check size={14} className="shrink-0 text-success" aria-hidden="true" /> Timed exam simulator
              </p>
            </div>
          </div>
          <p className="mt-6 text-center text-small text-ink-3">
            Plus skills tracks: Python, Docker, Kubernetes, Terraform, SQL, and more.
          </p>
        </section>

        {/* Built by — a face and a reason. Draft copy (2026-12-04 audit):
            Spencer edits this before it reads as his words. */}
        <section className="pb-16 text-center sm:pb-20" aria-label="Built by">
          <p className="mx-auto max-w-2xl text-body text-ink-2">
            Built by Spencer Spady, a cybersecurity student in Montréal who got
            tired of courses that teach you to pass a quiz instead of do the job
            — so he built the course he wished existed: real terminals, real
            practice, one subscription from first cert to CISSP.
          </p>
        </section>

        {/* Final CTA */}
        <section className="pb-20 text-center" aria-label="Get started">
          <div className="glass-1 rounded-card px-6 py-12">
            <h2 className="text-title font-bold text-ink-1">Your first cert is closer than you think.</h2>
            <p className="mx-auto mt-3 max-w-xl text-body text-ink-2">
              Join with Google or GitHub in one click. Your progress syncs
              across devices from day one.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {/* R-11: the hero's "Start learning free" is the page's one
                  primary CTA; this closing action is secondary. Disabled
                  when seats are full — sign-ups are closed. */}
              <Button size="lg" variant="secondary" to="/signin" icon={ArrowRight} disabled={seatsFull}>Create free account</Button>
              <Button size="lg" variant="ghost" to="/signin">Sign in</Button>
            </div>
            <ul className="mx-auto mt-6 flex max-w-md flex-col gap-2 text-left text-small text-ink-2">
              {['Free to start — no credit card', 'No password — Google or GitHub sign-in', 'Works without an account too'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={16} className="shrink-0 text-success" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <span className="text-caption text-ink-3">Road to CISSP — learn IT by doing it.</span>
          <div className="flex gap-4 text-caption text-ink-3">
            <Link to="/labs" className="hover:text-ink-1">Labs</Link>
            <Link to="/library" className="hover:text-ink-1">Library</Link>
            <Link to="/faq" className="hover:text-ink-1">FAQ</Link>
            <Link to="/pricing" className="hover:text-ink-1">Pricing</Link>
            <Link to="/privacy" className="hover:text-ink-1">Privacy</Link>
            <Link to="/terms" className="hover:text-ink-1">Terms</Link>
            {!isNative() && (<button type="button" onClick={openConsentSettings} className="hover:text-ink-1">Cookie settings</button>)}
            <Link to="/contact" className="hover:text-ink-1">Contact</Link>
            <Link to="/signin" className="hover:text-ink-1">Sign in</Link>
          </div>
        </div>
        <div className="mx-auto mt-4 flex max-w-6xl flex-wrap items-center gap-4 px-4 sm:px-6">
          <span className="text-caption text-ink-3">Follow us:</span>
          <div className="flex flex-wrap gap-4 text-caption text-ink-3">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={`Road to CISSP on ${s.label}`} className="hover:text-ink-1">{s.label}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
