import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Globe, Router, Shield } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  FLOATING_STATIC_AD,
  PUBLIC_IP,
  SIMULATED_CONVERGENCE_S,
  INTERFACES,
  isValidCidr,
  isValidIp,
  createRoutingTable,
  addStaticRoute,
  removeStaticRoute,
  refreshOspfRoutes,
  selectDefaultRoute,
  explainSelection,
  createNatTable,
  needsNat,
  translateOut,
  createAcl,
  evaluateAcl,
  routerConf,
} from '@/lib/networkRouter';

const TICK_MS = 100;
const DOT_MS = 900;
const MAX_EVENTS = 8;
const AUTO_DESTINATIONS = ['8.8.8.8', '172.16.1.10', '172.16.2.10', '10.0.1.8', '1.1.1.1'];
const AUTO_PORTS = [443, 80, 443, 80, 53];
const HOSTS = [
  { ip: '10.0.0.5', label: '10.0.0.5 · VLAN 10 (staff)', vlan: 10 },
  { ip: '10.0.1.5', label: '10.0.1.5 · VLAN 20 (guest)', vlan: 20 },
];

function freshSim() {
  return { sent: 0, forwarded: 0, dropped: 0, dots: [], events: [], nextId: 1 };
}

/** Dot position along host → router → next hop, from progress 0..1. */
function dotPosition(dot) {
  const capped = dot.type === 'ok' ? dot.progress : Math.min(dot.progress, 0.5);
  const y = dot.srcY + (50 - dot.srcY) * capped;
  if (capped <= 0.5) {
    const t = capped / 0.5;
    return { x: 6 + (46 - 6) * t, y };
  }
  const t = (capped - 0.5) / 0.5;
  return { x: 46 + (90 - 46) * t, y };
}

function CheckYourself({ question, answer }) {
  const tr = useVizT();
  return (
    <details className="rounded-xl border border-black/10 glass-1 px-3 py-2">
      <summary className="cursor-pointer flex min-h-11 items-center text-[13px] font-semibold text-ink-1">{tr(question)}</summary>
      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{tr(answer)}</p>
    </details>
  );
}

