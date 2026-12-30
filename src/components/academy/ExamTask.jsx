import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

/** A hands-on exam task: a prompt, an optional exhibit (log, rules, email) and one menu per row. */
export function ExamTask({ question, answer, onAnswer }) {
  const { t } = useLanguage();
  const { exhibit, rows } = question.task;
  const pick = (row, value) => onAnswer(rows.map((_, i) => (i === row ? value : answer?.[i] ?? null)));
  return (
    <>
      <p className="mt-2 text-small font-semibold text-action">{t('exam.task')}</p>
      <h2 className="mt-1 text-heading text-ink-1">{question.card.q}</h2>
      {exhibit && (
        <pre tabIndex={0} role="region" aria-label={t('exam.taskExhibit')} className="mt-4 overflow-x-auto glass-1 rounded-control p-4 font-mono text-small text-ink-1">{exhibit}</pre>
      )}
      <p className="mt-4 text-small text-ink-2">{t('exam.taskHint')}</p>
      <div className="mt-3 space-y-3">
        {rows.map((row, r) => (
          <label key={r} className="grid gap-2 rounded-control border border-black/10 p-3 text-body text-ink-1 sm:grid-cols-2 sm:items-center">
            <span>{row.label}</span>
            <select
              value={answer?.[r] ?? ''}
              onChange={(e) => pick(r, e.target.value === '' ? null : Number(e.target.value))}
              className="min-h-11 w-full min-w-0 rounded-control border border-black/20 bg-white px-3 text-body text-ink-1"
            >
              <option value="">{t('exam.taskChoose')}</option>
              {row.options.map((option, i) => <option key={i} value={i}>{option}</option>)}
            </select>
          </label>
        ))}
      </div>
    </>
  );
}

/** The missed task in the exam report: each row with the learner's choice and the right one. */
export function ExamTaskReview({ question, answer }) {
  const { t } = useLanguage();
  return (
    <ul className="mt-2 space-y-2 text-small text-ink-2">
      {question.task.rows.map((row, r) => {
        const right = answer?.[r] === question.correct[r];
        return (
          <li key={r}>
            <span className="font-semibold text-ink-1">{row.label}</span><br />
            {!right && <>{t('exam.yourAnswer')} <span className="text-danger">{row.options[answer?.[r]] ?? t('exam.notAnswered')}</span><br /></>}
            {t('exam.correctAnswer')} <span className="font-semibold text-success">{row.options[question.correct[r]]}</span>
          </li>
        );
      })}
    </ul>
  );
}
