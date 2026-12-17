import React from 'react';
import { Badge } from '@/components/ui-glass';
import { useLanguage } from '@/i18n/LanguageContext';

/** Difficulty level. A fact, not a status, so it uses the neutral badge (no traffic-light colours). */
export default function LevelBadge({ level }) {
  const { tOr } = useLanguage();
  if (!level) return null;
  return <Badge>{tOr(`common.level.${String(level).toLowerCase()}`, level)}</Badge>;
}
