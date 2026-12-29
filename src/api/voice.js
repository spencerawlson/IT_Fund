// Client for the backend character-voice service (backend/voice.py).
// The ElevenLabs key and voice IDs never reach the browser: the client
// sends {character, text} and gets audio back (base64 MP3) or a text-only
// fallback ({audio_b64: null, fallback: true}). Long answers arrive as
// segments (audio_segments, one base64 MP3 per synthesis chunk, in order)
// and are played back to back; a short answer has one segment, and an
// older response shape with only audio_b64 is read as a single segment.
import React from 'react';
import { briefingAudioUrl } from '@/data/briefingAudio';
import {
  unlockVoiceAudio,
  isVoiceAudioUnlocked,
  hasVoiceGesture,
  subscribeVoiceUnlock,
  installVoiceUnlockListeners,
  ensureSharedVoiceContext,
  getSharedBriefingAudioElement,
  primeBriefingAudioElement,
  __resetSharedVoiceAudio,
} from './voiceUnlock';

// Re-exported so existing callers/tests keep importing the unlock
// API from voice.js; the implementation lives in voiceUnlock.js
// (small enough for main.jsx to install at boot).
export {
  unlockVoiceAudio,
  isVoiceAudioUnlocked,
  hasVoiceGesture,
  subscribeVoiceUnlock,
  installVoiceUnlockListeners,
  getSharedBriefingAudioElement,
  primeBriefingAudioElement,
  __resetSharedVoiceAudio,
};

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export async function fetchVoiceStatus() {
  try {
    const res = await fetch(`${API_BASE}/voice/status`, { credentials: 'include' }); // a school can keep voices off
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.includes('application/json')) {
      return { configured: false, characters: {} };
    }
    return res.json();
  } catch {
    // Status is best-effort: no backend, no network — voice is simply
    // unconfigured, and the UI falls back to text.
    return { configured: false, characters: {} };
  }
}

/**
 * Ask the backend to speak `text` as `character`. Resolves with the
 * envelope {character, text, audio_b64, audio_segments, mime, cached,
 * fallback, reason?}. audio_segments is the audio in order (one base64
 * MP3 per synthesis chunk); audio_b64 is the same audio concatenated
 * for single-file consumers. Throws a learner-friendly Error on
 * auth/paywall/rate-limit failures; a fallback envelope is NOT an error
 * — the caller shows the subtitles.
 */
// Display name for a character, for learner-facing messages ("Sign in to
// hear Sentinel speak."). Unknown characters fall back to a capitalized id.
function voiceDisplayName(character) {
  if (character === 'cypher') return 'Cypher';
  if (character === 'sentinel') return 'Sentinel';
  if (character === 'patch') return 'Patch';
  return String(character || 'cypher').charAt(0).toUpperCase() + String(character || 'cypher').slice(1);
}

// Hard deadline for one speak request. The backend bounds each
// provider attempt, but a wedged connection must never leave the
// panel on "Getting your explanation ready…" forever (2026-12-17
// live, EN/FR/ES): abort and surface the unavailable message.
export const SPEAK_TIMEOUT_MS = 55000;

export async function speakVoice({ character, text, purpose = 'lesson', lang = 'en' }) {
  const name = voiceDisplayName(character);
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), SPEAK_TIMEOUT_MS) : null;
  let res;
  try {
    res = await fetch(`${API_BASE}/voice/speak`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // session cookie: voice requires a signed-in learner
      body: JSON.stringify({ character, text, purpose, lang }),
      ...(controller ? { signal: controller.signal } : {}),
    });
  } catch (e) {
    if (e?.name === 'AbortError') throw new Error(`${name}’s voice took too long. Try again.`);
    throw e;
  } finally {
    if (timer) clearTimeout(timer);
  }
  if (!res.ok) {
    let detail = '';
    try {
      detail = (await res.json()).detail;
    } catch {
      // non-JSON error body
    }
    // Only validation errors (400/422) surface the server's detail: a 500's
    // detail can contain internal text (env var names, stack fragments) and
    // must never reach the learner. The voice endpoint is designed to
    // return a fallback envelope instead of a 500 for voice failures.
    const message =
      res.status === 401
        ? `Sign in to hear ${name} speak.`
        : res.status === 402
          ? 'Character voices need an active subscription.'
          : res.status === 429
            ? 'You’ve hit the voice limit for now. Try again a bit later.'
            : (res.status === 400 || res.status === 422) && typeof detail === 'string' && detail
              ? detail
              : `${name}’s voice isn’t available right now.`;
    throw new Error(message);
  }
  return res.json();
}

const MUTE_KEY = 'rtc-cypher-voice-muted';
const VOLUME_KEY = 'rtc-cypher-voice-volume';

// In-tab cache of {character, text} -> {envelope, audioBuffers}, so asking
// a character to repeat something already heard this visit (a lesson he already
// explained, "Hear again") never re-fetches or re-downloads: no request to
// /voice/speak at all, and no re-decoding once the AudioBuffers are cached.
// audioBuffers is one decoded buffer per segment, aligned with the
// envelope's segments. Module-level (not per-hook-instance) so it survives
// remounting the panel while navigating between lessons in the same tab.
// Capped and FIFO-evicted — this is a speed/bandwidth cache for the
// current visit, not meant to grow without bound; the backend's own disk
// cache is what makes a lesson "cached forever" across visits and restarts.
const MAX_CLIENT_VOICE_CACHE = 40;
const voiceCache = new Map();

function cacheVoice(key, value) {
  voiceCache.set(key, value);
  if (voiceCache.size > MAX_CLIENT_VOICE_CACHE) {
    voiceCache.delete(voiceCache.keys().next().value);
  }
}

