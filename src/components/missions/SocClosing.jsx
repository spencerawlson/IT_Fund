import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ClipboardList, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui-glass';
import { useCypherVoice, unlockVoiceAudio } from '@/api/voice';
import { useLanguage } from '@/i18n/LanguageContext';

// The SOC room is three.js: it loads only when a mission is completed, never
// while the learner works the terminal.
const MissionSocScene = React.lazy(() => import('@/components/three/MissionSocScene'));

const NO_DEVICES = [];
const OPEN_S = 1.8; // establishing shot before the first line
const TURN_CAP_S = 30; // a stalled voice never hangs the scene
const EXPLAIN_CAP_S = 90; // a long spoken explanation
// When the scene ends the learner is taken to the interactive labs on their
// own (Spencer, 2026-11-18), after a short countdown on the end card.
export const LABS_REDIRECT_S = 6;

/**
 * The mission closing scene (Spencer, 2026-11-18): as soon as a mission is
 * completed the SOC room comes back over the terminal, the three robots
 * congratulate the learner in turn (each in his own room, camera on his
 * face), and Cypher announces the next mission. Then an end card that takes
 * the learner to the interactive labs by itself after LABS_REDIRECT_S, unless
 * they start the next mission or choose to review their results (closes this
 * layer, revealing the debrief and dossier on the terminal page).
 *
 * `turns` is closingTurns(...) from src/data/missions.js; `nextMission` is
 * { id, title } or null when this was the last one. The explain turn's
 * text is the mission's scripted closingExplain, pre-rendered in
 * Cypher's voice — no tutor text and no backend voice, whose text-only
 * fallback left the script on screen silent (Spencer, 2026-12-17).
 * No captions (Spencer, 2026-12-17): voices only.
 */
