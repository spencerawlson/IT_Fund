import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, ShieldAlert, CheckCircle2, Lock, Globe, Server } from 'lucide-react';
import { useVizT } from './vizI18n';
import {
  ZONE_LABELS,
  ZONE_NETWORKS,
  APPS,
  TEST_PACKETS,
  createFirewall,
  evaluatePacket,
  addRule,
  deleteRule,
  moveRule,
  closeSession,
  tickSessions,
  runNacCheck,
  remediateHost,
  testPacketById,
  ngfwConf,
} from '@/lib/ngfw';

const TICK_MS = 500;
const MAX_EVENTS = 8;
// The live traffic cycles through these packets in order, so the counters
// move without any randomness.
const TRAFFIC_CYCLE = ['web', 'dns', 'web', 'dmz-web', 'ssh', 'web', 'https-exploit', 'ftp', 'web', 'return'];

function freshSim() {
  return {
    fw: createFirewall(),
    events: [],
    lastResult: null,
    lastPacket: null,
    trafficIndex: 0,
    nextId: 1,
  };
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
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-1.5 min-h-11 rounded-lg border border-black/10 px-3 py-2 text-[13px] font-semibold text-ink-1"
        >
          {tr('Reveal answer')}
        </button>
      )}
    </li>
  );
}

