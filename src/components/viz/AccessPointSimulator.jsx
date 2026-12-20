import React, { useEffect, useRef, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, Wifi } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  AP_POWER_W,
  STANDARDS,
  standardById,
  standardsForBand,
  channelsForBand,
  DEFAULT_NEIGHBOURS,
  interferencePercent,
  planSelfInterference,
  planInterference,
  planThroughputMbps,
  formatRate,
  signalDbm,
  signalQuality,
  effectiveThroughputMbps,
  associateClient,
  SECURITY,
  securityById,
  evilTwinRisk,
  evilTwinResult,
  authenticate8021X,
  EAP_METHODS,
  POE,
  poeById,
  poeSufficient,
  apConfigText,
} from '@/lib/accessPoint';

const AP_DEFS = [
  { id: 'AP-1', label: 'AP-1 · Lobby', pos: 0 },
  { id: 'AP-2', label: 'AP-2 · Conference', pos: 25 },
  { id: 'AP-3', label: 'AP-3 · Far wing', pos: 45 },
];

const CLIENT_DEFS = [
  { id: 'Laptop-A', pos: 4 },
  { id: 'Phone-B', pos: 12 },
  { id: 'Tablet-C', pos: 20 },
  { id: 'Laptop-D', pos: 28 },
  { id: 'Phone-E', pos: 38 },
];

const DEFAULT_CHANNELS = {
  '2.4 GHz': { 'AP-1': 1, 'AP-2': 6, 'AP-3': 11 },
  '5 GHz': { 'AP-1': 36, 'AP-2': 44, 'AP-3': 149 },
  '6 GHz': { 'AP-1': 1, 'AP-2': 37, 'AP-3': 101 },
};

const MAX_EVENTS = 6;
const SSID = 'R2C-WiFi';

function freshState() {
  return {
    band: '2.4 GHz',
    standardId: 'g',
    channels: { ...DEFAULT_CHANNELS['2.4 GHz'] },
    securityId: 'wpa3',
    ssidBroadcast: true,
    legacyB: false,
    poeId: 'at',
    clientPos: Object.fromEntries(CLIENT_DEFS.map((c) => [c.id, c.pos])),
    twin: null,
    authResult: null,
    events: [],
    roams: 0,
    elapsed: 0,
    nextId: 1,
  };
}

const QUALITY_COLOR = {
  Excellent: '#16A34A',
  Good: '#65A30D',
  Fair: '#D97706',
  Poor: '#DC2626',
  'No signal': '#9CA3AF',
};

