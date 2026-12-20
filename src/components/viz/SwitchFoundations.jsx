import React, { useState } from 'react';
import { useVizT } from './vizI18n';
import '../lab/hardwareWorkbench.css';
const EquipmentModel = React.lazy(() => import('../three/EquipmentModel'));

const hosts = ['Desk A', 'Desk B', 'Desk C'];

export default function SwitchFoundations() {
  const tr = useVizT();
  const [step, setStep] = useState(0);
  const source = step === 2 ? 1 : 0;
  const outputs = step === 1 ? [1, 2] : step === 2 ? [0] : step === 3 ? [1] : [];
  const observations = [
    'The MAC table is empty. Send a frame from Desk A to Desk B.',
    'The switch learned where A is. B is unknown, so the switch sent the frame out ports 2 and 3. Only B accepts it.',
    'B replied. The switch learned B on port 2 and forwarded the reply only to A.',
    'The next A-to-B frame leaves only on port 2. Port 3 receives no copy.',
  ];
  const actions = ['Send A to B', 'Send B’s reply', 'Send A to B again'];
  return <section className="hw-workbench" aria-label={tr('Switch forwarding exercise')}>
    <div className="hw-visual">
      <div className="hw-toolbar"><strong>{tr('One switch, three desks')}</strong><span>VLAN 10</span></div>
      <React.Suspense fallback={<p>{tr('Loading equipment model')}</p>}>
        <EquipmentModel device="switch" lamps={Object.fromEntries(Array.from({length:48}, (_, i) =>
          ['link-' + String(i+1).padStart(2,'0'), step && (i === source || outputs.includes(i)) ? undefined : 'off']))} />
      </React.Suspense>
      <div className="grid min-h-[220px] content-center gap-4 p-4 sm:p-6">
        <div className="grid grid-cols-3 gap-2 rounded-lg border-4 border-[#39474b] bg-[#263136] p-3 text-white">
          {hosts.map((host, i) => <div key={host} className="grid justify-items-center gap-1 text-center text-xs">
            <span className={'h-4 w-6 rounded-sm border border-slate-400 ' + (step && source === i ? 'bg-sky-400' : outputs.includes(i) ? 'bg-emerald-400' : 'bg-slate-800')} />
            <b>{tr('Port {port}', {port:i+1})}</b><span>{tr(host)}</span>
            <span>{step && source === i ? tr('Ingress') : outputs.includes(i) ? tr('Egress') : tr('Idle')}</span>
          </div>)}
        </div>
        <dl className="hw-readout"><dt><b>{tr('Learned MAC addresses')}</b></dt>
          <dd>{step === 0 ? tr('Empty') : 'A → 1'}</dd>{step >= 2 && <dd>B → 2</dd>}
        </dl>
      </div>
    </div>
    <aside className="hw-inspector">
      <h3>{tr('Find the destination port')}</h3>
      <p>{tr('Compare the first frame with the frame sent after the reply.')}</p>
      <div className="hw-readout" role="status">{tr(observations[step])}</div>
      {step < actions.length && <button type="button" className="hw-action" onClick={() => setStep(step+1)}>{tr(actions[step])}</button>}
      <button type="button" onClick={() => setStep(0)}>{tr('Reset')}</button>
    </aside>
  </section>;
}
