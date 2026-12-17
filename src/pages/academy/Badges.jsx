// All 10 academy badges with earned/locked states. Read-only view over the game engine.
import React from 'react';
import { Award, Flame, Zap, Layers, Swords, Crown, ShieldCheck, Footprints, Lock } from 'lucide-react';
import { Card, PageContainer, PageHeader, IconTile } from '@/components/ui-glass';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import Seo from '@/components/Seo';
import { BADGES, useAcademy } from '@/lib/academy';
import { useLanguage } from '@/i18n/LanguageContext';

const ICONS = { Footprints, Flame, Zap, Layers, Swords, Crown, Award, ShieldCheck };

function BadgeCard({ id, badge, earned }) {
  const { lang, t, tOr } = useLanguage();
  const Icon = ICONS[badge.icon] || Award;
  const title = tOr(`badge.${id}.title`, badge.title);
  const desc = tOr(`badge.${id}.desc`, badge.desc);
  const lockedDesc = lang === 'en' ? `${desc.charAt(0).toLowerCase()}${desc.slice(1)}` : desc;
  const ignited = earned && id.startsWith('streak-');
  return (
    <Card variant="flat" padding="md" className={earned ? '' : 'opacity-75'}>
      <div className="flex items-start gap-4">
        <span className={ignited ? 'streak-ignited inline-flex rounded-control' : 'inline-flex'}>
          <IconTile icon={earned ? Icon : Lock} color={earned ? '#f59e0b' : '#64748b'} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-heading text-ink-1">{title}</h2>
          <p className="mt-1 text-small text-ink-2">{earned ? desc : t('badge.lockedDesc', { desc: lockedDesc })}</p>
          <p className={`mt-2 text-caption font-semibold ${earned ? 'text-emerald-400' : 'text-ink-2'}`}>
            {earned ? t('badge.earned') : t('badge.locked')}
          </p>
        </div>
      </div>
    </Card>
  );
}

export default function Badges() {
  const { t } = useLanguage();
  useDocumentTitle(t('badge.documentTitle'));
  const state = useAcademy();
  const earned = new Set(state.badges || []);
  const entries = Object.entries(BADGES);
  const earnedCount = entries.filter(([id]) => earned.has(id)).length;

  return (
    <PageContainer>
      <Seo
        title={t('badge.seoTitle')}
        description={t('badge.seoDesc')}
        path="/academy/badges"
      />
      <PageHeader
        breadcrumbs={[{ label: t('common.home'), to: '/' }, { label: t('badge.title') }]}
        title={t('badge.title')}
        description={t('badge.description', { earned: earnedCount, total: entries.length })}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {entries.map(([id, badge]) => (
          <BadgeCard key={id} id={id} badge={badge} earned={earned.has(id)} />
        ))}
      </div>
    </PageContainer>
  );
}
