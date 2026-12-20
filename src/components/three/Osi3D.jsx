import React, { useState } from 'react';
import { useVizT } from '../viz/vizI18n';

const layers = [
  [7, 'Application', 'Data', 'An application sends an HTTP request.'],
  [6, 'Presentation', 'Data', 'The endpoints agree on how to encode or represent the data.'],
  [5, 'Session', 'Data', 'An application maintains the context of an ongoing exchange.'],
  [4, 'Transport', 'Segment', 'TCP adds source and destination ports and a sequence number.'],
  [3, 'Network', 'Packet', 'IP adds logical addresses for forwarding across networks.'],
  [2, 'Data link', 'Frame', 'Ethernet adds link addresses and a frame check sequence (FCS).'],
  [1, 'Physical', 'Bits', 'The interface transmits the bits as signals over the medium.'],
];

const receiveDetails = {
  1: 'The interface receives signals and reconstructs bits.',
  2: 'Ethernet checks the frame check sequence (FCS) before passing the IP packet upward.',
  3: 'IP reads the destination address and hands the transport payload to TCP.',
  4: 'TCP checks its header and delivers the ordered bytes to the application.',
  5: 'The receiving application associates the data with the ongoing exchange.',
  6: 'The receiving application interprets the data’s encoding.',
  7: 'The receiving application processes the HTTP request.',
};

export default function Osi3D() {
  const tr = useVizT();
  const [selected, setSelected] = useState(0);
  const [receiving, setReceiving] = useState(false);
  const [damaged, setDamaged] = useState(false);
  const order = receiving ? [...layers].reverse() : layers;
  const [number, name, unit, detail] = order[selected];
  const blocked = receiving && damaged && number === 2;
  const fields = number > 4 ? ['Application data'] : number === 4 ? ['TCP header', 'Application data'] :
    number === 3 ? ['IP header', 'TCP header', 'Application data'] :
    number === 2 ? ['Ethernet header', 'IP header', 'TCP header', 'Application data', 'FCS'] : ['Bits on the link'];

  return <section className="mb-5 grid overflow-hidden rounded-2xl border border-slate-300 bg-[#eef2ef] text-[#20292b] md:grid-cols-[1fr_1.2fr]" aria-label={tr('OSI model')}>
    <div className="grid gap-2 p-4">
      {order.map(([level, title, pdu], index) => (
        <button key={level} type="button" aria-pressed={index === selected} disabled={receiving && damaged && level > 2} onClick={() => setSelected(index)}
          className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 rounded-md border border-slate-300 bg-white px-3 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 aria-pressed:border-[#184e69] aria-pressed:bg-[#184e69] aria-pressed:text-white">
          <span className="font-mono">{level}</span><strong>{tr(title)}</strong><span>{tr(pdu)}</span>
        </button>
      ))}
    </div>
    <div className="flex flex-col gap-4 border-t border-slate-300 bg-white p-5 md:border-l md:border-t-0">
      <div className="flex flex-wrap gap-2" role="group" aria-label={tr('Traffic direction')}>
        {[false, true].map(reverse => <button key={String(reverse)} type="button" aria-pressed={receiving === reverse}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm aria-pressed:bg-[#184e69] aria-pressed:text-white"
          onClick={() => { setReceiving(reverse); setSelected(0); }}>
          {tr(reverse ? 'Receive · decapsulation' : 'Send · encapsulation')}
        </button>)}
      </div>
      {receiving && <label className="grid gap-1 text-sm">{tr('Incoming frame')}
        <select className="rounded-md border border-slate-300 p-2" value={damaged ? 'damaged' : 'valid'}
          onChange={event => { setDamaged(event.target.value === 'damaged'); setSelected(0); }}>
          <option value="valid">{tr('Valid frame')}</option>
          <option value="damaged">{tr('Damaged frame')}</option>
        </select>
      </label>}
      <div aria-live="polite">
        <h3 className="text-lg font-semibold">{number} · {tr(name)}</h3>
        <p className="mt-1 text-sm">{tr(receiving ? receiveDetails[number] : detail)}</p>
        {blocked && <p className="mt-2 rounded-md bg-red-100 p-2 text-sm font-semibold text-red-900">{tr('Frame dropped at Layer 2. The IP layer never receives it.')}</p>}
      </div>
      <div className="flex flex-wrap gap-1" aria-label={tr('Protocol data unit')}>
        {fields.map(field => <span key={field} className="rounded border border-[#aabeb8] bg-[#edf5f1] px-2 py-2 text-xs font-semibold">{tr(field)}</span>)}
      </div>
      <button type="button" disabled={blocked || selected === order.length - 1} onClick={() => setSelected(selected + 1)}
        className="self-start rounded-md border border-slate-300 px-3 py-2 text-sm disabled:opacity-50">{tr('Next layer')}</button>
    </div>
  </section>;
}
