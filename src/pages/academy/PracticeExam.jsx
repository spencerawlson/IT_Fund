import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, Award, Check, ChevronLeft, ChevronRight, Clock, Flag,
  Home, Info, ListChecks, Play, RotateCcw, TriangleAlert, X,
} from 'lucide-react';
import { Button, Card, ProgressBar, EmptyState } from '@/components/ui-glass';
import { CISSP_DOMAINS } from '@/data/academy/meta';
import {
  useAcademy, startPracticeExam, answerExamQuestion, toggleExamFlag, setExamIndex,
  finishPracticeExam, clearPracticeExam, examHistory,
  EXAM_QUESTION_COUNT, EXAM_DURATION_MIN, EXAM_PASS_PCT,
} from '@/lib/academy';
import { cn } from '@/lib/utils';
import { useSubscription } from '@/lib/subscription';
import UpgradePrompt from '@/components/UpgradePrompt';
import Seo from '@/components/Seo';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { useLanguage } from '@/i18n/LanguageContext';
import { ExamEnglishNotice, ExamStartEnglishNotice } from '@/components/academy/EnglishContentNotice';

const domainById = Object.fromEntries(CISSP_DOMAINS.map((d) => [d.id, d]));

function fmtClock(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export default function PracticeExam() {
  const state = useAcademy();
  const { lang, t, tOr, locale } = useLanguage();
  useDocumentTitle(t('exam.documentTitle'));
  const { subscribed, loading } = useSubscription();
  const exam = state.exam;
  // The exam is built server-side (entitled content API), so starting is
  // async: the button shows its loading state instead of going quiet.
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState(null);
  const handleStart = async () => {
    setStarting(true);
    setStartError(null);
    try {
      await startPracticeExam(lang);
    } catch (err) {
      setStartError(err);
    } finally {
      setStarting(false);
    }
  };

  if (!loading && !subscribed) {
    return (
      <main className="min-h-screen text-ink-1">
        <Seo
          title={t('exam.seoTitle', { title: 'CISSP' })}
          description={t('exam.seoDescCissp')}
          path="/academy/exam"
        />
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
          {/* Same heading as the start screen: the page needs its <h1> in
              the paywalled state too (prerender renders this branch for
              anonymous visitors). */}
          <div className="text-small font-semibold text-ink-2">{t('exam.eyebrow')}</div>
          <h1 className="mt-1 text-title text-ink-1">{t('exam.heading', { title: 'CISSP' })}</h1>
          <div className="mt-6">
            <UpgradePrompt what={t('exam.upgradeWhat', { title: 'CISSP' })} />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen text-ink-1">
      <Seo
        title={t('exam.seoTitle', { title: 'CISSP' })}
        description={t('exam.seoDescCissp')}
        path="/academy/exam"
      />
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
        {!exam && <StartScreen history={examHistory(state)} onStart={handleStart} starting={starting} startError={startError} />}
        {exam && !exam.finishedAt && <RunningExam key={exam.id} exam={exam} />}
        {exam && exam.finishedAt && <ReportScreen exam={exam} onStart={handleStart} starting={starting} startError={startError} />}
      </div>
    </main>
  );
}

// -------------------------------------------------------------------------------------------------
// Start screen
// -------------------------------------------------------------------------------------------------

function StartScreen({ history, onStart, starting, startError }) {
  const { t, tOr, locale } = useLanguage();
  const recent = history.slice(0, 3);
  return (
    <div>
      <Button to="/app" variant="ghost" size="sm" icon={ArrowLeft} className="-ml-3 mb-6">{t('common.home')}</Button>
      <div className="text-small font-semibold text-ink-2">{t('exam.eyebrow')}</div>
      <h1 className="mt-1 text-title text-ink-1">{t('exam.heading', { title: 'CISSP' })}</h1>

      <Card level={2} padding="lg" className="mt-6">
        <ul className="space-y-3 text-body text-ink-1">
          <li className="flex gap-3"><ListChecks size={18} className="mt-1 shrink-0 text-action" aria-hidden="true" />{t('exam.questionsCissp', { count: EXAM_QUESTION_COUNT })}</li>
          <li className="flex gap-3"><Clock size={18} className="mt-1 shrink-0 text-action" aria-hidden="true" />{t('exam.hoursClock', { hours: EXAM_DURATION_MIN / 60 })}</li>
          <li className="flex gap-3"><Award size={18} className="mt-1 shrink-0 text-action" aria-hidden="true" />{t('exam.passCissp', { pct: EXAM_PASS_PCT })}</li>
          <li className="flex gap-3"><Info size={18} className="mt-1 shrink-0 text-action" aria-hidden="true" />{t('exam.adaptiveNote')}</li>
        </ul>
        <ExamStartEnglishNotice certId="cissp" className="mt-6" />
        <div className="mt-6">
          <Button size="lg" icon={Play} onClick={onStart} disabled={starting} className="w-full sm:w-auto">{starting ? t('exam.building') : t('exam.start')}</Button>
          {startError && <p className="mt-3 text-small text-red-600">{t('exam.startFailed')}</p>}
        </div>
        <p className="mt-3 text-small text-ink-2">{t('exam.oneSitting')}</p>
      </Card>

      <h2 className="mt-10 text-heading text-ink-1">{t('exam.previousAttempts')}</h2>
      {recent.length === 0 ? (
        <p className="mt-3 text-body text-ink-2">{t('exam.noAttempts')}</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {recent.map((a) => (
            <li key={a.id}>
              <Card level={1} padding="md" className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-body font-semibold text-ink-1 tabular-nums">{a.pct}%</p>
                  <p className="text-small text-ink-2">{new Date(a.at).toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' })} · {a.correct}/{a.total}</p>
                </div>
                <span className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-small font-semibold',
                  a.passed ? 'border-success/40 bg-success/15 text-success' : 'border-black/15 bg-black/[0.03] text-ink-2',
                )}>
                  {a.passed ? <Check size={14} aria-hidden="true" /> : <X size={14} aria-hidden="true" />}
                  {a.passed ? t('exam.passed') : t('exam.notYet')}
                </span>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// -------------------------------------------------------------------------------------------------
// Running exam
// -------------------------------------------------------------------------------------------------

const ANNOUNCE_AT_MIN = [30, 10, 5];

function RunningExam({ exam }) {
  const { t, tOr, locale } = useLanguage();
  const [now, setNow] = useState(Date.now());
  const [confirming, setConfirming] = useState(false);
  const [announce, setAnnounce] = useState('');
  const announcedRef = useRef(new Set());
  const finishedRef = useRef(false);

  const remaining = exam.deadline - now;
  const q = exam.questions[exam.index];
  const answeredCount = Object.keys(exam.answers).length;
  const flagged = exam.flagged.includes(q.id);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Time's up: auto-submit once.
  useEffect(() => {
    if (!finishedRef.current && exam.deadline - Date.now() <= 0) {
      finishedRef.current = true;
      finishPracticeExam();
    }
  }, [now, exam.deadline]);

  // Screen-reader time warnings only — not every second.
  useEffect(() => {
    for (const m of ANNOUNCE_AT_MIN) {
      if (remaining <= m * 60 * 1000 && remaining > 0 && !announcedRef.current.has(m)) {
        announcedRef.current.add(m);
        setAnnounce(t('exam.minutesRemainingAnnounce', { m }));
      }
    }
  }, [remaining]);

  const go = (i) => {
    setConfirming(false);
    setExamIndex(Math.max(0, Math.min(exam.questions.length - 1, i)));
    window.scrollTo({ top: 0 });
  };

  const urgent = remaining <= 10 * 60 * 1000;

  return (
    <div>
      <div aria-live="polite" className="sr-only">{announce}</div>

      {/* Sticky exam chrome: progress, timer, flag, finish. */}
      <div className="sticky top-safe z-10 -mx-4 bg-[var(--bg-base)]/90 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <p className="text-small font-semibold text-ink-2 tabular-nums">
            {t('exam.questionOf', { i: exam.index + 1, total: exam.questions.length })}
          </p>
          <p className={cn('flex items-center gap-1.5 text-small font-semibold tabular-nums', urgent ? 'text-danger' : 'text-ink-1')}>
            <Clock size={14} aria-hidden="true" />
            <span aria-label={t('exam.minutesRemaining', { m: Math.ceil(remaining / 60000) })}>{fmtClock(remaining)}</span>
          </p>
        </div>
        <ProgressBar className="mt-2" value={((exam.index + 1) / exam.questions.length) * 100} label={t('exam.progress')} showValue={false} size="sm" />
        <div className="mt-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => toggleExamFlag(q.id)}
            aria-pressed={flagged}
            className={cn(
              'inline-flex min-h-11 items-center gap-1.5 rounded-control px-3 py-1.5 text-small font-semibold transition-colors',
              flagged ? 'bg-warning/15 text-warning' : 'text-ink-2 hover:bg-black/[0.03] hover:text-ink-1',
            )}
          >
            <Flag size={14} aria-hidden="true" />{flagged ? t('exam.flagged') : t('exam.flagReview')}
          </button>
          <p className="text-small text-ink-2 tabular-nums">{t('exam.answeredCount', { count: answeredCount })}</p>
          {confirming ? (
            <span className="inline-flex items-center gap-2">
              <button type="button" onClick={() => setConfirming(false)} className="rounded-control min-h-11 px-3 py-1.5 text-small font-semibold text-ink-2 hover:text-ink-1">{t('exam.keepGoing')}</button>
              <Button size="sm" variant="secondary" onClick={() => finishPracticeExam()}>{t('exam.submit')}</Button>
            </span>
          ) : (
            <button type="button" onClick={() => setConfirming(true)} className="rounded-control min-h-11 px-3 py-1.5 text-small font-semibold text-ink-2 hover:text-danger">
              {t('exam.finishEarly')}
            </button>
          )}
        </div>
      </div>

      <ExamEnglishNotice servedLang={exam.lang} className="mt-4" />

      {/* Question card */}
      <Card level={2} padding="lg" className="mt-4">
        <p className="text-caption font-semibold uppercase tracking-wider" style={{ color: domainById[q.domain].color }}>
          {t('exam.domainLabel', { id: q.domain, title: tOr('exam.domain.cissp.' + q.domain, domainById[q.domain].title) })}
        </p>
        <h2 className="mt-2 text-heading text-ink-1">{q.card.q}</h2>

        <fieldset className="mt-5">
          <legend className="sr-only">{t('exam.answerChoices', { n: exam.index + 1 })}</legend>
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              const selected = exam.answers[q.id] === i;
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
                    name={`exam-q-${q.id}`}
                    checked={selected}
                    onChange={() => answerExamQuestion(q.id, i)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#7C3AED]"
                  />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </Card>

      {/* Prev / next */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <Button variant="secondary" icon={ChevronLeft} disabled={exam.index === 0} onClick={() => go(exam.index - 1)}>{t('common.previous')}</Button>
        {exam.index < exam.questions.length - 1 ? (
          <Button iconAfter={ChevronRight} onClick={() => go(exam.index + 1)}>{t('common.next')}</Button>
        ) : (
          <Button onClick={() => setConfirming(true)}>{t('exam.reviewFinish')}</Button>
        )}
      </div>

      {/* Question navigator */}
      <details className="group mt-6">
        <summary className="cursor-pointer list-none text-small font-semibold text-ink-2 hover:text-ink-1">
          {t('exam.navigator')} <span className="text-ink-3">{t('exam.navigatorCounts', { answered: answeredCount, total: exam.questions.length, flagged: exam.flagged.length > 0 ? t('exam.navigatorFlagged', { count: exam.flagged.length }) : '' })}</span>
        </summary>
        <div className="mt-3 grid grid-cols-10 gap-1.5 sm:grid-cols-20" role="group" aria-label={t('exam.jumpQuestion')}>
          {exam.questions.map((qq, i) => {
            const answered = exam.answers[qq.id] !== undefined;
            const isFlagged = exam.flagged.includes(qq.id);
            return (
              <button
                key={qq.id}
                type="button"
                onClick={() => go(i)}
                aria-label={t('exam.navAria', { n: i + 1, state: `${answered ? t('exam.navAnswered') : t('exam.navUnanswered')}${isFlagged ? t('exam.navFlagged') : ''}${i === exam.index ? t('exam.navCurrent') : ''}` })}
                aria-current={i === exam.index ? 'true' : undefined}
                className={cn(
                  'flex h-8 items-center justify-center rounded text-caption font-semibold tabular-nums transition-colors',
                  i === exam.index
                    ? 'bg-action text-action-ink'
                    : answered
                      ? 'bg-black/[0.04] text-ink-1 hover:bg-black/[0.05]'
                      : 'bg-black/[0.03] text-ink-3 hover:bg-black/[0.04]',
                  isFlagged && i !== exam.index && 'ring-1 ring-warning/70',
                )}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </details>

      <button type="button" onClick={() => { if (window.confirm(t('exam.abandonConfirm'))) clearPracticeExam(); }} className="mt-8 text-small text-ink-3 hover:text-ink-2">
        {t('exam.abandon')}
      </button>
    </div>
  );
}

// -------------------------------------------------------------------------------------------------
// Report
// -------------------------------------------------------------------------------------------------

function ReportScreen({ exam, onStart, starting, startError }) {
  const { t, tOr, locale } = useLanguage();
  const { result } = exam;
  return (
    <div>
      <p className="text-small font-semibold text-ink-2">{t('exam.report')}</p>
      <h1 className="mt-1 text-title text-ink-1">{result.passed ? t('exam.youPassed') : t('exam.notYetKeepGoing')}</h1>

      <ExamEnglishNotice servedLang={exam.lang} className="mt-6" />

      <Card level={2} padding="lg" className="mt-6 text-center">
        <span className={cn(
          'mx-auto flex h-16 w-16 items-center justify-center rounded-full border',
          result.passed ? 'border-success/40 bg-success/15 text-success' : 'border-black/15 bg-black/[0.04] text-ink-1',
        )}>
          {result.passed ? <Check size={32} aria-hidden="true" /> : <X size={30} aria-hidden="true" />}
        </span>
        <p className="mt-4 text-title tabular-nums text-ink-1">{result.pct}%</p>
        <p className="mt-1 text-small text-ink-2">{t('exam.reportScore', { correct: result.correct, total: result.total, pct: EXAM_PASS_PCT })}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button icon={RotateCcw} onClick={onStart} disabled={starting}>{starting ? t('exam.building') : t('exam.retake')}</Button>
          <Button to="/app" variant="secondary" icon={Home}>{t('exam.backHome')}</Button>
        </div>
      </Card>

      <h2 className="mt-10 text-heading text-ink-1">{t('exam.perDomain')}</h2>
      <Card level={2} padding="md" className="mt-4">
        <ul className="divide-y divide-black/[0.06]">
          {CISSP_DOMAINS.map((d) => {
            const pd = result.perDomain[d.id];
            return (
              <li key={d.id} className="px-2 py-3">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="min-w-0 text-body font-semibold text-ink-1">
                    <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: d.color }} aria-hidden="true" />
                    <span className="tabular-nums text-ink-2">{d.id}.</span> {tOr('exam.domain.cissp.' + d.id, d.title)}
                  </p>
                  <p className="flex shrink-0 items-center gap-1.5 text-small tabular-nums text-ink-2">
                    {!pd.passed && <TriangleAlert size={14} className="text-warning" aria-label={t('exam.belowTarget')} />}
                    {pd.pct}% <span className="text-ink-3">({pd.correct}/{pd.total})</span>
                  </p>
                </div>
                <ProgressBar className="mt-2" value={pd.pct} label={`Domain ${d.id}: ${tOr('exam.domain.cissp.' + d.id, d.title)}`} showValue={false} size="sm" />
              </li>
            );
          })}
        </ul>
      </Card>

      {result.missed.length > 0 && (
        <section aria-labelledby="missed-heading" className="mt-10">
          <h2 id="missed-heading" className="text-heading text-ink-1">{t('exam.reviewMissed', { count: result.missed.length })}</h2>
          <ul className="mt-4 space-y-3">
            {result.missed.map((mq) => {
              const chosen = exam.answers[mq.id];
              return (
                <li key={mq.id}>
                  <Card level={1} padding="md">
                    <p className="text-caption font-semibold uppercase tracking-wider" style={{ color: domainById[mq.domain].color }}>
                      {t('exam.domainLabel', { id: mq.domain, title: tOr('exam.domain.cissp.' + mq.domain, domainById[mq.domain].title) })}
                    </p>
                    <p className="mt-1 text-body font-semibold text-ink-1">{mq.card.q}</p>
                    <p className="mt-2 text-small text-ink-2">
                      {t('exam.yourAnswer')} <span className="text-danger">{chosen === undefined ? t('exam.notAnswered') : mq.options[chosen]}</span>
                    </p>
                    <p className="mt-1 text-small text-ink-2">
                      {t('exam.correctAnswer')} <span className="font-semibold text-success">{mq.options[mq.correct]}</span>
                    </p>
                    {mq.card.x && <p className="mt-2 text-small leading-relaxed text-ink-1">{mq.card.x}</p>}
                    {/* Reviewed judgment questions carry a rationale per
                        option; show why the chosen and correct options
                        land where they do. */}
                    {Array.isArray(mq.optionRationales) && chosen !== undefined && mq.optionRationales[chosen] && (
                      <p className="mt-2 text-small leading-relaxed text-ink-2">{mq.optionRationales[chosen]}</p>
                    )}
                    {Array.isArray(mq.optionRationales) && mq.optionRationales[mq.correct] && (
                      <p className="mt-1 text-small leading-relaxed text-ink-2">{mq.optionRationales[mq.correct]}</p>
                    )}
                  </Card>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {result.missed.length === 0 && (
        <EmptyState icon={Award} title={t('exam.flawlessTitle')} text={t('exam.flawlessText')} />
      )}
    </div>
  );
}
