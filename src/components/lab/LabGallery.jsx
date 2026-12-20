import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

// Visual gallery for the Visual Lab. Replaces the old single dropdown: subjects are shown as
// premium cards grouped by category, with a kind filter. Selecting a card opens it in the stage.
// Slice 3: accent-insensitive search + a sticky search/filter bar; the
// search and filter state can be lifted to the page (controlled props)
// so returning from a subject restores the gallery exactly as left.

export const KINDS = {
  '3d': { label: 'visual.kind.3d', dot: 'bg-teal-400', pill: 'border-teal-400/30 bg-teal-400/10 text-teal-700', grad: 'from-teal-500/30 to-cyan-500/10', icon: 'text-teal-700' },
  blueprint: { label: 'visual.kind.blueprint', dot: 'bg-sky-400', pill: 'border-sky-400/30 bg-sky-400/10 text-sky-700', grad: 'from-sky-500/30 to-blue-500/10', icon: 'text-sky-700' },
  anim: { label: 'visual.kind.anim', dot: 'bg-blue-400', pill: 'border-blue-400/30 bg-blue-400/10 text-blue-700', grad: 'from-blue-500/30 to-indigo-500/10', icon: 'text-blue-700' },
  tool: { label: 'visual.kind.tool', dot: 'bg-amber-400', pill: 'border-amber-400/30 bg-amber-400/10 text-amber-700', grad: 'from-amber-500/30 to-orange-500/10', icon: 'text-amber-700' },
  // An interactive simulator: same amber family as the Interactive tools, but labelled
  // Simulator so a card that drives a live model never reads as a static sheet.
  simulator: { label: 'visual.kind.simulator', dot: 'bg-amber-400', pill: 'border-amber-400/30 bg-amber-400/10 text-amber-700', grad: 'from-amber-500/30 to-orange-500/10', icon: 'text-amber-700' },
  flow: { label: 'visual.kind.flow', dot: 'bg-violet-400', pill: 'border-violet-400/30 bg-violet-400/10 text-violet-700', grad: 'from-violet-500/30 to-fuchsia-500/10', icon: 'text-violet-700' },
};

const CATEGORY_KEY = {
  Hardware: 'visual.category.hardware', Networking: 'visual.category.networking',
  Routing: 'visual.category.routing', 'Cloud & Scale': 'visual.category.cloud',
  Security: 'visual.category.security', 'Data & Systems': 'visual.category.data',
  DevOps: 'visual.category.devops',
};
const FILTERS = [['all', 'visual.filter.all'], ['3d', 'visual.filter.3d'], ['blueprint', 'visual.filter.blueprint'], ['anim', 'visual.filter.anim'], ['tool', 'visual.filter.tool'], ['flow', 'visual.filter.flow']];

