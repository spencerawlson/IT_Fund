import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Check, X, Lock, RotateCcw, Clock, FlaskConical, ShieldCheck, SearchX, TerminalSquare } from 'lucide-react';
import { Badge, Button, Card, EmptyState, ProgressBar } from '@/components/ui-glass';
import LabTerminal from '@/components/labs/LabTerminal';
import { MissionBrief, MissionDossier } from '@/components/labs/Mission';
import MissionStory from '@/components/missions/MissionStory';
import TopologyBuilder from '@/components/labs/TopologyBuilder';
import { getMission, hasMission, MISSION_ONLY_LABS } from '@/data/missions';
import { useLanguage } from '@/i18n/LanguageContext';
import { labsApi } from '@/api/labs';
import { recordLabCompletion } from '@/lib/labProgress';
import { recordVerifiedLabCompletion } from '@/lib/academy';
import { useSubscription, isLabFree, useLabUsage } from '@/lib/subscription';
import { LESSONS_FOR_LAB } from '@/data/labLessons';
import UpgradePrompt from '@/components/UpgradePrompt';
import LabUsageMeter from '@/components/LabUsageMeter';
import useDocumentTitle from '@/hooks/useDocumentTitle';

const fmt = (secs) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

// The device name a prompt belongs to, e.g. "R1(config-if)# " -> "R1", "student@workstation:~$ " ->
// "student@workstation:~$" (single-device labs don't show console tabs, so it doesn't matter).
const deviceFromPrompt = (p) => ((p || '').split(/[>#(\s]/)[0] || null);

/** Countdown to the session's expiry. */
function LabTimer({ expiresAt }) {
  const [left, setLeft] = useState(() => Math.max(0, Math.round((new Date(expiresAt) - Date.now()) / 1000)));
  useEffect(() => {
    const id = setInterval(() => setLeft(Math.max(0, Math.round((new Date(expiresAt) - Date.now()) / 1000))), 1000);
    return () => clearInterval(id);
  }, [expiresAt]);
  return (
    <span className={`inline-flex items-center gap-1.5 text-small tabular-nums ${left < 120 ? 'text-warning' : 'text-ink-2'}`}>
      <Clock size={15} aria-hidden="true" /> {left > 0 ? fmt(left) : 'expired'}
    </span>
  );
}

const resultFor = (results, id) => results.find((r) => r.objective_id === id);

/** Objectives with live pass/fail from the last validation.
 *  Live-execution labs (real containers) can't fabricate findings, so each open objective
 *  gets an "I did this" attestation button that records the finding and re-validates. */
function LabObjectives({ objectives, results, attestable = false, onAttest, busy = false, labelFor }) {
  return (
    <ol className="space-y-2">
      {objectives.map((o) => {
        const r = resultFor(results, o.id);
        const passed = r?.passed;
        return (
          <li key={o.id} className="flex gap-3">
            <span
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                passed ? 'border-success/40 bg-success/15 text-success' : 'border-black/15 text-ink-2'
              }`}
            >
              {passed ? <Check size={14} aria-hidden="true" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-body text-ink-1">{labelFor ? labelFor(o) : o.label}</span>
              {r && !passed && <span className="block text-small text-ink-2">{r.message}</span>}
              {!r && o.hints?.[0] && <span className="block text-small text-ink-2">Hint: {o.hints[0]}</span>}
            </span>
            {attestable && !passed && (
              <button
                type="button"
                onClick={() => onAttest(o)}
                disabled={busy}
                title="You ran this step for real — record it as done"
                className="shrink-0 self-start rounded-control border border-black/10 px-2 py-1 text-caption font-semibold text-ink-2 transition hover:border-black/25 hover:text-ink-1 disabled:opacity-50"
              >
                I did this
              </button>
            )}
          </li>
        );
      })}
    </ol>
  );
}

const NET_FLAGS = [
  ['vlan10_exists', 'VLAN 10 created'], ['vlan20_exists', 'VLAN 20 created'],
  ['sw1_trunk_configured', 'SW1 trunk configured'], ['sw2_trunk_configured', 'SW2 trunk configured'],
  ['router_interfaces_configured', 'Router inter-VLAN interfaces configured'],
  ['pc1_reaches_gateway', 'PC1 reaches its gateway'], ['pc2_reaches_gateway', 'PC2 reaches its gateway'],
  ['pc1_reaches_pc2', 'PC1 reaches PC2 across VLANs'],
];

/** Networking recorder: the resulting device/config state, which the validators check. */
function NetworkWorkbench({ draft, setDraft }) {
  const config = draft.config || {};
  const set = (key, on) => setDraft({ ...draft, config: { ...config, [key]: on } });
  return (
    <div className="space-y-2">
      {NET_FLAGS.map(([key, label]) => (
        <label key={key} className="flex items-center gap-3 text-body text-ink-1">
          <input type="checkbox" className="h-4 w-4 accent-[rgb(var(--action-rgb))]" checked={!!config[key]} onChange={(e) => set(key, e.target.checked)} />
          {label}
        </label>
      ))}
    </div>
  );
}

/** Full-screen lab workspace: instructions and objectives, a workbench (simulated shell for
 * cyber labs, config recorder for networking), and live validation. */
export default function LabWorkspace() {
  const { lang } = useLanguage();
  useDocumentTitle('Interactive Lab · Road to CISSP');
  const { labId } = useParams();
  const navigate = useNavigate();
  const { subscribed, loading: subLoading } = useSubscription();
  // Phase 0 lab-hours meter: renders only when metered (subscribers); a
  // failed fetch shows "Lab usage unavailable" and never blocks the page.
  const { usage: labUsage } = useLabUsage();
  const [lab, setLab] = useState(null);
  const [session, setSession] = useState(null);
  const [draft, setDraft] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [epoch, setEpoch] = useState(0); // bumped on reset to remount the terminal (clear its buffer)
  const [activeDevice, setActiveDevice] = useState(null); // which device console is active (multi-device labs)
  // Mission mode: a Hacknet-flavoured CRT skin over the same real terminal (see
  // docs/GAME_LAB_DESIGN.md). Per-viewer preference; storage may be unavailable
  // (private windows), so every access is guarded. Mission-linked labs open in
  // Mission mode by default (Spencer, 2026-11-23: mission objectives are
  // terminal-only, so the learner lands where the terminal instruction is,
  // not on the plain Objectives checklist) — an explicit stored preference
  // always wins over the default, and the toggle below stays available.
  const missionDefault = hasMission(labId);
  const [gameMode, setGameMode] = useState(() => {
    try {
      const stored = localStorage.getItem('rtc-lab-gamemode');
      if (stored === '1') return true;
      if (stored === '0') return false;
    } catch { /* fall through to the lab default */ }
    return missionDefault;
  });
  // A lab opened after another (same mount, new labId) gets its own default
  // unless the learner has an explicit preference stored.
  useEffect(() => {
    try {
      if (localStorage.getItem('rtc-lab-gamemode') === null) setGameMode(missionDefault);
    } catch { /* storage unavailable: leave the mode alone */ }
  }, [labId, missionDefault]);
  const toggleGameMode = useCallback(() => {
    setGameMode((on) => {
      const next = !on;
      try { localStorage.setItem('rtc-lab-gamemode', next ? '1' : '0'); } catch { /* ignore */ }
      return next;
    });
  }, []);
  const destroyed = useRef(false);
  const termRef = useRef(null);

  useEffect(() => {
    // Mission-only labs have no standalone workspace: send the learner to
    // the mission that runs the lab instead (before any session starts).
    const missionId = MISSION_ONLY_LABS[labId];
    if (missionId) {
      navigate(`/missions/${missionId}`, { replace: true });
      return;
    }
    let live = true;
    (async () => {
      try {
        const { labs } = await labsApi.listDefinitions(lang);
        const def = labs.find((l) => l.id === labId);
        if (!def) throw new Error('Lab not found.');
        const s = await labsApi.start(labId);
        if (!live) {
          // Left the page while it was starting: end the session rather than leave it holding one
          // of the visitor's slots until it expires.
          labsApi.destroy(s.id).catch(() => {});
          return;
        }
        setLab(def);
        setSession(s);
        setDraft(s.findings || {});
        setActiveDevice(deviceFromPrompt(def.terminal?.prompt));
      } catch (e) {
        if (live) setError(e.message);
      }
    })();
    return () => {
      live = false;
    };
  }, [labId, navigate, lang]);

  // Track the live session for the unmount cleanup without re-running that effect. Depending on
  // `session` there would destroy the session every time a command updates it (onSession), which
  // made every command after the first return "Lab session not found".
  const sessionRef = useRef(null);
  sessionRef.current = session;

  // Destroy the server-side session — and finalize its lab-hours row, so the
  // meter stops accruing the moment the DELETE completes (Spencer, 2026-11-23:
  // the meter kept climbing after he left Glasshouse because nothing ever
  // called destroy on exit). Returns true only when the DELETE completed.
  // `destroyed` is set only on success, so a failed destroy leaves the
  // unmount backstop armed to try again.
  const destroySession = useCallback(async () => {
    const s = sessionRef.current;
    if (!s || destroyed.current) return destroyed.current;
    try {
      await labsApi.destroy(s.id);
      destroyed.current = true;
      return true;
    } catch {
      return false;
    }
  }, []);

  // Best-effort cleanup ONLY when leaving the page. The DELETE is sent with
  // keepalive (see src/api/labs.js), so it survives the navigation that
  // unmounts us — the plain fetch it replaced was routinely cancelled.
  useEffect(() => {
    return () => { destroySession().catch(() => {}); };
  }, [destroySession]);

  // Leave the lab: end the session server-side BEFORE navigating, so its
  // lab-hours row finalizes and the meter stops. The unmount cleanup above
  // is the backstop if the DELETE fails.
  const exitLab = useCallback(async () => {
    await destroySession();
    navigate('/practice');
  }, [destroySession, navigate]);

  const check = useCallback(async () => {
    if (!session) return;
    setBusy(true);
    setError('');
    try {
      await labsApi.recordFindings(session.id, draft);
      setSession(await labsApi.validate(session.id));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }, [session, draft]);

  // Live-execution labs: the learner ran the step for real in the container — record the
  // attestation as a finding, then validate so progress ticks. (Simulated labs fabricate
  // findings server-side and never need this.) Returns whether the attestation was
  // recorded, so the terminal `attest` command can report honestly.
  const attest = useCallback(async (objective) => {
    if (!session || !objective?.validator) return false;
    setBusy(true);
    setError('');
    try {
      await labsApi.recordFindings(session.id, { [objective.validator]: { attested: true } });
      setSession(await labsApi.validate(session.id));
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  }, [session]);

  // Whether this lab really executes (Docker) instead of simulating — drives the terminal
  // caption and the attestation buttons.
  const isLive = !!lab?.environment?.live;

  // Record the completion (with its duration) the first time this session completes,
  // so the lab progress page can show per-lab times. History lives in this browser.
  // Lab -> academy XP (Spencer's rule, 2026-11-11): only a SERVER-VERIFIED
  // completion earns XP and marks the related lessons complete. An attested-only
  // ("I did this") completion still shows as done in lab progress, but earns
  // nothing and marks nothing — the session's `attested` flag is the gate.
  const recordedRef = useRef(new Set());
  useEffect(() => {
    if (session?.status === 'COMPLETED' && session.completed_at && !recordedRef.current.has(session.id)) {
      recordedRef.current.add(session.id);
      recordLabCompletion(session.lab_id, session.started_at, session.completed_at, session.attested);
      if (!session.attested) {
        recordVerifiedLabCompletion(session.lab_id, LESSONS_FOR_LAB[session.lab_id] || []);
      }
    }
  }, [session]);

  const reset = useCallback(async () => {
    if (!session) return;
    setBusy(true);
    setError('');
    try {
      const s = await labsApi.reset(session.id);
      setSession(s);
      setDraft({});
      setEpoch((n) => n + 1);
      setActiveDevice(deviceFromPrompt(lab.terminal?.prompt));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }, [session, lab]);

  // Device-console tabs (multi-device IOS labs): switch which device the shell is driving.
  const connectTo = useCallback((host) => {
    termRef.current?.send(`connect ${host}`);
    setActiveDevice(host);
    termRef.current?.focus();
  }, []);
  const onPrompt = useCallback((p) => {
    const host = deviceFromPrompt(p);
    if (host) setActiveDevice(host);
  }, []);

  // Terminal command runner: meta-commands (help/objectives/hint/attest/check/devices/progress/reset/exit)
  // are handled in the browser; everything else is the lab's real tooling, sent to the backend shell.
  const runner = useCallback(async (raw) => {
    const trimmed = raw.trim();
    const [cmd, ...args] = trimmed.split(/\s+/);
    const c = cmd.toLowerCase();
    const sub = (args[0] || '').toLowerCase();
    const objList = () => (lab?.objectives || []).map((o, i) => {
      const passed = session?.progress?.[o.id];
      return `  ${i + 1}. [${passed ? 'x' : ' '}] ${o.label}`;
    }).join('\n');
    const count = () => `${Object.values(session?.progress || {}).filter(Boolean).length}/${lab?.objectives.length || 0} objectives complete`;

    if (c === 'objectives') return { output: `Mission objectives (${count()}):\n${objList()}` };
    if (c === 'progress' || (c === 'lab' && sub === 'status') || (c === 'status')) return { output: count() };
    if (c === 'devices' && (lab?.targets?.length)) {
      const rows = lab.targets.map((t) => `  ${t.hostname.padEnd(12)} ${t.role || ''}`).join('\n');
      return { output: `Devices in this lab:\n${rows}\nUse  connect <device>  to access one.` };
    }
    if (c === 'hint') {
      const open = (lab?.objectives || []).find((o) => !session?.progress?.[o.id]);
      if (!open) return { output: 'Every objective is complete — nothing left to hint at.' };
      return { output: `Hint for "${open.label}":\n  ${open.hints?.[0] || 'Work through the mission step by step.'}` };
    }
    if (c === 'attest') {
      // Live-execution labs only: record a step the learner ran for real in
      // the container. In mission mode this replaces the "I did this" button
      // on the objectives card, which is hidden there. Simulated labs check
      // automatically and never need attestation.
      if (!isLive) return { output: 'This lab checks your work automatically — nothing to attest here.' };
      if (!session) return { output: 'No active session.' };
      const objectives = lab?.objectives || [];
      let target = null;
      if (args[0] !== undefined) {
        const n = Number(args[0]);
        if (!Number.isInteger(n) || n < 1 || n > objectives.length) {
          return { output: 'Usage: attest [n] — attest objective n from the `objectives` list, or the next open one.' };
        }
        target = objectives[n - 1];
        if (session?.progress?.[target.id]) return { output: `"${target.label}" is already complete.` };
      } else {
        target = objectives.find((o) => !session?.progress?.[o.id]);
        if (!target) return { output: 'Every objective is complete — nothing left to attest.' };
      }
      const ok = await attest(target);
      return { output: ok ? `Recorded "${target.label}" as done.` : 'Could not record that — see the error on the page.' };
    }
    if (c === 'check') {
      try {
        const s = await labsApi.validate(session.id);
        return { output: `Checked. ${Object.values(s.progress).filter(Boolean).length}/${lab.objectives.length} objectives complete.`, session: s };
      } catch (e) { return { output: e.message, exit_code: 1 }; }
    }
    if (c === 'lab' && sub === 'reset') { reset(); return { output: 'Resetting the lab environment...' }; }
    // NB: bare `exit` is a real device command (e.g. Cisco IOS leaves a config mode), so only the
    // explicit `lab exit` returns to the launcher.
    if (c === 'lab' && sub === 'exit') {
      // End the session server-side first, so the lab-hours row finalizes
      // and the meter stops accruing; navigate only after the DELETE
      // completes (the unmount cleanup is the backstop if it fails).
      await destroySession();
      setTimeout(() => navigate('/labs'), 300);
      return { output: 'Leaving the lab. Back to the lab menu...' };
    }
    if (c === 'lab') return { output: 'Usage: lab reset | lab exit   (while in a lab)' };
    if (c === 'help' || c === '?') {
      const meta = [
        'Lab commands:',
        '  objectives        show the mission objectives and your progress',
        '  hint              a hint for the next unfinished objective',
        '  check             re-check your work now',
        '  progress          how many objectives are complete',
        (isLive ? '  attest [n]         record a step you ran for real' : null),
        (lab?.targets?.length > 1 ? '  devices           list the devices · connect <device> to access one' : null),
        '  lab reset         start the lab over',
        '  lab exit          leave to the lab menu',
        '',
        'This lab\'s tools:',
      ].filter(Boolean).join('\n');
      try {
        const res = await labsApi.exec(session.id, 'help');
        return { output: `${meta}\n${res.output || ''}`, session: res.session, prompt: res.prompt };
      } catch { return { output: meta }; }
    }
    return labsApi.exec(session.id, raw);
  }, [session, lab, reset, navigate, attest, isLive, destroySession]);

  const results = session?.validation_results || [];
  const passedCount = useMemo(() => Object.values(session?.progress || {}).filter(Boolean).length, [session]);
  const total = lab?.objectives.length || 0;

  if (error && !lab) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center px-4 text-ink-1">
        <EmptyState
          icon={error.toLowerCase().includes('unauth') ? Lock : SearchX}
          title={error.toLowerCase().includes('unauth') ? 'Sign in to start labs' : 'Lab unavailable'}
          text={error}
          to="/practice"
          action="Back to Practice"
        />
      </div>
    );
  }
  if (!lab || !session) {
    return <div className="flex min-h-[100dvh] items-center justify-center text-ink-2">Starting lab environment…</div>;
  }

  if (!subLoading && !subscribed && !isLabFree(labId)) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center px-4 text-ink-1">
        <UpgradePrompt what="This lab" />
      </div>
    );
  }

  const usesTerminal = !!lab.terminal;
  const done = session.status === 'COMPLETED';
  const expired = session.status === 'EXPIRED';
  const relatedLessons = LESSONS_FOR_LAB[labId] || [];

  const labBanner = lab.terminal?.banner || [];
  const prompt = lab.terminal?.prompt || 'student@lab:~$ ';
  // In mission mode the banner is a short boot log; otherwise the lab's own banner.
  const target0 = lab.targets?.[0]?.hostname || 'target.lab';
  const mission = getMission(lab, lang);
  const banner = gameMode
    ? ['[ MISSION CONSOLE v1 ]', 'establishing uplink ............ OK',
       `routing to ${target0} ............ ONLINE`,
       `objectives: ${total} · clearance: ${lab.difficulty}`,
       'run `objectives` for the list · `progress` for the count · `hint` when stuck',
       'type `help` for available operations', '']
    : labBanner;
  // Console tabs only for shells that support `connect <device>` (e.g. Cisco IOS labs).
  const devices = lab.terminal?.multi_device ? (lab.targets || []) : [];

  return (
    <div className="min-h-[100dvh] text-ink-1">
      {/* Header wraps on narrow phones: icon + timer + Reset + Lesson + Exit
          need ~380px in one row (worst case: the "expired" timer), so a
          non-wrapping row pushed the whole page past a 320–375px viewport
          and made it sideways-scrollable. flex-wrap only wraps when the row
          exceeds its container, so wider screens keep the single row. */}
      <header className="relative z-30 px-3 pt-3 sm:sticky sm:top-safe sm:px-6 sm:pt-5">
        <div className="glass-1 nav-solid mx-auto flex max-w-6xl flex-wrap items-center gap-2 rounded-card px-3 py-2 sm:gap-3 sm:px-4">
          <FlaskConical size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate text-body font-semibold">{lab.title}</span>
          <LabTimer expiresAt={session.expires_at} />
          <Button size="sm" variant="ghost" icon={RotateCcw} onClick={reset} disabled={busy}>Reset</Button>
          {relatedLessons.length > 0 && (
            <Button size="sm" variant="ghost" to={`/academy/lessons/${relatedLessons[0]}`}>Lesson</Button>
          )}
          <Button size="sm" variant="secondary" onClick={exitLab}>Exit</Button>
        </div>
      </header>

      {/* Phase 0 lab-hours meter + warning banner, right under the session
          header. The meter itself renders nothing when unmetered or still
          loading, and a muted "unavailable" line when its fetch failed. */}
      <div className="mx-auto max-w-6xl px-3 pt-4 sm:px-6">
        <LabUsageMeter usage={labUsage} compact />
      </div>

      <main className={`mx-auto grid gap-4 px-3 py-4 sm:px-6 ${gameMode ? "max-w-6xl lg:max-w-[110rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_minmax(0,4fr)]" : "max-w-6xl lg:grid-cols-[20rem_1fr]"}`}>
        <div className="space-y-4">
          {gameMode ? (
            <>
              <Card level={2}>
                <h2 className="text-heading text-ink-1">Topology — follow the incident</h2>
                <div className="mt-4"><MissionStory targets={lab.targets} title={lab.title} /></div>
              </Card>
              <MissionBrief mission={mission} />
            </>
          ) : (
            <Card level={2}>
              <h1 className="text-heading text-ink-1">{lab.title}</h1>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge>{lab.difficulty}</Badge>
                <Badge>{lab.estimated_minutes} min</Badge>
                {isLabFree(labId) && <Badge>Free</Badge>}
                {lab.environment?.deny_internet_egress && <Badge icon={ShieldCheck}>isolated</Badge>}
              </div>
              <p className="mt-3 text-small text-ink-2">{lab.description}</p>
              {isLabFree(labId) && (
                <p className="mt-2 text-small font-semibold text-ink-1">Free — no plan needed.</p>
              )}
            </Card>
          )}
          {/* In mission mode the objectives live in the terminal only (run
              `objectives` in the Mission Console) — no checklist, hints,
              count or progress bar on the page. Plain labs keep the list. */}
          {!gameMode && (
          <Card level={2}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-heading text-ink-1">Objectives</h2>
              <span className="text-small text-ink-2">{passedCount}/{total}</span>
            </div>
            <ProgressBar value={total ? Math.round((passedCount / total) * 100) : 0} label="Objectives complete" showValue={false} />
            {/* Scrollable so a long mission (e.g. the 9-step Docker+SIEM lab) never overflows the card. */}
            <div className="mt-4 max-h-[22rem] overflow-y-auto pr-1 [scrollbar-width:thin]">
              <LabObjectives objectives={lab.objectives} results={results} attestable={isLive} onAttest={attest} busy={busy} />
            </div>
          </Card>
          )}
        </div>

        <div className="space-y-4">
          {usesTerminal ? (
            <Card level={2} className={gameMode ? 'mission-console' : undefined}>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <TerminalSquare size={18} className={gameMode ? 'text-terminal-bright' : 'text-ink-2'} aria-hidden="true" />
                <h2 className={`text-heading ${gameMode ? 'font-mono text-terminal-bright' : 'text-ink-1'}`}>{gameMode ? 'Mission Console' : 'Terminal'}</h2>
                <span className={`hidden text-caption sm:inline ${gameMode ? 'text-terminal-muted' : 'text-ink-3'}`}>{isLive ? 'live container — real commands, real output' : 'simulated — nothing is really executed'}</span>
                <button
                  type="button"
                  onClick={toggleGameMode}
                  aria-pressed={gameMode}
                  className={`ml-auto rounded-control border px-2.5 py-1 text-caption font-semibold transition ${
                    gameMode
                      ? 'border-terminal-bright/40 text-terminal-bright hover:border-terminal-bright/70'
                      : 'border-black/10 text-ink-2 hover:border-black/25 hover:text-ink-1'
                  }`}
                >
                  {gameMode ? 'Exit mission mode' : 'Mission mode'}
                </button>
              </div>
              {devices.length > 1 && (
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="text-caption text-ink-3">Consoles:</span>
                  {devices.map((d) => (
                    <button
                      key={d.hostname}
                      type="button"
                      onClick={() => connectTo(d.hostname)}
                      title={d.role}
                      disabled={expired}
                      className={`rounded-control border px-2.5 py-1 text-caption font-semibold transition disabled:opacity-50 ${
                        activeDevice === d.hostname
                          ? 'border-emerald-600/40 bg-emerald-500/10 text-emerald-800'
                          : 'border-black/10 text-ink-2 hover:border-black/25 hover:text-ink-1'
                      }`}
                    >
                      {d.hostname}
                    </button>
                  ))}
                </div>
              )}
              <div className={gameMode ? 'crt crt-flicker overflow-hidden rounded-xl' : undefined}>
              <LabTerminal
                key={`${session.id}:${epoch}:${gameMode ? 'g' : 'p'}`}
                ref={termRef}
                sessionId={session.id}
                runner={runner}
                banner={banner}
                prompt={prompt}
                disabled={expired}
                onSession={setSession}
                onError={setError}
                onPrompt={onPrompt}
              />
              </div>
              <p className="mt-3 text-caption text-ink-3">
                {gameMode ? (
                  isLive ? (
                    <>Run each step for real in the container, then type <code className="font-mono text-ink-2">attest</code> in the console to record it. Type <code className="font-mono text-ink-2">objectives</code> to see where you stand.</>
                  ) : (
                    <>Objectives check automatically as you run commands. Type <code className="font-mono text-ink-2">objectives</code> to see where you stand.</>
                  )
                ) : isLive ? (
                  <>Run each step for real in the container, then press <span className="font-semibold text-ink-1">I did this</span> on the objective and check your work.</>
                ) : (
                  <>Objectives check automatically as you run commands. Type <code className="font-mono text-ink-2">help</code> for the command list.</>
                )}
              </p>
            </Card>
          ) : (
            <Card level={2}>
              {lab.workbench === 'topology' ? (
                <>
                  <h2 className="text-heading text-ink-1">Build the network</h2>
                  <p className="mt-1 text-small text-ink-2">
                    Place each device, then click two of them to run a cable. &ldquo;Check my work&rdquo; validates the wiring.
                  </p>
                  <div className="mt-4">
                    <TopologyBuilder draft={draft} setDraft={setDraft} targets={lab.targets} gameMode={gameMode} />
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-heading text-ink-1">Record your findings</h2>
                  <p className="mt-1 text-small text-ink-2">
                    Mark the configuration state you achieved. &ldquo;Check my work&rdquo; validates the result.
                  </p>
                  <div className="mt-4">
                    <NetworkWorkbench draft={draft} setDraft={setDraft} />
                  </div>
                </>
              )}
            </Card>
          )}

          {done && gameMode && (
            <MissionDossier lab={lab} mission={mission} results={results} findings={session.findings} />
          )}
          {((done && !gameMode) || expired || error) && (
            <Card level={2} className={done ? 'border-success/30' : ''}>
              {done && <p className="flex items-center gap-2 text-body font-semibold text-success"><Check size={18} aria-hidden="true" /> Lab complete. Every objective validated.</p>}
              {expired && <p className="flex items-center gap-2 text-body font-semibold text-warning"><Clock size={18} aria-hidden="true" /> This session expired. Reset to continue.</p>}
              {error && <p className="flex items-center gap-2 text-body text-danger"><X size={18} aria-hidden="true" /> {error}</p>}
            </Card>
          )}

          {!usesTerminal && (
            <div className="sticky bottom-3 flex items-center gap-3">
              <Button size="lg" icon={ShieldCheck} onClick={check} loading={busy} disabled={expired} className="flex-1">Check my work</Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
