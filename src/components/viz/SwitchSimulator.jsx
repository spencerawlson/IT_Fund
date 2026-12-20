import React, { useEffect, useRef, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, Network } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  BROADCAST_MAC,
  UNKNOWN_MAC,
  CAM_CAPACITY,
  HOSTS,
  hostById,
  createNetwork,
  switchById,
  electRootBridge,
  setLinkUp,
  setPriority,
  setStpEnabled,
  deliverFrame,
  isLoopActive,
  stormFramesPerSecond,
  camSize,
  blockedPortCount,
  switchCli,
} from '@/lib/networkSwitch';

const TICK_MS = 100;
const DOT_MS = 900;
const MAX_EVENTS = 6;
const MAX_CAM_ROWS = 5;

// Fixed diagram geometry (viewBox 0 0 640 240).
const PC_POS = { 'PC-A': [46, 32], 'PC-B': [46, 208], 'PC-C': [594, 32], 'PC-D': [594, 208] };
const SW_CENTER = { SW1: [235, 130], SW2: [405, 130] };
const SW_EDGE = { SW1: { P1: [170, 108], P2: [170, 152], P3: [300, 112], P4: [300, 148] }, SW2: { P1: [470, 108], P2: [470, 152], P3: [340, 112], P4: [340, 148] } };
const TRUNK_MID = { P3: [320, 112], P4: [320, 148] };

function pointAlong(waypoints, progress) {
  if (waypoints.length === 0) return { x: 0, y: 0 };
  if (waypoints.length === 1 || progress <= 0) return { x: waypoints[0][0], y: waypoints[0][1] };
  if (progress >= 1) {
    const last = waypoints[waypoints.length - 1];
    return { x: last[0], y: last[1] };
  }
  const lengths = [];
  let total = 0;
  for (let i = 1; i < waypoints.length; i += 1) {
    const dx = waypoints[i][0] - waypoints[i - 1][0];
    const dy = waypoints[i][1] - waypoints[i - 1][1];
    const len = Math.hypot(dx, dy);
    lengths.push(len);
    total += len;
  }
  let target = progress * total;
  for (let i = 1; i < waypoints.length; i += 1) {
    if (target <= lengths[i - 1]) {
      const t = lengths[i - 1] === 0 ? 0 : target / lengths[i - 1];
      return {
        x: waypoints[i - 1][0] + (waypoints[i][0] - waypoints[i - 1][0]) * t,
        y: waypoints[i - 1][1] + (waypoints[i][1] - waypoints[i - 1][1]) * t,
      };
    }
    target -= lengths[i - 1];
  }
  const last = waypoints[waypoints.length - 1];
  return { x: last[0], y: last[1] };
}

function freshSim() {
  return {
    network: createNetwork(),
    dots: [],
    sent: 0,
    forwarded: 0,
    flooded: 0,
    dropped: 0,
    floodTimes: [],
    events: [],
    loopSince: null,
    spawnAcc: 0,
    nextId: 1,
  };
}

const DOT_FILL = { delivered: '#059669', flooded: '#D97706', dropped: '#DC2626' };

