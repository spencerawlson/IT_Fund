import React, { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, BookOpen, Repeat, FlaskConical, Crown, Tag, Search, Sparkles, X, LogIn, User } from 'lucide-react';
import Logo from '@/components/Logo';
import ThemeToggle from '@/components/ThemeToggle';
import { useAuth } from '@/lib/AuthContext';
import { useTutorEnabled } from '@/components/academy/tutor/TutorAssist';
import { cn } from '@/lib/utils';
import { useTutorPanel } from './TutorContext';
import { useLanguage, LanguageSwitcher } from '@/i18n/LanguageContext';

// Which URLs light up each item. Lessons, courses and paths all count as "Courses".
const COURSES = /^\/academy\/(courses|lessons|paths)(\/|$)|^\/academy\/(?!roadmap|review)[^/]+$/;
const LABS = /^\/(practice|lab|challenge|library|tracks|learning-path|roadmap|module)(\/|$)/;

function useNavItems() {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  // Courses always opens the courses index — a learner must be able to reach
  // every course from the main nav, not just the one they last opened
  // (Spencer, 2026-11-18). Resume lives on the Home dashboard instead.
  const learnTo = '/academy/courses';
  return [
    { to: '/', label: t('nav.home'), icon: Home, match: (p) => p === '/' || p === '/academy' },
    { to: learnTo, label: t('nav.courses'), icon: BookOpen, match: (p) => COURSES.test(p) },
    { to: '/academy/review', label: t('nav.review'), icon: Repeat, match: (p) => p === '/academy/review' },
    { to: '/practice', label: t('nav.labs'), icon: FlaskConical, match: (p) => LABS.test(p) },
    { to: '/academy/roadmap', label: 'Road to CISSP', short: 'CISSP', icon: Crown, match: (p) => p === '/academy/roadmap' },
    // Sidebar only: the mobile tab bar is a fixed 5-column grid, so Pricing
    // lives in the desktop sidebar (and the Landing header/footer) instead.
    // Signed-in users never see it: pricing lives on the landing page for
    // signed-out visitors; signed-in users manage their subscription from
    // their account page.
    ...(!isAuthenticated
      ? [{ to: '/pricing', label: t('nav.pricing'), icon: Tag, match: (p) => p === '/pricing', sidebarOnly: true }]
      : []),
  ];
}

function SearchForm({ onDone, autoFocus = false, className }) {
  const { t } = useLanguage();
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    const value = q.trim();
    if (!value) return;
    navigate(`/library?q=${encodeURIComponent(value)}`);
    setQ('');
    onDone?.();
  };
  return (
    <form role="search" onSubmit={submit} className={cn('relative', className)}>
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-2" aria-hidden="true" />
      <input
        type="search"
        value={q}
        autoFocus={autoFocus}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t('nav.search')}
        aria-label={t('nav.search')}
        className="h-10 w-full rounded-control border border-slate-200 bg-white pl-9 pr-3 text-small text-ink-1 outline-none placeholder:text-ink-2 focus:border-black/20"
      />
    </form>
  );
}

function TutorButton({ compact = false }) {
  const { t } = useLanguage();
  const enabled = useTutorEnabled();
  const { open, setOpen } = useTutorPanel();
  if (!enabled) return null;
  if (compact) {
    return (
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t('nav.askTutor')} className="flex h-10 w-10 items-center justify-center rounded-control text-ink-1 hover:bg-black/[0.04]">
        <Sparkles size={20} aria-hidden="true" />
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      className="flex w-full items-center gap-3 rounded-control px-3 py-2.5 text-small font-semibold text-ink-2 transition-colors hover:bg-black/[0.04] hover:text-ink-1"
    >
      <Sparkles size={18} aria-hidden="true" /> {t('nav.askTutor')}
    </button>
  );
}

