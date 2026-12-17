// Tab-wide voice-audio unlock, split out of voice.js so main.jsx
// can install the app-wide gesture listener at boot without pulling
// the whole voice client into the entry chunk.
//
// One shared AudioContext for the whole tab. iOS Safari only
// unlocks audio created/resumed inside a user gesture — a context
// created on the briefing screen itself is born suspended, which
// is why the briefing used to sit behind a "Tap to hear" gate
// (Spencer, 2026-12-16: "why doesn't it play automatically?").
// The first tap/click/key ANYWHERE in the tab unlocks it here, so
// every route into a mission briefing autoplays: entry clicks,
// nav links, lab/terminal redirects, replay after refresh once
// the learner has tapped anything. The gate remains only for a
// document with no gesture yet (direct URL / refresh), where iOS
// truly has not unlocked audio.
let sharedAudioCtx = null;
// Whether the shared context was created inside a user gesture. A
// context created outside one (an auto-played answer) can stay
// 'suspended' on iOS even when resume() is later called inside a
// tap, so the next gesture discards and recreates it. A
// gesture-created context is kept and simply resumed — discarding
// it on every tap event (pointerdown + touchend + click all fire
// for one tap, each while resume() is still pending) churned
// contexts whose state never reached 'running' before the briefing
// checked it, and the tap gate showed despite the entry tap
// (2026-12-16, after PR #235).
let sharedCtxFromGesture = false;
// Any user gesture seen in this tab/document. Once true, the
// briefing tap gate must never show again. Deliberately NOT
// persisted: a refresh/direct-URL load is a new document whose
// AudioContext no earlier gesture unlocked.
let gestureSeen = false;
const unlockSubscribers = new Set();

// One shared HTMLAudioElement for scripted briefing lines.
// WebAudio on iOS is ambient-category audio: the ring/silent
// switch mutes it and a context that never reached 'running'
// plays into the void — Spencer heard no briefing sound at all
// after PRs #232-#236 (2026-12-16). An <audio> element is media
// playback: it ignores the silent switch, and once it has played
// inside a gesture iOS lets later play() calls on the SAME
// element start without a fresh gesture (src may change). So the
// element is primed (muted silent clip) inside the first tap
// anywhere, and every briefing turn reuses it.
let sharedAudioEl = null;
let sharedAudioElPrimed = false;
// ~0.05 s of silence, for priming only.
const SILENT_CLIP = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';

export function getSharedBriefingAudioElement() {
  if (sharedAudioEl) return sharedAudioEl;
  try {
    if (typeof Audio === 'undefined') return null;
    sharedAudioEl = new Audio();
    sharedAudioEl.preload = 'auto';
    sharedAudioEl.playsInline = true;
    sharedAudioEl.setAttribute?.('playsinline', '');
  } catch { sharedAudioEl = null; }
  return sharedAudioEl;
}

// Call inside a gesture: play the silent clip muted so iOS marks
// this element user-activated. Never interrupts a briefing turn
// already playing on it, and a no-op once primed.
export function primeBriefingAudioElement() {
  const el = getSharedBriefingAudioElement();
  if (!el || sharedAudioElPrimed) return el;
  if (!el.paused) return el; // a turn is playing; it is activated already
  try {
    el.muted = true;
    el.src = SILENT_CLIP;
    const p = el.play();
    if (p?.then) {
      p.then(() => {
        sharedAudioElPrimed = true;
        // Only pause/unmute if the silent clip is still loaded. The
        // summary/briefing may have already swapped src and started
        // on this shared element before this promise resolved —
        // pausing then killed the real voice while the UI showed
        // playing (pause icon, no sound, 2026-12-17).
        if (el.src === SILENT_CLIP) {
          try { el.pause(); } catch { /* ignore */ }
          el.muted = false;
        }
      }).catch(() => { /* not activated; next gesture retries */ });
    } else {
      sharedAudioElPrimed = true;
    }
  } catch { /* ignore */ }
  return el;
}

export function isBriefingAudioElementPrimed() {
  return sharedAudioElPrimed;
}

function notifyUnlockSubscribers() {
  unlockSubscribers.forEach((cb) => { try { cb(); } catch { /* ignore */ } });
}

