// Subscription state for the paywall. Free tier: 5 sample lessons, 57 flashcards
// (5 decks), 2 labs, all marketing pages. Everything else needs an active
// subscription. The FREE_* sets below are the SINGLE source of truth for the
// free tier: LessonView (lessons) and AcademyPlay (decks) both import them
// from here — never redefine them locally.
//
// useSubscription() calls GET /api/billing/status (cookie auth) and caches the
// result for the session. A 503 from billing means billing is unavailable, and
// the hook FAILS CLOSED (subscribed: false, status 'billing-unavailable'):
// an unconfigured or down billing backend must never unlock the product.
//
// useLabUsage() is the same pattern against GET /api/labs/usage (Phase 0 lab-hours
// meter — "measure, don't charge"). The response is fixed:
//   { metered, used_seconds, allowance_seconds, overage_seconds, live_seconds, resets_at }
// metered=false means the caller has no allowance (free tier / guest): no meter.
// used_seconds already includes live running sessions. Any error / 401 / 503
// fails closed to usage null — the meter renders "Lab usage unavailable" and
// never blocks the page. Anonymous visitors get metered:false with NO network call.
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/lib/AuthContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

/** Included Docker lab-hours per billing period: 20h. */
export const ALLOWANCE_SECONDS = 72000;
/** Soft-cap warnings fire at 15h and 18h of the 20h allowance. */
export const LAB_USAGE_WARN_15H_SECONDS = 54000;
export const LAB_USAGE_WARN_18H_SECONDS = 64800;

let cached = null; // { subscribed, status, provider, plan, currentPeriodEnd } | null
let inflight = null;

async function fetchStatus() {
  if (cached) return cached;
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const res = await fetch(`${API_BASE}/billing/status`, { credentials: 'include' });
      if (res.status === 503) return { subscribed: false, status: 'billing-unavailable', provider: null, plan: null, currentPeriodEnd: null, cancelAtPeriodEnd: false };
      if (res.status === 401) return { subscribed: false, status: 'anonymous', provider: null, plan: null, currentPeriodEnd: null, cancelAtPeriodEnd: false };
      if (!res.ok) return { subscribed: false, status: 'error', provider: null, plan: null, currentPeriodEnd: null, cancelAtPeriodEnd: false };
      const data = await res.json();
      return {
        subscribed: !!data.subscribed,
        status: data.status || 'none',
        // Which store sold the subscription ("stripe" | "apple" | "manual"
        // | null): the account page routes "Manage subscription" to the
        // Stripe portal or to iOS Settings from this. plan is "monthly" |
        // "annual" for Apple rows, null for Stripe rows (the portal is the
        // same either way).
        provider: data.provider || null,
        plan: data.plan || null,
        currentPeriodEnd: data.current_period_end || null,
        cancelAtPeriodEnd: data.cancel_at_period_end === true,
        // Only when a school class gives the access: { school_name, class_name, join_code }.
        school: data.school || null,
        // Every running class, whatever gives the access: [{ class_name, join_code }].
        classes: data.classes || (data.school ? [data.school] : []),
      };
    } catch {
      return { subscribed: false, status: 'error', provider: null, plan: null, currentPeriodEnd: null, cancelAtPeriodEnd: false };
    } finally {
      inflight = null;
    }
  })();
  cached = await inflight;
  return cached;
}

// Exported for tests (mocked fetch): fetchStatus is the only place the
// billing-status HTTP mapping lives, so the fail-closed behaviour is testable.
export { fetchStatus };

export function clearSubscriptionCache() {
  cached = null;
}

export function useSubscription() {
  const { isAuthenticated } = useAuth();
  // Anonymous visitors resolve synchronously: they never get a network call
  // (the effect below sets exactly this state on mount), and during SSR
  // effects never run — without this, every prerendered page that gates on
  // subscription would render its loading branch instead of the free-tier
  // content. Signed-in users still start loading:true (status unknown until
  // the fetch resolves).
  const [state, setState] = useState(() => (isAuthenticated
    ? { subscribed: false, status: 'loading', provider: null, plan: null, currentPeriodEnd: null, cancelAtPeriodEnd: false, loading: true }
    : { subscribed: false, status: 'anonymous', provider: null, plan: null, currentPeriodEnd: null, cancelAtPeriodEnd: false, loading: false }));

  const refresh = useCallback(async () => {
    clearSubscriptionCache();
    setState({ subscribed: false, status: 'loading', provider: null, plan: null, currentPeriodEnd: null, cancelAtPeriodEnd: false, loading: true });
    const s = await fetchStatus();
    setState({ ...s, loading: false });
  }, []);

  useEffect(() => {
    let live = true;
    // Anonymous visitors get the free tier without a network call.
    if (!isAuthenticated) {
      setState({ subscribed: false, status: 'anonymous', provider: null, plan: null, currentPeriodEnd: null, cancelAtPeriodEnd: false, loading: false });
      return undefined;
    }
    fetchStatus().then((s) => {
      if (live) setState({ ...s, loading: false });
    });
    return () => { live = false; };
  }, [isAuthenticated]);

  return { ...state, refresh };
}

