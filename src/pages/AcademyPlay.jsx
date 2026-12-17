import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { ArrowLeft, ArrowRight, RotateCcw, Check, X, Sparkles, Lock, SearchX, FlaskConical, Loader2 } from 'lucide-react';
import { Button, Card, EmptyState } from '@/components/ui-glass';
import { ACTION } from '@/lib/design/tokens';
import FlashDeck from '@/components/academy/FlashDeck';
import QuizRun from '@/components/academy/QuizRun';
import TutorAssist from '@/components/academy/tutor/TutorAssist';
import { getTrack, getDeck } from '@/data/academy';
import { getLabsForDeck, labTitle } from '@/data/deckLabs';
import {
  useAcademy, buildQuestions, cardState, recordBoss, checkDeckMastered, bossKey, shuffle, BOSS_PASS_PCT,
} from '@/lib/academy';
import { continueLearning, isTierComplete, pastLessonCards, reviewQueue, assessmentReviewCards } from '@/lib/progress/engine';
import { useSubscription, isDeckFree, isLabFree } from '@/lib/subscription';
import { useOptionalAuth } from '@/lib/AuthContext';
import { getDeckCards, resolveCards } from '@/lib/content';
import UpgradePrompt from '@/components/UpgradePrompt';
import { FreeLabBadge } from '@/components/labs/FreeLabBadge';
import { getModule, moduleHref, playerHref } from '@/data/catalog';
import Seo from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';

const LEARN_BATCH = 15;
const QUIZ_LENGTH = 10;
const BOSS_LENGTH = 15;
// Of those, up to this many are the learner's weakest cards from earlier modules (cumulative).
const BOSS_EARLIER = 3;
const BOSS_LIVES = 3;
const REVIEW_BATCH = 30;

// Due cards first, then unseen, then the weakest boxes.
function learnOrder(state, cards) {
  const now = Date.now();
  const rank = (c) => {
    const s = cardState(state, c.id);
    if (s.box > 0 && s.due <= now) return 0;
    if (s.box === 0) return 1;
    return 2 + s.box;
  };
  return shuffle(cards).sort((a, b) => rank(a) - rank(b)).slice(0, LEARN_BATCH);
}

function masteryCheck(cards) {
  new Set(cards.map((c) => c.deckId)).forEach((id) => checkDeckMastered(getDeck(id)));
}

