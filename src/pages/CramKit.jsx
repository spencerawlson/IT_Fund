import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CalendarDays, Check, Download, Layers, Lightbulb, ListChecks, Loader2,
  ScrollText, Square, Target, TriangleAlert, X,
} from 'lucide-react';
import { Button, Card } from '@/components/ui-glass';
import { useAuth } from '@/lib/AuthContext';
import { isIapPlatform } from '@/lib/iap';
import Seo from '@/components/Seo';
import SiteFooter from '@/components/SiteFooter';
import ThemeToggle from '@/components/ThemeToggle';
import { useLanguage, LanguageSwitcher } from '@/i18n/LanguageContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

// Fallback matches the backend contract (GET /billing/cram-kit); replaced
// by the live Stripe price. `configured` gates the buy button exactly like
// the annual plan on Pricing: until the price exists in Stripe the page is
// informational and the button says "Coming soon", never a broken checkout.
const FALLBACK = { display: '$9.99', amount: '9.99', currency: 'USD', configured: false };

// Stripe sends the buyer back to /cram-kit?purchase=success; the webhook
// that grants ownership can lag a few seconds, so poll the status endpoint
// a handful of times before giving up and pointing at support.
const CONFIRM_ATTEMPTS = 5;
const CONFIRM_DELAY_MS = 2000;

const INSIDE = [
  { icon: ListChecks, titleKey: 'cramKit.inside.checklist.title', textKey: 'cramKit.inside.checklist.text' },
  { icon: ScrollText, titleKey: 'cramKit.inside.cheat.title', textKey: 'cramKit.inside.cheat.text' },
  { icon: CalendarDays, titleKey: 'cramKit.inside.plans.title', textKey: 'cramKit.inside.plans.text' },
  { icon: TriangleAlert, titleKey: 'cramKit.inside.traps.title', textKey: 'cramKit.inside.traps.text' },
  { icon: Lightbulb, titleKey: 'cramKit.inside.mnemonics.title', textKey: 'cramKit.inside.mnemonics.text' },
  { icon: Layers, titleKey: 'cramKit.inside.flashcards.title', textKey: 'cramKit.inside.flashcards.text' },
];

const SAMPLE_CHECKS = ['cramKit.sampleCheck1', 'cramKit.sampleCheck2', 'cramKit.sampleCheck3'];
// Generic, well-known rows only — an illustrative extract, not kit content.
const SAMPLE_PORTS = [
  ['443', 'HTTPS'],
  ['53', 'DNS'],
  ['22', 'SSH'],
  ['3389', 'RDP'],
];

const HOW = [
  { titleKey: 'cramKit.how1.title', textKey: 'cramKit.how1.text' },
  { titleKey: 'cramKit.how2.title', textKey: 'cramKit.how2.text' },
  { titleKey: 'cramKit.how3.title', textKey: 'cramKit.how3.text' },
];

const FAQS = ['languages', 'format', 'account', 'updates', 'refund', 'official'];

const DOWNLOADS = [
  { lang: 'en', labelKey: 'cramKit.downloadEn' },
  { lang: 'fr', labelKey: 'cramKit.downloadFr' },
  { lang: 'es', labelKey: 'cramKit.downloadEs' },
];

