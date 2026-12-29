import React from 'react';
import SiteFooter from '@/components/SiteFooter';
import { Link } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui-glass';
import Seo from '@/components/Seo';
import { openConsentSettings } from '@/lib/consent';
import { isNative } from '@/lib/native';
import ThemeToggle from '@/components/ThemeToggle';
import { useLanguage, LanguageSwitcher } from '@/i18n/LanguageContext';

// Privacy policy, drawn only from what the codebase does. No invented
// contact channels, no promises the code does not keep. If the product
// starts collecting something new, this page must be updated with it.
// Localized fr-FR/es (2026-12-17): only brand/provider names stay English.
export default function Privacy() {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  return (
    <div className="min-h-screen text-ink-1">
      <Seo title={t('privacy.seoTitle')} description={t('privacy.seoDesc')} path="/privacy" />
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
          {t('privacy.title')}
        </h1>
        <p className="mt-4 text-body text-ink-2">{t('privacy.intro')}</p>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.officerTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.officerBody')} <a href="mailto:support@road2cissp.com" className="font-semibold text-ink-1 underline">support@road2cissp.com</a>
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.signinTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.signinBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.studyTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.studyBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.classTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.classBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.aiTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.aiBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.payTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.payBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.analyticsTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.analyticsA')} {isNative() ? (
              <>{t('privacy.analyticsNative')}</>
            ) : (
              <>{t('privacy.analyticsWebA')}{' '}
              <button type="button" onClick={openConsentSettings} className="font-semibold text-ink-1 underline">
                {t('footer.cookieSettings')}
              </button>{' '}
              {t('privacy.analyticsWebB')}</>
            )} {t('privacy.analyticsCampaign')} {t('privacy.analyticsNoAds')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.notDoTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.notDoBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.placeTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.placeBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.keepTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.keepBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.secureTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.secureBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.rightsTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.rightsBody')} <a href="mailto:support@road2cissp.com" className="font-semibold text-ink-1 underline">support@road2cissp.com</a>
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.deleteTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.deleteBody')}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('privacy.ageTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('privacy.ageBody')}
          </p>
        </section>

        <p className="mt-10 text-small text-ink-3">{t('privacy.changed')}</p>
      </main>

      <SiteFooter isAuthenticated={isAuthenticated} />
    </div>
  );
}
