import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useVizT } from '../viz/vizI18n';

const ACCENT_CLS = {
  rose: 'border-rose-500/30 bg-rose-500/[0.06] text-rose-700',
  amber: 'border-amber-500/30 bg-amber-500/[0.06] text-amber-700',
  blue: 'border-blue-500/30 bg-blue-500/[0.06] text-blue-700',
  purple: 'border-purple-500/30 bg-purple-500/[0.06] text-purple-700',
  emerald: 'border-emerald-500/30 bg-emerald-500/[0.06] text-emerald-700',
};

export const BREAK_SCENARIOS = [
  { id: 'none', label: 'Normal', icon: null, description: 'Baseline operation' },
];

export function useBreakScenarios(overrides = []) {
  return [...BREAK_SCENARIOS, ...overrides];
}

export default function BreakItControls({ scenarios = BREAK_SCENARIOS, scenario, onScenarioChange, accent = 'rose' }) {
  const { t } = useLanguage();
  const tr = useVizT();
  const cls = ACCENT_CLS[accent] ?? ACCENT_CLS.rose;

  return (
    <div className={`mt-4 rounded-xl border px-3 py-2.5 ${cls}`}>
      <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider opacity-80">
        <AlertTriangle size={12} />
        {t('lab.breakIt')}
      </div>
      <div className="flex flex-wrap gap-2">
        {scenarios.map((s) => {
          const Icon = s.icon;
          const active = scenario === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onScenarioChange(s.id)}
              className={`flex min-h-11 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                active ? 'border-black/20 bg-black/[0.04] text-ink-1' : 'border-black/10 bg-black/[0.06] text-ink-2 hover:bg-black/[0.03]'
              }`}
              title={s.id === 'none' ? t('lab.breakBaseline') : tr(s.description)}
            >
              {Icon && <Icon size={12} />}
              <span>{s.id === 'none' ? t('lab.breakNormal') : tr(s.label)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
