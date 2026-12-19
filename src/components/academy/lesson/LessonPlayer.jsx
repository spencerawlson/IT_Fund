import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { X, Check, Layers, ArrowRight, History, RotateCcw, Loader2 } from 'lucide-react';
import {
  useAcademy, gradeCard, awardXp, completeLesson, checkDeckMastered, buildQuestions, XP,
  saveLessonProgress, clearLessonProgress,
} from '@/lib/academy';
import { getDeck } from '@/data/academy';
import { getDeckContent, getLessonContent, resolveCards } from '@/lib/content';
import { aggregatePracticeLang } from '@/lib/englishNotice';
import { PracticeEnglishNotice } from '@/components/academy/EnglishContentNotice';
import { continueLearning, pastLessonCards, PASS_PCT } from '@/lib/progress/engine';
import { playerHref, localizeTrack, localizeLesson } from '@/data/catalog';
import { MISSION_FOR_LESSON } from '@/data/missions';
import MissionHandoff from './MissionHandoff';
import LessonSlideCarousel from './LessonSlideCarousel';
import RichText from '../RichText';
import { Button, Card, ProgressBar } from '@/components/ui-glass';
import { ACTION } from '@/lib/design/tokens';
import { ChoiceStep, OrderStep, NumericStep, WidgetStep } from './steps';
import { useLanguage } from '@/i18n/LanguageContext';

const STEP_COMPONENTS = { choice: ChoiceStep, order: OrderStep, numeric: NumericStep, widget: WidgetStep };
/** Questions from earlier lessons that open every lesson, so old material keeps coming back. */
const WARMUP_COUNT = 4;

/**
 * A lesson is planned as a list of small descriptors so it can be saved and resumed exactly:
 * w = warm-up card from an earlier lesson, p = puzzle, c = this lesson's card, r = retry of a missed card.
 */
// A lesson bundle: the deck's full cards + puzzles plus every card the plan can
// reference (this lesson's warm-ups and any card ids a saved plan still points
// at), with per-deck distractor pools. Built once per deck in the component.
// Plan steps carry deckId (PR 3): card ids are stable UUIDs now, so the deck
// can no longer be parsed out of the id — the step must say where it came from.
export function planLesson(state, fullDeck, warmupCards) {
  const warmup = warmupCards.map((c) => ({ k: 'w', id: c.id, deckId: c.deckId }));
  const questions = buildQuestions(fullDeck.cards, fullDeck.cards, fullDeck.cards.length).map((q) => ({ k: 'c', id: q.card.id, deckId: q.card.deckId }));
  const puzzles = (fullDeck.puzzles || []).map((p) => ({ k: 'p', id: p.id }));
  // The deck's hands-on puzzles are spread through its questions (the first one opens as a hook).
  const plan = [...warmup];
  const gap = puzzles.length > 1 ? Math.max(2, Math.floor(questions.length / puzzles.length)) : 0;
  let p = 0;
  questions.forEach((q, i) => {
    if (p < puzzles.length && (i === 0 || (gap && i % gap === 0))) plan.push(puzzles[p++]);
    plan.push(q);
  });
  while (p < puzzles.length) plan.push(puzzles[p++]);
  return plan;
}

export function toStep(item, bundle) {
  const { fullDeck, cardsById, cardsByDeck } = bundle;
  if (item.k === 'p') return fullDeck.puzzles.find((p) => p.id === item.id) || null;
  const card = cardsById.get(item.id);
  if (!card) return null; // content changed since this lesson was saved
  const source = getDeck(card.deckId);
  const pool = cardsByDeck.get(card.deckId) || fullDeck.cards;
  const [q] = buildQuestions([card], pool, 1);
  const suffix = { c: '', r: '-review', w: '-warm' }[item.k];
  return { type: 'choice', ...q, id: `${card.id}${suffix}`, review: item.k === 'r', warmup: item.k === 'w', fromDeck: source.title };
}

