import React from 'react';
import SiteFooter from '@/components/SiteFooter';
import { Link } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui-glass';
import Seo from '@/components/Seo';
import ThemeToggle from '@/components/ThemeToggle';
import { useLanguage, LanguageSwitcher } from '@/i18n/LanguageContext';

// Terms of service, drawn only from what the codebase does. No invented
// contact channels, no promises the code does not keep.
// Localized fr-FR/es (2026-12-17): only brand/provider names stay English.
export default function Terms() {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  return (
    <div className="min-h-screen text-ink-1">
      <Seo title={t('terms.seoTitle')} description={t('terms.seoDesc')} path="/terms" />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to="/" className="text-body font-bold tracking-tight">Road to CISSP</Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <Button variant="ghost" size="sm" to="/labs">{t('nav.labs')}</Button>
          <Button variant="secondary" size="sm" to="/signin">{t('nav.signIn')}</Button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h1 className="text-[clamp(2rem,1.75rem+2vw,3rem)] font-bold leading-[1.1] tracking-tight text-ink-1">
          {t('terms.title')}
        </h1>
        <p className="mt-4 text-body text-ink-2">{t('terms.intro')}</p>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('terms.planTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('terms.planBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('terms.cancelTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('terms.cancelBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('terms.refundTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('terms.refundA')}{' '}
            <a href="mailto:support@road2cissp.com" className="underline decoration-black/30 underline-offset-4 hover:text-ink-1">support@road2cissp.com</a>
            {' '}{t('terms.refundB')}
          </p>
          <p className="mt-2 text-body text-ink-2">
            {t('terms.refundAppleA')}{' '}
            <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer" className="underline decoration-black/30 underline-offset-4 hover:text-ink-1">reportaproblem.apple.com</a>
            {' '}{t('terms.refundAppleB')}
          </p>
          <p className="mt-2 text-body text-ink-2">{t('terms.failedBody')}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('terms.freeTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('terms.freeBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('terms.useTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('terms.useBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('terms.scoresTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('terms.scoresBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('terms.affilTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('terms.affilBody')}
          </p>
        </section>

        <p className="mt-10 text-small text-ink-3">{t('terms.changed')}</p>
      </main>

      <SiteFooter isAuthenticated={isAuthenticated} />
    </div>
  );
}
