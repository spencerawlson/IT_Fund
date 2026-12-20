import React from 'react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationNote } from './AnimationShell';
import { HelpCircle, GitBranch, GitCommit, GitPullRequest, Tag } from 'lucide-react';

const STEPS = [
  { label: 'Workspace', badge: 'git init', note: 'A Git repository is initialized. Commits are stored locally until you push them to a remote.', icon: GitCommit },
  { label: 'Branch', badge: 'feature branch', note: 'You branch off main to isolate work. Branches enable parallel development without destabilizing the shared history.', icon: GitBranch },
  { label: 'Commit', badge: 'commit', note: 'You create snapshots of work. Each commit has metadata and a parent hash, forming an immutable history chain.', icon: GitCommit },
  { label: 'Push & PR', badge: 'Pull request', note: 'You push the branch and open a pull request for review. CI runs; teammates review logic, tests, and security.', icon: GitPullRequest },
  { label: 'Merge', badge: 'merge', note: 'Merged changes join the main line of development. Rebase creates clean linear history; merge preserves exact branch context.', icon: GitBranch },
  { label: 'Release', badge: 'tag', note: 'You tag the release commit with a version. Deployment, changelog, and artifact promotion follow.', icon: Tag },
];

const STAGES = [
  { label: 'Workspace', x: 10 },
  { label: 'Branch', x: 28 },
  { label: 'Commit', x: 46 },
  { label: 'Push/PR', x: 64 },
  { label: 'Merge', x: 82 },
  { label: 'Release', x: 94 },
];

export default function GitFlowAnimation() {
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
          <line x1="10%" y1="50%" x2="94%" y2="50%" stroke="#ffffff12" strokeWidth="1" strokeDasharray="2 3" />
          {STAGES.slice(0, step + 1).map((s, idx) => {
            const prev = idx > 0 ? STAGES[idx - 1] : null;
            const isActive = idx === step;
            return (
              <g key={s.label}>
                {prev && (
                  <line x1={`${prev.x}%`} y1="50%" x2={`${s.x}%`} y2="50%" stroke={isActive ? '#818cf8' : '#ffffff12'} strokeWidth="1" />
                )}
                <circle cx={`${s.x}%`} cy="50%" r={isActive ? '1.6' : '1.1'} fill={isActive ? '#818cf8' : '#ffffff22'} />
                {isActive && (
                  <circle cx={`${s.x}%`} cy="50%" r="1.6" fill="#818cf8" opacity="0">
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
                <div className={`mx-auto mb-1 flex h-7 w-7 items-center justify-center rounded-full border ${isCurrent ? 'border-indigo-300 bg-indigo-500/20 shadow-lg shadow-indigo-500/20' : active ? 'border-black/25 bg-black/[0.04]' : 'border-black/10 bg-black/[0.03]'}`}>
                  <current.icon size={12} className={isCurrent ? 'text-indigo-700' : active ? 'text-ink-1' : 'text-ink-3'} />
                </div>
                <div className={`text-[9px] ${isCurrent ? 'text-indigo-700' : active ? 'text-ink-1' : 'text-ink-3'}`}>{tr(s.label)}</div>
              </div>
            );
          })}
        </div>

        <div className="absolute left-1/2 top-[14px] -translate-x-1/2 text-[11px] text-ink-3">
          {tr('Step {n} / {total}', { n: step + 1, total: STEPS.length })}
        </div>
      </div>

      <AnimationNote label={current.label} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-indigo-400" />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Workspace → branch → commit')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('PR/merge/release workflow')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><Tag size={10}/> {tr('Versioned releases')}</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
