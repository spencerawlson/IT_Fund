import React, { useState } from 'react';
const EquipmentModel = React.lazy(() => import('../three/EquipmentModel'));
import { BREAKER_RATING_W, feedDrawW, isEnergized, recoveryStatus } from '@/lib/serverRack';
import '../lab/hardwareWorkbench.css';
import { useVizT } from './vizI18n';

const unitY = u => (42 - u) * 100 / 42;

function Faceplate({ device, rear }) {
  const ports = ['switch','router','patch-panel'].includes(device.id);
  const drives = device.id === 'nas' || device.id.startsWith('server');
  return <><i className="rack-ear" /><span className="rack-hardware" aria-hidden="true">
    {rear ? <><i className="rack-grille" /><i className="rack-jacks" /><i className="rack-inlet" /></> :
      ports ? <i className="rack-jacks" /> : drives ? <><i className="rack-drives" /><i className="rack-grille" /></> : <><i className="rack-grille" /><i className="rack-display" /></>}
    </span><i className="rack-led" /><i className="rack-ear" /></>;
}

export default function RackWorkbench({ rack, move, resetBreaker }) {
  const tr = useVizT();
  const [rear, setRear] = useState(false);
  const [angled, setAngled] = useState(false);
  const [selected, setSelected] = useState('server-1');
  const device = rack.devices.find(d => d.id === selected);
  const online = rack.devices.filter(d => isEnergized(rack,d)).length;
  const active = rack.devices.filter(d => d.watts > 0).length;
  const center = unitY(device.startU + device.units - 1) + device.units * 50 / 42;
  const status = recoveryStatus(rack);
  return <section data-preview="rack" className="hw-workbench" aria-label={tr("Rack workbench")}>
    <div className="hw-visual">
      <div className="hw-toolbar"><strong>{tr("42U cabinet")}</strong><div className="hw-buttons">{['Front','Rear'].map((label,i) => <button type="button" key={label} aria-pressed={rear === Boolean(i)} onClick={() => setRear(Boolean(i))}>{tr(label)}</button>)}<button type="button" aria-pressed={angled} onClick={() => setAngled(!angled)}>{tr("Angle")}</button></div></div>
      <React.Suspense fallback={<p>{tr('Loading equipment model')}</p>}>
        <EquipmentModel device="server-rack" lamps={{'pdu-1-status': rack.tripped.A ? 'off' : undefined, 'pdu-2-status': rack.tripped.B ? 'off' : undefined}} />
      </React.Suspense>
      <div className="rack-stage"><div className={angled ? "rack-shell angled" : "rack-shell"}><div className="rack-bay">
        {Array.from({length:42}, (_,i) => <span key={i} className="rack-unit" style={{top:unitY(42-i)+'%'}}>{42-i}</span>)}
        <div className="rack-fans"><i/><i/></div>
        {rack.devices.map(d => <button type="button" key={d.id} aria-label={tr('Inspect {name}', { name: tr(d.name) })} aria-pressed={d.id === selected}
          className={'rack-face '+(isEnergized(rack,d) ? 'energized' : '')} title={tr(d.name)}
          style={{top:unitY(d.startU+d.units-1)+'%',height:d.units*100/42+'%'}} onClick={() => setSelected(d.id)}><Faceplate device={d} rear={rear}/></button>)}
        {rear && <><div className="rack-pdu pdu-a">A</div><div className="rack-pdu pdu-b">B</div>
        {device.watts > 0 && <svg className="rack-cable" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label={tr('Cable to PDU {feed}', { feed: device.feed })}><path d={'M 80 '+center+' C 90 '+center+' 91 '+(center-4)+' 86 '+(center-5)+' L '+(device.feed==='A'?7:93)+' '+(center-5)} fill="none" stroke="#58bcfc" strokeWidth="3" vectorEffect="non-scaling-stroke"/></svg>}</>}
      </div></div></div>
    </div>
    <aside className="hw-inspector"><small>{tr("POWER DISTRIBUTION")}</small><h3>{tr("Restore rack power")}</h3><p>{tr("Keep both feeds within their ratings and bring every active device online.")}</p>
      <div className="hw-readout"><b>{tr(status)}</b><span>{tr("{online} of {active} active devices online", { online, active })}</span></div>
      {['A','B'].map(feed => { const watts=feedDrawW(rack,feed); return <div className="hw-feed" key={feed}><strong>PDU {feed}</strong><b>{rack.tripped[feed]?tr('Tripped'):tr('Closed')}</b><span>{tr("{delivered} W delivered · {assigned} W assigned", { delivered: rack.tripped[feed]?0:watts, assigned: watts })}</span><div className="hw-loadbar" aria-hidden="true"><i style={{ width: Math.min(100, watts / BREAKER_RATING_W * 100) + '%', backgroundColor: watts > BREAKER_RATING_W ? '#ac4632' : '#17637d' }} /></div>{rack.tripped[feed] && <button type="button" onClick={() => resetBreaker(feed)}>{tr("Reset PDU {feed}", { feed })}</button>}</div>; })}
      <label htmlFor="rack-device">{tr("Selected equipment")}</label><select id="rack-device" value={selected} onChange={e=>setSelected(e.target.value)}>{rack.devices.map(d=><option key={d.id} value={d.id}>{tr(d.name)} · U{d.startU}</option>)}</select>
      {device.watts>0 ? <div className="hw-buttons">{['A','B'].map(f=><button type="button" key={f} aria-label={tr('{name} on feed {feed}', { name: tr(device.name), feed: f })} aria-pressed={device.feed===f} onClick={()=>move(device.id,f)}>{tr("Feed {feed}", { feed: f })}</button>)}</div> : <p>{tr("Passive patch panel · no power connection")}</p>}
    </aside>
  </section>;
}
