import React, { useEffect, useRef, useState } from 'react';
const EquipmentModel = React.lazy(() => import('../three/EquipmentModel'));
import { Activity, AlertTriangle, BatteryCharging, CheckCircle2, PlugZap } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  RATED_VA,
  RATED_WATTS,
  POWER_FACTOR,
  MODULE_VA,
  MAX_EXTRA_LOAD_VA,
  TOPOLOGIES,
  topologyById,
  transferTimeMs,
  sineWave,
  createUps,
  loadVa,
  loadPercent,
  loadWatts,
  activeModules,
  activeCapacityVa,
  isOverloaded,
  powerSource,
  runtimeMinutes,
  trySetExtraLoad,
  failModule,
  restoreModule,
  toggleServer,
  restartServers,
  hotSwapBattery,
  triggerEpo,
  stepUps,
  upsConf,
} from '@/lib/ups';

const TICK_MS = 100;
/** Simulated seconds per tick: demo time runs 100x, so a blackout drill finishes in under a minute. */
const SIM_SECONDS_PER_TICK = 10;
const MAX_EVENTS = 6;

// Event lines are stored in English and translated at render, so switching
// language re-translates the whole log.
function translateEvent(tr, text) {
  let m;
  if ((m = text.match(/^Topology → (.+) \((.+)\): (\S+) ms transfer, (.+)\.$/)))
    return tr('Topology → {label} ({detail}): {ms} ms transfer, {sine}.',
      { label: tr(m[1]), detail: tr(m[2]), ms: m[3], sine: tr(m[4]) });
  if ((m = text.match(/^Mains failed — (.+): (\S+) ms transfer, load on battery\. (\S+) min of runtime at the current load\.$/)))
    return tr('Mains failed — {label}: {ms} ms transfer, load on battery. {min} min of runtime at the current load.',
      { label: tr(m[1]), ms: m[2], min: m[3] });
  if ((m = text.match(/^Module (\w) FAILED — the surviving module can only carry ([\d,]+) VA, but the load is ([\d,]+) VA\. OVERLOAD — shed load now\.$/)))
    return tr('Module {id} FAILED — the surviving module can only carry {cap} VA, but the load is {load} VA. OVERLOAD — shed load now.',
      { id: m[1], cap: m[2], load: m[3] });
  if ((m = text.match(/^Module (\w) failed — module (\w) carries the full ([\d,]+) VA load \(N\+1\)\.$/)))
    return tr('Module {id} failed — module {survivor} carries the full {load} VA load (N+1).',
      { id: m[1], survivor: m[2], load: m[3] });
  if ((m = text.match(/^Module (\w) restored — N\+1 redundancy back in place\.$/)))
    return tr('Module {id} restored — N+1 redundancy back in place.', { id: m[1] });
  if ((m = text.match(/^(Server \d+) cannot start — the UPS is off\.$/)))
    return tr('{server} cannot start — the UPS is off.', { server: tr(m[1]) });
  if ((m = text.match(/^(Server \d+) powered off by hand \((\S+) VA shed\)\.$/)))
    return tr('{server} powered off by hand ({va} VA shed).', { server: tr(m[1]), va: m[2] });
  if ((m = text.match(/^(Server \d+) powered on \((\S+) VA\)\.$/)))
    return tr('{server} powered on ({va} VA).', { server: tr(m[1]), va: m[2] });
  if ((m = text.match(/^(\d+) servers? restarted on (\w+) power\.$/)))
    return tr(m[1] === '1' ? '{n} server restarted on {source} power.' : '{n} servers restarted on {source} power.', { n: m[1], source: tr(m[2]) });
  if ((m = text.match(/^Power restored \((\w+)\) — graceful shutdown aborted with (\d+) servers? still off\. Restart them by hand\.$/)))
    return tr(m[2] === '1'
      ? 'Power restored ({source}) — graceful shutdown aborted with {n} server still off. Restart them by hand.'
      : 'Power restored ({source}) — graceful shutdown aborted with {n} servers still off. Restart them by hand.',
      { source: tr(m[1]), n: m[2] });
  if ((m = text.match(/^Battery at (\d+)% — graceful shutdown started: the UPS is signalling the servers to power off cleanly, one by one\.$/)))
    return tr('Battery at {pct}% — graceful shutdown started: the UPS is signalling the servers to power off cleanly, one by one.', { pct: m[1] });
  if ((m = text.match(/^Graceful shutdown: (Server \d+) powered off cleanly\.$/)))
    return tr('Graceful shutdown: {server} powered off cleanly.', { server: tr(m[1]) });
  if ((m = text.match(/^All (\d+) servers shut down cleanly — battery preserved at (\d+)%\.$/)))
    return tr('All {n} servers shut down cleanly — battery preserved at {pct}%.', { n: m[1], pct: m[2] });
  if ((m = text.match(/^Overload blocked — ([\d,]+) VA would pass the ([\d,]+) VA rating\.$/)))
    return tr('Overload blocked — {va} VA would pass the {rating} VA rating.', { va: m[1], rating: m[2] });
  return tr(text);
}

