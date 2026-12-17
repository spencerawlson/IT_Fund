import React from 'react';
import DeviceIcon from '@/components/DeviceIcon';

// Visual Lab clarity guide (Spencer 2026-12-17: "make the Visual labs a
// place that doesn't confuse people and everything is clear and
// understandable"). Every subject stage opens with the same three
// answers — what am I looking at, what do I do, what should I notice —
// plus a labelled legend of the vector devices used across the labs, so
// no box on screen is a mystery.

const LEGEND = [
  ['pc', 'PC / host'],
  ['router', 'Router'],
  ['switch', 'Switch'],
  ['firewall', 'Firewall'],
  ['server', 'Server'],
  ['cloud', 'Cloud / internet'],
];

const DEVICE_CATEGORIES = new Set(['Hardware', 'Networking', 'Routing', 'Security', 'Cloud & Scale']);

export function guideFor(meta = {}) {
  const kind = meta.kind || 'anim';
  const tryThis = kind === '3d'
    ? 'Drag to rotate. Tap a labelled part to see what it does.'
    : kind === 'blueprint'
      ? 'Use the controls on the device. Change one thing at a time and watch the result.'
      : kind === 'tool'
        ? 'Type or pick a value, run it, then change one thing and run it again.'
        : kind === 'flow'
          ? 'Press play, then step through one packet / stage at a time.'
          : 'Press play. Pause at each step and read the label before continuing.';
  return {
    lookingAt: meta.blurb || 'A labelled, animated model of how this works.',
    tryThis,
    notice: 'Follow the coloured path: green = allowed / healthy, red = blocked / failed. Every device is labelled with its name and job.',
    showLegend: DEVICE_CATEGORIES.has(meta.category),
  };
}

export default function LabGuide({ meta }) {
  const guide = guideFor(meta);
  const cards = [
    ['What you’re looking at', guide.lookingAt],
    ['Try this first', guide.tryThis],
    ['What to notice', guide.notice],
  ];
  return (
    <section aria-label="How to use this visual lab" className="mb-4 rounded-2xl border border-black/10 bg-white p-4 shadow-sm sm:p-5">
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map(([title, body], i) => (
          <div key={title} className="rounded-xl bg-violet-50 px-3.5 py-3">
            <p className="text-caption font-bold uppercase tracking-wider text-violet-700">{i + 1}. {title}</p>
            <p className="mt-1 text-small leading-relaxed text-ink-1">{body}</p>
          </div>
        ))}
      </div>
      {guide.showLegend && (
        <div className="mt-4">
          <p className="text-caption font-bold uppercase tracking-wider text-ink-2">Device legend — same icons everywhere</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            {LEGEND.map(([kind, label]) => (
              <li key={kind} className="flex items-center gap-1.5 text-caption font-semibold text-ink-1">
                <DeviceIcon kind={kind} size={34} /> {label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