const toSteps = (plan, bundle) => plan.map((item) => toStep(item, bundle)).filter(Boolean);

function freshSession(state, bundle) {
  const plan = planLesson(state, bundle.fullDeck, bundle.warmupCards);
  return { plan, steps: toSteps(plan, bundle), index: -1, tries: {}, retried: [] };
}

function savedSession(state, bundle) {
  const saved = state.resume;
  if (saved?.deckId !== bundle.fullDeck.id || !saved.plan?.length) return null;
  const steps = toSteps(saved.plan, bundle);
  if (!steps.length || saved.index >= steps.length) return null;
  return { plan: saved.plan, steps, index: -1, resumeAt: saved.index, tries: saved.tries || {}, retried: saved.retried || [] };
}

export default function LessonPlayer({ track: rawTrack, deck: rawDeck }) {
  const state = useAcademy();
  const { lang, t } = useLanguage();
  const track = localizeTrack(rawTrack, lang);
  const deck = localizeLesson(rawDeck, lang);
  // Card bodies for this lesson: free decks are bundled; premium decks come
  // from the entitled content API. The session is built once the bundle
  // lands (and rebuilt on retry); until then this is a loading state.
  const [bundle, setBundle] = useState(null);
  const [bundleError, setBundleError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [session, setSession] = useState(null);
  useEffect(() => {
    let live = true;
    setBundle(null);
    setBundleError(null);
    setSession(null); // a new deck builds a new session; never reuse the old one
    (async () => {
      try {
        const deckContent = await getDeckContent(deck.id, lang);
        const { cards, puzzles } = deckContent;
        const fullDeck = { ...deck, cards, puzzles };
        // Warm-ups for a fresh plan, plus every card id a saved plan still
        // points at (plan steps carry deckId since PR 3 — the deck is never
        // parsed out of the id any more).
        const warmupStubs = pastLessonCards(state, deck.id, WARMUP_COUNT);
        const saved = state.resume?.deckId === deck.id ? state.resume.plan || [] : [];
        const savedStubs = saved.filter((i) => i.k !== 'p').map((i) => ({ id: i.id, deckId: i.deckId }));
        const extra = await resolveCards([...warmupStubs, ...savedStubs], lang);
        const cardsById = new Map(cards.map((c) => [c.id, c]));
        const cardsByDeck = new Map([[deck.id, cards]]);
        // Practice language across this deck + every warm-up/saved deck
        // the plan draws from, so the intro can warn instead of serving
        // silent English under a translated UI.
        const practiceDecks = [deckContent];
        for (const c of extra) {
          cardsById.set(c.id, c);
          if (!cardsByDeck.has(c.deckId)) {
            const source = await getDeckContent(c.deckId, lang);
            cardsByDeck.set(c.deckId, source.cards);
            practiceDecks.push(source);
          }
        }
        const next = {
          fullDeck, cardsById, cardsByDeck,
          warmupCards: extra.filter((c) => warmupStubs.some((w) => w.id === c.id)),
          practice: aggregatePracticeLang(practiceDecks),
        };
        if (!live) return;
        setBundle(next);
        setSession((prev) => prev ?? (savedSession(state, next) || freshSession(state, next)));
      } catch (err) {
        if (live) setBundleError(err);
      }
    })();
    return () => { live = false; };
    // The plan is fixed when the lesson opens; progress updates must not re-roll it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck.id, reloadKey, lang]);

  const [done, setDone] = useState(false);
  // One accent everywhere: selections, highlights and buttons use the action colour, not the course colour.
  const color = ACTION.action;

  const onComplete = (firstTry) => {
    if (step.type === 'choice') {
      const xp = step.warmup ? (firstTry ? XP.flashKnown : XP.flashAgain) : step.review ? (firstTry ? 5 : 0) : firstTry ? XP.quizCorrect : 0;
      gradeCard(step.card.id, firstTry, xp, step.card.rev);
    } else {
      awardXp(firstTry ? XP.puzzleSolved : 5);
    }
    let { plan, steps: nextSteps, tries: nextTries, retried } = session;
    // Only this lesson's own questions and puzzles count towards its score.
    if (!step.review && !step.warmup) {
      nextTries = { ...nextTries, [step.id]: firstTry };
      // A missed question comes back once at the end, Brilliant/Duolingo style.
      if (!firstTry && step.type === 'choice' && !retried.includes(step.id)) {
        retried = [...retried, step.id];
        plan = [...plan, { k: 'r', id: step.card.id, deckId: step.card.deckId }];
        nextSteps = [...nextSteps, { ...step, review: true, id: `${step.id}-review` }];
      }
    }
    if (index + 1 >= nextSteps.length) {
      finish(nextTries);
      setSession({ ...session, plan, steps: nextSteps, tries: nextTries, retried });
      return;
    }
    setSession({ ...session, plan, steps: nextSteps, tries: nextTries, retried, index: index + 1 });
    saveLessonProgress({ deckId: deck.id, plan, index: index + 1, tries: nextTries, retried });
  };

  const finish = (finalTries) => {
    const vals = Object.values(finalTries);
    const pct = vals.length ? Math.round((vals.filter(Boolean).length / vals.length) * 100) : 0;
    clearLessonProgress(deck.id);
    completeLesson(deck.id, pct);
    checkDeckMastered(bundle?.fullDeck || deck);
    if (pct >= 80) confetti({ particleCount: 140, spread: 75, origin: { y: 0.65 }, colors: [color, '#ffffff', '#FBBF24'] });
    setDone(true);
  };

  const start = () => setSession((s) => ({ ...s, index: s.resumeAt ?? 0, resumeAt: undefined }));
  const restart = () => {
    clearLessonProgress(deck.id);
    if (!bundle) return;
    setSession({ ...freshSession(state, bundle), index: 0 });
    setDone(false);
  };

  // The session is built together with the bundle (see the effect above), so
  // both are null until the async load lands. Reading the session above this
  // guard crashed the first render ("Cannot destructure property 'steps'").
  if (!bundle || !session) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center px-4 text-center">
        {bundleError ? (
          <>
            <p className="text-title font-bold text-ink-1">{t('lesson.loadFailed')}</p>
            <p className="mt-2 text-body text-ink-2">{t('lesson.loadFailedText')}</p>
            <div className="mt-6 flex gap-2">
              <Button variant="secondary" icon={RotateCcw} onClick={() => setReloadKey((k) => k + 1)}>{t('common.retry')}</Button>
              <Button to="/app">{t('lesson.exit')}</Button>
            </div>
          </>
        ) : (
          <>
            <Loader2 size={28} className="animate-spin text-action" aria-hidden="true" />
            <p className="mt-4 text-body text-ink-2">{t('lesson.loadingDeck', { title: deck.title })}</p>
          </>
        )}
      </div>
    );
  }

  // Only reachable once the bundle — and therefore the session — has loaded.
  const { steps, index, tries } = session;

  const step = steps[index];
  const StepComponent = step ? STEP_COMPONENTS[step.type] : null;

  const progress = done ? 100 : index < 0 ? 0 : Math.round((index / steps.length) * 100);

  return (
    <div className="flex min-h-[100dvh] flex-col">
      {/* Top bar: exit, progress, position. No site navigation in a lesson. */}
      <header className="sticky top-safe z-30 px-3 pt-3 sm:px-6 sm:pt-5">
        <div className="glass-1 nav-solid mx-auto flex w-full max-w-2xl items-center gap-3 rounded-card px-2 py-2 sm:px-3 lg:max-w-6xl">
          <Button to="/app" variant="ghost" icon={X} aria-label={t('lesson.exitSavedAria')} title={t('lesson.placeSaved')} className="w-10 shrink-0 px-0" />
          <ProgressBar value={progress} label={t('lesson.progress')} showValue={false} className="flex-1" />
          <span className="w-16 shrink-0 text-right text-small tabular-nums text-ink-2">
            {done ? t('lesson.done') : index < 0 ? t('lesson.stepsCount', { n: steps.length }) : `${index + 1} / ${steps.length}`}
          </span>
        </div>
      </header>

      {/* Adapt to the client (Spencer, 2026-12-17 photo): phones/tablets
          stay one focused column; on desktop the lesson intro's slide
          stage + outline need the monitor's width — capping the player
          at max-w-2xl squeezed the stage to ~380px beside the outline. */}
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-72 pt-6 sm:px-6 sm:pt-10 lg:max-w-6xl lg:px-8">
        {done ? (
          <Complete deck={deck} state={state} tries={tries} onRetry={restart} />
        ) : index < 0 ? (
          <Intro deck={deck} track={track} steps={steps} resumeAt={session.resumeAt} onStart={start} onRestart={restart} practice={bundle.practice} />
        ) : (
          <div key={step.id} className="animate-rise mx-auto w-full max-w-3xl">
            <StepComponent step={step} color={color} onComplete={onComplete} meta={{ track: track.title, topic: deck.title, lang }} />
          </div>
        )}
      </main>
    </div>
  );
}

/** Fixed bottom action bar, above the safe area. */
function ActionBar({ children }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-safe sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl gap-2 lg:max-w-3xl">{children}</div>
    </div>
  );
}

