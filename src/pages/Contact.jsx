import React from 'react';
import SiteFooter from '@/components/SiteFooter';
import { Link } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui-glass';
import Seo from '@/components/Seo';
import ThemeToggle from '@/components/ThemeToggle';
import { useLanguage, LanguageSwitcher } from '@/i18n/LanguageContext';

// Contact: email only, by design. There is no contact form — a form that
// submits nowhere is worse than a mailto link. The address below is the
// support channel; delivery (support@ -> the owner's inbox) is a DNS/host
// step, not something this repo configures.
// Localized fr-FR/es (2026-12-17).
export const SUPPORT_EMAIL = 'support@road2cissp.com';

export default function Contact() {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  return (
    <div className="min-h-screen text-ink-1">
      <Seo title={t('contact.seoTitle')} description={t('contact.seoDesc')} path="/contact" />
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
          {t('contact.title')}
        </h1>
        <p className="mt-4 text-body text-ink-2">{t('contact.intro')}</p>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('contact.emailTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-ink-1 underline decoration-black/30 underline-offset-4 hover:text-ink-1">
              {SUPPORT_EMAIL}
            </a>
          </p>
          <p className="mt-4 text-body text-ink-2">{t('contact.emailBody')}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-heading font-semibold text-ink-1">{t('contact.beforeTitle')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('contact.beforeA')}{' '}
            <Link to="/faq" className="underline decoration-black/30 underline-offset-4 hover:text-ink-1">{t('contact.faqPage')}</Link>
            {' '}{t('contact.beforeB')}
          </p>
        </section>
      </main>

      <SiteFooter isAuthenticated={isAuthenticated} />
    </div>
  );
}
