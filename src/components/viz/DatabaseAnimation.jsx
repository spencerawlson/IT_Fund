import React from 'react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationLanes, AnimationNote } from './AnimationShell';
import { HelpCircle } from 'lucide-react';

const STEPS = [
  { label: 'Schema Design', badge: 'Tables / Documents', note: 'Relational databases use tables and keys. Document stores use JSON-like objects. Model the data around your access patterns.' },
  { label: 'Query', badge: 'SQL / Query API', note: 'SQL databases accept declarative queries. NoSQL uses key lookup, document filters, or graph traversals.' },
  { label: 'Index Lookup', badge: 'Index', note: 'Indexes speed up WHERE and JOIN operations. Missing indexes slow reads; too many indexes slow writes.' },
  { label: 'Transaction', badge: 'Transaction', note: 'ACID transactions keep data consistent under concurrency. Commit makes changes durable; rollback undoes on failure.' },
  { label: 'Replication', badge: 'Replica', note: 'Primary writes to secondaries for read scale and failover. Replication lag affects read-your-writes consistency.' },
  { label: 'Shard / Partition', badge: 'Shard', note: 'Large datasets split by key across shards. Cross-shard queries are expensive; design shard keys carefully.' },
];

const LANES = ['Schema', 'Query', 'Index', 'Transaction', 'Data'];

export default function DatabaseAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2400);
  const { step, current } = shell;

  return (
    <div>
      <AnimationLanes lanes={LANES} steps={STEPS} step={step} />

      <AnimationNote label={current.label} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-emerald-400" />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Schema → query → index → transaction')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('Replication + sharding for scale')}</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
