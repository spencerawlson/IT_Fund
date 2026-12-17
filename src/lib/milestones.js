// Milestone celebrations: pure detection of "alive moments" from academy state,
// plus a hook that queues them one at a time and remembers what was shown.
//
// Fires for: level-ups, streak milestones (3/7/30/60/100), newly earned badges,
// passed practice exams (CISSP, Security+, and any per-cert exams), and first-time
// lab completions. Every celebration id is persisted in the academy store
// (see markCelebrationSeen in academy.js) so a refresh never replays one.

import { useCallback, useEffect, useRef, useState } from 'react';
import { BADGES, levelInfo, markCelebrationSeen, useAcademy } from './academy';
import { getLabProgress } from './labProgress';
import { translate, translateOr } from '@/i18n/locales';
import { useLanguage } from '@/i18n/LanguageContext';

export const STREAK_MILESTONES = [3, 7, 30, 60, 100];

const EXAM_LABELS = {
  cissp: 'CISSP',
  secplus: 'Security+',
  'aws-saa': 'AWS Solutions Architect',
  cysa: 'CySA+',
  'aws-security': 'AWS Security Specialty',
  'network-plus': 'Network+',
  'linux-plus': 'Linux+',
};

const prettify = (key) => (EXAM_LABELS[key] || String(key).replace(/-/g, ' '));

// Rank titles from academy.js RANKS -> catalogue keys (academy.rank.*).
const RANK_KEYS = {
  Recruit: 'academy.rank.recruit',
  'Help Desk Hero': 'academy.rank.help-desk-hero',
  'Junior Analyst': 'academy.rank.junior-analyst',
  'Network Technician': 'academy.rank.network-technician',
  'Security Analyst': 'academy.rank.security-analyst',
  'Security Engineer': 'academy.rank.security-engineer',
  'Cloud Security Architect': 'academy.rank.cloud-security-architect',
  'Security Manager': 'academy.rank.security-manager',
  'CISSP-Ready': 'academy.rank.cissp-ready',
};

/** Localized rank title; unknown ranks fall back to the raw title. */
export function localizedRank(rank, lang = 'en') {
  return RANK_KEYS[rank] ? translateOr(lang, RANK_KEYS[rank], rank) : rank;
}

/**
 * Pure diff: which celebrations did `next` earn that `prev` had not?
 * Returns descriptors in show order: exam-pass, levelup, streak, badge.
 * Each descriptor: { id, kind, title, subtitle, accent }.
 */
export function detectMilestones(prev, next, lang = 'en') {
  const tr = (key, vars) => translate(lang, key, vars);
  const out = [];
  const p = prev || {};
  const n = next || {};

  // --- passed exams -----------------------------------------------------------
  const examSlots = [
    ['cissp', p.exam, n.exam],
    ['secplus', p.secplusExam, n.secplusExam],
    ...Object.keys(n.certExams || {}).map((key) => [key, (p.certExams || {})[key], n.certExams[key]]),
  ];
  for (const [key, prevExam, nextExam] of examSlots) {
    if (nextExam?.finishedAt && !prevExam?.finishedAt && nextExam?.result?.passed) {
      const pct = nextExam.result.pct;
      out.push({
        id: `exam-pass-${key}-${nextExam.id}`,
        kind: 'exam-pass',
        title: tr('milestone.examPassTitle'),
        subtitle: tr('milestone.examPassSub', { exam: prettify(key), pct }),
        accent: '#10b981',
      });
    }
  }

  // --- level-ups ---------------------------------------------------------------
  const prevLevel = levelInfo(p.xp || 0).level;
  const nextLevel = levelInfo(n.xp || 0).level;
  if (nextLevel > prevLevel) {
    const { rank } = levelInfo(n.xp || 0);
    out.push({
      id: `levelup-${nextLevel}`,
      kind: 'levelup',
      title: tr('milestone.levelTitle', { n: nextLevel, rank: localizedRank(rank, lang) }),
      subtitle: tr('milestone.levelSub'),
      accent: '#8b5cf6',
    });
  }

  // --- streak milestones --------------------------------------------------------
  const prevStreak = p.streak?.count || 0;
  const nextStreak = n.streak?.count || 0;
  for (const m of STREAK_MILESTONES) {
    if (nextStreak >= m && prevStreak < m) {
      out.push({
        id: `streak-${m}`,
        kind: 'streak',
        title: tr('milestone.streakTitle', { n: m }),
        subtitle: tr(m >= 30 ? 'milestone.streakLong' : 'milestone.streakShort'),
        accent: '#f97316',
      });
    }
  }

  // --- new badges ---------------------------------------------------------------
  const prevBadges = new Set(p.badges || []);
  for (const id of n.badges || []) {
    if (!prevBadges.has(id) && BADGES[id]) {
      out.push({
        id: `badge-${id}`,
        kind: 'badge',
        title: tr('milestone.badgeTitle', { title: translateOr(lang, `badge.${id}.title`, BADGES[id].title) }),
        subtitle: translateOr(lang, `badge.${id}.desc`, BADGES[id].desc),
        accent: '#f59e0b',
      });
    }
  }

  return out;
}

