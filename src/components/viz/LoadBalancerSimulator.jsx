import React, { useEffect, useRef, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';
import LoadBalancerDiagram, { LoadBalancerCounters } from './LoadBalancerDiagram';
import { useVizT } from './vizI18n';
import {
  ALGORITHMS,
  SERVER_CAPACITY,
  MAX_FAILS,
  FAIL_TIMEOUT_MS,
  createServers,
  createRoutingState,
  pickServer,
  requestLatencyMs,
  requestHoldMs,
  summarizeLatencies,
  nginxConf,
} from '@/lib/loadBalancer';

const TICK_MS = 100;
const MAX_LATENCIES = 200;
const MAX_HISTORY = 60;
const MAX_EVENTS = 8;

function serverRowTop(index, count) {
  return ((index + 0.5) / count) * 100;
}

/** Dot position along client → balancer → server, from progress 0..1.
 * Failed requests never reach a server: they stop at the balancer. */
function dotPosition(dot, serverCount) {
  const progress = dot.type === 'failed' ? Math.min(dot.progress, 0.35) : dot.progress;
  const leg1End = 0.35;
  if (progress <= leg1End) {
    const t = progress / leg1End;
    return { x: 10 + (40 - 10) * t, y: 50 + (22 - 50) * t };
  }
  const t = (dot.progress - leg1End) / (1 - leg1End);
  return { x: 40 + (78 - 40) * t, y: 22 + (serverRowTop(dot.serverIndex, serverCount) - 22) * t };
}

function freshSim(serverCount) {
  return {
    servers: createServers(serverCount),
    routing: createRoutingState(),
    dots: [],
    latencies: [],
    p95History: [],
    sent: 0,
    completed: 0,
    failed503: 0,
    events: [],
    spawnAcc: 0,
    spawnTimes: [],
    tickCount: 0,
    nextId: 1,
  };
}

function P95Chart({ history }) {
  const tr = useVizT();
  const width = 600;
  const height = 120;
  const max = 1000;
  const points = history.map((v, i) => {
    const x = history.length <= 1 ? 0 : (i / (MAX_HISTORY - 1)) * width;
    const y = height - Math.min(v, max) / max * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('p95 response time')}</p>
        <p className="text-[11px] text-ink-3">{tr('last {n} s · ms', { n: MAX_HISTORY })}</p>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-20 w-full" role="img" aria-label={tr('p95 response time over the last minute')}>
        {[100, 400, 900].map((v) => {
          const y = height - (v / max) * height;
          return (
            <g key={v}>
              <line x1="0" x2={width} y1={y} y2={y} stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
              <text x="4" y={y - 3} fontSize="10" fill="#5B6472">{v}</text>
            </g>
          );
        })}
        {points && <polyline points={points} fill="none" stroke="#7C3AED" strokeWidth="2" />}
        {history.length === 0 && (
          <text x={width / 2} y={height / 2} textAnchor="middle" fontSize="12" fill="#5B6472">{tr('waiting for completed requests…')}</text>
        )}
      </svg>
    </div>
  );
}

export default function LoadBalancerSimulator() {
  const tr = useVizT();
  const [algorithm, setAlgorithm] = useState('round-robin');
  const [traffic, setTraffic] = useState(6);
  const [pattern, setPattern] = useState('steady');
  const [checkoutMix, setCheckoutMix] = useState(20);
  const [serverCount, setServerCount] = useState(3);
  const [paused, setPaused] = useState(false);
  const [selectedServer, setSelectedServer] = useState(0);
  const [revealed, setRevealed] = useState({});
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim(3));
  const settingsRef = useRef({ algorithm, traffic, pattern, checkoutMix });
  settingsRef.current = { algorithm, traffic, pattern, checkoutMix };

  const bump = () => setVersion((v) => v + 1);

  const logEvent = (sim, text) => {
    sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
    sim.nextId += 1;
  };

  const markDown = (sim, index, reason) => {
    const server = sim.servers[index];
    if (!server.healthy) return;
    server.healthy = false;
    server.downUntil = Date.now() + FAIL_TIMEOUT_MS;
    server.consecutiveFails = 0;
    logEvent(sim, `${server.name} is DOWN — ${reason}. Skipped for 10 s.`);
  };

  const spawnRequest = (sim, now) => {
    const { algorithm: algo, checkoutMix: mix } = settingsRef.current;
    const type = Math.random() * 100 < mix ? 'checkout' : 'page';
    const ip = `10.0.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;
    const index = pickServer(algo, sim.servers, sim.routing, { ip });
    sim.sent += 1;
    sim.spawnTimes.push(now);
    if (index === -1) {
      sim.failed503 += 1;
      sim.dots.push({ id: sim.nextId, type: 'failed', serverIndex: -1, progress: 0, durationMs: 600 });
      sim.nextId += 1;
      return;
    }
    const server = sim.servers[index];
    if (server.active >= SERVER_CAPACITY) {
      server.failed += 1;
      server.consecutiveFails += 1;
      sim.failed503 += 1;
      sim.dots.push({ id: sim.nextId, type: 'failed', serverIndex: index, progress: 0, durationMs: 900 });
      sim.nextId += 1;
      if (server.consecutiveFails >= MAX_FAILS) markDown(sim, index, `${MAX_FAILS} consecutive 503s`);
      return;
    }
    server.active += 1;
    server.consecutiveFails = 0;
    const durationMs = requestHoldMs(type) / server.speed;
    sim.dots.push({ id: sim.nextId, type, serverIndex: index, progress: 0, durationMs });
    sim.nextId += 1;
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      const now = Date.now();
      const { traffic: rate, pattern: pat } = settingsRef.current;
      // Spawn: steady traffic is even; bursty traffic arrives in waves.
      const burstFactor = pat === 'bursty' ? (Math.random() < 0.22 ? 4 : 0.35) : 1;
      sim.spawnAcc += (rate * burstFactor * TICK_MS) / 1000;
      while (sim.spawnAcc >= 1) {
        sim.spawnAcc -= 1;
        spawnRequest(sim, now);
      }
      // Advance in-flight requests; a finished one records its latency.
      // Failed requests only travel as far as the balancer, then fade.
      const remaining = [];
      for (const dot of sim.dots) {
        dot.progress += TICK_MS / dot.durationMs;
        const doneAt = dot.type === 'failed' ? 0.5 : 1;
        if (dot.progress >= doneAt) {
          if (dot.type !== 'failed' && dot.serverIndex >= 0) {
            const server = sim.servers[dot.serverIndex];
            const latency = requestLatencyMs(server, dot.type);
            sim.latencies = [...sim.latencies, latency].slice(-MAX_LATENCIES);
            sim.completed += 1;
            server.completed += 1;
            server.active = Math.max(0, server.active - 1);
          }
        } else {
          remaining.push(dot);
        }
      }
      sim.dots = remaining;
      // Health checks: a down server rejoins after its fail timeout.
      sim.servers.forEach((server) => {
        if (!server.healthy && server.downUntil && now >= server.downUntil) {
          server.healthy = true;
          server.downUntil = null;
          logEvent(sim, `${server.name} passed its health check and rejoined the pool.`);
        }
      });
      // Once a second, sample p95 for the chart and prune the request rate.
      sim.tickCount += 1;
      if (sim.tickCount % 10 === 0) {
        const { p95 } = summarizeLatencies(sim.latencies);
        sim.p95History = [...sim.p95History, p95].slice(-MAX_HISTORY);
      }
      sim.spawnTimes = sim.spawnTimes.filter((t) => now - t <= 1000);
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const sim = simRef.current;
  const stats = summarizeLatencies(sim.latencies);
  const healthyCount = sim.servers.filter((s) => s.healthy).length;
  const reqPerSec = sim.spawnTimes.length;
  const diagramServers = sim.servers.map((s) => ({
    name: s.name,
    conns: s.active,
    max: SERVER_CAPACITY,
    status: !s.healthy ? 'down' : s.active >= SERVER_CAPACITY ? 'overloaded' : 'ok',
  }));
  const dots = sim.dots.map((dot) => {
    const pos = dot.type === 'failed' && dot.serverIndex === -1
      ? { x: 10 + (40 - 10) * Math.min(dot.progress / 0.35, 1), y: 50 + (22 - 50) * Math.min(dot.progress / 0.35, 1) }
      : dotPosition(dot, sim.servers.length);
    return { id: dot.id, type: dot.type, x: pos.x, y: pos.y };
  });

  const reset = (count = serverCount) => {
    simRef.current = freshSim(count);
    bump();
  };

  const changeServerCount = (count) => {
    setServerCount(count);
    reset(count);
  };

  const burst = () => {
    const simNow = simRef.current;
    for (let i = 0; i < 25; i += 1) spawnRequest(simNow, Date.now());
    bump();
  };

  const toggleServer = (index) => {
    const simNow = simRef.current;
    const server = simNow.servers[index];
    if (server.healthy) {
      markDown(simNow, index, 'killed by hand');
    } else {
      server.healthy = true;
      server.downUntil = null;
      server.consecutiveFails = 0;
      logEvent(simNow, `${server.name} was revived by hand.`);
    }
    bump();
  };

  const updateServer = (index, patch) => {
    Object.assign(simRef.current.servers[index], patch);
    bump();
  };

  const serverName = (name) => {
    const m = /^Server (\d+)$/.exec(name);
    return m ? tr('Server {n}', { n: m[1] }) : name;
  };

  // Event-log lines come from the engine with values baked in; re-template
  // them here so the log follows the chosen language. Raw text is stored.
  const translateEvent = (text) => {
    let m = /^(Server \d+) is DOWN — (.+)\. Skipped for 10 s\.$/.exec(text);
    if (m) {
      const reason = /^\d+ consecutive 503s$/.test(m[2])
        ? tr('{n} consecutive 503s', { n: m[2].split(' ')[0] })
        : tr(m[2]);
      return tr('{name} is DOWN — {reason}. Skipped for 10 s.', { name: serverName(m[1]), reason });
    }
    m = /^(Server \d+) passed its health check and rejoined the pool\.$/.exec(text);
    if (m) return tr('{name} passed its health check and rejoined the pool.', { name: serverName(m[1]) });
    m = /^(Server \d+) was revived by hand\.$/.exec(text);
    if (m) return tr('{name} was revived by hand.', { name: serverName(m[1]) });
    return tr(text);
  };

  // nginx.conf stays verbatim code; only its explanatory comments translate.
  const translateNginx = (conf) => conf.split('\n').map((line) => tr(line.trim()) === line.trim() ? line : line.replace(line.trim(), tr(line.trim()))).join('\n');

  const metric = (label, value) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr(label)}</p>
      <p className="mt-0.5 text-base font-bold tabular-nums text-ink-1">{value}</p>
    </div>
  );

  // One screen on desktop: strategy controls on the left, the flow diagram
  // and metrics in the middle, the server pool on the right. The response
  // time (avg / p95 / p99, then the p95 chart) sits under req/s and
  // completed. On narrow screens the rails stack in reading order.
  const selIndex = Math.min(selectedServer, sim.servers.length - 1);
  const selServer = sim.servers[selIndex];

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col gap-4">

        {/* Middle: diagram, live metrics, response-time chart */}
        <div className="min-w-0">
          <LoadBalancerCounters p95={stats.p95} errors503={sim.failed503} healthy={`${healthyCount}/${sim.servers.length}`} />
          <LoadBalancerDiagram
            servers={diagramServers}
            dots={dots}
            selectedIndex={selIndex}
            onSelect={setSelectedServer}
            balancerLabel={ALGORITHMS.find((a) => a.id === algorithm)?.label || 'LOAD BALANCER'}
          />

          {/* Live metrics: request counts on top, response time underneath. */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            {metric('req/s', reqPerSec)}
            {metric('completed', sim.completed)}
            {metric('503s', sim.failed503)}
            {metric('avg', `${stats.avg} ms`)}
            {metric('p95', `${stats.p95} ms`)}
            {metric('p99', `${stats.p99} ms`)}
          </div>

          <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
            <P95Chart history={sim.p95History} />
          </div>
        </div>
      </div>
              <div className="flex min-w-0 flex-col gap-4">
          <aside aria-label={tr('Load balancer mission')} className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('Load balancer mission')}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Spread the load, not just the requests')}</h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Tap a server in the diagram — or pick it below — then kill it and watch health checks route around it. Try every strategy on the same traffic.')}</p>
            <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
              {tr('{strategy} · {healthy} healthy · p95 {p95} ms · {errors} 503s. Selected {name}: {state}, {active} connections.', { strategy: tr(ALGORITHMS.find((a) => a.id === algorithm)?.label), healthy: `${healthyCount}/${sim.servers.length}`, p95: stats.p95, errors: sim.failed503, name: serverName(selServer.name), state: selServer.healthy ? tr('healthy') : tr('DOWN'), active: selServer.active })}
            </p>
            <label className="mt-2 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Selected server')}</span>
              <select value={selIndex} onChange={(e) => setSelectedServer(Number(e.target.value))} aria-label={tr('Selected server')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                {sim.servers.map((server, i) => <option key={server.id} value={i}>{serverName(server.name)} — {server.healthy ? tr('healthy') : tr('DOWN')} · {tr('{active} / {capacity} conns', { active: server.active, capacity: SERVER_CAPACITY })}</option>)}
              </select>
            </label>
            {selServer.healthy ? (
              <button type="button" onClick={() => toggleServer(selIndex)} className="mt-2 min-h-11 w-full rounded-lg border border-red-500/40 bg-red-500/5 px-2 py-2 text-[13px] font-semibold text-red-700">{tr('Kill selected server')}</button>
            ) : (
              <button type="button" onClick={() => toggleServer(selIndex)} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Revive selected server')}</button>
            )}
          </aside>

<div className="flex min-w-0 flex-col gap-4">
        {/* Left rail: balancing strategy + traffic controls */}
        <div className="rounded-xl glass-1 p-3">
          <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Balancing strategy')}</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5" role="group" aria-label={tr('Balancing strategy')}>
            {ALGORITHMS.map((algo) => (
              <button
                key={algo.id}
                type="button"
                onClick={() => setAlgorithm(algo.id)}
                aria-pressed={algorithm === algo.id}
                title={tr(algo.blurb)}
                className={`min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold leading-tight transition ${
                  algorithm === algo.id ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'
                }`}
              >
                {tr(algo.label)}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs leading-snug text-ink-2">{tr(ALGORITHMS.find((a) => a.id === algorithm)?.blurb)}</p>

          <div className="mt-3 space-y-2.5">
            <label className="block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Traffic — {n} req/s', { n: traffic })}</span>
              <input type="range" min="1" max="20" value={traffic} onChange={(e) => setTraffic(Number(e.target.value))} className="mt-0.5 w-full accent-[#7C3AED]" aria-label={tr('Traffic in requests per second')} />
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Checkouts — {n}% of requests', { n: checkoutMix })}</span>
              <input type="range" min="0" max="50" step="5" value={checkoutMix} onChange={(e) => setCheckoutMix(Number(e.target.value))} className="mt-0.5 w-full accent-[#7C3AED]" aria-label={tr('Checkout share of requests')} />
              <span className="text-[11px] leading-snug text-ink-3">{tr('Checkouts hold a connection open for seconds; page views finish fast.')}</span>
            </label>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <div className="flex overflow-hidden rounded-lg border border-black/10" role="group" aria-label={tr('Traffic pattern')}>
              {['steady', 'bursty'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPattern(p)}
                  aria-pressed={pattern === p}
                  className={`min-h-11 px-2.5 py-1 text-[13px] font-semibold capitalize ${pattern === p ? 'glass-btn rounded-none' : 'glass-1 text-ink-2'}`}
                >
                  {tr(p)}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-black/10 px-1.5 py-0.5">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Servers')}</span>
              <button type="button" onClick={() => changeServerCount(Math.max(2, serverCount - 1))} disabled={serverCount <= 2} aria-label={tr('Fewer servers')} className="min-h-11 rounded px-1.5 py-0.5 text-sm font-bold text-ink-1 disabled:opacity-40">−</button>
              <span className="w-4 text-center text-sm font-bold tabular-nums">{serverCount}</span>
              <button type="button" onClick={() => changeServerCount(Math.min(6, serverCount + 1))} disabled={serverCount >= 6} aria-label={tr('More servers')} className="min-h-11 rounded px-1.5 py-0.5 text-sm font-bold text-ink-1 disabled:opacity-40">+</button>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <button type="button" onClick={burst} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
              {tr('Burst ×25')}
            </button>
            <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
              {paused ? tr('Resume') : tr('Pause')}
            </button>
            <button type="button" onClick={() => reset()} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
              {tr('Reset')}
            </button>
          </div>
        </div>

        {/* Health-check log */}
        <div className=" flex flex-col lg:flex-1">
          <p className="mb-1 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Health-check log')}</p>
          <div className="rounded-xl border border-black/10 glass-1 p-3 lg:flex-1">
            {sim.events.length === 0 ? (
              <p className="text-[13px] text-ink-3">{tr('No health events yet. Kill a server, or push traffic until one fails 3 health checks in a row.')}</p>
            ) : (
              <ul className="space-y-1.5">
                {sim.events.map((event) => (
                  <li key={event.id} className="text-[13px] text-ink-2">
                    <span className="font-mono text-[11px] text-ink-3">{event.time}</span> — {translateEvent(event.text)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-4">

        {/* Right rail: the server pool */}
        <div className="flex flex-col gap-2.5">
          {sim.servers.map((server, i) => (
            <div key={server.id} className={`rounded-xl border p-2.5 ${server.healthy ? 'border-black/10 glass-1' : 'border-red-500/40 bg-red-500/5'}`}>
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-ink-1">{serverName(server.name)} <span className="font-mono text-[11px] font-normal text-ink-3">{server.host}</span></p>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${server.healthy ? 'bg-emerald-500/10 text-emerald-700' : 'bg-red-500/10 text-red-700'}`}>
                  {server.healthy ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />} {server.healthy ? tr('healthy') : tr('DOWN')}
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2 text-[11px] text-ink-2">
                <Activity size={13} />
                <span>{tr('{active} / {capacity} conns', { active: server.active, capacity: SERVER_CAPACITY })}</span>
                <span>{tr('· {n} done', { n: server.completed })}</span>
                <span>{tr('· {n} 503s', { n: server.failed })}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
                <div className={`h-full rounded-full ${server.healthy ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ width: `${Math.min(100, (server.active / SERVER_CAPACITY) * 100)}%` }} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-semibold text-ink-1">
                  {tr('Weight')}
                  <button type="button" onClick={() => updateServer(i, { weight: Math.max(1, server.weight - 1) })} disabled={server.weight <= 1} aria-label={tr('Lower weight of {name}', { name: serverName(server.name) })} className="min-h-11 rounded border border-black/10 px-1.5 py-0.5 disabled:opacity-40">−</button>
                  <span className="w-3 text-center tabular-nums">{server.weight}</span>
                  <button type="button" onClick={() => updateServer(i, { weight: Math.min(3, server.weight + 1) })} disabled={server.weight >= 3} aria-label={tr('Raise weight of {name}', { name: serverName(server.name) })} className="min-h-11 rounded border border-black/10 px-1.5 py-0.5 disabled:opacity-40">+</button>
                </span>
                <button
                  type="button"
                  onClick={() => updateServer(i, { speed: server.speed < 1 ? 1 : 0.5 })}
                  aria-pressed={server.speed < 1}
                  title={tr('A slow server answers late and holds connections open.')}
                  className={`min-h-11 rounded-lg px-2 py-1 text-xs font-semibold ${server.speed < 1 ? 'bg-amber-500/15 text-amber-700' : 'border border-black/10 text-ink-2'}`}
                >
                  {server.speed < 1 ? tr('Slow server') : tr('Normal speed')}
                </button>
                <button
                  type="button"
                  onClick={() => toggleServer(i)}
                  className={`min-h-11 ml-auto rounded-lg px-2 py-1 text-xs font-semibold ${server.healthy ? 'border border-red-500/40 text-red-700' : 'glass-btn'}`}
                >
                  {server.healthy ? tr('Kill server') : tr('Revive server')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* nginx.conf */}
        <div className=" flex flex-col lg:flex-1">
          <p className="mb-1 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('nginx.conf — updates live')}</p>
          <pre className="whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900] lg:flex-1">{translateNginx(nginxConf(algorithm, sim.servers))}</pre>
        </div>
      </div>
        </div>
      </div>

      {/* Below the fold: brief, exercises, debrief — collapsed. */}
      <div className="mt-8 space-y-6">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Lab brief — the load balancer')}</summary>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">{tr('Drive the balancer yourself. Pick a strategy, push traffic, make a server slow, kill one — and watch p95, the 503s and the config move. Round robin spreads requests evenly; it does not spread the load.')}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Objectives')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li>{tr('Compare the six balancing strategies under the same traffic.')}</li>
                <li>{tr('See why a slow server hurts round robin more than least connections.')}</li>
                <li>{tr('Kill a server and watch health checks route around it.')}</li>
                <li>{tr('Read the live nginx.conf each strategy produces.')}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Exam lens')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li><strong className="text-ink-1">{tr('Round robin')}</strong> {tr('— even counts, blind to load.')}</li>
                <li><strong className="text-ink-1">{tr('Least connections')}</strong> {tr('— sends work where connections are fewest.')}</li>
                <li><strong className="text-ink-1">{tr('Health checks')}</strong> {tr('— a failing server leaves the pool until it recovers.')}</li>
                <li><strong className="text-ink-1">{tr('p95')}</strong> {tr('— the latency 95% of requests beat; averages hide the tail.')}</li>
              </ul>
            </div>
          </div>
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Exercises — in order')}</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-2">
            <li><strong className="text-ink-1">{tr('Slow one server down.')}</strong> {tr('On round robin, mark a server slow and raise checkouts — watch its connections pile up and p95 climb. Switch to least connections and compare.')}</li>
            <li><strong className="text-ink-1">{tr('Kill a server.')}</strong> {tr('Tap a server in the diagram, kill it, and watch traffic route around it until its health check brings it back.')}</li>
            <li><strong className="text-ink-1">{tr('Burst the pool.')}</strong> {tr('Hit Burst ×25, then add servers until the 503s stop — capacity, not strategy, is the limit.')}</li>
            <li><strong className="text-ink-1">{tr('Read the config.')}</strong> {tr('Flip through all six strategies and read the nginx.conf each one writes.')}</li>
          </ol>
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Debrief — what you should have seen')}</summary>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-2">
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Round robin kept sending the slow server its share; least connections routed around it.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('A killed server left the pool, then rejoined on its own after the health check.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Past pool capacity every strategy returns 503s — no algorithm creates capacity.')}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr('Check yourself')}</h4>
          <div className="mt-2 space-y-2">
            {[
              { q: 'One server is twice as slow as the others. Why does round robin still send it a third of the requests?', a: 'Round robin only counts turns — it never looks at load or latency. Least connections (or weighted round robin) is the fix when servers differ.' },
              { q: 'Every server is healthy, yet clients get 503s. What is wrong?', a: 'The pool is at capacity: each server caps its concurrent connections, so extra requests fail. Add servers or shed load — changing strategy cannot create capacity.' },
            ].map((item, i) => (
              <div key={item.q} className="rounded-lg border border-black/10 p-3">
                <p className="text-sm font-semibold text-ink-1">{tr(item.q)}</p>
                {revealed[i] ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{tr(item.a)}</p>
                ) : (
                  <button type="button" onClick={() => setRevealed((prev) => ({ ...prev, [i]: true }))} className="mt-1.5 min-h-11 rounded-lg border border-black/10 px-3 py-1 text-xs font-semibold text-ink-1">{tr('Reveal answer')}</button>
                )}
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
