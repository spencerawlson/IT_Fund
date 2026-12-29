import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Check, ChevronLeft, ChevronRight, ListChecks, Play, RotateCcw, Target, TriangleAlert,
} from 'lucide-react';
import { Button, Card, ProgressBar } from '@/components/ui-glass';
import { CISSP_DOMAINS } from '@/data/academy';
import { fetchDiagnostic, submitDiagnostic } from '@/lib/content';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/AuthContext';
import UpgradePrompt from '@/components/UpgradePrompt';
import Seo from '@/components/Seo';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { useLanguage } from '@/i18n/LanguageContext';
import { isIapPlatform } from '@/lib/iap';

// CISSP diagnostic pre-test: 62 questions (one per official ISC2
// objective), no timer and no
// pass/fail. The report ranks weak domains/objectives and routes the
// learner to the lesson that teaches each missed objective. Free with a
// signed-in account (Spencer, 2026-12-19): questions are built server-side
// with answers withheld, scoring is server-side, the breakdown + study
// plan are free at DOMAIN level (per-objective breakdown + missed-question
// review are subscriber-only — the objective-level free response was an
// answer-key oracle).
// Questions are served in the UI language (EN/fr-FR/ES overlays,
// server-side); domain and objective titles localize via locale keys.
export default function CisspDiagnostic() {
  const { t, lang } = useLanguage();
  useDocumentTitle(t('diagnostic.documentTitle'));
  const { isAuthenticated, isLoadingAuth: authLoading } = useAuth();
  const [session, setSession] = useState(null);
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState(null);

  const start = async () => {
    setStarting(true);
    setStartError(null);
    try {
      const data = await fetchDiagnostic(lang);
      setSession({
        questions: data.questions,
        objectiveMap: data.objectiveMap,
        answers: {},
        index: 0,
        result: null,
      });
    } catch (err) {
      setStartError(err);
    } finally {
      setStarting(false);
    }
  };

  if (!authLoading && !isAuthenticated) {
    return (
      <main className="min-h-screen text-ink-1">
        <Seo title={t('diagnostic.seoTitle')} description={t('diagnostic.seoDesc')} path="/academy/cissp/diagnostic" />
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
          <p className="text-small font-semibold text-ink-2">{t('diagnostic.eyebrow')}</p>
          <h1 className="mt-1 text-title text-ink-1">{t('diagnostic.heading')}</h1>
          <Card level={2} padding="lg" className="mt-6">
            <p className="text-body text-ink-1">{t('diagnostic.freeAccount')}</p>
            <div className="mt-6">
              <Button size="lg" to="/signin" className="w-full sm:w-auto">{t('diagnostic.signInFree')}</Button>
            </div>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen text-ink-1">
      <Seo title={t('diagnostic.seoTitle')} description={t('diagnostic.seoDesc')} path="/academy/cissp/diagnostic" />
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
        {!session && (
          <div>
            <Button to="/academy/roadmap" variant="ghost" size="sm" icon={ArrowLeft} className="-ml-3 mb-6">{t('diagnostic.backRoadmap')}</Button>
            <p className="text-small font-semibold text-ink-2">{t('diagnostic.eyebrow')}</p>
            <h1 className="mt-1 text-title text-ink-1">{t('diagnostic.heading')}</h1>
            <Card level={2} padding="lg" className="mt-6">
              <ul className="space-y-3 text-body text-ink-1">
                <li className="flex gap-3"><ListChecks size={18} className="mt-1 shrink-0 text-action" aria-hidden="true" />{t('diagnostic.questions')}</li>
                <li className="flex gap-3"><Target size={18} className="mt-1 shrink-0 text-action" aria-hidden="true" />{t('diagnostic.routing')}</li>
              </ul>
              <div className="mt-6">
                <Button size="lg" icon={Play} onClick={start} disabled={starting} className="w-full sm:w-auto">
                  {starting ? t('diagnostic.building') : t('diagnostic.start')}
                </Button>
                {startError && <p className="mt-3 text-small text-red-600">{t('diagnostic.startFailed')}</p>}
              </div>
              <p className="mt-3 text-small text-ink-2">{t('diagnostic.noTimer')}</p>
              <p className="mt-3 text-small">
                <Link to="/academy/cissp/glossary" className="font-semibold text-ink-1 underline decoration-black/30 underline-offset-4 hover:decoration-black/60">
                  {t('glossary.open')}
                </Link>
              </p>
            </Card>
          </div>
        )}
        {session && !session.result && (
          <Running session={session} setSession={setSession} />
        )}
        {session && session.result && (
          <Report session={session} onRestart={start} starting={starting} />
        )}
      </div>
    </main>
  );
}

function Running({ session, setSession }) {
  const { t, tOr, lang } = useLanguage();
  const q = session.questions[session.index];
  const domainById = Object.fromEntries(CISSP_DOMAINS.map((d) => [d.id, d]));
  const answered = Object.keys(session.answers).length;
  const last = session.index === session.questions.length - 1;

  const [finishing, setFinishing] = useState(false);
  const [finishError, setFinishError] = useState(false);
  const finish = async () => {
    setFinishing(true);
    setFinishError(false);
    try {
      const result = await submitDiagnostic(session.answers, lang);
      setSession({ ...session, result });
      window.scrollTo({ top: 0 });
    } catch {
      setFinishError(true);
    } finally {
      setFinishing(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-small font-semibold text-ink-2 tabular-nums">
          {t('exam.questionOf', { i: session.index + 1, total: session.questions.length })}
        </p>
        <p className="text-small text-ink-2 tabular-nums">{t('exam.answeredCount', { count: answered })}</p>
      </div>
      <ProgressBar className="mt-2" value={((session.index + 1) / session.questions.length) * 100} label={t('diagnostic.progress')} showValue={false} size="sm" />

      <Card level={2} padding="lg" className="mt-4">
        <p className="text-caption font-semibold uppercase tracking-wider" style={{ color: domainById[q.domain]?.color }}>
          {t('exam.domainLabel', { id: q.domain, title: tOr(`exam.domain.cissp.${q.domain}`, domainById[q.domain]?.title || '') })}
          {' · '}{t('diagnostic.objective', { id: q.objectiveId })}
        </p>
        <h2 className="mt-2 text-heading text-ink-1">{q.card.q}</h2>
        <fieldset className="mt-5">
          <legend className="sr-only">{t('exam.answerChoices', { n: session.index + 1 })}</legend>
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              const selected = session.answers[q.id] === i;
              return (
                <label
                  key={i}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 rounded-control border px-4 py-3 text-body transition-colors',
                    selected
                      ? 'border-action/60 bg-action/10 text-ink-1'
                      : 'glass-2 border-black/10 text-ink-1 hover:border-black/30',
                  )}
                >
                  <input
                    type="radio"
                    name={`diagnostic-q-${q.id}`}
                    checked={selected}
                    onChange={() => setSession({ ...session, answers: { ...session.answers, [q.id]: i } })}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#7C3AED]"
                  />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </Card>

      <div className="mt-4 flex items-center justify-between gap-2">
        <Button
          variant="secondary"
          icon={ChevronLeft}
          disabled={session.index === 0}
          onClick={() => setSession({ ...session, index: session.index - 1 })}
        >
          {t('common.previous')}
        </Button>
        {last ? (
          <Button onClick={finish} disabled={finishing}>{finishing ? t('diagnostic.building') : t('diagnostic.finish')}</Button>
        ) : (
          <Button iconAfter={ChevronRight} onClick={() => setSession({ ...session, index: session.index + 1 })}>
            {t('common.next')}
          </Button>
        )}
      </div>
    </div>
  );
}

function Report({ session, onRestart, starting }) {
  const { t, tOr } = useLanguage();
  const { result } = session;
  const domainById = Object.fromEntries(CISSP_DOMAINS.map((d) => [d.id, d]));

  return (
    <div>
      <p className="text-small font-semibold text-ink-2">{t('diagnostic.report')}</p>
      <h1 className="mt-1 text-title text-ink-1">{t('diagnostic.reportHeading')}</h1>

      <Card level={2} padding="lg" className="mt-6 text-center">
        <p className="text-title tabular-nums text-ink-1">{result.pct}%</p>
        <p className="mt-1 text-small text-ink-2">
          {t('diagnostic.reportScore', { correct: result.correct, total: result.total })}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button icon={RotateCcw} onClick={onRestart} disabled={starting}>
            {starting ? t('diagnostic.building') : t('diagnostic.retake')}
          </Button>
          <Button to="/academy/exam" variant="secondary">{t('diagnostic.toExam')}</Button>
        </div>
      </Card>

      <h2 className="mt-10 text-heading text-ink-1">{t('diagnostic.weakestFirst')}</h2>
      <Card level={2} padding="md" className="mt-4">
        <ul className="divide-y divide-black/[0.06]">
          {result.rankedDomains.map((pd) => (
            <li key={pd.domain} className="px-2 py-3">
              <div className="flex items-baseline justify-between gap-4">
                <p className="min-w-0 text-body font-semibold text-ink-1">
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: domainById[pd.domain]?.color }} aria-hidden="true" />
                  <span className="tabular-nums text-ink-2">{pd.domain}.</span>{' '}
                  {tOr(`exam.domain.cissp.${pd.domain}`, pd.title)}
                </p>
                <p className="flex shrink-0 items-center gap-1.5 text-small tabular-nums text-ink-2">
                  {pd.pct < 60 && <TriangleAlert size={14} className="text-warning" aria-label={t('exam.belowTarget')} />}
                  {pd.pct}% <span className="text-ink-3">({pd.correct}/{pd.total})</span>
                </p>
              </div>
              <ProgressBar className="mt-2" value={pd.pct} label={t('exam.domainProgress', { id: pd.domain, title: tOr(`exam.domain.cissp.${pd.domain}`, pd.title) })} showValue={false} size="sm" />
            </li>
          ))}
        </ul>
      </Card>

      {result.studyPlan.length > 0 ? (
        <section aria-labelledby="study-plan-heading" className="mt-10">
          <h2 id="study-plan-heading" className="text-heading text-ink-1">{t('diagnostic.studyPlan')}</h2>
          <p className="mt-1 text-small text-ink-2">{t('diagnostic.studyPlanDesc')}</p>
          <ol className="mt-4 space-y-3">
            {result.studyPlan.map((step, i) => (
              <li key={`${step.domain}-${step.lessonId}`}>
                <Card level={1} padding="md" className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-body font-semibold text-ink-1">
                      {i + 1}. {step.objectives.length > 0
                        ? t('diagnostic.objectivesList', { list: step.objectives.join(', ') })
                        : t('exam.domainLabel', { id: step.domain, title: tOr(`exam.domain.cissp.${step.domain}`, domainById[step.domain]?.title || '') })}
                    </p>
                    {step.objectives.length > 0 && (
                    <p className="text-small text-ink-2">
                      {result.weakObjectives
                        .filter((o) => step.objectives.includes(o.objectiveId))
                        .map((o) => tOr(`diagnostic.objectiveTitle.${o.objectiveId}`, o.title))
                        .join(' · ')}
                    </p>
                    )}
                  </div>
                  <Link
                    to={`/academy/lessons/${step.lessonId}`}
                    className="shrink-0 text-small font-semibold text-ink-1 underline decoration-black/30 underline-offset-4 hover:decoration-black/60"
                  >
                    {t('diagnostic.openLesson')}
                  </Link>
                </Card>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <Card level={1} padding="md" className="mt-10 flex items-center gap-3">
          <Check size={20} className="shrink-0 text-success" aria-hidden="true" />
          <p className="text-body text-ink-1">{t('diagnostic.flawless')}</p>
        </Card>
      )}

      {!result.reviewEntitled && (result.missedCount ?? 0) > 0 && (
        <section aria-labelledby="diag-review-locked-heading" className="mt-10">
          <h2 id="diag-review-locked-heading" className="text-heading text-ink-1">
            {t('exam.reviewMissed', { count: result.missedCount })}
          </h2>
          <div className="mt-4">
            <UpgradePrompt what={t('diagnostic.reviewWhat')} />
          </div>
        </section>
      )}
      {!isIapPlatform() && (
        <Card level={1} padding="lg" className="mt-10">
          <h2 className="text-heading text-ink-1">{t('cramKit.diagCardTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">{t('cramKit.diagCardText', { price: '$9.99' })}</p>
          <div className="mt-5">
            <Button to="/cram-kit" variant="secondary">{t('cramKit.diagCardCta')}</Button>
          </div>
        </Card>
      )}
      {result.missed.length > 0 && (
        <section aria-labelledby="diag-missed-heading" className="mt-10">
          <h2 id="diag-missed-heading" className="text-heading text-ink-1">
            {t('exam.reviewMissed', { count: result.missedCount ?? result.missed.length })}
          </h2>
          <ul className="mt-4 space-y-3">
            {result.missed.map((mq) => {
              const chosen = session.answers[mq.id];
              return (
                <li key={mq.id}>
                  <Card level={1} padding="md">
                    <p className="text-caption font-semibold uppercase tracking-wider" style={{ color: domainById[mq.domain]?.color }}>
                      {t('exam.domainLabel', { id: mq.domain, title: tOr(`exam.domain.cissp.${mq.domain}`, domainById[mq.domain]?.title || '') })}
                      {' · '}{t('diagnostic.objective', { id: mq.objectiveId })}
                    </p>
                    <p className="mt-1 text-body font-semibold text-ink-1">{mq.card.q}</p>
                    <p className="mt-2 text-small text-ink-2">
                      {t('exam.yourAnswer')}{' '}
                      <span className="text-danger">{chosen === undefined ? t('exam.notAnswered') : mq.options[chosen]}</span>
                    </p>
                    <p className="mt-1 text-small text-ink-2">
                      {t('exam.correctAnswer')} <span className="font-semibold text-success">{mq.options[mq.correct]}</span>
                    </p>
                    {mq.card.x && <p className="mt-2 text-small leading-relaxed text-ink-1">{mq.card.x}</p>}
                    {mq.lessonId && (
                      <Link
                        to={`/academy/lessons/${mq.lessonId}`}
                        className="mt-2 inline-block text-small font-semibold text-ink-1 underline decoration-black/30 underline-offset-4 hover:decoration-black/60"
                      >
                        {t('diagnostic.openLesson')}
                      </Link>
                    )}
                  </Card>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