// Accent- and case-insensitive matching, so "reseau" finds "Réseau" and
// "tcp handshake" matches word-by-word in any order.
export const normalizeSearch = (text) => (text || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

function Tile({ subject, onSelect, isSimulator, displayLabel }) {
  const { t, tOr, lang } = useLanguage();
  const k = isSimulator(subject.id) ? KINDS.simulator : (KINDS[subject.kind] || KINDS.anim);
  const Icon = subject.icon;
  return (
    <button
      type="button"
      onClick={() => onSelect(subject.id)}
      className="group relative overflow-hidden rounded-2xl border border-black/10 bg-black/[0.03] p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-black/25 hover:bg-black/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-black/25"
    >
      <div className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${k.grad} opacity-50 blur-2xl transition-opacity duration-300 group-hover:opacity-100`} />
      <div className="relative flex items-center justify-between gap-2">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-gradient-to-br ${k.grad}`}>
          {Icon ? <Icon size={20} className={k.icon} aria-hidden="true" /> : null}
        </span>
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${k.pill}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${k.dot}`} /> {t(k.label)}
        </span>
      </div>
      <h3 className="relative mt-3 text-heading text-ink-1">{displayLabel(subject, lang === 'en' ? undefined : tOr)}</h3>
      <p className="relative mt-1 text-small leading-relaxed text-ink-2">{lang === 'en' ? subject.blurb : tOr(`visual.subject.${subject.id}.blurb`, subject.blurb)}</p>
      <span className="relative mt-3 inline-flex items-center gap-1 text-caption font-semibold text-ink-2 transition group-hover:gap-2 group-hover:text-ink-1">
        {t('visual.open')} <ArrowRight size={14} aria-hidden="true" />
      </span>
    </button>
  );
}

export default function LabGallery({
  subjects, categories, onSelect, isSimulator = () => false, displayLabel = (s) => s.label,
  filter: filterProp, onFilterChange, query: queryProp, onQueryChange,
}) {
  const { t, tOr, lang } = useLanguage();
  const [filterState, setFilterState] = useState('all');
  const [queryState, setQueryState] = useState('');
  const filter = filterProp ?? filterState;
  const query = queryProp ?? queryState;
  const setFilter = onFilterChange ?? setFilterState;
  const setQuery = onQueryChange ?? setQueryState;

  // The Interactive filter shows the hands-on tools AND the simulators: a
  // simulator's kind stays 'blueprint' (or 'anim' for the load balancer), so
  // it would otherwise be hidden here even though it is driven live.
  const shown = useMemo(() => {
    const byKind = filter === 'all'
      ? subjects
      : filter === 'tool'
        ? subjects.filter((s) => s.kind === 'tool' || isSimulator(s.id))
        : subjects.filter((s) => s.kind === filter);
    const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
    if (!words.length) return byKind;
    return byKind.filter((s) => {
      const k = isSimulator(s.id) ? KINDS.simulator : (KINDS[s.kind] || KINDS.anim);
      const haystack = normalizeSearch([
        s.id, s.label, displayLabel(s, lang === 'en' ? undefined : tOr),
        s.blurb, tOr(`visual.subject.${s.id}.blurb`, s.blurb),
        s.category, tOr(CATEGORY_KEY[s.category] || '', s.category), t(k.label),
      ].join(' '));
      return words.every((w) => haystack.includes(w));
    });
  }, [subjects, filter, query, isSimulator, displayLabel, lang, t, tOr]);
  const byCategory = useMemo(
    () => categories.map((cat) => [cat, shown.filter((s) => s.category === cat)]).filter(([, list]) => list.length),
    [categories, shown],
  );
  const clearAll = () => { setQuery(''); setFilter('all'); };

  return (
    <div>
      {/* Search + kind filter, sticky under the mobile top bar (h-14 +
          safe-area) so they stay reachable through all 43 subjects. */}
      <div className="sticky top-[calc(3.5rem_+_min(env(safe-area-inset-top,0px),60px))] z-20 mb-6 rounded-2xl border border-black/10 bg-white/95 p-3 shadow-sm backdrop-blur lg:top-4">
        <div className="relative">
          <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t('visual.search')}
            placeholder={t('visual.searchPlaceholder')}
            className="min-h-11 w-full rounded-xl border border-black/10 bg-slate-50 py-2 pl-10 pr-11 text-base text-ink-1 placeholder:text-ink-3 focus:border-black/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/25 sm:text-small"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('visual.clearSearch')}
              className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-ink-2 transition hover:bg-slate-100 hover:text-ink-1"
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {FILTERS.map(([id, labelKey]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={`min-h-11 rounded-full border px-3.5 py-1.5 text-small font-semibold transition ${
                filter === id ? 'border-black/25 bg-slate-100 text-ink-1' : 'border-black/10 text-ink-2 hover:border-black/20 hover:text-ink-1'
              }`}
            >
              {t(labelKey)}
            </button>
          ))}
          <span className="ml-auto text-caption text-ink-3" aria-live="polite">
            {t('visual.shown', { n: shown.length })}
          </span>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="rounded-2xl glass-1 px-5 py-10 text-center">
          <p className="text-body text-ink-2">{t('visual.noResults', { query: query.trim() })}</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-4 inline-flex min-h-11 items-center rounded-full border border-black/15 px-4 py-2 text-small font-semibold text-ink-1 transition hover:border-black/30 hover:bg-slate-100"
          >
            {t('visual.clearSearch')}
          </button>
        </div>
      ) : (
        <div className="space-y-9">
          {byCategory.map(([cat, list]) => (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <div className="mb-3 flex items-center gap-3">
                <h2 id={`cat-${cat}`} className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tOr(CATEGORY_KEY[cat] || '', cat)}</h2>
                <span className="h-px flex-1 bg-black/[0.04]" />
                <span className="text-caption text-ink-3">{list.length}</span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((s) => <Tile key={s.id} subject={s} onSelect={onSelect} isSimulator={isSimulator} displayLabel={displayLabel} />)}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