export default function SocClosing({ turns, nextMission, onReview, background = '#F8F7FF' }) {
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const voiceRef = useRef({ talking: false, level: 0 });
  const voice = useCypherVoice(voiceRef);
  const speakerRef = useRef('wide');
  const [idx, setIdx] = useState(-1); // -1: establishing shot
  const [ended, setEnded] = useState(false);
  const spokenRef = useRef(-1);
  // Turn actually seen playing + last play args, for the tap gate:
  // a turn that never played (suspended context, fetch failure)
  // must hold for a tap, never advance unheard (2026-12-16).
  const sawPlayingRef = useRef(-1);
  const lastPlayRef = useRef(null);
  const capRef = useRef(null);
  const playRef = useRef(null);
  playRef.current = voice.play;
  const stopRef = useRef(null);
  stopRef.current = voice.stop;

  useEffect(() => {
    let live = true;
    const t = setTimeout(() => setIdx(0), OPEN_S * 1000);
    return () => { live = false; clearTimeout(t); stopRef.current?.(); };
  }, []);

  useEffect(() => {
    if (idx < 0 || ended) return undefined;
    if (idx >= turns.length) {
      speakerRef.current = 'wide';
      setEnded(true);
      return undefined;
    }
    const turn = turns[idx];
    speakerRef.current = turn.speaker;
    if (spokenRef.current !== idx) {
      let text = turn.text;
      let purpose = 'briefing'; // short scripted lines may use the reserve
      // Explain turn: scripted closingExplain text, pre-rendered static
      // audio via the briefing manifest — purpose 'briefing' routes it
      // through the primed <audio> element and holds for a tap instead
      // of silent-advancing if playback is refused.
      spokenRef.current = idx;
      sawPlayingRef.current = -1;
      lastPlayRef.current = { text, character: turn.speaker, purpose, lang };
      playRef.current?.(text, turn.speaker, purpose, lang);
      if (capRef.current) clearTimeout(capRef.current);
      capRef.current = setTimeout(() => setIdx((i) => i + 1), (turn.explain ? EXPLAIN_CAP_S : TURN_CAP_S) * 1000);
      return undefined;
    }
    if (voice.playing) sawPlayingRef.current = idx;
    if (!voice.loading && !voice.playing && !voice.needsGesture && sawPlayingRef.current === idx) {
      const t = setTimeout(() => setIdx((i) => i + 1), 400);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [idx, ended, turns, lang, voice.loading, voice.playing, voice.needsGesture]);

  // Held for a tap: the safety cap must not advance the turn either.
  useEffect(() => {
    if (voice.needsGesture && capRef.current) {
      clearTimeout(capRef.current);
      capRef.current = null;
    }
  }, [voice.needsGesture]);

  const hearTurn = () => {
    voice.unlock();
    voice.setMuted(false);
    const last = lastPlayRef.current;
    if (!last) return;
    sawPlayingRef.current = -1;
    playRef.current?.(last.text, last.character, last.purpose, last.lang);
    if (capRef.current) clearTimeout(capRef.current);
    capRef.current = setTimeout(() => setIdx((i) => i + 1), (turns[idx]?.explain ? EXPLAIN_CAP_S : TURN_CAP_S) * 1000);
  };

  useEffect(() => () => { if (capRef.current) clearTimeout(capRef.current); }, [idx]);

  // End of the scene: count down, then the interactive labs. "Review my
  // results" stops the countdown (the learner stays with their results).
  const [countdown, setCountdown] = useState(null);
  useEffect(() => {
    if (!ended) return undefined;
    setCountdown(LABS_REDIRECT_S);
    const tick = setInterval(() => setCountdown((n) => (n === null ? null : Math.max(0, n - 1))), 1000);
    return () => clearInterval(tick);
  }, [ended]);
  useEffect(() => {
    if (countdown === 0) navigate('/labs');
  }, [countdown, navigate]);
  const review = () => {
    setCountdown(null);
    onReview?.();
  };

  const finish = () => {
    stopRef.current?.();
    speakerRef.current = 'wide';
    setEnded(true);
  };


  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black text-ink-1" role="dialog" aria-modal="true" aria-label={t('mission.complete')}>
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-full w-full portrait:h-auto portrait:aspect-square">
          <React.Suspense fallback={<div className="flex h-full items-center justify-center text-white/70">{t('mission.loadingSoc')}</div>}>
            <MissionSocScene
              devices={NO_DEVICES}
              incidentActive={false}
              contained
              onRendererFailed={finish}
              background={background}
              cypherVoiceRef={voiceRef}
              speakerRef={speakerRef}
            />
          </React.Suspense>
        </div>
      </div>
      {!ended && (
        <button type="button" onClick={finish} className="absolute right-4 top-4 z-30 rounded-control border border-white/20 bg-black/60 px-2.5 py-1 text-caption font-semibold text-white">
          {t('common.skip')}
        </button>
      )}
      {voice.needsGesture && !ended && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70">
          <button type="button" onClick={hearTurn} className="rounded-control bg-white px-5 py-3 font-semibold text-black">
            {t('mission.tapHearDebrief')}
          </button>
        </div>
      )}
      {ended && (
        <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-6 pt-10 sm:pb-10" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0))' }}>
          <div className="mx-auto max-w-xl rounded-card bg-white/95 p-5 text-center shadow-xl sm:p-6">
            <p className="text-title font-semibold text-ink-1">{t('mission.completeWellDone')}</p>
            <p className="mt-1 text-body text-ink-2">
              {nextMission ? t('mission.nextUp', { title: nextMission.title }) : t('mission.moreComing')}
            </p>
            {countdown !== null && (
              <p className="mt-2 text-small text-ink-2" aria-live="polite">{t('mission.takingToLabs', { countdown })}</p>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {nextMission && (
                <Button to={`/missions/${nextMission.id}`} size="lg" iconAfter={ArrowRight} onClick={() => unlockVoiceAudio()}>{t('mission.startNext')}</Button>
              )}
              <Button size="lg" variant="secondary" icon={ClipboardList} onClick={review}>{t('mission.reviewResults')}</Button>
              <Button to="/labs" size="lg" variant="ghost" icon={LayoutGrid}>{t('mission.goLabsNow')}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