// Test-only: the cache is a module singleton, so tests must reset it
// between cases (otherwise one test's cached text leaks into the next).
export function __clearVoiceCache() {
  voiceCache.clear();
}


// Warm the voice caches for `text` without playing anything: fetch the
// audio (the backend disk cache serves repeats) and decode it into the
// in-tab cache, so a later play() of the same text starts at once with no
// fetch and no decode. Used by the lesson panel's warm-up: when a lesson
// opens, the three preset answers are warmed in the background so tapping
// one plays immediately. Returns true when audio is cached, false when
// there is nothing to warm (fallback envelope, fetch failure, rate limit)
// — never throws, so warm-up can stop quietly. It does spend voice budget
// (the backend checks the rate limit before the cache), so callers warm
// only a lesson at a time, never the catalog.
export async function warmVoice(text, lang = 'en') {
  if (!text || !text.trim()) return false;
  if (typeof window === 'undefined') return false;
  const cacheKey = `cypher|${lang}|${text}`;
  const cached = voiceCache.get(cacheKey);
  if (cached?.audioBuffers?.length) return true;
  let envelope;
  try {
    envelope = await speakVoice({ character: 'cypher', text, lang });
  } catch {
    return false;
  }
  const segments = envelope.audio_segments && envelope.audio_segments.length
    ? envelope.audio_segments
    : (envelope.audio_b64 ? [envelope.audio_b64] : []);
  if (!segments.length) return false;
  cacheVoice(cacheKey, { envelope, audioBuffers: null });
  // Decode now (a suspended context decodes fine) so play() later finds
  // decoded buffers and starts at once. A fresh context per warm call,
  // closed afterwards — warm-ups run one at a time, so at most one is
  // ever open.
  let ctx = null;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const decoded = await Promise.all(segments.map(async (b64) => {
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      return ctx.decodeAudioData(bytes.buffer);
    }));
    const entry = voiceCache.get(cacheKey);
    if (entry) entry.audioBuffers = decoded;
    return true;
  } catch {
    return false;
  } finally {
    if (ctx) {
      try { await ctx.close(); } catch { /* ignore */ }
    }
  }
}

function readStored(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch {
    return fallback;
  }
}

/**
 * Cypher voice playback. `voiceRef` is a shared mutable ref
 * { talking, level } the 3D character reads every frame: while audio plays
 * the character talks (talk clip + audio-reactive head bob); when it stops
 * he goes back to idle. Mute + volume persist in localStorage.
 *
 * play(text, character = 'cypher') -> the spoken text (or '' on error):
 * fetches the audio and plays it through a Web Audio AudioBufferSourceNode,
 * feeding an analyser that drives voiceRef.level. The character is which
 * robot's voice reads it — the lesson panel and the debrief are Cypher-only
 * (they call play(text)), the mission briefing passes each turn's speaker
 * ('cypher' | 'sentinel' | 'patch') and the hook falls back to Cypher's
 * voice only when that character has none configured (the briefing decides
 * that from GET /voice/status; the hook itself just plays what it is asked). Playback goes through the Web Audio API
 * rather than an <audio> element on purpose: the speak fetch (ElevenLabs
 * synthesis) can take ~25s, long past the window browsers honor a click's
 * gesture for a cold `audio.play()` call (Safari/iOS always reject it;
 * Chrome does under stricter autoplay policies). An AudioContext resumed
 * synchronously at the top of play() — before that fetch — stays "unlocked"
 * for as long as it's open, so starting the real audio on it once the
 * fetch resolves needs no fresh gesture. A fallback envelope (no audio)
 * still returns the text — the caller shows it as text and Cypher talks
 * silently (text-only fallback).
 */
