import React from 'react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationNote } from './AnimationShell';
import { HelpCircle, Search, ShieldAlert, Gauge, Wrench } from 'lucide-react';

const STEPS = [
  { label: 'Symptom', badge: 'Alert', note: 'You see an alert or user report: latency is high or a feature is broken.', icon: Search },
  { label: 'Reproduce', badge: 'Test', note: 'Reproduce the issue in a controlled way. Keep the blast radius small and the experiment isolated.', icon: Search },
  { label: 'Isolate Layer', badge: 'Diagnose', note: 'Ask: is this app code, config, dependency, data, networking, or platform? Use logs, metrics, and traces to localize.', icon: ShieldAlert },
  { label: 'Mitigate', badge: 'Fix now', note: 'Rollback, throttle, flag off, or route around. Restore service first while you continue investigating.', icon: Wrench },
  { label: 'Root Cause', badge: 'Why', note: 'Find the underlying cause, not just the symptom. Use the 5 Whys or a timeline to avoid stopping too early.', icon: Search },
  { label: 'Remediate', badge: 'Fix', note: 'Apply a permanent fix with tests, runbook updates, and automation. Update monitoring so this returns faster next time.', icon: Gauge },
];

const STAGES = ['Alert', 'Reproduce', 'Diagnose', 'Mitigate', 'Root Cause', 'Remediate'].map((label, i) => ({ label, x: 8 + i * 17, y: 50 }));

export default function TroubleshootingAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2400);
  const { step, current } = shell;

  return (
    <div>
      <div className="relative h-64 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-b from-white to-violet-50 sm:h-72">
        <div className="absolute inset-x-0 top-3 flex justify-center">
          <span className="rounded-full border border-black/10 bg-black/[0.08] px-3 py-1 text-xs font-semibold text-ink-2">
            {tr(current.badge)}
          </span>
        </div>

        <svg className="absolute inset-0 h-full w-full" style={{ pointerEvents: 'none' }}>
          <line x1="8%" y1="50%" x2="93%" y2="50%" stroke="#ffffff12" strokeWidth="1" strokeDasharray="2 3" />
          {STAGES.slice(0, step + 1).map((s, idx) => {
            const prev = idx > 0 ? STAGES[idx - 1] : null;
            const isActive = idx === step;
            return (
              <g key={s.label}>
                {prev && (
                  <line x1={`${prev.x}%`} y1="50%" x2={`${s.x}%`} y2="50%" stroke={isActive ? '#f43f5e' : '#ffffff12'} strokeWidth="1" />
                )}
                <circle cx={`${s.x}%`} cy="50%" r={isActive ? '1.6' : '1.1'} fill={isActive ? '#f43f5e' : '#ffffff22'} />
                {isActive && (
                  <circle cx={`${s.x}%`} cy="50%" r="1.6" fill="#f43f5e" opacity="0">
                    <animate attributeName="opacity" values="0;0.4;0" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        <div className="absolute inset-0">
          {STAGES.map((s, idx) => {
            const active = idx <= step;
            const isCurrent = idx === step;
            return (
              <div key={s.label} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${s.x}%`, top: '50%' }}>
                <div className={`mx-auto mb-1 flex h-7 w-7 items-center justify-center rounded-full border ${isCurrent ? 'border-rose-300 bg-rose-500/20 shadow-lg shadow-rose-500/20' : active ? 'border-black/25 bg-black/[0.04]' : 'border-black/10 bg-black/[0.03]'}`}>
                  <current.icon size={12} className={isCurrent ? 'text-rose-700' : active ? 'text-ink-1' : 'text-ink-3'} />
                </div>
                <div className={`text-[9px] leading-tight ${isCurrent ? 'text-rose-700' : active ? 'text-ink-1' : 'text-ink-3'}`}>{tr(s.label)}</div>
              </div>
            );
          })}
        </div>

        <div className="absolute left-1/2 top-[14px] -translate-x-1/2 text-[11px] text-ink-3">
          {tr('Step {n} / {total}', { n: step + 1, total: STEPS.length })}
        </div>
      </div>

      <AnimationNote label={current.label} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-rose-400" />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Symptom → reproduce → isolate')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('Mitigate first, then root cause')}</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
