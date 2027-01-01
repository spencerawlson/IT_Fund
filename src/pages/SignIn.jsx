import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { LogIn, LogOut, ShieldCheck, Check, RefreshCw, CreditCard, Loader2 } from 'lucide-react';
import { Button, Card, IconTile, PageContainer, PageHeader } from '@/components/ui-glass';
import AppleLogo from '@/components/AppleLogo';
import { DeleteAccountSection } from '@/components/DeleteAccountSection';
import Seo from '@/components/Seo';
import { useAuth } from '@/lib/AuthContext';
import { hasLegacyProgress, importLegacyProgress } from '@/lib/progress/sync';
import { useSubscription, useLabUsage } from '@/lib/subscription';
import { useIapProducts, purchaseIap, restoreIap, showManageSubscriptions, isIapPlatform, IAP_PRODUCT_IDS } from '@/lib/iap';
import LabUsageMeter from '@/components/LabUsageMeter';
import { getAttributionTag } from '@/lib/attribution';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { useLanguage } from '@/i18n/LanguageContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

// Fallbacks match billing.PRICE_FALLBACK / ANNUAL_PRICE_FALLBACK; replaced by
// the live Stripe prices. `configured` gates the annual option only: monthly
// checkout surfaces a 503 cleanly when billing is unconfigured, as before.
const MONTHLY_FALLBACK = { display: '$29', interval: 'month', amount: '29.00', currency: 'USD', configured: false };
const ANNUAL_FALLBACK = { display: '$250', interval: 'year', amount: '250.00', currency: 'USD', configured: false };

