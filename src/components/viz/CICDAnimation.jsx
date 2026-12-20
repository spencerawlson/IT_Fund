import React from 'react';
import { motion } from 'framer-motion';

import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationNote } from './AnimationShell';

const STAGES = [
  { left: 10, label: 'COMMIT', sub: 'Git push', note: 'A developer commits code and pushes to the repo. The pipeline triggers automatically on every push.' },
  { left: 30, label: 'BUILD', sub: 'Compile & package', note: 'Source is compiled and packaged into an artifact — often a container image. A build failure stops the pipeline.' },
  { left: 50, label: 'TEST', sub: 'Automated tests', note: 'Unit, integration, and security tests run. Any failure halts promotion — bugs never reach production.' },
  { left: 70, label: 'DEPLOY', sub: 'To staging', note: 'The artifact is deployed to a staging environment for final verification before release.' },
  { left: 88, label: 'RELEASE', sub: 'To production', note: 'Promoted to production with monitoring and easy rollback if something goes wrong.' },
];

export default function CICDAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STAGES, 2600);
  const { step, current } = shell;

  return (
    <div>
      {/* Stage */}
      <div className="relative h-64 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-b from-white to-violet-50 sm:h-72">
        {/* Track line */}
        <div className="absolute left-[10%] right-[10%] top-1/2 h-px -translate-y-1/2 bg-black/[0.04]" />

        {/* Stage boxes */}
        {STAGES.map((s, i) => {
          const isActive = i === step;
          const isDone = i < step;
          return (
            <div
              key={i}
              className={`absolute top-1/2 w-24 -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2 py-2 text-center transition-colors ${
                isActive
                  ? 'border-green-500/60 bg-green-500/15 shadow-lg shadow-green-500/20'
                  : isDone
                    ? 'border-blue-500/30 bg-blue-500/10'
                    : 'border-black/10 bg-black/[0.06]'
              }`}
              style={{ left: `${s.left}%` }}
            >
              <p className={`text-[11px] font-bold ${isActive ? 'text-green-700' : isDone ? 'text-blue-700' : 'text-ink-3'}`}>{tr(s.label)}</p>
              <p className="text-[9px] text-ink-3">{tr(s.sub)}</p>
            </div>
          );
        })}

        {/* Moving commit packet */}
        <motion.div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-[140%]"
          animate={{ left: `${current.left}%` }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        >
          <div className="flex flex-col items-center rounded-lg border border-amber-500/50 bg-amber-500/15 px-2.5 py-1 shadow-lg">
            <span className="text-xs font-bold text-amber-700">v{step + 1}.0</span>
          </div>
        </motion.div>

        {/* Step indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] text-ink-3">
          {tr('Stage {n} / {total}', { n: step + 1, total: STAGES.length })}
        </div>
      </div>

      {/* Note */}
      <AnimationNote label={current.label} note={current.note} badge={current.sub} />

      {/* Controls */}
      <AnimationTransport shell={shell} accent="bg-green-400" />
      <AnimationSections steps={STAGES} />
    </div>
  );
}