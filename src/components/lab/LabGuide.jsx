import React from 'react';
import DeviceIcon from '@/components/DeviceIcon';
import { useLanguage } from '@/i18n/LanguageContext';
import { translate, translateOr } from '@/i18n/locales';

// Visual Lab clarity guide (Spencer 2026-12-17: "make the Visual labs a
// place that doesn't confuse people and everything is clear and
// understandable"). Every subject stage opens with the same three
// answers — what am I looking at, what do I do, what should I notice —
// plus a labelled legend of the vector devices used across the labs, so
// no box on screen is a mystery.

const LEGEND = [
  ['pc', 'PC / host', 'lab.guide.legend.pc'],
  ['router', 'Router', 'lab.guide.legend.router'],
  ['switch', 'Switch', 'lab.guide.legend.switch'],
  ['firewall', 'Firewall', 'lab.guide.legend.firewall'],
  ['server', 'Server', 'lab.guide.legend.server'],
  ['cloud', 'Cloud / internet', 'lab.guide.legend.cloud'],
];

const DEVICE_CATEGORIES = new Set(['Hardware', 'Networking', 'Routing', 'Security', 'Cloud & Scale']);

export function guideFor(meta = {}, lang = 'en') {
  const tr = (key) => translate(lang, key);
  const kind = meta.kind || 'anim';
  const tryThis = tr(kind === '3d' ? 'lab.guide.try3d'
    : kind === 'blueprint' ? 'lab.guide.tryBlueprint'
      : kind === 'tool' ? 'lab.guide.tryTool'
        : kind === 'flow' ? 'lab.guide.tryFlow'
          : 'lab.guide.tryAnim');
  return {
    lookingAt: (lang !== 'en' && meta.id && meta.blurb
      ? translateOr(lang, `visual.subject.${meta.id}.blurb`, meta.blurb)
      : meta.blurb) || tr('lab.guide.lookingAtFallback'),
    tryThis,
    notice: tr('lab.guide.notice'),
    showLegend: DEVICE_CATEGORIES.has(meta.category),
  };
}

export default function LabGuide({ meta }) {
  const { lang, t, tOr } = useLanguage();
  const guide = guideFor(meta, lang);
  const cards = [
    [t('lab.guide.lookingAt'), guide.lookingAt],
    [t('lab.guide.tryFirst'), guide.tryThis],
    [t('lab.guide.whatNotice'), guide.notice],
  ];
  return (
    <section aria-label={t('lab.guide.aria')} className="mb-4 rounded-2xl border border-black/10 bg-white p-4 shadow-sm sm:p-5">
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
          <p className="text-caption font-bold uppercase tracking-wider text-ink-2">{t('lab.guide.legendTitle')}</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            {LEGEND.map(([kind, label, labelKey]) => (
              <li key={kind} className="flex items-center gap-1.5 text-caption font-semibold text-ink-1">
                <DeviceIcon kind={kind} size={34} /> {tOr(labelKey, label)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
