import React, { useEffect, useRef, useState } from 'react';
const EquipmentModel = React.lazy(() => import('../three/EquipmentModel'));
import { AlertTriangle, CheckCircle2, HardDrive, Power, RefreshCw, Thermometer, Zap } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  DRIVE_BAYS,
  PSU_COUNT,
  FAN_COUNT,
  REBUILD_MS,
  BOOT_MS,
  THERMAL_LIMIT_C,
  createRackServer,
  onlineDrives,
  workingPsus,
  workingFans,
  powerDrawW,
  thermalHeadroomC,
  healthStatus,
  tick,
  failDrive,
  pullDrive,
  insertDrive,
  failPsu,
  replacePsu,
  failFan,
  replaceFan,
  bmcPowerOn,
  bmcPowerOff,
  restartOs,
  bmcConsole,
} from '@/lib/rackServer';

const TICK_MS = 250;
const MAX_EVENTS = 8;

const HEALTH_STYLE = {
  healthy: 'bg-emerald-500/10 text-emerald-700',
  degraded: 'bg-amber-500/10 text-amber-700',
  critical: 'bg-red-500/10 text-red-700',
  off: 'bg-black/5 text-ink-2',
};

const DRIVE_STYLE = {
  online: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700',
  failed: 'border-red-500/50 bg-red-500/10 text-red-700',
  rebuilding: 'border-amber-500/50 bg-amber-500/10 text-amber-700',
  empty: 'border-black/10 glass-1 text-ink-3',
};

const EXERCISES = [
  {
    title: 'Drill 1 — Hot-swap a drive',
    steps: [
      'Tap bay 3 on the chassis (or pick it in the inspector), then fail the drive.',
      'Pull it out — the server keeps serving while the bay is empty.',
      'Insert a replacement and watch the rebuild finish; the bay comes back online.',
    ],
  },
  {
    title: 'Drill 2 — Out-of-band management',
    steps: [
      'Power the server off from the BMC in the inspector — the OS goes down with it.',
      'Power it back on from the BMC. No keyboard, no monitor, no OS needed.',
      'Watch the boot finish and the OS come back up.',
    ],
  },
  {
    title: 'Drill 3 — PSU failure',
    steps: [
      'Fail PSU 1. The redundant PSU carries the full load — nothing goes down.',
      'Check the event log, then replace PSU 1 to restore redundancy.',
      'Now fail both PSUs: the server loses power, and the BMC refuses to power it on until a PSU is replaced.',
    ],
  },
];

const DEBRIEF = [
  'A failed drive is replaced without downtime: pull, insert, rebuild, online.',
  'One PSU can fail with no interruption; two failures mean power loss.',
  'The BMC powers the box on and off with the OS down — that is what iLO / iDRAC / IPMI is for.',
  'Fans are hot-swappable, but lose too many and heat trips a thermal shutdown.',
];

const CHECK_YOURSELF = [
  {
    q: 'How tall is 1U, and how tall is a 2U server?',
    a: '1U is 44.45 mm, so a 2U server is 88 mm tall (482 mm wide, 710 mm deep).',
  },
  {
    q: 'Why can you pull a failed drive while the server keeps serving?',
    a: 'The 8 bays are hot-swap: the drive slides out live and the replacement rebuilds without a shutdown.',
  },
  {
    q: 'The OS has crashed and the screen is black. How do you power the server back on?',
    a: 'Through the management port — iLO, iDRAC or IPMI gives out-of-band power and console even with the OS down.',
  },
  {
    q: 'One PSU fails. Why does nothing go down?',
    a: 'The two PSUs are redundant: the survivor carries the full load until you swap the failed one.',
  },
];

