import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

// Visual gallery for the Visual Lab. Replaces the old single dropdown: subjects are shown as
// premium cards grouped by category, with a kind filter. Selecting a card opens it in the stage.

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

export default function LabGallery({ subjects, categories, onSelect, isSimulator = () => false, displayLabel = (s) => s.label }) {
  const { t, tOr } = useLanguage();
  const [filter, setFilter] = useState('all');

  // The Interactive filter shows the hands-on tools AND the simulators: a
  // simulator's kind stays 'blueprint' (or 'anim' for the load balancer), so
  // it would otherwise be hidden here even though it is driven live.
  const shown = useMemo(
    () => (filter === 'all'
      ? subjects
      : filter === 'tool'
        ? subjects.filter((s) => s.kind === 'tool' || isSimulator(s.id))
        : subjects.filter((s) => s.kind === filter)),
    [subjects, filter, isSimulator],
  );
  const byCategory = useMemo(
    () => categories.map((cat) => [cat, shown.filter((s) => s.category === cat)]).filter(([, list]) => list.length),
    [categories, shown],
  );

  return (
    <div>
      {/* Kind filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map(([id, labelKey]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            aria-pressed={filter === id}
            className={`min-h-[44px] rounded-full border px-4 py-1.5 text-small font-semibold transition ${
              filter === id ? 'border-black/25 bg-black/[0.04] text-ink-1' : 'border-black/10 text-ink-2 hover:border-black/20 hover:text-ink-1'
            }`}
          >
            {t(labelKey)}
          </button>
        ))}
      </div>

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
    </div>
  );
}
