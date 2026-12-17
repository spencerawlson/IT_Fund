import React from 'react';
import { ArrowRight, Box, Timer, ExternalLink } from 'lucide-react';
import { Card, IconTile, PageContainer, PageHeader, SectionHeader, Badge } from '@/components/ui-glass';
import LabConsole from '@/components/labs/LabConsole';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import Seo from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';

// Hands-on practice beside the lesson path. Nothing here changes lesson progress.
// Reference material (the modules) lives under Learn -> Concept library.
const PRACTICE = [
  { to: '/lab', icon: Box, titleKey: 'lab.visualLab' },
  { to: '/challenge', icon: Timer, titleKey: 'lab.timedChallenges' },
];

function Tile({ to, href, icon, title }) {
  const inner = (
    <div className="flex items-start gap-4">
      <IconTile icon={icon} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-heading text-ink-1">
          {title}
          {href && <ExternalLink size={16} className="text-ink-2" aria-hidden="true" />}
        </span>
      </span>
      <ArrowRight size={18} className="mt-1 shrink-0 text-ink-2" aria-hidden="true" />
    </div>
  );
  return <Card to={to} href={href}>{inner}</Card>;
}

export default function Practice() {
  const { t } = useLanguage();
  useDocumentTitle(t('lab.practiceSeoTitle'));
  return (
    <PageContainer>
      <Seo
        title={t('lab.practiceSeoTitle')}
        description={t('lab.practiceDesc')}
        path="/practice"
      />
      <PageHeader
        title={t('lab.labs')}
        description={t('lab.practiceDesc')}
      />

      <section aria-labelledby="practice-hands-on">
        <SectionHeader id="practice-hands-on" title={t('lab.handsOn')} />
        <div className="grid gap-4 md:grid-cols-2">
          {PRACTICE.map((tile) => <Tile key={tile.to} {...tile} title={t(tile.titleKey)} />)}
        </div>
      </section>

      <section aria-labelledby="practice-ranges" className="mt-12">
        <SectionHeader
          id="practice-ranges"
          title={t('lab.interactiveLabs')}
          action={<Badge>{t('lab.beta')}</Badge>}
        />
        <div className="glass-2 rounded-card p-2 shadow-xl sm:p-3">
          <LabConsole />
        </div>
        <p className="mt-3 text-caption text-ink-3">{t('lab.newHereHelp')}</p>
      </section>
    </PageContainer>
  );
}