function Intro({ deck, track, steps, resumeAt, onStart, onRestart, practice }) {
  const { lang, t } = useLanguage();
  const puzzles = steps.filter((s) => s.type !== 'choice').length;
  const warmups = steps.filter((s) => s.warmup).length;
  const resuming = resumeAt > 0;
  // The lesson's slide deck: same entitled fetch LessonView uses, so the
  // deck renders exactly where the reading body would — free lessons from
  // the bundle, premium lessons from the API (gated upstream by
  // AcademyLesson's paywall branch). Absent on failure: no carousel.
  const [slides, setSlides] = useState(null);
  useEffect(() => {
    let live = true;
    getLessonContent(deck.id, lang)
      .then(({ content }) => {
        if (live) setSlides(content?.slides || null);
      })
      .catch(() => {
        if (live) setSlides(null);
      });
    return () => {
      live = false;
    };
  }, [deck.id, lang]);
  return (
    <div className="animate-rise">
      <p className="text-small font-semibold text-ink-2">{track.title} · {track.tiers.find((t) => t.id === deck.tierId)?.label || deck.tierId}</p>
      <h1 className="mt-1 text-title text-ink-1">{deck.title}</h1>
      <p className="mt-3 max-w-3xl text-lesson text-ink-2">{deck.summary}</p>
      <PracticeEnglishNotice practice={practice} className="mt-4 max-w-3xl" />

      {slides?.length > 0 && (
        <div className="mt-4">
          <LessonSlideCarousel slides={slides} />
        </div>
      )}

      <Card level={2} className="mt-4 max-w-3xl">
        <ul className="space-y-3 text-body text-ink-1">
          <li className="flex gap-3">
            <Check size={18} className="mt-1 shrink-0 text-ink-2" aria-hidden="true" />
            <span>{t('lesson.introQuestions', { cards: deck.cards.length, puzzles: puzzles ? t(puzzles === 1 ? 'lesson.introPuzzlesOne' : 'lesson.introPuzzlesOther', { n: puzzles }) : '' })}</span>
          </li>
          {warmups > 0 && (
            <li className="flex gap-3">
              <History size={18} className="mt-1 shrink-0 text-ink-2" aria-hidden="true" />
              <span>{t(warmups === 1 ? 'lesson.introWarmupOne' : 'lesson.introWarmupOther', { n: warmups })}</span>
            </li>
          )}
          <li className="flex gap-3">
            <RotateCcw size={18} className="mt-1 shrink-0 text-ink-2" aria-hidden="true" />
            <span>{t('lesson.introMissed', { pct: PASS_PCT })}</span>
          </li>
        </ul>
        <p className="mt-4 text-small text-ink-2">{t('lesson.leaveAnytime')}</p>
      </Card>
      {deck.resources.length > 0 && (
        <p className="mt-4 text-small text-ink-2">{t('lesson.basedOn', { resources: deck.resources.map((r) => r.title).join(' · ') })}</p>
      )}

      <ActionBar>
        {resuming && (
          <Button variant="secondary" size="lg" icon={RotateCcw} onClick={onRestart} aria-label={t('lesson.startOver')}>
            <span className="hidden sm:inline">{t('lesson.startOver')}</span>
          </Button>
        )}
        <Button size="lg" onClick={onStart} autoFocus className="flex-1">
          {resuming ? t('lesson.resumeStep', { i: resumeAt + 1, total: steps.length }) : t('lesson.start')}
        </Button>
      </ActionBar>
    </div>
  );
}

