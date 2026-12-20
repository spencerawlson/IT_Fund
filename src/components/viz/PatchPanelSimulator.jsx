import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Unplug, Cable } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  PORT_COUNT,
  STANDARDS,
  CATEGORIES,
  pinout,
  createRuns,
  checkRunLength,
  linkStatus,
  reterminateRun,
  reterminateBothEnds,
  updateRun,
  patchRun,
  movePatchCord,
  unpatchRun,
  nextFreeSwitchPort,
  summarizeRuns,
  terminationSchedule,
} from '@/lib/patchPanel';

const MAX_EVENTS = 8;

const STATUS_STYLE = {
  pass: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-800',
  crossover: 'border-red-500/50 bg-red-500/10 text-red-800',
  'too-long': 'border-red-500/50 bg-red-500/10 text-red-800',
  unsupported: 'border-red-500/50 bg-red-500/10 text-red-800',
  unpatched: 'border-amber-500/50 bg-amber-500/10 text-amber-800',
};

const STATUS_LABEL = {
  pass: 'Link up',
  crossover: 'Crossover — FAIL',
  'too-long': 'Too long — FAIL',
  unsupported: 'Unsupported — FAIL',
  unpatched: 'Unpatched',
};

const EXERCISES = [
  {
    title: 'Find the crossover',
    body: 'Port 6 fails its link test. Read the pinout on the right: the outlet is T568A and the panel is T568B, so the green and orange pairs are swapped end to end. Re-terminate one end to match the other and watch the link come up.',
  },
  {
    title: 'Check the long run',
    body: 'Port 5 is a 72 m Cat 6 run asked to carry 10 Gbps. The length checker says it fails the ~55 m Cat 6 limit. Fix it two ways: drop the run to 1 Gbps, or re-pull it as Cat 6a — then confirm the link passes.',
  },
  {
    title: 'Move a device without touching the run',
    body: 'The printer on port 6 needs to move to another switch port. Move its patch cord — the permanent run behind the panel stays exactly as it is. That is the whole point of structured cabling.',
  },
  {
    title: 'Patch in the camera',
    body: 'Port 7 is a good run with no patch cord. Patch it into the next free switch port and confirm the panel shows 8 patched and 6 links up.',
  },
];

const CHECK_YOURSELF = [
  {
    q: 'A run is terminated T568A at the wall jack and T568B at the panel. What does the link tester report, and what is the fix?',
    a: 'It reports a crossover and the link fails — the green and orange pairs are swapped end to end. Re-terminate one end to match the other; the standard itself does not matter, only that both ends agree.',
  },
  {
    q: 'A 72 m Cat 6 run must carry 10 Gbps. Does it pass? If not, name two fixes.',
    a: 'No — Cat 6 carries 10 Gbps only to about 55 m. Either drop the link to 1 Gbps, where the 100 m copper limit applies, or re-pull the run as Cat 6a, which carries 10 Gbps the full 100 m.',
  },
  {
    q: 'Why is the patch panel the permanent end of every copper run?',
    a: 'The horizontal cable is fixed in the building — punched down once on the rear 110 blocks and never moved. Changes happen at the front: moving a device means moving one short patch cord to another switch port, not re-pulling cable.',
  },
  {
    q: 'What is the maximum copper run length, and what does the 100 m cover?',
    a: '100 m for the whole channel: 90 m of horizontal cable plus the patch cords at both ends. Past that, the link fails the length check whatever the cable category.',
  },
];