// Event lines come from the engine in English; translate at render so
// switching language re-translates the whole log.
function translateEvent(tr, text) {
  let m;
  if ((m = text.match(/^Drive in bay (\d+) FAILED — replace it without shutting down\.$/)))
    return tr('Drive in bay {bay} FAILED — replace it without shutting down.', { bay: m[1] });
  if ((m = text.match(/^Drive pulled from bay (\d+) — the server keeps serving\.$/)))
    return tr('Drive pulled from bay {bay} — the server keeps serving.', { bay: m[1] });
  if ((m = text.match(/^Replacement drive inserted in bay (\d+) — rebuild started\.$/)))
    return tr('Replacement drive inserted in bay {bay} — rebuild started.', { bay: m[1] });
  if ((m = text.match(/^Drive in bay (\d+) finished rebuilding and is online\.$/)))
    return tr('Drive in bay {bay} finished rebuilding and is online.', { bay: m[1] });
  if ((m = text.match(/^(PSU \d+) failed — no PSU left\. The server lost power\.$/)))
    return tr('{psu} failed — no PSU left. The server lost power.', { psu: m[1] });
  if ((m = text.match(/^(PSU \d+) FAILED — the redundant PSU carries the full load\.$/)))
    return tr('{psu} FAILED — the redundant PSU carries the full load.', { psu: m[1] });
  if ((m = text.match(/^(PSU \d+) replaced — power redundancy restored\.$/)))
    return tr('{psu} replaced — power redundancy restored.', { psu: m[1] });
  if ((m = text.match(/^(Fan \d+) FAILED — hot-swap it; the remaining fans spin up\.$/)))
    return tr('{fan} FAILED — hot-swap it; the remaining fans spin up.', { fan: tr(m[1]) });
  if ((m = text.match(/^(Fan \d+) replaced — cooling restored\.$/)))
    return tr('{fan} replaced — cooling restored.', { fan: tr(m[1]) });
  if ((m = text.match(/^Thermal shutdown at (\S+) °C — the server cut power to protect itself\.$/)))
    return tr('Thermal shutdown at {temp} °C — the server cut power to protect itself.', { temp: m[1] });
  return tr(text);
}

function freshSim() {
  return { server: createRackServer(), events: [], nextId: 1 };
}