export default function CramKit() {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();
  const justPurchased = searchParams.get('purchase') === 'success';
  // In the iOS shell digital goods are sold through the App Store, never
  // Stripe (Guideline 3.1.1, same gate as Pricing): the buy button hides
  // there, but an owner can still download what they bought on the web.
  const onIap = isIapPlatform();

  const [kit, setKit] = useState(FALLBACK);
  // null = unknown yet (or signed out); true/false once /status answers.
  const [owned, setOwned] = useState(null);
  const [confirming, setConfirming] = useState(justPurchased);
  const [confirmFailed, setConfirmFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [downloading, setDownloading] = useState(null);
  const [error, setError] = useState(null);
  const attemptsRef = useRef(0);

  // Public price/config, like Pricing fetches /billing/plans.
  useEffect(() => {
    let live = true;
    fetch(`${API_BASE}/billing/cram-kit`)
      .then((r) => (r.ok ? r.json() : null))
      .then((p) => {
        if (!live || !p) return;
        setKit({
          display: p.display || FALLBACK.display,
          amount: p.unit_amount != null ? (p.unit_amount / 100).toFixed(2) : FALLBACK.amount,
          currency: (p.currency || 'usd').toUpperCase(),
          configured: p.configured === true,
        });
      })
      .catch(() => { /* keep the not-configured fallback */ });
    return () => { live = false; };
  }, []);

  // Ownership. The session is an HttpOnly cookie (credentials: 'include',
  // same as the Pricing checkout); 401 simply means signed out. After a
  // Stripe return, keep polling while the webhook catches up.
  useEffect(() => {
    let live = true;
    let timer = null;
    const check = () => {
      fetch(`${API_BASE}/billing/cram-kit/status`, { credentials: 'include' })
        .then(async (r) => {
          if (!live) return;
          if (r.status === 401) {
            setOwned(false);
            setConfirming(false);
            return;
          }
          const data = r.ok ? await r.json().catch(() => null) : null;
          if (!live) return;
          if (data?.owned) {
            setOwned(true);
            setConfirming(false);
            return;
          }
          setOwned(false);
          if (justPurchased) {
            attemptsRef.current += 1;
            if (attemptsRef.current < CONFIRM_ATTEMPTS) {
              timer = setTimeout(check, CONFIRM_DELAY_MS);
            } else {
              setConfirming(false);
              setConfirmFailed(true);
            }
          }
        })
        .catch(() => {
          if (!live) return;
          setOwned(false);
          if (justPurchased) {
            attemptsRef.current += 1;
            if (attemptsRef.current < CONFIRM_ATTEMPTS) {
              timer = setTimeout(check, CONFIRM_DELAY_MS);
            } else {
              setConfirming(false);
              setConfirmFailed(true);
            }
          }
        });
    };
    check();
    return () => { live = false; if (timer) clearTimeout(timer); };
  }, [justPurchased]);

  const jsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'CISSP Exam Cram Kit',
    description: 'Printable CISSP study kit in English, French and Spanish: 62-objective checklist, cheat sheets, 7-day and 30-day cram plans, exam traps, mnemonics and 64 printable flashcards. Instant PDF download.',
    brand: { '@type': 'Brand', name: 'Road to CISSP' },
    offers: {
      '@type': 'Offer',
      price: kit.amount,
      priceCurrency: kit.currency,
      url: 'https://www.road2cissp.com/cram-kit',
      availability: kit.configured ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }), [kit.amount, kit.currency, kit.configured]);

  const buy = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/billing/cram-kit/checkout`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 409) {
        // Already owned (e.g. bought in another tab): show the downloads.
        setOwned(true);
        setBusy(false);
        return;
      }
      if (res.status === 503) {
        setKit((prev) => ({ ...prev, configured: false }));
        setBusy(false);
        return;
      }
      if (!res.ok || !data.checkout_url) {
        throw new Error(data.detail || data.message || t('cramKit.checkoutFailed'));
      }
      window.location.href = data.checkout_url;
    } catch (e) {
      setError(e.message || t('cramKit.checkoutFailed'));
      setBusy(false);
    }
  };

  const download = async (lang) => {
    setDownloading(lang);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/billing/cram-kit/download/${lang}`, {
        credentials: 'include',
      });
      if (!res.ok) throw new Error(t('cramKit.downloadFailed'));
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `road2cissp-cissp-cram-kit-${lang}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setError(t('cramKit.downloadFailed'));
    } finally {
      setDownloading(null);
    }
  };

  // CTA state machine, in priority order: owned downloads, post-Stripe
  // confirmation, not-configured "Coming soon", iOS gate, sign-in, buy.
  let cta;
  if (owned) {
    cta = (
      <div>
        <p className="flex items-center justify-center gap-2 text-body font-semibold text-success">
          <Check size={18} aria-hidden="true" /> {t('cramKit.ownedTitle')}
        </p>
        <p className="mt-2 text-small text-ink-2">{t('cramKit.ownedText')}</p>
        <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row sm:flex-wrap">
          {DOWNLOADS.map(({ lang, labelKey }) => (
            <Button
              key={lang}
              variant="navy"
              size="lg"
              icon={Download}
              loading={downloading === lang}
              disabled={downloading !== null}
              onClick={() => download(lang)}
              className="w-full sm:w-auto"
            >
              {t(labelKey)}
            </Button>
          ))}
        </div>
      </div>
    );
  } else if (confirming) {
    cta = (
      <div>
        <p className="flex items-center justify-center gap-2 text-body font-semibold text-ink-1">
          <Loader2 size={18} className="animate-spin" aria-hidden="true" /> {t('cramKit.confirming')}
        </p>
        <p className="mx-auto mt-2 max-w-md text-small text-ink-2">{t('cramKit.confirmingNote')}</p>
      </div>
    );
  } else if (!kit.configured) {
    cta = (
      <div>
        <Button variant="navy" size="lg" disabled className="w-full sm:w-auto">
          {t('cramKit.comingSoon')}
        </Button>
        <p className="mt-3 text-small text-ink-2">{t('cramKit.comingSoonNote', { price: kit.display })}</p>
      </div>
    );
  } else if (onIap) {
    cta = <p className="mx-auto max-w-md text-small text-ink-2">{t('cramKit.iosNote')}</p>;
  } else if (!isAuthenticated) {
    cta = (
      <div>
        <Button variant="navy" size="lg" to="/signin" className="w-full sm:w-auto">
          {t('cramKit.signInToBuy')}
        </Button>
        <p className="mx-auto mt-3 max-w-md text-small text-ink-2">{t('cramKit.signInNote')}</p>
      </div>
    );
  } else {
    cta = (
      <Button variant="navy" size="lg" onClick={buy} loading={busy} className="w-full sm:w-auto">
        {t('cramKit.buy', { price: kit.display })}
      </Button>
    );
  }

  return (
    <div className="min-h-screen text-ink-1">
      <Seo
        title={t('cramKit.seoTitle')}
        description={t('cramKit.seoDesc')}
        path="/cram-kit"
        jsonLd={jsonLd}
      />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to="/" className="text-body font-bold tracking-tight">Road to CISSP</Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <Button variant="ghost" size="sm" to="/labs">{t('nav.labs')}</Button>
          <Button variant="secondary" size="sm" to="/signin">{t('nav.signIn')}</Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-14 text-center sm:py-20">
          <div className="text-caption font-semibold uppercase tracking-[0.2em] text-ink-3">
            {t('cramKit.eyebrow')}
          </div>
          <h1 className="mx-auto mt-4 max-w-3xl text-[clamp(2.25rem,2rem+3vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-ink-1">
            {t('cramKit.title')}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-body text-ink-2">
            {t('cramKit.subtitle')}
          </p>

          <Card variant="flat" padding="lg" className="mx-auto mt-10 max-w-xl text-center">
            <p className="text-[3rem] font-bold leading-none tracking-tight text-ink-1">{kit.display}</p>
            <p className="mt-2 text-body text-ink-2">{t('cramKit.priceLine', { price: kit.display })}</p>
            <p className="mt-1 text-small text-ink-2">{t('cramKit.instant')}</p>
            <div className="mt-6">{cta}</div>
            {confirmFailed && !owned && (
              <p className="mx-auto mt-4 max-w-md text-small text-ink-2">{t('cramKit.confirmFailed')}</p>
            )}
            {error && (
              <p className="mt-4 flex items-center justify-center gap-2 text-small text-danger">
                <X size={15} aria-hidden="true" /> {error}
              </p>
            )}
          </Card>
        </section>

        {/* What's inside */}
        <section className="border-t border-black/10 py-14">
          <h2 className="text-center text-title font-bold tracking-tight text-ink-1">{t('cramKit.insideTitle')}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INSIDE.map(({ icon: Icon, titleKey, textKey }) => (
              <Card key={titleKey} variant="flat" tone="peach" padding="lg">
                <Icon size={22} className="text-action" aria-hidden="true" />
                <h3 className="mt-3 text-heading font-semibold text-ink-1">{t(titleKey)}</h3>
                <p className="mt-2 text-body text-ink-2">{t(textKey)}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Sample preview — styled HTML extract, not the kit itself */}
        <section className="border-t border-black/10 py-14">
          <h2 className="text-center text-title font-bold tracking-tight text-ink-1">{t('cramKit.sampleTitle')}</h2>
          <Card variant="flat" padding="lg" className="mx-auto mt-8 max-w-2xl">
            <p className="w-fit rounded-full bg-action/10 px-3 py-1 text-caption font-semibold uppercase tracking-[0.15em] text-action">
              {t('cramKit.sampleLabel')}
            </p>
            <ul className="mt-5 space-y-3">
              {SAMPLE_CHECKS.map((key) => (
                <li key={key} className="flex items-center gap-3 text-body text-ink-1">
                  <Square size={18} className="shrink-0 text-ink-3" aria-hidden="true" />
                  {t(key)}
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-black/10 pt-5">
              <h3 className="text-small font-semibold uppercase tracking-wider text-ink-2">{t('cramKit.sampleCheatTitle')}</h3>
              <table className="mt-3 w-full text-left text-body">
                <tbody>
                  {SAMPLE_PORTS.map(([port, service]) => (
                    <tr key={port} className="border-b border-black/[0.06] last:border-0">
                      <td className="py-2 pr-4 font-semibold tabular-nums text-ink-1">{port}</td>
                      <td className="py-2 text-ink-2">{service}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="py-2 pr-4 font-semibold text-ink-1">ALE</td>
                    <td className="py-2 text-ink-2">SLE × ARO</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-small text-ink-3">{t('cramKit.sampleNote')}</p>
          </Card>
        </section>

        {/* How it works */}
        <section className="border-t border-black/10 py-14">
          <h2 className="text-center text-title font-bold tracking-tight text-ink-1">{t('cramKit.howTitle')}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {HOW.map(({ titleKey, textKey }, i) => (
              <Card key={titleKey} variant="flat" padding="lg">
                <p className="text-caption font-semibold uppercase tracking-[0.2em] text-ink-3">{i + 1}</p>
                <h3 className="mt-2 text-heading font-semibold text-ink-1">{t(titleKey)}</h3>
                <p className="mt-2 text-body text-ink-2">{t(textKey, { price: kit.display })}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Diagnostic + subscription cross-links */}
        <section className="border-t border-black/10 py-14">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card variant="flat" tone="peach" padding="lg">
              <Target size={22} className="text-action" aria-hidden="true" />
              <h2 className="mt-3 text-heading font-semibold text-ink-1">{t('cramKit.diagnosticTitle')}</h2>
              <p className="mt-2 text-body text-ink-2">{t('cramKit.diagnosticText')}</p>
              <div className="mt-5">
                <Button variant="plain" to="/academy/cissp/diagnostic" className="w-full sm:w-auto">
                  {t('cramKit.diagnosticCta')}
                </Button>
              </div>
            </Card>
            <Card variant="flat" tone="peach" padding="lg">
              <Layers size={22} className="text-action" aria-hidden="true" />
              <h2 className="mt-3 text-heading font-semibold text-ink-1">{t('cramKit.upsellTitle')}</h2>
              <p className="mt-2 text-body text-ink-2">{t('cramKit.upsellText')}</p>
              <div className="mt-5">
                <Button variant="plain" to="/pricing" className="w-full sm:w-auto">
                  {t('cramKit.upsellCta')}
                </Button>
              </div>
            </Card>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-black/10 py-14">
          <h2 className="text-center text-title font-bold tracking-tight text-ink-1">{t('cramKit.faqTitle')}</h2>
          <div className="mx-auto mt-8 max-w-3xl divide-y divide-black/10 border-y border-black/10">
            {FAQS.map((id) => (
              <div key={id} className="py-5">
                <h3 className="text-body font-semibold text-ink-1">{t(`cramKit.faq.${id}.q`)}</h3>
                <p className="mt-1 text-body text-ink-2">{t(`cramKit.faq.${id}.a`)}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-caption text-ink-3">
            {t('cramKit.trademark')}
          </p>
        </section>
      </main>

      <SiteFooter isAuthenticated={isAuthenticated} />
    </div>
  );
}