// Status messages, length reasons and event lines are produced in English;
// translate at render so switching language re-translates them all.
function translateMessage(tr, text) {
  let m;
  if ((m = text.match(/^Mixed standard — (\S+) at the outlet, (\S+) at the panel: a crossover, link FAILS$/)))
    return tr('Mixed standard — {outlet} at the outlet, {panel} at the panel: a crossover, link FAILS', { outlet: m[1], panel: m[2] });
  if ((m = text.match(/^(\S+) cannot carry (\S+) Gbps$/)))
    return tr('{category} cannot carry {speed} Gbps', { category: m[1], speed: m[2] });
  if ((m = text.match(/^(\d+) m exceeds the (\d+) m limit for (\S+) at (\S+) Gbps$/)))
    return tr('{length} m exceeds the {limit} m limit for {category} at {speed} Gbps',
      { length: m[1], limit: m[2], category: m[3], speed: m[4] });
  if ((m = text.match(/^(\d+) m is within the (\d+) m limit$/)))
    return tr('{length} m is within the {limit} m limit', { length: m[1], limit: m[2] });
  if ((m = text.match(/^Link up — (\d+) m (\S+) at (\S+) Gbps$/)))
    return tr('Link up — {length} m {category} at {speed} Gbps', { length: m[1], category: m[2], speed: m[3] });
  if ((m = text.match(/^Port (\d+) \((.+)\) re-terminated to (\S+) at both ends — link up\.$/)))
    return tr('Port {port} ({device}) re-terminated to {standard} at both ends — link up.',
      { port: m[1], device: tr(m[2]), standard: m[3] });
  if ((m = text.match(/^Port (\d+) \((.+)\) patched into switch port (\d+)\.$/)))
    return tr('Port {port} ({device}) patched into switch port {switchPort}.',
      { port: m[1], device: tr(m[2]), switchPort: m[3] });
  if ((m = text.match(/^Port (\d+) \((.+)\) patch cord moved to switch port (\d+)\. Run untouched\.$/)))
    return tr('Port {port} ({device}) patch cord moved to switch port {switchPort}. Run untouched.',
      { port: m[1], device: tr(m[2]), switchPort: m[3] });
  if ((m = text.match(/^Port (\d+) \((.+)\) patch cord pulled — run unpatched\.$/)))
    return tr('Port {port} ({device}) patch cord pulled — run unpatched.', { port: m[1], device: tr(m[2]) });
  if ((m = text.match(/^Port (\d+) re-pulled as (\S+)\.$/)))
    return tr('Port {port} re-pulled as {category}.', { port: m[1], category: m[2] });
  if ((m = text.match(/^Port (\d+) set to (\S+) Gbps\.$/)))
    return tr('Port {port} set to {speed} Gbps.', { port: m[1], speed: m[2] });
  if ((m = text.match(/^Port (\d+) outlet re-terminated\.$/)))
    return tr('Port {port} outlet re-terminated.', { port: m[1] });
  if ((m = text.match(/^Port (\d+) panel end re-terminated to (\S+)\.$/)))
    return tr('Port {port} panel end re-terminated to {standard}.', { port: m[1], standard: m[2] });
  return tr(text);
}

