import React from 'react';
import { Check, CircleDot, Circle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { STATUS } from '@/lib/progress/engine';
import { useLanguage } from '@/i18n/LanguageContext';

// Badges carry a fixed meaning. Tone is never decorative: neutral for facts (difficulty,
// duration), the status tones only for state.
const TONE = {
  neutral: 'border-black/10 bg-black/[0.03] text-ink-2',
  success: 'border-success/30 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/10 text-warning',
  danger: 'border-danger/30 bg-danger/10 text-danger',
  info: 'border-info/30 bg-info/10 text-info',
  // 'current' is ink, not violet (AWS-style shell, 2026-12-07): the
  // in-progress badge reads neutral black on the flat shell cards. It is a
  // shared token — the one LessonView pill changes colour with it, but its
  // icon + word (and therefore its meaning) are unchanged.
  current: 'border-black/15 bg-black/[0.04] text-ink-1',
};

export function Badge({ tone = 'neutral', icon: Icon, className, children }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-caption font-semibold', TONE[tone], className)}>
      {Icon && <Icon size={12} aria-hidden="true" />}
      {children}
    </span>
  );
}

const STATUS_BADGE = {
  completed: { tone: 'success', icon: Check },
  'in-progress': { tone: 'current', icon: CircleDot },
  'not-started': { tone: 'neutral', icon: Circle },
  available: { tone: 'neutral', icon: Circle },
  'coming-soon': { tone: 'neutral', icon: Clock },
};

/** Progress status (completed, in-progress, available...): icon + word, never colour alone. */
export function StatusBadge({ status, className }) {
  const { tOr } = useLanguage();
  const { tone, icon } = STATUS_BADGE[status] || STATUS_BADGE['not-started'];
  return (
    <Badge tone={tone} icon={icon} className={className}>
      {tOr(`common.status.${status}`, STATUS[status] || status)}
    </Badge>
  );
}
