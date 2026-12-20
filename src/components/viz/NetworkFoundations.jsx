import React, { useState } from 'react';
import { createRoutingTable, matchesPrefix, selectRoute } from '@/lib/networkRouter';
import { channelsOverlap } from '@/lib/accessPoint';
import { createFirewall, evaluatePacket } from '@/lib/ngfw';
import { AccessPointFace, NetworkDeviceFace } from './NetworkDeviceFace';
import { useVizT } from './vizI18n';

const branchIp = '172.16.1.10';
const routerPorts = [
  { id: 'Gi0/0', label: 'LAN' },
  { id: 'Gi0/1', label: 'WAN' },
  { id: 'Gi0/3', label: 'Branch' },
];
const firewallPorts = [
  { id: 'WAN', label: 'Outside' },
  { id: 'DMZ', label: 'Web server' },
  { id: 'MGMT', label: 'Management' },
];

function Task({ title, prompt, children }) {
  const tr = useVizT();
  return <section className="mb-4 space-y-3 rounded-xl border border-[#c0cec9] bg-[#f3f6f4] p-4 text-[#20322e]" aria-label={tr(title)}>
    <h3 className="text-lg font-bold">{tr(title)}</h3>
    <p className="text-sm">{tr(prompt)}</p>
    {children}
  </section>;
}

const buttonStyle = 'min-h-11 rounded-md bg-[#184e69] px-3 py-2 text-sm font-semibold text-white';
const selectStyle = 'min-h-11 rounded-md border border-slate-400 bg-white px-3 py-2 font-mono text-sm';

export function RouterFoundations() {
  const tr = useVizT();
  const [prediction, setPrediction] = useState('0.0.0.0/0');
  const [checked, setChecked] = useState(false);
  const routes = createRoutingTable().filter(route => !route.floating && matchesPrefix(branchIp, route.destination));
  const winner = selectRoute(routes, branchIp);
  return <Task title="Route a packet to the branch" prompt="Both prefixes match the destination. Predict which one the router uses, then send the packet.">
    <NetworkDeviceFace kind="Enterprise router" ports={routerPorts}
      indicators={checked && winner ? {[winner.interface]:"Forwarding"} : {}} />
    <p className="font-mono text-sm">{tr('Destination')} {branchIp}</p>
    <ul className="grid gap-2 sm:grid-cols-2">
      {routes.map(route => <li key={route.destination} className={'rounded-md border p-2 font-mono text-sm ' +
        (checked && route === winner ? 'border-emerald-700 bg-emerald-100' : 'border-slate-300 bg-white')}>
        <span>{route.destination} → {route.interface}</span>
        {checked && route === winner && <strong className="block font-sans">{tr('Selected route')}</strong>}
      </li>)}
    </ul>
    <div className="flex flex-wrap items-end gap-2">
      <label className="grid gap-1 text-sm">{tr('Predict the matching route')}
        <select className={selectStyle} value={prediction} onChange={e => { setPrediction(e.target.value); setChecked(false); }}>
          {routes.map(route => <option key={route.destination}>{route.destination}</option>)}
        </select>
      </label>
      <button type="button" className={buttonStyle} onClick={() => setChecked(true)}>{tr('Send packet')}</button>
    </div>
    {checked && winner && <p role="status" className="text-sm">
      <b>{tr(prediction === winner.destination ? 'Prediction confirmed.' : 'Compare the prefix lengths.')}</b>{' '}
      {tr('{prefix} is more specific than the default route. The packet leaves through {port}.', {prefix:winner.destination,port:winner.interface})}
    </p>}
  </Task>;
}

export function AccessPointFoundations() {
  const tr = useVizT();
  const [channel, setChannel] = useState(2);
  const overlap = channelsOverlap(1, channel, '2.4 GHz');
  return <Task title="Give the two access points room" prompt="The neighboring access point stays on channel 1. Change the local channel to remove overlap in this simplified 2.4 GHz model.">
    <AccessPointFace channel={channel} overlap={overlap} />
    <div className="relative h-24 rounded-lg border border-slate-300 bg-white" aria-hidden="true">
      <span className="absolute left-[5%] top-2 h-7 w-[30%] rounded-full bg-sky-200 px-3 text-sm font-semibold">AP 1</span>
      <span className={'absolute top-7 h-7 w-[30%] rounded-full px-3 text-sm font-semibold ' + (overlap ? 'bg-amber-300/80' : 'bg-emerald-200')}
        style={{left: (5 + (channel-1)*6)+'%'}}>AP 2</span>
      <div className="absolute inset-x-[20%] bottom-1 flex justify-between font-mono text-xs">
        {Array.from({length:11},(_,i)=><span key={i}>{i+1}</span>)}
      </div>
    </div>
    <label className="grid w-fit gap-1 text-sm">{tr('Local channel')}
      <select className={selectStyle} value={channel} onChange={e=>setChannel(Number(e.target.value))}>
        {[1,2,6].map(n=><option key={n}>{n}</option>)}
      </select>
    </label>
    <p role="status" className="text-sm">{tr('Neighbor: channel 1. Local: channel {channel}.', {channel})}{' '}
      <b>{tr(overlap ? 'The channel footprints overlap.' : 'The channel footprints are separate.')}</b>
    </p>
  </Task>;
}

const https = { src:'192.0.2.10', dst:'10.0.2.10', srcZone:'outside', dstZone:'dmz', app:'HTTPS', port:443 };
const admin = { ...https, app:'SSH', port:22 };

function checkInbound(allowHttps) {
  const firewall = createFirewall();
  firewall.rules = firewall.rules.filter(rule => rule.id !== 'r4' || allowHttps);
  const web = evaluatePacket(firewall, https);
  const management = evaluatePacket(firewall, admin);
  const reply = evaluatePacket(firewall, { ...https, src:https.dst, dst:https.src, srcZone:'dmz', dstZone:'outside', return:true });
  return {web,management,reply};
}

export function FirewallFoundations() {
  const tr = useVizT();
  const [enabled, setEnabled] = useState(false);
  const [results, setResults] = useState(null);
  return <Task title="Publish the website and keep administration private" prompt="Test ordinary HTTPS and administration traffic from outside. Enable only the website rule, then compare both results and the HTTPS reply.">
    <NetworkDeviceFace kind="Firewall appliance" ports={firewallPorts}
      indicators={results?.web.verdict === 'allow' ? {DMZ:'Allowed'} : {}}
      display={results ? tr(results.web.verdict === 'allow' ? 'HTTPS allowed · SSH blocked' : 'HTTPS and SSH blocked') : null} />
    <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
      <input type="checkbox" checked={enabled} onChange={e=>{ setEnabled(e.target.checked); setResults(null); }} />
      {tr('Allow inbound HTTPS to the web server (TCP 443)')}
    </label>
    <button type="button" className={buttonStyle} onClick={()=>setResults(checkInbound(enabled))}>{tr('Run connection checks')}</button>
    {results && <div role="status" className="space-y-2 text-sm">
      <p><strong>HTTPS (443)</strong> · {tr(results.web.verdict === 'allow' ? 'Allowed by the website rule.' : 'Denied: no matching allow rule.')}</p>
      <p><strong>SSH (22)</strong> · {tr(results.management.verdict === 'deny' ? 'Denied: no matching allow rule.' : 'Allowed')}</p>
      <p><strong>{tr('HTTPS reply')}</strong> · {tr(results.reply.verdict === 'allow' ? 'Allowed by the open HTTPS session.' : 'Denied: no open HTTPS session.')}</p>
    </div>}
  </Task>;
}