/** Account entry: avatar + name when signed in, "Sign in to sync" otherwise. Links to /signin. */
function AccountMenu({ compact = false }) {
  const { t } = useLanguage();
  const { isAuthenticated, user } = useAuth();
  const avatar = isAuthenticated && user?.avatar_url;
  if (compact) {
    if (!isAuthenticated) {
      // Mobile top bar, signed out: a labeled pill, not an icon alone — the
      // icon-only version gave no visible "Sign in" anywhere on phones.
      return (
        <Link to="/signin" className="flex h-10 items-center gap-2 rounded-control px-3 text-small font-semibold text-ink-1 hover:bg-black/[0.04]">
          <LogIn size={18} aria-hidden="true" />
          <span>{t('nav.signIn')}</span>
        </Link>
      );
    }
    return (
      <Link to="/signin" aria-label={t('nav.account')} className="flex h-10 w-10 items-center justify-center rounded-control text-ink-1 hover:bg-black/[0.04]">
        {avatar ? <img src={user.avatar_url} alt="" className="h-7 w-7 rounded-full border border-black/10" /> : <LogIn size={20} aria-hidden="true" />}
      </Link>
    );
  }
  return (
    <Link to="/signin" className="flex items-center gap-3 rounded-control px-3 py-2.5 text-small font-semibold text-ink-2 transition-colors hover:bg-black/[0.04] hover:text-ink-1">
      {avatar ? <img src={user.avatar_url} alt="" className="h-6 w-6 shrink-0 rounded-full border border-black/10" /> : <User size={18} aria-hidden="true" />}
      <span className="min-w-0 truncate">{isAuthenticated ? user.display_name || t('nav.account') : t('nav.signInSync')}</span>
    </Link>
  );
}

/**
 * Whether the mobile bottom tab bar should slide out of the way. It hides
 * once the learner has scrolled a little way down the page and returns on
 * scroll up, near the top, or at the page bottom — so it never covers the
 * controls at the bottom edge of the viewport while the learner works
 * through a long page. Pure, so it is unit-testable without a DOM.
 */
export function shouldHideTabBar({ scrollY, lastScrollY, viewportHeight, scrollHeight }) {
  if (scrollY <= 120) return false;
  if (scrollY + viewportHeight >= scrollHeight - 4) return false;
  return scrollY > lastScrollY;
}

/**
 * The one navigation for the app: a sidebar from lg up, a top bar plus bottom tab bar below.
 * Lessons, quizzes and sign-in pages render outside it (full-screen focus mode).
 */
