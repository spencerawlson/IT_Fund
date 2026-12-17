import React from 'react';
import { DeviceGlyph } from '../DeviceIcon';
import { useLanguage } from '@/i18n/LanguageContext';

// 2D topology for Operation Broken Shield — the fully playable no-WebGL path.
// SVG diagram of the mission network: PC1 + GUEST on the user LAN, R1 in the
// middle, SRV on the server LAN. Click a device to inspect it (same action
// the 3D scene's click-to-inspect sends). Inspected devices get a filled
// marker; the GUEST↔SRV path shows its blocked/allowed state once validated.

export const MISSION_TOPOLOGY_DEVICES = [
  { id: 'PC1', label: 'PC1', role: 'Trusted host', roleKey: 'topology.role.trustedHost', kind: 'pc', ip: '192.168.1.10' },
  { id: 'GUEST', label: 'GUEST', role: 'Untrusted host', roleKey: 'topology.role.untrustedHost', kind: 'pc', ip: '192.168.1.20' },
  { id: 'R1', label: 'R1', role: 'Router + firewall', roleKey: 'topology.role.routerFirewall', kind: 'router', ip: '192.168.1.1 / 192.168.2.1' },
  { id: 'SRV', label: 'SRV', role: 'Server', roleKey: 'topology.role.server', kind: 'server', ip: '192.168.2.10' },
];

export const MISSION_TOPOLOGY_LINKS = [
  ['PC1', 'R1'],
  ['GUEST', 'R1'],
  ['R1', 'SRV'],
];

// Segment labels, one per LAN (the two user-LAN links share one).
// They are drawn under each LAN's cards — not on the links, where a
// connecting line crossed straight through the text (2026-11-16 live
// report). Positions: User LAN centred under the left cluster's lowest
// card (GUEST, box bottom 258); Server LAN under the SRV card (box
// bottom 178).
export const MISSION_TOPOLOGY_SEGMENTS = {
  'PC1-R1': 'User LAN · 192.168.1.0/24',
  'GUEST-R1': 'User LAN · 192.168.1.0/24',
  'R1-SRV': 'Server LAN · 192.168.2.0/24',
};

const LAN_LABELS = [
  { x: 90, y: 322, key: 'topology.segment.userLan', cidr: '192.168.1.0/24' },
  { x: 550, y: 232, key: 'topology.segment.serverLan', cidr: '192.168.2.0/24' },
];

/** Pure SVG layout: device id -> { x, y }. Fixed viewBox 640x300. */
export function topologyPositions() {
  return {
    PC1: { x: 90, y: 70 },
    GUEST: { x: 90, y: 230 },
    R1: { x: 320, y: 150 },
    SRV: { x: 550, y: 150 },
  };
}

const linkKey = (a, b) => `${a}-${b}`;

