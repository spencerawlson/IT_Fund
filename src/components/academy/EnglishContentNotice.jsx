import React, { useEffect, useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { fetchExamLang } from '@/lib/content';
import { examServedInEnglish, practiceNotice } from '@/lib/englishNotice';
import { cn } from '@/lib/utils';

// Visible "this content is in English for now" notices (Dec 19, 2026 audit
// P1), in the UI language — the counterpart to LessonView's
// translationPending note for lesson bodies. Amber note styling matches
// that note so every untranslated surface reads the same way.

function Notice({ className, children }) {
  return (
    <p
      role="note"
      className={cn(
        'flex items-start gap-2 rounded-control border border-amber-200 bg-amber-50 px-4 py-3 text-small text-amber-900',
        className,
      )}
    >
      <TriangleAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/**
 * Running exam / report: the served lang is known (persisted on the exam
 * session by start*Exam), so the notice is definitive and disappears by
 * itself once the cert pool serves fr/es.
 */
export function ExamEnglishNotice({ servedLang, className }) {
  const { lang, t } = useLanguage();
  if (!examServedInEnglish(lang, servedLang)) return null;
  return <Notice className={className}>{t('exam.englishNotice')}</Notice>;
}

/**
 * Exam start screen: the exam is not built yet, so ask the server which
 * language this cert's pool currently serves (all-or-nothing per pool).
 * Until that answers — or if it fails — show the honest conditional
 * wording, never silence and never a claim the pool is English when it
 * may already serve translated. English UI: no notice, no fetch.
 */
export function ExamStartEnglishNotice({ certId, className }) {
  const { lang, t } = useLanguage();
  const [servedLang, setServedLang] = useState(null);
  useEffect(() => {
    if (lang === 'en') return undefined;
    let live = true;
    setServedLang(null);
    fetchExamLang(certId, lang)
      .then((data) => { if (live) setServedLang(data.lang || 'en'); })
      .catch(() => { /* keep the conditional wording */ });
    return () => { live = false; };
  }, [certId, lang]);
  if (lang === 'en') return null;
  if (servedLang && !examServedInEnglish(lang, servedLang)) return null;
  return (
    <Notice className={className}>
      {t(servedLang === 'en' ? 'exam.englishNotice' : 'exam.englishNoticeMaybe')}
    </Notice>
  );
}

/**
 * Practice cards/puzzles: `practice` is a getDeckContent result (or an
 * aggregatePracticeLang sum). With `showCounts` the partial wording names
 * the exact translated/total; without it (multi-deck sessions, where the
 * session is a subset of the pool) it stays generic.
 */
export function PracticeEnglishNotice({ practice, showCounts = false, className }) {
  const { lang, t } = useLanguage();
  const notice = practiceNotice(lang, practice);
  if (!notice) return null;
  const text = notice.kind === 'english'
    ? t('lesson.practiceEnglishNotice')
    : showCounts && notice.total
      ? t('lesson.practicePartialNoticeCount', { translated: notice.translated, total: notice.total })
      : t('lesson.practicePartialNotice');
  return <Notice className={className}>{text}</Notice>;
}
