import React, { useState } from 'react';
import { useVizT } from './vizI18n';
import '../lab/hardwareWorkbench.css';

const PORT_COUNT = 24;

export default function SwitchWorkbench() {
  const tr = useVizT();
  const [selected, select] = useState(2);
  const [vlan, setVlan] = useState(10);
  const [trace, setTrace] = useState(null);
  const connected = selected === 2 || selected === 18;
  return (
    <section className="hw-workbench" aria-label={tr('Ethernet switch workbench')}>
      <div className="hw-visual">
        <div className="hw-toolbar"><strong>{tr('Managed Ethernet switch')}</strong><span>24 × RJ45</span></div>
        <div className="grid min-h-[330px] content-center gap-3 p-4 sm:p-8">
          <div className="flex justify-between gap-4 font-mono text-xs">
            <span>{tr('Desk')} · Gi1/0/2 · VLAN {vlan}</span>
            <span>{tr('Printer')} · Gi1/0/18 · VLAN 20</span>
          </div>
          <div className="grid grid-cols-2 gap-2" aria-hidden="true">
            <div className="h-3 border-b-4 border-l-4 border-sky-600" />
            <div className={'h-3 border-b-4 border-r-4 ' + (trace === false ? 'border-rose-600' : 'border-emerald-600')} />
          </div>
          <div className="grid grid-cols-6 gap-1 rounded-lg border-4 border-[#39474b] bg-[#263136] p-3 shadow-lg sm:grid-cols-12">
            {Array.from({ length: PORT_COUNT }, (_, i) => {
              const port = i + 1;
              const desk = port === 2;
              const printer = port === 18;
              return (
                <button key={port} type="button" aria-label={'Gi1/0/' + port} aria-pressed={port === selected}
                  onClick={() => select(port)} className="!px-0 !py-1">
                  <span aria-hidden="true" className={'mx-auto mb-1 block h-3 w-4 rounded-sm border border-slate-500 ' +
                    (desk ? 'bg-sky-400' : printer ? (trace === false ? 'bg-rose-400' : 'bg-emerald-400') : 'bg-slate-800')} />
                  {port}
                </button>
              );
            })}
          </div>
          <div className="hw-readout" role="status">
            {trace === null ? tr('Send an Ethernet broadcast from the desk to inspect its path.') :
              trace ? tr('Gi1/0/2 → VLAN 20 → Gi1/0/18. The printer port received the frame.') :
                tr('Gi1/0/2 → VLAN 10. The switch did not forward the frame to the printer port on VLAN 20.')}
          </div>
        </div>
      </div>
      <aside className="hw-inspector">
        <h3>{tr('Reach the printer VLAN')}</h3>
        <p>{tr('Send a frame, inspect the desk port, and change its access VLAN. Send another frame to verify delivery.')}</p>
        <label>Gi1/0/{selected} · {tr(connected ? 'Link up' : 'No cable connected')}</label>
        {selected === 2 && <label className="grid gap-2">{tr('Access VLAN')}
          <select value={vlan} onChange={event => { setVlan(Number(event.target.value)); setTrace(null); }}>
            <option value={10}>VLAN 10</option><option value={20}>VLAN 20</option>
          </select>
        </label>}
        {selected === 18 && <p>{tr('Printer access port · VLAN 20')}</p>}
        <button type="button" className="hw-action" onClick={() => setTrace(vlan === 20)}>{tr('Send test frame')}</button>
        <button type="button" onClick={() => { select(2); setVlan(10); setTrace(null); }}>{tr('Reset')}</button>
      </aside>
    </section>
  );
}