export default function AccessPointSimulator() {
  const tr = useVizT();
  const trRef = useRef(tr);
  trRef.current = tr;
  const [sim, setSim] = useState(freshState);
  const [paused, setPaused] = useState(false);
  const [eapMethod, setEapMethod] = useState('EAP-TLS');
  const [username, setUsername] = useState('spencer');
  const [revealed, setRevealed] = useState({});
  const [view, setView] = useState('floor');
  const [selectedAp, setSelectedAp] = useState('AP-1');
  const [, setVersion] = useState(0);
  const prevAssocRef = useRef(null);

  const bump = () => setVersion((v) => v + 1);

  const patch = (p) => setSim((prev) => ({ ...prev, ...p }));

  const logEvent = (text) => {
    setSim((prev) => ({
      ...prev,
      events: [{ id: prev.nextId, time: new Date().toLocaleTimeString(), text }, ...prev.events].slice(0, MAX_EVENTS),
      nextId: prev.nextId + 1,
    }));
  };

  const { band, standardId, channels, securityId, ssidBroadcast, legacyB, poeId, clientPos, twin, authResult } = sim;
  const poeOk = poeSufficient(poeId);
  const standard = standardById(standardId);
  const security = securityById(securityId);
  const channelList = [channels['AP-1'], channels['AP-2'], channels['AP-3']];
  const planInterf = planInterference(channelList, band);
  const planRate = planThroughputMbps({ standardId, band, channels: channelList, legacyB, poeOk });
  const risk = evilTwinRisk(securityId);

  // Per-client association: strongest AP at or above -75 dBm; the client decides.
  const clients = CLIENT_DEFS.map((client) => {
    const pos = clientPos[client.id];
    const rssiByAp = {};
    for (const ap of AP_DEFS) rssiByAp[ap.id] = signalDbm(Math.abs(pos - ap.pos), band);
    const apId = associateClient(rssiByAp);
    const ap = AP_DEFS.find((a) => a.id === apId);
    const dist = ap ? Math.abs(pos - ap.pos) : null;
    const rate = ap
      ? effectiveThroughputMbps({
        standardId, band, channel: channels[ap.id], distanceM: dist, legacyB, poeOk, planChannels: channelList,
      })
      : 0;
    return { ...client, pos, rssiByAp, apId, dbm: ap ? rssiByAp[ap.id] : null, dist, rate };
  });
  const associated = clients.filter((c) => c.apId);
  const stolenIds = twin && twin.stolen > 0 ? associated.slice(0, twin.stolen).map((c) => c.id) : [];
  const connected = associated.filter((c) => !stolenIds.includes(c.id));
  const avgRate = connected.length === 0 ? 0 : Math.round(connected.reduce((s, c) => s + c.rate, 0) / connected.length);
  const avgDbm = connected.length === 0 ? null : Math.round(connected.reduce((s, c) => s + c.dbm, 0) / connected.length);
  const worstInterference = Math.max(...AP_DEFS.map((ap, i) => Math.min(
    100,
    interferencePercent(channels[ap.id], band) + planSelfInterference(i, channelList, band),
  )));
  const assocSig = clients.map((c) => `${c.id}:${c.apId || '-'}`).join(',');

  // Roaming: log it when a client's association changes (not on first paint).
  useEffect(() => {
    if (prevAssocRef.current === null) {
      prevAssocRef.current = assocSig;
      return;
    }
    if (prevAssocRef.current === assocSig) return;
    const prevMap = Object.fromEntries(prevAssocRef.current.split(',').map((p) => p.split(':')));
    prevAssocRef.current = assocSig;
    for (const c of clients) {
      const before = prevMap[c.id];
      const after = c.apId || '-';
      if (before && before !== '-' && after !== '-' && before !== after) {
        setSim((prev) => ({
          ...prev,
          roams: prev.roams + 1,
          events: [{ id: prev.nextId, time: new Date().toLocaleTimeString(), text: trRef.current('{client} roamed {before} → {after} (signal {dbm} dBm) — the client decided.', { client: c.id, before, after, dbm: c.dbm }) }, ...prev.events].slice(0, MAX_EVENTS),
          nextId: prev.nextId + 1,
        }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assocSig]);

  // Uptime clock; paused stops it. Metrics stay pure functions of the settings.
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setSim((prev) => ({ ...prev, elapsed: prev.elapsed + 1 }));
    }, 1000);
    return () => clearInterval(timer);
  }, [paused]);

  // Lib 802.1X reasons bake the username/method in; rebuild them translated.
  const localizeAuthReason = (reason) => {
    const tls = /^EAP-TLS certificate for (.+) validated by RADIUS — client is on the network\.$/.exec(reason);
    if (tls) return tr('EAP-TLS certificate for {user} validated by RADIUS — client is on the network.', { user: tls[1] });
    const peap = /^PEAP tunneled credentials for (.+) accepted by RADIUS — client is on the network\.$/.exec(reason);
    if (peap) return tr('PEAP tunneled credentials for {user} accepted by RADIUS — client is on the network.', { user: peap[1] });
    const unknown = /^Unknown EAP method (.+) — RADIUS cannot validate it\.$/.exec(reason);
    if (unknown) return tr('Unknown EAP method {method} — RADIUS cannot validate it.', { method: unknown[1] });
    return tr(reason);
  };

  const changeBand = (nextBand) => {
    const nextChannels = { ...DEFAULT_CHANNELS[nextBand] };
    const available = standardsForBand(nextBand);
    const nextStandard = available.some((s) => s.id === standardId) ? standardId : available[0].id;
    patch({ band: nextBand, channels: nextChannels, standardId: nextStandard });
  };

  const changeChannel = (apId, value) => {
    const channel = Number(value);
    setSim((prev) => ({ ...prev, channels: { ...prev.channels, [apId]: channel } }));
  };

  const runEvilTwin = () => {
    const result = evilTwinResult(securityId, associated.length);
    patch({ twin: { ...result, securityId } });
    logEvent(result.blocked
      ? tr('Evil-twin attack BLOCKED — {note}', { note: tr(result.note) })
      : result.stolen === 1
        ? tr('Evil twin stole {n} client ({security}). {note}', { n: result.stolen, security: tr(security.label), note: tr(result.note) })
        : tr('Evil twin stole {n} clients ({security}). {note}', { n: result.stolen, security: tr(security.label), note: tr(result.note) }));
    bump();
  };

  const endTwin = () => {
    patch({ twin: null });
    logEvent(tr('Rogue AP shut down — stolen clients reassociated.'));
    bump();
  };

  const runAuth = () => {
    const result = authenticate8021X({ securityId, eapMethod, username });
    patch({ authResult: result });
    logEvent(tr('802.1X {method} for {user}: {result} — {reason}', { method: eapMethod, user: username || tr('(no identity)'), result: result.result, reason: localizeAuthReason(result.reason) }));
    bump();
  };

  const reset = () => {
    setSim(freshState());
    setPaused(false);
    prevAssocRef.current = null;
    bump();
  };

  const metric = (label, value, tone) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{label}</p>
      <p className={`mt-0.5 text-base font-bold tabular-nums ${tone || 'text-ink-1'}`}>{value}</p>
    </div>
  );

  const toggleReveal = (key) => setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));

  const checkYourself = [
    {
      q: 'On 2.4 GHz, why are only channels 1, 6 and 11 non-overlapping?',
      a: 'Each 2.4 GHz channel is about 22 MHz wide and channels sit 5 MHz apart, so two channels need a gap of 5 to clear each other. 1, 6 and 11 are the only three with that gap — any other pair overlaps and shares airtime.',
    },
    {
      q: 'You hide the SSID. Is the network now secure?',
      a: 'No. The name still appears in probe requests and association frames, so anyone listening sees it in seconds. Hidden is not security — use WPA3 (and 802.1X on enterprise networks).',
    },
    {
      q: 'WEP, WPA2 and WPA3 — what actually broke, and what replaced it?',
      a: 'WEP’s RC4 key scheduling leaks the key through weak IVs, so it falls in seconds. WPA patched it with TKIP but stayed weak. WPA2 uses AES-CCMP and WPA3 uses SAE — those are the standards, and WPA3-Enterprise adds 802.1X certificate validation.',
    },
    {
      q: 'Two APs share one SSID. Who decides when a client roams, and what triggers it?',
      a: 'The client decides, on signal strength: when its AP’s RSSI drops and a neighbouring AP is stronger, it reassociates. The APs only advertise the SSID — they cannot force the move. A controller can coordinate the handoff; autonomous APs cannot.',
    },
  ];

  const apStatusColor = !poeOk ? '#DC2626' : ['open', 'wep'].includes(securityId) ? '#D97706' : '#16A34A';
  const apStatusLabel = !poeOk ? 'under-powered' : ['open', 'wep'].includes(securityId) ? 'insecure' : 'healthy';

  // Floor-plan geometry: corridor 0–50 m maps to x 40–600; APs on the ceiling (y=52), clients below (y=180).
  const xFor = (pos) => 40 + (pos / 50) * 560;
  const selectedApIndex = AP_DEFS.findIndex((ap) => ap.id === selectedAp);
  const selectedInterference = Math.min(100, interferencePercent(channels[selectedAp], band) + planSelfInterference(selectedApIndex, channelList, band));
  const selectedClients = connected.filter((c) => c.apId === selectedAp).length;

  // Workbench shell (42U benchmark): hero floor plan / ceiling AP first in
  // the DOM, then the inspector task card + controls, then depth (clients,
  // floor APs, survey, collapsed log/config). Desktop pins the stage left
  // and a 340px inspector right; mobile stacks object, mission, depth.
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1">
          {/* Middle: counters, floor plan, clients */}
          <div className="min-w-0">
            {twin && !twin.blocked && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/5 p-3" role="alert">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-700" />
                <p className="text-[13px] leading-snug text-red-700">
                  <strong>{tr('Evil twin active.')}</strong> {twin.stolen === 1 ? tr('{n} client joined the rogue AP.', { n: twin.stolen }) : tr('{n} clients joined the rogue AP.', { n: twin.stolen })} {tr(twin.note)}
                </p>
              </div>
            )}
            {twin && twin.blocked && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-3" role="status">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-700" />
                <p className="text-[13px] leading-snug text-emerald-700">
                  <strong>{tr('Evil twin blocked.')}</strong> {tr(twin.note)}
                </p>
              </div>
            )}
            {!poeOk && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/5 p-3" role="alert">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-700" />
                <p className="text-[13px] leading-snug text-red-700">
                  <strong>{tr('Under-powered AP.')}</strong> {tr('{poe} delivers {watts} W; this 4x4 AP needs {w} W — the radio is degraded and throughput is halved.', { poe: poeById(poeId)?.label, watts: poeById(poeId)?.watts, w: AP_POWER_W })}
                </p>
              </div>
            )}
            <div className="grid grid-cols-3 gap-2">
              {metric(tr('Connected'), `${connected.length} / ${CLIENT_DEFS.length}`)}
              {metric(tr('Avg throughput'), formatRate(avgRate))}
              {metric(tr('Avg signal'), avgDbm === null ? '—' : `${avgDbm} dBm`)}
            </div>
            {/* Derived metrics, directly */}
            <div className="mt-2 grid grid-cols-3 gap-2">
              {metric(tr('Interference'), `${worstInterference}%`, worstInterference >= 60 ? 'text-red-700' : worstInterference >= 30 ? 'text-amber-700' : 'text-ink-1')}
              {metric(tr('Evil-twin risk'), tr(risk), risk === 'Blocked' ? 'text-emerald-700' : risk === 'Critical' ? 'text-red-700' : 'text-amber-700')}
              {metric(tr('Roams'), sim.roams)}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{view === 'ceiling' ? tr('Ceiling AP — 4x4 MIMO') : tr('Floor plan — 50 m corridor')}</p>
              <div className="flex gap-1.5" role="group" aria-label={tr('Access point view')}>
                {[['floor', 'Floor plan'], ['ceiling', 'Ceiling']].map(([v, label]) => (
                  <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`min-h-11 rounded-lg px-3 py-1.5 text-[13px] font-semibold ${view === v ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>{tr(label)}</button>
                ))}
              </div>
            </div>

            {view === 'ceiling' ? (
            <div className="mt-2 rounded-xl border border-black/10 glass-1 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Ceiling AP — 4x4 MIMO')}</p>
                <Wifi size={14} className="text-ink-3" />
              </div>
              <svg viewBox="0 0 240 150" className="mt-1 w-full" role="img" aria-label={tr('Ceiling-mounted wireless access point with status ring and PoE uplink')}>
                {/* PoE uplink cable to the ceiling */}
                <line x1="120" y1="0" x2="120" y2="34" stroke="#5B6472" strokeWidth="3" />
                <rect x="104" y="30" width="32" height="12" rx="3" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                <text x="146" y="40" fontSize="9" fill="#5B6472">{tr('PoE uplink · {poe}', { poe: poeById(poeId)?.label })}</text>
                {/* Radiating signal arcs */}
                {[52, 68, 84].map((r, i) => (
                  <path key={r} d={`M ${120 - r} 118 A ${r} ${r} 0 0 1 ${120 + r} 118`} fill="none" stroke={apStatusColor} strokeWidth="2" opacity={0.9 - i * 0.25} strokeDasharray={i === 2 ? '3 4' : undefined} />
                ))}
                {/* AP disc */}
                <ellipse cx="120" cy="96" rx="62" ry="22" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                <ellipse cx="120" cy="96" rx="46" ry="15" fill="none" stroke={apStatusColor} strokeWidth="3" />
                <circle cx="120" cy="96" r="5" fill={apStatusColor} />
                {/* 4x4 MIMO antenna ticks */}
                {[86, 108, 132, 154].map((x) => (
                  <line key={x} x1={x} y1="80" x2={x} y2="74" stroke="#5B6472" strokeWidth="2" />
                ))}
                <text x="120" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">
                  {SSID} · {standard?.label} · {band} · {tr(apStatusLabel)}
                </text>
              </svg>
              <p className="mt-1 text-[11px] leading-snug text-ink-3">
                {tr('Status ring {status}; 4x4 MIMO; powered over the Ethernet uplink — no power brick.', { status: tr(apStatusLabel) })}
              </p>
            </div>

            ) : (
            <div className="mt-2 rounded-xl border border-black/10 glass-1 p-3">
              <div className="mb-1 flex items-baseline justify-between gap-2">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Floor plan — 50 m corridor')}</p>
                <p className="shrink-0 text-[11px] text-ink-3">{tr('uptime {s}s · drag to roam', { s: sim.elapsed })}</p>
              </div>
              <svg viewBox="0 0 640 205" className="w-full" role="img" aria-label={tr('Floor plan: three access points along a 50 metre corridor with five clients')}>
                {/* Corridor */}
                <rect x="30" y="24" width="580" height="160" rx="12" fill="#FFFFFF" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />
                <line x1="30" y1="104" x2="610" y2="104" stroke="rgba(0,0,0,0.08)" strokeWidth="1" strokeDasharray="6 5" />
                <text x="40" y="40" fontSize="10" fill="#5B6472">{tr('ceiling — APs')}</text>
                <text x="40" y="178" fontSize="10" fill="#5B6472">{tr('floor — clients (drag the sliders below to move them)')}</text>
                {/* Client → AP links */}
                {clients.filter((c) => c.apId && !stolenIds.includes(c.id)).map((c) => {
                  const ap = AP_DEFS.find((a) => a.id === c.apId);
                  return (
                    <line key={`link-${c.id}`} x1={xFor(c.pos)} y1="136" x2={xFor(ap.pos)} y2="64" stroke={QUALITY_COLOR[signalQuality(c.dbm)]} strokeWidth="1.5" strokeDasharray="4 3" />
                  );
                })}
                {/* APs */}
                {AP_DEFS.map((ap) => {
                  const x = xFor(ap.pos);
                  const clientsHere = connected.filter((c) => c.apId === ap.id).length;
                  return (
                    <g key={ap.id} onClick={() => setSelectedAp(ap.id)} className="cursor-pointer" role="button" aria-label={tr('Inspect {id}', { id: ap.id })}>
                      {selectedAp === ap.id && <circle cx={x} cy="58" r="30" fill="none" stroke="#38BDF8" strokeWidth="2.5" />}
                      <circle cx={x} cy="58" r="24" fill="none" stroke={apStatusColor} strokeWidth="1.5" opacity="0.35" />
                      <circle cx={x} cy="58" r="15" fill="none" stroke={apStatusColor} strokeWidth="1.5" opacity="0.6" />
                      <circle cx={x} cy="58" r="8" fill="#FFFFFF" stroke={apStatusColor} strokeWidth="2" />
                      <circle cx={x} cy="58" r="3" fill={apStatusColor} />
                      <text x={x} y="86" textAnchor="middle" fontSize="11" fontWeight="800" fill="#111827">{ap.id}</text>
                      <text x={x} y="99" textAnchor="middle" fontSize="9" fill="#5B6472">{clientsHere === 1 ? tr('ch {ch} · {n} client', { ch: channels[ap.id], n: clientsHere }) : tr('ch {ch} · {n} clients', { ch: channels[ap.id], n: clientsHere })}</text>
                    </g>
                  );
                })}
                {/* Clients */}
                {clients.map((c) => {
                  const x = xFor(c.pos);
                  const stolen = stolenIds.includes(c.id);
                  const color = stolen ? '#DC2626' : c.apId ? QUALITY_COLOR[signalQuality(c.dbm)] : '#9CA3AF';
                  return (
                    <g key={c.id}>
                      <rect x={x - 34} y="136" width="68" height="28" rx="7" fill="#FFFFFF" stroke={color} strokeWidth="1.5" />
                      <text x={x} y="149" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">{c.id}</text>
                      <text x={x} y="160" textAnchor="middle" fontSize="9" fill={color}>
                        {stolen ? tr('stolen by twin') : c.apId ? `${c.apId} · ${c.dbm} dBm` : tr('no signal')}
                      </text>
                      <circle cx={x} cy="136" r="4" fill={color} stroke="#FFFFFF" strokeWidth="1.5" />
                    </g>
                  );
                })}
              </svg>
            </div>

            )}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          {/* Inspector task card: mission, live readout, one contextual action. */}
          <aside aria-label={tr('Wireless access point')} className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('Access point mission')} · {tr('Wireless access point')}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Plan clean channels, keep every client roaming')}</h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Pick channels away from the neighbours, watch five clients associate and roam on signal strength, then attack your own network — and stop the twin.')}</p>
            <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
              {tr('{ap} on channel {ch}: {interf}% interference, {n} client(s) associated. Plan {channels} at {plan}% interference, {connected} of 5 clients connected.', { ap: selectedAp, ch: channels[selectedAp], interf: selectedInterference, n: selectedClients, channels: channelList.join(' · '), plan: planInterf, connected: connected.length })}
            </p>
            <label className="mt-2 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Selected access point')}</span>
              <select value={selectedAp} onChange={(e) => setSelectedAp(e.target.value)} aria-label={tr('Selected access point')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                {AP_DEFS.map((ap) => <option key={ap.id} value={ap.id}>{tr(ap.label)} · {tr('ch {ch}', { ch: channels[ap.id] })}</option>)}
              </select>
            </label>
            {twin ? (
              <button type="button" onClick={endTwin} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('End evil-twin attack')}</button>
            ) : !poeOk ? (
              <button type="button" onClick={() => patch({ poeId: 'at' })} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Restore PoE+ power')}</button>
            ) : planInterf > 0 ? (
              <button type="button" onClick={() => patch({ channels: { ...DEFAULT_CHANNELS[band] } })} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Restore the clean channel plan')}</button>
            ) : ['open', 'wep', 'wpa'].includes(securityId) ? (
              <button type="button" onClick={() => patch({ securityId: 'wpa3', twin: null, authResult: null })} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Switch to WPA3')}</button>
            ) : (
              <button type="button" onClick={runEvilTwin} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Run evil-twin attack')}</button>
            )}
          </aside>

          {/* Left rail: band, standard, channel plan, security, PoE, drills */}
          <div className="rounded-xl glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Band & standard')}</p>
            <div className="mt-2 flex overflow-hidden rounded-lg border border-black/10" role="group" aria-label={tr('Band')}>
              {['2.4 GHz', '5 GHz', '6 GHz'].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => changeBand(b)}
                  aria-pressed={band === b}
                  className={`min-h-11 flex-1 px-1 py-1.5 text-[13px] font-semibold ${band === b ? 'glass-btn rounded-none' : 'glass-1 text-ink-2'}`}
                >
                  {b}
                </button>
              ))}
            </div>
            <label className="mt-2 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Standard')}</span>
              <select
                value={standardId}
                onChange={(e) => patch({ standardId: e.target.value })}
                aria-label={tr('Wi-Fi standard')}
                className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
              >
                {standardsForBand(band).map((s) => (
                  <option key={s.id} value={s.id}>{s.label}{s.wifi ? ` (${s.wifi})` : ''} — {formatRate(s.maxMbps)}</option>
                ))}
              </select>
            </label>
            <p className="mt-1 text-xs leading-snug text-ink-2">{standard ? tr(standard.blurb) : ''}</p>

            <div className="mt-3 border-t border-black/10 pt-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Channel plan — 3 floor APs')}</p>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {AP_DEFS.map((ap) => (
                  <label key={ap.id} className="block">
                    <span className="block text-center text-[12px] font-semibold text-ink-1">{ap.id}</span>
                    <select
                      value={channels[ap.id]}
                      onChange={(e) => changeChannel(ap.id, e.target.value)}
                      aria-label={tr('{id} channel', { id: ap.id })}
                      title={tr('{label} channel', { label: tr(ap.label) })}
                      className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-1 py-1 text-center text-[13px] font-semibold text-ink-1"
                    >
                      {channelsForBand(band).map((ch) => (
                        <option key={ch} value={ch}>{ch}</option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
              <p className="mt-2 text-[13px] font-semibold text-ink-1">
                {tr('Plan {channels} — {interf}% interference · {rate}', { channels: channelList.join(' · '), interf: planInterf, rate: formatRate(planRate) })}
              </p>
              <p className="text-xs leading-snug text-ink-2">
                {planInterf === 0
                  ? tr('Clean plan — no AP shares airtime with another.')
                  : tr('Overlapping channels share airtime — move the APs apart.')}
              </p>
            </div>

            <div className="mt-3 border-t border-black/10 pt-3">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Security')}</span>
                <select
                  value={securityId}
                  onChange={(e) => patch({ securityId: e.target.value, twin: null, authResult: null })}
                  aria-label={tr('Security mode')}
                  className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                >
                  {SECURITY.map((s) => (
                    <option key={s.id} value={s.id}>{tr(s.label)} — {tr(s.verdict)}</option>
                  ))}
                </select>
              </label>
              <p className="mt-1 text-xs leading-snug text-ink-2">{security ? tr(security.crackNote) : ''}</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => patch({ ssidBroadcast: !ssidBroadcast })}
                  aria-pressed={ssidBroadcast}
                  className={`min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold leading-tight ${ssidBroadcast ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}
                >
                  {tr('SSID broadcast')} {ssidBroadcast ? tr('on') : tr('OFF')}
                </button>
                <button
                  type="button"
                  onClick={() => patch({ legacyB: !legacyB })}
                  aria-pressed={legacyB}
                  title={tr('A legacy 802.11b client forces protection mode and caps the whole cell at 11 Mbps.')}
                  className={`min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold leading-tight ${legacyB ? 'bg-amber-500/15 text-amber-700' : 'border border-black/10 glass-1 text-ink-2'}`}
                >
                  {tr('Legacy 802.11b')} {legacyB ? tr('ON — 11 Mbps cap') : tr('off')}
                </button>
              </div>
              {!ssidBroadcast && (
                <p className="mt-1.5 text-xs leading-snug text-amber-700">{tr('Hidden SSID is NOT security — the name still shows in probe frames.')}</p>
              )}
              {legacyB && (
                <p className="mt-1.5 text-xs leading-snug text-amber-700">{tr('One 802.11b client drags the whole cell to 11 Mbps.')}</p>
              )}
            </div>

            <div className="mt-3 border-t border-black/10 pt-3">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('PoE power — AP draws {w} W', { w: AP_POWER_W })}</span>
                <select
                  value={poeId}
                  onChange={(e) => patch({ poeId: e.target.value })}
                  aria-label={tr('PoE power')}
                  className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                >
                  {POE.map((p) => (
                    <option key={p.id} value={p.id}>{p.label} — {p.watts} W</option>
                  ))}
                </select>
              </label>
              {!poeOk && (
                <p className="mt-1.5 text-xs leading-snug text-red-700">
                  {tr('{poe} ({watts} W) cannot feed a {w} W AP — radio degraded, throughput halved.', { poe: poeById(poeId)?.label, watts: poeById(poeId)?.watts, w: AP_POWER_W })}
                </p>
              )}
            </div>

            <div className="mt-3 border-t border-black/10 pt-3">
              <div className="grid grid-cols-2 gap-1.5">
                {twin ? (
                  <button type="button" onClick={endTwin} className="glass-btn col-span-2 min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold">
                    {tr('End evil-twin attack')}
                  </button>
                ) : (
                  <button type="button" onClick={runEvilTwin} className="col-span-2 min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                    {tr('Run evil-twin attack')}
                  </button>
                )}
                <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                  {paused ? tr('Resume') : tr('Pause')}
                </button>
                <button type="button" onClick={reset} className="min-h-11 rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                  {tr('Reset')}
                </button>
              </div>
              {securityId === 'wpa3-enterprise' && (
                <div className="mt-2 space-y-2 rounded-lg border border-black/10 p-2">
                  <p className="text-[13px] font-semibold text-ink-1">{tr('802.1X authentication')}</p>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-2">{tr('Username')}</span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      aria-label={tr('802.1X username')}
                      className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1 text-[13px] font-semibold text-ink-1"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-2">{tr('EAP method')}</span>
                    <select
                      value={eapMethod}
                      onChange={(e) => setEapMethod(e.target.value)}
                      aria-label={tr('EAP method')}
                      className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1 text-[13px] font-semibold text-ink-1"
                    >
                      {EAP_METHODS.map((m) => (
                        <option key={m.id} value={m.id}>{tr(m.label)}</option>
                      ))}
                    </select>
                  </label>
                  <button type="button" onClick={runAuth} className="glass-btn w-full rounded-lg px-2 py-1.5 text-[13px] font-semibold">
                    {tr('Authenticate client')}
                  </button>
                  {authResult && (
                    <p className={`text-xs leading-snug ${authResult.result === 'Access-Accept' ? 'text-emerald-700' : 'text-red-700'}`}>
                      <strong>{authResult.result}</strong> — {localizeAuthReason(authResult.reason)}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-2">
            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <p className="mb-1.5 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Clients — position along the corridor')}</p>
              <div className="space-y-2">
                {clients.map((c) => {
                  const stolen = stolenIds.includes(c.id);
                  return (
                    <div key={c.id} className="min-h-11 rounded-lg border border-black/10 px-2 py-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[13px] font-bold text-ink-1">{c.id} <span className="font-normal text-ink-3">— {c.pos} m</span></p>
                        <p className="text-[11px] font-semibold" style={{ color: stolen ? '#DC2626' : c.apId ? QUALITY_COLOR[signalQuality(c.dbm)] : '#9CA3AF' }}>
                          {stolen ? tr('Stolen by twin') : c.apId ? `${c.apId} · ${c.dbm} dBm · ${tr(signalQuality(c.dbm))} · ${formatRate(c.rate)}` : tr('No AP in range')}
                        </p>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="50"
                        value={c.pos}
                        onChange={(e) => {
                          const pos = Number(e.target.value);
                          setSim((prev) => ({ ...prev, clientPos: { ...prev.clientPos, [c.id]: pos } }));
                        }}
                        className="mt-0.5 min-h-11 w-full accent-[#7C3AED]"
                        aria-label={tr('{id} position', { id: c.id })}
                      />
                      <p className="text-[11px] leading-tight text-ink-3">AP-1 {c.rssiByAp['AP-1']} dBm · AP-2 {c.rssiByAp['AP-2']} dBm · AP-3 {c.rssiByAp['AP-3']} dBm</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-xl border border-black/10 glass-1 p-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Floor APs')}</p>
              <div className="mt-2 space-y-1.5">
                {AP_DEFS.map((ap, i) => {
                  const interf = Math.min(100, interferencePercent(channels[ap.id], band) + planSelfInterference(i, channelList, band));
                  const clientsHere = connected.filter((c) => c.apId === ap.id).length;
                  return (
                    <button key={ap.id} type="button" aria-pressed={selectedAp === ap.id} aria-label={tr('Inspect {id}', { id: ap.id })} onClick={() => setSelectedAp(ap.id)} className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left text-[12px] ${selectedAp === ap.id ? 'ring-2 ring-sky-400' : ''}`}>
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: interf >= 60 ? '#DC2626' : interf >= 30 ? '#D97706' : '#16A34A' }} />
                      <span className="font-bold text-ink-1">{ap.id}</span>
                      <span className="text-ink-2">{tr('ch {ch} · {band}', { ch: channels[ap.id], band })}</span>
                      <span className="ml-auto font-semibold text-ink-1">{clientsHere === 1 ? tr('{interf}% · {n} client', { interf, n: clientsHere }) : tr('{interf}% · {n} clients', { interf, n: clientsHere })}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] leading-snug text-ink-3">
                {tr('{standard} tops out at {rate}', { standard: STANDARDS.find((s) => s.id === standardId)?.label, rate: formatRate(standard?.maxMbps || 0) })}
                {legacyB ? tr(' — but the legacy 802.11b client caps the cell at 11 Mbps') : ''}.
              </p>
            </div>

            <div className="rounded-xl border border-black/10 glass-1 p-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Site survey — neighbours')}</p>
              <div className="mt-2 space-y-1.5">
                {DEFAULT_NEIGHBOURS.map((n) => (
                  <div key={n.ssid} className="text-[12px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-ink-1">{n.ssid}</span>
                      <span className="text-ink-2">{tr('ch {ch} · {band}', { ch: n.channel, band: n.band })}</span>
                    </div>
                    <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
                      <div className="h-full rounded-full bg-amber-500" style={{ width: `${n.strength}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-snug text-ink-3">
                {tr('Pick a channel away from the strong neighbours — on 2.4 GHz that means 1, 6 or 11.')}
              </p>
            </div>
          <details className="rounded-xl glass-1 p-3">
            <summary className="flex min-h-11 cursor-pointer items-center gap-1.5 text-base font-bold text-ink-1"><Activity size={15} /> {tr('Event log')}</summary>
            <div className="rounded-xl border border-black/10 glass-1 p-3 mt-2">
              {sim.events.length === 0 ? (
                <p className="text-[13px] text-ink-3">{tr('No events yet. Drag a client across the corridor, or run the evil-twin attack.')}</p>
              ) : (
                <ul className="space-y-1.5">
                  {sim.events.map((event) => (
                    <li key={event.id} className="text-[13px] text-ink-2">
                      <span className="font-mono text-[11px] text-ink-3">{event.time}</span> — {event.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </details>
          <details className="rounded-xl glass-1 p-3">
            <summary className="flex min-h-11 cursor-pointer items-center text-base font-bold text-ink-1">{tr('AP config — updates live')}</summary>
            <pre className="mt-2 max-h-64 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900]">{apConfigText({ ssid: SSID, band, channel: channels['AP-1'], standardId, securityId, ssidBroadcast, poeId })}</pre>
          </details>
        </div>
      </div>

      {/* Below the fold: the lab itself — brief, exercises, debrief. */}
      <div className="mt-8 space-y-6">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Lab brief — the wireless access point')}</summary>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">
            {tr('Three APs share one SSID down a 50 m corridor, with neighbours already on the air. Pick clean channels, watch five clients associate and roam on signal strength, then attack your own network — first with an evil twin, then with 802.1X.')}
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Objectives')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li>{tr('Read a site survey and pick a clean channel (1, 6 or 11 on 2.4 GHz).')}</li>
                <li>{tr('Plan three APs on 1 · 6 · 11 and watch plan interference fall to 0%.')}</li>
                <li>{tr('Watch clients associate to the strongest AP and roam as they move.')}</li>
                <li>{tr('Compare WEP, WPA, WPA2 and WPA3 against an evil-twin attack.')}</li>
                <li>{tr('Authenticate a client with 802.1X and size PoE for the AP.')}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Exam lens')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li><strong className="text-ink-1">{tr('802.11b/g/n/ac/ax')}</strong>{tr(' — Wi-Fi 4 (n), Wi-Fi 5 (ac, 5 GHz), Wi-Fi 6 (ax).')}</li>
                <li><strong className="text-ink-1">{tr('1, 6, 11')}</strong>{tr(' — the only non-overlapping 2.4 GHz channels; 5/6 GHz offer more room.')}</li>
                <li><strong className="text-ink-1">{tr('Hidden SSID is NOT security')}</strong>{tr(' — the name still shows in probe frames.')}</li>
                <li><strong className="text-ink-1">{tr('WEP broken, WPA weak')}</strong>{tr(' — WPA2 (AES-CCMP) and WPA3 (SAE) are the standards.')}</li>
                <li><strong className="text-ink-1">{tr('802.1X / EAP + RADIUS')}</strong>{tr(' — enterprise auth; cert validation defeats the evil twin.')}</li>
                <li><strong className="text-ink-1">{tr('Roaming')}</strong>{tr(' — same SSID, the client decides on signal strength.')}</li>
                <li><strong className="text-ink-1">{tr('PoE 802.3af/at/bt')}</strong>{tr(' — 15.4 / 30 / 60 W; this AP draws 25 W.')}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Exercises — in order')}</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-2">
            <li>
              <strong className="text-ink-1">{tr('Find a clean channel.')}</strong> {tr('AP-1 starts on channel 1 with 45% interference — the café on channel 3 sits two channels away. Move AP-1 to channel 11 (24%), or switch the whole band to 5 GHz, channel 40 (0% — the 5 GHz neighbours are elsewhere).')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Plan 1 · 6 · 11.')}</strong> {tr('The three floor APs start on 1, 6 and 11: plan interference 0%, 54 Mbps on 802.11g. Set all three to channel 6 and watch the plan hit 100% interference and 5 Mbps — then put them back.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Make a client roam.')}</strong> {tr('Drag Phone-B from 12 m toward AP-2 (25 m). It holds AP-1 until AP-2 is clearly stronger, then roams — the log records the move, and the roam counter climbs. The APs never force it; the client decides.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Break WEP, then stop the twin.')}</strong> {tr('Set security to WEP and run the evil-twin attack: 3 clients join the rogue AP, keys “cracked”. Switch to WPA3-Enterprise and run it again — blocked, because the twin has no trusted certificate.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Starve the AP.')}</strong> {tr('Set PoE to 802.3af (15.4 W): the 25 W AP’s radio degrades and throughput halves. Set 802.3at (30 W) and it recovers. Bonus: hide the SSID and confirm nothing about security changes — hidden is not security.')}
            </li>
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Debrief — what you should have seen')}</summary>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-2">
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('On 2.4 GHz the clean channels are 1, 6 and 11 — anything else overlaps a neighbour and pays for it in throughput.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('A 1 · 6 · 11 plan runs at 0% interference and the full 54 Mbps on 802.11g; three APs on one channel share airtime down to 5 Mbps.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Clients associate to the strongest AP above −75 dBm and roam when another AP wins — the decision is theirs, not the AP’s.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('The evil twin steals 3 clients on Open or WEP, 1 on WPA2-Personal — and none on WPA3-Enterprise, where certificate validation stops it cold.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('802.1X answers Access-Accept from RADIUS, never from the AP itself — and 802.3af cannot feed a 25 W AP.')}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr('Check yourself')}</h4>
          <div className="mt-2 space-y-2">
            {checkYourself.map((item, i) => (
              <div key={item.q} className="min-h-11 rounded-lg border border-black/10 p-3">
                <p className="text-sm font-semibold text-ink-1">{tr(item.q)}</p>
                {revealed[i] ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{tr(item.a)}</p>
                ) : (
                  <button type="button" onClick={() => toggleReveal(i)} className="mt-1.5 rounded-lg border border-black/10 px-2 py-1 text-xs font-semibold text-ink-1">
                    {tr('Reveal answer')}
                  </button>
                )}
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