export default function AppShell() {
  const { t } = useLanguage();
  const items = useNavItems();
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [tabBarHidden, setTabBarHidden] = useState(false);
  const lastScrollY = useRef(0);

  // The mobile bottom tab bar hides while the learner scrolls down and returns
  // on scroll up (or near the top / at the page bottom), so it never sits on
  // top of the controls the learner is about to tap — seen live on the Git
  // Workflow + load balancer simulators, 2026-11-19 (clicks on "git branch",
  // "Edit file", "git add" refused as covered until the page was scrolled).
  // The pill itself is unchanged when visible; it just gets out of the way
  // while scrolling. Passive listener; setState bails out when unchanged.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setTabBarHidden(shouldHideTabBar({
        scrollY: y,
        lastScrollY: lastScrollY.current,
        viewportHeight: window.innerHeight,
        scrollHeight: document.documentElement.scrollHeight,
      }));
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen text-ink-1">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-control focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-white">
        {t('nav.skip')}
      </a>

      {/* Desktop sidebar: the site header (logo, search, navigation). Hidden below lg, where the top bar takes over.
          AWS-style shell (2026-12-07): flat white, hairline right border, flush to the edge — no glass pill. */}
      <header className="fixed inset-y-0 left-0 z-40 hidden w-60 border-r border-slate-200 bg-white lg:block">
        <div className="flex h-full flex-col p-3">
          <Link to="/app" aria-label="Road to CISSP home" className="mb-5 mt-1 px-2">
            <Logo size={30} />
          </Link>
          <SearchForm className="mb-4" />
          <nav aria-label={t('nav.main')} className="space-y-1">
            {items.map(({ to, label, icon: Icon, match }) => {
              const active = match(pathname);
              return (
                <Link
                  key={label}
                  to={to}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-control px-3 py-2.5 text-small font-semibold transition-colors',
                    active ? 'bg-black/[0.04] text-ink-1' : 'text-ink-2 hover:bg-black/[0.04] hover:text-ink-1',
                  )}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto space-y-1 border-t border-slate-200 pt-3">
            <div className="px-3 py-2"><LanguageSwitcher /></div>
            <TutorButton />
            <AccountMenu />
            <div className="flex items-center gap-3 rounded-control px-3 py-2.5 text-small font-semibold text-ink-2">
              <ThemeToggle />
              <span>{t('nav.theme')}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile top bar: flat white with a hairline bottom border, full width
          (AWS-style shell, 2026-12-07) — no glass pill, so scrolling content
          cannot ghost through it. */}
      <header className="sticky top-safe z-40 border-b border-slate-200 bg-white lg:hidden">
        <div className="flex h-14 items-center justify-between gap-2 px-3">
          {searchOpen ? (
            <>
              <SearchForm autoFocus onDone={() => setSearchOpen(false)} className="flex-1" />
              <button type="button" onClick={() => setSearchOpen(false)} aria-label={t('nav.closeSearch')} className="flex h-10 w-10 items-center justify-center rounded-control text-ink-1 hover:bg-black/[0.04]">
                <X size={20} aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <Link to="/app" aria-label="Road to CISSP home">
                <Logo size={28} />
              </Link>
              <div className="flex items-center">
                <button type="button" onClick={() => setSearchOpen(true)} aria-label={t('nav.search')} className="flex h-10 w-10 items-center justify-center rounded-control text-ink-1 hover:bg-black/[0.04]">
                  <Search size={20} aria-hidden="true" />
                </button>
                <LanguageSwitcher />
                <ThemeToggle />
                <TutorButton compact />
                <AccountMenu compact />
              </div>
            </>
          )}
        </div>
      </header>

      {/* Bottom clearance must clear the whole fixed tab bar (bar + safe area) with room to spare — pb-28 left ~8px, not enough. */}
      <main id="main" className="pb-36 lg:pb-12 lg:pl-60">
        <Outlet />
      </main>

      {/* Mobile bottom tab bar: a floating pill (Spencer, 2026-12-17 — the
          flat full-width strip looked plain). Opaque white so scrolling
          content cannot ghost through it, lifted off the bottom edge with
          the safe-area inset honoured, active tab a solid dark pill.
          Slides out of the way while scrolling down (see shouldHideTabBar),
          so it never covers the controls at the viewport's bottom edge.
          The wrapper lets taps pass through beside the pill. */}
      <nav
        aria-label={t('nav.main')}
        className={cn(
          'pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 motion-reduce:transition-none lg:hidden',
          tabBarHidden && 'translate-y-[calc(100%+1rem)]',
        )}
      >
        <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-5 gap-1 rounded-[2rem] border border-slate-200/90 bg-white/95 p-1.5 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.35)] ring-1 ring-black/[0.03] backdrop-blur-xl">
          {items.filter((item) => !item.sidebarOnly).map(({ to, label, short, icon: Icon, match }) => {
            const active = match(pathname);
            return (
              <Link
                key={label}
                to={to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-[3.75rem] touch-manipulation select-none flex-col items-center justify-center gap-0.5 rounded-full text-caption font-semibold leading-none transition-all duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/70 focus-visible:ring-offset-2 active:scale-95',
                  active
                    ? 'bg-slate-900 text-white shadow-[0_8px_20px_-8px_rgba(15,23,42,0.7)]'
                    : 'text-ink-2 hover:bg-black/[0.04] hover:text-ink-1',
                )}
              >
                <Icon size={21} strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
                <span>{short || label}</span>
                <span aria-hidden="true" className={cn('h-1 w-1 rounded-full transition-opacity', active ? 'bg-white opacity-100' : 'opacity-0')} />
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

