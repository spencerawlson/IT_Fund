import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Timer, Play, RotateCcw, CheckCircle2, XCircle, Trophy, Terminal, Calculator, Shield, Zap } from 'lucide-react';
import { CHALLENGES, TYPE_META } from '@/data/challenges';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import Seo from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';

const CHALLENGE_CAT_KEYS = { All: 'challenge.cat.all', 'CLI Fix': 'challenge.cat.cli', Subnetting: 'challenge.cat.subnet', Firewall: 'challenge.cat.firewall' };
const CHALLENGE_TYPE_KEYS = { cli: 'challenge.cat.cli', subnet: 'challenge.cat.subnet', firewall: 'challenge.cat.firewall' };

const CHALLENGE_TIME = 45;
const CATEGORIES = ['All', 'CLI Fix', 'Subnetting', 'Firewall'];
const TYPE_KEY = { 'CLI Fix': 'cli', Subnetting: 'subnet', Firewall: 'firewall' };
const ICONS = { Terminal, Calculator, Shield };

function normalize(s) {
  return s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/^["']|["']$/g, '');
}

export default function Challenge() {
  const { t, tOr } = useLanguage();
  useDocumentTitle(t('challenge.documentTitle'));
  const [phase, setPhase] = useState('intro');
  const [category, setCategory] = useState('All');
  const [queue, setQueue] = useState([]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState(CHALLENGE_TIME);
  const [results, setResults] = useState([]);

  const current = queue[idx];

  const start = () => {
    let pool = category === 'All' ? CHALLENGES : CHALLENGES.filter((c) => c.type === TYPE_KEY[category]);
    pool = [...pool].sort(() => Math.random() - 0.5);
    setQueue(pool);
    setIdx(0);
    setResults([]);
    setInput('');
    setSelected(null);
    setAnswered(false);
    setWasCorrect(false);
    setTimedOut(false);
    setTimeLeft(CHALLENGE_TIME);
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing' || answered) return;
    if (timeLeft <= 0) {
      lockAnswer(false, true);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, answered, timeLeft]);

  function lockAnswer(correct, timeout = false) {
    const points = correct ? 100 + timeLeft * 2 : 0;
    setWasCorrect(correct);
    setTimedOut(timeout);
    setResults((r) => [...r, { id: current.id, correct, points, timeout }]);
    setAnswered(true);
  }

  const submit = () => {
    if (answered) return;
    let correct = false;
    if (current.type === 'cli') {
      const norm = normalize(input);
      correct = current.accepts.map(normalize).includes(norm);
    } else {
      correct = selected === current.correct;
    }
    lockAnswer(correct, false);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      setPhase('done');
      return;
    }
    setIdx((i) => i + 1);
    setInput('');
    setSelected(null);
    setAnswered(false);
    setWasCorrect(false);
    setTimedOut(false);
    setTimeLeft(CHALLENGE_TIME);
  };

  const totalScore = results.reduce((s, r) => s + r.points, 0);
  const correctCount = results.filter((r) => r.correct).length;
  const timePct = (timeLeft / CHALLENGE_TIME) * 100;

  const meta = current ? TYPE_META[current.type] : null;
  const TypeIcon = meta ? ICONS[meta.icon] : Terminal;

  return (
    <div className="min-h-screen text-ink-1">
      <Seo
        title={t('challenge.seoTitle')}
        description={t('challenge.seoDesc')}
        path="/challenge"
      />

      <div className="relative mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
        <Link to="/practice" className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink-2 transition hover:text-ink-1">
          <ArrowLeft size={15} /> {t('challenge.practice')}
        </Link>

        <header className="mb-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-danger">
            <Zap size={16} /> {t('challenge.mode')}
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{t('challenge.heading')}</h1>
          <p className="mt-2 max-w-xl text-body leading-relaxed text-ink-2">{t('challenge.intro')}</p>
        </header>

        {/* INTRO */}
        {phase === 'intro' && (
          <div className="rounded-control glass-1 p-6">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{t('challenge.chooseTrack')}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {CATEGORIES.map((cat) => {
                const key = TYPE_KEY[cat];
                const count = cat === 'All' ? CHALLENGES.length : CHALLENGES.filter((c) => c.type === key).length;
                const Icon = cat === 'All' ? Zap : ICONS[TYPE_META[key].icon];
                return (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                      category === cat ? 'border-rose-500/50 bg-rose-500/10' : 'border-black/10 bg-black/[0.06] hover:bg-black/[0.12]'
                    }`}
                  >
                    <Icon size={18} className={category === cat ? 'text-danger' : 'text-ink-2'} />
                    <div>
                      <p className="text-sm font-bold text-ink-1">{tOr(CHALLENGE_CAT_KEYS[cat], cat)}</p>
                      <p className="text-caption text-ink-2">{t('challenge.countEach', { count })}</p>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 rounded-lg border border-black/10 bg-black/[0.06] px-4 py-3 text-caption text-ink-2">
              <p>{t('challenge.ruleCli')}</p>
              <p>{t('challenge.rulePick')}</p>
              <p>{t('challenge.ruleScore')}</p>
            </div>
            <button
              onClick={start}
              className="mt-5 inline-flex items-center gap-2 glass-btn rounded-control px-5 py-2.5 text-small font-semibold"
            >
              <Play size={16} /> {t('challenge.start')}
            </button>
          </div>
        )}

        {/* PLAYING */}
        {phase === 'playing' && current && (
          <div>
            {/* status bar */}
            <div className="mb-4 flex items-center justify-between text-caption">
              <span className="text-ink-2">{t('challenge.progress', { i: idx + 1, total: queue.length })}</span>
              <span className="font-semibold text-amber-700">{t('challenge.scoreColon', { score: totalScore })}</span>
            </div>
            <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.04]">
              <div
                className={`h-full rounded-full transition-all ${timeLeft <= 10 ? 'bg-rose-500' : 'bg-amber-400'}`}
                style={{ width: `${timePct}%` }}
              />
            </div>

            {/* challenge card */}
            <div className="rounded-control glass-1 p-6">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.08] px-2.5 py-1 text-caption font-bold uppercase tracking-wider text-ink-2">
                  <TypeIcon size={12} /> {tOr(CHALLENGE_TYPE_KEYS[current.type], meta.label)}
                </span>
                <span className={`inline-flex items-center gap-1 text-caption font-semibold ${timeLeft <= 10 ? 'text-danger' : 'text-ink-2'}`}>
                  <Timer size={12} /> {timeLeft}s
                </span>
              </div>

              <p className="mt-4 text-base font-bold leading-relaxed text-ink-1">{current.prompt}</p>
              {current.context && (
                <p className="mt-2 font-mono text-caption text-ink-2">{current.context}</p>
              )}

              {/* input */}
              {!answered && current.type === 'cli' && (
                <form
                  onSubmit={(e) => { e.preventDefault(); submit(); }}
                  className="mt-4"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    autoFocus
                    spellCheck={false}
                    autoComplete="off"
                    placeholder={t('challenge.typeCommand')}
                    className="w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 font-mono text-sm text-ink-1 shadow-inner outline-none focus:border-rose-500/50"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-ink-1 transition hover:bg-rose-400 disabled:opacity-40"
                  >
                    {t('challenge.submit')}
                  </button>
                </form>
              )}

              {!answered && current.type !== 'cli' && (
                <div className="mt-4 grid gap-2">
                  {current.options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => setSelected(i)}
                      className={`rounded-lg border px-3 py-2.5 text-left text-sm transition ${
                        selected === i ? 'border-rose-500/60 bg-rose-500/10 text-ink-1' : 'border-black/10 bg-black/[0.06] text-ink-2 hover:bg-black/[0.12]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                  <button
                    onClick={submit}
                    disabled={selected === null}
                    className="mt-1 inline-flex items-center gap-2 rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-ink-1 transition hover:bg-rose-400 disabled:opacity-40"
                  >
                    {t('challenge.submit')}
                  </button>
                </div>
              )}

              {/* feedback */}
              {answered && (
                <div className="mt-4">
                  <div className={`flex items-center gap-2 rounded-lg border p-3 ${wasCorrect ? 'border-green-500/30 bg-green-500/10' : 'border-rose-500/30 bg-rose-500/10'}`}>
                    {wasCorrect ? <CheckCircle2 size={18} className="text-green-400" /> : <XCircle size={18} className="text-danger" />}
                    <div>
                      <p className={`text-sm font-bold ${wasCorrect ? 'text-green-700' : 'text-danger'}`}>
                        {wasCorrect ? t('challenge.correctBang') : timedOut ? t('challenge.timesUp') : t('common.notQuite')}
                      </p>
                      <p className="text-caption text-ink-2">
                        {wasCorrect ? t('challenge.pointsBonus', { points: 100 + (timeLeft * 2), seconds: timeLeft }) : t('challenge.noPointsAwarded')}
                      </p>
                    </div>
                  </div>

                  {/* reveal correct for mc */}
                  {current.type !== 'cli' && !wasCorrect && (
                    <p className="mt-3 text-caption text-ink-2">
                      {t('exam.correctAnswer')} <span className="font-semibold text-green-700">{current.options[current.correct]}</span>
                    </p>
                  )}
                  {current.type === 'cli' && !wasCorrect && (
                    <p className="mt-3 text-caption text-ink-2">
                      {t('challenge.accepted')} <span className="font-mono font-semibold text-green-700">{current.accepts[0]}</span>
                    </p>
                  )}
                  <p className="mt-2 text-caption leading-relaxed text-ink-2">{current.explanation}</p>

                  <button
                    onClick={next}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-black/[0.04] px-4 py-2 text-sm font-semibold text-ink-1 transition hover:bg-black/[0.05]"
                  >
                    {idx + 1 >= queue.length ? t('challenge.seeResults') : t('challenge.nextChallenge')} →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* DONE */}
        {phase === 'done' && (
          <div className="rounded-control glass-1 p-6 text-center">
            <Trophy size={32} className="mx-auto text-amber-400" />
            <h2 className="mt-3 text-2xl font-bold text-ink-1">{t('challenge.pts', { score: totalScore })}</h2>
            <p className="mt-1 text-sm text-ink-2">{t('challenge.correctSummary', { correct: correctCount, total: queue.length })}</p>
            <div className="mt-5 space-y-1.5 text-left">
              {results.map((r, i) => {
                const ch = CHALLENGES.find((c) => c.id === r.id);
                return (
                  <div key={i} className="flex items-center gap-2 rounded-lg border border-black/10 bg-black/[0.06] px-3 py-2 text-caption">
                    {r.correct ? <CheckCircle2 size={14} className="text-green-400" /> : <XCircle size={14} className="text-danger" />}
                    <span className="flex-1 truncate text-ink-2">{ch.prompt}</span>
                    <span className="font-semibold text-ink-2">{r.points}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={start}
                className="inline-flex items-center gap-2 glass-btn rounded-control px-5 py-2.5 text-small font-semibold"
              >
                <RotateCcw size={16} /> {t('challenge.playAgain')}
              </button>
              <button
                onClick={() => setPhase('intro')}
                className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-black/[0.08] px-5 py-2.5 text-sm font-semibold text-ink-1 transition hover:bg-black/[0.12]"
              >
                {t('challenge.changeTrack')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}