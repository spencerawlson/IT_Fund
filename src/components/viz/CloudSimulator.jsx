import React, { useEffect, useRef, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, Cloud, Database, HardDrive, Server } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  AZS,
  BURST_QUEUE,
  QUEUE_DRAIN_PER_S,
  SERVICE_MODELS,
  LAYERS,
  DEPLOYMENT_MODELS,
  ownerFor,
  checkResponsibility,
  desiredInstances,
  stepScaling,
  distributeAcrossAzs,
  createCloud,
  runningInstances,
  capacityFor,
  killAz,
  restoreAz,
  dbProbe,
  applyBurst,
  hourlyCost,
  monthlyCost,
  costPerThousandRequests,
  p95Ms,
  vpcConfig,
} from '@/lib/cloud';

const TICK_MS = 100;
const MAX_EVENTS = 6;

function freshSim() {
  return {
    ...createCloud(),
    events: [],
    tickCount: 0,
    nextId: 1,
  };
}

export default function CloudSimulator() {
  const tr = useVizT();
  const [model, setModel] = useState('iaas');
  const [deployment, setDeployment] = useState('public');
  const [pricing, setPricing] = useState('on-demand');
  const [traffic, setTraffic] = useState(60);
  const [paused, setPaused] = useState(false);
  const [drillLayer, setDrillLayer] = useState('os');
  const [drillFeedback, setDrillFeedback] = useState(null);
  const [drillScore, setDrillScore] = useState({ correct: 0, total: 0 });
  const [probeNote, setProbeNote] = useState('');
  const [objects, setObjects] = useState(128);
  const [revealed, setRevealed] = useState({});
  const [selectedAz, setSelectedAz] = useState('AZ-A');
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim());
  const settingsRef = useRef({ traffic });
  settingsRef.current = { traffic };

  const bump = () => setVersion((v) => v + 1);

  const logEvent = (sim, text) => {
    sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
    sim.nextId += 1;
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      const { traffic: rate } = settingsRef.current;
      const running = runningInstances(sim);
      const capacity = capacityFor(running);
      // Serve what the running fleet can carry; the rest is dropped.
      sim.served += Math.min(rate, capacity) * (TICK_MS / 1000);
      sim.dropped += Math.max(0, rate - capacity) * (TICK_MS / 1000);
      // The queue drains at a fixed rate; each drained message is one
      // serverless invocation.
      const drained = Math.min(sim.queueDepth, QUEUE_DRAIN_PER_S * (TICK_MS / 1000));
      sim.queueDepth -= drained;
      sim.invocations += drained;
      // Once a second, the auto-scaling group steps one instance toward
      // what the traffic wants.
      sim.tickCount += 1;
      if (sim.tickCount % 10 === 0) {
        const wanted = desiredInstances(rate);
        const next = stepScaling(sim.instances, wanted);
        if (next !== sim.instances) {
          sim.instances = next;
          logEvent(sim, `Auto-scaling: fleet → ${next} instances (traffic wants ${wanted}).`);
        }
      }
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const sim = simRef.current;
  const running = runningInstances(sim);
  const wanted = desiredInstances(traffic);
  const dist = distributeAcrossAzs(sim.instances, sim.multiAz);
  const costHr = hourlyCost(sim.instances, pricing);
  const costMo = monthlyCost(sim.instances, pricing);
  const p95 = p95Ms(traffic, running, sim.queueDepth);
  const costPerK = costPerThousandRequests(sim.instances, pricing, traffic);
  const queuePct = Math.min(100, (sim.queueDepth / BURST_QUEUE) * 100);

  const reset = () => {
    simRef.current = freshSim();
    setProbeNote('');
    setDrillFeedback(null);
    bump();
  };

  const burst = () => {
    applyBurst(simRef.current);
    logEvent(simRef.current, `Burst: ${BURST_QUEUE} messages queued (SQS). Draining at ${QUEUE_DRAIN_PER_S}/s — p95 falls as it drains.`);
    bump();
  };

  const kill = (az) => {
    const result = killAz(simRef.current, az);
    result.events.forEach((text) => logEvent(simRef.current, text));
    bump();
  };

  const restore = (az) => {
    const result = restoreAz(simRef.current, az);
    result.events.forEach((text) => logEvent(simRef.current, text));
    bump();
  };

  const probe = () => {
    const result = dbProbe('internet');
    setProbeNote(result.reason);
    logEvent(simRef.current, `DB probe from the internet ${result.reason}`);
    bump();
  };

  const answerDrill = (owner) => {
    const correct = checkResponsibility(model, drillLayer, owner);
    const layer = LAYERS.find((l) => l.id === drillLayer);
    const rightOwner = ownerFor(model, drillLayer);
    setDrillFeedback({
      correct,
      modelLabel: SERVICE_MODELS.find((m) => m.id === model).label,
      layerLabel: layer.label,
      rightOwner,
    });
    setDrillScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
  };

  const toggleReveal = (key) => setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));

  // Event-log lines come from the engine with values baked in; re-template
  // them here so the log follows the chosen language. Raw text is stored.
  const translateEvent = (text) => {
    let m = /^Auto-scaling: fleet → (\d+) instances \(traffic wants (\d+)\)\.$/.exec(text);
    if (m) return tr('Auto-scaling: fleet → {next} instances (traffic wants {wanted}).', { next: m[1], wanted: m[2] });
    m = /^Burst: (\d+) messages queued \(SQS\)\. Draining at (\d+)\/s — p95 falls as it drains\.$/.exec(text);
    if (m) return tr('Burst: {n} messages queued (SQS). Draining at {rate}/s — p95 falls as it drains.', { n: m[1], rate: m[2] });
    m = /^(AZ-[AB]) is DOWN — (\d+) instance\(s\) lost\. Traffic shifts to the surviving AZ\.$/.exec(text);
    if (m) return tr('{az} is DOWN — {n} instance(s) lost. Traffic shifts to the surviving AZ.', { az: m[1], n: m[2] });
    m = /^DB failed over — sync standby in (AZ-[AB]) promoted to primary\. No data loss \(synchronous replication\)\.$/.exec(text);
    if (m) return tr('DB failed over — sync standby in {az} promoted to primary. No data loss (synchronous replication).', { az: m[1] });
    m = /^Read replica in (AZ-[AB]) is lost — replica failover FAILED as designed: replicas are async copies, not standbys\. Reads fall back to the primary\.$/.exec(text);
    if (m) return tr('Read replica in {az} is lost — replica failover FAILED as designed: replicas are async copies, not standbys. Reads fall back to the primary.', { az: m[1] });
    m = /^(AZ-[AB]) is back — (\d+) instance\(s\) running again\.$/.exec(text);
    if (m) return tr('{az} is back — {n} instance(s) running again.', { az: m[1], n: m[2] });
    m = /^Standby rebuilt in (AZ-[AB]) — multi-AZ protection restored\.$/.exec(text);
    if (m) return tr('Standby rebuilt in {az} — multi-AZ protection restored.', { az: m[1] });
    m = /^Read replica rebuilt in (AZ-[AB]) — reads spread out again\.$/.exec(text);
    if (m) return tr('Read replica rebuilt in {az} — reads spread out again.', { az: m[1] });
    m = /^DB probe from the internet (.+)$/.exec(text);
    if (m) return tr('DB probe from the internet {reason}', { reason: tr(m[1]) });
    return tr(text);
  };

  // The VPC config is pseudo-code: identifiers, IPs and keywords stay, the
  // explanatory words and comments follow the chosen language.
  const translateConfig = (conf) => conf.split('\n').map((line) => {
    let m = /^# service model: (\S+)  ·  deployment: (\S+)  ·  pricing: (\S+)$/.exec(line);
    if (m) return tr('# service model: {model}  ·  deployment: {deployment}  ·  pricing: {pricing}', { model: m[1], deployment: tr(m[2]), pricing: tr(m[3]) });
    m = /^auto-scaling group  min (\d+)  max (\d+)  desired (\d+)$/.exec(line);
    if (m) return tr('auto-scaling group  min {min}  max {max}  desired {desired}', { min: m[1], max: m[2], desired: m[3] });
    m = /^  AZ-A: (\d+) instance\(s\)(  \[DOWN\])?    AZ-B: (\d+) instance\(s\)(  \[DOWN\])?$/.exec(line);
    if (m) return tr('  AZ-A: {a} instance(s){downA}    AZ-B: {b} instance(s){downB}', { a: m[1], downA: m[2] ? `  ${tr('[DOWN]')}` : '', b: m[3], downB: m[4] ? `  ${tr('[DOWN]')}` : '' });
    m = /^  scale on traffic: 1 instance per (\d+) req\/s$/.exec(line);
    if (m) return tr('  scale on traffic: 1 instance per {n} req/s', { n: m[1] });
    m = /^database  primary (\S+)  sync standby (\S+)  read replica (\S+)( \[LOST\])?$/.exec(line);
    if (m) return tr('database  primary {primary}  sync standby {standby}  read replica {replica}{lost}', { primary: m[1], standby: m[2], replica: m[3], lost: m[4] ? ` ${tr('[LOST]')}` : '' });
    m = /^queue \(SQS\)  depth (\d+)  drains (\d+)\/s  ·  serverless: pay per invocation$/.exec(line);
    if (m) return tr('queue (SQS)  depth {depth}  drains {rate}/s  ·  serverless: pay per invocation', { depth: m[1], rate: m[2] });
    m = /^cost  \$([\d.]+)\/hr  ·  \$([\d.]+)\/mo$/.exec(line);
    if (m) return tr('cost  ${hr}/hr  ·  ${mo}/mo', { hr: m[1], mo: m[2] });
    return tr(line);
  }).join('\n');

  const metric = (label, value, tone) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr(label)}</p>
      <p className={`mt-0.5 text-base font-bold tabular-nums ${tone || 'text-ink-1'}`}>{value}</p>
    </div>
  );

  const checkYourself = [
    {
      q: 'You move an app from IaaS to SaaS. Who now patches the operating system — and what do you still own?',
      a: 'The provider patches the OS (and everything below the app) on SaaS. You still own your data and who can access it — those two never move to the provider, on any model.',
    },
    {
      q: 'Traffic triples at noon and drops back by 2 p.m. Do you scale vertically or horizontally — and what is elasticity?',
      a: 'Horizontally — add instances, then remove them. Scaling is the ability to grow; elasticity is growing AND shrinking automatically with demand, which is what the auto-scaling group does here.',
    },
    {
      q: 'The AZ holding your database primary fails. Why does the app stay up — and why can the read replica not take over instead?',
      a: 'The multi-AZ sync standby is promoted to primary automatically — synchronous replication means no data loss. A read replica is an async copy for offloading reads; it is not a standby and cannot fail over.',
    },
    {
      q: 'Your database sits in the private subnet 10.0.3.0/24. A probe from the internet hits it. What happens — and what enforces it?',
      a: 'Blocked. The DB has no public IP, and its security group only allows traffic from the app tier (10.0.2.0/24). Try the probe button — the config panel shows the rule that stops it.',
    },
  ];

  const instanceSquares = (az) => {
    const count = dist[az];
    const down = sim.azDown[az];
    return (
      <g onClick={() => setSelectedAz(az)} style={{ cursor: 'pointer' }} role="button" aria-label={tr('Select {az}', { az })}>
        {selectedAz === az && <rect x={az === 'AZ-A' ? 16 : 332} y={90} width="150" height="48" rx="8" fill="none" stroke="#7C3AED" strokeWidth="2" />}
        {Array.from({ length: Math.max(count, 1) }, (_, i) => (
          <rect
            key={`${az}-${i}`}
            x={az === 'AZ-A' ? 22 + i * 26 : 338 + i * 26}
            y={96}
            width="20"
            height="20"
            rx="4"
            fill={down ? '#FCA5A5' : i < count ? '#C4B5FD' : '#FFFFFF'}
            stroke="rgba(0,0,0,0.2)"
            strokeWidth="1"
          />
        ))}
        <text x={az === 'AZ-A' ? 22 : 338} y={132} fontSize="11" fill="#5B6472">
          {down ? tr('{az} DOWN — {n} instance(s) lost', { az, n: count }) : tr('{n} instance(s) · {capacity} req/s', { n: count, capacity: capacityFor(count) })}
        </text>
      </g>
    );
  };

  // One screen on desktop: service model + drill on the left, counters +
  // VPC diagram in the middle, AZs + DB + storage on the right. The cost
  // per hour (the derived metric) sits directly under the primary
  // counters. On narrow screens the rails stack in reading order.
  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">

          {/* Middle: counters, VPC diagram, queue */}
          <div className="min-w-0">
            <div className="grid grid-cols-3 gap-2">
              {metric('traffic', `${traffic} req/s`)}
              {metric('instances', `${running} / ${sim.instances}`)}
              {metric('queue depth', Math.round(sim.queueDepth))}
            </div>
            {/* Derived metrics, directly */}
            <div className="mt-2 grid grid-cols-3 gap-2">
              {metric('cost / hour', `$${costHr.toFixed(2)}`)}
              {metric('p95', `${p95} ms`, p95 > 200 ? 'text-red-700' : 'text-ink-1')}
              {metric('serverless invocations', Math.round(sim.invocations))}
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <div className="mb-1 flex items-baseline justify-between">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('VPC 10.0.0.0/16 — two availability zones')}</p>
                <p className="text-[11px] text-ink-3">{tr('purple = running instance · pink = lost to an AZ failure')}</p>
              </div>
              <svg viewBox="0 0 640 250" className="w-full" role="img" aria-label={tr('VPC diagram: public subnet with load balancer, app subnet with instances in two AZs, data subnet with database, queue and object storage')}>
                {/* Public subnet */}
                <rect x="8" y="8" width="624" height="56" rx="10" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                <text x="18" y="26" fontSize="12" fontWeight="700" fill="#111827">{tr('Public subnet 10.0.1.0/24')}</text>
                <text x="18" y="50" fontSize="12" fill="#111827">{tr('Internet → WAF → L7 load balancer (health checks)')}</text>
                <text x="470" y="50" fontSize="12" fill="#5B6472">{tr('TLS 1.3 in transit')}</text>
                {/* App subnet */}
                <rect x="8" y="72" width="624" height="72" rx="10" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                <text x="18" y="88" fontSize="12" fontWeight="700" fill="#111827">{tr('App subnet 10.0.2.0/24 — auto-scaling group (stateless tiers)')}</text>
                {instanceSquares('AZ-A')}
                {instanceSquares('AZ-B')}
                {/* Data subnet */}
                <rect x="8" y="152" width="624" height="90" rx="10" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                <text x="18" y="168" fontSize="12" fontWeight="700" fill="#111827">{tr('Data subnet 10.0.3.0/24 — private, no public IPs · AES-256 at rest')}</text>
                <g>
                  <rect x="18" y="176" width="150" height="54" rx="8" fill={sim.db.primaryAz === 'AZ-A' ? '#DCFCE7' : '#FEF3C7'} stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  <text x="28" y="194" fontSize="12" fontWeight="700" fill="#111827">{tr('DB primary · {az}', { az: sim.db.primaryAz })}</text>
                  <text x="28" y="210" fontSize="11" fill="#5B6472">{tr('multi-AZ, sync standby')}</text>
                  <text x="28" y="224" fontSize="11" fill="#5B6472">{tr('auto failover')}</text>
                </g>
                <g>
                  <rect x="180" y="176" width="150" height="54" rx="8" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  <text x="190" y="194" fontSize="12" fontWeight="700" fill="#111827">{tr('Sync standby · {az}', { az: sim.db.standbyAz })}</text>
                  <text x="190" y="210" fontSize="11" fill="#5B6472">{sim.azDown[sim.db.standbyAz] ? tr('rebuilding after restore') : tr('promotes on failure')}</text>
                  <text x="190" y="224" fontSize="11" fill="#5B6472">{tr('no data loss')}</text>
                </g>
                <g>
                  <rect x="342" y="176" width="130" height="54" rx="8" fill={sim.db.replicaUp ? '#FFFFFF' : '#FEE2E2'} stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  <text x="352" y="194" fontSize="12" fontWeight="700" fill="#111827">{tr('Read replica · {az}', { az: sim.db.replicaAz })}</text>
                  <text x="352" y="210" fontSize="11" fill="#5B6472">{sim.db.replicaUp ? tr('async — reads only') : tr('LOST — cannot fail over')}</text>
                  <text x="352" y="224" fontSize="11" fill="#5B6472">{sim.db.replicaUp ? tr('never a standby') : tr('reads → primary')}</text>
                </g>
                <g>
                  <rect x="484" y="176" width="140" height="54" rx="8" fill="#FFFFFF" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  <text x="494" y="194" fontSize="12" fontWeight="700" fill="#111827">{tr('SQS queue · {n}', { n: Math.round(sim.queueDepth) })}</text>
                  <rect x="494" y="202" width="120" height="8" rx="4" fill="rgba(0,0,0,0.1)" />
                  <rect x="494" y="202" width={`${Math.max(0, Math.min(120, (queuePct / 100) * 120))}`} height="8" rx="4" fill="#7C3AED" />
                  <text x="494" y="224" fontSize="11" fill="#5B6472">{tr('drains {rate}/s', { rate: QUEUE_DRAIN_PER_S })}</text>
                </g>
              </svg>
              <p className="mt-1 text-xs leading-snug text-ink-2">
                {tr('{served} requests served · {dropped} dropped past capacity · ${costMo}/mo at this fleet · ${costPerK} per 1,000 requests.', { served: Math.round(sim.served), dropped: Math.round(sim.dropped), costMo: costMo.toFixed(2), costPerK: costPerK.toFixed(4) })}
              </p>
            </div>
          </div>

          {/* VPC config */}
          <div className=" flex flex-col lg:flex-1">
            <p className="mb-1 flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-ink-2">
              <Cloud size={13} /> {tr('VPC config — updates live')}
            </p>
            <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900] lg:min-h-40 lg:max-h-none lg:flex-1 lg:basis-0">{translateConfig(vpcConfig(sim, { model, deployment, pricing }))}</pre>
          </div>
        </div>
                <div className="flex min-w-0 flex-col gap-4">
          <aside aria-label={tr('Cloud mission')} className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('Cloud mission')}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Scale the fleet, kill a zone, watch the bill')}</h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Tap an availability zone in the VPC — or pick it below — then fail it over. Push traffic and the fleet scales itself; the cost meter moves with it.')}</p>
            <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
              {tr('{traffic} req/s · {running} of {total} instances running · queue {queue} · ${cost}/hour. Selected {az}: {state}, {n} instance(s).', { traffic, running, total: sim.instances, queue: Math.round(sim.queueDepth), cost: costHr.toFixed(2), az: selectedAz, state: sim.azDown[selectedAz] ? tr('DOWN') : tr('UP'), n: dist[selectedAz] })}
            </p>
            <label className="mt-2 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Selected availability zone')}</span>
              <select value={selectedAz} onChange={(e) => setSelectedAz(e.target.value)} aria-label={tr('Selected availability zone')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                {AZS.map((az) => <option key={az} value={az}>{az} — {sim.azDown[az] ? tr('DOWN') : tr('UP')} · {tr('{n} instance(s)', { n: dist[az] })}</option>)}
              </select>
            </label>
            {sim.azDown[selectedAz] ? (
              <button type="button" onClick={() => restore(selectedAz)} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Restore {az}', { az: selectedAz })}</button>
            ) : (
              <button type="button" onClick={() => kill(selectedAz)} className="mt-2 min-h-11 w-full rounded-lg border border-red-500/40 bg-red-500/5 px-2 py-2 text-[13px] font-semibold text-red-700">{tr('Kill {az} — fail over', { az: selectedAz })}</button>
            )}
          </aside>

<div className="flex min-w-0 flex-col gap-4">
          {/* Left rail: service model, drill, deployment, pricing, traffic */}
          <div className="rounded-xl glass-1 p-3 lg:flex-1">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Service model')}</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5" role="group" aria-label={tr('Service model')}>
              {SERVICE_MODELS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => { setModel(m.id); setDrillFeedback(null); }}
                  aria-pressed={model === m.id}
                  title={tr(m.blurb)}
                  className={`min-h-11 rounded-lg px-2 py-1.5 text-[13px] font-semibold leading-tight transition ${
                    model === m.id ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'
                  }`}
                >
                  {tr(m.label)}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-snug text-ink-2">{tr(SERVICE_MODELS.find((m) => m.id === model)?.blurb)}</p>

            <div className="mt-2.5 border-t border-black/10 pt-2.5">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Shared responsibility drill')}</p>
              <p className="mt-1 text-xs leading-snug text-ink-2">
                {tr('On {model}, who runs this layer?', { model: SERVICE_MODELS.find((m) => m.id === model).label })}
                {drillScore.total > 0 && (
                  <span> {tr('Score:')} <strong className="text-ink-1">{`${drillScore.correct}/${drillScore.total}`}</strong></span>
                )}
              </p>
              <label className="mt-2 block">
                <span className="sr-only">{tr('Layer to assign')}</span>
                <select
                  value={drillLayer}
                  onChange={(e) => { setDrillLayer(e.target.value); setDrillFeedback(null); }}
                  aria-label={tr('Layer to assign')}
                  className="w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                >
                  {LAYERS.map((layer) => (
                    <option key={layer.id} value={layer.id}>{tr(layer.label)}</option>
                  ))}
                </select>
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => answerDrill('provider')} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                  {tr('Provider')}
                </button>
                <button type="button" onClick={() => answerDrill('customer')} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1">
                  {tr('Customer')}
                </button>
              </div>
              {drillFeedback && (
                <p className={`mt-1.5 text-xs leading-snug ${drillFeedback.correct ? 'text-emerald-700' : 'text-red-700'}`}>
                  {drillFeedback.correct
                    ? tr("Correct — on {model}, {layer} is the {owner}'s job.", { model: drillFeedback.modelLabel, layer: tr(drillFeedback.layerLabel).toLowerCase(), owner: tr(drillFeedback.rightOwner) })
                    : tr('Not quite — on {model}, {layer} belongs to the {owner}.', { model: drillFeedback.modelLabel, layer: tr(drillFeedback.layerLabel).toLowerCase(), owner: tr(drillFeedback.rightOwner) })}
                </p>
              )}
            </div>

            <div className="mt-2.5 border-t border-black/10 pt-2.5">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Deployment model')}</span>
                <select
                  value={deployment}
                  onChange={(e) => setDeployment(e.target.value)}
                  aria-label={tr('Deployment model')}
                  className="mt-0.5 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1"
                >
                  {DEPLOYMENT_MODELS.map((d) => (
                    <option key={d.id} value={d.id}>{tr(d.label)}</option>
                  ))}
                </select>
                <span className="mt-1 block text-[11px] leading-snug text-ink-3">{tr(DEPLOYMENT_MODELS.find((d) => d.id === deployment)?.blurb)}</span>
              </label>
            </div>

            <div className="mt-2.5 border-t border-black/10 pt-2.5">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Pricing')}</p>
              <div className="mt-1.5 flex overflow-hidden rounded-lg border border-black/10" role="group" aria-label={tr('Pricing model')}>
                {['on-demand', 'reserved'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPricing(p)}
                    aria-pressed={pricing === p}
                    className={`min-h-11 flex-1 px-2 py-1.5 text-[13px] font-semibold ${pricing === p ? 'glass-btn rounded-none' : 'glass-1 text-ink-2'}`}
                  >
                    {p === 'on-demand' ? tr('Pay-as-you-go') : tr('Reserved')}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => { sim.multiAz = !sim.multiAz; logEvent(sim, sim.multiAz ? 'Multi-AZ on — the fleet spreads across both AZs.' : 'Multi-AZ OFF — the whole fleet sits in AZ-A. One AZ failure is a total outage.'); bump(); }}
                aria-pressed={sim.multiAz}
                className={`min-h-11 mt-1.5 w-full rounded-lg px-2 py-1.5 text-[13px] font-semibold ${sim.multiAz ? 'glass-btn' : 'border border-red-500/40 bg-red-500/5 text-red-700'}`}
              >
                {tr('Multi-AZ {state}', { state: sim.multiAz ? tr('on') : tr('OFF') })}
              </button>
            </div>

            <div className="mt-2.5 border-t border-black/10 pt-2.5">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Traffic — {n} req/s', { n: traffic })}</span>
                <input type="range" min="10" max="400" step="10" value={traffic} onChange={(e) => setTraffic(Number(e.target.value))} className="mt-0.5 w-full accent-[#7C3AED]" aria-label={tr('Traffic in requests per second')} />
                <span className="text-[11px] leading-snug text-ink-3">{tr('Fleet wants {wanted} instances at this traffic (1 per 45 req/s).', { wanted })}</span>
              </label>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                <button type="button" onClick={burst} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                  {tr('Burst +140')}
                </button>
                <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                  {paused ? tr('Resume') : tr('Pause')}
                </button>
                <button type="button" onClick={reset} className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 glass-1 px-1 py-1.5 text-xs font-semibold text-ink-1">
                  {tr('Reset')}
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4">

          {/* Right rail: AZs, database, storage */}
          <div className="flex flex-col gap-2.5">
            {AZS.map((az) => (
              <div key={az} className={`rounded-xl border p-2.5 ${sim.azDown[az] ? 'border-red-500/40 bg-red-500/5' : 'border-black/10 glass-1'}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-ink-1">{az} <span className="font-mono text-[11px] font-normal text-ink-3">{tr('region us-east-1')}</span></p>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${sim.azDown[az] ? 'bg-red-500/10 text-red-700' : 'bg-emerald-500/10 text-emerald-700'}`}>
                    {sim.azDown[az] ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />} {sim.azDown[az] ? tr('DOWN') : tr('UP')}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-[12px] text-ink-2">
                  <Server size={13} /> {tr('{n} instance(s) · {running} running', { n: dist[az], running: sim.azDown[az] ? 0 : dist[az] })}
                </p>
                <button
                  type="button"
                  onClick={() => (sim.azDown[az] ? restore(az) : kill(az))}
                  className={`min-h-11 mt-2 w-full rounded-lg px-2 py-1 text-xs font-semibold ${sim.azDown[az] ? 'glass-btn' : 'border border-red-500/40 text-red-700'}`}
                >
                  {sim.azDown[az] ? tr('Restore {az}', { az }) : tr('Kill {az}', { az })}
                </button>
              </div>
            ))}

            <div className="rounded-xl border border-black/10 glass-1 p-2.5">
              <p className="flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-ink-2">
                <Database size={13} /> {tr('Database — multi-AZ')}
              </p>
              <ul className="mt-1.5 space-y-1 text-[12px] leading-snug text-ink-2">
                <li><strong className="text-ink-1">{tr('Primary:')}</strong> {sim.db.primaryAz}</li>
                <li><strong className="text-ink-1">{tr('Sync standby:')}</strong> {sim.db.standbyAz} {tr('(auto failover)')}</li>
                <li><strong className="text-ink-1">{tr('Read replica:')}</strong> {sim.db.replicaAz} {sim.db.replicaUp ? tr('(async, reads only)') : tr('(LOST — cannot fail over)')}</li>
              </ul>
              <button
                type="button"
                onClick={probe}
                className="min-h-11 mt-2 w-full rounded-lg border border-black/10 glass-1 px-2 py-1 text-xs font-semibold text-ink-1"
              >
                {tr('Probe DB from the internet')}
              </button>
              {probeNote && (
                <p className="mt-1.5 text-[11px] leading-snug text-red-700">{tr(probeNote)}</p>
              )}
            </div>

            <div className="rounded-xl border border-black/10 glass-1 p-2.5">
              <p className="flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-ink-2">
                <HardDrive size={13} /> {tr('Storage')}
              </p>
              <ul className="mt-1.5 space-y-1 text-[12px] leading-snug text-ink-2">
                <li><strong className="text-ink-1">{tr('Object (S3-style):')}</strong> {tr('{n} objects · unlimited, pay per GB, 11 9s durability.', { n: objects })}</li>
                <li><strong className="text-ink-1">{tr('Block (EBS gp3):')}</strong> {tr('100 GB attached to the DB — survives an instance loss.')}</li>
              </ul>
              <button
                type="button"
                onClick={() => { setObjects((n) => n + 1); logEvent(simRef.current, 'Snapshot stored in object storage — objects are for files and backups, not for a running OS.'); bump(); }}
                className="min-h-11 mt-2 w-full rounded-lg border border-black/10 glass-1 px-2 py-1 text-xs font-semibold text-ink-1"
              >
                {tr('Store snapshot (object)')}
              </button>
            </div>
          </div>

          {/* Event log */}
          <div className=" flex flex-col lg:flex-1">
            <p className="mb-1 flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wider text-ink-2">
              <Activity size={13} /> {tr('Event log')}
            </p>
            <div className="rounded-xl border border-black/10 glass-1 p-3 lg:flex-1">
              {sim.events.length === 0 ? (
                <p className="text-[13px] text-ink-3">{tr('No events yet. Raise the traffic, burst the queue, or kill an AZ.')}</p>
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
        </div>
      </div>

      {/* Below the fold: the lab itself — brief, exercises, debrief. */}
      <div className="mt-8 space-y-6">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Lab brief — the cloud')}</summary>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">
            {tr('One VPC, two availability zones, a fleet that scales itself and a database that must never go down. Drive the cloud above: pick a service model, push traffic, burst the queue, kill an AZ — and watch the bill move with the fleet.')}
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Objectives')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li>{tr('Assign each layer to provider or customer under IaaS, PaaS and SaaS.')}</li>
                <li>{tr('Scale the fleet out under traffic and back in when it falls.')}</li>
                <li>{tr('Fail over across availability zones — including the database.')}</li>
                <li>{tr('Read the cost meter in both pricing models.')}</li>
                <li>{tr('Prove the database is unreachable from the internet.')}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Exam lens')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li><strong className="text-ink-1">{tr('Shared responsibility')}</strong> {tr('— the customer always owns data + access.')}</li>
                <li><strong className="text-ink-1">{tr('IaaS / PaaS / SaaS')}</strong> {tr('— who runs which layer shifts per model.')}</li>
                <li><strong className="text-ink-1">{tr('Elasticity vs scalability')}</strong> {tr('— shrink automatically, not just grow.')}</li>
                <li><strong className="text-ink-1">{tr('Multi-AZ')}</strong> {tr('— sync standby fails over; async read replica never does.')}</li>
                <li><strong className="text-ink-1">{tr('VPC + security groups')}</strong> {tr('— one group per tier; DB only trusts the app tier.')}</li>
                <li><strong className="text-ink-1">{tr('Pay-as-you-go vs reserved')}</strong> {tr('— hourly rate vs committed discount.')}</li>
                <li><strong className="text-ink-1">{tr('Serverless')}</strong> {tr('— pay per invocation, not per hour.')}</li>
                <li><strong className="text-ink-1">{tr('Object vs block storage')}</strong> {tr('— files and backups vs a disk for one instance.')}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Exercises — in order')}</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-2">
            <li>
              <strong className="text-ink-1">{tr('Run the responsibility drill.')}</strong> {tr('With IaaS selected, assign the operating system (customer) and the hypervisor (provider). Switch to PaaS, then SaaS, and watch the boundary move — while data and access stay yours every time.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Surge the fleet.')}</strong> {tr('Raise traffic to 360 req/s and watch the fleet scale 2 → 8, one instance a second. Drop traffic back to 60 and watch it scale in — and the cost per hour fall with it.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Kill AZ-A.')}</strong> {tr('Traffic moves to AZ-B and the database fails over to its sync standby with no data loss. Restore AZ-A, then kill AZ-B: the read replica is lost, and its failover fails as designed — reads fall back to the primary.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Burst the queue.')}</strong> {tr('Hit Burst +140 and watch the queue drain at 68/s while p95 falls as it drains. Each drained message is one serverless invocation.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Price the same fleet twice.')}</strong> {tr('At 8 instances, flip pricing from pay-as-you-go to reserved and compare the cost per hour — then check the monthly figure in the config panel.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Probe the database.')}</strong> {tr('Hit Probe DB from the internet and confirm it is blocked. Find the security-group rule in the VPC config panel that stops it.')}
            </li>
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Debrief — what you should have seen')}</summary>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-2">
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('The fleet scaled 2 → 8 at 360 req/s and back in when traffic fell — elasticity, not just scalability.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Killing AZ-A moved traffic and promoted the sync standby — no data loss, because replication is synchronous.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('The read replica did not fail over — async copies never take over; reads fell back to the primary.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('The 140-message burst drained at 68/s and p95 fell as it drained.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Reserved pricing cut the cost per hour at the same fleet size.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('The internet probe to the database was blocked by the DB security group.')}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr('Check yourself')}</h4>
          <div className="mt-2 space-y-2">
            {checkYourself.map((item, i) => (
              <div key={item.q} className="rounded-lg border border-black/10 p-3">
                <p className="text-sm font-semibold text-ink-1">{tr(item.q)}</p>
                {revealed[i] ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{tr(item.a)}</p>
                ) : (
                  <button type="button" onClick={() => toggleReveal(i)} className="min-h-11 mt-1.5 rounded-lg border border-black/10 px-2 py-1 text-xs font-semibold text-ink-1">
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
