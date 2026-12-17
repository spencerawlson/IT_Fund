import React, { useEffect, useState, useCallback } from 'react';
import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';
import RichText from '../RichText';
import TutorAssist from '../tutor/TutorAssist';
import CypherFace from '../tutor/CypherFace';
import { useLanguage } from '@/i18n/LanguageContext';

/**
 * Attempt tracking shared by every step: `check(isRight)` moves idle -> correct | wrong,
 * and after `maxTries` misses to revealed. `firstTry` is what feeds spaced repetition.
 */
export function useAttempts(maxTries = 2) {
  const [status, setStatus] = useState('idle');
  const [tries, setTries] = useState(0);
  const check = useCallback(
    (isRight) => {
      if (isRight) return setStatus('correct');
      const n = tries + 1;
      setTries(n);
      setStatus(n >= maxTries ? 'revealed' : 'wrong');
    },
    [tries, maxTries]
  );
  return { status, tries, check, retry: () => setStatus('idle'), reveal: () => setStatus('revealed'), firstTry: status === 'correct' && tries === 0 };
}

const PRAISE_KEYS = ['lesson.feedback.praise1', 'lesson.feedback.praise2', 'lesson.feedback.praise3', 'lesson.feedback.praise4', 'lesson.feedback.praise5'];

/**
 * Bottom sheet with the primary action; Enter triggers it. `tutor` is the study context for
 * the AI tutor: a Hint before checking, an explanation after.
 */
export default function FeedbackBar({ status, canCheck, onCheck, onRetry, onReveal, onContinue, answer, explanation, tutor }) {
  const { lang, t } = useLanguage();
  const [praiseKey] = useState(() => PRAISE_KEYS[Math.floor(Math.random() * PRAISE_KEYS.length)]);
  const praise = t(praiseKey);

  const primary = useCallback(() => {
    if (status === 'idle' && canCheck) onCheck();
    else if (status === 'wrong') onRetry();
    else if (status === 'correct' || status === 'revealed') onContinue();
  }, [status, canCheck, onCheck, onRetry, onContinue]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      primary();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [primary]);

  const tone =
    status === 'correct' ? 'border-success/40' : status === 'wrong' ? 'border-danger/40' : status === 'revealed' ? 'border-warning/40' : 'border-black/10';
  const label = status === 'idle' ? t('lesson.feedback.check') : status === 'wrong' ? t('lesson.feedback.tryAgain') : t('common.continue');
  // Cypher reacts to the answer: Happy at rest and on a right answer, Sad
  // on a wrong one (and on reveal, after the misses). The face is always
  // mounted, so the Happy -> Sad change cross-fades instead of popping in
  // already sad. Back to Happy is automatic: a retry resets status to
  // 'idle', and the next question mounts a fresh bar.
  const faceEmotion = status === 'wrong' || status === 'revealed' ? 'sad' : 'happy';

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-safe sm:px-6">
      <div className={`glass-3 mx-auto w-full max-w-2xl rounded-card lg:max-w-3xl border p-4 sm:p-5 ${tone} ${status !== 'idle' ? 'animate-rise' : ''}`}>
        {status !== 'idle' && (
          <div className="mb-3 max-h-[34vh] overflow-y-auto">
            {status === 'correct' && (
              <p className="flex items-center gap-2 text-base font-bold text-success"><CheckCircle2 size={20} /> {praise}</p>
            )}
            {status === 'wrong' && (
              <p className="flex items-center gap-2 text-base font-bold text-danger"><XCircle size={20} /> {t('lesson.feedback.notQuiteRetry')}</p>
            )}
            {status === 'revealed' && (
              <>
                <p className="flex items-center gap-2 text-base font-bold text-warning"><Lightbulb size={20} /> {t('lesson.feedback.hereAnswer')}</p>
                {answer && <p className="mt-1 text-sm font-semibold text-ink-1"><RichText text={answer} /></p>}
              </>
            )}
            {explanation && status !== 'wrong' && (
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                <span className="font-semibold text-ink-1">{t('lesson.feedback.why')} </span>
                <RichText text={explanation} />
              </p>
            )}
          </div>
        )}
        {tutor && (
          <TutorAssist
            key={status === 'idle' ? 'before' : 'after'}
            actions={status === 'idle' ? [{ mode: 'hint', label: t('common.hint') }] : [{ mode: 'explain', label: status === 'correct' ? t('lesson.feedback.explainMore') : t('quiz.helpUnderstand') }]}
            context={{ ...tutor, lang }}
            className="mb-3"
            answerClassName="max-h-[26vh] overflow-y-auto"
          />
        )}
        <div className="flex items-center gap-2">
          <CypherFace emotion={faceEmotion} className="h-[52px] w-[52px] shrink-0" />
          {status === 'wrong' && onReveal && (
            <button type="button" onClick={onReveal} className="rounded-control border border-black/15 bg-black/[0.03] px-4 py-3.5 text-sm font-semibold text-ink-2 transition hover:bg-black/[0.04]">
              {t('lesson.feedback.showAnswer')}
            </button>
          )}
          <button
            type="button"
            onClick={primary}
            disabled={status === 'idle' && !canCheck}
            className="glass-btn flex-1 rounded-control py-3.5 text-base font-bold"
          >
            {label}
          </button>
        </div>
      </div>
    </div>
  );
}
