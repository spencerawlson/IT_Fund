import React, { useRef } from 'react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationNote } from './AnimationShell';
import { HelpCircle } from 'lucide-react';

const STEPS = [
  { label: 'Phishing Email', badge: 'Social', note: 'An attacker sends a convincing email with a malicious link or attachment.' },
  { label: 'Malware Landing', badge: 'Endpoint', note: 'The attachment executes or the browser loads a malicious site. Endpoint protection may detect it.' },
  { label: 'C2 Attempt', badge: 'Network', note: 'Malware tries to call home. Network controls and DNS filtering can block command-and-control traffic.' },
  { label: 'Lateral Movement', badge: 'Identity', note: 'Attackers harvest credentials and move across systems. MFA and Zero Trust limit blast radius.' },
  { label: 'Detection', badge: 'SOC', note: 'SIEM, EDR, and behavior analytics raise alerts. Responders contain, investigate, and remediate.' },
];

const NODES = [
  { id: 'email', label: 'Email', x: 0.12, y: 0.22 },
  { id: 'endpoint', label: 'Endpoint', x: 0.34, y: 0.22 },
  { id: 'network', label: 'Network', x: 0.58, y: 0.22 },
  { id: 'identity', label: 'Identity', x: 0.58, y: 0.52 },
  { id: 'response', label: 'Response', x: 0.12, y: 0.82 },
  { id: 'detect', label: 'Detect', x: 0.58, y: 0.82 },
];

const PATHS = [
  ['email', 'endpoint'],
  ['endpoint', 'network'],
  ['network', 'identity'],
  ['identity', 'response'],
  ['response', 'detect'],
];

export default function SecurityIncidentAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2600);
  const { step, current } = shell;
  const pxRef = useRef(0);

  const activePathIndex = step + 1;

  return (
    <div>
      <div className="relative h-64 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-b from-white to-violet-50 sm:h-72">
        <svg ref={pxRef} className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {PATHS.map((fromTo, idx) => {
            const a = NODES.find((n) => n.id === fromTo[0]);
            const b = NODES.find((n) => n.id === fromTo[1]);
            const active = idx < activePathIndex;
            const glow = idx === activePathIndex - 1;
            const midX = (a.x + b.x) / 2;
            const midY = (a.y + b.y) / 2;
            return (
              <g key={idx}>
                <line x1={`${a.x * 100}`} y1={`${a.y * 100}`} x2={`${b.x * 100}`} y2={`${b.y * 100}`} stroke={active ? '#f43f5e' : '#ffffff12'} strokeWidth={glow ? '0.5' : '0.3'} strokeDasharray={active ? 'none' : '1 1.2'} />
                {active && (
                  <circle cx={`${midX * 100}`} cy={`${midY * 100}`} r={glow ? '1.8' : '1.2'} fill="#f43f5e" opacity={glow ? '0.9' : '0.4'}>
                    <animate attributeName="opacity" values="0.3;0.95;0.3" dur="1.8s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        <div className="absolute inset-0">
          {NODES.map((node, idx) => {
            const isActive = idx <= step;
            const isCurrent = idx === step;
            return (
              <div
                key={node.id}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border ${
                  isCurrent ? 'border-rose-300 bg-rose-500/20' : isActive ? 'border-black/25 bg-black/[0.04]' : 'border-black/10 bg-black/[0.03]'
                }`}
                style={{
                  left: `${node.x * 100}%`,
                  top: `${node.y * 100}%`,
                  width: isCurrent ? '14px' : '10px',
                  height: isCurrent ? '14px' : '10px',
                }}
              >
                <div className="relative -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] text-ink-2 sm:text-[10px]">
                  {tr(node.label)}
                </div>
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
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Phishing → endpoint → C2')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('Identity + Zero Trust + SOC response')}</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
