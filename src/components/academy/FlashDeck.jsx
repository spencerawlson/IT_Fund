import React, { useState, useEffect, useCallback } from 'react';
import { Check, X, RotateCw } from 'lucide-react';
import { gradeCard, cardState, useAcademy, MAX_BOX } from '@/lib/academy';
import RichText from './RichText';
import TutorAssist from './tutor/TutorAssist';
import { useLanguage } from '@/i18n/LanguageContext';

// Cards answered "Again" come back this many cards later in the same session.
const REQUEUE_GAP = 3;

/** Spaced-repetition flashcards. Calls onDone({ known, total }) when the queue is empty. */
export default function FlashDeck({ cards, color = '#3B82F6', onGrade, onDone, meta }) {
  const { lang, t } = useLanguage();
  const state = useAcademy();
  const [queue, setQueue] = useState(cards);
  const [flipped, setFlipped] = useState(false);
  const [firstTry, setFirstTry] = useState({});
  const current = queue[0];

  const answer = useCallback(
    (known) => {
      if (!current || !flipped) return;
      gradeCard(current.id, known, undefined, current.rev);
      onGrade?.(current, known);
      const tries = { ...firstTry };
      if (!(current.id in tries)) tries[current.id] = known;
      setFirstTry(tries);
      const rest = queue.slice(1);
      if (!known) rest.splice(Math.min(REQUEUE_GAP, rest.length), 0, current);
      setFlipped(false);
      setQueue(rest);
      if (!rest.length) {
        onDone({ known: Object.values(tries).filter(Boolean).length, total: cards.length });
      }
    },
    [current, flipped, firstTry, queue, cards.length, onDone, onGrade]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === '1') answer(false);
      else if (e.key === '2') answer(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answer]);

  if (!current) return null;

  const box = cardState(state, current.id).box;
  const done = cards.length - new Set(queue.map((c) => c.id)).size;

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center justify-between text-caption text-ink-2">
        <span>
          {t('flash.cleared', { done, total: cards.length })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          {t('flash.box')}
          {Array.from({ length: MAX_BOX }, (_, i) => (
            <span key={i} className="h-2 w-2 rounded-full" style={{ backgroundColor: i < box ? color : 'rgba(255,255,255,0.12)' }} />
          ))}
        </span>
      </div>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-black/[0.04]">
        <div className="h-full rounded-full bg-action transition-all" style={{ width: `${(done / cards.length) * 100}%` }} />
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="flip-card block h-[22rem] w-full text-left sm:h-80"
        aria-label={flipped ? t('flash.showQuestion') : t('flash.revealAnswer')}
      >
        <div className={`flip-inner relative h-full w-full ${flipped ? 'flipped' : ''}`}>
          <div className="flip-front absolute inset-0 flex flex-col items-center justify-center gap-4 glass-2 rounded-control p-7 text-center">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{t('common.question')}</p>
            <h2 className="text-xl font-bold leading-snug text-ink-1 sm:text-2xl">
              <RichText text={current.q} />
            </h2>
            <p className="inline-flex items-center gap-1 text-caption text-ink-2">
              <RotateCw size={12} /> {t('flash.flipHint')}
            </p>
          </div>
          <div
            className="flip-back absolute inset-0 flex flex-col justify-center gap-3 overflow-y-auto rounded-control border p-7"
            style={{ borderColor: `${color}55`, background: `linear-gradient(135deg, ${color}1f, transparent)` }}
          >
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{t('common.answer')}</p>
            <p className="text-xl font-bold leading-snug text-ink-1">
              <RichText text={current.a} />
            </p>
            {current.x && (
              <p className="text-sm leading-relaxed text-ink-2">
                <RichText text={current.x} />
              </p>
            )}
          </div>
        </div>
      </button>

      {flipped && (
        <TutorAssist
          key={current.id}
          actions={[{ mode: 'simplify', label: t('flash.explainSimply') }, { mode: 'example', label: t('flash.realExample') }]}
          context={{ ...meta, lang, question: current.q, answer: current.a, explanation: current.x }}
          className="mt-4"
        />
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          onClick={() => answer(false)}
          disabled={!flipped}
          className="flex items-center justify-center gap-2 glass-2 rounded-xl py-3 text-sm font-semibold text-ink-2 transition hover:bg-rose-500/10 hover:text-danger disabled:cursor-not-allowed disabled:opacity-40"
        >
          <X size={16} /> {t('flash.again')} <kbd className="ml-1 text-caption text-ink-2">1</kbd>
        </button>
        <button
          onClick={() => answer(true)}
          disabled={!flipped}
          className="glass-btn flex min-h-11 items-center justify-center gap-2 rounded-control text-body font-semibold"
        >
          <Check size={16} /> {t('flash.gotIt')} <kbd className="ml-1 text-caption opacity-70">2</kbd>
        </button>
      </div>
      <p className="mt-3 text-center text-caption text-ink-2">
        {t('flash.honesty', { again: t('flash.again'), gotIt: t('flash.gotIt') })}
      </p>
    </div>
  );
}
