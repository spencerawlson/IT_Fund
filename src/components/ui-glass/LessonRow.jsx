import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/i18n/LanguageContext';

const STATUS_TEXT = { completed: 'Completed', 'in-progress': 'In progress', available: 'Ready to start' };

function Marker({ status }) {
  const base = 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border';
  if (status === 'completed') return <span className={cn(base, 'border-success/40 bg-success/15 text-success')}><Check size={16} aria-hidden="true" /></span>;
  // In-progress is ink, not violet (AWS-style shell, 2026-12-07): the marker
  // and the current-row ring read black in light mode, white in dark mode.
  if (status === 'in-progress') return <span className={cn(base, 'border-ink-1 bg-ink-1/5')}><span className="h-2.5 w-2.5 rounded-full bg-ink-1" /></span>;
  return <span className={cn(base, 'border-black/30')} />;
}

/**
 * One lesson in a syllabus: marker, "1.2 · Title", status and time. Every lesson is open, so a
 * row links whenever `to` is given. `current` highlights the recommended next lesson.
 */
export function LessonRow({ number, title, status, minutes, to, current = false }) {
  const { t, tOr } = useLanguage();
  const statusText = status === 'available'
    ? t('common.status.ready')
    : tOr(`common.status.${status}`, STATUS_TEXT[status]);
  const body = (
    <>
      <Marker status={status} />
      <span className="min-w-0 flex-1">
        <span className="block text-body font-semibold text-ink-1">
          <span className="tabular-nums text-ink-2">{number}</span>
          <span aria-hidden="true"> · </span>
          {title}
        </span>
        <span className="block text-small text-ink-2">
          {statusText}
          {minutes ? ` · ${t('common.minutes', { n: minutes })}` : ''}
        </span>
      </span>
      <ChevronRight size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
    </>
  );
  const classes = cn(
    'flex items-center gap-4 rounded-control px-3 py-3',
    current && 'bg-black/[0.04] ring-1 ring-inset ring-ink-1/20',
  );

  if (!to) return <div className={classes}>{body}</div>;
  return (
    <Link to={to} className={cn(classes, 'transition-colors hover:bg-black/[0.05]')} aria-current={current ? 'step' : undefined}>
      {body}
    </Link>
  );
}
