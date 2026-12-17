import React from 'react';

// Reusable vector device icons for mission / topology diagrams (Spencer,
// 2026-12-17: PC, router and server as vector images, same exercise for
// other missions to come). One glyph system, drawn as SVG shapes so it
// can sit inside an existing diagram <svg> (DeviceGlyph, centred on 0,0)
// or stand alone (DeviceIcon). Future missions add a kind here once and
// every diagram picks it up — no per-mission box drawing.
//
// Kinds: pc | router | server | switch | firewall | cloud | host (pc).

export const DEVICE_KINDS = ['pc', 'router', 'server', 'switch', 'firewall', 'cloud'];

/** Infer a device kind from an id/role/kind string. */
export function deviceKindFor(value = '') {
  const v = String(value).toLowerCase();
  if (/(router|gateway|\br\d+\b)/.test(v)) return 'router';
  if (/(server|srv|database|\bdb\b)/.test(v)) return 'server';
  if (/switch/.test(v)) return 'switch';
  if (/(firewall|shield|\bfw\b)/.test(v)) return 'firewall';
  if (/cloud|internet|wan/.test(v)) return 'cloud';
  return 'pc'; // pc, host, guest, workstation, laptop, prefix…
}

const INK = '#1e1b2e';

/**
 * The glyph itself, centred on (0,0), ~56 wide × 44 tall at size 1.
 * Render inside an <svg>; wrap in a <g transform> to place it.
 */
export function DeviceGlyph({ kind = 'pc', accent = '#7c3aed', fill = '#ede9fe', ...rest }) {
  const k = DEVICE_KINDS.includes(kind) ? kind : deviceKindFor(kind);
  const common = { stroke: accent, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <g data-device-icon={k} {...rest}>
      {k === 'pc' && (
        <>
          <rect x={-24} y={-22} width={48} height={34} rx={5} fill={fill} {...common} />
          <rect x={-18} y={-16} width={36} height={22} rx={2} fill="#ffffff" stroke={accent} strokeWidth={1.5} />
          <path d="M-10 11 L-6 5 H6 L10 11" fill="none" {...common} />
          <line x1={0} y1={12} x2={0} y2={17} {...common} />
          <line x1={-13} y1={20} x2={13} y2={20} {...common} />
          <circle cx={0} cy={-5} r={3.5} fill={accent} />
        </>
      )}
      {k === 'router' && (
        <>
          <path d="M-14 -8 L-22 -26 M14 -8 L22 -26" fill="none" {...common} />
          <circle cx={-22} cy={-27} r={2.6} fill={accent} />
          <circle cx={22} cy={-27} r={2.6} fill={accent} />
          <rect x={-27} y={-10} width={54} height={26} rx={8} fill={fill} {...common} />
          <path d="M-13 3 a18 18 0 0 1 26 0" fill="none" stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <path d="M-7 8 a10 10 0 0 1 14 0" fill="none" stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
          <circle cx={0} cy={11} r={2.6} fill={accent} />
          <circle cx={-19} cy={9} r={2} fill="#16a34a" />
          <circle cx={19} cy={9} r={2} fill="#16a34a" />
        </>
      )}
      {k === 'server' && (
        <>
          <rect x={-19} y={-26} width={38} height={52} rx={6} fill={fill} {...common} />
          {[-15, 0, 15].map((y) => (
            <g key={y}>
              <rect x={-13} y={y - 5} width={26} height={10} rx={2.5} fill="#ffffff" stroke={accent} strokeWidth={1.5} />
              <circle cx={-8} cy={y} r={2} fill="#16a34a" />
              <line x1={-2} y1={y} x2={8} y2={y} stroke={accent} strokeWidth={2} strokeLinecap="round" />
            </g>
          ))}
        </>
      )}
      {k === 'switch' && (
        <>
          <rect x={-27} y={-13} width={54} height={26} rx={6} fill={fill} {...common} />
          {[-18, -6, 6, 18].map((x) => (
            <g key={x}>
              <rect x={x - 4} y={-5} width={8} height={8} rx={1.5} fill="#ffffff" stroke={accent} strokeWidth={1.5} />
              <circle cx={x} cy={8} r={1.8} fill="#16a34a" />
            </g>
          ))}
          <path d="M-14 -20 h28 M-8 -25 l-4 5 M8 -25 l4 5" fill="none" {...common} strokeWidth={2} />
        </>
      )}
      {k === 'firewall' && (
        <>
          <path d="M0 -27 L22 -19 V2 C22 15 12 23 0 27 C-12 23 -22 15 -22 2 V-19 Z" fill={fill} {...common} />
          <path d="M-22 -6 H22 M-22 6 H22 M-11 -23 V-6 M11 -23 V-6 M0 -6 V6 M-11 6 V21 M11 6 V21" fill="none" stroke={accent} strokeWidth={1.8} />
        </>
      )}
      {k === 'cloud' && (
        <path
          d="M-20 14 a11 11 0 0 1 -1 -22 a15 15 0 0 1 28 -3 a10 10 0 0 1 13 10 a9 9 0 0 1 -6 15 Z"
          fill={fill} {...common}
        />
      )}
      <title>{k}</title>
      <circle cx={0} cy={0} r={0.1} fill={INK} opacity={0} />
    </g>
  );
}

/** Standalone icon (own <svg>) for lists/cards outside a diagram. */
export default function DeviceIcon({ kind = 'pc', size = 48, accent, fill, className }) {
  return (
    <svg viewBox="-32 -32 64 64" width={size} height={size} className={className} role="img" aria-label={`${kind} icon`}>
      <DeviceGlyph kind={kind} accent={accent} fill={fill} />
    </svg>
  );
}