export default function PatchPanelSimulator() {
  const tr = useVizT();
  const [runs, setRuns] = useState(() => createRuns());
  const [selectedPort, setSelectedPort] = useState(6);
  const [houseStandard, setHouseStandard] = useState('T568B');
  const [events, setEvents] = useState([]);
  const [revealed, setRevealed] = useState({});
  const [view, setView] = useState('front');
  const [angled, setAngled] = useState(false);

  const summary = summarizeRuns(runs);
  const selected = runs.find((r) => r.port === selectedPort) || runs[0];
  const selectedStatus = linkStatus(selected);
  const runByPort = new Map(runs.map((r) => [r.port, r]));

  const logEvent = (nextEvents, text) => {
    const entry = { id: Date.now() + Math.random(), time: new Date().toLocaleTimeString(), text };
    return [entry, ...nextEvents].slice(0, MAX_EVENTS);
  };

  const applyRuns = (nextRuns, text) => {
    setRuns(nextRuns);
    if (text) setEvents((prev) => logEvent(prev, text));
  };

  const updateSelected = (patch, text) => {
    applyRuns(runs.map((r) => (r.port === selected.port ? updateRun(r, patch) : r)), text);
  };

  const fixSelected = () => {
    applyRuns(
      runs.map((r) => (r.port === selected.port ? reterminateBothEnds(r, houseStandard) : r)),
      `Port ${selected.port} (${selected.device}) re-terminated to ${houseStandard} at both ends — link up.`,
    );
  };

  const patchSelected = () => {
    const free = nextFreeSwitchPort(runs);
    if (free == null) return;
    applyRuns(
      runs.map((r) => (r.port === selected.port ? patchRun(r, free) : r)),
      `Port ${selected.port} (${selected.device}) patched into switch port ${free}.`,
    );
  };

  const moveSelectedCord = (switchPort) => {
    applyRuns(
      runs.map((r) => (r.port === selected.port ? movePatchCord(r, Number(switchPort)) : r)),
      `Port ${selected.port} (${selected.device}) patch cord moved to switch port ${switchPort}. Run untouched.`,
    );
  };

  const unpatchSelected = () => {
    applyRuns(
      runs.map((r) => (r.port === selected.port ? unpatchRun(r) : r)),
      `Port ${selected.port} (${selected.device}) patch cord pulled — run unpatched.`,
    );
  };

  const loadScenario = (name) => {
    const base = createRuns();
    if (name === 'crossover') {
      const next = base.map((r) => (r.port === 6 ? { ...r, outletStandard: 'T568A', panelStandard: 'T568B' } : r));
      setSelectedPort(6);
      applyRuns(next, 'Scenario: mixed-standard trap — port 6 is T568A at the outlet, T568B at the panel.');
    } else if (name === 'long-run') {
      const next = base.map((r) => (r.port === 5 ? { ...r, category: 'Cat6', lengthM: 72, speedGbps: 10 } : r));
      setSelectedPort(5);
      applyRuns(next, 'Scenario: long run — port 5 is 72 m of Cat 6 asked to carry 10 Gbps.');
    }
  };

  const reset = () => {
    applyRuns(createRuns(), 'Panel reset to the shipped layout.');
    setSelectedPort(6);
  };

  const metric = (label, value) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr(label)}</p>
      <p className="mt-0.5 text-base font-bold tabular-nums text-ink-1">{value}</p>
    </div>
  );

  const outletPins = pinout(selected.outletStandard);
  const panelPins = pinout(selected.panelStandard);

  return (
    <div>
      {/* Workbench shell (42U benchmark): hero panel first in the DOM, then
          the inspector task card + controls, then depth (selected run,
          pinout, cords, collapsed log/schedule). Desktop pins the stage
          left and a 340px inspector right; mobile stacks object, mission,
          depth in one column. */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1">
          {/* Middle: counters, longest run, the 48-port panel, selected run */}
          <div className="min-w-0">
            <div className="grid grid-cols-3 gap-2">
              {metric('patched', `${summary.patched}/${summary.total}`)}
              {metric('links up', summary.passing)}
              {metric('failing', summary.failing)}
            </div>
            <div className="mt-2 rounded-xl border border-black/10 glass-1 px-3 py-1.5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr("Longest run")}</p>
              <p className="text-sm font-bold text-ink-1">
                {tr("{length} m · Port {port} · {device} ({category}, {speed} Gbps)", { length: summary.longestRunM, port: summary.longestRun.port, device: tr(summary.longestRun.device), category: summary.longestRun.category, speed: summary.longestRun.speedGbps })}
              </p>
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{view === 'rear' ? tr("Rear — 110 punch-down blocks") : tr("Front — 48 RJ45 ports")}</p>
                <div className="flex gap-1.5" role="group" aria-label={tr("Patch panel view")}>
                  {['front', 'rear'].map((v) => (
                    <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`min-h-11 rounded-lg px-3 py-1.5 text-[13px] font-semibold ${view === v ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>{tr(v === 'front' ? "Front" : "Rear")}</button>
                  ))}
                  <button type="button" aria-pressed={angled} onClick={() => setAngled(!angled)} className={`min-h-11 rounded-lg px-3 py-1.5 text-[13px] font-semibold ${angled ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>{tr("Angle")}</button>
                </div>
              </div>
              <p className="mb-2 text-[11px] text-ink-3">{tr("Click a patched port to select its run")}</p>
              <div className="min-h-11 rounded-lg border border-black/40 bg-[linear-gradient(180deg,#596368,#323b40_30%,#333e42_78%,#151a1d)] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-transform duration-200" style={angled ? { transform: 'perspective(900px) rotateY(-14deg)' } : undefined}>
              <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-12" role="group" aria-label={tr("Patch panel ports")}>
                {Array.from({ length: PORT_COUNT }, (_, i) => {
                  const port = i + 1;
                  const run = runByPort.get(port);
                  if (!run) {
                    return (
                      <div key={port} className="flex h-11 items-center justify-center rounded border border-white/10 bg-black/30 text-[11px] tabular-nums text-white/40" aria-hidden="true">
                        {port}
                      </div>
                    );
                  }
                  const status = linkStatus(run);
                  return (
                    <button
                      key={port}
                      type="button"
                      onClick={() => setSelectedPort(port)}
                      aria-pressed={selectedPort === port}
                      aria-label={tr('Port {port} — {device} — {status}', { port, device: tr(run.device), status: tr(STATUS_LABEL[status.code]) })}
                      title={tr('{device} — {message}', { device: tr(run.device), message: translateMessage(tr, status.message) })}
                      className={`flex h-11 items-center justify-center rounded border text-[12px] font-bold tabular-nums ${STATUS_STYLE[status.code]} ${selectedPort === port ? 'ring-2 ring-sky-400' : ''}`}
                    >
                      {port}
                    </button>
                  );
                })}
              </div>
              </div>
              {view === 'rear' && <p className="mt-2 text-[12px] leading-snug text-ink-2">{tr("Rear: every permanent run is punched down once on the 110 blocks and never moves — changes happen at the front patch cords.")}</p>}
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-ink-2">
                <span className="inline-flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-sm bg-emerald-500/60" /> {tr("Link up")}</span>
                <span className="inline-flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-sm bg-red-500/60" /> {tr("Failing")}</span>
                <span className="inline-flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-sm bg-amber-500/60" /> {tr("Unpatched")}</span>
                <span className="inline-flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-sm border border-black/10" /> {tr("Empty")}</span>
              </div>
            </div>

          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          {/* Inspector task card: mission, live readout, one contextual action. */}
          <aside aria-label={tr("Patch panel")} className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr("Patch panel mission")} · {tr("Structured cabling")}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr("Bring every link up without touching a run")}</h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr("Drive the panel yourself. Terminate T568A/B, catch the mixed-standard crossover, check your run lengths — and move a device by moving one patch cord, never the permanent run.")}</p>
            <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
              {tr("Port {port} — {device}: {status}. {passing} links up, {failing} failing, {patched} of {total} patched.", { port: selected.port, device: tr(selected.device), status: tr(STATUS_LABEL[selectedStatus.code]), passing: summary.passing, failing: summary.failing, patched: summary.patched, total: summary.total })}
            </p>
            <label className="mt-2 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr("Selected run")}</span>
              <select value={selectedPort} onChange={(e) => setSelectedPort(Number(e.target.value))} aria-label={tr("Selected run")} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                {runs.map((r) => <option key={r.port} value={r.port}>{tr("Port {port} · {device}", { port: r.port, device: tr(r.device) })} — {tr(STATUS_LABEL[linkStatus(r).code])}</option>)}
              </select>
            </label>
            {selectedStatus.code === 'crossover' ? (
              <button type="button" onClick={fixSelected} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Fix: re-terminate to {standard}', { standard: houseStandard })}</button>
            ) : selectedStatus.code === 'unpatched' ? (
              <button type="button" onClick={patchSelected} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Patch in")}</button>
            ) : selectedStatus.code === 'too-long' || selectedStatus.code === 'unsupported' ? (
              <button type="button" onClick={() => updateSelected({ speedGbps: 1 }, `Port ${selected.port} set to 1 Gbps.`)} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Drop this run to 1 Gbps")}</button>
            ) : summary.failing > 0 ? (
              <button type="button" onClick={() => setSelectedPort(runs.find((r) => ['crossover', 'too-long', 'unsupported'].includes(linkStatus(r).code)).port)} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Inspect the next failing run")}</button>
            ) : (
              <button type="button" onClick={() => loadScenario('crossover')} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr("Mixed-standard trap")}</button>
            )}
          </aside>

          {/* Left rail: house standard + selected-run controls */}
          <div className="rounded-xl glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("House standard")}</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5" role="group" aria-label={tr("House wiring standard")}>
              {STANDARDS.map((standard) => (
                <button
                  key={standard}
                  type="button"
                  onClick={() => setHouseStandard(standard)}
                  aria-pressed={houseStandard === standard}
                  title={tr("T568A and T568B differ only in which pair is green vs orange — pick one everywhere.")}
                  className={`min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold transition ${
                    houseStandard === standard ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'
                  }`}
                >
                  {standard}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-snug text-ink-2">
              {tr("One standard everywhere. A run with {other} at one end is a crossover.", { other: houseStandard === 'T568A' ? 'T568B' : 'T568A' })}
            </p>

            <div className="mt-3 space-y-2.5">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr("Cable — {category}", { category: selected.category })}</span>
                <select
                  value={selected.category}
                  onChange={(e) => updateSelected({ category: e.target.value }, `Port ${selected.port} re-pulled as ${e.target.value}.`)}
                  aria-label={tr("Cable category for the selected run")}
                  className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr("Run length — {length} m", { length: selected.lengthM })}</span>
                <input
                  type="range"
                  min="5"
                  max="120"
                  value={selected.lengthM}
                  onChange={(e) => updateSelected({ lengthM: Number(e.target.value) })}
                  className="mt-0.5 min-h-11 w-full accent-[#7C3AED]"
                  aria-label={tr("Run length in metres")}
                />
                <span className="text-[11px] leading-snug text-ink-3">
                  {translateMessage(tr, checkRunLength(selected).reason)}.
                </span>
              </label>
              <div className="flex overflow-hidden rounded-lg border border-black/10" role="group" aria-label={tr("Link speed")}>
                {[1, 10].map((speed) => (
                  <button
                    key={speed}
                    type="button"
                    onClick={() => updateSelected({ speedGbps: speed }, `Port ${selected.port} set to ${speed} Gbps.`)}
                    aria-pressed={selected.speedGbps === speed}
                    className={`min-h-11 flex-1 px-2.5 py-1 text-[13px] font-semibold ${selected.speedGbps === speed ? 'glass-btn rounded-none' : 'glass-1 text-ink-2'}`}
                  >
                    {speed} Gbps
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <button type="button" onClick={fixSelected} className="min-h-11 rounded-lg glass-btn px-2 py-1.5 text-xs font-semibold">
                {tr('Fix: re-terminate to {standard}', { standard: houseStandard })}
              </button>
              <button type="button" onClick={patchSelected} disabled={selected.switchPort != null} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-xs font-semibold text-ink-1 disabled:opacity-40">{tr("Patch in")}</button>
              <button type="button" onClick={unpatchSelected} disabled={selected.switchPort == null} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-xs font-semibold text-ink-1 disabled:opacity-40">{tr("Pull patch cord")}</button>
              <button type="button" onClick={reset} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-xs font-semibold text-ink-1">{tr("Reset panel")}</button>
            </div>

            <p className="mt-3 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Scenarios")}</p>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5">
              <button type="button" onClick={() => loadScenario('crossover')} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-xs font-semibold text-ink-1">{tr("Mixed-standard trap")}</button>
              <button type="button" onClick={() => loadScenario('long-run')} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-xs font-semibold text-ink-1">{tr("Long Cat 6 run")}</button>
            </div>
          </div>

        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-2">
            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-ink-1">
                  {tr("Port {port} — {device}", { port: selected.port, device: tr(selected.device) })}
                </p>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${selectedStatus.code === 'pass' ? 'bg-emerald-500/10 text-emerald-700' : selectedStatus.code === 'unpatched' ? 'bg-amber-500/10 text-amber-700' : 'bg-red-500/10 text-red-700'}`}>
                  {selectedStatus.code === 'pass' ? <CheckCircle2 size={12} /> : selectedStatus.code === 'unpatched' ? <Unplug size={12} /> : <AlertTriangle size={12} />}
                  {tr(STATUS_LABEL[selectedStatus.code])}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-ink-2">{translateMessage(tr, selectedStatus.message)}</p>
              <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[13px] text-ink-2 sm:grid-cols-3">
                <span>{tr("Cable:")} <strong className="text-ink-1">{selected.category}</strong></span>
                <span>{tr("Length:")} <strong className="text-ink-1">{selected.lengthM} m</strong> {tr("(limit {limit} m)", { limit: selectedStatus.limitM })}</span>
                <span>{tr("Speed:")} <strong className="text-ink-1">{selected.speedGbps} Gbps</strong></span>
                <span>{tr("Outlet:")} <strong className="text-ink-1">{selected.outletStandard}</strong></span>
                <span>{tr("Panel:")} <strong className="text-ink-1">{selected.panelStandard}</strong></span>
                <span>
                  {tr("Patch cord:")}{' '}
                  {selected.switchPort == null ? (
                    <strong className="text-ink-1">{tr("none")}</strong>
                  ) : (
                    <label className="inline-flex items-center gap-1">
                      <span className="sr-only">{tr("Switch port for port {port}", { port: selected.port })}</span>
                      <select
                        value={selected.switchPort}
                        onChange={(e) => moveSelectedCord(e.target.value)}
                        aria-label={tr('Switch port for port {port}', { port: selected.port })}
                        className="min-h-11 rounded border border-black/10 glass-1 px-1 py-0.5 text-[13px] font-bold text-ink-1"
                      >
                        {Array.from({ length: 24 }, (_, i) => i + 1).map((p) => (
                          <option key={p} value={p}>{tr("switch {port}", { port: p })}</option>
                        ))}
                      </select>
                    </label>
                  )}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => updateSelected({ outletStandard: selected.outletStandard === 'T568A' ? 'T568B' : 'T568A' }, `Port ${selected.port} outlet re-terminated.`)}
                  className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1 text-xs font-semibold text-ink-1"
                >
                  {tr('Re-terminate outlet ({from} → {to})', { from: selected.outletStandard, to: selected.outletStandard === 'T568A' ? 'T568B' : 'T568A' })}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = reterminateRun(selected, 'panel', selected.panelStandard === 'T568A' ? 'T568B' : 'T568A');
                    applyRuns(runs.map((r) => (r.port === selected.port ? next : r)), `Port ${selected.port} panel end re-terminated to ${next.panelStandard}.`);
                  }}
                  className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1 text-xs font-semibold text-ink-1"
                >
                  {tr('Re-terminate panel ({from} → {to})', { from: selected.panelStandard, to: selected.panelStandard === 'T568A' ? 'T568B' : 'T568A' })}
                </button>
              </div>
            </div>
            <div className="rounded-xl border border-black/10 glass-1 p-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">
                {tr("Rear 110 blocks — port {port} pinout", { port: selected.port })}
              </p>
              <p className="mt-1 text-xs leading-snug text-ink-2">{tr("T568A and T568B differ only in the green vs orange pair. When the two ends disagree, those pins are crossed and the link fails.")}</p>
              <table className="mt-2 w-full text-[12px]">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-ink-3">
                    <th className="py-0.5 pr-1 font-semibold">{tr("Pin")}</th>
                    <th className="py-0.5 pr-1 font-semibold">{tr("Outlet ({standard})", { standard: selected.outletStandard })}</th>
                    <th className="py-0.5 font-semibold">{tr("Panel ({standard})", { standard: selected.panelStandard })}</th>
                  </tr>
                </thead>
                <tbody>
                  {outletPins.map((colour, i) => {
                    const crossed = colour !== panelPins[i];
                    return (
                      <tr key={i} className={crossed ? 'bg-red-500/10 font-semibold text-red-800' : 'text-ink-2'}>
                        <td className="py-0.5 pr-1 tabular-nums">{i + 1}</td>
                        <td className="py-0.5 pr-1">{tr(colour)}</td>
                        <td className="py-0.5">{tr(panelPins[i])}{crossed ? tr('  ✕ crossed') : ''}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-black/10 glass-1 p-3">
              <p className="flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-ink-2">
                <Cable size={13} /> {tr("Patch cords — panel → switch")}
              </p>
              <ul className="mt-2 space-y-1">
                {runs.filter((r) => r.switchPort != null).map((r) => (
                  <li key={r.port} className="flex items-center justify-between gap-2 text-[13px] text-ink-2">
                    <button type="button" onClick={() => setSelectedPort(r.port)} className="min-h-11 text-left font-semibold text-ink-1 underline-offset-2 hover:underline">
                      {tr("Port {port} · {device}", { port: r.port, device: tr(r.device) })}
                    </button>
                    <span className="shrink-0 font-mono text-[12px]">→ sw {r.switchPort}</span>
                  </li>
                ))}
                {runs.filter((r) => r.switchPort != null).length === 0 && (
                  <li className="text-[13px] text-ink-3">{tr("No patch cords plugged in.")}</li>
                )}
              </ul>
              <p className="mt-2 text-xs leading-snug text-ink-3">{tr("Moving a device means moving one patch cord. The permanent run behind the panel never moves.")}</p>
            </div>
          <details className="rounded-xl glass-1 p-3">
            <summary className="flex min-h-11 cursor-pointer items-center text-base font-bold text-ink-1">{tr("Panel log")}</summary>
            <div className="rounded-xl border border-black/10 glass-1 p-3 mt-2">
              {events.length === 0 ? (
                <p className="text-[13px] text-ink-3">{tr("No panel events yet. Fix the crossover on port 6, or patch in the camera on port 7.")}</p>
              ) : (
                <ul className="space-y-1.5">
                  {events.map((event) => (
                    <li key={event.id} className="text-[13px] text-ink-2">
                      <span className="font-mono text-[11px] text-ink-3">{event.time}</span> — {translateMessage(tr, event.text)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </details>
          <details className="rounded-xl glass-1 p-3">
            <summary className="flex min-h-11 cursor-pointer items-center text-base font-bold text-ink-1">{tr("Termination schedule — updates live")}</summary>
            <pre className="mt-2 max-h-64 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900]">{terminationSchedule(runs)}</pre>
          </details>
        </div>
      </div>

      {/* Below the fold: the Visual Lab sections. */}
      <div className="mt-6 space-y-4">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Lab brief — the patch panel")}</summary>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">{tr("A patch panel is the permanent end of every copper run in a building. The horizontal cable is punched down once on the rear 110 blocks and never moves again; the front shows 48 numbered RJ45 ports, and short patch cords connect each port to the switch. T568A and T568B differ only in which pair is green vs orange — pick one standard everywhere. Copper runs max out at 100 m; Cat 6 carries 10 Gbps only to about 55 m, while Cat 6a carries 10 Gbps the full 100 m.")}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Objectives")}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-2">
                <li>{tr("Read a termination schedule and spot a mixed-standard run.")}</li>
                <li>{tr("Re-terminate a run so both ends use the same standard.")}</li>
                <li>{tr("Apply the 100 m copper limit and the Cat 6 ~55 m limit at 10 Gbps.")}</li>
                <li>{tr("Move a device by moving one patch cord — never the permanent run.")}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Exam lens")}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-2">
                <li><strong className="text-ink-1">T568A vs T568B:</strong> {tr("only the green and orange pairs swap.")}</li>
                <li><strong className="text-ink-1">{tr("Crossover:")}</strong> {tr("mixed standards fail the link test.")}</li>
                <li><strong className="text-ink-1">100 m:</strong> {tr("the copper maximum for the whole channel.")}</li>
                <li><strong className="text-ink-1">{tr("Structured cabling:")}</strong> {tr("moves happen at the patch cord.")}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Exercises — in order")}</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-2">
            {EXERCISES.map((ex) => (
              <li key={ex.title}>
                <strong className="text-ink-1">{tr(ex.title)}.</strong> {tr(ex.body)}
              </li>
            ))}
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr("Debrief — what you should have seen")}</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">
            <li>{tr("The mixed-standard run fails as a crossover, not as a length problem — the pinout shows exactly which pins are crossed.")}</li>
            <li>{tr("The 72 m Cat 6 run passes at 1 Gbps and fails at 10 Gbps: the length limit depends on the speed, not just the cable.")}</li>
            <li>{tr("Cat 6a is the only copper in this panel that carries 10 Gbps to 100 m; Cat 5e cannot carry 10 Gbps at all.")}</li>
            <li>{tr("Moving the printer's patch cord changes nothing about its run — port, length and terminations stay identical.")}</li>
            <li>{tr("The longest run on the panel is 88 m, inside the 100 m copper limit — but it only passes because it is Cat 6a at 10 Gbps.")}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr("Check yourself")}</h4>
          <div className="mt-2 space-y-2">
            {CHECK_YOURSELF.map((item, i) => (
              <div key={item.q} className="min-h-11 rounded-lg border border-black/10 glass-1 p-3">
                <p className="text-sm font-semibold text-ink-1">{tr(item.q)}</p>
                {revealed[i] ? (
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{tr(item.a)}</p>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRevealed((prev) => ({ ...prev, [i]: true }))}
                    className="mt-1.5 rounded-lg glass-btn px-2.5 py-1 text-xs font-semibold"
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