// Subscription status for signed-in users: current plan, renewal date, manage/cancel.
// Exported for tests: the mounted interaction tests render this section
// directly (the page itself adds AuthProvider/ThemeProvider/router).
export function SubscriptionSection() {
  const { t, locale } = useLanguage();
  const { subscribed, status, provider, school, classes = [], currentPeriodEnd, cancelAtPeriodEnd, loading, refresh } = useSubscription();
  // Phase 0 lab-hours meter: renders only when metered (subscribers); a
  // failed fetch shows "Lab usage unavailable" and never blocks the page.
  const { usage: labUsage } = useLabUsage();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  // In-app purchases (Guideline 3.1.1): in the iOS shell the subscription
  // is sold through the App Store, never through Stripe Checkout. The
  // provider (from /billing/status) decides where "Manage subscription"
  // goes: Apple subscribers manage in iOS Settings, Stripe subscribers
  // in the Customer Portal. The website keeps Stripe.
  const onIap = isIapPlatform();
  const iap = useIapProducts();
  const iapProductByPlan = useMemo(() => {
    const byPlan = {};
    for (const p of iap.products || []) {
      if (p.plan) byPlan[p.plan] = p;
    }
    return byPlan;
  }, [iap.products]);
  // Billing period: monthly is the default. Prices come from the live
  // /billing/plans endpoint (same source as /pricing); the fallbacks are
  // the decided prices, so the toggle is never empty while loading.
  const [plan, setPlan] = useState('monthly');
  const [plans, setPlans] = useState({ monthly: MONTHLY_FALLBACK, annual: ANNUAL_FALLBACK });

  useEffect(() => {
    let live = true;
    const toPlan = (p, fallback) => ({
      display: p.display || fallback.display,
      interval: p.interval || fallback.interval,
      amount: p.unit_amount != null ? (p.unit_amount / 100).toFixed(2) : fallback.amount,
      currency: (p.currency || 'usd').toUpperCase(),
      configured: p.configured === true,
    });
    fetch(`${API_BASE}/billing/plans`)
      .then((r) => (r.ok ? r.json() : null))
      .then((p) => {
        if (!live || !p) return;
        setPlans({
          monthly: toPlan(p.monthly || {}, MONTHLY_FALLBACK),
          annual: toPlan(p.annual || {}, ANNUAL_FALLBACK),
        });
      })
      .catch(() => {
        // Backend without /billing/plans: monthly from /billing/price,
        // annual stays on the not-configured fallback.
        fetch(`${API_BASE}/billing/price`)
          .then((r) => (r.ok ? r.json() : null))
          .then((p) => {
            if (live && p) setPlans((prev) => ({ ...prev, monthly: toPlan(p, MONTHLY_FALLBACK) }));
          })
          .catch(() => { /* keep fallbacks */ });
      });
    return () => { live = false; };
  }, []);

  const { monthly, annual } = plans;
  // Savings vs twelve monthly payments, from the live prices so the line
  // stays true if either price changes: $29 x 12 = $348, $348 - $250 = $98.
  const yearlySaving = parseFloat(monthly.amount) * 12 - parseFloat(annual.amount);
  const annualMonthlyEquivalent = (parseFloat(annual.amount) / 12).toFixed(2);

  // In the iOS shell the prices come from the App Store, not Stripe (see
  // Pricing.jsx for the same derivation): the tier amounts can differ by
  // currency, so the radio labels and the savings line use the App Store
  // products when they are available.
  const iapMonthly = iapProductByPlan.monthly;
  const iapAnnual = iapProductByPlan.annual;
  const displayMonthly = onIap && iapMonthly
    ? { display: iapMonthly.displayPrice, interval: 'month' }
    : monthly;
  const displayAnnual = onIap && iapAnnual
    ? { display: iapAnnual.displayPrice, interval: 'year' }
    : annual;
  const iapYearlySaving = onIap && iapMonthly && iapAnnual
    ? (iapMonthly.price * 12 - iapAnnual.price)
    : yearlySaving;
  const iapAnnualMonthlyEquivalent = onIap && iapAnnual
    ? (iapAnnual.price / 12).toFixed(2)
    : annualMonthlyEquivalent;
  // The line under the billing-period toggle. On the web it is exactly
  // the old behaviour: the savings line on annual when configured, the
  // "being set up" message whenever annual is unconfigured (either plan
  // selected). On iOS the same shape, from the App Store prices — and
  // the "being set up" note until the products exist.
  const periodNote = plan === 'annual'
    ? (onIap
      ? (iap.available && iapYearlySaving > 0
        ? t('pricing.annualPerLine', { eq: iapAnnualMonthlyEquivalent, saving: iapYearlySaving.toFixed(0) })
        : !iap.available && !iap.loading
          ? t('pricing.iapSetup')
          : null)
      : (annual.configured
        ? t('pricing.annualPerLine', { eq: annualMonthlyEquivalent, saving: yearlySaving.toFixed(0) })
        : null))
    : (onIap
      ? (!iap.available && !iap.loading
        ? t('pricing.iapSetup')
        : null)
      : null);

  const manage = async () => {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (provider === 'apple') {
        // Bought through the App Store: Apple manages it, not Stripe.
        // In the app the system sheet opens; on the website there is no
        // sheet, so the user is told where to go (iOS Settings).
        if (onIap) {
          await showManageSubscriptions();
        } else {
          setNotice(t('auth.appleManageNotice'));
        }
        setBusy(false);
        return;
      }
      const res = await fetch(`${API_BASE}/billing/portal`, { method: 'POST', credentials: 'include' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || t('auth.portalFailed'));
      window.location.href = data.portal_url;
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  // In-app cancel/resume (Stripe): cancel stops the renewal charge and
  // access runs to the period end; resume undoes it before then. The
  // portal (Manage) stays for payment-method updates. Apple/manual
  // rows never see these buttons — Apple manages its own, manual has
  // nothing to cancel.
  const setCancelling = async (cancel) => {
    if (cancel && !window.confirm(t('auth.cancelConfirm'))) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`${API_BASE}/billing/${cancel ? 'cancel' : 'resume'}`, { method: 'POST', credentials: 'include' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || t('auth.cancelFailed'));
      await refresh();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  // Restore purchases (Guideline 3.1.1): the App Store re-delivers the
  // current entitlements, the backend verifies them, and the subscription
  // status refreshes. Visible only in the iOS shell — on the web there
  // is no App Store purchase to restore.
  const restore = async () => {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const statuses = await restoreIap();
      await refresh();
      setNotice(statuses && statuses.length > 0
        ? t('auth.restored')
        : t('auth.nothingToRestore'));
    } catch (e) {
      setError(e.message || t('auth.restoreFailed'));
    } finally {
      setBusy(false);
    }
  };

  // Free-tier subscribe: the Stripe checkout the pricing page uses on the
  // website; in the iOS shell the App Store purchase instead (Guideline
  // 3.1.1). The account page is the subscription home for signed-in users,
  // so the subscribe action lives here instead of a link to /pricing.
  const subscribe = async (selectedPlan) => {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (onIap) {
        const result = await purchaseIap(IAP_PRODUCT_IDS[selectedPlan === 'annual' ? 'yearly' : 'monthly']);
        if (result.state === 'cancelled') {
          setBusy(false);
          return;
        }
        if (result.state === 'pending') {
          setNotice(t('pricing.waitingApproval'));
          setBusy(false);
          return;
        }
        await refresh();
        setBusy(false);
        return;
      }
      const attributionTag = getAttributionTag();
      const res = await fetch(`${API_BASE}/billing/checkout`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: selectedPlan,
          ...(attributionTag ? { attribution_tag: attributionTag } : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || data.message || t('pricing.checkoutFailed'));
      window.location.href = data.checkout_url;
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <Card level={2} padding="lg" className="mt-4">
        <p className="text-small text-ink-2">{t('auth.loadingSubscription')}</p>
      </Card>
    );
  }

  const renewal = currentPeriodEnd ? new Date(currentPeriodEnd).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' }) : null;

  return (
    <Card level={2} padding="lg" className="mt-4">
      <p className="flex items-center gap-2 text-heading font-semibold text-ink-1">
        <CreditCard size={18} aria-hidden="true" /> {t('auth.subscription')}
      </p>
      {subscribed ? (
        <>
          <p className="mt-3 text-body text-ink-1">
            <span className="font-semibold text-success">{t('auth.premiumActive')}</span>
            {renewal && <span className="text-ink-2">{t(provider === 'school' ? 'auth.schoolUntil' : cancelAtPeriodEnd ? 'auth.accessUntil' : 'auth.renews', { date: renewal })}</span>}
          </p>
          <div className="mt-3">
            <LabUsageMeter usage={labUsage} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {/* Always listed: the class page is where a student leaves the class.
                Full page load, so analytics never sees the join code (lib/analytics.js). */}
            {classes.map((c) => (
              <Button key={c.join_code} variant="secondary" to={`/join/${c.join_code}`} reloadDocument>
                {t('auth.viewClass')}{classes.length > 1 && ` (${c.class_name})`}
              </Button>
            ))}
            {provider !== 'school' && (
              <Button variant="secondary" onClick={manage} disabled={busy}>
                {busy ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
                {t('auth.manageSubscription')}
              </Button>
            )}
            {provider !== 'apple' && provider !== 'manual' && provider !== 'school' && (
              cancelAtPeriodEnd ? (
                <Button variant="secondary" onClick={() => setCancelling(false)} disabled={busy}>
                  {t('auth.resumeSubscription')}
                </Button>
              ) : (
                <Button variant="ghost" onClick={() => setCancelling(true)} disabled={busy}>
                  {t('auth.cancelSubscription')}
                </Button>
              )
            )}
            {onIap && (
              <Button variant="secondary" onClick={restore} disabled={busy}>
                {busy ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
                {t('auth.restorePurchases')}
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={refresh}>{t('auth.refreshStatus')}</Button>
          </div>
          {error && <p className="mt-3 text-small text-danger">{error}</p>}
          {notice && <p className="mt-3 text-small text-ink-2">{notice}</p>}
          <p className="mt-3 text-small text-ink-3">
            {provider === 'apple'
              ? t('auth.manageApple')
              : provider === 'manual'
                ? t('auth.manageManual')
                : provider === 'school'
                  ? t('auth.manageSchool', { school: school.school_name })
                : t('auth.manageStripe')}
          </p>
        </>
      ) : (
        <>
          <p className="mt-3 text-body text-ink-2">
            {t('auth.freeTierA')}<span className="font-semibold text-ink-1">{t('auth.freeTier')}</span>{status !== 'none' && status !== 'anonymous' && t('auth.freeTierStatus', { status })}{t('auth.freeTierB')}
          </p>
          {/* Billing period: same monthly/annual choice as /pricing, with the
              live prices. Annual stays disabled until its price is
              configured, so an unconfigured annual plan can never break
              checkout. */}
          <div className="mt-4">
            <div role="radiogroup" aria-label={t('auth.billingPeriod')} className="inline-flex rounded-xl border border-black/10 bg-slate-100 p-1">
              <button
                type="button"
                role="radio"
                aria-checked={plan === 'monthly'}
                data-plan="monthly"
                onClick={() => setPlan('monthly')}
                disabled={busy}
                className={`rounded-lg px-3 py-1.5 text-caption font-semibold transition ${plan === 'monthly' ? 'bg-white text-ink-1 shadow-sm ring-1 ring-black/10' : 'text-ink-2 hover:text-ink-1'}`}
              >
                {t('auth.monthlyPrice', { price: displayMonthly.display })}
              </button>
              {(onIap ? iap.available : annual.configured) && (
              <button
                type="button"
                role="radio"
                aria-checked={plan === 'annual'}
                data-plan="annual"
                onClick={() => setPlan('annual')}
                disabled={busy || (onIap ? !iap.available : !annual.configured)}
                className={`rounded-lg px-3 py-1.5 text-caption font-semibold transition ${plan === 'annual' ? 'bg-white text-ink-1 shadow-sm ring-1 ring-black/10' : 'text-ink-2 hover:text-ink-1'} disabled:cursor-not-allowed disabled:opacity-50`}
              >
                {t('auth.annualPrice', { price: displayAnnual.display })}
              </button>
              )}
            </div>
            <p className="mt-2 text-small text-ink-2">
              {periodNote}
            </p>
          </div>
          <div className="mt-4">
            <Button onClick={() => subscribe(plan)} disabled={busy || (plan === 'annual' && (onIap ? !iap.available : !annual.configured)) || (onIap && !iap.available)}>
              {busy ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
              {busy ? (onIap ? t('pricing.waitingAppStore') : t('pricing.startingCheckout')) : (onIap ? t('auth.subscribeApplePrice', { price: plan === 'annual' ? `${displayAnnual.display}/yr` : `${displayMonthly.display}/mo` }) : t('auth.subscribePrice', { price: plan === 'annual' ? `${annual.display}/yr` : `${monthly.display}/mo` }))}
            </Button>
          </div>
          {onIap && (
            <div className="mt-3">
              <Button variant="secondary" onClick={restore} disabled={busy}>
                {busy ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
                {t('auth.restorePurchases')}
              </Button>
            </div>
          )}
          {error && <p className="mt-3 text-small text-danger">{error}</p>}
          {notice && <p className="mt-3 text-small text-ink-2">{notice}</p>}
          {onIap && !iap.available && !iap.loading && (
            <p className="mt-3 text-small text-ink-2">{t('pricing.iapSetup')}</p>
          )}
        </>
      )}
    </Card>
  );
}

// Which OAuth providers the server actually has configured, so we only show
// buttons that work. null = not yet known -> show all (optimistic fallback,
// so a slow/failed fetch never hides sign-in).
export function useAuthProviders() {
  const [providers, setProviders] = useState(null);
  useEffect(() => {
    let live = true;
    fetch(`${API_BASE}/auth/providers`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (live && d && Array.isArray(d.providers)) { const arr=[...d.providers]; arr.marketingEmail=!!d.marketing_email; setProviders(arr); } })
      .catch(() => { /* keep fallback: show all */ });
    return () => { live = false; };
  }, []);
  return providers;
}

/** The sign-in buttons. `next`: the page to come back to (website only). */
export function ProviderButtons({ providers, next }) {
  const { t } = useLanguage();
  const { signInWith } = useAuth();
  const showProvider = (p) => providers === null || providers.includes(p);
  return (
    <div className="flex flex-col gap-3">
      {showProvider('google') && (
        <Button size="lg" icon={LogIn} onClick={() => signInWith('google', next)}>{t('auth.continueGoogle')}</Button>
      )}
      {showProvider('github') && (
        <Button size="lg" variant="secondary" icon={LogIn} onClick={() => signInWith('github', next)}>{t('auth.continueGithub')}</Button>
      )}
      {showProvider('apple') && (
        // Sign in with Apple (Guideline 4.8, 2026-11-23): black button with
        // the Apple logo, per Apple's HIG — white on dark backgrounds, so
        // the dark theme flips it. Hidden until the server reports Apple
        // configured (GET /auth/providers), so an unconfigured Apple can
        // never show a broken button.
        <Button
          size="lg"
          icon={AppleLogo}
          onClick={() => signInWith('apple', next)}
          className="border-black bg-black text-white shadow-none hover:bg-black/85 dark:border-white dark:bg-white dark:text-black dark:hover:bg-white/85"
        >
          {t('auth.signInApple')}
        </Button>
      )}
    </div>
  );
}

/** Email magic-link form. Rendered only when the server reports email
    configured (/auth/providers includes "email"), so it never shows broken. */
export function MagicLinkForm({ marketingConsent = false }) {
  const { t, lang } = useLanguage();
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | sent | failed
  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch(`${API_BASE}/auth/magic-link`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), locale: lang, marketing_consent: marketingConsent }),
      });
      setState(res.ok ? 'sent' : 'failed');
    } catch {
      setState('failed');
    }
  };
  return (
    <form onSubmit={submit} className="mt-5 border-t border-black/[0.08] pt-5">
      <label htmlFor="magic-email" className="text-small font-semibold text-ink-1">{t('auth.magicLabel')}</label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="magic-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('auth.magicPlaceholder')}
          className="min-h-11 flex-1 rounded-xl border border-black/15 bg-white px-3 text-body text-ink-1"
        />
        <Button type="submit" size="lg" variant="secondary" disabled={state === 'sending'}>
          {state === 'sending' ? t('auth.magicSending') : t('auth.magicSend')}
        </Button>
      </div>
      {state === 'sent' && <p role="status" className="mt-2 text-small text-success">{t('auth.magicSent')}</p>}
      {state === 'failed' && <p role="alert" className="mt-2 text-small text-danger">{t('auth.magicFailed')}</p>}
    </form>
  );
}

// Sign-in is optional: it only adds cross-device sync. Anonymous learners keep working with progress
// saved in this browser. When signed in, this page is the account view (profile + sign out).
export default function SignIn() {
  const { t } = useLanguage();
  useDocumentTitle('Sign in · Road to CISSP');
  const { isAuthenticated, isLoadingAuth, user, signInWith, signOut } = useAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  // After a self-service delete the session is already revoked server-side;
  // signOut clears the local state (native token, sync) and we go home.
  const handleAccountDeleted = async () => {
    await signOut();
    navigate('/');
  };
  const oauthFailed = params.get('error') === 'oauth';
  // Seats full: the OAuth callback refused to create a new account because
  // the platform hit the 10,000-seat cap (see backend/auth/identity.py).
  // No waitlist exists — the message says so plainly and nothing is offered.
  const seatsFull = params.get('error') === 'seats_full';
  const providers = useAuthProviders();
  const [marketingConsent, setMarketingConsent] = useState(false);
  const { lang } = useLanguage();
  const showProvider = (p) => providers === null || providers.includes(p);

  if (isLoadingAuth) {
    return <PageContainer><p className="text-ink-2">{t('common.loading')}</p></PageContainer>;
  }

  if (isAuthenticated) {
    return (
      <PageContainer>
        <PageHeader title={t('auth.yourAccount')} description={t('auth.accountText')} />
        <Card level={2} padding="lg">
          <div className="flex items-center gap-4">
            {user.avatar_url ? (
              <img src={user.avatar_url} alt="" className="h-12 w-12 rounded-full border border-black/10" />
            ) : (
              <IconTile icon={LogIn} />
            )}
            <div className="min-w-0">
              <p className="text-heading text-ink-1">{user.display_name || t('auth.signedIn')}</p>
              <p className="mt-0.5 text-small text-ink-2">
                {t('auth.signedInWith', { providers: user.providers?.join(t('auth.and')) || 'OAuth' })}
              </p>
            </div>
          </div>
          <p className="mt-5 flex items-center gap-2 text-small text-success">
            <RefreshCw size={15} aria-hidden="true" /> {t('auth.progressSynced')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {/* Link another provider: one button per configured provider the
                account does not have yet (Apple included, once configured).
                Linking reuses the verified-email auto-merge, so it lands on
                this same account, never a second one. */}
            {['google', 'github', 'apple']
              .filter((p) => !user.providers?.includes(p) && showProvider(p))
              .map((p) => {
                const label = p === 'apple' ? 'Apple' : p === 'google' ? 'Google' : 'GitHub';
                return (
                  <Button key={p} variant="secondary" icon={LogIn} onClick={() => signInWith(p)}>
                    {t('auth.linkProvider', { name: label })}
                  </Button>
                );
              })}
            {hasLegacyProgress() && (
              <button
                type="button"
                className="rounded-lg border border-black/10 px-3 py-2 text-small text-ink-1 hover:bg-black/5"
                onClick={() => {
                  if (window.confirm(t('auth.importConfirm'))) {
                    importLegacyProgress(user.id);
                  }
                }}
              >
                {t('auth.importProgress')}
              </button>
            )}
            <Button variant="ghost" icon={LogOut} onClick={signOut}>{t('auth.signOut')}</Button>
          </div>
        </Card>
        <SubscriptionSection />
        <DeleteAccountSection onDeleted={handleAccountDeleted} />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Seo
        title="Sign in · Road to CISSP"
        description="Sign in to save your progress across devices. It's optional — everything works without an account, with your progress kept in this browser."
        path="/signin"
        robots="noindex"
      />
      <PageHeader
        title={t('auth.signInTitle')}
        description={t('auth.signInText')}
      />
      <Card level={2} padding="lg" className="max-w-reading">
        {oauthFailed && (
          <p role="alert" className="mb-4 text-small text-danger">
            {t('auth.oauthFailed')}
          </p>
        )}
        {seatsFull && (
          <p role="alert" className="mb-4 text-small text-danger">
            {t('auth.seatsFull')}
          </p>
        )}
        {params.get('error') === 'magic_link' && (
          <p role="alert" className="mb-4 text-small text-danger">
            {t('auth.magicLinkFailed')}
          </p>
        )}
        <p className="text-heading font-bold text-ink-1">{t('auth.freeHeadline')}</p>
        <p className="mb-5 mt-1 text-small text-ink-2">{t('auth.freeHeadlineText')}</p>
        <div className="flex flex-col gap-3">
          {providers?.marketingEmail && (
            <label className="flex items-start gap-2 text-small text-ink-2">
              <input type="checkbox" checked={marketingConsent}
                onChange={(e) => { setMarketingConsent(e.target.checked);
                  try { e.target.checked ? localStorage.setItem('r2c_marketing_consent', lang) : localStorage.removeItem('r2c_marketing_consent'); } catch {} }}
                className="mt-0.5" />
              {t('auth.marketingConsent')}
            </label>
          )}
          <ProviderButtons providers={providers} />
          {providers?.includes('email') && <MagicLinkForm marketingConsent={marketingConsent} />}
          {providers && providers.length === 0 && (
            <p className="text-small text-ink-2">{t('auth.providersSetup')}</p>
          )}
          {import.meta.env.DEV && (
            // `/auth/dev-login` is POST-only on purpose (a GET that creates a session is
            // CSRF-able by construction), so this must be a real form submission, not a
            // `window.location.href` navigation — that issues a GET and 405s.
            <form method="POST" action={`${API_BASE}/auth/dev-login`}>
              <Button type="submit" size="lg" variant="ghost" className="w-full">
                {t('auth.devSignIn')}
              </Button>
            </form>
          )}
        </div>
        <div className="mt-6 border-t border-black/[0.08] pt-5">
          <p className="flex items-center gap-2 text-small font-semibold text-ink-1">
            <ShieldCheck size={16} aria-hidden="true" /> {t('auth.whatWeStore')}
          </p>
          <ul className="mt-3 space-y-2 text-small text-ink-2">
            <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden="true" /> {t('auth.store.name')}</li>
            <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden="true" /> {t('auth.store.noPassword')}</li>
            <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden="true" /> {t('auth.store.link')}</li>
          </ul>
        </div>
      </Card>
    </PageContainer>
  );
}
