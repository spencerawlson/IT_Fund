import RackWorkbench from './RackWorkbench';
import { useVizT } from './vizI18n';
import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Fan, Thermometer, Zap } from 'lucide-react';
import {
  BREAKER_RATING_W,

  createRack,
  totalDrawW,
  feedDrawW,
  poweredLoadW,
  equilibriumTempC,
  stepTemperature,
  checkBreakers,
  resetBreaker,
  bindingFeed,
  setDeviceFeed,
  splitFeeds,
  shedLoad,
  restoreFullPower,
  moveAllToFeed,
  tempStatus,
  rackConfigText,
} from '@/lib/serverRack';

const TICK_MS = 100;
const MAX_HISTORY = 60;
const MAX_EVENTS = 8;

function freshSim() {
  return {
    rack: createRack(),
    events: [],
    tempHistory: [],
    tickCount: 0,
    nextId: 1,
  };
}

// Event lines are stored in English and translated at render, so switching
// language re-translates the whole log.
function translateEvent(tr, text) {
  let m;
  if ((m = text.match(/^Feed (\w) breaker TRIPPED — (\S+) W on a (\S+) W breaker\.$/)))
    return tr('Feed {feed} breaker TRIPPED — {w} W on a {rating} W breaker.', { feed: m[1], w: m[2], rating: m[3] });
  if ((m = text.match(/^Feed (\w) breaker reset — load (\S+) W, under the (\S+) W rating\.$/)))
    return tr('Feed {feed} breaker reset — load {w} W, under the {rating} W rating.', { feed: m[1], w: m[2], rating: m[3] });
  if ((m = text.match(/^Feed (\w) reset refused — still (\S+) W on a (\S+) W breaker\. Move or shed load first\.$/)))
    return tr('Feed {feed} reset refused — still {w} W on a {rating} W breaker. Move or shed load first.', { feed: m[1], w: m[2], rating: m[3] });
  if ((m = text.match(/^All load moved to feed (\w)\.$/)))
    return tr('All load moved to feed {feed}.', { feed: m[1] });
  return tr(text);
}