export function useCypherVoice(voiceRef) {
  const [muted, setMutedState] = React.useState(() => readStored(MUTE_KEY, '0') === '1');
  // Synchronous mirror: a tap that unmutes and plays in the same
  // handler must not read the stale muted closure and silent-timer.
  const mutedRef = React.useRef(muted);
  const [volume, setVolumeState] = React.useState(() => {
    const v = parseFloat(readStored(VOLUME_KEY, '0.9'));
    return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.9;
  });
  const [playing, setPlaying] = React.useState(false);
  // True only while playback is frozen by pause(): the audio stopped at
  // an exact spot (segment + offset) and resume() continues from there.
  // Distinct from playing=false after stop() or the natural end, where
  // the position is gone and the next play starts from the beginning.
  const [paused, setPaused] = React.useState(false);
  // True only while the speak fetch is in flight. Synthesis of a long
  // answer can take ~25 s, and until now the button gave no feedback in
  // that window — the silence read as "voice isn't available". While
  // loading, callers show "Loading voice…" and disable the button.
  const [loading, setLoading] = React.useState(false);
  // True when the most recent play() ended without audio — voice not
  // configured, muted, or errored — so callers show the text instead of
  // leaving the student with nothing to listen to.
  const [fallback, setFallback] = React.useState(false);
  const [needsGesture, setNeedsGesture] = React.useState(false);
  const [error, setError] = React.useState('');
  const [subtitle, setSubtitle] = React.useState('');
  const rafRef = React.useRef(null);
  const analyserRef = React.useRef(null);
  const audioCtxRef = React.useRef(null);
  const sourceNodeRef = React.useRef(null);
  const gainNodeRef = React.useRef(null);
  // Generation guard for the segment chain: stop() (and a new play(),
  // which calls stop() first) bumps it, so a segment's onended — or a
  // decode finishing after a stop — can never start audio for a play
  // that is no longer current.
  const playIdRef = React.useRef(0);
  const pauseRef = React.useRef(null); // { segmentIndex, offset } while paused
  const segmentRef = React.useRef({ index: 0, offset: 0, startedAt: 0 });
  const audioBuffersRef = React.useRef(null); // decoded buffers of the current play, for resume()
  const playSegmentRef = React.useRef(null); // playSegment of the current play (its closure)
  const bandsRef = React.useRef(null); // Float32Array(24) frequency bands, mutated in place
  const htmlAudioRef = React.useRef(null); // shared <audio> element while a scripted line plays
  const htmlAudioTickRef = React.useRef(null); // interval: fake mouth level + progress for <audio>
  const [progress, setProgress] = React.useState({ elapsed: 0, total: 0 });
  const progressTimerRef = React.useRef(null); // setInterval id ticking progress while playing
  const PROGRESS_TICK_MS = 250;

  // Playback position from the decoded buffers and the current segment
  // clock: total is the sum of the segment durations, elapsed is the
  // completed segments + the offset into the current one (+ the time
  // since it started, when given). Frozen at the paused spot, 0 after a
  // stop or the natural end. No audio (silent fallback) has no total —
  // callers show elapsed only, never a made-up total.
  const progressAt = React.useCallback((segmentIndex, offset, extra = 0) => {
    const bufs = audioBuffersRef.current;
    if (!bufs?.length) return { elapsed: 0, total: 0 };
    const dur = (b) => (Number.isFinite(b?.duration) ? b.duration : 0);
    const total = bufs.reduce((a, b) => a + dur(b), 0);
    let elapsed = 0;
    for (let i = 0; i < segmentIndex && i < bufs.length; i++) elapsed += dur(bufs[i]);
    elapsed += (offset || 0) + extra;
    return { elapsed: Math.round(Math.min(elapsed, total) * 10) / 10, total: Math.round(total * 10) / 10 };
  }, []);

  const computeProgress = React.useCallback(() => {
    const seg = segmentRef.current;
    const ctx = audioCtxRef.current;
    const extra = ctx ? Math.max(0, ctx.currentTime - seg.startedAt) : 0;
    return progressAt(seg.index, seg.offset, extra);
  }, [progressAt]);

  // Tick the position state while audio plays (rounded to 0.1 s, and
  // skipped when nothing changed, so the panel doesn't re-render 4x/s
  // for the same reading).
  const updateProgress = React.useCallback(() => {
    const next = computeProgress();
    setProgress((prev) => (prev.elapsed === next.elapsed && prev.total === next.total ? prev : next));
  }, [computeProgress]);

  const startProgressTick = React.useCallback(() => {
    if (progressTimerRef.current) return;
    updateProgress();
    progressTimerRef.current = setInterval(updateProgress, PROGRESS_TICK_MS);
  }, [updateProgress]);

  const stopProgressTick = React.useCallback(() => {
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
  }, []);

  const stopLevelLoop = React.useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (voiceRef) voiceRef.current = { talking: false, level: 0 };
  }, [voiceRef]);

  // The analyser loop: reads the frequency data every animation frame and
  // writes { talking, level, bands } into voiceRef for the face's mouth
  // and the panel's waveform. `bands` is 24 averaged frequency bands
  // (0..1), mutated in place on one shared Float32Array so readers always
  // see the latest snapshot without a re-render. A no-op when no analyser
  // is live, and never starts a second loop while one runs. If
  // requestAnimationFrame is unavailable (a non-browser environment) the
  // first sample still lands and the loop simply doesn't continue — the
  // mouth and waveform stay at that one reading instead of animating.
  const startLevelLoop = React.useCallback(() => {
    const analyser = analyserRef.current;
    if (!analyser || rafRef.current) return;
    if (!bandsRef.current) bandsRef.current = new Float32Array(24);
    const data = new Uint8Array(analyser.frequencyBinCount);
    const loop = () => {
      analyser.getByteFrequencyData(data);
      const bands = bandsRef.current;
      const per = data.length / bands.length;
      for (let b = 0; b < bands.length; b++) {
        const start = Math.floor(b * per);
        const end = Math.max(start + 1, Math.floor((b + 1) * per));
        let sum = 0;
        for (let i = start; i < end; i++) sum += data[i];
        bands[b] = sum / (end - start) / 255;
      }
      const level = data.reduce((a, b) => a + b, 0) / data.length / 255;
      if (voiceRef) voiceRef.current = { talking: true, level, bands };
      try {
        rafRef.current = requestAnimationFrame(loop);
      } catch {
        rafRef.current = null;
      }
    };
    loop();
  }, [voiceRef]);

  const stopHtmlAudioTick = React.useCallback(() => {
    if (htmlAudioTickRef.current) {
      clearInterval(htmlAudioTickRef.current);
      htmlAudioTickRef.current = null;
    }
  }, []);

  const stop = React.useCallback(() => {
    playIdRef.current += 1;
    stopHtmlAudioTick();
    if (htmlAudioRef.current) {
      const el = htmlAudioRef.current;
      htmlAudioRef.current = null;
      el.onended = null;
      el.onerror = null;
      el.onplaying = null;
      el.ontimeupdate = null;
      try { el.pause(); } catch { /* ignore */ }
    }
    pauseRef.current = null;
    audioBuffersRef.current = null;
    playSegmentRef.current = null;
    stopProgressTick();
    setProgress({ elapsed: 0, total: 0 });
    setPaused(false);
    if (sourceNodeRef.current) {
      sourceNodeRef.current.onended = null;
      try { sourceNodeRef.current.stop(); } catch { /* already stopped */ }
      sourceNodeRef.current = null;
    }
    if (gainNodeRef.current) {
      try { gainNodeRef.current.disconnect(); } catch { /* already disconnected */ }
    }
    gainNodeRef.current = null;
    // The AudioContext stays OPEN across stop(): it is the one a tap
    // unlocked (see unlock()), and phones only let an AudioContext make
    // sound if it was started inside a user gesture. Closing it here
    // would make the next auto-played answer (started seconds after the
    // tap, when the tutor's text arrives) silent on iOS. It is closed on
    // unmount instead.
    analyserRef.current = null;
    stopLevelLoop();
    setPlaying(false);
    setLoading(false);
    setNeedsGesture(false);
    setSubtitle('');
  }, [stopLevelLoop, stopProgressTick, stopHtmlAudioTick]);

  // Freeze playback at the exact spot: stop the current source and
  // remember which segment and how far into it (buffer sources cannot be
  // paused — the standard pattern is stop + resume from the offset).
  // The AudioContext and gain stay open, so resume() needs no fresh
  // gesture and no re-fetch. While paused the level goes flat (the mouth
  // settles, the waveform idles). A no-op when nothing is playing.
  const pause = React.useCallback(() => {
    if (htmlAudioRef.current) {
      const el = htmlAudioRef.current;
      if (el.paused) return;
      try { el.pause(); } catch { /* ignore */ }
      stopHtmlAudioTick();
      stopLevelLoop();
      setProgress({
        elapsed: Math.round((el.currentTime || 0) * 10) / 10,
        total: Number.isFinite(el.duration) ? Math.round(el.duration * 10) / 10 : 0,
      });
      setPlaying(false);
      setPaused(true);
      return;
    }
    const source = sourceNodeRef.current;
    const ctx = audioCtxRef.current;
    if (!source || !ctx || pauseRef.current) return;
    const started = segmentRef.current;
    const elapsed = Math.max(0, ctx.currentTime - started.startedAt);
    const dur = source.buffer?.duration;
    let offset = started.offset + elapsed;
    if (Number.isFinite(dur)) offset = Math.min(offset, dur);
    pauseRef.current = { segmentIndex: started.index, offset };
    source.onended = null;
    try { source.stop(); } catch { /* already stopped */ }
    sourceNodeRef.current = null;
    // Freeze the position display at the paused spot (the tick is off,
    // so the bar and time stay exactly where playback stopped).
    stopProgressTick();
    setProgress(progressAt(started.index, offset));
    stopLevelLoop();
    setPlaying(false);
    setPaused(true);
  }, [stopLevelLoop, stopProgressTick, progressAt, stopHtmlAudioTick]);

  // Continue from the paused spot: restart the analyser loop and the
  // segment chain at the remembered segment + offset — not from the
  // start. If the pause landed exactly at a segment's end, start the
  // next one instead. A no-op when nothing is paused.
  // Mouth + progress for <audio> playback. Routing the element
  // through a WebAudio analyser would put it back under the
  // silent switch / suspended-context failure this path exists
  // to escape, so the level is a speech-like fake driven by the
  // element's clock (timeupdate + this tick); progress is real.
  const startHtmlAudioTick = React.useCallback((el) => {
    stopHtmlAudioTick();
    if (!bandsRef.current) bandsRef.current = new Float32Array(24);
    const tick = () => {
      const t = el.currentTime || 0;
      const level = 0.16 + 0.24 * Math.abs(Math.sin(t * 7.3) + 0.4 * Math.sin(t * 17.7)) / 1.4;
      const bands = bandsRef.current;
      for (let b = 0; b < bands.length; b++) {
        bands[b] = Math.max(0, level * (1 - b / bands.length) * (0.7 + 0.3 * Math.sin(t * 11 + b)));
      }
      if (voiceRef) voiceRef.current = { talking: true, level, bands };
      setProgress({
        elapsed: Math.round(t * 10) / 10,
        total: Number.isFinite(el.duration) ? Math.round(el.duration * 10) / 10 : 0,
      });
    };
    tick();
    htmlAudioTickRef.current = setInterval(tick, 100);
  }, [stopHtmlAudioTick, voiceRef]);

  const resume = React.useCallback(() => {
    if (htmlAudioRef.current) {
      const el = htmlAudioRef.current;
      if (!el.paused) return;
      setPaused(false);
      // Playing state only on the element's actual 'playing' event —
      // a resume iOS refuses must not show a pause icon over silence.
      el.onplaying = () => { setPlaying(true); startHtmlAudioTick(el); };
      const p = el.play();
      if (p?.then) p.then(() => { if (!el.paused) el.onplaying?.(); }).catch(() => { stopHtmlAudioTick(); stopLevelLoop(); setPlaying(false); setPaused(true); });
      return;
    }
    const pausedAt = pauseRef.current;
    const ctx = audioCtxRef.current;
    if (!pausedAt || !ctx) return;
    pauseRef.current = null;
    let { segmentIndex, offset } = pausedAt;
    const buf = audioBuffersRef.current?.[segmentIndex];
    if (buf && Number.isFinite(buf.duration) && offset >= buf.duration) {
      segmentIndex += 1;
      offset = 0;
    }
    startLevelLoop();
    playSegmentRef.current?.(segmentIndex, offset);
  }, [startLevelLoop, startHtmlAudioTick, stopHtmlAudioTick, stopLevelLoop]);

  const setMuted = React.useCallback((next) => {
    mutedRef.current = next;
    setMutedState(next);
    try { localStorage.setItem(MUTE_KEY, next ? '1' : '0'); } catch { /* ignore */ }
    if (gainNodeRef.current) gainNodeRef.current.gain.value = next ? 0 : volume;
    if (htmlAudioRef.current) htmlAudioRef.current.muted = next;
  }, [volume]);

  const setVolume = React.useCallback((next) => {
    const v = Math.max(0, Math.min(1, next));
    setVolumeState(v);
    try { localStorage.setItem(VOLUME_KEY, String(v)); } catch { /* ignore */ }
    if (gainNodeRef.current && !muted) gainNodeRef.current.gain.value = v;
    if (htmlAudioRef.current) htmlAudioRef.current.volume = v;
  }, [muted]);

  // The hook's one AudioContext, created on first need and kept open for
  // the component's lifetime (a fresh context created outside a tap is
  // born suspended on iOS and stays silent).
  const ensureContext = React.useCallback(() => {
    let c = audioCtxRef.current;
    if (!c || c.state === 'closed' || c.state !== 'running') {
      // Adopt the shared context a tap unlocked (voiceUnlock.js);
      // only create (and share) a new one when none exists. The
      // not-running case also drops a stale context a later tap
      // discarded and replaced.
      c = ensureSharedVoiceContext();
      audioCtxRef.current = c;
    }
    if (c.state !== 'running') c.resume().catch(() => {});
    return c;
  }, []);

  // Call synchronously inside a tap/click handler (before any await): it
  // creates/resumes the AudioContext while the gesture is live and plays a
  // one-sample silent buffer (the iOS unlock), and asks iOS to treat this
  // page's audio as media playback so the ring/silent switch doesn't mute
  // Web Audio (navigator.audioSession, Safari 16.4+; ignored elsewhere).
  // Safe to call repeatedly; never throws.
  const unlock = React.useCallback(() => {
    // Deliberately does NOT clear needsGesture: unlock() also runs on
    // the first stray tap anywhere on the page (see the one-shot
    // listener below), and clearing the briefing gate there advanced
    // the turn unheard (2026-12-16 live). Only play() clears it, when
    // the gated turn is actually replayed. A context playing/paused
    // here is left alone; otherwise the shared unlock runs.
    if (sourceNodeRef.current || pauseRef.current) return;
    primeBriefingAudioElement();
    const c = unlockVoiceAudio();
    if (c) audioCtxRef.current = c;
  }, []);

  // Unlock on any tap/click/key anywhere in the tab (app-wide,
  // permanent — see installVoiceUnlockListeners), so audio that
  // starts later without a gesture of its own (the lesson panel's
  // answer when it arrives, a mission briefing that auto-plays)
  // can still be heard on phones. main.jsx installs this at boot;
  // installing here too covers surfaces mounted without it.
  React.useEffect(() => {
    installVoiceUnlockListeners();
  }, []);

  // The context is shared tab-wide (unlocked by the mission-entry
  // click, adopted here) — never close it on unmount, or the next
  // screen's autoplay loses the unlock and iOS silences it again.
  React.useEffect(() => () => {
    audioCtxRef.current = null;
  }, []);

  // purpose: 'briefing' for mission briefing turns, which may spend the
  // ElevenLabs credits the backend keeps in reserve; everything else is
  // 'lesson' and gets text-only once the balance reaches that reserve.
  const play = React.useCallback(async (text, character = 'cypher', purpose = 'lesson', lang = 'en') => {
    const muted = mutedRef.current;
    stop();
    // This play's generation: stop() (above) bumped the counter, and any
    // later stop() invalidates this play — checked after each await and
    // before each segment starts, so a stale onended or a decode finishing
    // after a stop never starts audio for a play that is no longer current.
    const playId = playIdRef.current;
    setError('');
    setFallback(false);
    setNeedsGesture(false);
    if (!text || !text.trim()) return '';
    // Loading from the first synchronous moment, on EVERY path —
    // including a cached replay, whose decode await previously left
    // loading/playing/needsGesture all false, so the briefing phase
    // machine's 400 ms advance fired mid-decode and fast-forwarded
    // the turn unheard (2026-12-16 live, after PR #232).
    setLoading(true);
    // Silent speech: Cypher "talks" (talk clip + subtitles) on a
    // word-count timer, no audio. Used when there is no audio (voice not
    // configured, muted) and when the AudioContext is suspended (Safari
    // auto-play block) — source.start() on a suspended context never
    // advances and onended never fires, so without this the opening
    // would hang on the briefing step with playing stuck true.
    const startSilentTimer = (spokenText) => {
      setLoading(false);
      setFallback(true);
      if (voiceRef) voiceRef.current = { talking: true, level: 0.25 };
      setPlaying(true);
      const words = spokenText.trim().split(/\s+/).length;
      const ms = Math.min(30000, Math.max(2500, (words / 2.5) * 1000));
      setTimeout(() => {
        // Generation guard: a stopped/superseded play's timer must
        // never end a later play early.
        if (playIdRef.current !== playId) return;
        stopLevelLoop();
        setPlaying(false);
        setSubtitle('');
      }, ms);
    };
    // A briefing turn that could not produce audio must HOLD for the
    // tap gate, never return with every flag false — the phase
    // machine reads that as "turn finished" and advances in 400 ms,
    // fast-forwarding the whole introduction silent (2026-12-16).
    const holdForGesture = () => {
      setLoading(false);
      setFallback(true);
      setPlaying(false);
      setNeedsGesture(true);
    };
    // Once any gesture has happened in this tab, the tap gate must
    // never show again (Spencer, 2026-12-16) — a briefing turn that
    // still cannot produce audio degrades to the words-paced silent
    // timer (subtitles up, turn advances at reading speed) instead
    // of holding for a second tap. The gate is only for a document
    // with no gesture yet (direct URL / refresh), where iOS truly
    // has not unlocked audio.
    const holdOrSilent = (spokenText) => {
      if (hasVoiceGesture()) {
        setSubtitle(spokenText || '');
        startSilentTimer(spokenText || text);
      } else {
        holdForGesture();
      }
    };

    // Pre-registered scripted line (mission briefing / closing /
    // hand-off): play the static MP3 through the shared
    // HTMLAudioElement, NOT WebAudio. WebAudio on iOS is
    // ambient-category — the silent switch mutes it and a context
    // that never reached 'running' is inaudible — which is why
    // Spencer heard no briefing sound after PRs #232-#236
    // (2026-12-16). An <audio> element is media playback: it
    // ignores the silent switch, and the element primed inside
    // the entry tap (voiceUnlock.js) may start later turns with
    // no fresh gesture. Turn advance rides the element's 'ended'
    // event (playing true -> false), exactly as the phase
    // machines already expect. No fetch/decode, no backend, no
    // ElevenLabs, no sign-in gate. Dynamic lesson text below
    // keeps WebAudio: its ~25 s synthesis fetch outlives a
    // gesture, which an element play() would not survive cold.
    const staticUrl = briefingAudioUrl(character, text);
    if (staticUrl) {
      const spoken = text.replace(/`/g, '');
      setSubtitle(spoken);
      if (muted) {
        startSilentTimer(spoken);
        return spoken;
      }
      const el = getSharedBriefingAudioElement();
      if (!el) {
        holdOrSilent(spoken);
        return spoken;
      }
      htmlAudioRef.current = el;
      el.muted = false;
      // iOS ignores element.volume (hardware buttons only);
      // set it anyway for desktop/Android.
      try { el.volume = Math.max(volume, 0.9); } catch { /* ignore */ }
      el.preload = 'auto';
      el.playsInline = true;
      if (el.src !== staticUrl && !el.src?.endsWith(staticUrl)) el.src = staticUrl;
      try { el.currentTime = 0; } catch { /* metadata not loaded yet */ }
      el.onended = () => {
        if (playIdRef.current !== playId) return;
        htmlAudioRef.current = null;
        el.onerror = null;
        el.onplaying = null;
        stopHtmlAudioTick();
        stopLevelLoop();
        setProgress({ elapsed: 0, total: 0 });
        setPlaying(false);
        setSubtitle('');
      };
      el.onerror = () => {
        if (playIdRef.current !== playId) return;
        htmlAudioRef.current = null;
        el.onended = null;
        el.onplaying = null;
        stopHtmlAudioTick();
        stopLevelLoop();
        setPlaying(false);
        holdOrSilent(spoken);
      };
      setLoading(true);
      setPaused(false);
      // Visible playing state ONLY on the element's actual 'playing'
      // event. Setting it optimistically before play() settled showed
      // Spencer a pause icon over silence when iOS never started the
      // element (2026-12-17, after PR #243). Loading stays true until
      // then, so briefing phase machines still hold the turn.
      let watchdog = null;
      const onPlaying = () => {
        if (playIdRef.current !== playId) return;
        if (watchdog) { clearTimeout(watchdog); watchdog = null; }
        el.muted = false;
        try { el.volume = Math.max(volume, 0.9); } catch { /* ignore */ }
        setLoading(false);
        setPlaying(true);
        setPaused(false);
        startHtmlAudioTick(el);
      };
      el.onplaying = onPlaying;
      // If the element never actually starts (play() promise resolves
      // but iOS leaves it paused — interruption, unprimed autoplay),
      // hold for a tap instead of pretending to talk.
      watchdog = setTimeout(() => {
        if (playIdRef.current !== playId) return;
        if (!el.paused || el.ended) return;
        stopHtmlAudioTick();
        stopLevelLoop();
        setPlaying(false);
        htmlAudioRef.current = null;
        holdForGesture();
      }, 4000);
      try {
        const played = el.play();
        if (played?.then) {
          played.then(() => {
            if (playIdRef.current !== playId) return;
            // Re-assert audibility: a late priming callback must
            // never leave the real line muted/paused.
            el.muted = false;
            try { el.volume = Math.max(volume, 0.9); } catch { /* ignore */ }
            if (el.paused && !el.ended) {
              try { el.play()?.then?.(() => { if (!el.paused) onPlaying(); })?.catch?.(() => {}); } catch { /* watchdog holds */ }
            } else if (!el.ended) {
              onPlaying();
            }
          }).catch((err) => {
            if (watchdog) { clearTimeout(watchdog); watchdog = null; }
            if (playIdRef.current !== playId) return;
            stopHtmlAudioTick();
            stopLevelLoop();
            setPlaying(false);
            if (err?.name === 'NotAllowedError') {
              // Autoplay refused (no primed element yet): hold
              // for the tap gate — that tap primes the element
              // and replays this turn inside the gesture, where
              // play() succeeds. Never silent-advance unheard.
              htmlAudioRef.current = null;
              holdForGesture();
            } else {
              htmlAudioRef.current = null;
              holdOrSilent(spoken);
            }
          });
        } else {
          setLoading(false);
        }
      } catch {
        stopHtmlAudioTick();
        stopLevelLoop();
        setPlaying(false);
        htmlAudioRef.current = null;
        holdOrSilent(spoken);
      }
      return spoken;
    }
    // Resume the AudioContext here, synchronously, before the speak fetch:
    // this is still inside the click's user gesture. Once resumed, the
    // context stays unlocked for as long as it's open, so the real audio
    // can start on it later — after the fetch — with no fresh gesture.
    // Reuse the context a tap already unlocked (unlock()), so an answer
    // auto-played after the tutor's text arrives — outside any gesture —
    // still has sound on phones.
    let ctx = null;
    try {
      ctx = ensureContext();
    } catch {
      ctx = null;
    }
    const cacheKey = `${character}|${lang}|${text}`;
    const cached = voiceCache.get(cacheKey);
    let envelope;
    // Decoded audio, one AudioBuffer per segment, aligned with the
    // envelope's segments (see below). A replay reuses them all.
    let audioBuffers = null;
    if (cached) {
      // Already heard this exact text this visit: skip the fetch (and the
      // ElevenLabs/OpenAI cost it could trigger server-side) entirely.
      envelope = cached.envelope;
      audioBuffers = cached.audioBuffers;
    } else {
      // Dynamic text (Ask Cypher answers): the speak fetch (ElevenLabs
      // synthesis) can take ~25 s for a long answer. `loading` is true
      // for exactly that window, so callers can show "Loading voice…"
      // instead of silence.
      setLoading(true);
      try {
        envelope = await speakVoice({ character, text, purpose, lang });
      } catch (e) {
        setError(e.message || `${voiceDisplayName(character)}’s voice isn’t available right now.`);
        if (purpose === 'briefing' && !muted) {
          holdOrSilent(text);
          return '';
        }
        setLoading(false);
        setFallback(true);
        setSubtitle('');
        return '';
      }
      cacheVoice(cacheKey, { envelope, audioBuffers: null });
    }
    // A stop() while the fetch was in flight ends this play here.
    if (playIdRef.current !== playId) return '';
    // The subtitle is the backend's cleaned text (Markdown stripped for
    // speech), not the raw answer — so the words on screen match the
    // words Cypher speaks, with no "###" or "**" ever showing.
    setSubtitle(envelope.text || '');
    // Long answers arrive as segments (the backend synthesizes them chunk
    // by chunk); a short answer has one. An older response shape carries
    // only audio_b64 — read it as a single segment.
    const segments = envelope.audio_segments && envelope.audio_segments.length
      ? envelope.audio_segments
      : (envelope.audio_b64 ? [envelope.audio_b64] : []);
    if (!segments.length || muted) {
      if (!segments.length && purpose === 'briefing' && !muted) {
        // No audio for a briefing turn (static fetch failed, fallback
        // envelope): hold for the tap gate and evict the cached
        // fallback so the tap retries the fetch instead of replaying
        // the failure forever. Skip intro remains the escape.
        voiceCache.delete(cacheKey);
        holdOrSilent(envelope.text);
        return envelope.text;
      }
      // Text-only fallback (voice not configured, or muted): Cypher still
      // "talks" — the talk clip plays while the words are shown, so the
      // experience degrades to silent speech, never to nothing.
      startSilentTimer(envelope.text);
      return envelope.text;
    }
    // Dynamic briefing-purpose text (the SOC closing explain turn:
    // personal, long, not pre-renderable) plays the backend MP3
    // segments through the shared primed <audio> element, same as
    // scripted lines. WebAudio here was silent on Spencer's iPhone
    // (2026-12-17): ambient category, silent switch, suspended
    // context. The element was primed inside an earlier tap, so it
    // may start after the synthesis fetch with no fresh gesture;
    // NotAllowedError holds for the tap gate. Lesson text keeps
    // WebAudio (analyser waveform in the panel).
    {
      const el = getSharedBriefingAudioElement();
      if (el && typeof URL !== 'undefined' && URL.createObjectURL) {
        const urls = segments.map((b64) => {
          const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
          return URL.createObjectURL(new Blob([bytes], { type: envelope.mime || 'audio/mpeg' }));
        });
        const spoken = envelope.text || text;
        htmlAudioRef.current = el;
        el.muted = false;
        try { el.volume = Math.max(volume, 0.9); } catch { /* ignore */ }
        el.preload = 'auto';
        el.playsInline = true;
        setLoading(true);
        setPaused(false);
        let seg = 0;
        let watchdog = null;
        const cleanup = () => {
          if (watchdog) { clearTimeout(watchdog); watchdog = null; }
          urls.forEach((u) => { try { URL.revokeObjectURL(u); } catch { /* ignore */ } });
        };
        const finishAll = () => {
          cleanup();
          htmlAudioRef.current = null;
          el.onerror = null; el.onplaying = null; el.onended = null;
          stopHtmlAudioTick(); stopLevelLoop();
          setProgress({ elapsed: 0, total: 0 });
          setPlaying(false); setSubtitle('');
        };
        const fail = (err) => {
          if (playIdRef.current !== playId) return;
          cleanup();
          htmlAudioRef.current = null;
          stopHtmlAudioTick(); stopLevelLoop();
          setPlaying(false);
          if (err?.name === 'NotAllowedError' && purpose === 'briefing') holdForGesture();
          else holdOrSilent(spoken);
        };
        const playSeg = () => {
          if (playIdRef.current !== playId) { cleanup(); return; }
          if (seg >= urls.length) { finishAll(); return; }
          el.src = urls[seg];
          try { el.currentTime = 0; } catch { /* ignore */ }
          el.onended = () => { seg += 1; playSeg(); };
          el.onerror = () => fail(null);
          el.onplaying = () => {
            if (playIdRef.current !== playId) return;
            if (watchdog) { clearTimeout(watchdog); watchdog = null; }
            el.muted = false;
            setLoading(false); setPlaying(true); setPaused(false);
            startHtmlAudioTick(el);
          };
          if (watchdog) clearTimeout(watchdog);
          watchdog = setTimeout(() => {
            if (playIdRef.current !== playId || !el.paused || el.ended) return;
            cleanup(); htmlAudioRef.current = null;
            stopHtmlAudioTick(); stopLevelLoop();
            setPlaying(false); holdForGesture();
          }, 4000);
          try {
            const p = el.play();
            if (p?.then) p.then(() => { if (!el.paused && !el.ended) el.onplaying?.(); }).catch(fail);
          } catch (e) { fail(e); }
        };
        playSeg();
        return spoken;
      }
    }
    if (!ctx) {
      // No AudioContext available at all (very old or locked-down browser):
      // degrade to text, same as any other playback failure below.
      setError(`${voiceDisplayName(character)}’s voice couldn’t play here.`);
      if (purpose === 'briefing' && !muted) {
        holdOrSilent(envelope.text);
        return envelope.text;
      }
      setLoading(false);
      setFallback(true);
      setSubtitle('');
      return envelope.text;
    }
    try {
      if (!audioBuffers || audioBuffers.length !== segments.length || audioBuffers.some((b) => !b)) {
        const decoded = await Promise.all(segments.map(async (b64) => {
          const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
          return ctx.decodeAudioData(bytes.buffer);
        }));
        // An AudioBuffer isn't tied to the AudioContext that decoded it, so
        // it's safe to replay later through a different (future) context.
        audioBuffers = decoded;
        const entry = voiceCache.get(cacheKey);
        if (entry) entry.audioBuffers = decoded;
      }
      // A stop() while decoding must not start audio for a play that is
      // no longer current.
      if (playIdRef.current !== playId) return '';
      // Safari auto-play: the context may still be suspended.
      // resume() is async — after a gesture it can take a beat to
      // flip state to 'running', so wait for the statechange (up to
      // 3 s when a gesture already happened in this tab, 1 s with
      // none) before deciding the turn cannot be heard. Checking
      // state synchronously raced the pending resume and held the
      // tap gate on audio that was about to unlock (2026-12-16).
      if (ctx.state !== 'running') {
        try {
          await Promise.race([
            ctx.resume(),
            new Promise((resolve) => {
              const done = () => { cleanup(); resolve(); };
              const cleanup = () => {
                clearTimeout(timer);
                try { ctx.removeEventListener?.('statechange', onState); } catch { /* ignore */ }
              };
              const onState = () => { if (ctx.state === 'running') done(); };
              const timer = setTimeout(done, hasVoiceGesture() ? 3000 : 1000);
              try { ctx.addEventListener?.('statechange', onState); } catch { /* ignore */ }
            }),
          ]);
        } catch { /* resume rejected: fall through to the check below */ }
      }
      if (ctx.state !== 'running') {
        if (purpose === 'briefing' && !muted) {
          // Briefing auto-plays on entry. With no gesture yet in
          // this document (direct URL / refresh) browsers keep the
          // AudioContext suspended, so hold for the tap gate rather
          // than advancing every turn unheard (2026-12-16 live).
          // After any gesture, holdOrSilent degrades to the
          // words-paced silent timer — no second tap, ever.
          holdOrSilent(envelope.text);
          return envelope.text;
        }
        startSilentTimer(envelope.text);
        return envelope.text;
      }
      // One shared gain for the whole answer: every segment connects to
      // it, so volume/mute and the analyser below keep working across
      // the joins between segments.
      const gain = ctx.createGain();
      gain.gain.value = muted ? 0 : volume;
      gain.connect(ctx.destination);
      gainNodeRef.current = gain;
      // Analyser for the audio-reactive face and the panel waveform: the
      // level and the 24 frequency bands feed voiceRef (see
      // startLevelLoop). This is cosmetic — if it's unavailable (no
      // requestAnimationFrame, e.g. an older or non-browser environment),
      // Cypher still talks at a flat level and the real audio still plays.
      try {
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyserRef.current = analyser;
        gain.connect(analyser);
        startLevelLoop();
      } catch {
        if (voiceRef) voiceRef.current = { talking: true, level: 0.25, bands: bandsRef.current };
      }
      // Play the segments in order: each source's onended starts the next,
      // and the last one's ends playback. The generation guard stops the
      // chain the moment stop() (or a new play()) invalidates this play.
      // `offset` is the resume point inside a segment (0 on a fresh play):
      // pause() stops the source and remembers it, resume() starts a new
      // source here — buffer sources cannot be paused.
      const playSegment = (index, offset = 0) => {
        if (playIdRef.current !== playId) return;
        if (index >= audioBuffers.length) {
          sourceNodeRef.current = null;
          stopProgressTick();
          setProgress({ elapsed: 0, total: 0 });
          stopLevelLoop();
          setPlaying(false);
          setSubtitle('');
          return;
        }
        const source = ctx.createBufferSource();
        source.buffer = audioBuffers[index];
        source.connect(gain);
        sourceNodeRef.current = source;
        source.onended = () => playSegment(index + 1, 0);
        segmentRef.current = { index, offset, startedAt: ctx.currentTime };
        setPlaying(true);
        setPaused(false);
        // The position display starts ticking with this segment (and
        // restarts on resume, which re-enters here at the paused spot).
        startProgressTick();
        // Flat level for the mouth while this segment plays; the analyser
        // loop (when it runs) overwrites it with the live level and bands
        // every frame. Keep the last band snapshot here too, so the
        // waveform still has something to draw in the one frame before
        // the loop's next write — and in environments with no rAF at all,
        // where the loop ran exactly once.
        if (voiceRef) voiceRef.current = { talking: true, level: 0.25, bands: bandsRef.current };
        source.start(0, offset);
      };
      playSegmentRef.current = playSegment;
      audioBuffersRef.current = audioBuffers;
      setLoading(false);
      playSegment(0);
      return envelope.text;
    } catch {
      stopLevelLoop();
      setError(`${voiceDisplayName(character)}’s voice couldn’t play here.`);
      if (purpose === 'briefing' && !muted) {
        holdOrSilent(envelope.text);
        return envelope.text;
      }
      setLoading(false);
      setFallback(true);
      setPlaying(false);
      setSubtitle('');
      return envelope.text;
    }
  }, [muted, volume, voiceRef, stop, stopLevelLoop, startLevelLoop, startProgressTick, stopProgressTick, ensureContext, startHtmlAudioTick, stopHtmlAudioTick]);

  React.useEffect(() => stop, [stop]);

  return { play, stop, pause, resume, unlock, playing, paused, loading, fallback, needsGesture, error, subtitle, muted, setMuted, volume, setVolume, progress };
}