export default function RouterSimulator() {
  const tr = useVizT();
  const trRef = useRef(tr);
  trRef.current = tr;
  const [routes, setRoutes] = useState(() => createRoutingTable());
  const [linksUp, setLinksUp] = useState({ 'wan-primary': true, 'wan-backup': true, 'r1-r2': true, 'r1-r3': true });
  const [nat, setNat] = useState(() => createNatTable());
  const [aclOn, setAclOn] = useState(true);
  const [srcHost, setSrcHost] = useState(HOSTS[0].ip);
  const [destIp, setDestIp] = useState('8.8.8.8');
  const [destPort, setDestPort] = useState(443);
  const [traffic, setTraffic] = useState(0);
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState('front');
  const [selectedIface, setSelectedIface] = useState(INTERFACES[0].id);
  const [routeForm, setRouteForm] = useState({ destination: '', nextHop: '', ad: 1 });
  const [formError, setFormError] = useState('');
  const [lastWalk, setLastWalk] = useState(null);
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim());
  const cycleRef = useRef(0);
  const spawnAccRef = useRef(0);

  // Live state for the tick loop and packet sender (same pattern as the
  // load balancer: refs mirror state so the interval never goes stale).
  const liveRef = useRef({ routes, linksUp, nat, aclOn });
  liveRef.current = { routes, linksUp, nat, aclOn };

  const bump = () => setVersion((v) => v + 1);

  const logEvent = (sim, text) => {
    sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
    sim.nextId += 1;
  };

  // Lib explanation strings are templates with values baked in; parse the
  // known shapes and rebuild them translated (raw values stay for logic).
  const localizeExplain = (text) => {
    const t = trRef.current;
    const noRoute = /^No route to (\S+) — the packet is dropped\.$/.exec(text);
    if (noRoute) return t('No route to {ip} — the packet is dropped.', { ip: noRoute[1] });
    const m = /^Longest-prefix match: (\S+) \(\/(\d+)\) via (.+?) on (\S+) — ([^,]+), AD (\d+), metric (\d+)\.(?: Beats (.+)\.)?$/.exec(text);
    if (!m) return t(text);
    let out = t('Longest-prefix match: {dest} (/{prefix}) via {nextHop} on {iface} — {source}, AD {ad}, metric {metric}.', {
      dest: m[1], prefix: m[2], nextHop: t(m[3]), iface: m[4], source: t(m[5]), ad: m[6], metric: m[7],
    });
    if (m[8]) {
      const beaten = m[8].split(', ').map((item) => {
        const b = /^(\S+) \(([^,]+), AD (\d+)\)$/.exec(item);
        return b ? `${b[1]} (${t(b[2])}, AD ${b[3]})` : item;
      }).join(', ');
      out += ` ${t('Beats {list}.', { list: beaten })}`;
    }
    return out;
  };

  const localizeError = (message) => {
    const dest = /^Invalid destination network: (.+)$/.exec(message);
    if (dest) return tr('Invalid destination network: {dest}', { dest: dest[1] });
    const hop = /^Invalid next hop: (.+)$/.exec(message);
    if (hop) return tr('Invalid next hop: {hop}', { hop: hop[1] });
    return tr(message);
  };

  const sendPacket = (srcIp, dstIp, dstPort) => {
    const sim = simRef.current;
    const { routes: table, linksUp: links, nat: natTable, aclOn: aclEnabled } = liveRef.current;
    sim.sent += 1;
    const host = HOSTS.find((h) => h.ip === srcIp) || HOSTS[0];
    const srcY = host.vlan === 10 ? 28 : 72;
    const pushDot = (type) => {
      sim.dots.push({ id: sim.nextId, type, srcY, progress: 0, durationMs: DOT_MS });
      sim.nextId += 1;
    };

    if (aclEnabled) {
      const { verdict, rule } = evaluateAcl(createAcl(), { protocol: 'tcp', srcIp, srcPort: 49152, destIp: dstIp, destPort: dstPort }, 'inbound');
      if (verdict === 'deny') {
        sim.dropped += 1;
        pushDot('denied');
        const why = rule ? trRef.current('ACL rule {id} ({description})', { id: rule.id, description: trRef.current(rule.description) }) : trRef.current('the implicit deny');
        setLastWalk({ srcIp, destIp: dstIp, destPort: dstPort, verdict: 'denied', headline: trRef.current('Denied by {why} — first match wins.', { why }), detail: trRef.current('A {src} packet for port {port} never leaves R1. Turn the ACL off and send it again to watch it pass.', { src: srcIp, port: dstPort }) });
        logEvent(sim, trRef.current('ACL denied {src} → {dst}:{port} ({why}).', { src: srcIp, dst: dstIp, port: dstPort, why }));
        bump();
        return;
      }
    }

    const { route, text } = explainSelection(table, dstIp, links);
    if (!route) {
      sim.dropped += 1;
      pushDot('denied');
      setLastWalk({ srcIp, destIp: dstIp, destPort: dstPort, verdict: 'denied', headline: trRef.current('No route to {dst} — packet dropped.', { dst: dstIp }), detail: trRef.current('No route in the table matches, and no default route is up. Add a route or revive a WAN link.') });
      logEvent(sim, trRef.current('No route to {dst} — packet from {src} dropped.', { dst: dstIp, src: srcIp }));
      bump();
      return;
    }

    let natText = trRef.current('No NAT — destination is inside.');
    if (needsNat(srcIp) && !needsNat(dstIp)) {
      const { nat: nextNat, entry } = translateOut(natTable, srcIp, 49152, dstIp, dstPort);
      setNat(nextNat);
      liveRef.current.nat = nextNat;
      natText = trRef.current('NAT overload (PAT): {inside}:49152 → {global}:{port}. Replies come back to port {port}.', { inside: entry.insideLocal, global: entry.insideGlobal, port: entry.globalPort });
    }
    sim.forwarded += 1;
    pushDot('ok');
    setLastWalk({
      srcIp,
      destIp: dstIp,
      destPort: dstPort,
      verdict: 'forwarded',
      headline: trRef.current('Forwarded via {nextHop} on {iface} ({source}, AD {ad}, metric {metric}).', { nextHop: trRef.current(route.nextHop), iface: route.interface, source: trRef.current(route.source), ad: route.ad, metric: route.metric }),
      detail: `${localizeExplain(text)} ${natText}`,
    });
    logEvent(sim, trRef.current('{src} → {dst}:{port} via {nextHop} ({source}, AD {ad}).', { src: srcIp, dst: dstIp, port: dstPort, nextHop: trRef.current(route.nextHop), source: trRef.current(route.source), ad: route.ad }));
    bump();
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      sim.dots = sim.dots.filter((dot) => {
        dot.progress += TICK_MS / dot.durationMs;
        return dot.progress < 1;
      });
      if (traffic > 0) {
        spawnAccRef.current += (traffic * TICK_MS) / 1000;
        while (spawnAccRef.current >= 1) {
          spawnAccRef.current -= 1;
          const i = cycleRef.current % AUTO_DESTINATIONS.length;
          cycleRef.current += 1;
          const src = cycleRef.current % 2 === 0 ? HOSTS[0].ip : HOSTS[1].ip;
          sendPacket(src, AUTO_DESTINATIONS[i], AUTO_PORTS[i]);
        }
      }
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, traffic]);

  const sim = simRef.current;
  const defaultRoute = selectDefaultRoute(routes, linksUp);
  const activeRoutes = routes.filter((r) => !(r.linkId && linksUp[r.linkId] === false));

  const toggleWanLink = (linkId, label) => {
    const next = { ...linksUp, [linkId]: !linksUp[linkId] };
    setLinksUp(next);
    liveRef.current.linksUp = next;
    const simNow = simRef.current;
    if (next[linkId]) {
      logEvent(simNow, tr('{label} is back up.', { label: tr(label) }));
    } else {
      logEvent(simNow, tr('{label} is DOWN.', { label: tr(label) }));
      if (linkId === 'wan-primary') {
        logEvent(simNow, tr('Floating static (AD {ad}) via 198.51.100.1 is now the active default route.', { ad: FLOATING_STATIC_AD }));
      }
    }
    bump();
  };

  const toggleOspfLink = (linkId) => {
    const next = { ...linksUp, [linkId]: !linksUp[linkId] };
    setLinksUp(next);
    liveRef.current.linksUp = next;
    const refreshed = refreshOspfRoutes(routes, next);
    setRoutes(refreshed);
    liveRef.current.routes = refreshed;
    const simNow = simRef.current;
    if (next[linkId]) {
      logEvent(simNow, tr('R1–R2 link restored — OSPF reconverged in {s} s, 172.16.0.0/16 via R2 again.', { s: SIMULATED_CONVERGENCE_S }));
    } else {
      const via = refreshed.find((r) => r.destination === '172.16.1.0/24');
      logEvent(simNow, tr('R1–R2 link DOWN — OSPF reconverged in {s} s; 172.16.1.0/24 now via {via}.', { s: SIMULATED_CONVERGENCE_S, via: via ? tr('{nextHop} (metric {metric})', { nextHop: via.nextHop, metric: via.metric }) : tr('no path') }));
    }
    bump();
  };

  const addRoute = () => {
    const { destination, nextHop, ad } = routeForm;
    if (!isValidCidr(destination)) {
      setFormError('Destination must be a network in CIDR form, e.g. 192.0.2.0/24.');
      return;
    }
    if (!isValidIp(nextHop)) {
      setFormError('Next hop must be a valid IPv4 address, e.g. 203.0.113.1.');
      return;
    }
    const adNum = Number(ad);
    if (!Number.isInteger(adNum) || adNum < 0 || adNum > 255) {
      setFormError('AD must be a whole number from 0 to 255.');
      return;
    }
    try {
      const next = addStaticRoute(routes, { destination, nextHop, interface: 'Gi0/1', ad: adNum });
      setRoutes(next);
      liveRef.current.routes = next;
      setFormError('');
      setRouteForm({ destination: '', nextHop: '', ad: 1 });
      const simNow = simRef.current;
      logEvent(simNow, tr('Static route added: {dest} via {nextHop} (AD {ad}){suffix}.', { dest: destination, nextHop, ad: adNum, suffix: adNum >= FLOATING_STATIC_AD ? tr(' — floating static') : '' }));
      bump();
    } catch (err) {
      setFormError(err.message);
    }
  };

  const removeRoute = (destination) => {
    const next = removeStaticRoute(routes, destination);
    setRoutes(next);
    liveRef.current.routes = next;
    const simNow = simRef.current;
    logEvent(simNow, tr('Static route removed: {dest}.', { dest: destination }));
    bump();
  };

  const reset = () => {
    simRef.current = freshSim();
    setRoutes(createRoutingTable());
    setLinksUp({ 'wan-primary': true, 'wan-backup': true, 'r1-r2': true, 'r1-r3': true });
    setNat(createNatTable());
    setAclOn(true);
    setLastWalk(null);
    setFormError('');
    cycleRef.current = 0;
    bump();
  };

  const metric = (label, value) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{label}</p>
      <p className="mt-0.5 text-base font-bold tabular-nums text-ink-1">{value}</p>
    </div>
  );

  const dots = sim.dots.map((dot) => {
    const pos = dotPosition(dot);
    return (
      <span
        key={dot.id}
        className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${dot.type === 'ok' ? 'bg-emerald-600' : 'bg-red-500'}`}
        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      />
    );
  });


  const selected = INTERFACES.find((iface) => iface.id === selectedIface) || INTERFACES[0];
  const selectedDown = Boolean(selected.linkId && linksUp[selected.linkId] === false);
  const anyLinkDown = !linksUp['wan-primary'] || !linksUp['wan-backup'] || !linksUp['r1-r2'];

  // 42U-cabinet workbench benchmark: hero router first (stage, left),
  // inspector task card right (~340px), depth collapsed below. Mobile
  // stacks object -> mission -> controls, single column, no h-scroll.
  return (
    <div>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div role="region" aria-label={tr('R1 — 1U edge router')} className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Tap an interface to inspect it')}</p>
            <div className="flex gap-1" role="group" aria-label={tr('Appliance view')}>
              {['front', 'rear', 'angle'].map((v) => (
                <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`min-h-11 rounded-lg px-3 py-2 text-[13px] font-semibold transition ${view === v ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>
                  {tr(v === 'front' ? 'Front' : v === 'rear' ? 'Rear' : 'Angle')}
                </button>
              ))}
            </div>
          </div>

          {/* Hero: 1U faceplate, CSS-gradient hardware, rack ears */}
          <div style={{ perspective: '900px' }}>
            <div
              className="flex overflow-hidden rounded-xl shadow-lg transition-transform duration-200"
              style={{
                background: 'linear-gradient(180deg,#3a4149 0%,#22262c 55%,#171a1f 100%)',
                transform: view === 'angle' ? 'rotateY(-14deg) rotateX(4deg)' : 'none',
              }}
            >
              <div aria-hidden="true" className="flex w-5 shrink-0 flex-col items-center justify-between bg-black/40 py-2">
                <span className="h-2 w-2 rounded-full bg-white/30" /><span className="h-2 w-2 rounded-full bg-white/30" />
              </div>
              <div className="min-w-0 flex-1 px-3 py-3 sm:px-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-base font-bold text-white"><Router size={17} /> R1</p>
                  <p className="font-mono text-[11px] text-white/70">{tr('edge router · 1U')}</p>
                  <span className="text-[11px] font-bold text-white/80">PWR <span className="text-emerald-300">●</span> SYS <span className={anyLinkDown ? 'text-red-300' : 'text-emerald-300'}>●</span></span>
                </div>
                {view === 'rear' ? (
                  <div className="mt-3">
                    <p className="text-[13px] font-semibold text-white">{tr('Rear panel · power, console and cables')}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {['PSU A', 'PSU B', 'CONSOLE', 'MGMT'].map((label) => (
                        <div key={label} className="rounded-lg border border-white/20 bg-black/40 px-2 py-2 text-center">
                          <p className="font-mono text-[11px] font-bold text-white">{label}</p>
                          <p className="mt-0.5 text-[11px] font-semibold text-emerald-300">{tr('Online')}</p>
                        </div>
                      ))}
                    </div>
                    <div aria-hidden="true" className="mt-3 space-y-1.5">
                      <div className="h-1.5 w-3/4 rounded-full bg-white/25" />
                      <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
                    </div>
                    <p className="mt-2 text-[12px] leading-snug text-white/75">{tr('Power and the console port live at the rear; every routed interface is on the front.')}</p>
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {INTERFACES.map((iface) => {
                      const down = iface.linkId && linksUp[iface.linkId] === false;
                      const isSelected = iface.id === selectedIface;
                      return (
                        <button
                          key={iface.id}
                          type="button"
                          onClick={() => setSelectedIface(iface.id)}
                          aria-pressed={isSelected}
                          aria-label={tr('Inspect interface {iface}', { iface: iface.id })}
                          className={`min-h-11 rounded-md border px-1.5 py-2 text-center transition ${isSelected ? 'border-sky-300 bg-white/15 ring-2 ring-sky-300' : down ? 'border-red-400/60 bg-red-500/10' : 'border-white/20 bg-black/40 hover:bg-black/60'}`}
                        >
                          <span className={`mx-auto block h-2 w-2 rounded-full ${down ? 'bg-red-400' : 'bg-emerald-400'}`} aria-hidden="true" />
                          <span className="mt-1 block font-mono text-[12px] font-bold leading-none text-white">{iface.id}</span>
                          <span className="mt-0.5 block font-mono text-[11px] leading-none text-white/60">{iface.network}</span>
                          <span className={`mt-0.5 block text-[11px] font-bold leading-none ${down ? 'text-red-300' : 'text-emerald-300'}`}>{down ? tr('DOWN') : tr('UP')}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                <p className="mt-2.5 text-[12px] leading-snug text-white/75">
                  {tr('Selected interface {iface} · {network} · {state}', { iface: selected.id, network: selected.network, state: selectedDown ? tr('DOWN') : tr('UP') })}
                  {' · '}{tr('Mgmt · Console')}
                </p>
              </div>
              <div aria-hidden="true" className="flex w-5 shrink-0 flex-col items-center justify-between bg-black/40 py-2">
                <span className="h-2 w-2 rounded-full bg-white/30" /><span className="h-2 w-2 rounded-full bg-white/30" />
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {metric(tr('packets sent'), sim.sent)}
            {metric(tr('forwarded'), sim.forwarded)}
            {metric(tr('dropped'), sim.dropped)}
          </div>
          <p className="mt-2 rounded-xl border border-black/10 glass-1 px-3 py-2 text-center text-[13px] text-ink-2">
            {tr('Routes in RIB:')} <strong className="text-ink-1">{activeRoutes.length}</strong> {tr('of {n}', { n: routes.length })}
            {' · '}{tr('NAT translations:')} <strong className="text-ink-1">{nat.entries.length}</strong>
            {' · '}{tr('Active default:')} <strong className="text-ink-1">{defaultRoute ? tr('via {nextHop} (AD {ad})', { nextHop: defaultRoute.nextHop, ad: defaultRoute.ad }) : tr('none — no WAN link up')}</strong>
          </p>

          {/* Topology under the hero, packet dots in flight */}
          <div className="relative mt-3 overflow-hidden rounded-xl border border-black/10 glass-1 p-3">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr('LAN · VLAN 10 / 20')}</p>
                <p className="mt-1 font-mono text-[12px] font-bold text-ink-1">10.0.0.5</p>
                <p className="font-mono text-[12px] font-bold text-ink-1">10.0.1.5</p>
                <p className="mt-1 text-[11px] text-ink-3">{tr('default gateway 10.0.0.1 / 10.0.1.1')}</p>
              </div>
              <div className="flex flex-col items-center rounded-xl border border-black/10 bg-white px-3 py-2">
                <Router size={26} className="text-ink-1" />
                <p className="mt-0.5 text-[13px] font-bold text-ink-1">R1</p>
                <p className="text-[11px] text-ink-3">{tr('edge router · 1U')}</p>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr('WAN · Internet')}</p>
                <p className="mt-1 flex items-center justify-center gap-1 font-mono text-[12px] font-bold text-ink-1"><Globe size={13} /> 8.8.8.8</p>
                <p className="text-[11px] text-ink-3">ISP 1 · 203.0.113.1</p>
                <p className="text-[11px] text-ink-3">ISP 2 · 198.51.100.1</p>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0">{dots}</div>
            <p className="mt-2 text-center text-[11px] text-ink-3">
              {tr('OSPF: R1–R2 100 Mbps (cost 10) · R1–R3 10 Mbps (cost 100) — 172.16.1.0/24 and 172.16.2.0/24 via R2, metric 20 / 30.')}
            </p>
          </div>

          {lastWalk && (
            <div className={`mt-3 rounded-xl border p-3 ${lastWalk.verdict === 'forwarded' ? 'border-black/10 glass-1' : 'border-red-500/40 bg-red-500/5'}`} role="status" aria-live="polite">
              <p className="flex items-start gap-1.5 text-[13px] font-semibold text-ink-1">
                {lastWalk.verdict === 'forwarded' ? <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-700" /> : <AlertTriangle size={15} className="mt-0.5 shrink-0 text-red-700" />}
                {lastWalk.srcIp} → {lastWalk.destIp}:{lastWalk.destPort} — {lastWalk.headline}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-2">{lastWalk.detail}</p>
            </div>
          )}

          <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Routing table — live')}</p>
            <div className="mt-2 max-h-56 overflow-auto">
              <table className="w-full min-w-[520px] text-left font-mono text-[11px] leading-relaxed text-ink-1">
                <thead>
                  <tr className="text-ink-3">
                    <th className="pr-2 font-semibold">{tr('Destination')}</th>
                    <th className="pr-2 font-semibold">{tr('Next hop')}</th>
                    <th className="pr-2 font-semibold">{tr('Intf')}</th>
                    <th className="pr-2 font-semibold">{tr('Source')}</th>
                    <th className="pr-2 font-semibold">AD</th>
                    <th className="pr-2 font-semibold">{tr('Metric')}</th>
                    <th className="font-semibold">{tr('Status')}</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.map((route, i) => {
                    const up = !(route.linkId && linksUp[route.linkId] === false);
                    const removable = route.source === 'static' && route.destination !== '0.0.0.0/0';
                    return (
                      <tr key={`${route.destination}-${route.nextHop}-${i}`} className={up ? '' : 'text-ink-3 line-through'}>
                        <td className="pr-2">{route.destination}{route.floating ? ' *' : ''}</td>
                        <td className="pr-2">{tr(route.nextHop)}</td>
                        <td className="pr-2">{route.interface}</td>
                        <td className="pr-2">{tr(route.source)}</td>
                        <td className="pr-2">{route.ad}</td>
                        <td className="pr-2">{route.metric}</td>
                        <td>
                          {up ? tr('Active') : tr('Inactive')}
                          {removable && (
                            <button type="button" onClick={() => removeRoute(route.destination)} aria-label={tr('Remove route {dest}', { dest: route.destination })} className="ml-2 min-h-11 rounded border border-black/10 px-2 py-1 text-[11px] font-semibold text-red-700 no-underline">
                              {tr('Remove')}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-1.5 text-[11px] text-ink-3">{tr('* floating static — AD 200, inactive while the primary default route is up. Longest prefix wins, then lowest AD, then lowest metric.')}</p>
          </div>
        </div>

        {/* Inspector: mission, live readout, one contextual action, controls */}
        <aside aria-label={tr('Router mission')} className="min-w-0 rounded-xl border border-black/10 glass-1 p-3">
          <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('Router mission')} · {tr('R1 — 1U edge router')}</p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Fail over without dropping the packet')}</h3>
          <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Send a packet out the default route, kill the primary WAN, and watch the floating static take over.')}</p>
          <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
            {!linksUp['wan-primary']
              ? tr('Primary WAN is down — the AD-200 floating static is the active default.')
              : !linksUp['r1-r2']
                ? tr('OSPF link R1–R2 is down — remote networks reconverged via R3.')
                : tr('Active default {route} · {n} route(s) in the RIB.', { route: defaultRoute ? tr('via {nextHop} (AD {ad})', { nextHop: defaultRoute.nextHop, ad: defaultRoute.ad }) : tr('none — no WAN link up'), n: activeRoutes.length })}
          </p>
          <div className="sticky bottom-3 z-10 mt-2 lg:static">
            {!linksUp['wan-primary'] ? (
              <button type="button" onClick={() => toggleWanLink('wan-primary', 'Primary WAN Gi0/1')} className="glass-btn min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold shadow">{tr('Restore the primary WAN')}</button>
            ) : (
              <button type="button" onClick={() => toggleWanLink('wan-primary', 'Primary WAN Gi0/1')} className="min-h-11 w-full rounded-lg border border-red-500/40 bg-red-500/5 px-3 py-2 text-[13px] font-semibold text-red-700 shadow">{tr('Kill the primary WAN — fail over')}</button>
            )}
          </div>

          <label className="mt-3 block">
            <span className="text-[13px] font-semibold text-ink-1">{tr('Selected interface')}</span>
            <select value={selectedIface} onChange={(e) => setSelectedIface(e.target.value)} aria-label={tr('Selected interface')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
              {INTERFACES.map((iface) => <option key={iface.id} value={iface.id}>{iface.id} · {iface.network}</option>)}
            </select>
          </label>

          <div className="mt-3 border-t border-black/10 pt-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Send a packet')}</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5" role="group" aria-label={tr('Source host')}>
              {HOSTS.map((host) => (
                <button
                  key={host.ip}
                  type="button"
                  onClick={() => setSrcHost(host.ip)}
                  aria-pressed={srcHost === host.ip}
                  className={`min-h-11 rounded-lg px-2 py-2 font-mono text-[12px] font-semibold leading-tight transition ${srcHost === host.ip ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}
                >
                  {host.ip}
                </button>
              ))}
            </div>
            <p className="mt-1 text-[12px] text-ink-3">{tr(HOSTS.find((h) => h.ip === srcHost)?.label || '')}</p>
            <div className="mt-2 grid grid-cols-[minmax(0,1fr)_84px] gap-2">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Destination IP')}</span>
                <input type="text" value={destIp} onChange={(e) => setDestIp(e.target.value)} aria-label={tr('Destination IP')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 font-mono text-[13px] text-ink-1" />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Port')}</span>
                <input type="number" min="1" max="65535" value={destPort} onChange={(e) => setDestPort(Number(e.target.value))} aria-label={tr('Destination port')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 font-mono text-[13px] text-ink-1" />
              </label>
            </div>
            <button type="button" onClick={() => sendPacket(srcHost, destIp, destPort)} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold">{tr('Send packet')}</button>

            <label className="mt-3 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Auto traffic — {n} pkt/s', { n: traffic })}</span>
              <input type="range" min="0" max="10" value={traffic} onChange={(e) => setTraffic(Number(e.target.value))} className="mt-0.5 min-h-11 w-full accent-[#374151]" aria-label={tr('Auto traffic in packets per second')} />
            </label>
            <div className="mt-1 grid grid-cols-3 gap-1.5">
              <button type="button" onClick={() => { for (let i = 0; i < 10; i += 1) sendPacket(srcHost, destIp, destPort); }} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-2 text-[13px] font-semibold text-ink-1">{tr('Burst ×10')}</button>
              <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-2 text-[13px] font-semibold text-ink-1">{paused ? tr('Resume') : tr('Pause')}</button>
              <button type="button" onClick={reset} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-2 text-[13px] font-semibold text-ink-1">{tr('Reset')}</button>
            </div>
          </div>

          <div className="mt-3 border-t border-black/10 pt-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Links — kill to fail over')}</p>
            <div className="mt-1.5 space-y-1.5">
              <button type="button" onClick={() => toggleWanLink('wan-primary', 'Primary WAN Gi0/1')} className={`min-h-11 w-full rounded-lg px-2 py-2 text-left text-[13px] font-semibold ${linksUp['wan-primary'] ? 'border border-black/10 glass-1 text-ink-1' : 'border border-red-500/40 bg-red-500/5 text-red-700'}`}>
                {linksUp['wan-primary'] ? tr('Kill primary WAN (Gi0/1)') : tr('Revive primary WAN (Gi0/1)')}
              </button>
              <button type="button" onClick={() => toggleWanLink('wan-backup', 'Backup WAN Gi0/2')} className={`min-h-11 w-full rounded-lg px-2 py-2 text-left text-[13px] font-semibold ${linksUp['wan-backup'] ? 'border border-black/10 glass-1 text-ink-1' : 'border border-red-500/40 bg-red-500/5 text-red-700'}`}>
                {linksUp['wan-backup'] ? tr('Kill backup WAN (Gi0/2)') : tr('Revive backup WAN (Gi0/2)')}
              </button>
              <button type="button" onClick={() => toggleOspfLink('r1-r2')} className={`min-h-11 w-full rounded-lg px-2 py-2 text-left text-[13px] font-semibold ${linksUp['r1-r2'] ? 'border border-black/10 glass-1 text-ink-1' : 'border border-red-500/40 bg-red-500/5 text-red-700'}`}>
                {linksUp['r1-r2'] ? tr('Kill OSPF link R1–R2') : tr('Revive OSPF link R1–R2')}
              </button>
            </div>
            <p className="mt-2 text-[12px] leading-snug text-ink-2">
              {tr('Router-on-a-stick: one physical trunk (Gi0/0) carries both VLANs as sub-interfaces — Gi0/0.10 for VLAN 10, Gi0/0.20 for VLAN 20 — so the router forwards between VLANs.')}
            </p>
            <p className="mt-1.5 text-[12px] leading-snug text-ink-2">
              {tr('OSPF link R1–R2:')} <strong className="text-ink-1">{linksUp['r1-r2'] ? tr('UP — 172.16.0.0/16 via R2') : tr('DOWN — reconverged via R3')}</strong>
            </p>
          </div>

          <details className="mt-3 rounded-lg border border-black/10 glass-1 p-2.5">
            <summary className="cursor-pointer flex min-h-11 items-center text-[13px] font-bold text-ink-1">{tr('Add a static route')}</summary>
            <div className="mt-1.5 space-y-2">
              <div className="grid grid-cols-[minmax(0,1fr)_64px] gap-2">
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink-1">{tr('Destination')}</span>
                  <input type="text" value={routeForm.destination} onChange={(e) => setRouteForm({ ...routeForm, destination: e.target.value })} placeholder="192.0.2.0/24" aria-label={tr('Static route destination')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 font-mono text-[13px] text-ink-1" />
                </label>
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink-1">AD</span>
                  <input type="number" min="0" max="255" value={routeForm.ad} onChange={(e) => setRouteForm({ ...routeForm, ad: Number(e.target.value) })} aria-label={tr('Static route AD')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 font-mono text-[13px] text-ink-1" />
                </label>
              </div>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Next hop')}</span>
                <input type="text" value={routeForm.nextHop} onChange={(e) => setRouteForm({ ...routeForm, nextHop: e.target.value })} placeholder="203.0.113.1" aria-label={tr('Static route next hop')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 font-mono text-[13px] text-ink-1" />
              </label>
              {formError && <p className="text-[12px] font-semibold text-red-700" role="alert">{localizeError(formError)}</p>}
              <button type="button" onClick={addRoute} className="min-h-11 w-full rounded-lg border border-black/10 glass-1 px-2 py-2 text-[13px] font-semibold text-ink-1">{tr('Add static route')}</button>
              <p className="text-[12px] leading-snug text-ink-3">{tr('Tip: AD 200 makes a floating static.')}</p>
            </div>
          </details>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-black/10 glass-1 px-2 py-1.5">
            <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-1"><Shield size={14} /> {tr('Guest ACL')}</span>
            <button type="button" onClick={() => setAclOn((v) => !v)} aria-pressed={aclOn} className={`min-h-11 rounded-lg px-3 py-2 text-[13px] font-semibold ${aclOn ? 'glass-btn' : 'border border-black/10 text-ink-2'}`}>
              {aclOn ? tr('On — Telnet denied') : tr('Off')}
            </button>
          </div>
        </aside>
      </div>

      {/* Depth, collapsed: NAT, config, log, brief, exercises, debrief */}
      <div className="mt-4 space-y-3">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('NAT translations (PAT overload)')}</summary>
          {nat.entries.length === 0 ? (
            <p className="mt-1.5 text-[13px] text-ink-3">{tr('None yet. Send a packet to the Internet and watch one public address ({ip}) serve many private hosts, told apart by port.', { ip: PUBLIC_IP })}</p>
          ) : (
            <ul className="mt-1.5 space-y-1 font-mono text-[12px] text-ink-1">
              {nat.entries.slice(-4).map((entry) => (
                <li key={`${entry.insideLocal}:${entry.insidePort}`}>
                  {entry.insideLocal}:{entry.insidePort} → {entry.insideGlobal}:{entry.globalPort}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-1.5 text-[12px] text-ink-3">{nat.entries.length === 1 ? tr('{n} active translation — inside local → inside global.', { n: nat.entries.length }) : tr('{n} active translations — inside local → inside global.', { n: nat.entries.length })}</p>
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('running-config — updates live')}</summary>
          <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900]">{routerConf(routes, nat.entries, createAcl(), linksUp)}</pre>
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Event log')}</summary>
          {sim.events.length === 0 ? (
            <p className="mt-1.5 text-[13px] text-ink-3">{tr('No events yet. Send a packet, kill a link, or add a route.')}</p>
          ) : (
            <ul className="mt-1.5 space-y-1.5">
              {sim.events.map((event) => (
                <li key={event.id} className="text-[13px] text-ink-2">
                  <span className="font-mono text-[11px] text-ink-3">{event.time}</span> — {event.text}
                </li>
              ))}
            </ul>
          )}
        </details>
        <details className="rounded-xl border border-black/10 glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Lab brief — the router')}</summary>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-2">
            {tr('A router is a Layer 3 device: it forwards packets between networks by destination IP. The control plane builds the routing table (RIB); the data plane forwards each packet via the FIB. Hosts send anything outside their own network to their default gateway — this router, on Gi0/0.10 or Gi0/0.20.')}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Objectives')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-ink-2">
                <li>{tr('Read a routing table: destination network, next hop, interface, metric, source.')}</li>
                <li>{tr('Predict a lookup with longest-prefix match, then administrative distance, then metric.')}</li>
                <li>{tr('Build a floating static that only takes over when the primary route is withdrawn.')}</li>
                <li>{tr('Watch OSPF reconverge on a new path when a link fails.')}</li>
                <li>{tr("Trace NAT overload and an ACL deny from the packet's point of view.")}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Exam lens')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-ink-2">
                <li>{tr('AD: connected 0, static 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120.')}</li>
                <li>{tr('Metric only compares routes from the same protocol; AD is compared first.')}</li>
                <li>{tr('A floating static needs an AD above the dynamic protocol it backs up — above 110 for OSPF.')}</li>
                <li>{tr('OSPF is link-state (Dijkstra); cost rises as bandwidth falls. RIP is distance-vector, hop count, max 15.')}</li>
                <li>{tr('ACLs are top-down, first match wins, implicit deny at the end; standard matches source only, extended matches protocol, source, destination and port.')}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl border border-black/10 glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Exercises — in order')}</summary>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[13px] leading-relaxed text-ink-2">
            <li><strong className="text-ink-1">{tr('Longest-prefix match.')}</strong> {tr('Add a static route for 8.8.8.8/32 via 203.0.113.1 (AD 1). Send a packet to 8.8.8.8 and watch the /32 win over the default — then send to 8.8.8.9 and watch it fall back to 0.0.0.0/0.')}</li>
            <li><strong className="text-ink-1">{tr('Floating-static failover.')}</strong> {tr('Kill the primary WAN (Gi0/1). The AD-200 floating static via ISP 2 becomes the active default — send a packet to the Internet and confirm the next hop is 198.51.100.1. Revive Gi0/1 and watch the primary take over again.')}</li>
            <li><strong className="text-ink-1">{tr('OSPF reconvergence.')}</strong> {tr('Send a packet to 172.16.1.10 (via R2, metric 20), then kill the R1–R2 link. OSPF reconverges via R3 — same destination, higher cost. Revive the link and watch it swing back.')}</li>
            <li><strong className="text-ink-1">{tr('NAT overload.')}</strong> {tr('Send packets from both VLAN hosts to 8.8.8.8. Every translation shares the one public address {ip} with a different source port — that is PAT.', { ip: PUBLIC_IP })}</li>
            <li><strong className="text-ink-1">{tr('ACL drill.')}</strong> {tr('Switch the source to the guest host (10.0.1.5) and send to port 23: denied by rule 1. Send to port 80: permitted. Turn the ACL off and watch Telnet pass.')}</li>
          </ol>
        </details>

        <details className="rounded-xl border border-black/10 glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Debrief — what you should have seen')}</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-ink-2">
            <li>{tr('The most specific route always wins the lookup, whatever its AD or metric.')}</li>
            <li>{tr('For the same destination, the lowest AD wins — a RIP route with a lower metric still loses to OSPF.')}</li>
            <li>{tr('The floating static sat idle in the table until the primary default was withdrawn, then took over without any config change.')}</li>
            <li>{tr('OSPF reconverged on a longer, costlier path instead of dropping the remote networks.')}</li>
            <li>{tr('Many private hosts shared one public address, and the ACL stopped Telnet while letting the web through.')}</li>
          </ul>
        </details>

        <details className="rounded-xl border border-black/10 glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Check yourself')}</summary>
          <div className="mt-2 space-y-2">
            <CheckYourself
              question="Two routes reach 172.16.1.0/24: OSPF (AD 110, metric 20) and RIP (AD 120, metric 3). Which one forwards the packet, and why?"
              answer="OSPF. Administrative distance is compared before metric — metric only compares routes learned from the same protocol. RIP's lower metric never gets a say because its AD is higher."
            />
            <CheckYourself
              question="The primary default route is a static with AD 1 via Gi0/1. Why is the backup static given AD 200 instead of AD 1?"
              answer="With AD 1 both would tie and the backup would share traffic or win unpredictably. AD 200 keeps it inactive while the primary is up, and above OSPF's 110 so it also stays behind any dynamic route — it only becomes active when the better routes are withdrawn. That is what makes it a floating static."
            />
            <CheckYourself
              question="The table holds 8.8.8.8/32 via ISP 1 and 0.0.0.0/0 via ISP 1. A packet arrives for 8.8.8.8. Which route is used?"
              answer="The /32 host route. Longest-prefix match decides first: 32 matching bits beats 0 matching bits, regardless of AD or metric."
            />
            <CheckYourself
              question="Ten hosts on 10.0.0.0/24 browse the web through one public address. What translates them, and how do replies find the right host?"
              answer="NAT overload (PAT). Each outbound flow is mapped to the single inside-global address with a unique source port; return traffic is demultiplexed by that port back to the right inside-local host."
            />
          </div>
        </details>
      </div>
    </div>
  );
}