/**
 * Pure lab check: first completion of each lab earns one celebration.
 * `progressMap` is the shape from getLabProgress(); `seenIds` a Set of ids.
 */
export function detectLabMilestones(progressMap, seenIds, lang = 'en') {
  const out = [];
  for (const [labId, entry] of Object.entries(progressMap || {})) {
    const id = `lab-complete-${labId}`;
    if ((entry?.completions || 0) >= 1 && !seenIds.has(id)) {
      out.push({
        id,
        kind: 'lab-complete',
        title: translate(lang, 'milestone.labTitle'),
        subtitle: translate(lang, 'milestone.labSub', { lab: prettify(labId) }),
        accent: '#3b82f6',
      });
    }
  }
  return out;
}

/**
 * True when a state is the empty guest baseline: no XP, no streak, no badges,
 * no finished exams. That is what the academy store holds on first paint,
 * before sign-in swaps in the loaded account progress.
 */
function isEmptyBaseline(s) {
  const st = s || {};
  return (st.xp || 0) === 0
    && (st.streak?.count || 0) === 0
    && !(st.badges || []).length
    && !st.exam?.finishedAt
    && !st.secplusExam?.finishedAt
    && !Object.keys(st.certExams || {}).length;
}

/**
 * Pure queue step: which celebrations should show now, given the previous
 * academy state, the next state, and the ids already celebrated?
 *
 * Two guards stop the sign-in replay (Dec 2026): the persisted
 * `seenCelebrations` are honoured here, and a load is not mistaken for
 * earnings. When the adapter swaps from the empty guest baseline to loaded
 * account progress, every stored badge looks "new" to a plain diff — but a
 * real first action from a standing start can only earn one celebration, so
 * more than one from an empty baseline means the progress was loaded, not
 * earned, and nothing queues.
 */
export function nextCelebrations(prev, next, seenIds, lang = 'en') {
  const seen = new Set(seenIds || []);
  const fresh = detectMilestones(prev || {}, next || {}, lang).filter((m) => !seen.has(m.id));
  if (!fresh.length) return [];
  if (isEmptyBaseline(prev) && fresh.length > 1) return [];
  return fresh;
}

/**
 * Watches academy state and lab completions; returns the current celebration
 * (one at a time) plus a dismiss that advances the queue. Newly detected
 * celebrations are marked seen immediately so they can never replay —
 * not on refresh, not on remount.
 */
export function useMilestoneCelebrations() {
  const { lang } = useLanguage();
  const state = useAcademy();
  const prevRef = useRef(null);
  const seenRef = useRef(null);
  const [queue, setQueue] = useState([]);

  const enqueue = useCallback((items) => {
    if (!seenRef.current || !items.length) return;
    const fresh = items.filter((m) => !seenRef.current.has(m.id));
    if (!fresh.length) return;
    for (const m of fresh) {
      seenRef.current.add(m.id);
      markCelebrationSeen(m.id);
    }
    setQueue((q) => [...q, ...fresh]);
  }, []);

  useEffect(() => {
    // Keep the seen set in sync with the store on every state change. On
    // sign-in the adapter swaps from the empty guest state to the loaded
    // account state, and the persisted seenCelebrations arrive with it; the
    // ref was previously initialised once from the first (guest) paint and
    // never re-read, so every stored badge replayed on each visit.
    if (!seenRef.current) seenRef.current = new Set();
    for (const id of state.seenCelebrations || []) seenRef.current.add(id);
    const prev = prevRef.current;
    prevRef.current = state;
    if (!prev) return; // first paint: baseline only, never a flood
    enqueue(nextCelebrations(prev, state, seenRef.current, lang));
  }, [state, enqueue, lang]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onLab = (e) => {
      if (!e?.detail?.labId) return;
      try {
        enqueue(detectLabMilestones(getLabProgress(), seenRef.current || new Set(), lang));
      } catch {
        // Lab progress unreadable: skip the celebration, never crash the app.
      }
    };
    window.addEventListener('itfund-lab-complete', onLab);
    return () => window.removeEventListener('itfund-lab-complete', onLab);
  }, [enqueue, lang]);

  const dismiss = useCallback(() => setQueue((q) => q.slice(1)), []);
  return { current: queue[0] || null, dismiss, pending: queue.length };
}
