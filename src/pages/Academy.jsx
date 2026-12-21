import React from 'react';
import { Link } from 'react-router-dom';
import { Repeat, Crown, ArrowRight, Zap, Award, Play, Crosshair, Shield, Waves, FlaskConical, KeyRound, ArchiveRestore, Scale, HardDrive, Lock, Siren, Rocket } from 'lucide-react';
import { Button, Card, IconTile, PageContainer, PageHeader, ProgressBar, SectionHeader } from '@/components/ui-glass';
import { ContinueLearning, LearningPathCard } from '@/components/academy/ui/cards';
import { StreakFlame } from '@/components/Celebration';
import { STREAK_MILESTONES, localizedRank } from '@/lib/milestones';
import LandingView from '@/components/academy/LandingView';
import { PATHS, pathsForCourse } from '@/data/catalog';
import { DAILY_GOAL_XP, levelInfo, liveStreak, useAcademy, xpToday } from '@/lib/academy';
import { continueLearning, dueReviewCount, lessonsDone, lessonsTotal, overallProgress, pathStatus } from '@/lib/progress/engine';
import { useAuth } from '@/lib/AuthContext';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { unlockVoiceAudio } from '@/api/voice';
import { useLanguage } from '@/i18n/LanguageContext';
import { localizedMissionTitle } from '@/data/missions';

/** Streak flame, today's XP vs the daily goal, and current rank. Read-only over the game engine.
 *  `compact` renders one quiet line under the next lesson instead of the full
 *  stats card — the dashboard hero is the lesson, not the streak. */