export default function MissionTopology({
  devices = MISSION_TOPOLOGY_DEVICES,
  inspected = [],
  onInspect,
  guestBlocked = null,
  trustedAllowed = null,
  activeDevice = null,
}) {
  const { t, tOr } = useLanguage();
  const roleOf = (d) => (d.roleKey ? tOr(d.roleKey, d.role) : d.role);
  const pos = topologyPositions();
  const isInspected = (id) => inspected.includes(id);
  const pathState = (a, b) => {
    if (a === 'GUEST' && b === 'R1' && guestBlocked !== null) return guestBlocked ? 'blocked' : 'open';
    if (a === 'PC1' && b === 'R1' && trustedAllowed !== null) return trustedAllowed ? 'open' : 'blocked';
    return null;
  };

  // The topology follows the incident story (approved redesign): three
  // beats over the diagram, and a packet that travels the unauthorized
  // GUEST -> R1 -> SRV path until the ACL blocks it, when it stops at R1.
  const storyBeats = (guestBlocked
    ? ['topology.beat.blocked.1', 'topology.beat.blocked.2', 'topology.beat.blocked.3']
    : ['topology.beat.open.1', 'topology.beat.open.2', 'topology.beat.open.3']).map((k) => t(k));

  return (
    <div role="group" aria-label={t('topology.aria')}>
      <ol className="mb-3 grid grid-cols-3 gap-2" aria-label={t('topology.storyAria')}>
        {storyBeats.map((beat, i) => (
          <li key={beat} className="flex items-start gap-1.5 text-caption text-ink-2">
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${guestBlocked ? 'bg-emerald-500' : i === 0 ? 'bg-red-500' : i === 1 ? 'bg-amber-500' : 'bg-sky-500'}`}>{i + 1}</span>
            <span className="min-w-0 font-medium text-ink-1">{beat}</span>
          </li>
        ))}
      </ol>
      <svg viewBox="0 0 640 340" className="w-full" role="img" aria-label={t('topology.diagramBrokenShield')}>
        {MISSION_TOPOLOGY_LINKS.map(([a, b]) => {
          const pa = pos[a];
          const pb = pos[b];
          if (!pa || !pb) return null;
          const state = pathState(a, b);
          const stroke = state === 'blocked' ? '#dc2626' : state === 'open' ? '#16a34a' : '#94a3b8';
          const midX = (pa.x + pb.x) / 2;
          const midY = (pa.y + pb.y) / 2;
          // Only the path state (BLOCKED / ALLOWED) sits on a link, below
          // it (midY + 18) — the LAN label itself moved under the cards
          // (see LAN_LABELS below).
          const stateY = midY + 18;
          return (
            <g key={linkKey(a, b)}>
              <line x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={stroke} strokeWidth={state ? 3 : 2} strokeDasharray={state === 'blocked' ? '6 4' : undefined} />
              {state && (
                <text x={midX} y={stateY} textAnchor="middle" fontSize="11" fontWeight="700" fill={stroke}>
                  {state === 'blocked' ? t('topology.state.blocked') : t('topology.state.allowed')}
                </text>
              )}
            </g>
          );
        })}
        {/* Story packet: rides the unauthorized path while it is open;
            once blocked it dies at R1 (red X), never reaching SRV. */}
        {guestBlocked ? (
          <g aria-hidden="true">
            <circle cx={pos.R1.x - 62} cy={pos.R1.y + 30} r="5" fill="#dc2626" />
            <text x={pos.R1.x - 62} y={pos.R1.y + 52} textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">{t('topology.stoppedAt')}</text>
          </g>
        ) : (
          <circle r="5" fill="#dc2626" aria-hidden="true">
            <animateMotion dur="3.2s" repeatCount="indefinite" path={`M ${pos.GUEST.x} ${pos.GUEST.y} L ${pos.R1.x} ${pos.R1.y} L ${pos.SRV.x} ${pos.SRV.y}`} />
          </circle>
        )}
        <circle r="4" fill="#16a34a" aria-hidden="true">
          <animateMotion dur="3.2s" begin="1.6s" repeatCount="indefinite" path={`M ${pos.PC1.x} ${pos.PC1.y} L ${pos.R1.x} ${pos.R1.y} L ${pos.SRV.x} ${pos.SRV.y}`} />
        </circle>
        {devices.map((d) => {
          const p = pos[d.id];
          if (!p) return null;
          const inspectedState = isInspected(d.id);
          const active = activeDevice === d.id;
          // A node with several addresses (R1: one per gateway) gets one
          // line per address — the single line ran to the very edge of the
          // 104-wide card and was unreadable (2026-11-16 live report).
          const ipLines = d.ip.split(' / ');
          return (
            <g
              key={d.id}
              transform={`translate(${p.x},${p.y})`}
              onClick={() => onInspect?.(d.id)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onInspect?.(d.id); } }}
              tabIndex={0}
              role="button"
              aria-label={t('topology.inspect', { label: d.label, role: roleOf(d) })}
              style={{ cursor: onInspect ? 'pointer' : 'default' }}
            >
              {(active || inspectedState) && (
                <circle r="36" fill="#ede9fe" opacity={active ? 0.9 : 0.55} />
              )}
              <DeviceGlyph
                kind={d.kind || d.role}
                accent={active ? '#7c3aed' : inspectedState ? '#8b5cf6' : '#6d5bd0'}
                fill={inspectedState ? '#ddd6fe' : '#ede9fe'}
              />
              <text y={42} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e1b2e">{d.label}</text>
              {ipLines.map((line, i) => (
                <text key={line} y={56 + i * 12} textAnchor="middle" fontSize="10" fill="#64748b">{line}</text>
              ))}
              {inspectedState && (
                <text x={32} y={-30} textAnchor="middle" fontSize="15" fontWeight="700" fill="#16a34a" aria-label={t('topology.inspected')}>✓</text>
              )}
            </g>
          );
        })}
        {LAN_LABELS.map(({ x, y, key, cidr }) => (
          <text key={key} x={x} y={y} textAnchor="middle" fontSize="11" fill="#64748b">{t(key, { cidr })}</text>
        ))}
      </svg>
      <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-caption text-ink-2" aria-hidden="true">
        <span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />{t('topology.legend.trusted')}</span>
        <span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-red-500" />{t('topology.legend.unauthorized')}</span>
        <span>{t('topology.legend.tap')}</span>
      </p>
      <ul className="mt-2 space-y-1 text-small text-ink-2">
        {devices.map((d) => (
          <li key={d.id} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onInspect?.(d.id)}
              disabled={!onInspect}
              className="font-semibold text-ink-1 underline decoration-black/20 underline-offset-2 hover:decoration-black/50 disabled:no-underline disabled:opacity-60"
            >
              {d.label}
            </button>
            <span>{roleOf(d)} · {d.ip}</span>
            {isInspected(d.id) && <span className="text-success">{t('topology.inspected')} ✓</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
