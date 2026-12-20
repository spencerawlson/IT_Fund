import React, { Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ErrorBoundary from '@/components/ErrorBoundary';
import { useLanguage } from '@/i18n/LanguageContext';
import { useVizT } from '@/components/viz/vizI18n';

const EquipmentModel = React.lazy(() => import('@/components/three/EquipmentModel'));
const demos = {
  'server-rack': {
    label: 'Watch rack power',
    view: 'Rear',
    steps: [
      { caption: 'Feed A powers PDU A.', selectedId: 'pdu-1' },
      { caption: 'Feed B powers PDU B.', selectedId: 'pdu-2' },
      { caption: 'Feed A trips. Feed B stays on.', selectedId: 'pdu-1', lamps: { 'pdu-1-status': 'off' } },
      { caption: 'Feed A is restored. Both PDUs are on.', selectedId: 'pdu-1' },
    ],
  },
  ups: {
    label: 'Watch battery backup',
    view: 'Front',
    steps: [
      { caption: 'Utility power is available.' },
      { caption: 'Utility power fails. The battery keeps the UPS output on.', lamps: { 'supply-status': 'fault' } },
      { caption: 'Utility power returns.' },
    ],
  },
};
const control = 'min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium focus-visible:outline-sky-600';

export default function EquipmentShowcase({ device, title }) {
  const { t } = useLanguage();
  const tr = useVizT();
  const [showCable, setShowCable] = useState(false);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [cameraCue, setCameraCue] = useState(null);
  const demo = demos[device];
  const last = (demo?.steps.length ?? 0) - 1;
  const frame = demo?.steps[step];

  useEffect(() => {
    if (!playing || !demo) return;
    const timer = setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === last) setPlaying(false);
    }, 2700);
    return () => clearTimeout(timer);
  }, [playing, demo, step, last]);

  function togglePlayback() {
    if (!playing && (step < 0 || step === last)) {
      setStep(0);
      setCameraCue({ view: demo.view });
    }
    setPlaying(!playing);
  }

  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-ink-1">{title}</h2>
        {device === 'patch-panel' && (
          <div className="flex flex-wrap gap-2" role="group" aria-label={tr('Equipment model')}>
            <button type="button" className={control + ' aria-pressed:bg-sky-100'} aria-pressed={!showCable} onClick={() => setShowCable(false)}>{tr('Patch panel')}</button>
            <button type="button" className={control + ' aria-pressed:bg-sky-100'} aria-pressed={showCable} onClick={() => setShowCable(true)}>{tr('Ethernet cable')}</button>
          </div>
        )}
      </div>
      <ErrorBoundary label={t('visual.vizLabel')}>
        <Suspense fallback={<p role="status">{t('visual.loading3d')}</p>}>
          <EquipmentModel key={showCable ? 'ethernet-cable' : device} device={showCable ? 'ethernet-cable' : device}
            showcase cameraCue={cameraCue} lamps={frame?.lamps} selectedId={frame?.selectedId} />
        </Suspense>
      </ErrorBoundary>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        {demo && <button type="button" className={control} onClick={togglePlayback}>
          {tr(playing ? 'Pause' : step < 0 ? demo.label : step === last ? 'Replay' : 'Resume')}
        </button>}
        {demo && <p role="status" className="text-sm text-ink-2">{frame && tr(frame.caption)}</p>}
        <Link to="/labs" className="ml-auto inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">{tr('Interactive Labs')}</Link>
      </div>
    </div>
  );
}
