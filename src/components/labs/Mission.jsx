import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { beatFor, intelFrom } from '@/data/missions';
import CypherFace from '@/components/academy/tutor/CypherFace';
import { hasVoiceGesture, useCypherVoice } from '@/api/voice';

// Phase 2 of the game layer (docs/GAME_LAB_DESIGN.md): story framing over the
// real lab. MissionBrief types out the briefing; MissionDossier is the
// completion screen. Both are pure presentation — they read the same results
// and findings the plain workspace uses, and change nothing about the lab.

/** Cypher reads the transmission (Spencer, 2026-12-17): the old
 *  terminal-style "// INCOMING TRANSMISSION" block looked like the
 *  Mission Console and confused the page, so it is gone. In its place
 *  is the exact Ask Cypher head (CypherFace, talking mouth driven by
 *  the voice level) reading the exact brief lines, one at a time, in
 *  Cypher's voice — pre-registered static audio where a Cypher line
 *  exists, the backend Cypher voice otherwise (useCypherVoice picks).
 *  Lines show verbatim as subtitles, current line highlighted.
 *  Autoplays only when a tap already unlocked audio in this tab
 *  (iOS); otherwise one tap on Play. Pause/resume/replay included. */
export function MissionBrief({ mission, voice, voiceRef }) {
  const ownRef = useRef({ talking: false, level: 0 });
  const ownVoice = useCypherVoice(voiceRef || ownRef);
  const v = voice || ownVoice;
  const vRef = useRef(v);
  vRef.current = v;
  const lines = (mission?.brief || []).filter(Boolean);
  const [idx, setIdx] = useState(-1);
  const [reading, setReading] = useState(false);
  const tokenRef = useRef(0);
  const autoRef = useRef(false);

  const waitForLineEnd = useCallback(async (token) => {
    // play() resolves when playback starts; wait for it to finish.
    // Paused / needs-gesture holds the line open, never skips it.
    for (;;) {
      if (tokenRef.current !== token) return false;
      const cur = vRef.current;
      if (!cur.playing && !cur.loading && !cur.paused && !cur.needsGesture) return true;
      await new Promise((r) => setTimeout(r, 200));
    }
  }, []);

  const readFrom = useCallback(async (start) => {
    const token = ++tokenRef.current;
    setReading(true);
    for (let i = start; i < lines.length; i += 1) {
      if (tokenRef.current !== token) return;
      setIdx(i);
      await vRef.current.play(lines[i], 'cypher', 'briefing');
      if (!(await waitForLineEnd(token))) return;
    }
    if (tokenRef.current === token) { setIdx(-1); setReading(false); }
  }, [lines, waitForLineEnd]);

  // Autoplay when the entry tap already unlocked audio; a direct
  // load/refresh has no gesture, so iOS would refuse — wait for Play.
  useEffect(() => {
    if (autoRef.current || !lines.length) return;
    autoRef.current = true;
    if (hasVoiceGesture()) readFrom(0);
  }, [lines.length, readFrom]);

  useEffect(() => () => { tokenRef.current += 1; }, []);

  if (!mission) return null;
  const talking = v.playing && !v.paused;
  return (
    <div className="rounded-card border border-black/10 bg-white p-4" data-cypher-transmission="true">
      <div className="flex items-start gap-4">
        <CypherFace emotion="happy" talking={talking} levelRef={voiceRef || ownRef} className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" />
        <div className="min-w-0 flex-1">
          <p className="text-caption font-semibold tracking-[0.18em] text-ink-2">CYPHER</p>
          <h2 className="text-heading font-bold text-ink-1">{mission.callsign}</h2>
          <p className="mt-1 text-small text-ink-2">
            {v.needsGesture ? 'Tap to hear Cypher read the transmission.'
              : talking ? 'Cypher is reading the transmission…'
              : v.paused ? 'Paused.'
              : reading ? 'One moment…'
              : 'Cypher will read the transmission to you.'}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {v.paused ? (
              <button type="button" onClick={() => v.resume()} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink-1 px-4 text-small font-semibold text-white">
                <Play size={15} /> Resume
              </button>
            ) : talking || reading ? (
              <button type="button" onClick={() => v.pause()} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink-1 px-4 text-small font-semibold text-white">
                <Pause size={15} /> Pause
              </button>
            ) : (
              <button type="button" onClick={() => { v.unlock?.(); readFrom(0); }} disabled={!lines.length} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink-1 px-4 text-small font-semibold text-white disabled:opacity-50">
                <Play size={15} /> Hear Cypher
              </button>
            )}
            <button type="button" onClick={() => { v.unlock?.(); v.stop(); readFrom(0); }} disabled={!lines.length} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-black/15 px-4 text-small font-semibold text-ink-1 disabled:opacity-50">
              <RotateCcw size={15} /> Replay
            </button>
            <button type="button" onClick={() => v.setMuted(!v.muted)} aria-pressed={v.muted} aria-label={v.muted ? 'Unmute Cypher' : 'Mute Cypher'} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-black/15 px-4 text-small font-semibold text-ink-1">
              {v.muted ? <VolumeX size={15} /> : <Volume2 size={15} />} {v.muted ? 'Muted' : 'Sound on'}
            </button>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2" aria-live="polite" aria-label="Transmission subtitles">
        {lines.map((line, i) => (
          <p key={i} aria-current={i === idx ? 'true' : undefined}
            className={`rounded-xl px-3 py-2 text-body leading-relaxed ${i === idx ? 'bg-sky-500/10 font-semibold text-ink-1' : 'text-ink-2'}`}>
            {line}
          </p>
        ))}
      </div>
      {v.error && <p className="mt-2 text-small text-danger">{v.error}</p>}
    </div>
  );
}

/** Completion dossier: every objective as a cleared beat + recovered intel. */
export function MissionDossier({ lab, mission, results = [], findings }) {
  const passed = (id) => results.some((r) => r.objective_id === id && r.passed);
  const intel = intelFrom(mission, findings);
  return (
    <div className="mission-console">
      <div className="crt rounded-card border border-terminal-border bg-terminal-bg p-5 font-mono">
        <div className="text-caption font-semibold tracking-[0.2em] text-terminal-muted">// MISSION REPORT</div>
        <div className="mt-1 text-heading font-bold text-terminal-bright">{mission.callsign} — COMPLETE</div>

        <ol className="mt-4 space-y-1.5">
          {(lab.objectives || []).map((o) => (
            <li key={o.id} className="flex items-center gap-2 text-small text-terminal-text">
              <Check size={14} className="shrink-0 text-terminal-bright" aria-hidden="true" />
              <span className={passed(o.id) ? '' : 'opacity-60'}>{beatFor(mission, o)}</span>
            </li>
          ))}
        </ol>

        {intel.length > 0 && (
          <div className="mt-5">
            <div className="text-caption font-semibold tracking-[0.2em] text-terminal-muted">// INTEL EXFILTRATED</div>
            <ul className="mt-2 space-y-1">
              {intel.map((it, i) => (
                <li key={i} className="flex flex-wrap items-baseline gap-2 text-small">
                  <span className="text-terminal-muted">{it.label}:</span>
                  <span className="break-all font-bold text-terminal-bright">{it.value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
