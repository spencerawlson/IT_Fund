import React from 'react';

// Vector Cypher — the only character on the mission page (Spencer,
// 2026-12-17, approving the redesign mockups). Flat SVG redrawn from his
// reference: white rounded-square head, side ear pods, dark face panel,
// smiling arc eyes, and two cartoon hands (one pointing up, one open).
// Pure presentation, no image asset, scales crisply at any size and
// never loads the 3D bundle. Sentinel and Patch stay in the SOC-room
// briefing intro; the workspace itself is Cypher-only.

export default function VectorCypher({ size = 96, className = '', label = 'Cypher' }) {
  return (
    <svg
      viewBox="0 0 200 170"
      width={size}
      height={Math.round(size * 0.85)}
      className={className}
      role="img"
      aria-label={label}
      data-vector-cypher="true"
    >
      {/* open hand, lower left */}
      <g fill="#ffffff" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M38 118 q-10 14 -6 26 q2 7 9 5 l4 -12 l2 14 q1 7 8 6 q6 -1 6 -8 l0 -10 l3 9 q2 6 8 4 q6 -2 3 -9 l-7 -16 q-3 -8 -12 -10 q-12 -2 -18 1 z" />
      </g>
      {/* pointing hand, upper right */}
      <g fill="#ffffff" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M158 62 q-3 -22 3 -34 q2 -6 8 -5 q6 1 6 8 l-1 18 q8 -4 12 2 q4 5 -1 11 q6 3 3 10 q-3 8 -13 9 q-14 1 -17 -19 z" />
        <path d="M160 58 q7 6 14 4" fill="none" />
      </g>
      {/* ear pods */}
      <ellipse cx="42" cy="78" rx="14" ry="20" fill="#ffffff" stroke="#d1d5db" strokeWidth="2" />
      <ellipse cx="142" cy="78" rx="14" ry="20" fill="#ffffff" stroke="#d1d5db" strokeWidth="2" />
      {/* head */}
      <rect x="46" y="18" width="92" height="112" rx="30" fill="#ffffff" stroke="#d1d5db" strokeWidth="2" />
      {/* dark face panel */}
      <rect x="58" y="52" width="68" height="48" rx="24" fill="#111827" />
      {/* smiling arc eyes + smile */}
      <g fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round">
        <path d="M70 76 q7 -9 14 0" />
        <path d="M100 76 q7 -9 14 0" />
        <path d="M82 86 q10 9 20 0" />
      </g>
    </svg>
  );
}
