import React, { Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import ErrorBoundary from '@/components/ErrorBoundary';
import { useLanguage } from '@/i18n/LanguageContext';
import { useVizT } from '@/components/viz/vizI18n';

const EquipmentModel = React.lazy(() => import('@/components/three/EquipmentModel'));
const control = 'min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium focus-visible:outline-sky-600';

export default function EquipmentShowcase({ device, title, embedded = false }) {
  const { t } = useLanguage();
  const tr = useVizT();
  const [showCable, setShowCable] = useState(false);

  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        {!embedded && <h2 className="text-xl font-bold text-ink-1">{title}</h2>}
        {device === 'patch-panel' && (
          <div className="flex flex-wrap gap-2" role="group" aria-label={tr('Equipment model')}>
            <button type="button" className={control + ' aria-pressed:bg-sky-100'} aria-pressed={!showCable} onClick={() => setShowCable(false)}>{tr('Patch panel')}</button>
            <button type="button" className={control + ' aria-pressed:bg-sky-100'} aria-pressed={showCable} onClick={() => setShowCable(true)}>{tr('Ethernet cable')}</button>
          </div>
        )}
      </div>
      <ErrorBoundary label={t('visual.vizLabel')}>
        <Suspense fallback={<p role="status">{t('visual.loading3d')}</p>}>
          <EquipmentModel key={showCable ? 'ethernet-cable' : device} device={showCable ? 'ethernet-cable' : device} showcase />
        </Suspense>
      </ErrorBoundary>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <Link to="/labs" className="ml-auto inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">{tr('Interactive Labs')}</Link>
      </div>
    </div>
  );
}