export default function SwitchSimulator() {
  const tr = useVizT();
  const trRef = useRef(tr);
  trRef.current = tr;
  const [traffic, setTraffic] = useState(4);
  const [paused, setPaused] = useState(false);
  const [srcHost, setSrcHost] = useState('PC-A');
  const [dstChoice, setDstChoice] = useState('00:1a:2b:00:00:0c');
  const [panelSwitch, setPanelSwitch] = useState('SW1');
  const [fanFault, setFanFault] = useState(false);
  const [revealed, setRevealed] = useState({});
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim());
  const settingsRef = useRef({ traffic });
  settingsRef.current = { traffic };

  const bump = () => setVersion((v) => v + 1);

  const logEvent = (sim, text) => {
    sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
    sim.nextId += 1;
  };

  const addDot = (sim, waypoints, kind) => {
    sim.dots.push({ id: sim.nextId, waypoints, progress: 0, kind });
    sim.nextId += 1;
  };

  const addDotsForResult = (sim, srcId, dstMac, result) => {
    const src = hostById(srcId);
    const dstHost = HOSTS.find((h) => h.mac === String(dstMac).toLowerCase());
    if (result.outcome === 'delivered' && dstHost) {
      const trunk = result.hops[0].outPorts.find((p) => p === 'P3' || p === 'P4') || 'P3';
      const waypoints = [PC_POS[srcId], SW_EDGE[src.switchId][src.portId], SW_CENTER[src.switchId]];
      if (result.hops.length > 1) {
        waypoints.push(
          TRUNK_MID[trunk],
          SW_CENTER[result.hops[1].switchId],
          SW_EDGE[result.hops[1].switchId][dstHost.portId],
        );
      }
      waypoints.push(PC_POS[dstHost.id]);
      addDot(sim, waypoints, 'delivered');
    } else if (result.outcome === 'flooded') {
      for (const hop of result.hops) {
        const swId = hop.switchId;
        for (const outPort of hop.outPorts) {
          const port = switchById(sim.network, swId).ports.find((p) => p.id === outPort);
          const farHost = HOSTS.find((h) => h.switchId === swId && h.portId === outPort);
          const end = port?.mode === 'trunk' ? TRUNK_MID[outPort] : farHost ? PC_POS[farHost.id] : SW_CENTER[swId];
          const start = hop === result.hops[0]
            ? PC_POS[srcId]
            : TRUNK_MID[result.hops[0].outPorts.find((p) => p === 'P3' || p === 'P4') || 'P3'];
          addDot(sim, [start, SW_CENTER[swId], end], 'flooded');
        }
      }
    } else {
      addDot(sim, [PC_POS[srcId], SW_CENTER[src.switchId]], 'dropped');
    }
  };

  const sendFrame = (sim, srcId, dstMac, quiet = false) => {
    const src = hostById(srcId);
    if (!src) return;
    const result = deliverFrame(sim.network, srcId, dstMac);
    sim.sent += 1;
    const dstHost = HOSTS.find((h) => h.mac === String(dstMac).toLowerCase());
    const dstLabel = dstMac === BROADCAST_MAC ? trRef.current('broadcast') : dstHost ? dstHost.id : trRef.current('unknown MAC');
    addDotsForResult(sim, srcId, dstMac, result);
    if (result.outcome === 'delivered') {
      sim.forwarded += 1;
      const floodedFirst = result.hops.some((hop) => hop.action === 'flood');
      if (!quiet) {
        logEvent(sim, floodedFirst
          ? trRef.current('{src} → {dst} delivered — flooded first (destination was unknown), both switches learned {src}.', { src: srcId, dst: dstHost.id })
          : trRef.current('{src} → {dst} delivered via {sw} {port}{hop} — one port, no flood.', { src: srcId, dst: dstHost.id, sw: result.hops[0].switchId, port: result.hops[0].outPorts[0], hop: result.hops[1] ? ` → ${result.hops[1].switchId} ${dstHost.portId}` : '' }));
      }
      // The host answers: its reply teaches the switches the reverse
      // path, so the next frame to it goes to one port instead of flooding.
      if (floodedFirst && dstHost) {
        const reply = deliverFrame(sim.network, dstHost.id, src.mac);
        addDotsForResult(sim, dstHost.id, src.mac, reply);
      }
    } else if (result.outcome === 'flooded') {
      sim.flooded += 1;
      sim.floodTimes.push(Date.now());
      if (!quiet) logEvent(sim, trRef.current('{src} → {dst}: flooded in VLAN {vlan} — no host answered.', { src: srcId, dst: dstLabel, vlan: src.vlan }));
    } else {
      sim.dropped += 1;
      if (!quiet) logEvent(sim, trRef.current('{src} → {dst}: dropped — {reason}.', { src: srcId, dst: dstLabel, reason: trRef.current(result.reason) }));
    }
  };

  const autoFrame = (sim) => {
    const src = HOSTS[Math.floor(Math.random() * HOSTS.length)];
    const roll = Math.random();
    let dstMac;
    if (roll < 0.6) {
      const dst = HOSTS[Math.floor(Math.random() * HOSTS.length)];
      dstMac = dst.mac;
    } else if (roll < 0.8) {
      dstMac = UNKNOWN_MAC;
    } else {
      dstMac = BROADCAST_MAC;
    }
    sendFrame(sim, src.id, dstMac, true);
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      const now = Date.now();
      const loop = isLoopActive(sim.network);
      if (loop && sim.loopSince === null) {
        sim.loopSince = now;
        logEvent(sim, trRef.current('LOOP DETECTED — both trunks forwarding with STP off. Broadcast storm building.'));
      } else if (!loop && sim.loopSince !== null) {
        sim.loopSince = null;
        logEvent(sim, trRef.current('Loop broken — STP reconverged, storm stopped.'));
      }
      const { traffic: rate } = settingsRef.current;
      sim.spawnAcc += (rate * TICK_MS) / 1000;
      while (sim.spawnAcc >= 1) {
        sim.spawnAcc -= 1;
        autoFrame(sim);
      }
      sim.dots = sim.dots.filter((dot) => {
        dot.progress += TICK_MS / DOT_MS;
        return dot.progress < 1;
      });
      sim.floodTimes = sim.floodTimes.filter((t) => now - t <= 1000);
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const sim = simRef.current;
  const { network } = sim;
  const root = electRootBridge(network.switches);
  const loop = isLoopActive(network);
  const floodRate = loop && sim.loopSince !== null
    ? stormFramesPerSecond(network, (Date.now() - sim.loopSince) / 1000)
    : sim.floodTimes.length;
  const camEntries = camSize(network);
  const blocked = blockedPortCount(network);
  const panelSw = switchById(network, panelSwitch);

  const reset = () => {
    simRef.current = freshSim();
    setFanFault(false);
    bump();
  };

  const toggleStp = () => {
    const enabled = !network.stpEnabled;
    setStpEnabled(network, enabled);
    logEvent(sim, enabled ? tr('STP enabled — root bridge elected, redundant ports blocked.') : tr('STP DISABLED — redundant trunks will both forward.'));
    bump();
  };

  const toggleLink = (linkId) => {
    const port = switchById(network, 'SW1').ports.find((p) => p.linkId === linkId);
    const up = !port.linkUp;
    setLinkUp(network, linkId, up);
    const label = linkId === 'A' ? 'P3↔P3' : 'P4↔P4';
    logEvent(sim, up ? tr('Trunk link {label} is UP — STP will block one end if both are up.', { label }) : tr('Trunk link {label} is DOWN — the network reconverges on the surviving path.', { label }));
    bump();
  };

  const linkUp = (linkId) => switchById(network, 'SW1').ports.find((p) => p.linkId === linkId).linkUp;

  const changePriority = (switchId, priority) => {
    setPriority(network, switchId, Number(priority));
    const newRoot = electRootBridge(network.switches);
    logEvent(sim, tr('{sw} priority → {priority}. Root bridge is now {root}.', { sw: switchId, priority, root: newRoot.id }));
    bump();
  };

  const metric = (label, value, tone) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{label}</p>
      <p className={`mt-0.5 text-base font-bold tabular-nums ${tone || 'text-ink-1'}`}>{value}</p>
    </div>
  );

  const ledColor = (state) => (state === 'forwarding' ? '#16A34A' : state === 'blocked' ? '#D97706' : '#DC2626');
  const ledLabel = (state) => (state === 'forwarding' ? tr('forwarding') : state === 'blocked' ? tr('blocked by STP') : tr('link down'));

  const camRows = network.switches.flatMap((sw) => sw.cam.map((e) => ({ ...e, switchId: sw.id })));

  const toggleReveal = (key) => setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));

  const checkYourself = [
    {
      q: 'A host sends a frame to a MAC the switch has never seen. What does the switch do — and why?',
      a: 'It floods the frame out of every forwarding port in the same VLAN. Flooding is how the switch finds the destination: whichever host owns the MAC answers, and the switch learns its port from the reply.',
    },
    {
      q: 'PC-A (VLAN 10) cannot reach PC-D (VLAN 20) through these two switches. Why not?',
      a: 'A VLAN is a separate broadcast domain. The switches never forward a frame from VLAN 10 into VLAN 20 — only a router (or a layer 3 switch) joins VLANs, which is why the frame is dropped.',
    },
    {
      q: 'Two switches are joined by two trunk links and STP is off. One broadcast frame is sent. What happens — and what would stop it?',
      a: 'A broadcast storm: Ethernet has no TTL, so the frame circles the loop forever, multiplying until the links saturate (here, 14,800 frames/s). STP stops it by electing a root bridge and blocking one redundant port, leaving a single loop-free path.',
    },
    {
      q: 'The FAN LED on the front panel turns amber. What does it mean?',
      a: 'A fan fault or overheating. PWR, SYS and FAN are solid green when healthy; amber on FAN means check the fans and the temperature before the switch shuts itself down.',
    },
  ];

  // Workbench shell (42U benchmark): the hero — counters, topology, CAM
  // table — is first in the DOM, so mobile opens on the object, then the
  // inspector task card + controls, then the front panel. On desktop the
  // three rails are pinned by lg:col-start/row-start (controls left, hero
  // centre, panel right) and stay one screen. Brief/exercises/debrief are
  // collapsed <details> below.
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[232px_minmax(0,1fr)_272px]">
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-1">

          {/* Middle: counters, topology, CAM table */}
          <div className="min-w-0">
            {loop && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/5 p-3" role="alert">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-700" />
                <p className="text-[13px] leading-snug text-red-700">
                  <strong>{tr('Broadcast storm.')}</strong> {tr('Both trunks forward with STP off and Ethernet has no TTL — re-enable STP or drop the redundant link to break the loop.')}
                </p>
              </div>
            )}
            <div className="grid grid-cols-3 gap-2">
              {metric(tr('forwarded'), sim.forwarded)}
              {metric(tr('flooded'), sim.flooded)}
              {metric(tr('CAM entries'), camEntries)}
            </div>
            {/* Derived metrics, directly */}
            <div className="mt-2 grid grid-cols-3 gap-2">
              {metric(tr('flood rate'), `${floodRate.toLocaleString('en-US')} /s`, loop ? 'text-red-700' : 'text-ink-1')}
              {metric(tr('blocked ports'), blocked)}
              {metric(tr('dropped'), sim.dropped)}
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <div className="mb-1 flex items-baseline justify-between">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Two switches · two VLANs · one extra trunk')}</p>
                <p className="text-[11px] text-ink-3">{tr('green = delivered · amber = flooded · red = dropped')}</p>
              </div>
              <svg viewBox="0 0 640 240" className="w-full" role="img" aria-label={tr('Topology: PC-A and PC-B on SW1, PC-C and PC-D on SW2, joined by two trunk links')}>
                {/* Host links */}
                <line x1="70" y1="32" x2="170" y2="108" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
                <line x1="70" y1="208" x2="170" y2="152" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
                <line x1="570" y1="32" x2="470" y2="108" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
                <line x1="570" y1="208" x2="470" y2="152" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" />
                {/* Trunk links */}
                {network.switches.map((sw) => sw.ports.filter((p) => p.mode === 'trunk').map((port) => {
                  const y = port.id === 'P3' ? 112 : 148;
                  const up = port.linkUp;
                  const color = !up ? '#9CA3AF' : port.state === 'blocked' ? '#D97706' : '#16A34A';
                  return (
                    <g key={`${sw.id}-${port.id}`}>
                      {sw.id === 'SW1' && (
                        <line x1="300" y1={y} x2="340" y2={y} stroke={color} strokeWidth="3" strokeDasharray={up ? undefined : '5 4'} />
                      )}
                      {sw.id === 'SW1' && (
                        <text x="320" y={y - 6} textAnchor="middle" fontSize="10" fill={color} fontWeight="700">
                          {port.id} {tr(port.state)}
                        </text>
                      )}
                    </g>
                  );
                }))}
                {/* Switch boxes */}
                {network.switches.map((sw) => {
                  const x = sw.id === 'SW1' ? 170 : 340;
                  const isRootBridge = sw.id === root.id;
                  return (
                    <g key={sw.id}>
                      <rect x={x} y="95" width="130" height="70" rx="10" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                      <text x={x + 65} y="120" textAnchor="middle" fontSize="14" fontWeight="800" fill="#111827">{sw.id}</text>
                      <text x={x + 65} y="137" textAnchor="middle" fontSize="10" fill="#5B6472">
                        {isRootBridge ? tr('root bridge') : tr('priority {n}', { n: sw.priority })}
                      </text>
                      <text x={x + 65} y="152" textAnchor="middle" fontSize="10" fill="#5B6472">{tr('CAM {n} entries', { n: sw.cam.length.toLocaleString('en-US') })}</text>
                      {sw.ports.map((port) => {
                        const cx = sw.id === 'SW1' ? (port.mode === 'access' ? 170 : 300) : (port.mode === 'access' ? 470 : 340);
                        const cy = port.mode === 'access' ? (port.id === 'P1' ? 108 : 152) : (port.id === 'P3' ? 112 : 148);
                        return <circle key={port.id} cx={cx} cy={cy} r="5" fill={ledColor(port.state)} stroke="#FFFFFF" strokeWidth="1.5" />;
                      })}
                    </g>
                  );
                })}
                {/* Hosts */}
                {HOSTS.map((host) => {
                  const [x, y] = PC_POS[host.id];
                  return (
                    <g key={host.id}>
                      <rect x={x - 24} y={y - 14} width="48" height="28" rx="7" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                      <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">{host.id}</text>
                      <text x={x} y={y + 26} textAnchor="middle" fontSize="11" fill="#5B6472">VLAN {host.vlan}</text>
                    </g>
                  );
                })}
                {/* In-flight frames */}
                {sim.dots.map((dot) => {
                  const pos = pointAlong(dot.waypoints, dot.progress);
                  return <circle key={dot.id} cx={pos.x} cy={pos.y} r="6" fill={DOT_FILL[dot.kind]} stroke="#FFFFFF" strokeWidth="1.5" />;
                })}
              </svg>
              <p className="mt-1 text-xs leading-snug text-ink-2">
                {tr('PC-A and PC-C share VLAN 10; PC-B and PC-D share VLAN 20. The P3 trunk carries both VLANs (802.1Q); P4 is the redundant trunk STP holds blocked.')}
              </p>
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <div className="mb-1 flex items-baseline justify-between">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('CAM table — learned live')}</p>
                <p className="text-[11px] text-ink-3">{tr('{n} of {total} entries', { n: camEntries.toLocaleString('en-US'), total: CAM_CAPACITY.toLocaleString('en-US') })}</p>
              </div>
              {camRows.length === 0 ? (
                <p className="text-[13px] text-ink-3">{tr('Nothing learned yet. Send a frame, or turn the auto traffic up.')}</p>
              ) : (
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className="text-[11px] uppercase tracking-wider text-ink-3">
                      <th className="py-1 pr-2 font-semibold">{tr('Switch')}</th>
                      <th className="py-1 pr-2 font-semibold">VLAN</th>
                      <th className="py-1 pr-2 font-semibold">{tr('MAC address')}</th>
                      <th className="py-1 font-semibold">{tr('Port')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {camRows.slice(0, MAX_CAM_ROWS).map((row) => (
                      <tr key={`${row.switchId}-${row.vlan}-${row.mac}`} className="border-t border-black/5">
                        <td className="py-1 pr-2 font-semibold text-ink-1">{row.switchId}</td>
                        <td className="py-1 pr-2 tabular-nums text-ink-2">{row.vlan}</td>
                        <td className="py-1 pr-2 font-mono text-[12px] text-ink-2">{row.mac}</td>
                        <td className="py-1 font-semibold text-ink-1">{row.portId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {camRows.length > MAX_CAM_ROWS && (
                <p className="mt-1 text-[11px] text-ink-3">{tr('+ {n} more — see the CLI panel for the full table.', { n: camRows.length - MAX_CAM_ROWS })}</p>
              )}
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1">
          {/* Inspector task card: mission, live status, one contextual action. */}
          <aside aria-label={tr('Managed Ethernet switch')} className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('Switch mission')} · {tr('Managed Ethernet switch')}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Learn the CAM table, elect the root, survive the storm')}</h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Send frames between the four hosts and watch both switches learn where every MAC lives — then turn STP off, create the loop, and break it.')}</p>
            <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
              {loop
                ? tr('Storm running at {n} frames/s — re-enable STP or drop the redundant link.', { n: floodRate.toLocaleString('en-US') })
                : camEntries === 0
                  ? tr('Nothing learned yet — send the first frame and watch it flood.')
                  : tr('Root bridge {root} · {n} CAM entries · {blocked} port(s) blocked by STP.', { root: root.id, n: camEntries, blocked })}
            </p>
            {loop || !network.stpEnabled ? (
              <button type="button" onClick={toggleStp} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Re-enable STP')}</button>
            ) : camEntries === 0 ? (
              <button type="button" onClick={() => { sendFrame(sim, srcHost, dstChoice); bump(); }} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Send the first frame')}</button>
            ) : (
              <button type="button" onClick={toggleStp} className="mt-2 min-h-11 w-full rounded-lg border border-red-500/40 bg-red-500/5 px-2 py-2 text-[13px] font-semibold text-red-700">{tr('Turn STP off — start the storm')}</button>
            )}
          </aside>

          {/* Left rail: spanning tree + traffic controls */}
          <div className="rounded-xl glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Spanning tree')}</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={toggleStp}
                aria-pressed={network.stpEnabled}
                className={`min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold leading-tight transition ${network.stpEnabled ? 'glass-btn' : 'border border-red-500/40 bg-red-500/5 text-red-700'}`}
              >
                STP {network.stpEnabled ? tr('on') : tr('OFF')}
              </button>
              <button
                type="button"
                onClick={() => toggleLink('A')}
                aria-pressed={linkUp('A')}
                title={tr('The active trunk between SW1 P3 and SW2 P3.')}
                className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold leading-tight text-ink-1"
              >
                {tr('Link P3')} {linkUp('A') ? tr('up') : tr('DOWN')}
              </button>
              <button
                type="button"
                onClick={() => toggleLink('B')}
                aria-pressed={linkUp('B')}
                title={tr('The redundant trunk between SW1 P4 and SW2 P4.')}
                className="col-span-2 min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold leading-tight text-ink-1"
              >
                {tr('Redundant link P4')} {linkUp('B') ? tr('up') : tr('DOWN')}
              </button>
            </div>
            <p className="mt-2 text-xs leading-snug text-ink-2">
              {tr('Root:')} <strong className="text-ink-1">{root.id}</strong> {tr('— lowest priority wins, then lowest MAC.')}
            </p>

            <div className="mt-3 space-y-2">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('SW1 STP priority')}</span>
                <select
                  value={switchById(network, 'SW1').priority}
                  onChange={(e) => changePriority('SW1', e.target.value)}
                  aria-label={tr('SW1 STP priority')}
                  className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                >
                  <option value={4096}>{tr('4096 (root)')}</option>
                  <option value={32768}>{tr('32768 (default)')}</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('SW2 STP priority')}</span>
                <select
                  value={switchById(network, 'SW2').priority}
                  onChange={(e) => changePriority('SW2', e.target.value)}
                  aria-label={tr('SW2 STP priority')}
                  className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                >
                  <option value={32768}>{tr('32768 (default)')}</option>
                  <option value={0}>{tr('0 (root — beats 4096)')}</option>
                </select>
              </label>
            </div>

            <div className="mt-3 border-t border-black/10 pt-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Send a frame')}</p>
              <div className="mt-2 space-y-2">
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink-1">{tr('From')}</span>
                  <select
                    value={srcHost}
                    onChange={(e) => setSrcHost(e.target.value)}
                    aria-label={tr('Source host')}
                    className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                  >
                    {HOSTS.map((h) => (
                      <option key={h.id} value={h.id}>{h.id} — VLAN {h.vlan} ({h.switchId} {h.portId})</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink-1">{tr('To')}</span>
                  <select
                    value={dstChoice}
                    onChange={(e) => setDstChoice(e.target.value)}
                    aria-label={tr('Destination MAC')}
                    className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                  >
                    {HOSTS.map((h) => (
                      <option key={h.id} value={h.mac}>{h.id} — {h.mac}</option>
                    ))}
                    <option value={UNKNOWN_MAC}>{tr('Unknown MAC')} — {UNKNOWN_MAC}</option>
                    <option value={BROADCAST_MAC}>{tr('Broadcast')} — {BROADCAST_MAC}</option>
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => { sendFrame(sim, srcHost, dstChoice); bump(); }}
                  className="glass-btn min-h-11 w-full rounded-lg px-2 py-1.5 text-[13px] font-semibold"
                >
                  {tr('Send frame')}
                </button>
              </div>
            </div>

            <div className="mt-3 border-t border-black/10 pt-3">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Auto traffic — {n} frames/s', { n: traffic })}</span>
                <input type="range" min="0" max="20" value={traffic} onChange={(e) => setTraffic(Number(e.target.value))} className="mt-0.5 w-full accent-[#7C3AED]" aria-label={tr('Auto traffic in frames per second')} />
              </label>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                  {paused ? tr('Resume') : tr('Pause')}
                </button>
                <button type="button" onClick={reset} className="min-h-11 rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                  {tr('Reset')}
                </button>
              </div>
            </div>
          </div>

          {/* CLI panel */}
          <div className=" flex flex-col lg:flex-1">
            <p className="mb-1 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Switch CLI — updates live')}</p>
            <pre className="max-h-32 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900] lg:min-h-32 lg:max-h-none lg:flex-1 lg:basis-0">{switchCli(network)}</pre>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-3 lg:row-start-1">

          {/* Right rail: the front panel */}
          <div className="flex flex-col gap-2.5">
            <div className="rounded-xl border border-black/10 glass-1 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Front panel')}</p>
                <div className="flex overflow-hidden rounded-lg border border-black/10" role="group" aria-label={tr('Switch shown on the front panel')}>
                  {['SW1', 'SW2'].map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPanelSwitch(id)}
                      aria-pressed={panelSwitch === id}
                      className={`min-h-11 px-3 py-0.5 text-[12px] font-semibold ${panelSwitch === id ? 'glass-btn rounded-none' : 'glass-1 text-ink-2'}`}
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-2 rounded-lg border border-black/10 bg-white p-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-bold text-ink-1">{panelSw.id} · {tr('48-port managed switch')}</p>
                  <Network size={14} className="text-ink-3" />
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {panelSw.ports.map((port) => (
                    <div key={port.id} className="rounded-md border border-black/10 px-1 py-1.5 text-center">
                      <span className="mx-auto mb-1 block h-2 w-2 rounded-full" style={{ backgroundColor: ledColor(port.state) }} title={`${port.id}: ${ledLabel(port.state)}`} />
                      <p className="text-[11px] font-bold leading-none text-ink-1">{port.id}</p>
                      <p className="mt-0.5 text-[11px] leading-none text-ink-3">{port.mode === 'access' ? `VLAN ${port.vlan}` : tr('trunk')}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-ink-2">
                  <span>{tr('SFP+ uplinks ×2 · 10 GbE')}</span>
                  <span>{tr('Console port · USB backup')}</span>
                </div>
                <div className="mt-2 flex items-center gap-3 border-t border-black/10 pt-2">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-ink-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" /> PWR
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-ink-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" /> SYS
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-ink-1">
                    <span className={`h-2 w-2 rounded-full ${fanFault ? 'bg-amber-500' : 'bg-emerald-600'}`} /> FAN {fanFault ? tr('— fault') : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !fanFault;
                      setFanFault(next);
                      logEvent(sim, next ? tr('FAN LED amber — fan fault / overheating.') : tr('Fan fault cleared — FAN LED green.'));
                      bump();
                    }}
                    aria-pressed={fanFault}
                    className="ml-auto min-h-11 rounded-lg border border-black/10 px-2 py-0.5 text-[11px] font-semibold text-ink-1"
                  >
                    {fanFault ? tr('Clear fan fault') : tr('Simulate fan fault')}
                  </button>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-ink-3">
                  {tr('Switching ASIC forwards at line rate; the management CPU runs the CLI, web UI and SNMP.')}
                </p>
              </div>
              <div className="mt-2 space-y-1">
                {panelSw.ports.map((port) => (
                  <div key={port.id} className="flex items-center gap-2 text-[12px]">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: ledColor(port.state) }} />
                    <span className="font-bold text-ink-1">{port.id}</span>
                    <span className="text-ink-2">{port.mode === 'access' ? tr('access · VLAN {vlan} · untagged', { vlan: port.vlan }) : tr('trunk · VLANs 10, 20 · native 1')}</span>
                    <span className="ml-auto font-semibold text-ink-1">{tr(port.role)} · {tr(port.state)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-black/10 glass-1 p-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('What the LEDs mean')}</p>
              <ul className="mt-1.5 space-y-1 text-[12px] leading-snug text-ink-2">
                <li><span className="font-semibold text-ink-1">{tr('Green port LED')}</span> {tr('— link up, forwarding.')}</li>
                <li><span className="font-semibold text-ink-1">{tr('Amber port LED')}</span> {tr('— STP is holding the port blocked.')}</li>
                <li><span className="font-semibold text-ink-1">{tr('Red port LED')}</span> {tr('— link down.')}</li>
                <li><span className="font-semibold text-ink-1">{tr('Amber FAN LED')}</span> {tr('— fan fault or overheating.')}</li>
              </ul>
            </div>
          </div>

          {/* Event log */}
          <div className=" flex flex-col lg:flex-1">
            <p className="mb-1 flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-ink-2">
              <Activity size={13} /> {tr('Event log')}
            </p>
            <div className="rounded-xl border border-black/10 glass-1 p-3 lg:flex-1">
              {sim.events.length === 0 ? (
                <p className="text-[13px] text-ink-3">{tr('No events yet. Send a frame, turn STP off, or drop the redundant link.')}</p>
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
          </div>
        </div>
      </div>

      {/* Below the fold: the lab itself — brief, exercises, debrief. */}
      <div className="mt-8 space-y-6">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Lab brief — the managed switch')}</summary>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">
            {tr('Two switches, four hosts, two VLANs and one trunk too many. Drive the topology above: send frames, watch the CAM table learn where every MAC lives, and see what spanning tree does with the redundant link.')}
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Objectives')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li>{tr('Watch a switch learn source MAC addresses into its CAM table (32,000 entries).')}</li>
                <li>{tr('See known unicast go to one port and unknown unicast flood the VLAN.')}</li>
                <li>{tr('Prove a VLAN is a separate broadcast domain — no router, no crossing.')}</li>
                <li>{tr('Elect an STP root bridge, block the redundant trunk, and reconverge after a failure.')}</li>
                <li>{tr('Cause a broadcast storm, then stop it.')}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Exam lens')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li><strong className="text-ink-1">{tr('CAM / MAC table')}</strong>{tr(' — MAC → port, learned from source addresses.')}</li>
                <li><strong className="text-ink-1">{tr('Flooding')}</strong>{tr(' — unknown unicast and broadcast go to every port in the VLAN.')}</li>
                <li><strong className="text-ink-1">{tr('Access vs trunk')}</strong>{tr(' — one VLAN untagged; many VLANs, 802.1Q-tagged, native untagged.')}</li>
                <li><strong className="text-ink-1">{tr('STP / RSTP')}</strong>{tr(' — 802.1D / 802.1w: root bridge + blocked ports stop loops.')}</li>
                <li><strong className="text-ink-1">{tr('Broadcast storm')}</strong>{tr(' — no TTL on Ethernet, so a loop multiplies broadcasts.')}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Exercises — in order')}</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-2">
            <li>
              <strong className="text-ink-1">{tr('Watch the CAM table learn.')}</strong> {tr('Send PC-A → PC-C. The first frame floods (SW1 has never seen PC-C); check the CLI panel — both switches have now learned PC-A. Send it again: this time it goes to one port.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Flood an unknown address.')}</strong> {tr('Send PC-A → Unknown MAC. The frame floods every forwarding port in VLAN 10 — including both trunks — but never touches VLAN 20.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Prove VLAN isolation.')}</strong> {tr('Send PC-A → PC-D. Same switches, same trunk — dropped. VLAN 10 and VLAN 20 are separate broadcast domains; only a router joins them.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Cause a broadcast storm.')}</strong> {tr('Turn STP off with the redundant link up, then send a broadcast. The flood rate climbs to 14,800 frames/s. Turn STP back on and watch it stop.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Force reconvergence.')}</strong> {tr('With STP on, drop the redundant P4 link — nothing changes, P3 still carries the traffic. Bring P4 back up, then drop the P3 link instead: SW2 P4 unblocks and becomes the root port. Or flip the priorities and watch SW2 become the root bridge.')}
            </li>
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Debrief — what you should have seen')}</summary>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-2">
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('A first frame to a new MAC floods; the reply teaches both switches, and the second frame goes to one port.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Flooding stays inside the VLAN — PC-B never sees VLAN 10 traffic.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('With STP on, SW1 is root (priority 4096) and SW2 P4 sits blocked; the topology has exactly one loop-free path.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Killing the active trunk unblocks the standby in the same tick — no manual step needed.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('With STP off and both trunks up, one broadcast multiplies to 14,800 frames/s — Ethernet has no TTL.')}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr('Check yourself')}</h4>
          <div className="mt-2 space-y-2">
            {checkYourself.map((item, i) => (
              <div key={item.q} className="rounded-lg border border-black/10 p-3">
                <p className="text-sm font-semibold text-ink-1">{tr(item.q)}</p>
                {revealed[i] ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{tr(item.a)}</p>
                ) : (
                  <button type="button" onClick={() => toggleReveal(i)} className="mt-1.5 min-h-11 rounded-lg border border-black/10 px-3 py-1 text-xs font-semibold text-ink-1">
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