function StreakWidget({ state, compact }) {
  const { t, tn, lang } = useLanguage();
  const streak = liveStreak(state);
  const today = xpToday(state);
  const { rank } = levelInfo(state.xp || 0);

  if (compact) {
    return (
      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-small text-ink-2" aria-label={t('academy.studyStats')}>
        <span className="inline-flex items-center gap-1.5">
          <StreakFlame streak={streak} size={16} />
          {tn('academy.streak', streak)}
        </span>
        <span aria-hidden="true">·</span>
        <span>{t('academy.xpToday', { today, goal: DAILY_GOAL_XP })}</span>
        <span aria-hidden="true">·</span>
        <span>{localizedRank(rank, lang)}</span>
        <span aria-hidden="true">·</span>
        <Link to="/academy/badges" className="font-semibold text-ink-2 transition hover:text-ink-1">
          {t('academy.badges')}
        </Link>
      </p>
    );
  }

  const pct = Math.min(100, Math.round((today / DAILY_GOAL_XP) * 100));

  return (
    <Card variant="flat" padding="md" aria-label={t('academy.studyStats')}>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="flex items-center gap-3">
          <StreakFlame streak={streak} />
          <div>
            <p className={`text-heading text-ink-1 ${STREAK_MILESTONES.includes(streak) ? 'count-pop' : ''}`} key={streak}>{tn('academy.days', streak)}</p>
            <p className="text-caption text-ink-2">{t('academy.studyStreak')}</p>
          </div>
        </div>
        <div className="min-w-[11rem] flex-1">
          <div className="mb-1.5 flex items-center justify-between text-caption text-ink-2">
            <span className="inline-flex items-center gap-1"><Zap size={12} aria-hidden="true" /> {t('academy.todayXp')}</span>
            <span>{today} / {DAILY_GOAL_XP}</span>
          </div>
          <ProgressBar value={pct} label={t('academy.todayXpProgress')} showValue={false} tone="ink" />
        </div>
        <div className="flex items-center gap-3">
          <IconTile icon={Award} color="#f59e0b" />
          <div>
            <p className="text-heading text-ink-1">{localizedRank(rank, lang)}</p>
            <p className="text-caption text-ink-2">{t('academy.currentRank')}</p>
          </div>
        </div>
        <Link to="/academy/badges" className="ml-auto inline-flex items-center gap-1 text-small font-semibold text-ink-2 transition hover:text-ink-1">
          {t('academy.badges')} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}

/** When reviews are due, this takes the top hero slot so the reps actually happen.
 *  Stacks on phones: a horizontal row squeezes the copy to one word per line
 *  (icon + button leave ~77px for the text at 430px). Copy unchanged. */
function ReviewHero({ due }) {
  const { t, tn } = useLanguage();
  return (
    <Card as="section" variant="flat" padding="lg" aria-labelledby="review-hero-heading" className="mt-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <IconTile icon={Repeat} color="#f59e0b" size="lg" />
          <div className="min-w-0 flex-1">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{t('academy.spaced')}</p>
            <h2 id="review-hero-heading" className="mt-1 text-heading text-ink-1">
              {tn('academy.due', due)}
            </h2>
            <p className="mt-1 text-small text-ink-2">{t('academy.dueText')}</p>
          </div>
        </div>
        {/* The page's one solid black CTA (R-11) when reviews are due — the
            ContinueLearning action below is demoted to plain in that case. */}
        <Button to="/academy/review" size="lg" variant="navy" icon={Play} className="w-full justify-center sm:w-auto">{t('academy.startReview')}</Button>
      </div>
    </Card>
  );
}

/** Home: reviews first when due, then the one next lesson, then where you are on your path. */
const LANDING_TITLE = 'Road to CISSP — Networking, Security & Cloud Training';

// Missions on the home page (audit B-25, Spencer 2026-11-16): until now the
// three missions were reachable only from a lesson handoff, so a signed-in
// learner could not find them from home. Names + descriptions come from
// src/data/missions.js (callsigns + briefs); duration, difficulty and XP
// come from backend/labs/missions.py where recorded — nothing is invented.
// Operation Glasshouse has no backend mission record and no /missions page
// (no op-glasshouse anywhere in src or backend), so it links to its lab
// instead of a mission page that would 404.
const HOME_MISSIONS = [
  {
    to: '/labs/sec-pentest-web-001',
    icon: Crosshair,
    title: 'Operation Glasshouse',
    textKey: 'academy.mission.glasshouse',
    metaKey: null, // no duration/difficulty recorded for this mission
  },
  {
    to: '/missions/op-broken-shield',
    icon: Shield,
    title: 'Operation Broken Shield',
    textKey: 'academy.mission.brokenShield',
    metaKey: 'academy.meta.beginner',
  },
  {
    to: '/missions/op-packet-flood',
    icon: Waves,
    title: 'Operation Packet Flood',
    textKey: 'academy.mission.packetFlood',
    metaKey: 'academy.meta.intermediate',
  },
  // CISSP Phase 2 decision-board missions (no lab).
  {
    to: '/missions/op-access-after-transfer',
    icon: KeyRound,
    title: 'Access After the Transfer',
    textKey: 'academy.mission.accessTransfer',
    metaKey: 'academy.meta.decision',
  },
  {
    to: '/missions/op-restore-before-signoff',
    icon: ArchiveRestore,
    title: 'Restore Before You Sign Off',
    textKey: 'academy.mission.restoreSignoff',
    metaKey: 'academy.meta.decision',
  },
  // Audit 2026-12-21 item 5: decision-board missions for CISSP domains
  // 1, 2, 3, 7 and 8, so missions cover all eight domains.
  {
    to: '/missions/op-risk-accepted-in-silence',
    icon: Scale,
    title: 'Risk Accepted in Silence',
    textKey: 'academy.mission.riskSilence',
    metaKey: 'academy.meta.decision',
  },
  {
    to: '/missions/op-unlabelled-drive',
    icon: HardDrive,
    title: 'The Unlabelled Drive',
    textKey: 'academy.mission.unlabelledDrive',
    metaKey: 'academy.meta.decision',
  },
  {
    to: '/missions/op-shared-key',
    icon: Lock,
    title: 'One Key, Every Door',
    textKey: 'academy.mission.sharedKey',
    metaKey: 'academy.meta.decision',
  },
  {
    to: '/missions/op-alert-that-waited',
    icon: Siren,
    title: 'The Alert That Waited',
    textKey: 'academy.mission.alertWaited',
    metaKey: 'academy.meta.decision',
  },
  {
    to: '/missions/op-release-under-pressure',
    icon: Rocket,
    title: 'Release Under Pressure',
    textKey: 'academy.mission.releasePressure',
    metaKey: 'academy.meta.decision',
  },
];

export default function Academy() {
  const { t, lang } = useLanguage();
  const state = useAcademy();
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const studied = Object.keys(state.lessons || {}).length > 0;
  useDocumentTitle(studied ? t('academy.documentTitle') : LANDING_TITLE);
  // The first-run marketing landing (with "Free to start · No account needed") is for logged-OUT
  // visitors only. A signed-in user with no progress yet gets the dashboard's "Welcome to Road to
  // CISSP" state instead — showing them "no account needed" while they're logged in is wrong.
  if (!studied) {
    if (isLoadingAuth) return null;                 // still checking the session; don't flash either view
    if (!isAuthenticated) return <LandingView />;
  }
  const next = continueLearning(state);
  const due = dueReviewCount(state);
  // The path you're on: the first one that contains your next lesson's course.
  const currentPath =
    (next && pathsForCourse(next.lesson.courseSlug)[0]) ||
    PATHS.find((p) => ['in-progress', 'not-started'].includes(pathStatus(state, p)));

  return (
    <PageContainer>
      <PageHeader
        title={studied ? t('academy.welcomeBack') : t('academy.welcome')}
        description={studied ? t('academy.welcomeBackText') : t('academy.welcomeText')}
      />

      {due > 0 && <ReviewHero due={due} />}

      <div className="mt-6">
        <ContinueLearning state={state} next={next} secondary={due > 0} />
      </div>

      {/* The streak only appears once the first lesson is done — "0 days /
          0 XP" is noise before a new learner has done anything. It sits
          below the lesson as one quiet line, not a stats card. */}
      {studied && <StreakWidget state={state} compact />}

      {due === 0 && studied && (
        <Card to="/academy/review" variant="flat" className="mt-4">
          <div className="flex items-center gap-4">
            <IconTile icon={Repeat} />
            <div className="min-w-0 flex-1">
              <p className="text-heading text-ink-1">{t('academy.reviewEarlier')}</p>
              <p className="mt-0.5 text-small text-ink-2">
                {t('academy.nothingDue')}
              </p>
            </div>
            <ArrowRight size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
          </div>
        </Card>
      )}

      <section aria-labelledby="progress-heading" className="mt-12">
        <SectionHeader
          id="progress-heading"
          title={t('academy.yourProgress')}
          action={
            <Link to="/academy/paths" className="text-small font-semibold text-ink-2 hover:text-ink-1">
              {t('academy.allPaths')}
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {currentPath && <LearningPathCard state={state} path={currentPath} />}
          <Card to="/academy/roadmap" variant="flat">
            <IconTile icon={Crown} />
            <h3 className="mt-4 text-heading text-ink-1">Road to CISSP</h3>
            <p className="mt-1 text-small text-ink-2">{t('academy.roadText')}</p>
            <p className="mt-3 text-small text-ink-2">{t('common.lessonsComplete', { done: lessonsDone(state), total: lessonsTotal })}</p>
            <ProgressBar className="mt-4" value={overallProgress(state)} label={t('common.overallProgress')} tone="ink" />
          </Card>
        </div>
      </section>

      {/* B-25: missions were invisible from home — no section, no nav link.
          Each card names and describes one mission and links to its page. */}
      <section aria-labelledby="missions-heading" className="mt-12">
        <SectionHeader
          id="missions-heading"
                    title={t('academy.missions')}
          description={t('academy.missionsText')}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_MISSIONS.map(({ to, icon: Icon, title, textKey, metaKey }) => (
            <Card key={title} to={to} variant="flat" tone="peach" padding="lg" onClick={() => unlockVoiceAudio()}>
              <IconTile icon={Icon} />
              <h3 className="mt-3 text-heading font-semibold text-ink-1">{localizedMissionTitle(title, lang)}</h3>
              <p className="mt-2 text-body text-ink-2">{t(textKey)}</p>
              {metaKey && <p className="mt-3 text-small font-semibold text-ink-2">{t(metaKey)}</p>}
            </Card>
          ))}
        </div>
      </section>

      {/* B-25: a way into the labs from home. Link only — the clickable lab
          list itself is B-04 and is not rebuilt here. */}
      <section aria-labelledby="labs-heading" className="mt-12">
        <SectionHeader id="labs-heading" title={t('academy.handsOnLabs')} />
        <Card to="/labs" variant="flat" padding="lg">
          <div className="flex items-center gap-4">
            <IconTile icon={FlaskConical} />
            <div className="min-w-0 flex-1">
              <p className="text-heading text-ink-1">{t('academy.openLabConsole')}</p>
              <p className="mt-0.5 text-small text-ink-2">
                {t('academy.labConsoleText')}
              </p>
            </div>
            <ArrowRight size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
          </div>
        </Card>
      </section>
    </PageContainer>
  );
}
