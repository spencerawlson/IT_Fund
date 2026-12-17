import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { labsApi } from '@/api/labs';
import { MISSION_ONLY_LABS } from '@/data/missions';
import { isLabFree } from '@/lib/subscription';
import { translate, translateCount, translateOr } from '@/i18n/locales';
import { useLanguage } from '@/i18n/LanguageContext';

// Shared command interpreter for the terminal-first Interactive Lab consoles.
// Used by both the standalone /labs launcher (LabLauncher) and the Practice-page
// embed (LabConsole), so the banner and commands can never drift apart again.
//
// Navigation model:
//   labs            → clear screen, show numbered TRACK titles with lab counts
//   labs <N>        → clear screen, show only track N's labs (numbered 1..M)
//   lab <N>         → same as `labs <N>`
//   lab start <N>   → start the Nth lab in the current view
//   lab info <N>    → details for the Nth lab in the current view
//   back            → back to the track list
// Slugs and ids always work globally: `lab start terraform-aws-001`.

const CATEGORY_ORDER = ['networking', 'cloud', 'devops', 'cybersecurity', 'python', 'linux'];
const CATEGORY_LABEL_KEY = {
  networking: 'console.track.networking',
  cloud: 'console.track.cloud',
  devops: 'console.track.devops',
  cybersecurity: 'console.track.cybersecurity',
  python: 'console.track.python',
  linux: 'console.track.linux',
};
const categoryLabel = (lang, c) => translateOr(lang, CATEGORY_LABEL_KEY[c] || '', c);

// PortBlast is a flavour of the Security & Blue Team track, not its own track:
// every grouping below merges it into 'cybersecurity' so the console shows one
// Security track instead of two identically-labelled rows.
const trackKey = (category) => (category === 'portblast' ? 'cybersecurity' : category);

function orderLabs(labs) {
  const rank = (c) => {
    const i = CATEGORY_ORDER.indexOf(trackKey(c));
    return i === -1 ? CATEGORY_ORDER.length : i;
  };
  return [...labs].sort((a, b) => rank(a.category) - rank(b.category) || a.title.localeCompare(b.title));
}

function orderedCategories(labs) {
  return [...new Set(orderLabs(labs).map((l) => trackKey(l.category)))];
}

const pad2 = (n) => String(n).padStart(2, '0');

// ---------- Pure, exported for tests ----------

export function getOrderedCategories(labs) {
  return [...new Set(orderLabs(labs).map((l) => trackKey(l.category)))];
}

/**
 * Labs a learner can launch standalone — mission-only labs (see
 * MISSION_ONLY_LABS in @/data/missions) are excluded, so they never appear
 * in the track lists, the counts, `search`, `lab info` or `lab start`.
 */
export function standaloneLabs(labs) {
  return (labs || []).filter((l) => !MISSION_ONLY_LABS[l.id]);
}

/**
 * Text marker for a free-tier lab in the terminal lists — Spencer's words
 * (2026-11-16): a visitor must be able to tell at a glance which labs they
 * can try without a plan. Keyed by lab id, never by title, so it follows the
 * free set in @/lib/subscription wherever it is listed.
 */
export function freeLabel(lab, lang = 'en') {
  return isLabFree(lab.id) ? translate(lang, 'console.freeMarker') : '';
}

export function buildTrackList(labs, categories, lang = 'en') {
  const lines = [translate(lang, 'console.labTracks'), '==========', ''];
  categories.forEach((c, i) => {
    const n = labs.filter((l) => trackKey(l.category) === c).length;
    const free = labs.filter((l) => trackKey(l.category) === c && isLabFree(l.id)).length;
    lines.push(`  [${i + 1}] ${categoryLabel(lang, c)}   (${translateCount(lang, 'console.labsCount', n)}${free ? translate(lang, 'console.freeCount', { n: free }) : ''})`);
  });
  lines.push('', translate(lang, 'console.openTrackHint'));
  return lines.join('\n');
}

export function buildTrackLabs(labs, category, lang = 'en') {
  const list = labs.filter((l) => trackKey(l.category) === trackKey(category));
  const label = categoryLabel(lang, trackKey(category));
  const lines = [label.toUpperCase(), '='.repeat(label.length), ''];
  list.forEach((l, i) => lines.push(`  [${i + 1}] ${l.title}${freeLabel(l, lang)}`));
  lines.push('', translate(lang, 'console.trackHint'));
  return lines.join('\n');
}

/** Resolve a `labs <token>` / `lab <token>` argument to a category, or null. */
export function resolveTrack(categories, token) {
  const n = parseInt(token, 10);
  if (!Number.isNaN(n) && n >= 1 && n <= categories.length) return categories[n - 1];
  const q = (token || '').toLowerCase();
  // Match the merged track key, its label, or a raw category inside the track
  // (e.g. `labs portblast` still opens Security & Blue Team).
  return categories.find((c) =>
    c.includes(q) || categoryLabel('en', c).toLowerCase().includes(q)
      || categoryLabel('fr', c).toLowerCase().includes(q)
      || categoryLabel('es', c).toLowerCase().includes(q) || trackKey(q) === c,
  ) || null;
}

