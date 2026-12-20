import React, { useEffect, useRef, useState } from 'react';
const EquipmentModel = React.lazy(() => import('../three/EquipmentModel'));
import { Activity, AlertTriangle, CheckCircle2, HardDrive } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  BAY_COUNT,
  RAID_LEVELS,
  raidInfo,
  clampDiskCount,
  usableCapacityTb,
  faultTolerance,
  createNas,
  failedCount,
  arrayStatus,
  failDisk,
  hotSwapDisk,
  advanceRebuild,
  setRaid,
  setDiskCount,
  targetCacheHitRate,
  throughputMBps,
  nasConf,
} from '@/lib/nas';

const TICK_MS = 100;
const REBUILD_STEP = 1;
const MAX_HISTORY = 60;
const MAX_EVENTS = 8;

// Event lines are stored in English and translated at render, so switching
// language re-translates the whole log.
function translateEvent(tr, text) {
  let m;
  if ((m = text.match(/^Switched to (RAID \d+) — array re-initialised, (\S+) TB usable\.$/)))
    return tr('Switched to {raid} — array re-initialised, {tb} TB usable.', { raid: m[1], tb: m[2] });
  if ((m = text.match(/^Array rebuilt with (\d+) disks — (\S+) TB usable\.$/)))
    return tr('Array rebuilt with {n} disks — {tb} TB usable.', { n: m[1], tb: m[2] });
  if ((m = text.match(/^Bay (\d+) failed — the array is LOST\.$/)))
    return tr('Bay {bay} failed — the array is LOST.', { bay: m[1] });
  if ((m = text.match(/^Bay (\d+) failed — array is (\w+)\. Hot-swap it to rebuild\.$/)))
    return tr('Bay {bay} failed — array is {status}. Hot-swap it to rebuild.', { bay: m[1], status: tr(m[2]) });
  if ((m = text.match(/^Bay (\d+) hot-swapped — rebuild started while the NAS keeps serving\.$/)))
    return tr('Bay {bay} hot-swapped — rebuild started while the NAS keeps serving.', { bay: m[1] });
  return tr(text);
}

function freshSim() {
  return {
    nas: createNas('raid5', BAY_COUNT),
    hitRate: 0,
    throughputHistory: [],
    events: [],
    tickCount: 0,
    nextId: 1,
  };
}