function freshSim() {
  return {
    ups: createUps('online'),
    events: [],
    nextId: 1,
  };
}

export default function UpsSimulator() {
  const tr = useVizT();
  const [topology, setTopology] = useState('online');
  const [extraLoad, setExtraLoad] = useState(0);
  const [overloadNote, setOverloadNote] = useState(null);
  const [paused, setPaused] = useState(false);
  const [revealed, setRevealed] = useState({});
  const [view, setView] = useState('front');
  const [angled, setAngled] = useState(false);
  const [selectedModule, setSelectedModule] = useState('A');
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim());
  const bump = () => setVersion((v) => v + 1);

  const logEvent = (sim, text) => {
    if (!text) return;
    sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
    sim.nextId += 1;
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      const events = stepUps(sim.ups, SIM_SECONDS_PER_TICK);
      for (const event of events) logEvent(sim, event);
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const sim = simRef.current;
  const { ups } = sim;
  const source = powerSource(ups);
  const va = loadVa(ups);
  const pct = loadPercent(ups);
  const watts = loadWatts(ups);
  const runtime = runtimeMinutes(ups);
  const overloaded = isOverloaded(ups);
  const serversOff = ups.servers.filter((s) => !s.on).length;
  const activeMods = activeModules(ups);

  const changeTopology = (id) => {
    const topo = topologyById(id);
    ups.topology = topo.id;
    setTopology(topo.id);
    logEvent(sim, `Topology → ${topo.label} (${topo.detail}): ${topo.transferMs} ms transfer, ${topo.sine.toLowerCase()}.`);
    bump();
  };

  const changeExtraLoad = (value) => {
    const serversVa = va - ups.extraLoadVa;
    if (!trySetExtraLoad(ups, value)) {
      setOverloadNote(`Overload blocked — ${serversVa + value} VA would pass the ${RATED_VA.toLocaleString('en-US')} VA rating.`);
      bump();
      return;
    }
    setOverloadNote(null);
    setExtraLoad(ups.extraLoadVa);
    bump();
  };

  const toggleMains = () => {
    ups.mains = !ups.mains;
    if (!ups.mains) {
      const topo = topologyById(ups.topology);
      logEvent(sim, `Mains failed — ${topo.label}: ${topo.transferMs} ms transfer, load on battery. ${runtimeMinutes(ups)} min of runtime at the current load.`);
    } else {
      logEvent(sim, 'Mains restored — load back on mains power, battery recharging.');
    }
    bump();
  };

  const toggleGenerator = () => {
    ups.generator = !ups.generator;
    logEvent(sim, ups.generator
      ? 'Generator started — load transferred to the generator, battery recharging to 100%.'
      : 'Generator stopped — the UPS is back on mains or battery.');
    bump();
  };

  const epo = () => {
    logEvent(sim, triggerEpo(ups));
    bump();
  };

  const hotSwap = () => {
    logEvent(sim, hotSwapBattery(ups));
    bump();
  };

  const reset = () => {
    simRef.current = freshSim();
    setTopology('online');
    setExtraLoad(0);
    setOverloadNote(null);
    bump();
  };

  const toggleReveal = (key) => setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));

  const metric = (label, value, tone) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr(label)}</p>
      <p className={`mt-0.5 text-base font-bold tabular-nums ${tone || 'text-ink-1'}`}>{value}</p>
    </div>
  );

  const checkYourself = [
    {
      q: 'The LCD shows 32% load and 58 minutes of runtime. You add servers until the load hits 64%. What happens to the runtime — and why?',
      a: 'It roughly halves, to about 29 minutes. Runtime is battery energy divided by load, so doubling the load drains the same battery twice as fast. The runtime buys a graceful shutdown, not a workday.',
    },
    {
      q: 'Mains fails. Why does the online (double-conversion) UPS switch in 0 ms while the standby UPS takes about 10 ms?',
      a: 'The online UPS always runs the load off its inverter, from the battery — there is nothing to switch. The standby UPS sits idle on mains power and has to detect the failure, then switch the load over to battery, which takes milliseconds.',
    },
    {
      q: 'Why is the UPS runtime for a graceful shutdown, not for working through the outage — and what takes over for a long outage?',
      a: 'The lesson sizes it at 10–120 minutes at 50% load: long enough for the UPS to signal the servers (SNMP) and shut them down cleanly. For a long outage a generator takes over and recharges the battery.',
    },
    {
      q: 'One UPS module fails in an N+1 pair at 32% load. Why does nothing go down — and when would it?',
      a: 'The surviving module carries the full 720 VA load, well inside its 1,500 VA rating. It only fails if the load is past one module’s rating — try it above 1,500 VA and the survivor overloads.',
    },
  ];

  const batteryBarColor = ups.batteryPct > 50 ? '#16A34A' : ups.batteryPct > 20 ? '#D97706' : '#DC2626';
  const flowColor = source === 'mains' ? '#16A34A' : source === 'generator' ? '#7C3AED' : source === 'battery' ? '#D97706' : '#9CA3AF';

  // Workbench shell (42U benchmark): hero object first in the DOM (alerts,
  // counters, 2U faceplate), then the inspector task card + controls, then
  // depth (power flow, servers, collapsed log/config). Desktop pins the
  // stage left and a 340px inspector right; mobile stacks object, mission,
  // depth in one column. Brief/exercises/debrief stay collapsed below.
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1">
          {/* Middle: counters, power flow, derived metrics */}
          <div className="min-w-0">
            {ups.epo && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/5 p-3" role="alert">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-700" />
                <p className="text-[13px] leading-snug text-red-700">
                  <strong>{tr("Emergency power off.")}</strong> {tr("Power was cut to everything at once — no graceful shutdown. Reset the UPS before restarting anything.")}
                </p>
              </div>
            )}
            {overloaded && !ups.epo && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/5 p-3" role="alert">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-700" />
                <p className="text-[13px] leading-snug text-red-700">
                  <strong>{tr("Overload.")}</strong> {tr(activeMods.length === 1 ? "The load is {va} VA but the {n} module up can only carry {cap} VA. Shed load or restore a module." : "The load is {va} VA but the {n} modules up can only carry {cap} VA. Shed load or restore a module.", { va: va.toLocaleString('en-US'), n: activeMods.length, cap: activeCapacityVa(ups).toLocaleString('en-US') })}
                </p>
              </div>
            )}
            {source === 'battery' && !ups.epo && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/5 p-3" role="alert">
                <BatteryCharging size={16} className="mt-0.5 shrink-0 text-amber-700" />
                <p className="text-[13px] leading-snug text-amber-700">
                  <strong>{tr("On battery power")}</strong> — {runtime === Infinity ? tr('no load to drain it') : tr('{min} min of runtime left', { min: runtime })}.
                  {tr("The UPS is buying time for a graceful shutdown, not for working through the outage.")}
                </p>
              </div>
            )}
            {ups.shuttingDown && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/5 p-3" role="alert">
                <PlugZap size={16} className="mt-0.5 shrink-0 text-amber-700" />
                <p className="text-[13px] leading-snug text-amber-700">
                  <strong>{tr("Graceful shutdown in progress")}</strong> {tr("— the UPS is signalling the servers to power off cleanly, one by one.")}
                </p>
              </div>
            )}
            {source === 'generator' && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-violet-500/40 bg-violet-500/5 p-3">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-violet-700" />
                <p className="text-[13px] leading-snug text-violet-700">
                  <strong>{tr("On generator power")}</strong> {tr("— the generator carries the load and the battery is recharging to 100%.")}
                </p>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2">
              {metric('load', `${va.toLocaleString('en-US')} VA`, overloaded ? 'text-red-700' : 'text-ink-1')}
              {metric('load %', `${pct}%`)}
              {metric('battery', `${Math.round(ups.batteryPct)}%`, ups.batteryPct <= 20 ? 'text-red-700' : 'text-ink-1')}
            </div>
            {/* Derived metrics, directly */}
            <div className="mt-2 grid grid-cols-3 gap-2">
              {metric('runtime left', runtime === Infinity ? '—' : tr('{min} min', { min: runtime }), ups.batteryPct <= 20 && source === 'battery' ? 'text-red-700' : 'text-ink-1')}
              {metric('watts', `${watts.toLocaleString('en-US')} W`)}
              {metric('transfer time', `${transferTimeMs(topology)} ms`)}
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <React.Suspense fallback={<p>{tr('Loading equipment model')}</p>}>
                <EquipmentModel device="ups" lamps={{'supply-status': source === 'off' || (source === 'battery' && ups.batteryPct === 0) ? 'off' : source === 'battery' ? 'fault' : undefined}} />
              </React.Suspense>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("UPS front panel")}</p>
                <div className="flex gap-1.5" role="group" aria-label={tr("UPS view")}>
                  {['front', 'rear'].map((v) => (
                    <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`min-h-11 rounded-lg px-3 py-1.5 text-[13px] font-semibold ${view === v ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>{tr(v === 'front' ? "Front" : "Rear")}</button>
                  ))}
                  <button type="button" aria-pressed={angled} onClick={() => setAngled(!angled)} className={`min-h-11 rounded-lg px-3 py-1.5 text-[13px] font-semibold ${angled ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>{tr("Angle")}</button>
                </div>
              </div>
              <div className="mt-2 rounded-lg border border-black/40 bg-[linear-gradient(180deg,#596368,#323b40_30%,#333e42_78%,#151a1d)] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-transform duration-200" style={angled ? { transform: 'perspective(900px) rotateY(-14deg)' } : undefined}>
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-bold text-white">{tr("2U rack UPS · {va} VA / {w} W", { va: RATED_VA.toLocaleString('en-US'), w: RATED_WATTS.toLocaleString('en-US') })}</p>
                  <BatteryCharging size={16} className="text-emerald-300" />
                </div>
                {view === 'rear' ? (
                  <div className="mt-2">
                    <div className="grid grid-cols-4 gap-1.5" aria-label={tr("Rear panel — 8 IEC C13 outlets")}>
                      {Array.from({ length: 8 }, (_, i) => (
                        <span key={i} className={`flex h-11 items-center justify-center rounded border text-[11px] font-bold ${!ups.epo && i < 7 - serversOff ? 'border-emerald-400/60 bg-black/40 text-emerald-300' : 'border-white/20 bg-black/40 text-white/40'}`}>C13</span>
                      ))}
                    </div>
                    <p className="mt-2 text-[12px] leading-snug text-white/80">{tr("Rear: mains inlet, 8 IEC C13 outlets to the PDU, EPO port and SNMP card. Colour shows which outlets are live.")}</p>
                  </div>
                ) : (<>
                {/* LCD, as in the lesson example: load + battery. */}
                <div className="mt-2 rounded-lg bg-[#002B36] px-3 py-2 font-mono text-[#859900]">
                  <p className="text-[13px] font-bold">{tr("LOAD {pct}% · {va} VA", { pct, va: va.toLocaleString('en-US') })}</p>
                  <p className="text-[13px] font-bold">{tr("BATT {pct}% · {runtime}", { pct: Math.round(ups.batteryPct), runtime: runtime === Infinity ? '—' : tr('{min} MIN', { min: runtime }) })}</p>
                  <p className="mt-0.5 text-[11px]">{ups.epo ? tr('EPO — OUTPUT OFF') : tr(source).toUpperCase()} · {tr(sineWave(topology)).toUpperCase()}</p>
                </div>
                <div className="mt-2 space-y-1.5">
                  {ups.modules.map((module) => (
                    <div key={module.id} className={`rounded-lg border px-2 py-1.5 ${selectedModule === module.id ? 'border-sky-400 ring-1 ring-sky-400' : 'border-white/20'} bg-black/25`}>
                      <div className="flex items-center gap-2 text-[13px]">
                        <button type="button" aria-pressed={selectedModule === module.id} aria-label={tr("Inspect module {id}", { id: module.id })} onClick={() => setSelectedModule(module.id)} className="flex min-h-11 items-center gap-2 text-left">
                          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${module.up ? 'bg-emerald-400' : 'bg-red-500'}`} />
                          <span className="whitespace-nowrap font-bold text-white">{tr("Module {id}", { id: module.id })}</span>
                          <span className="text-white/70">{MODULE_VA.toLocaleString('en-US')} VA</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            logEvent(sim, module.up ? failModule(ups, module.id) : restoreModule(ups, module.id));
                            bump();
                          }}
                          className="ml-auto min-h-11 shrink-0 rounded-lg border border-white/30 bg-white/10 px-2 py-0.5 text-[12px] font-semibold text-white"
                        >
                          {module.up ? tr('Fail module') : tr('Restore module')}
                        </button>
                      </div>
                      <p className="mt-0.5 pl-4 text-[11px] leading-snug text-white/70">{module.up ? tr('carrying load') : tr('FAILED — the survivor carries everything')}</p>
                    </div>
                  ))}
                </div>
                </>)}
                <p className="mt-2 border-t border-white/20 pt-2 text-[11px] leading-snug text-white/60">
                  {tr("Hot-swappable VRLA 12 V battery modules (LiFePO4 option). EPO port kills power to everything. Signals servers over SNMP / web / SSH to shut down cleanly.")}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          {/* Inspector task card: mission, live readout, one contextual action. */}
          <aside aria-label={tr("Rack UPS")} className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr("UPS mission")} · {tr("Rack UPS")}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr("Keep the load alive through the blackout")}</h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr("Cut the mains, watch the runtime buy a graceful shutdown, then hand off to the generator before the battery dies.")}</p>
            <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
              {ups.epo
                ? tr("EPO latched — output off. Reset the UPS before restarting anything.")
                : overloaded
                  ? tr("Overload: {va} VA on {cap} VA of surviving capacity — shed load or restore a module.", { va: va.toLocaleString('en-US'), cap: activeCapacityVa(ups).toLocaleString('en-US') })
                  : source === 'battery'
                    ? tr("On battery: {pct}% charge, {min} min of runtime at {va} VA.", { pct: Math.round(ups.batteryPct), min: runtime === Infinity ? '—' : runtime, va: va.toLocaleString('en-US') })
                    : tr("{source} power · {va} VA ({pct}%) · battery {batt}% · {n} of 7 servers on.", { source: tr(source), va: va.toLocaleString('en-US'), pct, batt: Math.round(ups.batteryPct), n: 7 - serversOff })}
            </p>
            <label className="mt-2 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr("Selected module")}</span>
              <select value={selectedModule} onChange={(e) => setSelectedModule(e.target.value)} aria-label={tr("Selected module")} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                {ups.modules.map((m) => <option key={m.id} value={m.id}>{tr("Module {id}", { id: m.id })} · {m.up ? tr('carrying load') : tr('FAILED — the survivor carries everything')}</option>)}
              </select>
            </label>
            {ups.epo ? (
              <button type="button" onClick={reset} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Reset the UPS")}</button>
            ) : overloaded ? (
              <button type="button" onClick={() => changeExtraLoad(0)} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Shed the extra load")}</button>
            ) : source === 'battery' ? (
              <button type="button" onClick={toggleGenerator} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Start generator")}</button>
            ) : serversOff > 0 ? (
              <button type="button" onClick={() => { logEvent(sim, restartServers(ups)); bump(); }} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Restart servers")}</button>
            ) : (
              <button type="button" onClick={toggleMains} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Simulate blackout")}</button>
            )}
          </aside>

          {/* Left rail: topology + power controls */}
          <div className="rounded-xl glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("UPS topology")}</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5" role="group" aria-label={tr("UPS topology")}>
              {TOPOLOGIES.map((topo) => (
                <button
                  key={topo.id}
                  type="button"
                  onClick={() => changeTopology(topo.id)}
                  aria-pressed={topology === topo.id}
                  title={tr(topo.blurb)}
                  className={`min-h-11 rounded-lg px-1 py-1.5 text-[12px] font-semibold leading-tight transition ${
                    topology === topo.id ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'
                  }`}
                >
                  {tr(topo.label)}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-snug text-ink-2">{tr(topologyById(topology).blurb)}</p>

            <div className="mt-3 border-t border-black/10 pt-3">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr("Extra load — {va} VA", { va: extraLoad })}</span>
                <input
                  type="range"
                  min="0"
                  max={MAX_EXTRA_LOAD_VA}
                  step="10"
                  value={extraLoad}
                  onChange={(e) => changeExtraLoad(Number(e.target.value))}
                  className="mt-0.5 min-h-11 w-full accent-[#7C3AED]"
                  aria-label={tr("Extra load in volt-amps")}
                />
                <span className="text-[11px] leading-snug text-ink-3">
                  {tr("Total load {va} VA ({pct}%) of the {rating} VA rating. Push past the rating and the overload is blocked.", { va: va.toLocaleString('en-US'), pct, rating: RATED_VA.toLocaleString('en-US') })}
                </span>
              </label>
              {overloadNote && (
                <p className="mt-1.5 rounded-lg border border-red-500/40 bg-red-500/5 px-2 py-1 text-[12px] font-semibold leading-snug text-red-700" role="alert">
                  {translateEvent(tr, overloadNote)}
                </p>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-black/10 pt-3">
              <button
                type="button"
                onClick={toggleMains}
                className={`min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold leading-tight ${ups.mains ? 'border border-black/10 glass-1 text-ink-1' : 'bg-amber-500/15 text-amber-700'}`}
              >
                {ups.mains ? tr("Simulate blackout") : tr("Restore mains")}
              </button>
              <button
                type="button"
                onClick={toggleGenerator}
                aria-pressed={ups.generator}
                className={`min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold leading-tight ${ups.generator ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-1'}`}
              >
                {ups.generator ? tr("Stop generator") : tr("Start generator")}
              </button>
              <button
                type="button"
                onClick={hotSwap}
                className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold leading-tight text-ink-1"
              >{tr("Hot-swap battery")}</button>
              <button
                type="button"
                onClick={() => { logEvent(sim, restartServers(ups)); bump(); }}
                disabled={serversOff === 0 || ups.epo}
                className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold leading-tight text-ink-1 disabled:opacity-40"
              >{tr("Restart servers")}</button>
              <button
                type="button"
                onClick={epo}
                disabled={ups.epo}
                className="col-span-2 rounded-lg border border-red-500/40 bg-red-500/5 px-2 py-1.5 text-[13px] font-semibold leading-tight text-red-700 disabled:opacity-40"
              >{tr("Emergency power off")}</button>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                {paused ? tr("Resume") : tr("Pause")}
              </button>
              <button type="button" onClick={reset} className="min-h-11 rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">{tr("Reset")}</button>
            </div>
          </div>

        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-2">
            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <div className="mb-1 flex items-baseline justify-between">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Mains → UPS → PDU → servers")}</p>
                <p className="text-[11px] text-ink-3">{tr("power source: {source}", { source: tr(source) })}</p>
              </div>
              <svg viewBox="0 0 640 240" className="w-full" role="img" aria-label={tr("Power flow: mains and generator feed the UPS, which feeds the PDU and seven servers")}>
                {/* Mains feed */}
                <line x1="118" y1="120" x2="240" y2="120" stroke={ups.mains ? '#16A34A' : '#9CA3AF'} strokeWidth="3" strokeDasharray={ups.mains ? undefined : '5 4'} />
                {/* Generator feed */}
                <line x1="118" y1="185" x2="240" y2="150" stroke={ups.generator ? '#7C3AED' : '#D1D5DB'} strokeWidth="3" strokeDasharray={ups.generator ? undefined : '5 4'} />
                {/* UPS to PDU */}
                <line x1="400" y1="120" x2="452" y2="120" stroke={flowColor} strokeWidth="3" />
                {/* PDU to servers */}
                {ups.servers.map((server, i) => (
                  <line key={server.id} x1="500" y1="120" x2="548" y2={24 + i * 30} stroke={server.on ? flowColor : '#D1D5DB'} strokeWidth="1.5" />
                ))}
                {/* Mains box */}
                <g>
                  <rect x="18" y="95" width="100" height="50" rx="10" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  <text x="68" y="115" textAnchor="middle" fontSize="13" fontWeight="800" fill="#111827">{tr("MAINS")}</text>
                  <text x="68" y="133" textAnchor="middle" fontSize="10" fill={ups.mains ? '#16A34A' : '#DC2626'} fontWeight="700">{ups.mains ? tr('live') : tr('FAILED')}</text>
                </g>
                {/* Generator box */}
                <g>
                  <rect x="18" y="160" width="100" height="50" rx="10" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  <text x="68" y="180" textAnchor="middle" fontSize="13" fontWeight="800" fill="#111827">{tr("GENERATOR")}</text>
                  <text x="68" y="198" textAnchor="middle" fontSize="10" fill={ups.generator ? '#7C3AED' : '#5B6472'} fontWeight="700">{ups.generator ? tr('running') : tr('standby')}</text>
                </g>
                {/* UPS box */}
                <g>
                  <rect x="240" y="70" width="160" height="100" rx="10" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  <text x="320" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#111827">UPS · 2U</text>
                  <text x="320" y="109" textAnchor="middle" fontSize="10" fill="#5B6472">{tr(topologyById(topology).label)} · {tr(sineWave(topology))}</text>
                  <rect x="258" y="120" width="124" height="12" rx="6" fill="rgba(0,0,0,0.08)" />
                  <rect x="258" y="120" width={Math.max(0, (124 * ups.batteryPct) / 100)} height="12" rx="6" fill={batteryBarColor} />
                  <text x="320" y="150" textAnchor="middle" fontSize="10" fill="#5B6472">
                    {tr("battery {pct}% · {runtime}", { pct: Math.round(ups.batteryPct), runtime: runtime === Infinity ? tr('no load') : tr('{min} min left', { min: runtime }) })}
                  </text>
                  <text x="320" y="163" textAnchor="middle" fontSize="10" fill="#5B6472">
                    {tr("modules {ids} up · N+1", { ids: activeMods.map((m) => m.id).join(' + ') || tr('none') })}
                  </text>
                </g>
                {/* PDU strip */}
                <g>
                  <rect x="452" y="88" width="48" height="64" rx="8" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  <text x="476" y="108" textAnchor="middle" fontSize="11" fontWeight="800" fill="#111827">PDU</text>
                  <text x="476" y="124" textAnchor="middle" fontSize="9" fill="#5B6472">8 x C13</text>
                  <text x="476" y="138" textAnchor="middle" fontSize="9" fill="#5B6472">{tr('{n}/7 on', { n: ups.servers.filter((s) => s.on).length })}</text>
                </g>
                {/* Servers */}
                {ups.servers.map((server, i) => (
                  <g key={server.id}>
                    <rect x="548" y={10 + i * 30} width="74" height="26" rx="6" fill={server.on ? '#FFFFFF' : '#F3F4F6'} stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                    <circle cx="560" cy={23 + i * 30} r="4" fill={server.on ? '#16A34A' : '#9CA3AF'} />
                    <text x="570" y={27 + i * 30} fontSize="10" fontWeight="700" fill="#111827">{server.id}</text>
                    <text x="612" y={27 + i * 30} textAnchor="end" fontSize="9" fill="#5B6472">{server.va} VA</text>
                  </g>
                ))}
              </svg>
              <p className="mt-1 text-xs leading-snug text-ink-2">
                {tr("The UPS cleans the power (sags and brownouts never reach the servers) and switches to battery the instant the mains fails — in {ms} ms on the {topology} topology. The PDU splits the protected output across 8 IEC C13 outlets.", { ms: transferTimeMs(topology), topology: tr(topologyById(topology).label.toLowerCase()) })}
              </p>
            </div>
            <div className="rounded-xl border border-black/10 glass-1 p-3">
              <div className="flex items-baseline justify-between">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Protected servers")}</p>
                <p className="text-[11px] text-ink-3">{tr("{n} of 7 on", { n: ups.servers.filter((s) => s.on).length })}</p>
              </div>
              <div className="mt-1.5 space-y-1">
                {ups.servers.map((server) => (
                  <div key={server.id} className="flex items-center gap-2 text-[12px]">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${server.on ? 'bg-emerald-600' : 'bg-gray-400'}`} />
                    <span className="font-bold text-ink-1">{server.id}</span>
                    <span className="text-ink-2">{tr('{va} VA · {state}', { va: server.va, state: tr(server.on ? 'on' : 'off') })}</span>
                    <button
                      type="button"
                      onClick={() => { logEvent(sim, toggleServer(ups, server.id)); bump(); }}
                      aria-label={tr('{action} {id}', { action: tr(server.on ? 'Power off' : 'Power on'), id: server.id })}
                      className="ml-auto min-h-11 rounded-lg border border-black/10 px-2 py-0.5 text-[11px] font-semibold text-ink-1"
                    >
                      {server.on ? tr('Power off') : tr('Power on')}
                    </button>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-snug text-ink-3">
                {tr("{va} VA at PF {pf} is {w} W of real power — watts, not VA, is what the servers actually draw.", { va: RATED_VA.toLocaleString('en-US'), pf: POWER_FACTOR, w: RATED_WATTS.toLocaleString('en-US') })}
              </p>
            </div>
          <details className="rounded-xl glass-1 p-3">
            <summary className="flex min-h-11 cursor-pointer items-center gap-1.5 text-base font-bold text-ink-1"><Activity size={15} />{tr("Event log")}</summary>
            <div className="rounded-xl border border-black/10 glass-1 p-3 ">
              {sim.events.length === 0 ? (
                <p className="text-[13px] text-ink-3">{tr("No events yet. Simulate a blackout, fail a module, or push the load past the rating.")}</p>
              ) : (
                <ul className="space-y-1.5">
                  {sim.events.map((event) => (
                    <li key={event.id} className="text-[13px] text-ink-2">
                      <span className="font-mono text-[11px] text-ink-3">{event.time}</span> — {translateEvent(tr, event.text)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </details>
          <details className="rounded-xl glass-1 p-3">
            <summary className="flex min-h-11 cursor-pointer items-center text-base font-bold text-ink-1">{tr("UPS config — updates live")}</summary>
            <pre className="mt-2 max-h-64 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900]">{upsConf(ups)}</pre>
          </details>
        </div>
      </div>

      {/* Below the fold: the lab itself — brief, exercises, debrief. */}
      <div className="mt-8 space-y-6">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Lab brief — the rack UPS")}</summary>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">{tr("A 2U rack UPS sits between the mains and seven servers, with a PDU splitting the protected output across 8 IEC C13 outlets. Drive it above: load it up, cut the mains, and watch the runtime shrink — then hand off to the generator before the battery dies.")}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Objectives")}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li>{tr("Watch the runtime shrink as the load rises — runtime is battery energy divided by load.")}</li>
                <li>{tr("Compare transfer times across online, line-interactive and standby topologies.")}</li>
                <li>{tr("Run a blackout drill: battery drain, then a graceful shutdown that preserves charge.")}</li>
                <li>{tr("Prove N+1 redundancy: lose one module and the survivor carries the load.")}</li>
                <li>{tr("Hand off to the generator for a long outage, and see EPO kill everything at once.")}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Exam lens")}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li><strong className="text-ink-1">{tr("Topologies")}</strong> {tr("— online / double-conversion (0 ms), line-interactive with AVR, standby / offline.")}</li>
                <li><strong className="text-ink-1">{tr("VA vs watts")}</strong> {tr("— watts = VA × power factor; 2,250 VA at PF 0.8 is 1,800 W.")}</li>
                <li><strong className="text-ink-1">{tr("Runtime")}</strong> {tr("— 10–120 min at 50% load, for graceful shutdown, not working through the outage.")}</li>
                <li><strong className="text-ink-1">{tr("Sine wave")}</strong> {tr("— pure sine vs simulated / stepped sine on the output.")}</li>
                <li><strong className="text-ink-1">{tr("N+1, PDU, EPO")}</strong> {tr("— redundant modules, power distribution, emergency power off.")}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Exercises — in order")}</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-2">
            <li>
              <strong className="text-ink-1">{tr("Read the LCD.")}</strong> {tr("It starts at the lesson example: 32% load, 58 min. Push the extra load to 405 VA (50% load) and watch the runtime fall to about 37 min; at full load it is 18 min.")}</li>
            <li>
              <strong className="text-ink-1">{tr("Try the overload.")}</strong> {tr("Push the extra load toward 1,700 VA — the total would pass 2,250 VA, so the overload is blocked and the load stays where it was.")}</li>
            <li>
              <strong className="text-ink-1">{tr("Compare transfer times.")}</strong> {tr("Switch the topology between online, line-interactive and standby and read the transfer time: 0 ms, 4 ms, 10 ms — and note the standby output is a simulated sine wave.")}</li>
            <li>
              <strong className="text-ink-1">{tr("Run the blackout drill.")}</strong> {tr("Cut the mains and watch the battery drain. At 20% the graceful shutdown starts: all 7 servers power off one by one, cleanly, and the battery is preserved at about 17%.")}</li>
            <li>
              <strong className="text-ink-1">{tr("Prove N+1.")}</strong> {tr("Fail module A at 32% load — nothing drops, module B carries the full 720 VA. Then raise the load past 1,500 VA, fail a module again, and watch the overload alarm.")}</li>
            <li>
              <strong className="text-ink-1">{tr("Hand off to the generator.")}</strong> {tr("During a blackout, start the generator: the load transfers and the battery recharges to 100%. Hot-swap the battery instead and the runtime is restored at once.")}</li>
            <li>
              <strong className="text-ink-1">{tr("Feel the EPO.")}</strong> {tr("Hit emergency power off and everything dies at once — no graceful shutdown. That is why it is the last resort, and why the runtime exists.")}</li>
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Debrief — what you should have seen")}</summary>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-2">
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr("Runtime falls as load rises: 58 min at 32%, about 37 min at 50%, 18 min at full load — same battery, faster drain.")}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr("The overload past 2,250 VA is blocked; the load never exceeds the rating.")}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr("Online transfers in 0 ms, line-interactive in 4 ms, standby in 10 ms with a simulated sine wave.")}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr("On battery the graceful shutdown starts at 20% and all 7 servers power off cleanly, preserving about 17% of the charge.")}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr("Losing one module at 32% load changes nothing; past 1,500 VA the survivor overloads.")}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr("The generator takes the load and recharges the battery to 100%; EPO kills everything with no clean shutdown.")}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr("Check yourself")}</h4>
          <div className="mt-2 space-y-2">
            {checkYourself.map((item, i) => (
              <div key={item.q} className="min-h-11 rounded-lg border border-black/10 p-3">
                <p className="text-sm font-semibold text-ink-1">{tr(item.q)}</p>
                {revealed[i] ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{tr(item.a)}</p>
                ) : (
                  <button type="button" onClick={() => toggleReveal(i)} className="mt-1.5 rounded-lg border border-black/10 px-2 py-1 text-xs font-semibold text-ink-1">{tr("Reveal answer")}</button>
                )}
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
