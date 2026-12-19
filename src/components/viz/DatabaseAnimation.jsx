import React, { useState, useEffect } from 'react';
import { useVizT } from './vizI18n';
import { Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';

const STEPS = [
  { label: 'Schema Design', badge: 'Tables / Documents', note: 'Relational databases use tables and keys. Document stores use JSON-like objects. Model the data around your access patterns.' },
  { label: 'Query', badge: 'SQL / Query API', note: 'SQL databases accept declarative queries. NoSQL uses key lookup, document filters, or graph traversals.' },
  { label: 'Index Lookup', badge: 'Index', note: 'Indexes speed up WHERE and JOIN operations. Missing indexes slow reads; too many indexes slow writes.' },
  { label: 'Transaction', badge: 'Transaction', note: 'ACID transactions keep data consistent under concurrency. Commit makes changes durable; rollback undoes on failure.' },
  { label: 'Replication', badge: 'Replica', note: 'Primary writes to secondaries for read scale and failover. Replication lag affects read-your-writes consistency.' },
  { label: 'Shard / Partition', badge: 'Shard', note: 'Large datasets split by key across shards. Cross-shard queries are expensive; design shard keys carefully.' },
];

const LANES = ['Schema', 'Query', 'Index', 'Transaction', 'Data'].map((label, i) => ({ label, x: 10 + i * 22, y: 50 }));

export default function DatabaseAnimation() {
  const tr = useVizT();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing || step >= STEPS.length - 1) return;
    const t = setTimeout(() => setStep((s) => s + 1), 2400);
    return () => clearTimeout(t);
  }, [step, playing]);

  const current = STEPS[step];
  const reset = () => { setStep(0); setPlaying(true); };
  const toggle = () => setPlaying((p) => !p);

  const visibleCount = Math.min(step + 1, 5);

  return (
    <div>
      <div className="relative h-64 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-b from-white to-violet-50 sm:h-72">
        <div className="absolute inset-y-0 left-0 right-0 flex items-center">
          {LANES.map((lane, idx) => (
            <div key={lane.label} className="relative h-full w-1/5 border-r border-black/5 last:border-none">
              <div className="absolute inset-x-0 top-2 text-center text-[9px] font-semibold uppercase tracking-wider text-ink-3">{tr(lane.label)}</div>
              {idx < visibleCount && (
                <div className="absolute bottom-3 inset-x-2 rounded-lg border border-black/15 bg-black/[0.06] px-2 py-2">
                  <p className="text-[10px] font-bold text-ink-1">{tr(current.badge)}</p>
                  <p className="text-[9px] text-ink-3">{tr(current.label)}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="absolute left-1/2 top-[14px] -translate-x-1/2 text-[11px] text-ink-3">
          {tr('Step {n} / {total}', { n: step + 1, total: STEPS.length })}
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-black/10 bg-black/[0.06] px-4 py-3 text-sm">
        <p className="font-semibold text-ink-1">{tr(current.label)}</p>
        <p className="text-ink-3">{tr(current.note)}</p>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={toggle} className="flex items-center gap-2 rounded-lg bg-black/[0.04] px-4 py-2 text-sm font-semibold text-ink-1 transition hover:bg-black/[0.05]">
          {playing && step < STEPS.length - 1 ? <Pause size={15} /> : <Play size={15} />}
          {playing && step < STEPS.length - 1 ? tr('Pause') : tr('Play')}
        </button>
        <button onClick={reset} className="flex items-center gap-2 rounded-lg border border-black/10 px-4 py-2 text-sm font-semibold text-ink-2 transition hover:bg-black/[0.03]">
          <RotateCcw size={15} /> {tr('Restart')}
        </button>
        <div className="ml-auto flex gap-1.5">
          {STEPS.map((_, i) => (
            <button key={i} onClick={() => setStep(i)} aria-label={tr('Go to step {n}', { n: i + 1 })} className="flex h-8 items-center px-0.5"><span className={`block h-1.5 rounded-full transition-all ${i === step ? 'w-6 bg-emerald-400' : 'w-1.5 bg-black/[0.06]'}`} /></button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Schema → query → index → transaction')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('Replication + sharding for scale')}</span>
      </div>
    </div>
  );
}