function ThroughputChart({ history }) {
  const tr = useVizT();
  const width = 600;
  const height = 120;
  const max = 1000;
  const points = history.map((v, i) => {
    const x = history.length <= 1 ? 0 : (i / (MAX_HISTORY - 1)) * width;
    const y = height - (Math.min(v, max) / max) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Throughput")}</p>
        <p className="text-[11px] text-ink-3">{tr("last {n} s · MB/s", { n: MAX_HISTORY })}</p>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-20 w-full" role="img" aria-label={tr("Throughput over the last minute")}>
        {[250, 500, 750].map((v) => {
          const y = height - (v / max) * height;
          return (
            <g key={v}>
              <line x1="0" x2={width} y1={y} y2={y} stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
              <text x="4" y={y - 3} fontSize="10" fill="#5B6472">{v}</text>
            </g>
          );
        })}
        {points && <polyline points={points} fill="none" stroke="#374151" strokeWidth="2" />}
        {history.length === 0 && (
          <text x={width / 2} y={height / 2} textAnchor="middle" fontSize="12" fill="#5B6472">{tr("serving requests…")}</text>
        )}
      </svg>
    </div>
  );
}

function QuizQuestion({ question, answer }) {
  const tr = useVizT();
  const [revealed, setRevealed] = useState(false);
  return (
    <li className="rounded-xl border border-black/10 glass-1 p-3">
      <p className="text-[13px] font-semibold text-ink-1">{tr(question)}</p>
      {revealed ? (
        <p className="mt-1.5 text-[13px] leading-snug text-ink-2">{tr(answer)}</p>
      ) : (
        <button type="button" onClick={() => setRevealed(true)} className="mt-1.5 min-h-11 rounded-lg border border-black/10 px-3 py-2 text-[13px] font-semibold text-ink-1">{tr("Reveal answer")}</button>
      )}
    </li>
  );
}

export default function NasSimulator() {
  const tr = useVizT();
  const [load, setLoad] = useState(60);
  const [readMix, setReadMix] = useState(80);
  const [cacheEnabled, setCacheEnabled] = useState(true);
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState('front');
  const [selectedBay, setSelectedBay] = useState(0);
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim());
  const settingsRef = useRef({ load, readMix, cacheEnabled });
  settingsRef.current = { load, readMix, cacheEnabled };
  const rebuiltRef = useRef(false);

  const bump = () => setVersion((v) => v + 1);

  const logEvent = (sim, text) => {
    sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
    sim.nextId += 1;
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      const nas = sim.nas;
      const was = arrayStatus(nas);
      advanceRebuild(nas, REBUILD_STEP);
      const now = arrayStatus(nas);
      if (was === 'REBUILDING' && now === 'OPTIMAL') {
        rebuiltRef.current = true;
        logEvent(sim, 'Rebuild finished — array is OPTIMAL again.');
      } else if (was === 'REBUILDING' && now === 'DEGRADED') {
        logEvent(sim, 'Rebuild finished, but a disk is still failed — hot-swap it too.');
      }
      const target = targetCacheHitRate(settingsRef.current.cacheEnabled, settingsRef.current.readMix);
      sim.hitRate += (target - sim.hitRate) * 0.08;
      sim.tickCount += 1;
      if (sim.tickCount % 10 === 0) {
        const t = throughputMBps(nas, settingsRef.current.load);
        sim.throughputHistory = [...sim.throughputHistory, t].slice(-MAX_HISTORY);
      }
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const sim = simRef.current;
  const nas = sim.nas;
  const status = arrayStatus(nas);
  const info = raidInfo(nas.raid);
  const capacity = usableCapacityTb(nas.raid, nas.diskCount, nas.diskSizeTb);
  const tolerance = faultTolerance(nas.raid);
  const throughput = throughputMBps(nas, load);
  const hitRate = Math.round(sim.hitRate);
  const failed = failedCount(nas);

  const reset = () => {
    rebuiltRef.current = false;
    simRef.current = freshSim();
    bump();
  };

  const changeRaid = (raidId) => {
    rebuiltRef.current = false;
    setRaid(sim.nas, raidId);
    logEvent(sim, `Switched to ${raidInfo(raidId).label} — array re-initialised, ${usableCapacityTb(raidId, sim.nas.diskCount)} TB usable.`);
    bump();
  };

  const changeDiskCount = (count) => {
    const clamped = clampDiskCount(nas.raid, count);
    if (clamped === nas.diskCount) return;
    rebuiltRef.current = false;
    setDiskCount(sim.nas, clamped);
    logEvent(sim, `Array rebuilt with ${clamped} disks — ${usableCapacityTb(nas.raid, clamped)} TB usable.`);
    bump();
  };

  const onFailDisk = (index) => {
    rebuiltRef.current = false;
    failDisk(sim.nas, index);
    const now = arrayStatus(sim.nas);
    logEvent(sim, now === 'LOST'
      ? `Bay ${index + 1} failed — the array is LOST.`
      : `Bay ${index + 1} failed — array is ${now}. Hot-swap it to rebuild.`);
    bump();
  };

  const onHotSwap = (index) => {
    hotSwapDisk(sim.nas, index);
    logEvent(sim, `Bay ${index + 1} hot-swapped — rebuild started while the NAS keeps serving.`);
    bump();
  };

  const metric = (label, value) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr(label)}</p>
      <p className="mt-0.5 text-base font-bold tabular-nums text-ink-1">{value}</p>
    </div>
  );

  const statusTone = status === 'OPTIMAL'
    ? 'bg-emerald-500/10 text-emerald-700'
    : status === 'LOST'
      ? 'bg-red-500/10 text-red-700'
      : 'bg-amber-500/10 text-amber-700';


  const selectedDisk = nas.disks[selectedBay];
  const selectedState = !selectedDisk ? 'empty' : selectedDisk.status;
  const firstFailedBay = nas.disks.findIndex((disk) => disk && disk.status === 'failed');

  // 42U-cabinet workbench benchmark: hero appliance first (stage, left),
  // inspector task card right (~340px), depth collapsed below. Mobile
  // stacks object -> mission -> controls, single column, no h-scroll.
  return (
    <div>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div role="region" aria-label={tr('NAS appliance')} className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Tap a bay to inspect it')}</p>
            <div className="flex gap-1" role="group" aria-label={tr('Appliance view')}>
              {['front', 'rear', 'angle'].map((v) => (
                <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`min-h-11 rounded-lg px-3 py-2 text-[13px] font-semibold transition ${view === v ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>
                  {tr(v === 'front' ? 'Front' : v === 'rear' ? 'Rear' : 'Angle')}
                </button>
              ))}
            </div>
          </div>

          <React.Suspense fallback={<p>{tr('Loading equipment model')}</p>}>
            <EquipmentModel device="nas" selectedId={'drive-bay-' + (selectedBay+1)}
              lamps={Object.fromEntries(Array.from({length:BAY_COUNT}, (_, i) =>
                ['drive-' + (i+1) + '-status', !nas.disks[i] ? 'off' : nas.disks[i].status !== 'online' ? 'fault' : undefined]))}
              onSelect={id => {
                const match = /^drive-bay-(\d+)$/.exec(id);
                if (match) setSelectedBay(Number(match[1])-1);
              }} />
          </React.Suspense>
          {/* Hero: 8-bay faceplate, CSS-gradient hardware, rack ears */}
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
                  <p className="flex items-center gap-1.5 text-base font-bold text-white"><HardDrive size={17} /> {tr('NAS appliance')}</p>
                  <p className="font-mono text-[11px] text-white/70">{tr('8 hot-swap bays · redundant PSUs · 4× 2.5/10 GbE')}</p>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${statusTone}`}>{tr(status)}</span>
                </div>
                {view === 'rear' ? (
                  <div className="mt-3">
                    <p className="text-[13px] font-semibold text-white">{tr('Rear panel · power, network and cables')}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {['PSU A', 'PSU B', '10 GbE ×2', '2.5 GbE ×2'].map((label) => (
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
                    <p className="mt-2 text-[12px] leading-snug text-white/75">
                      <span className="font-semibold text-emerald-300">PSU A ✓</span> · <span className="font-semibold text-emerald-300">PSU B ✓</span>
                      {' '}· {tr('Redundant power and the network ports live at the rear; every drive bay is on the front.')}
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {Array.from({ length: BAY_COUNT }, (_, i) => {
                      const disk = nas.disks[i];
                      const isEmpty = !disk;
                      const state = isEmpty ? 'empty' : disk.status;
                      const isSelected = i === selectedBay;
                      return (
                        <div key={i} className={`rounded-lg border p-2 transition ${isSelected ? 'border-sky-300 bg-white/10 ring-2 ring-sky-300' : state === 'failed' || status === 'LOST' ? 'border-red-400/60 bg-red-500/10' : state === 'rebuilding' ? 'border-amber-400/60 bg-amber-500/10' : 'border-white/20 bg-black/40'}`}>
                          <button
                            type="button"
                            onClick={() => setSelectedBay(i)}
                            aria-pressed={isSelected}
                            aria-label={tr('Inspect bay {bay}', { bay: i + 1 })}
                            className="min-h-11 w-full text-left"
                          >
                            <span className="flex items-center justify-between gap-1">
                              <span className="flex items-center gap-1 text-[13px] font-bold text-white"><HardDrive size={13} /> {tr('Bay {bay}', { bay: i + 1 })}</span>
                              <span className={`h-2 w-2 shrink-0 rounded-full ${state === 'online' ? 'bg-emerald-400' : state === 'rebuilding' ? 'bg-amber-400' : state === 'failed' ? 'bg-red-400' : 'bg-white/30'}`} aria-hidden="true" />
                            </span>
                            <span className={`mt-1 inline-block rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${state === 'online' ? 'bg-emerald-500/20 text-emerald-200' : state === 'rebuilding' ? 'bg-amber-500/20 text-amber-200' : state === 'failed' ? 'bg-red-500/20 text-red-200' : 'bg-white/10 text-white/60'}`}>
                              {isEmpty ? tr('Empty') : state === 'online' ? tr('Online') : state === 'rebuilding' ? tr('Rebuilding') : tr('Failed')}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-white/60">{isEmpty ? tr('not in array') : `${nas.diskSizeTb} TB · ${info.label}`}</span>
                          </button>
                          {!isEmpty && (
                            <div className="mt-1.5">
                              {disk.status === 'failed' ? (
                                <button type="button" onClick={() => { setSelectedBay(i); onHotSwap(i); }} disabled={status === 'LOST'} className="glass-btn min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold disabled:opacity-40">{tr('Hot-swap disk')}</button>
                              ) : (
                                <button type="button" onClick={() => { setSelectedBay(i); onFailDisk(i); }} disabled={status === 'LOST'} className="min-h-11 w-full rounded-lg border border-red-400/60 px-2 py-2 text-[13px] font-semibold text-red-200 disabled:opacity-40">{tr('Fail disk')}</button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                <p className="mt-2.5 text-[12px] leading-snug text-white/75">
                  {tr('Selected bay {bay} · {state}', { bay: selectedBay + 1, state: selectedState === 'empty' ? tr('Empty') : selectedState === 'online' ? tr('Online') : selectedState === 'rebuilding' ? tr('Rebuilding') : tr('Failed') })}
                  {' '}· <span className="font-semibold text-emerald-300">PSU A ✓</span> · <span className="font-semibold text-emerald-300">PSU B ✓</span>
                  {' '}· {failed === 0 ? tr('all bays healthy') : tr(failed === 1 ? '{n} bay failed' : '{n} bays failed', { n: failed })}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/55">{tr('Each row is one mirror pair — RAID 10 survives one failure per pair, but loses the array if both disks of a pair fail.')}</p>
              </div>
              <div aria-hidden="true" className="flex w-5 shrink-0 flex-col items-center justify-between bg-black/40 py-2">
                <span className="h-2 w-2 rounded-full bg-white/30" /><span className="h-2 w-2 rounded-full bg-white/30" />
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {metric('usable capacity', `${capacity} TB`)}
            {metric('fault tolerance', tr(tolerance === 1 ? '{n} disk' : '{n} disks', { n: tolerance }))}
            <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr('Array status')}</p>
              <p className={`mt-0.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-base font-bold ${statusTone}`}>
                {status === 'OPTIMAL' ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />} {tr(status)}
              </p>
            </div>
          </div>

          <div className="mt-2 rounded-xl border border-black/10 glass-1 p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('NVMe cache hit rate')}</p>
              <p className="text-base font-bold tabular-nums text-ink-1">{hitRate}% <span className="text-xs font-normal text-ink-3">{tr('· {throughput} MB/s serving', { throughput })}</span></p>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
              <div className="h-full rounded-full bg-emerald-600 transition-[width] duration-200" style={{ width: `${hitRate}%` }} />
            </div>
            {status === 'REBUILDING' && (
              <div className="mt-2">
                <div className="flex items-baseline justify-between">
                  <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Rebuild progress')}</p>
                  <p className="text-sm font-bold tabular-nums text-ink-1">{nas.rebuildProgress}%</p>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
                  <div className="h-full rounded-full bg-amber-500 transition-[width] duration-200" style={{ width: `${nas.rebuildProgress}%` }} />
                </div>
              </div>
            )}
            <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-2" role="status" aria-live="polite">
              <Activity size={14} />
              {status === 'LOST'
                ? tr('Array lost — nothing is being served. Reset to start over.')
                : tr('Serving {throughput} MB/s at {load}% load{note}.', { throughput, load, note: status === 'REBUILDING' ? tr(' — slower while the rebuild runs') : status === 'DEGRADED' ? tr(' — slower with a disk down') : '' })}
            </p>
          </div>
        </div>

        {/* Inspector: mission, live readout, one contextual action, controls */}
        <aside aria-label={tr('NAS mission')} className="min-w-0 rounded-xl border border-black/10 glass-1 p-3">
          <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('NAS mission')} · {tr('NAS appliance')}</p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Lose a disk, keep serving')}</h3>
          <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Pick a RAID level, fail a disk, then hot-swap it and watch the rebuild finish without downtime.')}</p>
          <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
            {status === 'LOST'
              ? tr('Array lost — reset it and choose a RAID level that survives this failure.')
              : status === 'REBUILDING'
                ? tr('Rebuilding at {n}% — the NAS keeps serving, slower.', { n: nas.rebuildProgress })
                : firstFailedBay >= 0
                  ? tr('Bay {bay} failed — hot-swap it to start the rebuild.', { bay: firstFailedBay + 1 })
                  : tr('{raid} · {capacity} TB usable · survives {n} disk failure(s).', { raid: info.label, capacity, n: tolerance })}
          </p>
          {status === 'OPTIMAL' && rebuiltRef.current && <p className="mt-2 rounded-lg bg-emerald-50 p-2 text-sm font-semibold text-emerald-800" role="status">
            {tr('Rebuild complete. The array is healthy and serving again with its configured redundancy.')}
          </p>}
          <div className="sticky bottom-3 z-10 mt-2 lg:static">
            {status === 'LOST' ? (
              <button type="button" onClick={reset} className="glass-btn min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold shadow">{tr('Reset the array')}</button>
            ) : status === 'REBUILDING' ? (
              <p className="min-h-11 px-3 py-2 text-sm text-ink-2">{tr('Watch rebuild progress before starting another failure.')}</p>
            ) : firstFailedBay >= 0 ? (
              <button type="button" onClick={() => { setSelectedBay(firstFailedBay); onHotSwap(firstFailedBay); }} className="glass-btn min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold shadow">{tr('Hot-swap bay {bay}', { bay: firstFailedBay + 1 })}</button>
            ) : selectedDisk && selectedDisk.status !== 'failed' ? (
              <button type="button" onClick={() => onFailDisk(selectedBay)} className="min-h-11 w-full rounded-lg border border-red-500/40 bg-red-500/5 px-3 py-2 text-[13px] font-semibold text-red-700 shadow">{tr('Fail bay {bay} — test the array', { bay: selectedBay + 1 })}</button>
            ) : (
              <button type="button" onClick={() => setSelectedBay(0)} className="glass-btn min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold shadow">{tr('Select bay 1')}</button>
            )}
          </div>

          <label className="mt-3 block">
            <span className="text-[13px] font-semibold text-ink-1">{tr('Selected bay')}</span>
            <select value={selectedBay} onChange={(e) => setSelectedBay(Number(e.target.value))} aria-label={tr('Selected bay')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
              {Array.from({ length: BAY_COUNT }, (_, i) => (
                <option key={i} value={i}>{tr('Bay {bay}', { bay: i + 1 })}{nas.disks[i] ? ` · ${nas.diskSizeTb} TB` : ` · ${tr('Empty')}`}</option>
              ))}
            </select>
          </label>

          <div className="mt-3 border-t border-black/10 pt-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('RAID level')}</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5" role="group" aria-label={tr('RAID level')}>
              {RAID_LEVELS.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => changeRaid(level.id)}
                  aria-pressed={nas.raid === level.id}
                  title={tr(level.blurb)}
                  className={`min-h-11 rounded-lg px-2 py-2 text-[13px] font-semibold leading-tight transition ${nas.raid === level.id ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}
                >
                  {level.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-snug text-ink-2">{tr('{blurb} Switching RAID re-initialises the array.', { blurb: tr(info.blurb) })}</p>

            <div className="mt-3 space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-ink-1">
                {tr('Disks in array')}
                <button type="button" onClick={() => changeDiskCount(nas.diskCount - 1)} disabled={nas.diskCount <= info.minDisks} aria-label={tr('Fewer disks')} className="min-h-11 min-w-11 rounded-lg border border-black/10 px-2 py-2 disabled:opacity-40">−</button>
                <span className="w-5 text-center tabular-nums">{nas.diskCount}</span>
                <button type="button" onClick={() => changeDiskCount(nas.diskCount + 1)} disabled={nas.diskCount >= BAY_COUNT} aria-label={tr('More disks')} className="min-h-11 min-w-11 rounded-lg border border-black/10 px-2 py-2 disabled:opacity-40">+</button>
                <span className="text-[12px] font-normal text-ink-3">{tr('min {n}', { n: info.minDisks })}</span>
              </div>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Client load — {load}%', { load })}</span>
                <input type="range" min="0" max="100" step="5" value={load} onChange={(e) => setLoad(Number(e.target.value))} className="mt-0.5 min-h-11 w-full accent-[#374151]" aria-label={tr('Client load')} />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Reads — {readMix}% of requests', { readMix })}</span>
                <input type="range" min="0" max="100" step="5" value={readMix} onChange={(e) => setReadMix(Number(e.target.value))} className="mt-0.5 min-h-11 w-full accent-[#374151]" aria-label={tr('Read share of requests')} />
                <span className="text-[12px] leading-snug text-ink-3">{tr('Repeated reads hit the NVMe cache; writes and cold reads go to disk.')}</span>
              </label>
              <button
                type="button"
                onClick={() => setCacheEnabled((c) => !c)}
                aria-pressed={cacheEnabled}
                className={`min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold ${cacheEnabled ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}
              >
                {tr('M.2 NVMe cache: {state}', { state: tr(cacheEnabled ? 'on' : 'off') })}
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-2 text-[13px] font-semibold text-ink-1">{paused ? tr('Resume') : tr('Pause')}</button>
              <button type="button" onClick={reset} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-2 text-[13px] font-semibold text-ink-1">{tr('Reset')}</button>
            </div>
          </div>
        </aside>
      </div>

      {/* Depth, collapsed: data flow, throughput, config, log, brief... */}
      <div className="mt-4 space-y-3">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('How a request flows')}</summary>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-center text-[12px] font-semibold text-ink-1">
            <span className="rounded-lg border border-black/10 px-2 py-1.5">{tr('Clients')}<br /><span className="font-normal text-ink-3">SMB / NFS · iSCSI</span></span>
            <span aria-hidden="true">→</span>
            <span className="rounded-lg border border-black/10 px-2 py-1.5">4× 2.5/10 GbE<br /><span className="font-normal text-ink-3">{tr('file + VM storage')}</span></span>
            <span aria-hidden="true">→</span>
            <span className="rounded-lg border border-black/10 px-2 py-1.5">{tr('M.2 NVMe cache')}<br /><span className="font-normal text-ink-3">{tr(cacheEnabled ? 'on' : 'off')}</span></span>
            <span aria-hidden="true">→</span>
            <span className="rounded-lg border border-black/10 px-2 py-1.5">{tr('{raid} array', { raid: info.label })}<br /><span className="font-normal text-ink-3">{nas.diskCount} × {nas.diskSizeTb} TB</span></span>
          </div>
          <div className="mt-3">
            <ThroughputChart history={sim.throughputHistory} />
          </div>
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Storage config — updates live')}</summary>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900]">{nasConf(nas, cacheEnabled)}</pre>
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Array event log')}</summary>
          {sim.events.length === 0 ? (
            <p className="mt-1.5 text-[13px] text-ink-3">{tr('No array events yet. Fail a disk, or switch RAID levels and watch the capacity move.')}</p>
          ) : (
            <ul className="mt-1.5 space-y-1.5">
              {sim.events.map((event) => (
                <li key={event.id} className="text-[13px] text-ink-2">
                  <span className="font-mono text-[11px] text-ink-3">{event.time}</span> — {translateEvent(tr, event.text)}
                </li>
              ))}
            </ul>
          )}
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Lab brief — NAS storage")}</summary>
          <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr("A NAS is shared storage on the network: one appliance with hot-swap bays, redundant power and fast network ports, serving files over SMB/NFS and block storage over iSCSI to VMs. The RAID level decides what a disk failure costs you — and whether the array survives the rebuild.")}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Objectives")}</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-[13px] leading-snug text-ink-2">
                <li>{tr("Explain what each RAID level protects against and what it costs in usable capacity.")}</li>
                <li>{tr("Hot-swap a failed disk and watch the array rebuild while it keeps serving files.")}</li>
                <li>{tr("Predict what a second failure during a rebuild does on RAID 5 versus RAID 6.")}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Exam lens")}</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-[13px] leading-snug text-ink-2">
                <li>{tr("RAID 0: no redundancy. RAID 1: mirror. RAID 5: one parity disk. RAID 6: two.")}</li>
                <li>{tr("RAID 5 survives one failure, RAID 6 survives two; RAID 10 needs at least 4 disks.")}</li>
                <li>{tr("Hot-swap rebuild happens while serving — slower, but no downtime.")}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Exercises")}</summary>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[13px] leading-snug text-ink-2">
            <li>{tr("Switch through all five RAID levels. Note the usable capacity and fault tolerance of each on 8 × 4 TB disks.")}</li>
            <li>{tr("On RAID 5, fail one disk. The array goes DEGRADED but keeps serving. Hot-swap it and watch the rebuild return it to OPTIMAL.")}</li>
            <li>{tr("On RAID 5, fail a disk, hot-swap it, then fail a second disk while the rebuild is running. The array is LOST. Reset, switch to RAID 6, and repeat — this time the array survives and the rebuild finishes.")}</li>
            <li>{tr("On RAID 10, fail two disks in different mirror pairs (rows) — the array survives. Reset, then fail both disks of one pair — the array is lost.")}</li>
            <li>{tr("Turn the NVMe cache off and watch the hit rate and throughput fall; turn it back on and watch them recover.")}</li>
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Debrief — what you should have seen")}</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-snug text-ink-2">
            <li>{tr("RAID 0 is the fastest and the most fragile: one disk loss loses everything.")}</li>
            <li>{tr("RAID 5 pays one disk for parity and survives one failure — but a second failure during the rebuild loses the array.")}</li>
            <li>{tr("RAID 6 pays two disks for parity and survives two failures, including one mid-rebuild.")}</li>
            <li>{tr("RAID 10 mirrors pairs: it survives one failure per pair, not two in the same pair.")}</li>
            <li>{tr("A hot-swap rebuild keeps serving files, slower, with no downtime — and the NVMe cache lifts hit rate for repeated reads without ever replacing redundancy.")}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr("Check yourself")}</h4>
          <ul className="mt-2 space-y-2">
            <QuizQuestion
              question="An 8-disk RAID 5 array of 4 TB disks: how much usable capacity?"
              answer="(8 − 1) × 4 TB = 28 TB. One disk's worth of space holds the parity."
            />
            <QuizQuestion
              question="A RAID 5 array is rebuilding after a hot-swap when a second disk fails. What happens?"
              answer="The array is lost. RAID 5 tolerates only one failure, and the rebuild had not finished yet."
            />
            <QuizQuestion
              question="Why does RAID 6 survive that same scenario?"
              answer="Dual parity: RAID 6 tolerates two failures at once, so one failure mid-rebuild still leaves the array intact."
            />
            <QuizQuestion
              question="Which RAID level mirrors two disks, and what is its usable capacity with 4 TB disks?"
              answer="RAID 1. Two 4 TB disks mirror each other, so 4 TB is usable."
            />
          </ul>
        </details>
      </div>
    </div>
  );
}
