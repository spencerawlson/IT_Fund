import React from 'react';
import { HelpCircle } from 'lucide-react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationNote } from './AnimationShell';

const STEPS = [
  { label: 'Packet In', badge: 'Flow', note: 'A packet arrives at a router. The router reads the destination IP and consults its routing table.' },
  { label: 'Route Lookup', badge: 'FIB', note: 'Longest-prefix match selects the best route. Next-hop is chosen by administrative distance and metric.' },
  { label: 'Forward', badge: 'Egress', note: 'The packet is forwarded out the chosen interface toward the next hop or destination subnet.' },
  { label: 'NAT', badge: 'PAT', note: 'NAT rewrites private source addresses to a public address, tracking sessions so replies return correctly.' },
  { label: 'VPN', badge: 'IPsec', note: 'IPsec tunnels encapsulate and encrypt traffic across untrusted links between sites or clouds.' },
];

const NODES = [
  { id: 'src', label: 'LAN', x: 8, y: 50 },
  { id: 'router', label: 'Router', x: 38, y: 50 },
  { id: 'dst', label: 'WAN', x: 78, y: 50 },
];

const PATHS = [
  ['src', 'router'],
  ['router', 'dst'],
];

export default function RoutingAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2600);
  const { step, current } = shell;

  const activePathUpTo = step + 1;

  return (
    <div>
      <div className="relative h-64 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-b from-white to-violet-50 sm:h-72">
        <svg className="absolute inset-0 h-full w-full" style={{ pointerEvents: 'none' }}>
          {PATHS.map(([a, b], idx) => {
            const A = NODES.find(n => n.id === a);
            const B = NODES.find(n => n.id === b);
            const active = idx < activePathUpTo;
            const lineActive = active;
            return (
              <g key={idx}>
                <line x1={`${A.x}%`} y1={`${A.y}%`} x2={`${B.x}%`} y2={`${B.y}%`} stroke={lineActive ? '#f43f5e' : '#ffffff12'} strokeWidth="1" strokeDasharray={active ? 'none' : '2 3'} />
                {lineActive && (
                  <circle cx={`${(A.x + B.x) / 2}%`} cy={`${(A.y + B.y) / 2}%`} r="1.2" fill="#f43f5e">
                    <animate attributeName="opacity" values="0.25;0.9;0.25" dur="1.8s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        <div className="absolute inset-0">
          {NODES.map((node) => {
            const isRouter = node.id === 'router';
            return (
              <div
                key={node.id}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-3 py-2 text-center backdrop-blur transition ${
                  isRouter ? 'border-teal-300/60 bg-teal-500/15 shadow-lg shadow-teal-500/20' : 'border-black/20 bg-black/[0.04]'
                }`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <p className={`text-[11px] font-bold ${isRouter ? 'text-teal-700' : 'text-ink-1'}`}>{tr(node.label)}</p>
                {isRouter && <p className="text-[10px] text-teal-700/80">{tr('NAT + route')}</p>}
              </div>
            );
          })}
        </div>

        <div className="absolute left-1/2 top-[14px] -translate-x-1/2 text-[11px] text-ink-3">
          {tr('Step {n} / {total}', { n: step + 1, total: STEPS.length })}
        </div>
      </div>

      <AnimationNote label={current.label} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-teal-400" />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Routing table lookup')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('NAT + VPN protections')}</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