export function buildSearchResults(labs, term) {
  const q = (term || '').toLowerCase().trim();
  return labs.filter((l) =>
    l.title.toLowerCase().includes(q) || l.slug.toLowerCase().includes(q) || (l.description || '').toLowerCase().includes(q),
  );
}

/**
 * Detail text for one lab (`lab info`): title, difficulty, the free-tier
 * marker, and the Phase 0 lab-hours note — Docker labs burn the 20 included
 * lab-hours, mock labs never do. The free labs (incl. the showcase Docker
 * lab py-basics-001, which stays free and unmetered by design) keep only
 * the "Free — no plan needed." line — they never count toward usage.
 */
export function buildLabInfo(l, lang = 'en') {
  if (!l) return translate(lang, 'console.noSuchLabBrowse');
  const usageLine = isLabFree(l.id)
    ? null
    : l.environment?.live
      ? translate(lang, 'console.countsHours')
      : translate(lang, 'console.noHours');
  return [
    l.title,
    '-'.repeat(l.title.length),
    translate(lang, 'console.difficulty', {
      level: translateOr(lang, `common.level.${String(l.difficulty).toLowerCase()}`, l.difficulty),
      min: l.estimated_minutes,
      n: l.objectives.length,
    }),
    ...(isLabFree(l.id) ? [translate(lang, 'console.freeLine')] : []),
    ...(usageLine ? [usageLine] : []),
    '',
    l.description,
    '',
    translate(lang, 'console.toBegin', { slug: l.slug }),
  ].join('\n');
}

