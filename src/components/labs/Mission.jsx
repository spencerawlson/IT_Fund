import React, { useCallback, useEffect, useRef } from 'react';
import { Check, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { beatFor, intelFrom } from '@/data/missions';
import CypherFace from '@/components/academy/tutor/CypherFace';
import { hasVoiceGesture, subscribeVoiceUnlock, useCypherVoice } from '@/api/voice';
import { useLanguage } from '@/i18n/LanguageContext';

// Phase 2 of the game layer (docs/GAME_LAB_DESIGN.md): story framing over the
// real lab. MissionBrief types out the briefing; MissionDossier is the
// completion screen. Both are pure presentation — they read the same results
// and findings the plain workspace uses, and change nothing about the lab.

/** Just Cypher's head (Spencer, 2026-12-17): no visible text at all —
 *  no title, no subtitles, no button labels. Cypher sums up the whole
 *  mission in his own voice (scripted per-mission summary, pre-rendered
 *  Helio audio via the briefing manifest; backend Cypher voice for
 *  generated missions). Icon-only controls: play/pause, replay, mute.
 *  Autoplays only when a tap already unlocked audio in this tab (iOS);
 *  otherwise one tap on the play icon. */
export function MissionBrief({ mission, voice, voiceRef }) {
  const { t, lang } = useLanguage();
  const ownRef = useRef({ talking: false, level: 0 });
  const ownVoice = useCypherVoice(voiceRef || ownRef);
  const v = voice || ownVoice;
  const summary = mission?.summary || (mission?.brief || []).filter(Boolean).join(' ');
  const autoRef = useRef(false);
  const musicRef = useRef(null);
  // Midnight Protocol loop under the mission (Spencer supplied the
  // track for lesson videos; no mission music existed before).
  // Separate HTMLAudioElement (iOS media playback, ignores silent
  // switch), ducked while Cypher talks, tied to the same mute.
  // Spencer 2026-12-17: too loud — the MP3 itself is attenuated
  // -12 dB (iOS ignores element.volume, so constants alone would
  // not quieten his iPhone) and the constants are lowered too.
  const startMusic = useCallback(() => {
    try {
      if (!musicRef.current) {
        const el = new Audio('/audio/midnight-protocol.mp3');
        el.loop = true; el.preload = 'auto'; el.playsInline = true;
        el.setAttribute?.('playsinline', '');
        musicRef.current = el;
      }
      const el = musicRef.current;
      el.muted = !!v.muted;
      el.volume = v.playing && !v.paused ? 0.04 : 0.10;
      if (el.paused) el.play()?.catch?.(() => {});
    } catch { /* music is garnish; never break the mission */ }
  }, [v.muted, v.playing, v.paused]);
  const play = useCallback(() => { if (summary) v.play(summary, 'cypher', 'briefing', lang); startMusic(); }, [summary, v, startMusic, lang]);
  useEffect(() => { // duck / mute live
    const el = musicRef.current; if (!el) return;
    el.muted = !!v.muted;
    el.volume = v.playing && !v.paused ? 0.04 : 0.10;
  }, [v.muted, v.playing, v.paused]);
  useEffect(() => { // start on first tap anywhere if autoplay was refused
    if (typeof document === 'undefined') return undefined;
    if (hasVoiceGesture()) startMusic();
    const onTap = () => startMusic();
    document.addEventListener('pointerdown', onTap, true);
    return () => { document.removeEventListener('pointerdown', onTap, true); musicRef.current?.pause?.(); };
  }, []);

  useEffect(() => {
    if (!summary) return undefined;
    const tryAuto = () => {
      if (autoRef.current || !hasVoiceGesture()) return;
      autoRef.current = true;
      play();
    };
    tryAuto();
    // Direct load / refresh: no gesture yet, so autoplay would be
    // refused. The first tap anywhere unlocks audio — start then.
    return subscribeVoiceUnlock(tryAuto);
  }, [summary, play]);

  if (!mission) return null;
  const talking = v.playing && !v.paused;
  const btn = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-ink-1';
  return (
    <div className="rounded-card border border-black/10 bg-white p-4" data-cypher-summary="true">
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          aria-label={talking ? t('mission.pauseCypher') : t('mission.hearSumUp')}
          onClick={() => {
            // Tapping the head plays the summary synchronously inside
            // the gesture — the one path iOS always allows, primed or
            // not. A tap that asks to hear him also unmutes a persisted
            // mute. Tapping while he talks pauses.
            if (talking) { v.pause(); return; }
            if (v.paused) { v.resume(); return; }
            if (v.muted) v.setMuted(false);
            v.unlock?.();
            play();
          }}
          disabled={!summary}
          className="rounded-full disabled:opacity-50"
        >
          <CypherFace emotion="happy" talking={talking} levelRef={voiceRef || ownRef} className="h-28 w-28 sm:h-32 sm:w-32" />
        </button>
        <div className="flex items-center gap-2">
          {v.paused ? (
            <button type="button" aria-label={t('mission.resumeCypher')} onClick={() => v.resume()} className={`${btn} bg-ink-1 text-white border-transparent`}><Play size={18} /></button>
          ) : talking || v.loading ? (
            <button type="button" aria-label={t('mission.pauseCypher')} onClick={() => v.pause()} className={`${btn} bg-ink-1 text-white border-transparent`}><Pause size={18} /></button>
          ) : (
            <button type="button" aria-label={t('mission.hearSumUp')} onClick={() => { if (v.muted) v.setMuted(false); v.unlock?.(); play(); }} disabled={!summary} className={`${btn} bg-ink-1 text-white border-transparent disabled:opacity-50`}><Play size={18} /></button>
          )}
          <button type="button" aria-label={t('mission.replayCypher')} onClick={() => { v.unlock?.(); v.stop(); play(); }} disabled={!summary} className={`${btn} disabled:opacity-50`}><RotateCcw size={18} /></button>
          <button type="button" aria-label={v.muted ? t('mission.unmuteCypher') : t('mission.muteCypher')} aria-pressed={v.muted} onClick={() => v.setMuted(!v.muted)} className={btn}>{v.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
        </div>
      </div>
    </div>
  );
}

/** Completion dossier: every objective as a cleared beat + recovered intel. */
export function MissionDossier({ lab, mission, results = [], findings }) {
  const { t } = useLanguage();
  const passed = (id) => results.some((r) => r.objective_id === id && r.passed);
  const intel = intelFrom(mission, findings);
  return (
    <div className="mission-console">
      <div className="crt rounded-card border border-terminal-border bg-terminal-bg p-5 font-mono">
        <div className="text-caption font-semibold tracking-[0.2em] text-terminal-muted">{t('mission.reportEyebrow')}</div>
        <div className="mt-1 text-heading font-bold text-terminal-bright">{t('mission.completeSuffix', { callsign: mission.callsign })}</div>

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
            <div className="text-caption font-semibold tracking-[0.2em] text-terminal-muted">{t('mission.intelEyebrow')}</div>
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
