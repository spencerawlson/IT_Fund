import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Check, X, Lock, Play, RotateCcw, SearchX, TerminalSquare, ShieldCheck } from 'lucide-react';
import { Button, Card, EmptyState } from '@/components/ui-glass';
import LabTerminal from '@/components/labs/LabTerminal';
import { MissionBrief, MissionDossier } from '@/components/labs/Mission';
import MissionTopology, { MISSION_TOPOLOGY_DEVICES } from '@/components/missions/MissionTopology';
import MissionStory from '@/components/missions/MissionStory';
import FirewallConsole from '@/components/missions/FirewallConsole';
import IncidentReportForm from '@/components/missions/IncidentReportForm';
import FloodReportForm from '@/components/missions/FloodReportForm';
import DecisionBoard from '@/components/missions/DecisionBoard';
import { useCypherVoice, unlockVoiceAudio } from '@/api/voice';
import { logCypherEvent } from '@/api/analytics';
import { getMission, hasMission, closingTurns, summaryWithObjectives, localizedMissionTitle, localizedCallsign } from '@/data/missions';
import SocClosing from '@/components/missions/SocClosing';
import { useLanguage } from '@/i18n/LanguageContext';
import { buildPingCommands } from '@/components/missions/firewallCommands';
import { missionsApi } from '@/api/missions';
import { labsApi } from '@/api/labs';
import { friendlyErrorMessage } from '@/lib/errors';
import { recordMissionCompletion, recordVerifiedLabCompletion } from '@/lib/academy';
import { LESSONS_FOR_LAB } from '@/data/labLessons';
import UpgradePrompt from '@/components/UpgradePrompt';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { translate, translateOr } from '@/i18n/locales';

// The draft autosave debounce: keystrokes are saved 750ms after the last
// one, and immediately on blur, so a reload restores what was typed.
const DRAFT_SAVE_DELAY_MS = 750;

// Mission shapes, dispatched explicitly by the definition's `shape`
// field (backend/labs/missions.py): "lab-soc" (Broken Shield: topology +
// firewall + terminal), "lab-terminal" (Packet Flood: lab shell +
// attestation + report), "decision-board" (CISSP Phase 2: evidence cards
// + gated decisions + report, NO lab session). The route id is only a
// fallback for test stubs that predate the shape field.
const SOC_MISSION_ID = 'op-broken-shield';

// The mission objectives (the lab's own objectives come from the attempt).
// Labels are fallbacks — the attempt endpoint returns the authoritative
// label per id.
const MISSION_OBJECTIVE_LABELS = {
  topology: 'Inspect every device in the topology',
  'firewall-inspect': 'Inspect the firewall',
  'flood-source': 'Name the flooding host and the flood type',
  document: 'Write up the incident report',
  report: 'File the incident report',
  evidence: 'Inspect every evidence card',
  decisions: 'Make every decision correctly',
};
const MISSION_OBJECTIVE_LABEL_KEYS = {
  topology: 'mission.objective.topology',
  'firewall-inspect': 'mission.objective.firewallInspect',
  'flood-source': 'mission.objective.floodSource',
  document: 'mission.objective.document',
  report: 'mission.objective.report',
  evidence: 'mission.objective.evidence',
  decisions: 'mission.objective.decisions',
};
// Server labels win; the fallback label localizes.
const objectiveLabel = (o, lang = 'en') => o.label
  || (MISSION_OBJECTIVE_LABEL_KEYS[o.id]
    ? translateOr(lang, MISSION_OBJECTIVE_LABEL_KEYS[o.id], MISSION_OBJECTIVE_LABELS[o.id])
    : o.id);

// Lab objective ids per lab, for the completion dossier (which lists the
// lab's objectives only) and the terminal workspace's attestation list.
// The attempt's combined objective list carries no lab/mission marker, so
// the workspace carries the split.
const LAB_OBJECTIVE_IDS_BY_LAB = {
  'net-acl-001': ['deny-guest', 'permit-others', 'apply', 'guest-blocked', 'trusted-allowed'],
  'tools-wireshark-001': ['open', 'protocols', 'stream', 'creds', 'exfil', 'writeup'],
};

/** "OPERATION BROKEN SHIELD" -> "Operation Broken Shield" (the API serves no title). */
function titleCase(callsign) {
  return (callsign || '').toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase());
}

/** The terminal `objectives` listing: `[x]`/`[ ]` per objective, in order.
 *  The objectives panel mirrors the same list on the page (approved
 *  redesign); this listing is what the runner prints, and the unit test
 *  asserts it matches the page's state. */
export function formatObjectives(objectives = [], lang = 'en') {
  const count = translate(lang, 'mission.objectivesComplete', {
    passed: objectives.filter((o) => o.passed).length, total: objectives.length,
  });
  const lines = objectives.map((o) => `  [${o.passed ? 'x' : ' '}] ${objectiveLabel(o, lang)}`);
  return `${translate(lang, 'mission.objectivesList', { count })}\n${lines.join('\n')}`;
}

/** Lab objectives with live pass/fail from the last validation, for
 *  terminal missions. Live-execution labs can't fabricate findings, so each
 *  open objective gets an "I did this" attestation button that records the
 *  finding and re-validates — the same contract as LabWorkspace's
 *  LabObjectives, trimmed to this page (no device tabs, no draft). */