export function useLabConsole({ startHint = null } = {}) {
  const { lang } = useLanguage();
  const t = (key, vars) => translate(lang, key, vars);
  const navigate = useNavigate();
  const [labs, setLabs] = useState(null);
  const [error, setError] = useState('');
  // { type: 'tracks' } | { type: 'track', category }
  const [view, setView] = useState({ type: 'tracks' });

  useEffect(() => {
    let live = true;
    labsApi.listDefinitions(lang)
      .then(({ labs: defs }) => { if (live) setLabs(orderLabs(standaloneLabs(defs))); })
      .catch((e) => { if (live) setError(e.message); });
    return () => { live = false; };
  }, [lang]);

  const categories = useMemo(() => (labs ? getOrderedCategories(labs) : []), [labs]);

  const visibleLabs = useMemo(() => {
    if (!labs) return [];
    if (view.type === 'track') return labs.filter((l) => l.category === view.category);
    return [];
  }, [labs, view]);

  // Global lookup by slug/id (numbers are view-contextual, resolved separately).
  const bySlug = useMemo(() => {
    const m = {};
    (labs || []).forEach((l) => {
      m[l.id.toLowerCase()] = l;
      m[l.slug.toLowerCase()] = l;
    });
    return m;
  }, [labs]);

  const trackListText = () => {
    const lines = [t('console.labTracks'), '==========', ''];
    categories.forEach((c, i) => {
      const n = labs.filter((l) => l.category === c).length;
      const free = labs.filter((l) => l.category === c && isLabFree(l.id)).length;
      lines.push(`  [${i + 1}] ${categoryLabel(lang, c)}   (${translateCount(lang, 'console.labsCount', n)}${free ? t('console.freeCount', { n: free }) : ''})`);
    });
    lines.push('', t('console.openTrackHint'));
    return { output: lines.join('\n'), clear: true };
  };

  const trackLabsText = (category) => {
    const list = labs.filter((l) => l.category === category);
    const label = categoryLabel(lang, category);
    const lines = [label.toUpperCase(), '='.repeat(label.length), ''];
    list.forEach((l, i) => lines.push(`  [${i + 1}] ${l.title}${freeLabel(l, lang)}`));
    lines.push('', t('console.trackHint'));
    return { output: lines.join('\n'), clear: true };
  };

  const searchText = (term) => {
    const q = (term || '').toLowerCase().trim();
    if (!q) return { output: t('console.searchUsage') };
    const hits = (labs || []).filter((l) =>
      l.title.toLowerCase().includes(q) || l.slug.toLowerCase().includes(q) || (l.description || '').toLowerCase().includes(q),
    );
    if (!hits.length) return { output: t('console.noMatch', { term }) };
    const lines = [translateCount(lang, 'console.matches', hits.length, { term }), ''];
    hits.forEach((l) => lines.push(`  ${l.title}   (${l.slug})${freeLabel(l, lang)}`));
    lines.push('', t('console.searchHint', { slug: hits[0].slug }));
    return { output: lines.join('\n'), clear: true };
  };

  const infoText = (l) => ({ output: buildLabInfo(l, lang) });

  const helpText = (topic) => {
    const topicKey = (topic || '').toLowerCase().replace('lab', '').trim();
    if (topicKey === 'start') return { output: t('console.helpStart') };
    if (topicKey === 'info') return { output: t('console.helpInfo') };
    if (topicKey === 'list' || topicKey === 'labs') return { output: t('console.helpList') };
    return {
      output: [
        t('console.helpTitle'),
        t('console.helpLabs'),
        t('console.helpLabsN'),
        t('console.helpLabN'),
        t('console.helpLabInfo'),
        t('console.helpLabStart'),
        t('console.helpSearch'),
        t('console.helpBack'),
        t('console.helpClear'),
        t('console.helpHelp'),
        '',
        t('console.helpInside'),
      ].join('\n'),
    };
  };

  const resolveLab = (token) => {
    if (!token) return null;
    const n = parseInt(token, 10);
    if (!Number.isNaN(n) && n >= 1) {
      if (view.type === 'track' && n <= visibleLabs.length) return visibleLabs[n - 1];
      return bySlug[token.toLowerCase()] || null;
    }
    return bySlug[token.toLowerCase()] || null;
  };

  const openTrack = (token) => {
    const category = resolveTrack(categories, token);
    if (category) {
      setView({ type: 'track', category });
      return trackLabsText(category);
    }
    return { output: t('console.noTrack', { token }), exit_code: 1 };
  };

  const banner = useMemo(() => {
    if (error) return [t('console.loadFailed', { error })];
    if (!labs) return [t('console.bannerTitle'), t('console.loadingCatalogue')];
    // Name the free labs up front: a visitor who wants to try a lab should
    // know exactly which ones need no plan before typing anything.
    const freeLabs = labs.filter((l) => isLabFree(l.id));
    const lines = [
      t('console.bannerTitle'),
      '=================================',
      '',
      t('console.bannerCount', { labs: labs.length, tracks: categories.length }),
      ...(freeLabs.length ? [t('console.bannerFree', { titles: freeLabs.map((l) => l.title).join(' · ') })] : []),
      '',
      t('console.bannerWay1'),
      t('console.bannerWay2'),
      t('console.bannerWay3'),
      t('console.bannerWay4'),
      '',
      t('console.bannerTypeLabs'),
      t('console.bannerTypeSearch'),
      t('console.bannerTypeHelp'),
    ];
    if (startHint) {
      const l = bySlug[startHint.toLowerCase()];
      if (l) lines.push('', t('console.selected', { title: l.title }), '', t('console.toBegin', { slug: l.slug }));
      else lines.push('', t('console.noLabMatch', { hint: startHint }));
    }
    return lines;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labs, error, startHint, lang]);

  const runner = async (raw) => {
    const parts = raw.trim().split(/\s+/);
    const cmd = (parts[0] || '').toLowerCase();
    if (!labs) return { output: t('console.stillLoading') };
    if (cmd === 'help' || cmd === '?') return helpText(parts.slice(1).join(' '));
    if (cmd === 'back') {
      setView({ type: 'tracks' });
      return trackListText();
    }
    if (cmd === 'labs') {
      const arg = parts[1];
      if (!arg) {
        setView({ type: 'tracks' });
        return trackListText();
      }
      return openTrack(arg);
    }
    if (cmd === 'tracks' || cmd === 'categories') {
      setView({ type: 'tracks' });
      return trackListText();
    }
    if (cmd === 'search' || cmd === 'find') return searchText(parts.slice(1).join(' '));
    if (cmd === 'lab') {
      const sub = (parts[1] || '').toLowerCase();
      if (sub === 'list') {
        setView({ type: 'tracks' });
        return trackListText();
      }
      if (sub === 'info') {
        const tok = parts[2] || '';
        if (/^\d+$/.test(tok) && view.type !== 'track') {
          return { output: t('console.pickTrack'), exit_code: 1 };
        }
        return infoText(resolveLab(tok));
      }
      if (sub === 'start') {
        const tok = parts[2] || '';
        if (/^\d+$/.test(tok) && view.type !== 'track') {
          // A bare number outside a track view opens the track (his flow: `lab 1`).
          const n = parseInt(tok, 10);
          if (n >= 1 && n <= categories.length) return openTrack(tok);
          return { output: `No track "${tok}". Type 'labs' to see them.`, exit_code: 1 };
        }
        const l = resolveLab(tok);
        if (!l) return { output: t('console.noSuchLab', { token: tok }), exit_code: 1 };
        setTimeout(() => navigate(`/labs/${l.id}`), 350);
        return { output: t('console.loadingLab', { title: l.title }) };
      }
      // `lab <N>` with no subcommand opens track N (his flow).
      if (sub && !['info', 'start', 'list'].includes(sub)) return openTrack(sub);
      return { output: t('console.usageLab'), exit_code: 1 };
    }
    return { output: t('console.notFound', { cmd }), exit_code: 127 };
  };

  return { labs, error, banner, runner, readyKey: labs ? 'ready' : 'loading' };
}