export default function NgfwSimulator() {
  const tr = useVizT();
  const trRef = useRef(tr);
  trRef.current = tr;
  const [formAction, setFormAction] = useState('allow');
  const [formSrc, setFormSrc] = useState('inside');
  const [formDst, setFormDst] = useState('outside');
  const [formApp, setFormApp] = useState('any');
  const [formPosition, setFormPosition] = useState('top');
  const [packetId, setPacketId] = useState('web');
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState('front');
  const [selectedPort, setSelectedPort] = useState('WAN1');
  const [, setVersion] = useState(0);
  const simRef = useRef(freshSim());
  const settingsRef = useRef({ paused });
  settingsRef.current = { paused };

  const bump = () => setVersion((v) => v + 1);

  const logEvent = (sim, text) => {
    sim.events = [{ id: sim.nextId, time: new Date().toLocaleTimeString(), text }, ...sim.events].slice(0, MAX_EVENTS);
    sim.nextId += 1;
  };

  // Lib verdict/rule strings bake values in; parse the known shapes and
  // rebuild them translated (raw values stay for logic comparisons).
  const localizeRuleName = (name) => {
    const t = trRef.current;
    const gen = /^(Allow|Deny) (Inside|DMZ|Outside) → (Inside|DMZ|Outside) (.+)$/.exec(name);
    if (gen) return t('{action} {src} → {dst} {app}', { action: t(gen[1]), src: t(gen[2]), dst: t(gen[3]), app: t(gen[4]) });
    return t(name);
  };

  const localizeReason = (reason) => {
    const t = trRef.current;
    let m = /^denied by Rule (\d+)$/.exec(reason);
    if (m) return t('denied by Rule {n}', { n: m[1] });
    m = /^allowed by Rule (\d+) — IPS blind: SSL inspection is off$/.exec(reason);
    if (m) return t('allowed by Rule {n} — IPS blind: SSL inspection is off', { n: m[1] });
    m = /^allowed by Rule (\d+)$/.exec(reason);
    if (m) return t('allowed by Rule {n}', { n: m[1] });
    return t(reason);
  };

  const localizeDetail = (detail) => {
    const t = trRef.current;
    let m = /^Session (\S+) \((\S+) → (\S+), (.+)\) is open, so the reply is allowed\.$/.exec(detail);
    if (m) return t('Session {id} ({src} → {dst}, {app}) is open, so the reply is allowed.', { id: m[1], src: m[2], dst: m[3], app: m[4] });
    m = /^(\S+) \((\S+)\) failed the NAC check and sits in the quarantine VLAN until remediated\.$/.exec(detail);
    if (m) return t('{host} ({ip}) failed the NAC check and sits in the quarantine VLAN until remediated.', { host: m[1], ip: m[2] });
    m = /^Allowed by Rule (\d+), then the IPS matched a known exploit signature and dropped the packet\.$/.exec(detail);
    if (m) return t('Allowed by Rule {n}, then the IPS matched a known exploit signature and dropped the packet.', { n: m[1] });
    m = /^NAT: (\S+) → (\S+) on the way out\.$/.exec(detail);
    if (m) return t('NAT: {src} → {wan} on the way out.', { src: m[1], wan: m[2] });
    m = /^(.+?) — (.+)\. Rules below it are never evaluated\.$/.exec(detail);
    if (m) return t('{rule} — {note}. Rules below it are never evaluated.', { rule: localizeRuleName(m[1]), note: t(m[2]) });
    m = /^(.+?) — (.+)\.$/.exec(detail);
    if (m) return t('{rule} — {note}.', { rule: localizeRuleName(m[1]), note: t(m[2]) });
    return t(detail);
  };

  const sendPacket = (sim, packet, { quiet = false } = {}) => {
    const result = evaluatePacket(sim.fw, packet);
    sim.lastResult = result;
    sim.lastPacket = packet;
    if (!quiet) {
      if (result.verdict === 'blocked') logEvent(sim, trRef.current('IPS blocked {packet} — exploit signature matched.', { packet: trRef.current(packet.name) }));
      else if (result.verdict === 'deny') logEvent(sim, trRef.current('Denied {packet} — {reason}.', { packet: trRef.current(packet.name), reason: localizeReason(result.reason) }));
      else if (result.sessionId) logEvent(sim, trRef.current('Session {id} opened ({src} → {dst}, {app}).', { id: result.sessionId, src: packet.src, dst: packet.dst, app: packet.app }));
    } else if (result.verdict === 'blocked' || result.verdict === 'deny') {
      logEvent(sim, result.verdict === 'blocked'
        ? trRef.current('IPS blocked {packet} — {reason}.', { packet: trRef.current(packet.name), reason: localizeReason(result.reason) })
        : trRef.current('Denied {packet} — {reason}.', { packet: trRef.current(packet.name), reason: localizeReason(result.reason) }));
    }
    return result;
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      const sim = simRef.current;
      const packet = testPacketById(TRAFFIC_CYCLE[sim.trafficIndex % TRAFFIC_CYCLE.length]);
      sim.trafficIndex += 1;
      if (packet) sendPacket(sim, packet, { quiet: true });
      const expired = tickSessions(sim.fw);
      for (const session of expired) logEvent(sim, trRef.current('Session {id} closed (idle timeout).', { id: session.id }));
      bump();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const sim = simRef.current;
  const { fw } = sim;
  const total = fw.counters.allowed + fw.counters.denied + fw.counters.blocked;
  const allowRate = total === 0 ? 100 : Math.round((fw.counters.allowed / total) * 100);
  const quarantined = fw.hosts.filter((h) => h.quarantined);

  const reset = () => {
    simRef.current = freshSim();
    bump();
  };

  const handleAddRule = () => {
    const rule = addRule(sim.fw, { action: formAction, srcZone: formSrc, dstZone: formDst, app: formApp }, formPosition);
    logEvent(sim, formPosition === 'top' ? tr('Rule added at the top: {rule}.', { rule: localizeRuleName(rule.name) }) : tr('Rule added at the bottom: {rule}.', { rule: localizeRuleName(rule.name) }));
    bump();
  };

  const handleMoveRule = (ruleId, direction) => {
    if (moveRule(sim.fw, ruleId, direction)) {
      logEvent(sim, direction === 'up' ? tr('Rule {id} moved up — first match wins, so the verdict can change.', { id: ruleId }) : tr('Rule {id} moved down — first match wins, so the verdict can change.', { id: ruleId }));
      bump();
    }
  };

  const handleDeleteRule = (ruleId) => {
    const rule = sim.fw.rules.find((r) => r.id === ruleId);
    if (deleteRule(sim.fw, ruleId)) {
      logEvent(sim, tr('Rule deleted: {rule}.', { rule: rule ? localizeRuleName(rule.name) : ruleId }));
      bump();
    }
  };

  const handleNacCheck = () => {
    const found = runNacCheck(sim.fw);
    if (found.length > 0) logEvent(sim, tr('NAC check: {hosts} failed — quarantined until remediated.', { hosts: found.join(', ') }));
    else logEvent(sim, tr('NAC check: every host is compliant.'));
    bump();
  };

  const handleRemediate = (hostId) => {
    if (remediateHost(sim.fw, hostId)) {
      logEvent(sim, tr('{host} remediated and back on the network.', { host: hostId }));
      bump();
    }
  };

  const handleSendPacket = () => {
    const packet = testPacketById(packetId);
    if (packet) {
      sendPacket(sim, packet);
      bump();
    }
  };

  const metric = (label, value) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{label}</p>
      <p className="mt-0.5 text-base font-bold tabular-nums text-ink-1">{value}</p>
    </div>
  );

  const verdict = sim.lastResult;
  const verdictStyle = verdict?.verdict === 'allow'
    ? 'border-emerald-500/40 bg-emerald-500/5 text-emerald-800'
    : verdict?.verdict === 'blocked'
      ? 'border-amber-500/40 bg-amber-500/5 text-amber-800'
      : 'border-red-500/40 bg-red-500/5 text-red-800';


  const PORTS = [
    { id: 'WAN1', zone: 'Outside' }, { id: 'WAN2', zone: 'Outside' },
    ...Array.from({ length: 8 }, (_, i) => ({ id: `LAN${i + 1}`, zone: 'Inside' })),
    { id: 'SFP+1', zone: 'DMZ' }, { id: 'SFP+2', zone: 'DMZ' },
  ];
  const selected = PORTS.find((port) => port.id === selectedPort) || PORTS[0];
  const toggleSsl = () => { sim.fw.sslInspection = !sim.fw.sslInspection; logEvent(sim, sim.fw.sslInspection ? tr('SSL inspection turned on — the IPS can now see inside HTTPS.') : tr('SSL inspection turned off — encrypted exploits are invisible to the IPS.')); bump(); };

  // 42U-cabinet workbench benchmark: hero appliance first (stage, left),
  // inspector task card right (~340px), everything else collapsed below.
  // Mobile stacks object -> mission -> controls, single column.
  return (
    <div>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div role="region" aria-label={tr('NGFW-1 — 1U appliance')} className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Tap a port to inspect it')}</p>
            <div className="flex gap-1" role="group" aria-label={tr('Appliance view')}>
              {['front', 'rear', 'angle'].map((v) => (
                <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`min-h-11 rounded-lg px-3 py-2 text-[13px] font-semibold transition ${view === v ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>
                  {tr(v === 'front' ? 'Front' : v === 'rear' ? 'Rear' : 'Angle')}
                </button>
              ))}
            </div>
          </div>

          {/* Hero: true 1U faceplate, CSS-gradient hardware, rack ears */}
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
                  <p className="flex items-center gap-1.5 text-base font-bold text-white"><ShieldCheck size={17} /> NGFW-1</p>
                  <p className="font-mono text-[11px] text-white/70">{tr('1U · stateful · DPI · IPS')}</p>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400" /> PWR</span>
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
                    <p className="mt-2 text-[12px] leading-snug text-white/75">{tr('Dual power supplies and the console port live at the rear; every data port is on the front.')}</p>
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                    {PORTS.map((port) => {
                      const isSelected = port.id === selectedPort;
                      return (
                        <button
                          key={port.id}
                          type="button"
                          onClick={() => setSelectedPort(port.id)}
                          aria-pressed={isSelected}
                          aria-label={tr('Inspect port {port}', { port: port.id })}
                          className={`min-h-11 rounded-md border px-1 py-1.5 text-center transition ${isSelected ? 'border-sky-300 bg-white/15 ring-2 ring-sky-300' : 'border-white/20 bg-black/40 hover:bg-black/60'}`}
                        >
                          <span className={`mx-auto block h-2 w-2 rounded-full bg-emerald-400`} aria-hidden="true" />
                          <span className="mt-1 block font-mono text-[11px] font-bold leading-none text-white">{port.id}</span>
                          <span className="mt-0.5 block text-[11px] leading-none text-white/60">{tr(port.zone)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                <p className="mt-2.5 text-[12px] leading-snug text-white/75">
                  {tr('Selected port {port} · {zone} zone · link up', { port: selected.id, zone: tr(selected.zone) })}
                  {' · '}IPS {fw.ipsEnabled ? tr('on') : tr('OFF')} · {tr('SSL inspection')} {fw.sslInspection ? tr('on') : tr('off')} · {tr('NAT on')}
                </p>
              </div>
              <div aria-hidden="true" className="flex w-5 shrink-0 flex-col items-center justify-between bg-black/40 py-2">
                <span className="h-2 w-2 rounded-full bg-white/30" /><span className="h-2 w-2 rounded-full bg-white/30" />
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {metric(tr('allowed'), fw.counters.allowed)}
            {metric(tr('denied'), fw.counters.denied)}
            {metric(tr('threats blocked'), fw.counters.blocked)}
          </div>
          <p className="mt-2 text-center text-[13px] font-semibold text-ink-2">
            {tr('Sessions open: {sessions} · Allow rate: {rate}% · NAT translations: {nat}', { sessions: fw.sessions.length, rate: allowRate, nat: fw.counters.nat })}
          </p>

          {/* Zone diagram under the hero */}
          <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Zones — the firewall sits between them')}</p>
            <div className="mt-2 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
              <div className="flex-1 rounded-lg border border-black/10 glass-2 px-2.5 py-2 text-center">
                <p className="flex items-center justify-center gap-1 text-[13px] font-bold text-ink-1"><Server size={13} /> {tr('Inside (LAN)')}</p>
                <p className="font-mono text-[11px] text-ink-3">{ZONE_NETWORKS.inside}</p>
                <p className="mt-0.5 text-[11px] text-ink-2">PC-1 · PC-7 · DB-1</p>
              </div>
              <span className="text-center text-lg font-bold text-ink-3" aria-hidden="true">→</span>
              <div className="flex-1 rounded-lg border border-black/20 glass-2 px-2.5 py-2 text-center">
                <p className="flex items-center justify-center gap-1 text-[13px] font-bold text-ink-1"><ShieldCheck size={14} /> NGFW-1</p>
                <p className="font-mono text-[11px] text-ink-3">{tr('stateful · DPI · IPS')}</p>
                <p className="mt-0.5 text-[11px] text-ink-2">{tr('2 WAN + 8 LAN · 2× 10GbE SFP+')}</p>
              </div>
              <span className="text-center text-lg font-bold text-ink-3" aria-hidden="true">→</span>
              <div className="flex flex-1 flex-col gap-2">
                <div className="rounded-lg border border-black/10 glass-2 px-2.5 py-1.5 text-center">
                  <p className="text-[13px] font-bold text-ink-1">DMZ</p>
                  <p className="font-mono text-[11px] text-ink-3">{ZONE_NETWORKS.dmz} · WEB-1</p>
                </div>
                <div className="rounded-lg border border-black/10 glass-2 px-2.5 py-1.5 text-center">
                  <p className="flex items-center justify-center gap-1 text-[13px] font-bold text-ink-1"><Globe size={13} /> {tr('Outside')}</p>
                  <p className="font-mono text-[11px] text-ink-3">{tr('internet · WAN {network}', { network: ZONE_NETWORKS.outside.split(' ')[0] })}</p>
                </div>
              </div>
            </div>
          </div>

          {verdict ? (
            <div className={`mt-3 rounded-xl border px-3 py-2.5 ${verdictStyle}`} role="status" aria-live="polite">
              <p className="text-[13px] font-bold uppercase tracking-wide">
                {tr('{verdict} — {reason}', { verdict: verdict.verdict === 'allow' ? tr('Allow') : verdict.verdict === 'blocked' ? tr('Blocked') : tr('Deny'), reason: localizeReason(verdict.reason) })}
              </p>
              <p className="mt-0.5 text-[13px] leading-snug">{localizeDetail(verdict.detail)}</p>
            </div>
          ) : (
            <p className="mt-3 rounded-xl border border-black/10 glass-1 px-3 py-2.5 text-[13px] text-ink-3">{tr('No packet sent yet. Live traffic is already flowing — pause it to drill one packet at a time.')}</p>
          )}

          {quarantined.length > 0 && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3" role="alert">
              <ShieldAlert size={16} className="mt-0.5 shrink-0 text-amber-700" />
              <p className="text-[13px] leading-snug text-amber-800">
                <strong>{quarantined.map((h) => h.id).join(', ')}</strong> {tr('is in the quarantine VLAN — unpatched, so NAC isolates it until remediated. Its traffic is denied before the rules are even checked.')}
              </p>
            </div>
          )}
        </div>

        {/* Inspector: mission, live readout, one contextual action, controls */}
        <aside aria-label={tr('Firewall mission')} className="min-w-0 rounded-xl border border-black/10 glass-1 p-3">
          <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('Firewall mission')} · {tr('NGFW-1 — 1U appliance')}</p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Stop the exploit, keep the web open')}</h3>
          <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Order the rules so first match wins, open a stateful session, then make the IPS see inside HTTPS.')}</p>
          <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
            {quarantined.length > 0
              ? tr('{host} is quarantined — remediate it to let it back on.', { host: quarantined[0].id })
              : !fw.sslInspection
                ? tr('SSL inspection is off — an exploit inside HTTPS is invisible to the IPS.')
                : tr('SSL inspection on · {sessions} session(s) open · {blocked} threat(s) blocked.', { sessions: fw.sessions.length, blocked: fw.counters.blocked })}
          </p>
          <div className="sticky bottom-3 z-10 mt-2 lg:static">
            {quarantined.length > 0 ? (
              <button type="button" onClick={() => handleRemediate(quarantined[0].id)} className="glass-btn min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold shadow">{tr('Remediate {host}', { host: quarantined[0].id })}</button>
            ) : !fw.sslInspection ? (
              <button type="button" onClick={toggleSsl} className="glass-btn min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold shadow">{tr('Turn SSL inspection on')}</button>
            ) : (
              <button type="button" onClick={() => { setPacketId('https-exploit'); const packet = testPacketById('https-exploit'); if (packet) { sendPacket(sim, packet); bump(); } }} className="glass-btn min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold shadow">{tr('Send the HTTPS exploit')}</button>
            )}
          </div>

          <label className="mt-3 block">
            <span className="text-[13px] font-semibold text-ink-1">{tr('Selected port')}</span>
            <select value={selectedPort} onChange={(e) => setSelectedPort(e.target.value)} aria-label={tr('Selected port')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
              {PORTS.map((port) => <option key={port.id} value={port.id}>{port.id} · {tr(port.zone)}</option>)}
            </select>
          </label>

          <div className="mt-3 border-t border-black/10 pt-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Send a test packet')}</p>
            <label className="mt-1.5 block">
              <span className="sr-only">{tr('Test packet')}</span>
              <select value={packetId} onChange={(e) => setPacketId(e.target.value)} aria-label={tr('Test packet')} className="min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
                {TEST_PACKETS.map((p) => <option key={p.id} value={p.id}>{tr(p.name)}</option>)}
              </select>
            </label>
            <button type="button" onClick={handleSendPacket} className="glass-btn mt-1.5 min-h-11 w-full rounded-lg px-3 py-2 text-[13px] font-semibold">{tr('Send packet')}</button>
          </div>

          <div className="mt-3 border-t border-black/10 pt-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Rule base — first match wins')}</p>
            <ol className="mt-2 space-y-1">
              {fw.rules.map((rule, i) => (
                <li key={rule.id} className="flex items-center gap-1 rounded-lg border border-black/10 glass-1 px-1.5 py-1">
                  <span className="w-3 shrink-0 text-center text-[11px] font-bold tabular-nums text-ink-3">{i + 1}</span>
                  <span className={`shrink-0 rounded px-1 py-0.5 text-[11px] font-bold ${rule.action === 'allow' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-red-500/10 text-red-700'}`}>
                    {rule.action === 'allow' ? tr('ALLOW') : tr('DENY')}
                  </span>
                  <span className="min-w-0 flex-1 text-[12px] font-semibold leading-tight text-ink-1">{localizeRuleName(rule.name)}</span>
                  <span className="flex shrink-0 gap-0.5">
                    <button type="button" onClick={() => handleMoveRule(rule.id, 'up')} disabled={i === 0} aria-label={tr('Move rule {id} up', { id: rule.id })} className="min-h-11 min-w-11 rounded border border-black/10 px-1 py-1 text-[12px] font-bold text-ink-1 disabled:opacity-30">↑</button>
                    <button type="button" onClick={() => handleMoveRule(rule.id, 'down')} disabled={i === fw.rules.length - 1} aria-label={tr('Move rule {id} down', { id: rule.id })} className="min-h-11 min-w-11 rounded border border-black/10 px-1 py-1 text-[12px] font-bold text-ink-1 disabled:opacity-30">↓</button>
                    <button type="button" onClick={() => handleDeleteRule(rule.id)} aria-label={tr('Delete rule {id}', { id: rule.id })} className="min-h-11 min-w-11 rounded border border-black/10 px-1 py-1 text-[12px] font-bold text-red-700">✕</button>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-1 text-[12px] leading-snug text-ink-3">{tr('Top-down — first match wins; the rest hits the implicit deny.')}</p>

            <details className="mt-2 rounded-lg border border-black/10 glass-1 p-2.5">
              <summary className="cursor-pointer flex min-h-11 items-center text-[13px] font-bold text-ink-1">{tr('Add a rule')}</summary>
              <div className="mt-1.5 space-y-1.5">
                <div className="grid grid-cols-2 gap-1.5">
                  <label className="block">
                    <span className="text-[12px] font-semibold text-ink-2">{tr('Action')}</span>
                    <select value={formAction} onChange={(e) => setFormAction(e.target.value)} aria-label={tr('Rule action')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
                      <option value="allow">{tr('Allow')}</option>
                      <option value="deny">{tr('Deny')}</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-semibold text-ink-2">{tr('Application')}</span>
                    <select value={formApp} onChange={(e) => setFormApp(e.target.value)} aria-label={tr('Application')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
                      {APPS.map((a) => <option key={a.id} value={a.id}>{tr(a.label)}</option>)}
                    </select>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <label className="block">
                    <span className="text-[12px] font-semibold text-ink-2">{tr('From zone')}</span>
                    <select value={formSrc} onChange={(e) => setFormSrc(e.target.value)} aria-label={tr('Source zone')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
                      {Object.keys(ZONE_LABELS).map((z) => <option key={z} value={z}>{tr(ZONE_LABELS[z])}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-semibold text-ink-2">{tr('To zone')}</span>
                    <select value={formDst} onChange={(e) => setFormDst(e.target.value)} aria-label={tr('Destination zone')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
                      {Object.keys(ZONE_LABELS).map((z) => <option key={z} value={z}>{tr(ZONE_LABELS[z])}</option>)}
                    </select>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <label className="block">
                    <span className="text-[12px] font-semibold text-ink-2">{tr('Position')}</span>
                    <select value={formPosition} onChange={(e) => setFormPosition(e.target.value)} aria-label={tr('Rule position')} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-2 text-[13px] font-semibold text-ink-1">
                      <option value="top">{tr('Top of list')}</option>
                      <option value="bottom">{tr('Bottom of list')}</option>
                    </select>
                  </label>
                  <button type="button" onClick={handleAddRule} className="glass-btn min-h-11 self-end rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Add rule')}</button>
                </div>
              </div>
            </details>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <button type="button" onClick={toggleSsl} aria-pressed={fw.sslInspection} className={`min-h-11 rounded-lg px-2 py-2 text-[13px] font-semibold ${fw.sslInspection ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}>
                SSL: {fw.sslInspection ? tr('on') : tr('off')}
              </button>
              <button
                type="button"
                onClick={() => { sim.fw.ipsEnabled = !sim.fw.ipsEnabled; logEvent(sim, sim.fw.ipsEnabled ? tr('IPS turned on.') : tr('IPS turned off — exploits are no longer blocked.')); bump(); }}
                aria-pressed={fw.ipsEnabled}
                className={`min-h-11 rounded-lg px-2 py-2 text-[13px] font-semibold ${fw.ipsEnabled ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-2'}`}
              >
                IPS: {fw.ipsEnabled ? tr('on') : tr('off')}
              </button>
              <button type="button" onClick={handleNacCheck} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-2 text-[13px] font-semibold text-ink-1">{tr('NAC check')}</button>
              <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-2 text-[13px] font-semibold text-ink-1">{paused ? tr('Resume traffic') : tr('Pause traffic')}</button>
              <button type="button" onClick={reset} className="col-span-2 min-h-11 rounded-lg border border-black/10 glass-1 px-2 py-2 text-[13px] font-semibold text-ink-1">{tr('Reset')}</button>
            </div>
            <ul className="mt-3 space-y-1 text-[12px] leading-snug text-ink-2">
              <li className="flex items-center gap-1.5"><Lock size={12} /> {tr('Security processor, AES-NI · 32–128 GB ECC RAM · dual SSDs RAID 1')}</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-emerald-600" /> {tr('App control · SSL inspection · IDS/IPS with threat intel')}</li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Depth, collapsed: sessions, config, log, brief, exercises, debrief */}
      <div className="mt-4 space-y-3">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Stateful session table')}</summary>
          {fw.sessions.length === 0 ? (
            <p className="mt-1.5 text-[13px] leading-snug text-ink-3">{tr('No open sessions — return traffic from the internet will be dropped.')}</p>
          ) : (
            <ul className="mt-1.5 space-y-1.5">
              {fw.sessions.map((s) => (
                <li key={s.id} className="flex items-center gap-2 rounded-lg border border-black/10 glass-1 px-2 py-1.5">
                  <span className="min-w-0 flex-1 font-mono text-[12px] leading-tight text-ink-1">{s.src} → {s.dst} · {s.app}:{s.port}</span>
                  <button type="button" onClick={() => { if (closeSession(sim.fw, s.id)) { logEvent(sim, tr('Session {id} closed by hand.', { id: s.id })); bump(); } }} aria-label={tr('Close session {id}', { id: s.id })} className="min-h-11 shrink-0 rounded border border-black/10 px-3 py-2 text-[13px] font-semibold text-ink-1">{tr('Close')}</button>
                </li>
              ))}
            </ul>
          )}
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('NGFW config — updates live')}</summary>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-snug text-[#859900]">{ngfwConf(fw)}</pre>
        </details>
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Event log')}</summary>
          {sim.events.length === 0 ? (
            <p className="mt-1.5 text-[13px] text-ink-3">{tr('No events yet. Send a packet, or let the live traffic run.')}</p>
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
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Lab brief — the next-gen firewall')}</summary>
          <p className="mt-1 text-[13px] leading-snug text-ink-2">
            {tr('A next-gen firewall is stateful inspection, deep packet inspection, application awareness and IPS in one box. It enforces zone-based policy between the inside LAN, the screened-subnet DMZ and the internet: rules are checked top-down, the first match wins, and anything not explicitly allowed is dropped by the implicit deny.')}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Objectives')}</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-[13px] leading-snug text-ink-2">
                <li>{tr('Order the rules so first-match-wins blocks SSH — and see a broad allow above the deny break it.')}</li>
                <li>{tr('Open and close stateful sessions, and prove return traffic is allowed only on an open session.')}</li>
                <li>{tr('Turn SSL inspection on so the IPS can see — and block — an exploit hiding inside HTTPS.')}</li>
                <li>{tr('Use zone policy and NAC quarantine to contain a breach to the DMZ.')}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Exam lens')}</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-[13px] leading-snug text-ink-2">
                <li>{tr('ACLs are top-down, first match wins, implicit deny at the end; default deny is least privilege.')}</li>
                <li>{tr('Stateful tracks sessions; stateless checks each packet alone. IDS detects, IPS prevents.')}</li>
                <li>{tr('The DMZ is a screened subnet between two filtering points; the app is identified, not just the port.')}</li>
                <li>{tr('NAT rewrites inside addresses to the WAN address; a proxy firewall and a WAF guard web apps.')}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Exercises — in order')}</summary>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[13px] leading-snug text-ink-2">
            <li>{tr('Send the SSH packet — it is denied by Rule 2. Add a broad “Allow inside → outside, any app” rule at the top and send SSH again: now it is allowed. Move the broad allow below Rule 2 and send once more: denied again.')}</li>
            <li>{tr('Send the web packet and watch a session open in the session table. Send the return-traffic packet: allowed, it belongs to the session. Close the session and send the return packet again: denied, no open session.')}</li>
            <li>{tr('With SSL inspection off, send the HTTPS exploit: it passes — the IPS cannot see inside encrypted traffic. Turn SSL inspection on and resend: blocked by IPS. Send the plain-HTTP exploit: blocked either way.')}</li>
            <li>{tr('Send the DMZ server → LAN database packet: denied by Rule 5. A compromised DMZ host cannot reach the LAN — the blast radius stops at the DMZ.')}</li>
            <li>{tr('Run the NAC check: unpatched PC-7 is quarantined and its web traffic is denied. Remediate PC-7 and send its web packet again: allowed.')}</li>
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1">{tr('Debrief — what you should have seen')}</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-snug text-ink-2">
            <li>{tr('First match wins: rule order is the policy — a broad allow above a deny disables the deny.')}</li>
            <li>{tr('Default deny: anything not explicitly allowed is blocked by the implicit deny at the end of the list.')}</li>
            <li>{tr('Stateful: return traffic is allowed only for open sessions; unsolicited inbound traffic is dropped.')}</li>
            <li>{tr('IPS needs visibility: with SSL inspection off, an exploit inside HTTPS passes; with it on, the IPS blocks it.')}</li>
            <li>{tr('Zones contain breaches: DMZ → LAN is denied, so a compromised DMZ host cannot reach the LAN.')}</li>
            <li>{tr('NAT rewrites inside addresses to the WAN address on the way out, and NAC isolates unpatched hosts until remediated.')}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr('Check yourself')}</h4>
          <ul className="mt-2 space-y-2">
            <QuizQuestion
              question="A too-broad allow sits above the deny for SSH. A user tries SSH to the internet. What happens, and why?"
              answer="It is allowed. Rules are evaluated top-down and the first match wins, so the broad allow matches first and the deny below it is never evaluated. Move the deny above the allow — or delete the broad allow — to block SSH again."
            />
            <QuizQuestion
              question="Return traffic arrives from the internet with no open session. Allowed or denied?"
              answer="Denied. A stateful firewall allows return traffic only when it belongs to an open session; unsolicited inbound traffic hits the implicit deny."
            />
            <QuizQuestion
              question="An exploit hides inside HTTPS and SSL inspection is off. Does the IPS block it?"
              answer="No. The firewall cannot see inside the encrypted payload, so the IPS signature never matches and the packet passes. Turn SSL inspection on and the same packet is blocked."
            />
            <QuizQuestion
              question="A compromised DMZ web server tries to reach the LAN database. What stops it?"
              answer="Zone-based policy: the DMZ → inside rule denies it. The DMZ is a screened subnet between two filtering points, so a DMZ compromise cannot reach the LAN."
            />
          </ul>
        </details>
      </div>
    </div>
  );
}