function Complete({ deck: rawDeck, state, tries, onRetry }) {
  const { t, lang } = useLanguage();
  const deck = localizeLesson(rawDeck, lang);
  const vals = Object.values(tries);
  const pct = vals.length ? Math.round((vals.filter(Boolean).length / vals.length) * 100) : 0;
  const passed = pct >= PASS_PCT;
  const next = useMemo(() => continueLearning(state)?.lesson || null, [state]);
  const nextHref = next ? playerHref(next) : '/';
  // The mission handoff lives here, at the end of the practice — not on
  // the reading page. Only the one lesson with a mission (net-security)
  // shows it, and only once the practice is passed.
  const missionId = MISSION_FOR_LESSON[deck.id];

  return (
    <div className="animate-pop mx-auto w-full max-w-2xl text-center">
      <span
        className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full border ${
          passed ? 'border-success/40 bg-success/15 text-success' : 'border-black/15 bg-black/[0.04] text-ink-1'
        }`}
      >
        {passed ? <Check size={40} aria-hidden="true" /> : <RotateCcw size={34} aria-hidden="true" />}
      </span>
      <h1 className="mt-5 text-title text-ink-1">{passed ? t('lesson.complete') : t('lesson.almostThere')}</h1>
      <p className="mt-1 text-body text-ink-2">{deck.title}</p>
      <Card level={2} className="mx-auto mt-6 max-w-sm">
        <p className="text-title tabular-nums text-ink-1">{pct}%</p>
        <p className="text-small text-ink-2">{t('lesson.firstTryAccuracy', { pct: PASS_PCT })}</p>
      </Card>
      <p className="mx-auto mt-5 max-w-sm text-body text-ink-2">
        {!passed
          ? t('lesson.needPass', { pct: PASS_PCT })
          : pct >= 80
            ? t('lesson.excellent')
            : t('lesson.goodWork')}
      </p>
      {passed && missionId && <MissionHandoff missionId={missionId} lessonId={deck.id} />}
      <ActionBar>
        <Button variant="secondary" size="lg" icon={Layers} to={`/academy/${deck.trackId}/deck/${deck.id}?mode=learn`} aria-label={t('academy.play.kickerFlashcards')}>
          <span className="hidden sm:inline">{t('academy.play.kickerFlashcards')}</span>
        </Button>
        {passed ? (
          <Button size="lg" to={nextHref} iconAfter={ArrowRight} className="min-w-0 flex-1">
            {next ? <span className="truncate">{t('lesson.nextPrefix')} <RichText text={next.title} /></span> : t('common.backToHome')}
          </Button>
        ) : (
          <Button size="lg" icon={RotateCcw} onClick={onRetry} className="flex-1">{t('lesson.tryAgain')}</Button>
        )}
      </ActionBar>
    </div>
  );
}