function MissionLabObjectives({ objectives, results, onAttest, busy = false }) {
  const { t } = useLanguage();
  const resultFor = (id) => (results || []).find((r) => r.objective_id === id);
  return (
    <ol className="space-y-2">
      {objectives.map((o) => {
        const r = resultFor(o.id);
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
              <span className="block text-body text-ink-1">{o.label}</span>
              {r && !passed && <span className="block text-small text-ink-2">{r.message}</span>}
              {!r && o.hints?.[0] && <span className="block text-small text-ink-2">{t('mission.hintFor', { hint: o.hints[0] })}</span>}
            </span>
            {!passed && (
              <button
                type="button"
                onClick={() => onAttest(o)}
                disabled={busy}
                title={t('mission.attestTitle')}
                className="shrink-0 self-start rounded-control border border-black/10 px-2 py-1 text-caption font-semibold text-ink-2 transition hover:border-black/25 hover:text-ink-1 disabled:opacity-50"
              >
                {t('mission.didThis')}
              </button>
            )}
          </li>
        );
      })}
    </ol>
  );
}

const readStored = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch {
    return fallback;
  }
};

/** Whether an error means the lab session is gone (the backend's not_found:
 *  "Lab session not found."). Lab sessions live in the backend's memory,
 *  so a backend restart wipes them — after that, every exec against the
 *  dead id 404s until the page is reloaded. */
export function isSessionGoneError(e) {
  if (!e) return false;
  const message = e.message || '';
  return /lab session not found/i.test(message)
    || (e.status === 404 && /session/i.test(message));
}

/** Run one lab exec, recovering from a lost session instead of dying on it.
 *  Regression for the live Apply-after-reset failure (2026-11-13 23:40
 *  EST): after "Reset the lab", the Apply button failed with
 *  "Failed to fetch" and then "Lab session not found." — the in-memory
 *  lab session on the host was gone — and the console had no recovery:
 *  every exec kept dying on the dead id until a manual page reload.
 *  On a gone-session error this re-syncs the session from the attempt
 *  (the attempt outlives the lab session) and retries the command once
 *  with the live id. When no live session comes back it rethrows the
 *  original error — the Reset button's own recovery (re-start the
 *  mission) is the escape hatch from there. Other errors pass straight
 *  through with no re-sync. */
export async function execWithSessionRecovery({ sessionId, exec, refreshSession, onSession, command }) {
  try {
    const res = await exec(sessionId, command);
    if (res && res.session && onSession) onSession(res.session);
    return res;
  } catch (e) {
    if (!isSessionGoneError(e)) throw e;
    const fresh = await refreshSession();
    if (!fresh || !fresh.id || fresh.id === sessionId) throw e;
    if (onSession) onSession(fresh);
    const res = await exec(fresh.id, command);
    if (res && res.session && onSession) onSession(res.session);
    return res;
  }
}

/** Full-screen mission workspace: the incoming transmission, the 2D
 *  topology (SOC) or the evidence (flood), the firewall console, traffic
 *  tests, the real lab terminal, and the incident report — ending in a
 *  debrief. The 3D SOC room lives on the briefing screen; this page
 *  never loads it. */