export default function RackServerSimulator() {
  const tr = useVizT();
  const [load, setLoad] = useState(45);
  const [paused, setPaused] = useState(false);
  const [revealed, setRevealed] = useState(() => new Set());
  const [view, setView] = useState('front');
  const [selectedPart, setSelectedPart] = useState('bay-0');
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim());
  const settingsRef = useRef({ load });
  settingsRef.current = { load };

  const bump = () => setVersion((v) => v + 1);

  const logEvents = (sim, texts) => {
    for (const text of texts) {
      sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
      sim.nextId += 1;
    }
  };

  const act = (fn) => {
    const sim = simRef.current;
    const text = fn(sim.server);
    if (text) logEvents(sim, [text]);
    bump();
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      sim.server.load = settingsRef.current.load;
      const events = tick(sim.server, TICK_MS);
      if (events.length > 0) logEvents(sim, events);
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const sim = simRef.current;
  const server = sim.server;
  const health = healthStatus(server);
  const draw = powerDrawW(server);
  const headroom = thermalHeadroomC(server);

  const reset = () => {
    simRef.current = freshSim();
    setLoad(45);
    bump();
  };

  const toggleReveal = (index) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const [selKind, selIndexText] = selectedPart.split('-');
  const selIndex = Number(selIndexText);
  const selStatus = selKind === 'bay' ? server.drives[selIndex].status
    : selKind === 'psu' ? server.psus[selIndex].status : server.fans[selIndex].status;
  const selLabel = selKind === 'bay' ? tr('Bay {bay}', { bay: selIndex + 1 })
    : selKind === 'psu' ? server.psus[selIndex].label : tr(server.fans[selIndex].label);
  const selActionLabel = selStatus === 'rebuilding' ? tr('Rebuilding — wait for it to finish')
    : selStatus === 'failed' && selKind === 'bay' ? tr('Pull selected drive')
    : selStatus === 'empty' ? tr('Insert selected drive')
    : selStatus === 'failed' ? tr('Replace selected part')
    : tr('Fail selected part');
  const runSelected = () => {
    if (selKind === 'bay') {
      if (selStatus === 'online') act((srv) => failDrive(srv, selIndex));
      else if (selStatus === 'failed') act((srv) => pullDrive(srv, selIndex));
      else if (selStatus === 'empty') act((srv) => insertDrive(srv, selIndex));
    } else if (selKind === 'psu') {
      act((srv) => (selStatus === 'ok' ? failPsu(srv, selIndex) : replacePsu(srv, selIndex)));
    } else {
      act((srv) => (selStatus === 'ok' ? failFan(srv, selIndex) : replaceFan(srv, selIndex)));
    }
  };

  const metric = (label, value) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr(label)}</p>
      <p className="mt-0.5 text-base font-bold tabular-nums text-ink-1">{value}</p>
    </div>
  );

  // Workbench (42U benchmark): chassis hero first in the DOM (mobile opens
  // on the device), 340px inspector second on desktop with the mission
  // card, BMC controls and swappable parts; brief/exercises/debrief are
  // collapsed <details> below.
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">

          {/* Middle: counters, derived metrics, chassis front */}
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap justify-center gap-2">
              {[
                { label: 'power', value: server.power },
                { label: 'OS', value: server.os },
                { label: 'drives', value: `${onlineDrives(server)}/${DRIVE_BAYS}` },
                { label: 'PSUs', value: `${workingPsus(server)}/${PSU_COUNT}` },
                { label: 'fans', value: `${workingFans(server)}/${FAN_COUNT}` },
              ].map(({ label, value }) => (
                <span key={label} className="rounded-full border border-black/10 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-ink-1">
                  {tr(label)} <span className="text-ink-2">{typeof value === 'string' ? tr(value) : value}</span>
                </span>
              ))}
              <span className={`min-h-11 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${HEALTH_STYLE[health]}`}>
                {health === 'healthy' ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />} {tr(health)}
              </span>
            </div>

            {/* Derived metrics directly */}
            <div className="grid grid-cols-3 gap-2">
              {metric('power draw', `${draw} W`)}
              {metric('thermal headroom', `${headroom} °C`)}
              {metric('requests served', server.served)}
            </div>

            <React.Suspense fallback={<p>{tr('Loading equipment model')}</p>}>
              <EquipmentModel device="rack-server"
                selectedId={selectedPart.replace(/^bay-/, 'drive-bay-').replace(/\d+$/, value => String(Number(value)+1))}
                lamps={Object.fromEntries([
                  ...server.drives.map((drive, i) => ['drive-' + (i+1) + '-status', server.power !== 'on' ? 'off' : drive.status === 'failed' ? 'fault' : undefined]),
                  ...server.psus.map((psu, i) => ['psu-' + (i+1) + '-status', psu.status === 'ok' ? undefined : 'off']),
                ])}
                onSelect={id => {
                  const match = /^(drive-bay|psu|fan)-(\d+)$/.exec(id);
                  if (match) setSelectedPart((match[1] === 'drive-bay' ? 'bay' : match[1]) + '-' + (Number(match[2])-1));
                }} />
            </React.Suspense>
            {/* Chassis front: 8 hot-swap bays, PSUs, fans. */}
            <div className="mt-3 rounded-xl border border-black/10 bg-gradient-to-b from-white to-black/[0.04] p-3 transition-transform duration-200" style={view === 'angle' ? { transform: 'perspective(900px) rotateY(-7deg)' } : undefined}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{view === 'rear' ? tr('2U chassis — rear') : tr('2U chassis — front')}</p>
                <div className="flex overflow-hidden rounded-lg border border-black/10" role="group" aria-label={tr('Chassis view')}>
                  {['front', 'rear', 'angle'].map((v) => (
                    <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`min-h-11 px-3 py-1 text-[12px] font-semibold capitalize ${view === v ? 'glass-btn rounded-none' : 'glass-1 text-ink-2'}`}>{tr(v)}</button>
                  ))}
                </div>
                <p className="text-[11px] text-ink-3">88 × 482 × 710 mm · 1U = 44.45 mm</p>
              </div>
              {view === 'rear' ? (
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {server.psus.map((psu, i) => (
                    <button key={psu.id} type="button" onClick={() => setSelectedPart(`psu-${i}`)} aria-pressed={selectedPart === `psu-${i}`} className={`min-h-11 rounded-lg border px-2 py-2 text-left ${selectedPart === `psu-${i}` ? 'border-violet-500 ring-1 ring-violet-500' : 'border-black/10'} ${psu.status === 'ok' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-red-500/10 text-red-700'}`}>
                      <span className="block text-[12px] font-bold">{psu.label} · {tr('power inlet')}</span>
                      <span className="block text-[11px]">{psu.status === 'ok' ? 'OK' : tr('FAILED')}</span>
                    </button>
                  ))}
                  {server.fans.map((fan, i) => (
                    <button key={fan.id} type="button" onClick={() => setSelectedPart(`fan-${i}`)} aria-pressed={selectedPart === `fan-${i}`} className={`min-h-11 rounded-lg border px-2 py-2 text-left ${selectedPart === `fan-${i}` ? 'border-violet-500 ring-1 ring-violet-500' : 'border-black/10'} ${fan.status === 'ok' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-red-500/10 text-red-700'}`}>
                      <span className="block text-[12px] font-bold">{tr(fan.label)} · {tr('exhaust')}</span>
                      <span className="block text-[11px]">{fan.status === 'ok' ? 'OK' : tr('FAILED')}</span>
                    </button>
                  ))}
                  <p className="col-span-2 text-[12px] leading-snug text-ink-2">{tr('Rear: redundant PSU inlets, fan exhausts and the management port (iLO / iDRAC / IPMI) that stays live with the OS down.')}</p>
                </div>
              ) : (
              <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                {server.drives.map((drive, i) => (
                  <button key={drive.id} type="button" onClick={() => setSelectedPart(`bay-${i}`)} aria-pressed={selectedPart === `bay-${i}`} aria-label={tr('Select bay {bay}', { bay: drive.bay })} className={`min-h-11 rounded-lg border px-1 py-1.5 text-center ${selectedPart === `bay-${i}` ? 'ring-2 ring-violet-500' : ''} ${DRIVE_STYLE[drive.status]}`}>
                    <HardDrive size={14} className="mx-auto" />
                    <p className="mt-0.5 text-[11px] font-bold leading-none">{tr("Bay {bay}", { bay: drive.bay })}</p>
                    <p className="mt-0.5 text-[11px] leading-none">
                      {drive.status === 'rebuilding' ? tr('rebuilding {pct}%', { pct: Math.min(99, Math.round((drive.rebuildMs / REBUILD_MS) * 100)) }) : tr(drive.status)}
                    </p>
                  </button>
                ))}
              </div>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {server.psus.map((psu, i) => (
                  <button key={psu.id} type="button" onClick={() => setSelectedPart(`psu-${i}`)} aria-pressed={selectedPart === `psu-${i}`} aria-label={tr('Select {label}', { label: psu.label })} className={`min-h-11 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${psu.status === 'ok' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-red-500/10 text-red-700'}`}>
                    <Zap size={11} /> {psu.label} {psu.status === 'ok' ? 'OK' : tr('FAILED')}
                  </button>
                ))}
                {server.fans.map((fan, i) => (
                  <button key={fan.id} type="button" onClick={() => setSelectedPart(`fan-${i}`)} aria-pressed={selectedPart === `fan-${i}`} aria-label={tr('Select {label}', { label: tr(fan.label) })} className={`min-h-11 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${fan.status === 'ok' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-red-500/10 text-red-700'}`}>
                    {tr(fan.label)} {fan.status === 'ok' ? 'OK' : tr('FAILED')}
                  </button>
                ))}
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-black/5 px-2 py-0.5 text-[11px] font-semibold text-ink-2">
                  <Thermometer size={11} /> {tr('{temp} °C / {limit} °C limit', { temp: server.tempC.toFixed(1), limit: THERMAL_LIMIT_C })}
                </span>
              </div>
            </div>
          </div>

          {/* BMC console */}
          <div className=" flex flex-col lg:flex-1">
            <p className="mb-1 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("BMC console — updates live")}</p>
            <pre className="whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900] lg:flex-1">{bmcConsole(server)}</pre>
          </div>
        </div>
                <div className="flex min-w-0 flex-col gap-4">
          <aside aria-label={tr('Rack server mission')} className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('Rack server mission')}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Replace a failed drive')}</h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Start with a drive bay. Fail the drive, hot-swap it, and check that the server stays on while the replacement rebuilds. Use the additional drills to explore power and remote management.')}</p>
            <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
              {tr('{health} · power {power} · OS {os} · {draw} W · {headroom} °C of thermal headroom. Selected: {part} ({status}).', { health: tr(health), power: tr(server.power), os: tr(server.os), draw, headroom, part: selLabel, status: tr(selStatus) })}
            </p>
            <label className="mt-2 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Selected part')}</span>
              <select value={selectedPart} onChange={(e) => setSelectedPart(e.target.value)} aria-label={tr('Selected part')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                {server.drives.map((d, i) => <option key={d.id} value={`bay-${i}`}>{tr('Bay {bay}', { bay: d.bay })} — {tr(d.status)}</option>)}
                {server.psus.map((psu, i) => <option key={psu.id} value={`psu-${i}`}>{psu.label} — {psu.status === 'ok' ? 'OK' : tr('FAILED')}</option>)}
                {server.fans.map((fan, i) => <option key={fan.id} value={`fan-${i}`}>{tr(fan.label)} — {fan.status === 'ok' ? 'OK' : tr('FAILED')}</option>)}
              </select>
            </label>
            {server.power !== 'on' ? (
              <button type="button" onClick={() => act(bmcPowerOn)} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Power on from the BMC')}</button>
            ) : (
              <button type="button" onClick={runSelected} disabled={selStatus === 'rebuilding'} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold disabled:opacity-40">{selActionLabel}</button>
            )}
          </aside>

<div className="flex min-w-0 flex-col gap-4">
          {/* Left rail: out-of-band management + workload */}
          <div className="rounded-xl glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Out-of-band management")}</p>
            <p className="mt-1 text-xs leading-snug text-ink-2">{tr("The BMC (iLO / iDRAC / IPMI) has power and console even with the OS down.")}</p>
            <div className="mt-2.5 grid grid-cols-1 gap-1.5">
              <button
                type="button"
                onClick={() => act(bmcPowerOn)}
                disabled={server.power === 'on'}
                className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-semibold disabled:opacity-40 glass-btn"
              >
                <Power size={14} />{tr("Power on (BMC)")}</button>
              <button
                type="button"
                onClick={() => act(bmcPowerOff)}
                disabled={server.power !== 'on'}
                className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1 disabled:opacity-40"
              >
                <Power size={14} />{tr("Power off (BMC)")}</button>
              <button
                type="button"
                onClick={() => act(restartOs)}
                disabled={server.power !== 'on' || server.os === 'booting'}
                className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1 disabled:opacity-40"
              >
                <RefreshCw size={14} />{tr("Restart OS")}</button>
            </div>

            <label className="mt-3 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr("Workload — {load}%", { load })}</span>
              <input type="range" min="0" max="100" step="5" value={load} onChange={(e) => setLoad(Number(e.target.value))} className="mt-0.5 w-full accent-[#7C3AED]" aria-label={tr("Workload percent")} />
              <span className="text-[11px] leading-snug text-ink-3">{tr("More load draws more power and makes more heat.")}</span>
            </label>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                {paused ? tr("Resume") : tr("Pause")}
              </button>
              <button type="button" onClick={reset} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">{tr("Reset")}</button>
            </div>
          </div>

          {/* Health / event log */}
          <div className=" flex flex-col lg:flex-1">
            <p className="mb-1 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Health-check log")}</p>
            <div className="rounded-xl border border-black/10 glass-1 p-3 lg:flex-1">
              {sim.events.length === 0 ? (
                <p className="text-[13px] text-ink-3">{tr("No health events yet. Fail a drive, a PSU or a fan — or power the server off from the BMC.")}</p>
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
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4">

          {/* Right rail: the swappable parts */}
          <div className="flex flex-col gap-2.5 lg:flex-1">
            <div className="rounded-xl border border-black/10 glass-1 p-2.5">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Drives — 8 hot-swap bays")}</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {server.drives.map((drive, i) => (
                  <div key={drive.id} className={`flex items-center justify-between gap-1 rounded-lg border px-2 py-0.5 ${DRIVE_STYLE[drive.status]}`}>
                    <span className="text-[11px] font-bold">{tr("Bay {bay}", { bay: drive.bay })}</span>
                    {drive.status === 'online' && (
                      <button type="button" onClick={() => act((s) => failDrive(s, i))} aria-label={tr('Fail drive in bay {bay}', { bay: drive.bay })} className="min-h-11 rounded px-1.5 py-0.5 text-[11px] font-semibold underline">{tr('Fail')}</button>
                    )}
                    {drive.status === 'failed' && (
                      <button type="button" onClick={() => act((s) => pullDrive(s, i))} aria-label={tr('Pull drive in bay {bay}', { bay: drive.bay })} className="min-h-11 rounded px-1.5 py-0.5 text-[11px] font-semibold underline">{tr('Pull')}</button>
                    )}
                    {drive.status === 'empty' && (
                      <button type="button" onClick={() => act((s) => insertDrive(s, i))} aria-label={tr('Insert drive in bay {bay}', { bay: drive.bay })} className="min-h-11 rounded px-1.5 py-0.5 text-[11px] font-semibold underline">{tr('Insert')}</button>
                    )}
                    {drive.status === 'rebuilding' && <span className="text-[11px]">{tr('rebuilding…')}</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-black/10 glass-1 p-2.5">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Power supplies — redundant")}</p>
              <div className="mt-2 space-y-1.5">
                {server.psus.map((psu, i) => (
                  <div key={psu.id} className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-ink-1">{psu.label} <span className={psu.status === 'ok' ? 'text-emerald-700' : 'text-red-700'}>· {psu.status === 'ok' ? 'OK' : tr('FAILED')}</span></span>
                    {psu.status === 'ok' ? (
                      <button type="button" onClick={() => act((s) => failPsu(s, i))} aria-label={tr('Fail {label}', { label: psu.label })} className="min-h-11 rounded-lg border border-red-500/40 px-2 py-1 text-xs font-semibold text-red-700">{tr('Fail {label}', { label: psu.label })}</button>
                    ) : (
                      <button type="button" onClick={() => act((s) => replacePsu(s, i))} aria-label={tr('Replace {label}', { label: psu.label })} className="min-h-11 rounded-lg px-2 py-1 text-xs font-semibold glass-btn">{tr('Replace {label}', { label: psu.label })}</button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-black/10 glass-1 p-2.5">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Fans — hot-swap")}</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {server.fans.map((fan, i) => (
                  <div key={fan.id} className="flex items-center justify-between gap-1 rounded-lg border border-black/10 glass-1 px-2 py-1">
                    <span className="text-[11px] font-bold text-ink-1">{tr(fan.label)}</span>
                    {fan.status === 'ok' ? (
                      <button type="button" onClick={() => act((s) => failFan(s, i))} aria-label={tr('Fail {label}', { label: tr(fan.label) })} className="min-h-11 rounded px-1.5 py-0.5 text-[11px] font-semibold text-red-700 underline">{tr('Fail')}</button>
                    ) : (
                      <button type="button" onClick={() => act((s) => replaceFan(s, i))} aria-label={tr('Replace {label}', { label: tr(fan.label) })} className="min-h-11 rounded px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700 underline">{tr('Replace')}</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Below the fold: lab brief, exercises, debrief, check yourself. */}
      <div className="mt-6 space-y-4">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr("Lab brief — Rack Server")}</summary>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-1">{tr("A rack server is a desktop's parts in a flat 19-inch chassis: 2U tall, 8 hot-swap drive bays, redundant power, hot-swap fans, and a management port that stays reachable when the OS is down.")}</p>
          <p className="mt-2 text-sm font-semibold text-ink-1">{tr("Objectives")}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-2">
            <li>{tr("Hot-swap a drive while the server keeps serving.")}</li>
            <li>{tr("Manage power out-of-band through the BMC (iLO / iDRAC / IPMI).")}</li>
            <li>{tr("Survive a PSU failure on redundancy — and see what two failures do.")}</li>
          </ul>
          <p className="mt-2 text-sm font-semibold text-ink-1">{tr("Exam lens")}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">{tr("Know the 2U numbers (88 × 482 × 710 mm, 1U = 44.45 mm), what hot-swap means for drives, PSUs and fans, and that the management port gives power + console with the OS down. Domains D2 / D3.")}</p>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr("Exercises — in order")}</summary>
          <ol className="mt-2 space-y-3">
            {EXERCISES.map((exercise) => (
              <li key={exercise.title}>
                <p className="text-sm font-semibold text-ink-1">{tr(exercise.title)}</p>
                <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-sm text-ink-2">
                  {exercise.steps.map((step) => (
                    <li key={step}>{tr(step)}</li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr("Debrief — what you should have seen")}</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">
            {DEBRIEF.map((item) => (
              <li key={item}>{tr(item)}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm font-semibold text-ink-1">{tr("Check yourself")}</p>
          <div className="mt-1.5 space-y-2">
            {CHECK_YOURSELF.map((item, index) => (
              <div key={item.q} className="rounded-lg border border-black/10 glass-1 p-2.5">
                <p className="text-sm font-semibold text-ink-1">{tr(item.q)}</p>
                {revealed.has(index) ? (
                  <p className="mt-1 text-sm text-ink-2">{tr(item.a)}</p>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleReveal(index)}
                    className="min-h-11 mt-1 rounded-lg border border-black/10 px-2 py-1 text-xs font-semibold text-ink-1"
                  >{tr("Reveal answer")}</button>
                )}
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}

// Referenced in tests so the boot/rebuild durations stay honest.
export const SIM_TIMINGS = { BOOT_MS, REBUILD_MS };
