import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '@/components/ui-glass';
import Seo from '@/components/Seo';
import SiteFooter from '@/components/SiteFooter';
import ThemeToggle from '@/components/ThemeToggle';
import { COUNTS } from '@/data/counts';
import { useLanguage, LanguageSwitcher } from '@/i18n/LanguageContext';
import { useAuth } from '@/lib/AuthContext';
import { seoFor, localizedPath } from '@/seo/localizedSeo';
import { SUPPORT_EMAIL } from './Contact';

const STEPS = ['open', 'join', 'follow'];
const INCLUDED = ['courses', 'practice', 'languages', 'access'];
const LIMITS = ['grades', 'teacher', 'lms'];

/** Public page for teachers and schools: demo video, how a class works, pilot offer. */
export default function Schools() {
  const { t, lang } = useLanguage();
  const { isAuthenticated } = useAuth();
  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(t('schools.mailSubject'))}`;
  const list = (group, keys) => (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-body text-ink-2">
      {keys.map((k) => <li key={k}>{t(`schools.${group}.${k}`, { labs: COUNTS.labs })}</li>)}
    </ul>
  );
  return (
    <div className="min-h-screen text-ink-1">
      <Seo {...seoFor(lang, '/schools', { title: 'Security+ practice for schools and teachers · Road to CISSP', description: t('schools.intro') })} />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to={localizedPath(lang, '/')} className="text-body font-bold tracking-tight">Road to CISSP</Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <Button variant="secondary" size="sm" to="/teach">{t('teach.title')}</Button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <h1 className="text-[clamp(2rem,1.75rem+2vw,3rem)] font-bold leading-[1.1] tracking-tight text-ink-1">{t('schools.title')}</h1>
        <p className="mt-4 max-w-reading text-body text-ink-2">{t('schools.intro')}</p>
        <LanguageSwitcher className="mt-4 w-fit sm:hidden" />

        {/* Silent film; the steps below say the same thing in text. */}
        <video
          key={lang}
          controls
          playsInline
          preload="none"
          poster={`/videos/schools-${lang}.jpg`}
          src={`/videos/schools-${lang}.mp4`}
          aria-label={t('schools.videoLabel')}
          className="mt-8 aspect-video w-full rounded-card border border-black/10 bg-black"
        />
        <p className="mt-2 text-small text-ink-3">{t('schools.videoNote')}</p>

        <h2 className="mt-12 text-heading font-semibold text-ink-1">{t('schools.howTitle')}</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {STEPS.map((k, i) => (
            <li key={k}>
              <Card level={2} padding="lg" className="h-full">
                <h3 className="text-body font-semibold text-ink-1">{i + 1}. {t(`schools.step.${k}Title`)}</h3>
                <p className="mt-2 text-small text-ink-2">{t(`schools.step.${k}`)}</p>
              </Card>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          <section>
            <h2 className="text-heading font-semibold text-ink-1">{t('schools.includedTitle')}</h2>
            {list('included', INCLUDED)}
          </section>
          <section>
            <h2 className="text-heading font-semibold text-ink-1">{t('schools.limitsTitle')}</h2>
            {list('limits', LIMITS)}
          </section>
        </div>

        <Card level={2} padding="lg" className="mt-12">
          <h2 className="text-heading font-semibold text-ink-1">{t('schools.pilotTitle')}</h2>
          <p className="mt-2 max-w-reading text-body text-ink-2">{t('schools.pilotBody')}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button href={mailto} target="_self">{t('schools.pilotButton')}</Button>
            <span className="text-small text-ink-2">{SUPPORT_EMAIL}</span>
          </div>
        </Card>
      </main>

      <SiteFooter isAuthenticated={isAuthenticated} />
    </div>
  );
}