// --- lab usage (Phase 0 meter) --------------------------------------------
// Same session-cache + inflight pattern as fetchStatus. The mapper returns
// null on ANY failure (non-OK status, bad body, network error) — the caller
// renders "Lab usage unavailable" and the page never blocks on the meter.

let labUsageCached = null; // mapped usage object | null (fail-closed) — see hasLabUsageCache
let labUsageHasCache = false;
let labUsageInflight = null;

/** The no-allowance usage object: free tier / guest — renders no meter. */
export const UNMETERED_USAGE = Object.freeze({
  metered: false,
  usedSeconds: 0,
  allowanceSeconds: ALLOWANCE_SECONDS,
  overageSeconds: 0,
  liveSeconds: 0,
  resetsAt: null,
});

async function fetchLabUsage() {
  if (labUsageHasCache) return labUsageCached;
  if (labUsageInflight) return labUsageInflight;
  labUsageInflight = (async () => {
    try {
      const res = await fetch(`${API_BASE}/labs/usage`, { credentials: 'include' });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || typeof data !== 'object') return null;
      return {
        metered: !!data.metered,
        usedSeconds: Number(data.used_seconds) || 0,
        allowanceSeconds: Number(data.allowance_seconds) || ALLOWANCE_SECONDS,
        overageSeconds: Number(data.overage_seconds) || 0,
        liveSeconds: Number(data.live_seconds) || 0,
        resetsAt: data.resets_at || null,
      };
    } catch {
      return null;
    } finally {
      labUsageInflight = null;
    }
  })();
  labUsageCached = await labUsageInflight;
  labUsageHasCache = true;
  return labUsageCached;
}

// Exported for tests (mocked fetch): fetchLabUsage is the only place the
// /labs/usage HTTP mapping lives, so the fail-closed behaviour is testable.
export { fetchLabUsage };

export function clearLabUsageCache() {
  labUsageCached = null;
  labUsageHasCache = false;
}

export function useLabUsage() {
  const { isAuthenticated } = useAuth();
  // usage: undefined while loading, null when the fetch failed (fail-closed),
  // UNMETERED_USAGE for anonymous / non-metered callers, else the mapped usage.
  const [state, setState] = useState({ usage: undefined, loading: true, error: null });

  const refresh = useCallback(async () => {
    clearLabUsageCache();
    setState({ usage: undefined, loading: true, error: null });
    const usage = await fetchLabUsage();
    setState({ usage, loading: false, error: usage === null ? 'unavailable' : null });
  }, []);

  useEffect(() => {
    let live = true;
    // Anonymous visitors have no allowance and no network call is made.
    if (!isAuthenticated) {
      setState({ usage: UNMETERED_USAGE, loading: false, error: null });
      return undefined;
    }
    fetchLabUsage().then((usage) => {
      if (live) setState({ usage, loading: false, error: usage === null ? 'unavailable' : null });
    });
    return () => { live = false; };
  }, [isAuthenticated]);

  return { ...state, refresh };
}

// --- free-tier boundaries -------------------------------------------------
// Single source of truth for the free tier (see header comment). The free
// tier is unified: the opening lesson of each track, with its flashcards.
// Reading lessons and flashcard decks are different content, so the two sets
// are listed separately — but they cover the same five tracks, and the union
// of what is free today is the free set. One id nuance: the security track's
// opening lesson is sec-concepts while its opening deck is cy-linux — both
// stay free, so do not "fix" the mismatch by dropping either one.

/** The 5 free sample lessons (reading): one opening lesson per track. */
export const FREE_LESSON_IDS = new Set(['net-osi', 'sec-concepts', 'py-basics', 'lx-cli', 'cl-concepts']);

export function isLessonFree(lessonId) {
  return FREE_LESSON_IDS.has(lessonId);
}

/** The 5 free decks (flashcards): 12 + 12 + 12 + 10 + 11 = 57 cards. */
export const FREE_DECKS = new Set([
  'net-osi', // networking track opener
  'cy-linux', // security track opener
  'py-basics', // python track opener
  'lx-cli', // linux track opener
  'cl-concepts', // cloud track opener
]);

export function isDeckFree(deckId) {
  return FREE_DECKS.has(deckId);
}

/** Two showcase labs are free: networking fundamentals + a real Docker container lab.
    Keyed by lab ID (the identifier the /labs/:labId route matches on), not slug. */
export const FREE_LABS = new Set(['net-vlan-001', 'py-basics-001']);

export function isLabFree(labId) {
  return FREE_LABS.has(labId);
}
