import React from 'react';
import { DeviceGlyph, deviceKindFor } from '../DeviceIcon';
import { useLanguage } from '@/i18n/LanguageContext';

// Same format for every mission (Spencer, 2026-12-17): story topology
// first with vector devices, then Cypher head, then terminal. Curated
// SOC mission keeps its inspectable MissionTopology; every other
// mission (Packet Flood, Glasshouse, generated) gets this generic
// story topology derived from its targets.
export function storyDevices(targets = [], title = '') {
  const list = (targets || []).slice(0, 3).map((t) => ({
    id: t.hostname || t.id || t.label,
    label: t.hostname || t.id || t.label,
    role: t.role || '',
    kind: deviceKindFor(`${t.hostname || ''} ${t.role || ''} ${t.kind || ''}`),
  })).filter((d) => d.label);
  if (list.length) return [{ id: 'you', label: 'YOU', labelKey: 'topology.you', role: 'Analyst PC', roleKey: 'topology.role.analystPc', kind: 'pc' }, ...list];
  return [
    { id: 'you', label: 'YOU', labelKey: 'topology.you', role: 'Analyst PC', roleKey: 'topology.role.analystPc', kind: 'pc' },
    { id: 'net', label: 'NETWORK', labelKey: 'topology.network', role: 'Mission network', roleKey: 'topology.role.missionNetwork', kind: 'router' },
    { id: 'target', label: 'TARGET', labelKey: 'topology.target', role: title || 'Mission target', roleKey: title ? undefined : 'topology.role.missionTarget', kind: 'server' },
  ];
}

export default function MissionStory({ targets, title, beats }) {
  const { t, tOr } = useLanguage();
  const devices = storyDevices(targets, title).map((d) => ({
    ...d,
    label: d.labelKey ? tOr(d.labelKey, d.label) : d.label,
    role: d.roleKey ? tOr(d.roleKey, d.role) : d.role,
  }));
  const story = (beats?.length ? beats : ['topology.beat.generic.1', 'topology.beat.generic.2', 'topology.beat.generic.3'])
    .map((b) => tOr(b, b));
  const pos = devices.map((_, i) => ({ x: devices.length === 1 ? 320 : 90 + i * (460 / (devices.length - 1)), y: 95 }));
  return (
    <div role="group" aria-label={t('topology.storyTopologyAria')} data-mission-story="true">
      <ol className="mb-3 grid grid-cols-3 gap-2" aria-label={t('topology.storyAria')}>
        {story.slice(0, 3).map((beat, i) => (
          <li key={beat} className="flex items-start gap-1.5 text-caption text-ink-2">
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${i === 0 ? 'bg-red-500' : i === 1 ? 'bg-amber-500' : 'bg-sky-500'}`}>{i + 1}</span>
            <span className="min-w-0 font-medium text-ink-1">{beat}</span>
          </li>
        ))}
      </ol>
      <svg viewBox="0 0 640 190" className="w-full" role="img" aria-label={t('topology.diagram', { path: devices.map((d) => d.label).join(' to ') })}>
        {pos.slice(1).map((p, i) => (
          <line key={i} x1={pos[i].x} y1={pos[i].y} x2={p.x} y2={p.y} stroke="#94a3b8" strokeWidth="2" />
        ))}
        <circle r="5" fill="#dc2626" aria-hidden="true">
          <animateMotion dur="3.2s" repeatCount="indefinite" path={`M ${pos.map((p) => `${p.x} ${p.y}`).join(' L ')}`} />
        </circle>
        {devices.map((d, i) => (
          <g key={d.id} transform={`translate(${pos[i].x} ${pos[i].y})`}>
            <DeviceGlyph kind={d.kind} />
            <text y="52" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e1b2e">{d.label}</text>
            {d.role && <text y="70" textAnchor="middle" fontSize="11" fill="#64748b">{d.role}</text>}
          </g>
        ))}
      </svg>
    </div>
  );
}