export default function MissionWorkspace() {
  const { lang, t } = useLanguage();
  const friendly = (e, opts = {}) => friendlyErrorMessage(e, {
    network: t('common.errorNetwork'), fallback: t('common.errorGeneric'), ...opts,
  });
  useDocumentTitle(t('mission.documentTitle'));
  const { missionId } = useParams();
  const isSocRoute = missionId === SOC_MISSION_ID;
  const navigate = useNavigate();
  // Arrived from the SOC briefing (see the start effect below). A ref: it
  // only matters on mount, and the effect must not re-run when it changes.
  const location = useLocation();
  const briefedRef = useRef(!!location.state?.briefed);
  const [missionDef, setMissionDef] = useState(null);
  const [attempt, setAttempt] = useState(null);
  const [session, setSession] = useState(null);
  const [objectives, setObjectives] = useState([]);
  const [error, setError] = useState('');
  const [entitled, setEntitled] = useState(true);
  const [busy, setBusy] = useState(false);
  const [debrief, setDebrief] = useState(null);
  const [reportError, setReportError] = useState('');
  const shape = missionDef?.shape || (isSocRoute ? 'lab-soc' : 'lab-terminal');
  const isSocMission = shape === 'lab-soc';
  const isDecisionMission = shape === 'decision-board';
  const isFloodMission = shape === 'lab-terminal';
  const [traffic, setTraffic] = useState(null); // { host, output }
  const [trafficBusy, setTrafficBusy] = useState(false);
  const termRef = useRef(null);
  // One useCypherVoice instance serves the briefing replay (the sound
  // controls) and the debrief explanation, so two clips never overlap.
  // The voice hook takes the shared voice ref; the SOC scene that used
  // to read it lives on the briefing screen now.
  const cypherVoiceRef = useRef({ talking: false, level: 0 });
  const cypherVoice = useCypherVoice(cypherVoiceRef);
  // Briefing lines come from the API; fall back to the mission description.
  // The backend serves them under `briefing`; the frontend copy under
  // `brief`. The briefing screen reads the same lines aloud; this page
  // shows them as Cypher reading the transmission (MissionBrief).
  const briefLines = missionDef?.brief || missionDef?.briefing || missionDef?.lines
    || (missionDef?.description ? [missionDef.description] : []);
  // The lab under this mission and the lesson it belongs to (served by the
  // API; the SOC mission predates the lab_id field, so the route-known lab
  // is the fallback — and the only fallback, for test stubs).
  const labId = missionDef?.lab_id || session?.lab_id || (isSocMission ? 'net-acl-001' : null);
  const lessonId = missionDef?.lesson_id || (isSocMission ? 'net-security' : null);
  const rawCallsign = missionDef?.callsign || 'OPERATION BROKEN SHIELD';
  const callsign = localizedCallsign(rawCallsign, lang);
  const title = localizedMissionTitle(missionDef?.title || titleCase(rawCallsign), lang);
  const debriefLoggedRef = useRef(false);
  // The latest completeMission, for the console's `complete` command (the
  // runner is defined before it).
  const completeRef = useRef(null);
  // The SOC closing scene (Spencer, 2026-11-18): shown over this page as soon
  // as the mission completes; "Review my results" closes it, revealing the
  // debrief and the dossier below. nextMission is the next one in the
  // catalogue order, or null after the last.
  const [showClosing, setShowClosing] = useState(false);
  const [nextMission, setNextMission] = useState(null);
  // Draft autosave state: the timer for the debounce, the latest unsaved
  // values, and whether a save is in flight (a save that lands while one
  // is in flight is queued and sent right after).
  const draftTimerRef = useRef(null);
  const draftPendingRef = useRef(null);
  const draftSavingRef = useRef(false);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const def = await missionsApi.getMission(missionId, lang);
        const started = await missionsApi.start(missionId, lang);
        if (!live) return;
        // Every mission starts in the SOC room (Spencer, 2026-11-17). A
        // brand-new attempt that did not come through the briefing (a
        // bookmark, a typed URL) goes there first; the briefing hands back
        // with state.briefed. Resumed attempts stay: they already started.
        if (!started.resumed && !briefedRef.current) {
          navigate(`/missions/${missionId}`, { replace: true, state: { fromTerminal: true } });
          return;
        }
        setMissionDef(def);
        setAttempt(started.attempt || null);
        setSession(started.session || null);
        if (started.objectives) setObjectives(started.objectives);
      } catch (e) {
        if (!live) return;
        if (e.status === 401 || e.status === 402) {
          setEntitled(false);
          setError(friendly(e));
        } else {
          setError(friendly(e, { fallback: t('mission.unavailablePeriod') }));
        }
      }
    })();
    return () => { live = false; };
  }, [missionId, navigate]);

  // Debrief analytics: one debrief_viewed per completed mission (counts,
  // never conversation content). `debrief` is only set on completion.
  useEffect(() => {
    if (debrief && !debriefLoggedRef.current) {
      debriefLoggedRef.current = true;
      logCypherEvent({ event: 'debrief_viewed', mission_id: missionId });
    }
  }, [debrief, missionId]);

  // "Cypher explains the outcome" (Spencer, 2026-11-18): spoken in the
  // SOC room (SocClosing) without the learner asking. The text is the
  // mission's scripted closingExplain, pre-rendered in Cypher's voice —
  // the old tutor-generated text needed the backend voice, whose
  // text-only fallback left it silent (Spencer, 2026-12-17).

  const applyAttemptState = useCallback((res) => {
    if (!res) return;
    if (res.attempt) setAttempt(res.attempt);
    if (res.session) setSession(res.session);
    if (res.objectives) setObjectives(res.objectives);
  }, []);

  const doAction = useCallback(async (body) => {
    if (!attempt) return null;
    setBusy(true);
    setError('');
    try {
      const res = await missionsApi.action(attempt.id, body, lang);
      applyAttemptState(res);
      return res;
    } catch (e) {
      setError(friendly(e));
      throw e;
    } finally {
      setBusy(false);
    }
  }, [attempt, applyAttemptState]);

  const onInspect = useCallback((device) => {
    doAction({ type: 'inspect_device', device }).catch(() => {});
  }, [doAction]);

  const onInspectFirewall = useCallback(() => {
    doAction({ type: 'inspect_firewall' }).catch(() => {});
  }, [doAction]);

  // Terminal missions only: attest a lab objective ("I did this") — the
  // same record-findings + re-validate step LabWorkspace performs for live
  // labs, then refresh the attempt so the mission objectives update too.
  const attestLabObjective = useCallback(async (objective) => {
    if (!session || !objective?.validator) return false;
    setBusy(true);
    setError('');
    try {
      await labsApi.recordFindings(session.id, { [objective.validator]: { attested: true } });
      setSession(await labsApi.validate(session.id, lang));
      if (attempt) applyAttemptState(await missionsApi.getAttempt(attempt.id, lang));
      return true;
    } catch (e) {
      setError(friendly(e));
      return false;
    } finally {
      setBusy(false);
    }
  }, [session, attempt, applyAttemptState, lang]);

  // Terminal missions only (Operation Packet Flood): report the flooding
  // host + flood type. A wrong report is stored, not an error — the
  // validator's message comes back on the objective (see FloodReportForm).
  const reportFlooder = useCallback(async ({ source_ip, flood_type }) => {
    await doAction({ type: 'report_flooder', source_ip, flood_type });
  }, [doAction]);

  // Decision-board missions: inspect evidence, then decide (server gates
  // decisions on full evidence inspection).
  const inspectEvidence = useCallback((evidenceId) => {
    doAction({ type: 'inspect_evidence', evidence_id: evidenceId }).catch(() => {});
  }, [doAction]);
  const makeDecision = useCallback((decisionId, optionId) => {
    doAction({ type: 'make_decision', decision_id: decisionId, option_id: optionId }).catch(() => {});
  }, [doAction]);

  // Lab session reached COMPLETED (server-verified): award the lab's own XP
  // once, and mark the lessons the lab is attached to complete — same gate
  // as LabWorkspace. Mission-only labs (MISSION_ONLY_LABS) are attached to
  // no lessons, so completing the mission marks nothing via the lab; the
  // mission still pays its own XP on completion (see completeMission) — that
  // award is keyed to the mission, not the lab. Attested-only completions
  // earn nothing and mark nothing: the Wireshark lab's objectives are
  // "I did this", so its session is attested and the lab's own XP stays
  // server-verified-only.
  const recordedRef = useRef(new Set());
  useEffect(() => {
    if (session?.status === 'COMPLETED' && session.completed_at && !recordedRef.current.has(session.id)) {
      recordedRef.current.add(session.id);
      if (!session.attested && labId) {
        recordVerifiedLabCompletion(labId, LESSONS_FOR_LAB[labId] || []);
      }
    }
  }, [session, labId]);

  const reset = useCallback(async () => {
    if (!session || !attempt) return;
    setBusy(true);
    setError('');
    try {
      const s = await labsApi.reset(session.id);
      setSession(s);
      setTraffic(null);
      applyAttemptState(await missionsApi.getAttempt(attempt.id, lang));
    } catch (e) {
      if (isSessionGoneError(e)) {
        // The lab session is gone (e.g. the backend restarted and its
        // in-memory sessions were lost): a reset against the dead id can
        // never work, and neither can any console button. Re-start the
        // mission instead — the backend abandons the dead attempt and
        // hands back a fresh session — the same recovery a page reload
        // performs, without making the student figure that out.
        try {
          const started = await missionsApi.start(missionId, lang);
          setAttempt(started.attempt || null);
          setSession(started.session || null);
          if (started.objectives) setObjectives(started.objectives);
          if (started.mission) setMissionDef(started.mission);
          setTraffic(null);
          setError('');
          return;
        } catch {
          // Fall through to the original error below.
        }
      }
      setError(friendly(e));
    } finally {
      setBusy(false);
    }
  }, [session, attempt, applyAttemptState, missionId]);

  // Terminal command runner: meta-commands in the browser, everything else
  // is the lab's real IOS shell via labsApi.exec (LabWorkspace's shape, trimmed).
  const runner = useCallback(async (raw) => {
    const trimmed = raw.trim();
    const [cmd, ...args] = trimmed.split(/\s+/);
    const c = cmd.toLowerCase();
    const sub = (args[0] || '').toLowerCase();
    const count = () => t('mission.objectivesComplete', { passed: objectives.filter((o) => o.passed).length, total: objectives.length });

    if (c === 'objectives') return { output: formatObjectives(objectives, lang) };
    const allDone = objectives.length > 0 && objectives.every((o) => o.passed);
    if (c === 'progress' || (c === 'lab' && sub === 'status') || (c === 'status')) {
      return { output: allDone ? `${count()} — ${t('mission.term.typeComplete')}` : count() };
    }
    // Finish from the console (Spencer, 2026-11-18): same as the Mission
    // complete button -- once every objective (the incident report included)
    // passes, it completes the mission and the SOC room takes over.
    if (c === 'complete' || c === 'completed') {
      if (!allDone) return { output: t('mission.term.notYet', { count: count() }) };
      completeRef.current?.();
      return { output: t('mission.term.completeSoc') };
    }
    if (c === 'hint') {
      const open = objectives.find((o) => !o.passed);
      if (!open) return { output: t('mission.term.everyCompleteReport') };
      logCypherEvent({ event: 'hint_viewed', mission_id: missionId, meta: { objective_id: open.id } });
      // The written hints live on the mission definition (getMission's
      // public_dict covers lab + mission objectives) — the attempt
      // payload carries no hints, only the last validation message,
      // which is empty before the first `check`, so the old code showed
      // the generic fallback and no hint at all. Show the written hints
      // first; the validation message only fills the gap when the
      // definition has no hint for the objective.
      const written = (missionDef?.objectives || []).find((o) => o.id === open.id)?.hints;
      const hints = Array.isArray(written) ? written.filter(Boolean) : [];
      const body = hints.length ? hints.join('\n  ') : (open.message || t('mission.term.stepByStep'));
      return { output: `${t('mission.term.hintFor', { label: objectiveLabel(open, lang) })}\n  ${body}` };
    }
    if (c === 'check') {
      try {
        const s = await labsApi.validate(session.id, lang);
        setSession(s);
        // Re-read the attempt too: the mission objectives behind the
        // terminal's `objectives` list only refresh from the attempt
        // endpoint, so without this the list stays stale after a validation.
        let missionCount = '';
        if (attempt) {
          try {
            const view = await missionsApi.getAttempt(attempt.id, lang);
            applyAttemptState(view);
            const passed = (view.objectives || []).filter((o) => o.passed).length;
            missionCount = t('mission.term.checkedMission', { passed, total: (view.objectives || []).length });
          } catch { /* keep the lab-only count */ }
        }
        return { output: `${t('mission.term.checked', { labPassed: Object.values(s.progress || {}).filter(Boolean).length })}${missionCount}`, session: s };
      } catch (e) { return { output: friendly(e, { fallback: t('mission.term.checkFailed') }), exit_code: 1 }; }
    }
    if (c === 'lab' && sub === 'reset') { reset(); return { output: t('mission.term.resetting') }; }
    if (c === 'lab' && sub === 'exit') {
      setTimeout(() => navigate('/labs'), 300);
      return { output: t('mission.term.leaving') };
    }
    if (c === 'lab') return { output: t('mission.term.usageLab') };
    if (c === 'help' || c === '?') {
      const meta = [
        t('mission.term.commandsTitle'),
        `  objectives        ${t('mission.term.helpObjectives')}`,
        `  hint              ${t('mission.term.helpHint')}`,
        `  check             ${t('mission.term.helpCheck')}`,
        `  progress          ${t('mission.term.helpProgress')}`,
        `  lab reset         ${t('mission.term.helpReset')}`,
        `  lab exit          ${t('mission.term.helpExit')}`,
        '',
        t('mission.term.toolsTitle'),
      ].join('\n');
      try {
        const res = await labsApi.exec(session.id, 'help', lang);
        return { output: `${meta}\n${res.output || ''}`, session: res.session, prompt: res.prompt };
      } catch { return { output: meta }; }
    }
    return labsApi.exec(session.id, raw, lang);
  }, [session, objectives, attempt, applyAttemptState, reset, navigate, missionDef, t, lang]);

  // Traffic test: ping the server from a host, then re-validate so the
  // blocked/allowed display comes from the latest validation state — never
  // from parsing the ping text.
  const pingTest = useCallback(async (host) => {
    if (!session || !attempt) return;
    setTrafficBusy(true);
    setTraffic(null);
    try {
      let output = '';
      for (const command of buildPingCommands(host)) {
        const res = await labsApi.exec(session.id, command, lang);
        output += res.output ? `${res.output}\n` : '';
        if (res.session) setSession(res.session);
      }
      const validated = await labsApi.validate(session.id, lang);
      setSession(validated);
      setTraffic({ host, output: output.trim() });
      applyAttemptState(await missionsApi.getAttempt(attempt.id, lang));
    } catch (e) {
      setError(friendly(e));
    } finally {
      setTrafficBusy(false);
    }
  }, [session, attempt, applyAttemptState, lang]);

  // The firewall console's exec responses carry the refreshed session, so
  // the rules read-back updates after each button instead of lagging until
  // the next validation cycle. A lost session is recovered, not fatal:
  // execWithSessionRecovery re-syncs from the attempt and retries once
  // with the live id (see the helper above).
  const handleFirewallExec = useCallback(async (command) => {
    return execWithSessionRecovery({
      sessionId: session.id,
      exec: (id, cmd) => labsApi.exec(id, cmd, lang),
      refreshSession: async () => {
        const view = await missionsApi.getAttempt(attempt.id, lang);
        return view && view.session ? view.session : null;
      },
      onSession: setSession,
      command,
    });
  }, [session, attempt, lang]);

  const submitReport = useCallback(async ({ summary, root_cause, fix }) => {
    setReportError('');
    await doAction({ type: 'document', summary, root_cause, fix });
    try {
      await doAction({ type: 'submit_report' });
    } catch (e) {
      // The server gates submit_report on the other objectives; surface its
      // missing-objectives error verbatim.
      setReportError(friendly(e, { fallback: t('mission.reportFileFailedYet') }));
      throw e;
    }
  }, [doAction]);

  const completeMission = useCallback(async () => {
    if (!attempt) return;
    setBusy(true);
    setError('');
    try {
      const res = await missionsApi.complete(attempt.id, lang);
      setDebrief(res);
      if (res.attempt) setAttempt(res.attempt);
      if (res.objectives) setObjectives(res.objectives);
      // The server's xp_awarded is the mission's first-completion award
      // (definition XP, once per mission). Record it in the learner's XP
      // ledger — a debrief number alone never reached the dashboard, which
      // is why the live first completion showed 0 XP awarded.
      if (res.xp_awarded > 0) recordMissionCompletion(missionId, res.xp_awarded);
      // Which mission comes next (catalogue order). Best-effort: without it
      // the robots say more missions are on the way.
      try {
        const { missions = [] } = await missionsApi.listDefinitions(lang);
        const i = missions.findIndex((m) => m.id === missionId);
        const next = i >= 0 ? missions[i + 1] : null;
        setNextMission(next ? { id: next.id, title: localizedMissionTitle(next.title || titleCase(next.callsign) || next.id, lang) } : null);
      } catch {
        setNextMission(null);
      }
      setShowClosing(true);
    } catch (e) {
      setError(friendly(e));
    } finally {
      setBusy(false);
    }
  }, [attempt, missionId, lang]);
  completeRef.current = completeMission;

  const total = objectives.length;
  const passed = (id) => objectives.find((o) => o.id === id)?.passed || false;
  // Two findings sources, kept separate: the attempt carries the mission
  // state (topology inspected, firewall inspected, incident report); the lab
  // session carries the simulation state (findings.config — the ACL flags).
  // Do NOT merge them: attempt.findings is always an object, so a fallback
  // chain would silently hide the session's config.
  const missionFindings = attempt?.findings || {};
  const inspected = missionFindings?.topology?.inspected || [];
  const config = session?.findings?.config || {};
  const report = missionFindings?.incident_report || {};
  const reportSubmitted = report.submitted === true || passed('report');
  // 'document' passes as part of filing the report, so the client-side hint
  // counts the other objectives only; the server remains the gate.
  const canSubmitReport = objectives
    .filter((o) => o.id !== 'report' && o.id !== 'document')
    .every((o) => o.passed);

  // The saved draft (server-side, restored on resume/reload) and the filed
  // report share the form's initial values: the filed text wins once a
  // report is filed (the draft is cleared server-side at filing), otherwise
  // the draft is what the learner was typing.
  const draft = missionFindings?.incident_report_draft || {};
  const reportDraftInitial = {
    summary: report.summary || draft.summary || '',
    root_cause: report.root_cause || draft.root_cause || '',
    fix: report.fix || draft.fix || '',
  };

  // Draft autosave: best-effort and silent — a failed save must never show
  // an error banner or touch the objectives; the text stays in the form and
  // is retried on the next keystroke/blur. The server stores it under
  // incident_report_draft, which the document validator never reads.
  const saveDraftNow = useCallback(async (values) => {
    if (!attempt) return;
    if (draftSavingRef.current) { draftPendingRef.current = values; return; }
    draftSavingRef.current = true;
    try {
      const view = await missionsApi.action(attempt.id, { type: 'save_draft', ...values }, lang);
      applyAttemptState(view);
    } catch { /* draft saves are best-effort; the text stays in the form */ }
    finally {
      draftSavingRef.current = false;
      if (draftPendingRef.current) {
        const next = draftPendingRef.current;
        draftPendingRef.current = null;
        saveDraftNow(next);
      }
    }
  }, [attempt, applyAttemptState]);
  const handleDraftChange = useCallback((values) => {
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    draftTimerRef.current = setTimeout(() => saveDraftNow(values), DRAFT_SAVE_DELAY_MS);
  }, [saveDraftNow]);
  const flushDraft = useCallback((values) => {
    if (draftTimerRef.current) { clearTimeout(draftTimerRef.current); draftTimerRef.current = null; }
    saveDraftNow(values);
  }, [saveDraftNow]);

  if (error && !missionDef && !entitled) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center px-4 text-ink-1">
        <UpgradePrompt what={t('mission.this')} />
      </div>
    );
  }
  if (error && !missionDef) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center px-4 text-ink-1">
        <EmptyState
          icon={error.toLowerCase().includes('unauth') ? Lock : SearchX}
          title={error.toLowerCase().includes('unauth') ? t('mission.signInStart') : t('mission.unavailable')}
          text={error}
          to="/labs"
          action={t('mission.backLabs')}
        />
      </div>
    );
  }
  if (!missionDef || !attempt || (!isDecisionMission && !session)) {
    return <div className="flex min-h-[100dvh] items-center justify-center text-ink-2">{t('mission.starting')}</div>;
  }
  if (!entitled) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center px-4 text-ink-1">
        <UpgradePrompt what={t('mission.this')} />
      </div>
    );
  }

  // Cypher sums up the mission and reads the objectives in order —
  // there is no objectives block on the page (Spencer, 2026-12-17).
  // The curated summary (with objectives) is pre-rendered audio; it
  // must reach MissionBrief or it falls back to the joined brief
  // lines, which have no static audio and play silent.
  const missionForBrief = {
    callsign,
    brief: briefLines,
    summary: hasMission(labId) ? getMission({ id: labId }, lang).summary : summaryWithObjectives(briefLines.join(' '), objectives.map((o) => ({ label: objectiveLabel(o, lang) })), lang),
  };
  const done = attempt.status === 'COMPLETED' || !!debrief;
  const labObjectiveIds = LAB_OBJECTIVE_IDS_BY_LAB[labId] || [];
  const labObjectives = objectives.filter((o) => labObjectiveIds.includes(o.id));
  const labLike = {
    id: labId,
    objectives: labObjectives.map((o) => ({ id: o.id, label: objectiveLabel(o, lang) })),
  };
  // Lab objectives as the definition serves them (with hints) for the
  // terminal workspace's attestation list; pass/fail comes from the last
  // lab validation (see MissionLabObjectives).
  const labDefObjectives = (missionDef?.objectives || []).filter((o) => labObjectiveIds.includes(o.id));
  const results = isDecisionMission
    ? objectives.map((o) => ({ objective_id: o.id, passed: o.passed }))
    : (session?.validation_results || []);
  // The dossier's beats + intel come from the frontend mission framing for
  // this lab. The flood mission's intel is the reported flooder, which lives
  // in the ATTEMPT findings, not the lab session's — so the dossier reads
  // the two merged.
  const missionForDossier = getMission({ id: labId }, lang) || { callsign, brief: briefLines, beats: {}, intelKeys: ['flags'] };
  const dossierFindings = isSocMission
    ? session.findings
    : { ...(session?.findings || {}), flood: missionFindings?.flood };
  if (isDecisionMission) {
    labLike.objectives = objectives.map((o) => ({ id: o.id, label: objectiveLabel(o, lang) }));
  }

  return (
    <div className="min-h-[100dvh] text-ink-1">
      {showClosing && (
        <SocClosing
          turns={closingTurns(title, nextMission?.title, isDecisionMission ? missionDef.debrief_win : getMission({ id: labId }, lang)?.closingExplain, lang)}
          nextMission={nextMission}
          onReview={() => setShowClosing(false)}
        />
      )}
      <header className="relative z-30 px-3 pt-3 sm:sticky sm:top-safe sm:px-6 sm:pt-5">
        <div className="glass-1 nav-solid mx-auto flex max-w-6xl flex-wrap items-center gap-2 rounded-card px-3 py-2 sm:px-4 lg:max-w-[110rem]">
          <ShieldCheck size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate text-body font-semibold">{callsign} — {title}</span>
          {typeof missionDef.xp === 'number' && (
            <span className="shrink-0 text-caption font-semibold text-ink-2">{missionDef.xp} XP</span>
          )}
          <Button size="sm" variant="secondary" icon={Play} to={`/missions/${missionId}?replay=1`} onClick={() => unlockVoiceAudio()}>{t('mission.replay')}</Button>
          {!isDecisionMission && (
            <Button size="sm" variant="ghost" icon={RotateCcw} onClick={reset} disabled={busy}>{t('mission.reset')}</Button>
          )}
          <Button size="sm" variant="secondary" to={lessonId ? `/academy/lessons/${lessonId}` : '/labs'}>{t('mission.lesson')}</Button>
          <Button size="sm" variant="secondary" to="/labs">{t('mission.exit')}</Button>
        </div>
      </header>

      {/* Approved redesign (Spencer, 2026-12-17, from the mockups):
          mobile order is story topology first, then the terminal, then
          objectives — terminal before objectives, always. Desktop is
          three columns: story/topology left, terminal centre,
          objectives + vector Cypher right; firewall/ACL and packet
          analysis sit under the terminal, traffic under the topology,
          the report under the objectives. Vector Cypher is the only
          character on this page (Sentinel/Patch stay in the SOC-room
          briefing intro). Generic over every mission: the SOC mission
          gets the topology + firewall, terminal missions get the
          evidence story + packet analysis in the same slots. */}
      <main className="mx-auto grid max-w-6xl items-start gap-4 px-3 py-4 sm:px-6 lg:max-w-[110rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_minmax(0,4fr)]">
        {/* 1 — Story first: the topology follows the incident (or, for
            terminal missions, the evidence), with the transmission and
            sound controls under it. */}
        <section className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1" aria-label={t('mission.story')}>
          {isSocMission && (
          <Card level={2}>
            <h2 className="text-heading text-ink-1">{t('mission.topologyInspectTitle')}</h2>
            <p className="mt-1 text-small text-ink-2">{t('mission.topologyInspectBody')}</p>
            <div className="mt-4">
              <MissionTopology
                devices={MISSION_TOPOLOGY_DEVICES}
                inspected={inspected}
                onInspect={onInspect}
                guestBlocked={passed('guest-blocked') ? true : null}
                trustedAllowed={passed('trusted-allowed') ? true : null}
                activeDevice={null}
              />
            </div>
          </Card>
          )}
          {isFloodMission && (
          <Card level={2}>
            <h2 className="text-heading text-ink-1">{t('mission.topologyIncidentTitle')}</h2>
            <div className="mt-4"><MissionStory title={title} beats={['topology.beat.flood.1', 'topology.beat.flood.2', 'topology.beat.flood.3']} /></div>
          </Card>
          )}
          {isFloodMission && (
          <Card level={2} className="mission-console">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <TerminalSquare size={18} className="text-terminal-bright" aria-hidden="true" />
              <h2 className="font-mono text-heading text-terminal-bright">{t('mission.evidenceTitle')}</h2>
              <span className="hidden text-caption text-terminal-muted sm:inline">{t('mission.evidenceFlood')}</span>
            </div>
            <p className="text-small leading-relaxed text-terminal-muted">{t('mission.evidenceBody')}</p>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-black/10 bg-terminal-bg p-3 font-mono text-[12px] leading-relaxed text-terminal-text">
{`tshark -r flood.pcap -q -z io,phs
tshark -r flood.pcap -T fields -e ip.src | sort | uniq -c | sort -n`}
            </pre>
          </Card>
          )}
          <MissionBrief mission={missionForBrief} voice={cypherVoice} voiceRef={cypherVoiceRef} />
        </section>

        {/* 2 — Terminal before objectives (mobile and desktop centre);
            decision-board missions get the evidence/decision board in
            the same slot — there is no lab terminal to run. */}
        {isDecisionMission ? (
          <section className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2" aria-label={t('mission.boardDecisionsTitle')}>
            <DecisionBoard
              board={missionDef.board}
              evidenceInspected={missionFindings?.evidence_inspected || []}
              decisions={missionFindings?.decisions || {}}
              objectives={objectives}
              onInspectEvidence={inspectEvidence}
              onMakeDecision={makeDecision}
              busy={busy || done}
              language={missionDef.language || 'en'}
              translationsPending={missionDef.translations_pending || []}
            />
          </section>
        ) : (
        <section className="min-w-0 lg:col-start-2 lg:row-start-1" aria-label={t('mission.consoleAria')}>
          <Card level={2} className="mission-console">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <TerminalSquare size={18} className="text-terminal-bright" aria-hidden="true" />
              <h2 className="font-mono text-heading text-terminal-bright">{t('mission.consoleTitle')}</h2>
              <span className="hidden text-caption text-terminal-muted sm:inline">{t('mission.consoleHint')}</span>
            </div>
            <div className="crt crt-flicker overflow-hidden rounded-xl">
              {/* Command errors show inline in the terminal (red line)
                  and ONLY there — never the page-level banner. */}
              <LabTerminal
                ref={termRef}
                sessionId={session.id}
                runner={runner}
                banner={isSocMission
                  ? [t('mission.bannerTitle'), t('mission.bannerUplink'), t('mission.bannerRouting', { target: 'R1' }), t('mission.bannerObjectivesCallsign', { total, callsign }), t('mission.bannerRun'), t('mission.bannerHelp'), '']
                  : [t('mission.bannerTitle'), t('mission.bannerWorkstation'), t('mission.bannerObjectivesCallsign', { total, callsign }), t('mission.bannerCapture'), t('mission.bannerRun'), t('mission.bannerHelp'), '']}
                prompt={isSocMission ? 'R1# ' : 'analyst@analyst-ws:~$ '}
                disabled={session.status === 'EXPIRED'}
                onSession={setSession}
              />
            </div>
          </Card>
        </section>
        )}

        {/* 3 — Hands-on tools under the terminal: the ACL visual +
            firewall console (SOC), or packet analysis attestation. */}
        <section className="min-w-0 lg:col-start-2 lg:row-start-2" aria-label={t('mission.toolsAria')}>
          {isSocMission && (
          <Card level={2}>
            <h2 className="text-heading text-ink-1">{t('mission.firewallTitle')}</h2>
            <p className="mt-1 text-small text-ink-2">{t('mission.firewallBody')}</p>
            <div className="mt-4">
              <FirewallConsole
                rules={config}
                onExec={handleFirewallExec}
                onReset={reset}
                onInspectFirewall={onInspectFirewall}
                busy={busy}
                disabled={session.status === 'EXPIRED'}
              />
            </div>
          </Card>
          )}
          {isFloodMission && (
            <Card level={2}>
              <h2 className="text-heading text-ink-1">{t('mission.packetAnalysis')}</h2>
              <p className="mt-1 text-small text-ink-2">{t('mission.packetBody')}</p>
              <div className="mt-4">
                <MissionLabObjectives
                  objectives={labDefObjectives}
                  results={results}
                  onAttest={attestLabObjective}
                  busy={busy}
                />
              </div>
            </Card>
          )}
        </section>

        {/* 5 — Traffic test under the topology (SOC only). */}
        {isSocMission && (
        <section className="min-w-0 lg:col-start-1 lg:row-start-2" aria-label={t('mission.trafficTitle')}>
          <Card level={2}>
            <h2 className="text-heading text-ink-1">{t('mission.trafficTitle')}</h2>
            <p className="mt-1 text-small text-ink-2">{t('mission.trafficBody')}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={() => pingTest('GUEST')} loading={trafficBusy} disabled={trafficBusy || session.status === 'EXPIRED'}>
                {t('mission.pingFrom', { host: 'GUEST' })}
              </Button>
              <Button size="sm" variant="secondary" onClick={() => pingTest('PC1')} loading={trafficBusy} disabled={trafficBusy || session.status === 'EXPIRED'}>
                {t('mission.pingFrom', { host: 'PC1' })}
              </Button>
            </div>
            {traffic && (
              <pre className="mt-3 max-h-40 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-black/10 bg-terminal-bg p-3 font-mono text-[12px] leading-relaxed text-terminal-text">
                {`${t('mission.pingOutputFrom', { host: traffic.host })}\n${traffic.output}`}
              </pre>
            )}
          </Card>
        </section>
        )}

        {/* 6 — Report cluster under the objectives. */}
        <section className="flex min-w-0 flex-col gap-4 lg:col-start-3 lg:row-start-2" aria-label={t('mission.reportAria')}>
          {isFloodMission && !done && (
            <Card level={2}>
              <h2 className="text-heading text-ink-1">{t('mission.reportFlooderTitle')}</h2>
              <p className="mt-1 text-small text-ink-2">{t('mission.reportFlooderBody')}</p>
              <div className="mt-4">
                <FloodReportForm
                  initial={missionFindings?.flood || {}}
                  feedback={objectives.find((o) => o.id === 'flood-source')?.message || ''}
                  reported={passed('flood-source')}
                  onSubmit={reportFlooder}
                  busy={busy}
                  disabled={session.status === 'EXPIRED'}
                />
              </div>
            </Card>
          )}

          {!done && (
            <Card level={2} className="flex flex-col">
              <h2 className="text-heading text-ink-1">{t('mission.incidentReportTitle')}</h2>
              <p className="mt-1 text-small text-ink-2">{t('mission.incidentReportBody')}</p>
              <div className="mt-4 flex flex-1 flex-col">
                <IncidentReportForm
                  initial={reportDraftInitial}
                  onSubmit={submitReport}
                  onDraftChange={handleDraftChange}
                  onDraftBlur={flushDraft}
                  canSubmit={canSubmitReport}
                  busy={busy}
                  disabled={session?.status === 'EXPIRED'}
                  serverError={reportError}
                  {...(isDecisionMission ? {
                    gateHint: t('mission.decisionGateHint'),
                    gateSuffix: t('mission.decisionGateSuffix'),
                    placeholders: {
                      summary: t('mission.decisionPlaceholderWhat'),
                      root_cause: t('mission.decisionPlaceholderCause'),
                      fix: t('mission.decisionPlaceholderFix'),
                    },
                  } : isFloodMission ? {
                    gateHint: t('mission.floodGateHint'),
                    placeholders: {
                      summary: t('mission.floodPlaceholderWhat'),
                      root_cause: t('mission.floodPlaceholderCause'),
                      fix: t('mission.floodPlaceholderFix'),
                    },
                  } : {})}
                />
              </div>
              {reportSubmitted && (
                <div className="mt-4">
                  <p className="flex items-center gap-2 text-body font-semibold text-success">
                    <Check size={18} aria-hidden="true" /> {t('mission.reportFiled')}
                  </p>
                  <Button size="lg" icon={ShieldCheck} onClick={completeMission} loading={busy} className="mt-3 w-full">
                    {t('mission.completeButton')}
                  </Button>
                </div>
              )}
            </Card>
          )}
        </section>

        {/* Bottom row: outcome cards, full width. */}
        <div className="space-y-4 lg:col-span-3 lg:row-start-3">
          {done && debrief && (
            <Card level={2} className="border-success/30">
              <p className="flex items-center gap-2 text-body font-semibold text-success">
                <Check size={18} aria-hidden="true" /> {t('mission.completeOutcome')}
              </p>
              <p className="mt-2 text-body text-ink-1">
                {t('common.score', { score: debrief.score })}
                {typeof debrief.xp_awarded === 'number' && <> · {t('mission.xpAwarded', { xp: debrief.xp_awarded })}</>}
              </p>
              {debrief.debrief && <p className="mt-2 whitespace-pre-wrap text-body text-ink-2">{debrief.debrief}</p>}
            </Card>
          )}
          {done && (
            <MissionDossier lab={labLike} mission={missionForDossier} results={results} findings={dossierFindings} />
          )}
          {session?.status === 'EXPIRED' && (
            <Card level={2}>
              <p className="text-body font-semibold text-warning">{t('mission.sessionExpired')}</p>
            </Card>
          )}
          {error && (
            <Card level={2}>
              <p className="flex items-center gap-2 text-body text-danger"><X size={18} aria-hidden="true" /> {error}</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