/** kind: 'deck' | 'boss' | 'review' */
export default function AcademyPlay({ kind }) {
  const { trackId, deckId, tierId } = useParams();
  const [params] = useSearchParams();
  const mode = kind === 'deck' ? params.get('mode') || 'learn' : kind === 'boss' ? 'quiz' : 'learn';
  const state = useAcademy();
  const { lang } = useLanguage();
  const [round, setRound] = useState(0);
  const [result, setResult] = useState(null);

  const track = trackId ? getTrack(trackId) : null;
  const deck = kind === 'deck' ? getDeck(deckId) : null;
  const { subscribed, loading: subLoading } = useSubscription();
  const tierIndex = track ? track.tiers.findIndex((t) => t.id === (deck ? deck.tierId : tierId)) : -1;
  const tier = tierIndex >= 0 ? track.tiers[tierIndex] : null;
  // One accent everywhere, not the course colour.
  const color = ACTION.action;

  // Build the session once per round; progress updates must not reshuffle it mid-play.
  // Card bodies are resolved here (free decks are bundled; premium decks come
  // from the entitled content API), so the session only ever holds full cards.
  const [session, setSession] = useState(null);
  const [loadError, setLoadError] = useState(null);
  useEffect(() => {
    let live = true;
    setSession(null);
    setLoadError(null);
    (async () => {
      try {
        let built = null;
        if (kind === 'review') {
          // Most urgent first (then shuffled for play), only from lessons the learner can open.
          // Cards the learner is not entitled to are dropped by resolveCards, never faked.
          const due = shuffle(await resolveCards(reviewQueue(state, REVIEW_BATCH), lang));
          // Nothing due yet: keep practising earlier lessons, weakest cards first.
          built = due.length
            ? { cards: due }
            : { cards: shuffle(await resolveCards(pastLessonCards(state, null, LEARN_BATCH), lang)), extra: true };
        } else if (kind === 'boss' && tier) {
          const pool = (await Promise.all(tier.decks.map((d) => getDeckCards(d.id, lang)))).flat();
          const earlierFull = await resolveCards(assessmentReviewCards(state, getModule(`${track.id}:${tier.id}`), BOSS_EARLIER), lang);
          const earlier = await Promise.all(earlierFull.map(async (card) => {
            const source = getDeck(card.deckId);
            const sourceCards = await getDeckCards(card.deckId, lang);
            return { ...buildQuestions([card], sourceCards, 1)[0], earlier: source.title };
          }));
          built = { questions: shuffle([...buildQuestions(pool, pool, BOSS_LENGTH - earlier.length), ...earlier]) };
        } else if (deck) {
          const cards = await getDeckCards(deck.id, lang);
          built = mode === 'quiz' ? { questions: buildQuestions(cards, cards, QUIZ_LENGTH) } : { cards: learnOrder(state, cards) };
        }
        if (live) setSession(built);
      } catch (err) {
        if (live) setLoadError(err);
      }
    })();
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, deckId, tierId, mode, round, lang]);

  const restart = () => {
    setResult(null);
    setRound((r) => r + 1);
  };

  const onFlashDone = useCallback(
    ({ known, total }) => {
      masteryCheck(session.cards);
      setResult({ correct: known, total });
    },
    [session]
  );

  const onQuizDone = useCallback(
    (r) => {
      masteryCheck(session.questions.map((q) => q.card));
      const pct = Math.round((r.correct / r.total) * 100);
      let passed = null;
      if (kind === 'boss') {
        passed = recordBoss(bossKey(track.id, tier.id), pct, r.livesLost);
        if (passed) confetti({ particleCount: 160, spread: 80, origin: { y: 0.6 } });
      }
      setResult({ ...r, pct, passed });
    },
    [session, kind, track, tier]
  );

  const backTo = kind === 'review' || !track ? '/' : `/academy/${track.id}`;
  // After a session, "Continue" goes to the next lesson — the dashboard
  // already knows it via continueLearning — instead of dropping the learner
  // back on a list. When every lesson is done it falls back to the dashboard.
  const nextStep = continueLearning(state);
  const nextTo = nextStep ? playerHref(nextStep.lesson) : '/app';
  // Context for the AI tutor.
  const meta = { track: track?.title, topic: deck?.title || (tier ? `${tier.label} boss` : 'Daily review') };
  const title =
    kind === 'review' ? (session?.extra ? 'Extra practice: earlier lessons' : 'Review: earlier lessons') : kind === 'boss' ? `${track?.title}: ${tier?.label} assessment` : deck?.title;
  // App surface, not a content page — keep it out of the index (meta noindex,
  // not a robots.txt disallow, so the URL can still be crawled and the
  // directive seen). Path is built from the route params.
  const playPath = kind === 'review'
    ? '/academy/review'
    : kind === 'boss'
      ? `/academy/${trackId}/boss/${tierId}`
      : `/academy/${trackId}/deck/${deckId}`;

  let body;
  if ((kind !== 'review' && !track) || (kind === 'deck' && !deck) || (kind === 'boss' && !tier)) {
    body = <EmptyState icon={SearchX} title="Not found" text="This quiz may have moved." to="/app" action="Back to Home" />;
  } else if (kind === 'deck' && deck && !subLoading && !subscribed && !isDeckFree(deck.id)) {
    body = <UpgradePrompt what={`The “${deck.title}” deck`} />;
  } else if (loadError && (loadError.status === 401 || loadError.status === 402) && kind === 'deck' && deck) {
    body = <UpgradePrompt what={`The “${deck.title}” deck`} />;
  } else if (loadError) {
    body = (
      <Card level={2} padding="lg" className="mx-auto max-w-md text-center">
        <h2 className="text-heading text-ink-1">Couldn’t load this session</h2>
        <p className="mt-2 text-body text-ink-2">Check your connection and try again.</p>
        <div className="mt-6 flex justify-center">
          <Button variant="secondary" icon={RotateCcw} onClick={restart}>Retry</Button>
        </div>
      </Card>
    );
  } else if (!session) {
    body = (
      <div className="flex flex-col items-center py-16 text-center">
        <Loader2 size={28} className="animate-spin text-action" aria-hidden="true" />
        <p className="mt-4 text-body text-ink-2">Loading {deck?.title || 'your session'}…</p>
      </div>
    );
    // Lessons are all open; a module's assessment still waits until its lessons are passed, since
    // it is that module's final check and draws its questions from them.
    // The gate stays — but the dead end points at the lessons that open it,
    // not back home: the learner's next step is finishing those.
  } else if (!result && kind === 'boss' && !isTierComplete(state, track, tierIndex)) {
    const module = getModule(`${track.id}:${tier.id}`);
    body = (
      <EmptyState
        icon={Lock}
        title="Not open yet"
        text="The assessment is this module’s final check: pass every lesson in the module first."
        to={module ? moduleHref(module) : '/app'}
        action={module ? 'See the lessons to finish' : 'Back to Home'}
      />
    );
  } else if (result) {
    body = <Results result={result} kind={kind} mode={mode} onRestart={restart} nextTo={nextTo} meta={meta} deck={deck} track={track} />;
  } else if (session.cards && !session.cards.length) {
    body = (
      <EmptyState
        icon={Sparkles}
        title="Nothing to review yet"
        text="Finish your first lesson and its questions will start coming back here."
        to="/app"
        action="Back to Home"
      />
    );
  } else if (session.cards) {
    body = <FlashDeck key={round} cards={session.cards} color={color} onDone={onFlashDone} meta={meta} />;
  } else {
    body = <QuizRun key={round} questions={session.questions} lives={kind === 'boss' ? BOSS_LIVES : null} color={color} onFinish={onQuizDone} meta={meta} />;
  }

  const kicker = kind === 'boss' ? 'Module assessment' : kind === 'review' ? 'Review' : mode === 'quiz' ? 'Quiz' : 'Flashcards';
  const toggle = (active) =>
    `rounded-control px-3 py-1.5 text-small font-semibold transition-colors ${active ? 'bg-black/[0.04] text-ink-1' : 'text-ink-2 hover:text-ink-1'}`;

  return (
    <main className="min-h-screen text-ink-1">
      <Seo
        robots="noindex"
        title={title ? `${title} · Road to CISSP` : 'Practice · Road to CISSP'}
        path={playPath}
      />
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
        <Button to={backTo} variant="ghost" size="sm" icon={ArrowLeft} className="-ml-3 mb-6">
          {track ? track.title : 'Home'}
        </Button>
        <div className="mb-6">
          <p className="text-small font-semibold text-ink-2">{kicker}</p>
          <h1 className="mt-1 text-title text-ink-1">{title}</h1>
          {deck && (
            <div className="mt-4 inline-flex gap-1 rounded-control border border-black/10 p-1" role="group" aria-label="Mode">
              <Link to="?mode=learn" onClick={restart} aria-current={mode === 'learn' ? 'page' : undefined} className={toggle(mode === 'learn')}>Flashcards</Link>
              <Link to="?mode=quiz" onClick={restart} aria-current={mode === 'quiz' ? 'page' : undefined} className={toggle(mode === 'quiz')}>Quiz</Link>
            </div>
          )}
        </div>
        {body}
      </div>
    </main>
  );
}

