import React, { useEffect } from 'react';
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ErrorBoundary from '@/components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import CookieConsent from '@/components/CookieConsent';
import { loadAnalytics } from '@/lib/analytics';
import { readConsent } from '@/lib/consent';
import { isNative } from '@/lib/native';
import GlobalTutorChat from '@/components/academy/tutor/GlobalTutorChat';
import { CelebrationHost } from '@/components/Celebration';
import AcronymTooltips from '@/components/AcronymTooltips';
import AppShell from '@/components/shell/AppShell';
import { TutorProvider } from '@/components/shell/TutorContext';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';
import { localeFromPath } from '@/seo/localizedSeo';
import { captureAttributionTag } from '@/lib/attribution';
// Eager: the first-paint / common entry pages. Everything heavy or secondary is
// lazy-loaded below so it doesn't bloat the initial bundle (the Three.js-backed
// Visual Lab and lab workspace especially). Lazy routes render inside the
// <Suspense> wrapper around <Routes>.
import Landing from './pages/Landing';
import SignIn from './pages/SignIn';

// Lazy (code-split): heavy (Three.js) or secondary routes.
const Academy = React.lazy(() => import('./pages/Academy'));
const AcademyTrack = React.lazy(() => import('./pages/AcademyTrack'));
const CisspRoadmap = React.lazy(() => import('./pages/CisspRoadmap'));
const CisspGlossary = React.lazy(() => import('./pages/academy/CisspGlossary'));
const Practice = React.lazy(() => import('./pages/Practice'));
const Pricing = React.lazy(() => import('./pages/Pricing'));
const CramKit = React.lazy(() => import('./pages/CramKit'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const Terms = React.lazy(() => import('./pages/Terms'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Faq = React.lazy(() => import('./pages/Faq'));
const Home = React.lazy(() => import('./pages/Home'));
const Module = React.lazy(() => import('./pages/Module'));
const Lab = React.lazy(() => import('./pages/Lab'));
const Admin = React.lazy(() => import('./pages/admin/Admin'));
const Roadmap = React.lazy(() => import('./pages/Roadmap'));
const Challenge = React.lazy(() => import('./pages/Challenge'));
const Tracks = React.lazy(() => import('./pages/Tracks'));
const LearningPath = React.lazy(() => import('./pages/LearningPath'));
const RegistryEditor = React.lazy(() => import('./pages/RegistryEditor'));
const AcademyPlay = React.lazy(() => import('./pages/AcademyPlay'));
const AcademyLesson = React.lazy(() => import('./pages/AcademyLesson'));
const PathsIndex = React.lazy(() => import('./pages/academy/Paths').then((m) => ({ default: m.PathsIndex })));
const PathDetail = React.lazy(() => import('./pages/academy/Paths').then((m) => ({ default: m.PathDetail })));
const CoursesIndex = React.lazy(() => import('./pages/academy/Courses').then((m) => ({ default: m.CoursesIndex })));
const CourseDetail = React.lazy(() => import('./pages/academy/Courses').then((m) => ({ default: m.CourseDetail })));
const ModuleDetail = React.lazy(() => import('./pages/academy/Courses').then((m) => ({ default: m.ModuleDetail })));
const LessonView = React.lazy(() => import('./pages/academy/LessonView'));
const Badges = React.lazy(() => import('./pages/academy/Badges'));
const PracticeExam = React.lazy(() => import('./pages/academy/PracticeExam'));
const SecplusPracticeExam = React.lazy(() => import('./pages/academy/SecplusPracticeExam'));
const CertPracticeExam = React.lazy(() => import('./pages/academy/CertPracticeExam'));
const CisspDiagnostic = React.lazy(() => import('./pages/academy/CisspDiagnostic'));
const LabWorkspace = React.lazy(() => import('./pages/LabWorkspace'));
const MissionBriefing = React.lazy(() => import('./pages/MissionBriefing'));
const MissionWorkspace = React.lazy(() => import('./pages/MissionWorkspace'));
const LabLauncher = React.lazy(() => import('./pages/LabLauncher'));
const LabProgress = React.lazy(() => import('./pages/LabProgress'));
// Guides (AI-visibility fix, Nov 2026): public, prerendered, in the sitemap.
const BestSelfPacedCissp = React.lazy(() => import('./pages/guides/BestSelfPacedCissp'));
const HandsOnLabsCissp = React.lazy(() => import('./pages/guides/HandsOnLabsCissp'));
const HowToChooseCissp = React.lazy(() => import('./pages/guides/HowToChooseCissp'));
const HowLongCisspTakes = React.lazy(() => import('./pages/guides/HowLongCisspTakes'));
// Localized study guides (2026-12-17): written in en/fr-FR/es together,
// in the hreflang cluster (src/seo/localizedSeo.js).
const SecurityPlusStudyGuide = React.lazy(() => import('./pages/guides/SecurityPlusStudyGuide'));
const CisspStudyGuide = React.lazy(() => import('./pages/guides/CisspStudyGuide'));
const JoinClass = React.lazy(() => import('./pages/JoinClass'));
const Teach = React.lazy(() => import('./pages/Teach'));
const Schools = React.lazy(() => import('./pages/Schools'));
const Reviews = React.lazy(() => import('./pages/Reviews'));

// Dev-only design system preview; not bundled into production builds.
const DesignSystem = import.meta.env.DEV ? React.lazy(() => import('./pages/DesignSystem')) : null;

// A /fr or /es URL is the language choice: keep the UI language in sync
// with the prefix on first load, deep links and back/forward navigation.
// English (unprefixed) URLs never force English — a stored fr/es preference
// still renders the UI in that language there, as before; the hreflang
// cluster in <head> is what tells crawlers which URL is which language.
function LocaleRouteSync() {
  const { pathname } = useLocation();
  const { lang, setLang } = useLanguage();
  useEffect(() => {
    const routeLang = localeFromPath(pathname);
    if (routeLang && routeLang !== lang) setLang(routeLang);
  }, [pathname, lang, setLang]);
  return null;
}

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Capture a Ventoryn campaign tag from the URL once per load,
  // regardless of which page a signed link points to. First touch
  // only — see src/lib/attribution.js.
  useEffect(() => {
    captureAttributionTag();
  }, []);

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-ink-3 border-t-ink-1 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app. Suspense covers the lazy (code-split) routes with a
  // centered spinner while a route chunk loads.
  return (
    <React.Suspense
      fallback={(
        <div className="fixed inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-ink-3 border-t-ink-1 rounded-full animate-spin"></div>
        </div>
      )}
    >
    <Routes>
      {/* Pages inside the app shell: one sidebar (desktop) / tab bar (mobile) navigation. */}
      <Route element={<AppShell />}>
        <Route path="/app" element={<Academy />} />
        <Route path="/academy" element={<Navigate to="/app" replace />} />
        <Route path="/academy/roadmap" element={<CisspRoadmap />} />
        <Route path="/academy/cissp/glossary" element={<CisspGlossary />} />
        <Route path="/academy/paths" element={<PathsIndex />} />
        <Route path="/fr/academy/paths" element={<PathsIndex />} />
        <Route path="/es/academy/paths" element={<PathsIndex />} />
        <Route path="/academy/paths/:slug" element={<PathDetail />} />
        <Route path="/academy/courses" element={<CoursesIndex />} />
        <Route path="/fr/academy/courses" element={<CoursesIndex />} />
        <Route path="/es/academy/courses" element={<CoursesIndex />} />
        <Route path="/academy/courses/:courseSlug" element={<CourseDetail />} />
        <Route path="/academy/courses/:courseSlug/:moduleSlug" element={<ModuleDetail />} />
        <Route path="/academy/lessons/:lessonId" element={<LessonView />} />
        <Route path="/academy/badges" element={<Badges />} />
        <Route path="/academy/:trackId" element={<AcademyTrack />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/join/:code" element={<JoinClass />} />
        <Route path="/teach" element={<Teach />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/library" element={<Home />} />
        <Route path="/module/:moduleId" element={<Module />} />
        <Route path="/lab" element={<Lab />} />
      {/* Admin: Spencer-only, password-gated, direct URL only — never in the nav. */}
      <Route path="/admin" element={<Admin />} />
        <Route path="/tracks" element={<Tracks />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/challenge" element={<Challenge />} />
        <Route path="/learning-path" element={<LearningPath />} />
        <Route path="/registry" element={<RegistryEditor />} />
      </Route>

      {/* Public front door: the marketing landing. Signed-in visitors go straight to /app. */}
      <Route path="/" element={<Landing />} />
      <Route path="/fr" element={<Landing />} />
      <Route path="/es" element={<Landing />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/cram-kit" element={<CramKit />} />
      <Route path="/fr/pricing" element={<Pricing />} />
      <Route path="/es/pricing" element={<Pricing />} />
      <Route path="/schools" element={<Schools />} />
      <Route path="/fr/schools" element={<Schools />} />
      <Route path="/es/schools" element={<Schools />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/guides/best-self-paced-cissp-courses" element={<BestSelfPacedCissp />} />
      <Route path="/guides/hands-on-labs-cissp" element={<HandsOnLabsCissp />} />
      <Route path="/guides/how-to-choose-cissp-course" element={<HowToChooseCissp />} />
      <Route path="/guides/how-long-does-cissp-take" element={<HowLongCisspTakes />} />
      <Route path="/guides/security-plus-study-guide" element={<SecurityPlusStudyGuide />} />
      <Route path="/fr/guides/security-plus-study-guide" element={<SecurityPlusStudyGuide />} />
      <Route path="/es/guides/security-plus-study-guide" element={<SecurityPlusStudyGuide />} />
      <Route path="/guides/cissp-study-guide" element={<CisspStudyGuide />} />
      <Route path="/fr/guides/cissp-study-guide" element={<CisspStudyGuide />} />
      <Route path="/es/guides/cissp-study-guide" element={<CisspStudyGuide />} />
      <Route path="/reviews" element={<Reviews />} />

      {/* Catch-all (R-05): every path no route above matches renders the 404
          page. It lives here, outside the app shell, so an unknown public
          path shows the standalone 404 instead of the sidebar shell — and
          the edge (vercel.json + public/404.html) answers the same paths
          with a real HTTP 404, not the SPA shell with a 200. */}
      <Route path="*" element={<PageNotFound />} />

      {/* Focus mode: lessons, quizzes, assessments, review and labs run full-screen, no navigation. */}
      <Route path="/labs" element={<LabLauncher />} />
      <Route path="/labs/progress" element={<LabProgress />} />
      <Route path="/labs/:labId" element={<LabWorkspace />} />
      {/* Missions are two screens: /missions/:missionId is the briefing
          (the 3D SOC room, route-lazy — three.js loads only here), which
          redirects to /missions/:missionId/terminal when it finishes. */}
      <Route path="/missions/:missionId" element={<MissionBriefing />} />
      <Route path="/missions/:missionId/terminal" element={<MissionWorkspace />} />
      <Route path="/academy/exam" element={<PracticeExam />} />
      <Route path="/academy/cissp/diagnostic" element={<CisspDiagnostic />} />
      <Route path="/academy/security-plus/exam" element={<SecplusPracticeExam />} />
      <Route path="/academy/cert/:certId/exam" element={<CertPracticeExam />} />
      <Route path="/academy/review" element={<AcademyPlay kind="review" />} />
      <Route path="/academy/:trackId/lesson/:deckId" element={<AcademyLesson />} />
      <Route path="/academy/:trackId/deck/:deckId" element={<AcademyPlay kind="deck" />} />
      <Route path="/academy/:trackId/boss/:tierId" element={<AcademyPlay kind="boss" />} />
      {DesignSystem && (
        <Route path="/design" element={<DesignSystem />} />
      )}
    </Routes>
    </React.Suspense>
  );
};


function App({ RouterComponent = Router, routerProps = {}, initialAuth }) {
  // Consent-gated analytics (R-04): a returning visitor who already
  // accepted gets the tags on load; a first visit waits for the banner.
  // No-op during the SSR prerender (no document / no stored choice there).
  // Never in the native app: it does not track, and the cookie prompt
  // Apple flags under Guideline 5.1.2(i) never appears there.
  useEffect(() => {
    if (!isNative() && readConsent() === 'accepted') loadAnalytics();
  }, []);

  const initialLang = localeFromPath(
    routerProps.location || (typeof window !== 'undefined' ? window.location.pathname : ''),
  ) || undefined;
  return (
    <ThemeProvider>
    <LanguageProvider initialLang={initialLang}>
    <AuthProvider initialAuth={initialAuth}>
      <QueryClientProvider client={queryClientInstance}>
        <RouterComponent {...routerProps}>
          <LocaleRouteSync />
          <ScrollToTop />
          <div className="relative isolate min-h-screen bg-background text-ink-1">
            <TutorProvider>
              {/* Last line of defence: a crash below here shows a message, not a blank page. */}
              <ErrorBoundary label="Page">
                <AuthenticatedApp />
              </ErrorBoundary>
              <ErrorBoundary label="Tutor">
                <GlobalTutorChat />
              </ErrorBoundary>
              <CelebrationHost />
              <ErrorBoundary label="Acronyms">
                <AcronymTooltips />
              </ErrorBoundary>
              <ErrorBoundary label="Consent">
                <CookieConsent />
              </ErrorBoundary>
            </TutorProvider>
          </div>
        </RouterComponent>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
    </LanguageProvider>
    </ThemeProvider>
  )
}

export default App