function TempChart({ history }) {
  const tr = useVizT();
  const width = 600;
  const height = 120;
  const min = 20;
  const max = 50;
  const points = history.map((v, i) => {
    const x = history.length <= 1 ? 0 : (i / (MAX_HISTORY - 1)) * width;
    const y = height - ((Math.min(Math.max(v, min), max) - min) / (max - min)) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Cabinet temperature")}</p>
        <p className="text-[11px] text-ink-3">{tr("last {n} s · °C", { n: MAX_HISTORY })}</p>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-16 w-full" role="img" aria-label={tr("Cabinet temperature over the last minute")}>
        {[25, 35, 45].map((v) => {
          const y = height - ((v - min) / (max - min)) * height;
          return (
            <g key={v}>
              <line x1="0" x2={width} y1={y} y2={y} stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
              <text x="4" y={y - 3} fontSize="10" fill="#5B6472">{v}°</text>
            </g>
          );
        })}
        {points && <polyline points={points} fill="none" stroke="#7C3AED" strokeWidth="2" />}
        {history.length === 0 && (
          <text x={width / 2} y={height / 2} textAnchor="middle" fontSize="12" fill="#5B6472">{tr("waiting for the first sample…")}</text>
        )}
      </svg>
    </div>
  );
}

export default function ServerRackSimulator() {
  const tr = useVizT();
  const [paused, setPaused] = useState(false);
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim());

  const bump = () => setVersion((v) => v + 1);

  const logEvent = (sim, text) => {
    sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
    sim.nextId += 1;
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      const rack = sim.rack;
      for (const feed of checkBreakers(rack)) {
        logEvent(sim, `Feed ${feed} breaker TRIPPED — ${feedDrawW(rack, feed)} W on a ${BREAKER_RATING_W} W breaker.`);
      }
      stepTemperature(rack, TICK_MS / 1000);
      sim.tickCount += 1;
      if (sim.tickCount % 10 === 0) {
        sim.tempHistory = [...sim.tempHistory, rack.tempC].slice(-MAX_HISTORY);
      }
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const sim = simRef.current;
  const rack = sim.rack;
  const total = totalDrawW(rack);
  const loadA = feedDrawW(rack, 'A');
  const loadB = feedDrawW(rack, 'B');
  const binding = bindingFeed(rack);
  const anyTripped = rack.tripped.A || rack.tripped.B;
  const status = tempStatus(rack.tempC);
  const equilibrium = equilibriumTempC(rack);

  const reset = () => {
    simRef.current = freshSim();
    bump();
  };

  const doSplit = () => {
    splitFeeds(sim.rack);
    logEvent(sim, 'Load split across feeds A/B — Server 2 + Server 3 moved to feed B.');
    bump();
  };

  const doShed = () => {
    shedLoad(sim.rack);
    logEvent(sim, 'Shed 1,000 W — Server 3 + NAS powered off.');
    bump();
  };

  const doRestore = () => {
    restoreFullPower(sim.rack);
    logEvent(sim, 'Trip setup restored — everything powered, everything on feed A.');
    bump();
  };

  const doMoveAll = (feed) => {
    moveAllToFeed(sim.rack, feed);
    logEvent(sim, `All load moved to feed ${feed}.`);
    bump();
  };

  const doResetBreaker = (feed) => {
    const result = resetBreaker(sim.rack, feed);
    if (result.ok) {
      logEvent(sim, `Feed ${feed} breaker reset — load ${feedDrawW(sim.rack, feed)} W, under the ${BREAKER_RATING_W} W rating.`);
    } else if (result.reason === 'still-overloaded') {
      logEvent(sim, `Feed ${feed} reset refused — still ${feedDrawW(sim.rack, feed)} W on a ${BREAKER_RATING_W} W breaker. Move or shed load first.`);
    }
    bump();
  };

  const toggleFans = () => {
    rack.fansOn = !rack.fansOn;
    logEvent(sim, rack.fansOn ? 'Fans back on — cabinet will settle cooler.' : 'Fans off — cabinet will settle 6 °C hotter.');
    bump();
  };

  const toggleCabling = () => {
    rack.cablingMessy = !rack.cablingMessy;
    logEvent(sim, rack.cablingMessy ? 'Cabling messy — blocked airflow, cabinet will settle 3 °C hotter.' : 'Cabling tidied — airflow restored.');
    bump();
  };

  const metric = (label, value) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-3">{tr(label)}</p>
      <p className="mt-0.5 text-base font-bold tabular-nums text-ink-1">{value}</p>
    </div>
  );

  const breakerRow = (feed) => {
    const load = feed === 'A' ? loadA : loadB;
    const tripped = rack.tripped[feed];
    return (
      <div className={`rounded-lg border p-2 ${tripped ? 'border-red-500/40 bg-red-500/5' : 'border-black/10 glass-1'}`}>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] font-bold text-ink-1">{tr("Feed {feed}", { feed })} <span className="font-mono text-[11px] font-normal text-ink-3">{load} W</span></p>
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${tripped ? 'bg-red-500/10 text-red-700' : 'bg-emerald-500/10 text-emerald-700'}`}>
            {tripped ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />} {tripped ? tr('TRIPPED') : 'OK'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => doResetBreaker(feed)}
          disabled={!tripped}
          className="mt-1.5 w-full rounded-lg border border-black/10 glass-1 px-2 py-1 text-xs font-semibold text-ink-1 disabled:opacity-40"
        >
          {tr('Reset breaker {feed}', { feed })}
        </button>
      </div>
    );
  };

  // One screen on desktop: power controls on the left, load + temperature in
  // the middle, the rack itself on the right. Breaker headroom sits directly
  // under the primary counters. On narrow screens the rails stack in
  // reading order.
  return (
    <div>
      <RackWorkbench rack={rack} move={(id, feed) => { setDeviceFeed(rack, id, feed); bump(); }} resetBreaker={doResetBreaker} />
      <details className="mt-5"><summary className="cursor-pointer py-2 font-semibold">{tr("Power controls and telemetry")}</summary>
      <div className="grid gap-4 lg:grid-cols-[232px_minmax(0,1fr)_272px]">
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1">
          {/* Left rail: power drill controls */}
          <div className="rounded-xl glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Power drill")}</p>
            <div className="mt-2 space-y-1.5">
              <button type="button" onClick={doRestore} className="w-full rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-left text-[13px] font-semibold text-ink-1">{tr("Trip setup — all on feed A")}</button>
              <button type="button" onClick={doSplit} className="w-full rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-left text-[13px] font-semibold text-ink-1">{tr("Split feeds A / B")}</button>
              <button type="button" onClick={doShed} className="w-full rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-left text-[13px] font-semibold text-ink-1">{tr("Shed 1,000 W")}</button>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-ink-3">{tr("2,575 W on feed A’s 1,840 W breaker — redistribute the load, then reset.")}</p>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <button type="button" onClick={() => doMoveAll('A')} className="rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">{tr("Move all → A")}</button>
              <button type="button" onClick={() => doMoveAll('B')} className="rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">{tr("Move all → B")}</button>
            </div>

            <div className="mt-2.5 space-y-1.5">
              {breakerRow('A')}
              {breakerRow('B')}
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={toggleFans}
                aria-pressed={!rack.fansOn}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-xs font-semibold ${rack.fansOn ? 'border border-black/10 glass-1 text-ink-1' : 'bg-amber-500/15 text-amber-700'}`}
              >
                <Fan size={13} /> {rack.fansOn ? tr("Fans on") : tr("Fans off")}
              </button>
              <button
                type="button"
                onClick={toggleCabling}
                aria-pressed={rack.cablingMessy}
                className={`rounded-lg px-1 py-1.5 text-xs font-semibold ${rack.cablingMessy ? 'bg-amber-500/15 text-amber-700' : 'border border-black/10 glass-1 text-ink-1'}`}
              >
                {rack.cablingMessy ? tr("Messy cabling") : tr("Tidy cabling")}
              </button>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-ink-3">{tr("Fans off +6 °C · messy cabling +3 °C to the settled temperature.")}</p>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <button type="button" onClick={() => setPaused((p) => !p)} className="rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                {paused ? tr("Resume") : tr("Pause")}
              </button>
              <button type="button" onClick={reset} className="rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">{tr("Reset")}</button>
            </div>
          </div>

          {/* Event log */}
          <div className=" flex flex-col lg:flex-1">
            <p className="mb-1 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Power event log")}</p>
            <div className="max-h-36 overflow-y-auto rounded-xl border border-black/10 glass-1 p-3 lg:min-h-36 lg:max-h-none lg:flex-1 lg:basis-0">
              {sim.events.length === 0 ? (
                <p className="text-[13px] text-ink-3">{tr("No power events yet. Feed A trips as soon as the load passes its 1,840 W breaker.")}</p>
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
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-2">

          {/* Middle: live metrics, breaker headroom, temperature, load by device */}
          <div className="min-w-0">
            <div className="grid grid-cols-4 gap-2">
              {metric('Load', `${total} W`)}
              {metric('Feed A', `${loadA} W`)}
              {metric('Feed B', `${loadB} W`)}
              {metric('Temp', `${rack.tempC.toFixed(1)} °C`)}
            </div>

            {/* Derived metric, directly */}
            <div className="mt-2 rounded-xl border border-black/10 glass-1 p-2">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[13px] font-bold text-ink-1">
                  <Zap size={13} className="mr-1 inline" />
                  {tr('Breaker headroom — {state}', { state: anyTripped ? tr('a feed is tripped') : tr('{w} W on feed {feed}', { w: binding.headroomW, feed: binding.feed }) })}
                </p>
                <p className="text-[11px] tabular-nums text-ink-3">{tr("rating {rating} W per feed", { rating: BREAKER_RATING_W })}</p>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
                <div
                  className={`h-full rounded-full ${anyTripped ? 'bg-red-500' : binding.headroomW < 0 ? 'bg-red-500' : binding.headroomW < 300 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${anyTripped ? 100 : Math.min(100, Math.max(0, (feedDrawW(rack, binding.feed) / BREAKER_RATING_W) * 100))}%` }}
                />
              </div>
              <p className="mt-1 text-[11px] leading-snug text-ink-2">
                {anyTripped
                  ? tr('Move load off the tripped feed (or shed it), then press Reset breaker — a reset only holds under the rating.')
                  : tr('Feed {feed} is closest to tripping at {w} W of {rating} W.', { feed: binding.feed, w: feedDrawW(rack, binding.feed), rating: BREAKER_RATING_W })}
              </p>
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <TempChart history={sim.tempHistory} />
              <p className="mt-1 flex items-center gap-1 text-[13px] font-semibold text-ink-1">
                <Thermometer size={14} />
                {rack.tempC.toFixed(1)} °C — {tr(status)}
                <span className="font-normal text-ink-3">{tr("· settling toward {temp} °C", { temp: equilibrium.toFixed(1) })}</span>
              </p>
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Load by device")}</p>
              <ul className="mt-2 space-y-1">
                {rack.devices.map((device) => {
                  const dark = !device.powered || rack.tripped[device.feed];
                  const draw = device.powered && !rack.tripped[device.feed] ? device.watts : 0;
                  return (
                    <li key={device.id} className="flex items-center gap-2 text-[12px]">
                      <span className="w-20 shrink-0 font-semibold text-ink-1">{tr(device.name)}</span>
                      <span className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
                        <span className={`block h-full rounded-full ${dark ? 'bg-zinc-400' : 'bg-violet-500'}`} style={{ width: `${(draw / 600) * 100}%` }} />
                      </span>
                      <span className="w-14 shrink-0 text-right tabular-nums text-ink-2">{dark ? '0 W' : `${device.watts} W`}</span>
                      <span className="w-12 shrink-0 text-right font-mono text-[11px] text-ink-3">{tr("feed {feed}", { feed: device.feed })}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-2 text-[11px] leading-snug text-ink-3">{tr("Drawing {drawn} W of {total} W assigned — a tripped feed’s devices stay dark until reset.", { drawn: poweredLoadW(rack), total })}</p>
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-3">

          {/* PDU / feed config */}
          <div className=" flex flex-col lg:flex-1">
            <p className="mb-1 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Rack config — updates live")}</p>
            <pre className="whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-2.5 font-mono text-[11px] leading-snug text-[#859900] lg:flex-1">{rackConfigText(rack)}</pre>
          </div>
        </div>
      </div>

      </details>
      {/* Below the fold: lab brief, exercises, debrief — the one-screen fit above is unaffected. */}
      <div className="mt-8 space-y-6">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr("Lab brief — the 42U rack")}</summary>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">{tr("A rack cabinet is the furniture of the data centre: 42U tall, 19 inches wide, and the home of every server, switch and UPS in the room. One rack unit (1U) is 44.45 mm, so the cabinet stands 2,010 mm tall with 1,867 mm of usable height and a static load rating of 1,500 kg. Perforated doors and 2–4 fan trays (120/140 mm) push air front-to-back through the gear, and a PDU — 8, 12 or 24 outlets, as a 1U strip or a 0U vertical — feeds it all from two independent feeds, A and B.")}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Objectives")}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-2">
                <li>{tr("Read a rack: units, rails, fan trays, PDU and feeds.")}</li>
                <li>{tr("Trip a breaker on purpose and recover from it safely.")}</li>
                <li>{tr("Split load across two feeds and shed load to fit a breaker.")}</li>
                <li>{tr("Connect load, airflow and temperature — and see all three move.")}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr("Exam lens")}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-2">
                <li><strong>1U = 44.45 mm</strong> {tr("— 42U ≈ 1,867 mm usable height.")}</li>
                <li><strong>PDU</strong> {tr("— power distribution unit; 1U strip or 0U vertical.")}</li>
                <li><strong>{tr("Dual feed (A/B)")}</strong> {tr("— two independent power paths per rack.")}</li>
                <li><strong>{tr("Front-to-back airflow")}</strong> {tr("— cold air in the front, hot air out the back.")}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr("Exercises — in order")}</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-2">
            <li>
              <strong className="text-ink-1">{tr("Trip the breaker.")}</strong> {tr("The rack starts at 2,575 W, all on feed A. Watch feed A trip against its 1,840 W breaker and the cabinet go dark — then read the headroom bar.")}
            </li>
            <li>
              <strong className="text-ink-1">{tr("Split the feeds.")}</strong> {tr("Press “Split feeds A / B” (Server 2 + Server 3 move to feed B: A 1,375 W, B 1,200 W). Both feeds are under their breakers now — press “Reset breaker A” and power returns. Try resetting")} <em>{tr("before")}</em> {tr("splitting: the reset refuses while the feed is still overloaded.")}
            </li>
            <li>
              <strong className="text-ink-1">{tr("Separate experiment: shed load and watch the temperature fall.")}</strong> {tr("Press “Shed 1,000 W” (Server 3 + NAS off) and the load drops to 1,575 W. The cabinet settles from 38.5 °C toward 32.4 °C — less power drawn, less heat to move.")}
            </li>
            <li>
              <strong className="text-ink-1">{tr("Break the cooling.")}</strong> {tr("Turn the fans off (+6 °C) and make the cabling messy (+3 °C). The temperature the cabinet settles at climbs even though the load never changed — airflow is part of the power budget.")}
            </li>
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr("Debrief — what you should have seen")}</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">
            <li>{tr("Feed A trips the moment its load passes 1,840 W — breakers protect the circuit, they do not negotiate.")}</li>
            <li>{tr("A reset only holds once the load is under the rating; splitting the feeds is what makes the reset stick.")}</li>
            <li>{tr("Shedding 1,000 W (Server 3 + NAS) drops the load to 1,575 W and the temperature from 38.5 °C toward 32.4 °C.")}</li>
            <li>{tr("Fans off and messy cabling raise the settled temperature without touching the load — cooling is capacity too.")}</li>
            <li>{tr("27U of the cabinet sits empty: a rack is planned with growth space, not filled to the top on day one.")}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr("Check yourself")}</h4>
          <div className="mt-2 space-y-2">
            <details className="rounded-lg border border-black/10 glass-1 p-3">
              <summary className="cursor-pointer text-sm font-semibold text-ink-1">{tr("A 42U cabinet is 2,010 mm tall. How tall is 1U, and how much of the cabinet is usable?")}</summary>
              <p className="mt-1 text-sm text-ink-2">{tr("1U is 44.45 mm — 42 × 44.45 mm = 1,866.9 mm, which is the 1,867 mm of usable height. The rest is frame, rails and doors.")}</p>
            </details>
            <details className="rounded-lg border border-black/10 glass-1 p-3">
              <summary className="cursor-pointer text-sm font-semibold text-ink-1">{tr("Feed A carries 2,575 W on a 1,840 W breaker. What happens, and what fixes it?")}</summary>
              <p className="mt-1 text-sm text-ink-2">{tr("The breaker trips and feed A goes dark. Move enough load to feed B to bring both feeds within 1,840 W, then reset A. All devices can stay online.")}</p>
            </details>
            <details className="rounded-lg border border-black/10 glass-1 p-3">
              <summary className="cursor-pointer text-sm font-semibold text-ink-1">{tr("Why does the temperature fall when you shed load?")}</summary>
              <p className="mt-1 text-sm text-ink-2">{tr("Every watt drawn becomes heat the cabinet must move. Less load means a lower equilibrium temperature — here from 38.5 °C at 2,575 W toward 32.4 °C at 1,575 W.")}</p>
            </details>
            <details className="rounded-lg border border-black/10 glass-1 p-3">
              <summary className="cursor-pointer text-sm font-semibold text-ink-1">{tr("A PDU comes as a 1U strip or a 0U vertical. Which mounting leaves all 42U free for gear?")}</summary>
              <p className="mt-1 text-sm text-ink-2">{tr("The 0U vertical PDU — it mounts in the side channel of the cabinet and uses no rack units at all. The 1U strip costs one unit of gear space.")}</p>
            </details>
          </div>
        </details>
      </div>
    </div>
  );
}