function Results({ result, kind, mode, onRestart, nextTo, meta, deck, track }) {
  const pct = result.pct ?? Math.round((result.correct / result.total) * 100);
  const isBoss = kind === 'boss';
  const failed = isBoss && !result.passed;
  const labs = kind === 'deck' && deck ? getLabsForDeck(deck.id, track?.id) : [];
  // One-time review prompt, decks only (never boss, never review): shown
  // once, to signed-in learners only, and never again after "Not now" or a
  // submission (localStorage flags; the Reviews page sets the submitted flag
  // on a successful submit).
  const auth = useOptionalAuth();
  const [promptDismissed, setPromptDismissed] = useState(() => {
    try {
      return (
        localStorage.getItem('r2c-review-prompt-dismissed') === '1' ||
        localStorage.getItem('r2c-review-submitted') === '1'
      );
    } catch {
      return false;
    }
  });
  const showReviewPrompt = kind === 'deck' && auth?.isAuthenticated && !promptDismissed;
  const dismissReviewPrompt = () => {
    try {
      localStorage.setItem('r2c-review-prompt-dismissed', '1');
    } catch {
      // Best-effort: the prompt may reappear next session, never blocks play.
    }
    setPromptDismissed(true);
  };
  const headline = isBoss
    ? result.passed
      ? 'Assessment passed'
      : result.answered < result.total
        ? 'Out of lives'
        : `Not yet: ${BOSS_PASS_PCT}% needed`
    : mode === 'quiz'
      ? 'Quiz complete'
      : 'Session complete';

  return (
    <Card level={2} padding="lg" className="mx-auto max-w-md text-center">
      <span
        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border ${
          failed ? 'border-black/15 bg-black/[0.04] text-ink-1' : 'border-success/40 bg-success/15 text-success'
        }`}
      >
        {failed ? <X size={30} aria-hidden="true" /> : <Check size={32} aria-hidden="true" />}
      </span>
      <h2 className="mt-4 text-heading text-ink-1">{headline}</h2>
      <p className="mt-3 text-title tabular-nums text-ink-1">{pct}%</p>
      <p className="mt-1 text-small text-ink-2">
        {result.correct} / {result.total} {mode === 'quiz' || isBoss ? 'correct' : 'known on first try'}
      </p>
      {result.missed?.length > 0 && (
        <TutorAssist
          actions={[{ mode: 'weakspots', label: 'Analyze my weak spots' }]}
          context={{ ...meta, missed: result.missed.slice(0, 15).map((c) => ({ q: c.q.slice(0, 500), a: c.a.slice(0, 300) })) }}
          className="mt-5 text-left [&>div:first-child]:justify-center"
        />
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Button variant="secondary" icon={RotateCcw} onClick={onRestart}>{failed ? 'Try again' : 'Go again'}</Button>
        <Button to={nextTo} iconAfter={ArrowRight}>Continue</Button>
      </div>
      {showReviewPrompt && (
        <div className="mt-6 rounded-control border border-black/10 bg-white px-4 py-4 text-center">
          <p className="text-body font-semibold text-ink-1">Enjoying the decks? Leave a review</p>
          <p className="mt-1 text-small text-ink-2">A sentence or two helps other learners find their way in.</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Button variant="primary" size="sm" to="/reviews">Leave a review</Button>
            <Button variant="secondary" size="sm" onClick={dismissReviewPrompt}>Not now</Button>
          </div>
        </div>
      )}
      {labs.length > 0 && (
        <div className="mt-8 border-t border-black/10 pt-6 text-left">
          <p className="flex items-center gap-2 text-small font-semibold text-ink-1">
            <FlaskConical size={16} className="text-action" aria-hidden="true" />
            Practice it hands-on
          </p>
          <ul className="mt-3 space-y-2">
            {labs.map((l) => (
              <li key={l.labId}>
                <Link
                  to={`/labs/${l.labId}`}
                  className="glass-2 flex items-center justify-between gap-3 rounded-control border border-black/10 px-4 py-3 transition-colors hover:border-black/25"
                >
                  <span>
                    <span className="block text-body font-semibold text-ink-1">{labTitle(l.labId)}</span>
                    <span className="mt-0.5 block text-small text-ink-2">{l.blurb}</span>
                    {isLabFree(l.labId) && (
                      <span className="mt-1.5 block"><FreeLabBadge /></span>
                    )}
                  </span>
                  <ArrowRight size={16} className="shrink-0 text-ink-3" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
