import React from 'react';
import { Check } from 'lucide-react';
import VectorCypher from './VectorCypher';

// Mission objectives checklist + vector Cypher guide (Spencer's approved
// redesign, 2026-12-17): on mobile it sits right after the terminal, on
// desktop it is the right rail. Generic over every mission — it renders
// whatever objective list the attempt serves, in order, with the next
// open objective highlighted as Cypher's current pointer. The terminal
// `objectives` command still prints the same list; this panel mirrors
// it, never grades anything itself.

export function nextOpenObjective(objectives = []) {
  return objectives.find((o) => !o.passed) || null;
}

export default function MissionObjectives({ objectives = [], labels = {}, xp = null }) {
  const total = objectives.length;
  const doneCount = objectives.filter((o) => o.passed).length;
  const next = nextOpenObjective(objectives);
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const labelFor = (o) => o.label || labels[o.id] || o.id;

  return (
    <div>
      <div className="flex items-start gap-3">
        <VectorCypher size={88} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-small font-semibold text-ink-1">
            {total === 0
              ? 'Cypher is standing by.'
              : next
                ? `Next up: ${labelFor(next)}`
                : 'Every objective is complete — file the report and finish.'}
          </p>
          <p className="mt-1 text-small text-ink-2">
            {`${doneCount} of ${total} objectives complete${typeof xp === 'number' ? ` · first completion earns ${xp} XP` : ''}`}
          </p>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-black/10"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Mission progress"
          >
            <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <ol className="mt-4 space-y-2">
        {objectives.map((o, i) => {
          const isNext = next && o.id === next.id;
          return (
            <li
              key={o.id}
              aria-current={isNext ? 'step' : undefined}
              className={`flex items-start gap-3 rounded-xl border p-3 ${
                o.passed
                  ? 'border-emerald-500/30 bg-emerald-500/5'
                  : isNext
                    ? 'border-sky-500/40 bg-sky-500/5'
                    : 'border-black/10 bg-white/50'
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-caption font-bold ${
                  o.passed
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-600'
                    : isNext
                      ? 'border-sky-500/40 bg-sky-500/15 text-sky-600'
                      : 'border-black/15 text-ink-2'
                }`}
              >
                {o.passed ? <Check size={14} aria-hidden="true" /> : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-body ${o.passed ? 'text-ink-2 line-through decoration-emerald-500/50' : 'text-ink-1'}`}>
                  {labelFor(o)}
                </span>
                {o.message && !o.passed && (
                  <span className="block text-small text-ink-2">{o.message}</span>
                )}
              </span>
              {o.passed && <span className="shrink-0 text-caption font-semibold text-emerald-600">Done</span>}
              {isNext && <span className="shrink-0 text-caption font-semibold text-sky-600">Next</span>}
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-small text-ink-2">
        Stuck? Run <code>hint</code> in the Mission Console, then <code>check</code> after changing anything.
      </p>
    </div>
  );
}
