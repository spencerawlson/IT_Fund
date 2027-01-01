import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { localizedPath } from '@/seo/localizedSeo';

/** The small public-page footer (FAQ / Pricing-or-Account / Privacy /
 *  Terms / Contact), shared so its labels translate in one place. */
export default function SiteFooter({ isAuthenticated = false }) {
  const { t, lang } = useLanguage();
  return (
    <footer className="border-t border-black/10 py-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
        <span className="text-caption text-ink-3">{t('footer.copyright', { year: new Date().getFullYear() })} {t('footer.tagline')}</span>
        <div className="flex flex-wrap gap-4 text-caption text-ink-3">
          <Link to="/faq" className="hover:text-ink-1">{t('footer.faq')}</Link>
          {isAuthenticated ? (
            <Link to="/signin" className="hover:text-ink-1">{t('footer.account')}</Link>
          ) : (
            <Link to="/pricing" className="hover:text-ink-1">{t('nav.pricing')}</Link>
          )}
          <Link to={localizedPath(lang, '/schools')} className="hover:text-ink-1">{t('schools.footerLink')}</Link>
          <Link to="/cram-kit" className="hover:text-ink-1">{t('cramKit.footerLink')}</Link>
          <Link to="/privacy" className="hover:text-ink-1">{t('footer.privacy')}</Link>
          <Link to="/terms" className="hover:text-ink-1">{t('footer.terms')}</Link>
          <Link to="/contact" className="hover:text-ink-1">{t('footer.contact')}</Link>
        </div>
      </div>
    </footer>
  );
}