export function isVoiceAudioUnlocked() {
  return !!sharedAudioCtx && sharedAudioCtx.state === 'running';
}

export function hasVoiceGesture() {
  return gestureSeen;
}

// Subscribe to unlock-state changes (first gesture, context
// reaching 'running'). The briefing screen uses this to re-check
// autoplay: resume() is async, so a one-shot
// isVoiceAudioUnlocked() check can run while the state is still
// 'suspended' and — with nothing to re-trigger the check — hold
// the gate forever on audio that was about to unlock.
export function subscribeVoiceUnlock(cb) {
  unlockSubscribers.add(cb);
  return () => unlockSubscribers.delete(cb);
}

// Call synchronously inside a tap/click handler (before any await
// or navigation). Creates/resumes the shared context while the
// gesture is live and plays a one-sample silent buffer (the iOS
// unlock). Safe to call repeatedly; never throws. Returns the
// context or null.
export function unlockVoiceAudio() {
  // Only ever called from inside a gesture handler (entry clicks,
  // the app-wide listener below, the gate tap itself).
  if (!gestureSeen) {
    gestureSeen = true;
    notifyUnlockSubscribers();
  }
  primeBriefingAudioElement();
  try {
    if (typeof navigator !== 'undefined' && navigator.audioSession) {
      navigator.audioSession.type = 'playback';
    }
  } catch { /* not supported */ }
  try {
    if (sharedAudioCtx && sharedAudioCtx.state === 'running') return sharedAudioCtx;
    if (sharedAudioCtx && !sharedCtxFromGesture) {
      try { sharedAudioCtx.close().catch(() => {}); } catch { /* ignore */ }
      sharedAudioCtx = null;
    }
    if (!sharedAudioCtx) {
      sharedAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      sharedCtxFromGesture = true;
      // resume() flips state asynchronously; tell subscribers when
      // it lands so a waiting briefing can start without a re-tap.
      try {
        sharedAudioCtx.addEventListener?.('statechange', () => {
          if (sharedAudioCtx?.state === 'running') notifyUnlockSubscribers();
        });
      } catch { /* ignore */ }
    }
    if (sharedAudioCtx.state !== 'running') {
      sharedAudioCtx.resume()
        .then(() => notifyUnlockSubscribers())
        .catch(() => {});
    }
    const buf = sharedAudioCtx.createBuffer(1, 1, 22050);
    const src = sharedAudioCtx.createBufferSource();
    src.buffer = buf;
    src.connect(sharedAudioCtx.destination);
    src.start(0);
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

// The hook's context: adopt the shared one an entry tap unlocked;
// only create (and share) a new one when none exists. A context
// created here is outside any gesture, so the next tap discards
// and recreates it inside the gesture (see unlockVoiceAudio).
export function ensureSharedVoiceContext() {
  if (sharedAudioCtx && sharedAudioCtx.state !== 'closed') {
    if (sharedAudioCtx.state !== 'running') sharedAudioCtx.resume().catch(() => {});
    return sharedAudioCtx;
  }
  sharedAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
  sharedCtxFromGesture = false;
  if (sharedAudioCtx.state !== 'running') sharedAudioCtx.resume().catch(() => {});
  return sharedAudioCtx;
}

// App-wide unlock listener: permanent (not one-shot) so a context
// iOS re-suspends (call, backgrounding) is re-unlocked by the next
// ordinary tap. Capture phase, so it runs before the tap's own
// navigation. touchend is included because iOS unlocks audio on
// touchend, not touchstart; pointerdown covers mouse/pen and
// starts the unlock earliest.
let unlockListenersInstalled = false;
export function installVoiceUnlockListeners() {
  if (unlockListenersInstalled || typeof document === 'undefined') return;
  unlockListenersInstalled = true;
  const onGesture = () => { unlockVoiceAudio(); };
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach((ev) => {
    document.addEventListener(ev, onGesture, true);
  });
}

// Test-only: drop the shared context between cases.
export function __resetSharedVoiceAudio() {
  sharedAudioEl = null;
  sharedAudioElPrimed = false;
  sharedAudioCtx = null;
  sharedCtxFromGesture = false;
  gestureSeen = false;
  unlockListenersInstalled = false;
}
