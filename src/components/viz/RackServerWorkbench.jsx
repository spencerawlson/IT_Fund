import React, { useState } from 'react';
import { useVizT } from './vizI18n';
import '../lab/hardwareWorkbench.css';
import './rackServerWorkbench.css';

export default function RackServerWorkbench() {
  const tr = useVizT();
  const [rear, setRear] = useState(false);
  const [selected, setSelected] = useState(0);
  const [separate, setSeparate] = useState(false);
  const [failed, setFailed] = useState(null);
  const feeds = ['A', separate ? 'B' : 'A'];
  const online = feeds.some(feed => feed !== failed);
  function view(isRear) {
    setRear(isRear);
    setSelected(0);
  }
  return <section className="hw-workbench" aria-label={tr('2U rack server workbench')}>
    <div className="hw-visual">
      <div className="hw-toolbar"><strong>{tr('2U rack server')}</strong><div className="hw-buttons">
        <button type="button" aria-pressed={!rear} onClick={() => view(false)}>{tr('Front')}</button>
        <button type="button" aria-pressed={rear} onClick={() => view(true)}>{tr('Rear')}</button>
      </div></div>
      <div className="rs-stage">
        <div className="rs-server">
          <div className="rs-face">
            {rear ? <>
              {feeds.map((feed, i) => <button key={i} type="button" className="rs-psu" aria-pressed={selected === i} onClick={() => setSelected(i)}>
                <span className="rs-fan" aria-hidden="true" /><span>PSU {i + 1}</span><span>{tr('Feed')} {feed} · {tr(failed === feed ? 'Off' : 'On')}</span>
              </button>)}
              <div className="rs-rear-io"><span>{tr('Network ports')}</span><div aria-hidden="true"><i/><i/><i/><i/></div><span>{tr('Management port')}</span><div aria-hidden="true"><i/></div></div>
            </> : <>
              <div className="rs-bays">{Array.from({length:8}, (_,i) => <button type="button" key={i} aria-pressed={selected === i} onClick={() => setSelected(i)}>
                <span className={online ? 'rs-led lit' : 'rs-led'} aria-hidden="true"/><span>{tr('Bay')} {i + 1}</span>
              </button>)}</div>
              <div className="rs-front-status"><span className={online ? 'rs-led lit' : 'rs-led'} aria-hidden="true"/>{tr(online ? 'Online' : 'Offline')}</div>
            </>}
          </div>
        </div>
        <p>{rear ? tr('Rear panel · power supplies and connections') : tr('Front panel · eight hot-swap drive bays')}</p>
      </div>
    </div>
    <aside className="hw-inspector">
      <h3>{tr('Keep the server online')}</h3>
      <p>{tr('Inspect the redundant power supplies, test a feed failure, and verify service stays online.')}</p>
      <div className="hw-readout" role="status">
        <b>{tr(online ? 'Server online' : 'Server offline')}</b>
        <span>{failed ? tr('Failed feed: {feed}', {feed: failed}) : tr('Both feeds available')}</span>
        {failed && separate && <span>{tr('Verified: the remaining supply keeps the server online.')}</span>}
      </div>
      {rear ? <>
        <label className="grid gap-2">PSU {selected + 1} · {tr('Power feed')}
          <select value={feeds[selected]} disabled={selected === 0} onChange={e => setSeparate(e.target.value === 'B')}>
            <option value="A">Feed A</option><option value="B">Feed B</option>
          </select>
        </label>
        {selected === 0 && <p>{tr('PSU 1 is fixed to Feed A for this exercise.')}</p>}
      </> : <><p>{tr('Drive bay {number} holds a removable storage tray.', {number:selected + 1})}</p>
        <button type="button" onClick={() => view(true)}>{tr('Inspect power supplies')}</button></>}
      <div className="hw-buttons">{['A','B'].map(feed => <button type="button" key={feed} aria-pressed={failed === feed}
        onClick={() => setFailed(feed)}>{tr('Fail feed {feed}', {feed})}</button>)}</div>
      {failed && <button type="button" onClick={() => setFailed(null)}>{tr('Restore feed')}</button>}
      <button type="button" onClick={() => { setFailed(null); setSeparate(false); view(false); }}>{tr('Reset')}</button>
    </aside>
  </section>;
}
