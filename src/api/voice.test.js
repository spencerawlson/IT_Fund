import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import React from 'react';
import TestRenderer from 'react-test-renderer';
import { speakVoice, fetchVoiceStatus, useCypherVoice, warmVoice, __clearVoiceCache, unlockVoiceAudio, isVoiceAudioUnlocked, hasVoiceGesture, installVoiceUnlockListeners, getSharedBriefingAudioElement, __resetSharedVoiceAudio } from './voice';

// react-test-renderer needs the act environment flag in a DOM-less run.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let calls;

function jsonResponse(body, status = 200, contentType = 'application/json') {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: () => contentType },
    json: async () => body,
  };
}

beforeEach(() => {
  calls = [];
  globalThis.fetch = vi.fn(async (url, opts) => {
    calls.push({ url, opts });
    return jsonResponse({ character: 'cypher', text: 'Hello.', audio_b64: null, mime: 'audio/mpeg', cached: false, fallback: true, reason: 'voice_not_configured' });
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('speakVoice', () => {
  it('posts {character, text} to /api/voice/speak with the session cookie', async () => {
    const envelope = await speakVoice({ character: 'cypher', text: 'Hello.' });
    expect(calls[0].url).toBe('/api/voice/speak');
    expect(calls[0].opts.method).toBe('POST');
    expect(calls[0].opts.credentials).toBe('include');
    expect(JSON.parse(calls[0].opts.body)).toEqual({ character: 'cypher', text: 'Hello.', purpose: 'lesson', lang: 'en' });
    expect(envelope.fallback).toBe(true);
    expect(envelope.audio_b64).toBeNull();
  });

  it('turns a 401 into a learner-friendly sign-in message', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse({ detail: 'Unauthorized' }, 401));
    await expect(speakVoice({ character: 'cypher', text: 'Hi.' })).rejects.toThrow('Sign in to hear Cypher speak.');
  });

  it('turns a 402 into a subscription message', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse({ detail: 'Subscription required' }, 402));
    await expect(speakVoice({ character: 'cypher', text: 'Hi.' })).rejects.toThrow('active subscription');
  });

  it('never puts key material in the error message', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse({ detail: 'ELEVENLABS_API_KEY is missing' }, 500));
    await expect(speakVoice({ character: 'cypher', text: 'Hi.' })).rejects.toThrow('Cypher’s voice isn’t available right now.');
    await expect(speakVoice({ character: 'cypher', text: 'Hi.' })).rejects.not.toThrow(/ELEVENLABS/);
  });
});

describe('fetchVoiceStatus', () => {
  it('returns the status envelope when the backend answers JSON', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse({ configured: false, characters: { cypher: false } }));
    await expect(fetchVoiceStatus()).resolves.toEqual({ configured: false, characters: { cypher: false } });
  });

  it('returns an unconfigured envelope for a non-JSON or failed response', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse('<html/>', 200, 'text/html'));
    await expect(fetchVoiceStatus()).resolves.toEqual({ configured: false, characters: {} });
    globalThis.fetch = vi.fn(async () => { throw new Error('network down'); });
    await expect(fetchVoiceStatus()).resolves.toEqual({ configured: false, characters: {} });
  });
});

// The hook needs a mounted component (no DOM here — react-test-renderer
// mounts without one). The probe captures the latest hook return on every
// render, so the test can drive play() and read loading/playing/fallback.
describe('useCypherVoice loading', () => {
  let latest;
  let voiceRefOut;
  let root;

  function Probe() {
    const voiceRef = React.useRef({ talking: false, level: 0 });
    voiceRefOut = voiceRef;
    latest = useCypherVoice(voiceRef);
    return null;
  }

  function mount() {
    TestRenderer.act(() => { root = TestRenderer.create(React.createElement(Probe)); });
  }

  function deferred() {
    let resolve; let reject;
    const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
    return { promise, resolve, reject };
  }

  // Minimal stand-in for the Web Audio API: decodeAudioData resolves at
  // once (no real decoder), and start()/stop() just track calls — this
  // Node environment has no `window`, so play() resolves ctx via this fake.
  // Each decoded buffer is 2 s long, and currentTime is a plain mutable
  // property the test can advance, so pause/resume offsets are exact.
  // The analyser fills a ramp (48 bins, 0..235) so the frequency bands
  // the waveform reads actually vary with the audio.
  class FakeAnalyser {
    constructor() { this.fftSize = 0; this.frequencyBinCount = 48; }
    connect() {}
    getByteFrequencyData(data) { for (let i = 0; i < data.length; i++) data[i] = i * 5; }
  }
  class FakeGain {
    constructor() { this.gain = { value: 1 }; }
    connect() {}
  }
  class FakeSourceNode {
    constructor() { FakeSourceNode.instances.push(this); this.buffer = null; this.startWhen = null; this.startOffset = null; }
    connect() {}
    start(when = 0, offset = 0) { this.started = true; this.startWhen = when; this.startOffset = offset; }
    stop() { this.stopped = true; }
  }
  class FakeAudioContext {
    constructor() { FakeAudioContext.instances.push(this); this.destination = {}; this.state = 'running'; this.currentTime = 0; }
    resume() { return Promise.resolve(); }
    close() { this.closed = true; this.state = 'closed'; return Promise.resolve(); }
    createBuffer() { return { duration: 0 }; }
    decodeAudioData() { FakeAudioContext.decodeCount += 1; return Promise.resolve({ duration: 2 }); }
    createBufferSource() { return new FakeSourceNode(); }
    createGain() { return new FakeGain(); }
    createAnalyser() { return new FakeAnalyser(); }
  }

  const audioEnvelope = { character: 'cypher', text: 'Hello.', audio_b64: 'QUJD', mime: 'audio/mpeg', cached: false, fallback: false, reason: null };
  const fallbackEnvelope = { character: 'cypher', text: 'Hello.', audio_b64: null, mime: 'audio/mpeg', cached: false, fallback: true, reason: 'voice_not_configured' };

  beforeEach(() => {
    FakeAudioContext.instances = [];
    FakeAudioContext.decodeCount = 0;
    FakeSourceNode.instances = [];
    globalThis.window = { AudioContext: FakeAudioContext };
    __clearVoiceCache(); // the cache is a module singleton — isolate each test
    __resetSharedVoiceAudio();
  });

  afterEach(() => {
    if (root) TestRenderer.act(() => { root.unmount(); });
    root = null;
    latest = null;
    delete globalThis.window;
  });

  it('is idle before play(), loads while the speak fetch is pending, and clears when audio starts', async () => {
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();
    expect(latest.loading).toBe(false);
    expect(latest.playing).toBe(false);
    expect(latest.fallback).toBe(false);

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    expect(latest.loading).toBe(true);
    expect(latest.playing).toBe(false);
    // The AudioContext must be created+resumed synchronously here, before
    // the speak fetch resolves: on a real browser this is the only way
    // audio started later (ElevenLabs synthesis can take ~25s) still counts
    // as gesture-initiated. See scripts/_voice_autoplay_repro*.mjs.
    expect(FakeAudioContext.instances.length).toBe(1);

    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(audioEnvelope));
      await playPromise;
    });
    expect(latest.loading).toBe(false);
    expect(latest.playing).toBe(true);
    expect(latest.fallback).toBe(false);
    expect(latest.subtitle).toBe('Hello.');
    // Played through the already-unlocked AudioContext, not a cold
    // HTMLMediaElement.play() call made after the fetch.
    expect(FakeSourceNode.instances[0].started).toBe(true);
  });

  it('unlock() opens the audio inside the tap, and a later play() reuses that same context (phones)', async () => {
    // Phones only let an AudioContext make sound if a tap started it. The
    // lesson panel's answer auto-plays seconds after the tap (when the
    // tutor's text arrives), so the tap calls unlock() and play() must
    // reuse THAT context instead of creating a new, suspended one.
    globalThis.fetch = vi.fn(async () => jsonResponse(audioEnvelope));
    mount();
    TestRenderer.act(() => { latest.unlock(); });
    expect(FakeAudioContext.instances.length).toBe(1);
    const unlocked = FakeAudioContext.instances[0];
    // The silent one-sample buffer was started on it (the iOS unlock).
    expect(FakeSourceNode.instances.some((n) => n.started)).toBe(true);
    await TestRenderer.act(async () => { await latest.play('Hello.'); });
    expect(FakeAudioContext.instances.length).toBe(1);
    expect(latest.playing).toBe(true);
    // stop() keeps the unlocked context open for the next answer...
    TestRenderer.act(() => { latest.stop(); });
    expect(unlocked.closed).toBeUndefined();
    await TestRenderer.act(async () => { await latest.play('Hello.'); });
    expect(FakeAudioContext.instances.length).toBe(1);
    // ...and unmount keeps it open: it is the shared tab-wide context
    // the next screen's autoplay adopts (mission entry -> briefing).
    TestRenderer.act(() => { root.unmount(); });
    root = null;
    expect(unlocked.closed).toBeUndefined();
    expect(isVoiceAudioUnlocked()).toBe(true);
  });

  it('unlockVoiceAudio() on the entry click carries into a later-mounted hook (briefing autoplay)', async () => {
    // Mission entry click, before navigation / before the briefing
    // hook exists: unlock synchronously inside the gesture.
    const ctx = unlockVoiceAudio();
    expect(ctx).toBe(FakeAudioContext.instances[0]);
    expect(isVoiceAudioUnlocked()).toBe(true);
    expect(FakeSourceNode.instances.some((n) => n.started)).toBe(true);
    // Briefing screen mounts later; play() adopts the same context.
    globalThis.fetch = vi.fn(async () => jsonResponse(audioEnvelope));
    mount();
    await TestRenderer.act(async () => { await latest.play('Hello.', 'cypher', 'briefing'); });
    expect(FakeAudioContext.instances.length).toBe(1);
    expect(latest.playing).toBe(true);
    expect(latest.needsGesture).toBe(false);
  });

  it('app-wide listener: any tap in the tab unlocks, with no context churn across tap events', async () => {
    // pointerdown + touchend + click all fire for one tap, each
    // while resume() is still pending: the gesture-created context
    // must be kept and resumed, not discarded/recreated per event
    // (the churn behind the 2026-12-16 gate-after-entry-tap).
    class PendingAudioContext extends FakeAudioContext {
      constructor() { super(); this.state = 'suspended'; }
      resume() { return new Promise(() => {}); }
    }
    globalThis.window = { AudioContext: PendingAudioContext };
    const handlers = {};
    globalThis.document = {
      addEventListener: (ev, fn) => { handlers[ev] = fn; },
      removeEventListener: () => {},
    };
    try {
      installVoiceUnlockListeners();
      installVoiceUnlockListeners(); // idempotent
      expect(hasVoiceGesture()).toBe(false);
      handlers.pointerdown();
      expect(hasVoiceGesture()).toBe(true);
      handlers.touchend();
      handlers.click();
      handlers.keydown();
      expect(FakeAudioContext.instances.length).toBe(1);
      expect(FakeAudioContext.instances[0].closed).toBeUndefined();
    } finally {
      delete globalThis.document;
    }
  });

  it('briefing after a prior gesture never holds for the gate, even if the context stays suspended', async () => {
    class SuspendedAudioContext extends FakeAudioContext {
      constructor() { super(); this.state = 'suspended'; }
      resume() { return new Promise(() => {}); }
    }
    globalThis.window = { AudioContext: SuspendedAudioContext };
    unlockVoiceAudio(); // the entry tap / any prior gesture
    expect(hasVoiceGesture()).toBe(true);
    vi.useFakeTimers();
    try {
      globalThis.fetch = vi.fn(async () => jsonResponse(audioEnvelope));
      mount();
      let playPromise;
      TestRenderer.act(() => { playPromise = latest.play('Hello.', 'cypher', 'briefing'); });
      await TestRenderer.act(async () => {
        await vi.advanceTimersByTimeAsync(3000);
        await playPromise;
      });
      // No gate: words-paced silent fallback instead.
      expect(latest.needsGesture).toBe(false);
      expect(latest.playing).toBe(true);
      expect(latest.fallback).toBe(true);
    } finally { vi.useRealTimers(); }
  });

  it('unlock() asks iOS to treat the audio as media playback (not muted by the silent switch)', () => {
    const audioSession = { type: 'auto' };
    vi.stubGlobal('navigator', { audioSession });
    mount();
    TestRenderer.act(() => { latest.unlock(); });
    expect(audioSession.type).toBe('playback');
    vi.unstubAllGlobals();
  });

  it('replaying the same text this visit skips the fetch and the decode entirely', async () => {
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(audioEnvelope));
      await playPromise;
    });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(FakeAudioContext.decodeCount).toBe(1);
    expect(latest.playing).toBe(true);

    // Same text again: already cached in this tab, so no second fetch to
    // /voice/speak (no ElevenLabs cost, no network) and no re-decoding —
    // it plays straight through the same (still-open) AudioContext.
    await TestRenderer.act(async () => { await latest.play('Hello.'); });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(FakeAudioContext.decodeCount).toBe(1);
    expect(latest.loading).toBe(false);
    expect(latest.playing).toBe(true);
    expect(latest.subtitle).toBe('Hello.');
    expect(FakeSourceNode.instances[1].started).toBe(true);
  });

  it('play(text, character) speaks as that character and caches per character', async () => {
    // The mission briefing passes each turn's speaker; the same text
    // spoken by two robots is two cache entries (and two fetches), and
    // replaying one reuses its own entry. play(text) with no character
    // still speaks as Cypher (the lesson panel + debrief call it so).
    const sentinelEnvelope = { character: 'sentinel', text: 'Hello.', audio_b64: 'QUJD', mime: 'audio/mpeg', cached: false, fallback: false, reason: null };
    const gate = deferred();
    const fetchMock = vi.fn(() => gate.promise);
    globalThis.fetch = fetchMock;
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.', 'sentinel'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(sentinelEnvelope));
      await playPromise;
    });
    expect(latest.playing).toBe(true);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ character: 'sentinel', text: 'Hello.', purpose: 'lesson', lang: 'en' });

    // Same text as Cypher is a different cache entry: a second fetch,
    // posted as cypher — and the no-character call still defaults so.
    const cypherEnvelope = { ...sentinelEnvelope, character: 'cypher' };
    globalThis.fetch = vi.fn(async () => jsonResponse(cypherEnvelope));
    await TestRenderer.act(async () => { await latest.play('Hello.'); });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(JSON.parse(globalThis.fetch.mock.calls[0][1].body)).toEqual({ character: 'cypher', text: 'Hello.', purpose: 'lesson', lang: 'en' });

    // Replaying the Sentinel turn reuses its cache: no third fetch.
    await TestRenderer.act(async () => { await latest.play('Hello.', 'sentinel'); });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(latest.playing).toBe(true);
  });

  it('clears loading and reports fallback when the envelope has no audio', async () => {
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    expect(latest.loading).toBe(true);

    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(fallbackEnvelope));
      await playPromise;
    });
    expect(latest.loading).toBe(false);
    expect(latest.playing).toBe(true); // silent talk while the subtitles show
    expect(latest.fallback).toBe(true);
    expect(latest.subtitle).toBe('Hello.');
  });

  it('clears loading and surfaces an error when the speak request fails', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse({ detail: 'boom' }, 500));
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    expect(latest.loading).toBe(true);

    await TestRenderer.act(async () => { await playPromise; });
    expect(latest.loading).toBe(false);
    expect(latest.playing).toBe(false);
    expect(latest.fallback).toBe(true);
    expect(latest.error).toMatch(/isn’t available/);
  });

  it('clears loading when the fetch itself rejects', async () => {
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    expect(latest.loading).toBe(true);

    await TestRenderer.act(async () => {
      gate.reject(new Error('network down'));
      await playPromise;
    });
    expect(latest.loading).toBe(false);
    expect(latest.playing).toBe(false);
    expect(latest.fallback).toBe(true);
    expect(latest.error).toBeTruthy();
  });

  it('plays multi-segment audio in order and ends after the last segment', async () => {
    // A long answer arrives as segments (one base64 MP3 per synthesis
    // chunk, in order): each segment's end starts the next, and the last
    // segment's end stops playback — the whole answer is heard, not just
    // the first chunk.
    const multiEnvelope = {
      character: 'cypher', text: 'Hello.', audio_b64: 'QUJDREVG', audio_segments: ['QUJD', 'REVG'],
      mime: 'audio/mpeg', cached: false, fallback: false, reason: null,
    };
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(multiEnvelope));
      await playPromise;
    });
    expect(FakeAudioContext.decodeCount).toBe(2);
    expect(latest.playing).toBe(true);
    expect(FakeSourceNode.instances.length).toBe(1);
    expect(FakeSourceNode.instances[0].started).toBe(true);

    // The first segment ends: the second starts, still playing.
    TestRenderer.act(() => { FakeSourceNode.instances[0].onended(); });
    expect(FakeSourceNode.instances.length).toBe(2);
    expect(FakeSourceNode.instances[1].started).toBe(true);
    expect(latest.playing).toBe(true);

    // The last segment ends: playback stops.
    TestRenderer.act(() => { FakeSourceNode.instances[1].onended(); });
    expect(latest.playing).toBe(false);
    expect(latest.subtitle).toBe('');
  });

  it('replaying a multi-segment text reuses the decoded buffers', async () => {
    const multiEnvelope = {
      character: 'cypher', text: 'Hello.', audio_b64: 'QUJDREVG', audio_segments: ['QUJD', 'REVG'],
      mime: 'audio/mpeg', cached: false, fallback: false, reason: null,
    };
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(multiEnvelope));
      await playPromise;
    });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(FakeAudioContext.decodeCount).toBe(2);
    // Finish the chain so the replay starts clean.
    TestRenderer.act(() => { FakeSourceNode.instances[0].onended(); });
    TestRenderer.act(() => { FakeSourceNode.instances[1].onended(); });
    expect(latest.playing).toBe(false);

    // Same text again: no second fetch, no re-decoding of either segment.
    await TestRenderer.act(async () => { await latest.play('Hello.'); });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(FakeAudioContext.decodeCount).toBe(2);
    expect(latest.playing).toBe(true);
    expect(FakeSourceNode.instances.length).toBe(3);
    expect(FakeSourceNode.instances[2].started).toBe(true);
  });

  it('falls back to silent speech when the AudioContext stays suspended (Safari auto-play)', async () => {
    // The mission opening auto-plays with no user gesture, so Safari
    // leaves the AudioContext suspended: source.start() on a suspended
    // context never advances and onended never fires, so without this
    // fallback playing would stay true forever and the opening would
    // hang on the briefing step. The hook races resume() against 1 s,
    // then degrades to the silent word-count timer — the sequence
    // always advances, and playing still ends.
    class SuspendedAudioContext extends FakeAudioContext {
      constructor() {
        super();
        this.state = 'suspended';
      }
      // resume() never resolves (no gesture): the 1 s race must win.
      resume() { return new Promise(() => {}); }
    }
    globalThis.window = { AudioContext: SuspendedAudioContext };
    vi.useFakeTimers();
    try {
      const gate = deferred();
      globalThis.fetch = vi.fn(() => gate.promise);
      mount();

      let playPromise;
      TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
      await TestRenderer.act(async () => {
        gate.resolve(jsonResponse(audioEnvelope));
        // The 1 s resume race must win before play() can return.
        await vi.advanceTimersByTimeAsync(1000);
        await playPromise;
      });
      expect(latest.loading).toBe(false);
      expect(latest.playing).toBe(true); // silent talk while the subtitles show
      expect(latest.fallback).toBe(true);
      expect(latest.subtitle).toBe('Hello.');
      expect(FakeSourceNode.instances.length).toBe(0); // no audio started

      // The silent timer ends playback (1 word -> 2500 ms minimum).
      await TestRenderer.act(async () => { await vi.advanceTimersByTimeAsync(2500); });
      expect(latest.playing).toBe(false);
      expect(latest.subtitle).toBe('');
    } finally {
      vi.useRealTimers();
    }
  });

  it('briefing purpose holds for a tap instead of silent-advancing when suspended', async () => {
    class SuspendedAudioContext extends FakeAudioContext {
      constructor() { super(); this.state = 'suspended'; }
      resume() { return new Promise(() => {}); }
    }
    globalThis.window = { AudioContext: SuspendedAudioContext };
    vi.useFakeTimers();
    try {
      const gate = deferred();
      globalThis.fetch = vi.fn(() => gate.promise);
      mount();
      let playPromise;
      TestRenderer.act(() => { playPromise = latest.play('Hello.', 'cypher', 'briefing'); });
      await TestRenderer.act(async () => {
        gate.resolve(jsonResponse(audioEnvelope));
        await vi.advanceTimersByTimeAsync(1000);
        await playPromise;
      });
      expect(latest.needsGesture).toBe(true);
      expect(latest.playing).toBe(false);
      expect(FakeSourceNode.instances.length).toBe(0);
      await TestRenderer.act(async () => { await vi.advanceTimersByTimeAsync(10000); });
      expect(latest.needsGesture).toBe(true); // no silent advance
    } finally { vi.useRealTimers(); }
  });

  it('briefing purpose holds for a tap when the speak fetch fails, instead of returning all-flags-false', async () => {
    // 2026-12-16: a failed play() returned with loading/playing/
    // needsGesture all false, which the briefing phase machine read
    // as "turn finished" — 400 ms per turn, silent fast-forward.
    globalThis.fetch = vi.fn(async () => jsonResponse({ detail: 'Subscription required' }, 402));
    mount();
    await TestRenderer.act(async () => { await latest.play('Hello.', 'cypher', 'briefing'); });
    expect(latest.needsGesture).toBe(true);
    expect(latest.playing).toBe(false);
    expect(latest.loading).toBe(false);
  });

  it('briefing purpose holds for a tap on a fallback envelope, and the retry refetches', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse(fallbackEnvelope));
    mount();
    await TestRenderer.act(async () => { await latest.play('Hello.', 'cypher', 'briefing'); });
    expect(latest.needsGesture).toBe(true);
    expect(latest.playing).toBe(false);
    // The fallback must not be cached: the gate tap retries the fetch.
    globalThis.fetch = vi.fn(async () => jsonResponse(audioEnvelope));
    await TestRenderer.act(async () => { await latest.play('Hello.', 'cypher', 'briefing'); });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(latest.needsGesture).toBe(false);
    expect(latest.playing).toBe(true);
  });

  it('a cached replay is loading from the first synchronous moment', async () => {
    // The gate replay path: envelope+buffers cached, decode awaited.
    // Loading must be true immediately, or the briefing machine
    // advances the turn mid-decode (2026-12-16, after PR #232).
    globalThis.fetch = vi.fn(async () => jsonResponse(audioEnvelope));
    mount();
    await TestRenderer.act(async () => { await latest.play('Hello.'); });
    expect(latest.playing).toBe(true);
    TestRenderer.act(() => { latest.stop(); });
    let replay;
    TestRenderer.act(() => { replay = latest.play('Hello.'); });
    // Never the all-flags-false shape the phase machine reads as
    // "turn finished": either still loading or already playing.
    expect(latest.loading || latest.playing).toBe(true);
    await TestRenderer.act(async () => { await replay; });
    expect(latest.loading).toBe(false);
    expect(latest.playing).toBe(true);
  });

  it('unlock() alone does not clear needsGesture — only replaying the turn does', async () => {
    // unlock() runs on the first stray tap anywhere; clearing the
    // gate there advanced the briefing turn unheard.
    class SuspendedAudioContext extends FakeAudioContext {
      constructor() { super(); this.state = 'suspended'; }
      resume() { return new Promise(() => {}); }
    }
    globalThis.window = { AudioContext: SuspendedAudioContext };
    vi.useFakeTimers();
    try {
      const gate = deferred();
      globalThis.fetch = vi.fn(() => gate.promise);
      mount();
      let playPromise;
      TestRenderer.act(() => { playPromise = latest.play('Hello.', 'cypher', 'briefing'); });
      await TestRenderer.act(async () => {
        gate.resolve(jsonResponse(audioEnvelope));
        await vi.advanceTimersByTimeAsync(1000);
        await playPromise;
      });
      expect(latest.needsGesture).toBe(true);
      TestRenderer.act(() => { latest.unlock(); });
      expect(latest.needsGesture).toBe(true);
    } finally { vi.useRealTimers(); }
  });

  it('pauses freeze playback at the exact spot and resume continues from there, not the start', async () => {
    // A two-segment answer; each segment decodes to 2 s. Pause 0.5 s into
    // the first segment: the source stops and the position is kept.
    // Resume must start a new source in the SAME segment at 0.5 s — not
    // from the start, and not in the next segment.
    const multiEnvelope = {
      character: 'cypher', text: 'Hello.', audio_b64: 'QUJDREVG', audio_segments: ['QUJD', 'REVG'],
      mime: 'audio/mpeg', cached: false, fallback: false, reason: null,
    };
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(multiEnvelope));
      await playPromise;
    });
    expect(latest.playing).toBe(true);
    expect(latest.paused).toBe(false);

    const ctx = FakeAudioContext.instances[FakeAudioContext.instances.length - 1];
    ctx.currentTime = 0.5;
    TestRenderer.act(() => { latest.pause(); });
    expect(latest.playing).toBe(false);
    expect(latest.paused).toBe(true);
    expect(FakeSourceNode.instances[0].stopped).toBe(true);

    TestRenderer.act(() => { latest.resume(); });
    expect(latest.playing).toBe(true);
    expect(latest.paused).toBe(false);
    expect(FakeSourceNode.instances.length).toBe(2);
    expect(FakeSourceNode.instances[1].startOffset).toBe(0.5);
    expect(FakeSourceNode.instances[1].buffer).toBe(FakeSourceNode.instances[0].buffer);
  });

  it('pausing at a segment end resumes in the next segment', async () => {
    const multiEnvelope = {
      character: 'cypher', text: 'Hello.', audio_b64: 'QUJDREVG', audio_segments: ['QUJD', 'REVG'],
      mime: 'audio/mpeg', cached: false, fallback: false, reason: null,
    };
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(multiEnvelope));
      await playPromise;
    });
    const ctx = FakeAudioContext.instances[FakeAudioContext.instances.length - 1];
    ctx.currentTime = 2; // exactly the end of the first 2 s segment
    TestRenderer.act(() => { latest.pause(); });
    TestRenderer.act(() => { latest.resume(); });
    expect(FakeSourceNode.instances.length).toBe(2);
    expect(FakeSourceNode.instances[1].startOffset).toBe(0);
    expect(FakeSourceNode.instances[1].buffer).not.toBe(FakeSourceNode.instances[0].buffer);
  });

  it('stop after a pause discards the position, so the next play starts from the beginning', async () => {
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(audioEnvelope));
      await playPromise;
    });
    const ctx = FakeAudioContext.instances[FakeAudioContext.instances.length - 1];
    ctx.currentTime = 1;
    TestRenderer.act(() => { latest.pause(); });
    expect(latest.paused).toBe(true);

    TestRenderer.act(() => { latest.stop(); });
    expect(latest.paused).toBe(false);
    expect(latest.playing).toBe(false);

    // A resume after stop is a no-op (nothing paused); a fresh play
    // starts at offset 0.
    TestRenderer.act(() => { latest.resume(); });
    expect(FakeSourceNode.instances.length).toBe(1);
    await TestRenderer.act(async () => { await latest.play('Hello.'); });
    expect(FakeSourceNode.instances[1].startOffset).toBe(0);
    expect(latest.playing).toBe(true);
  });

  it('pause and resume are no-ops when nothing is playing or paused', async () => {
    mount();
    expect(latest.playing).toBe(false);
    TestRenderer.act(() => { latest.pause(); });
    expect(latest.paused).toBe(false);
    TestRenderer.act(() => { latest.resume(); });
    expect(FakeSourceNode.instances.length).toBe(0);
  });

  it('writes 24 frequency bands into the shared voice ref while playing', async () => {
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(audioEnvelope));
      await playPromise;
    });
    const { bands, level } = voiceRefOut.current;
    expect(bands).toHaveLength(24);
    expect(bands[0]).toBeGreaterThanOrEqual(0);
    expect(bands[23]).toBeGreaterThan(bands[0]); // the fake analyser ramps up
    expect(level).toBeGreaterThan(0);
  });

  it('reports playback progress — total from the decoded durations, elapsed from the segment clock', async () => {
    // A two-segment answer; each segment decodes to 2 s, so the whole
    // answer is 4 s. The player card reads this for its progress bar and
    // elapsed / total time — the total is the real audio length, never a
    // guess.
    const multiEnvelope = {
      character: 'cypher', text: 'Hello.', audio_b64: 'QUJDREVG', audio_segments: ['QUJD', 'REVG'],
      mime: 'audio/mpeg', cached: false, fallback: false, reason: null,
    };
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(multiEnvelope));
      await playPromise;
    });
    expect(latest.progress).toEqual({ elapsed: 0, total: 4 });

    // 0.5 s into the first segment: the position advances with the clock
    // (the 250 ms tick picks it up).
    const ctx = FakeAudioContext.instances[FakeAudioContext.instances.length - 1];
    ctx.currentTime = 0.5;
    await TestRenderer.act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    expect(latest.progress).toEqual({ elapsed: 0.5, total: 4 });

    // Pause: the position freezes at the paused spot — it does not drift
    // while paused, and the tick is off.
    TestRenderer.act(() => { latest.pause(); });
    expect(latest.progress).toEqual({ elapsed: 0.5, total: 4 });
    await TestRenderer.act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    expect(latest.progress).toEqual({ elapsed: 0.5, total: 4 });

    // Resume: the tick restarts and the position advances from the paused
    // spot, not from the start.
    TestRenderer.act(() => { latest.resume(); });
    ctx.currentTime = 1;
    await TestRenderer.act(async () => { await new Promise((r) => setTimeout(r, 300)); });
    expect(latest.progress).toEqual({ elapsed: 1, total: 4 });

    // Stop: the position resets to the start.
    TestRenderer.act(() => { latest.stop(); });
    expect(latest.progress).toEqual({ elapsed: 0, total: 0 });
  });

  it('resets progress to zero when the last segment ends', async () => {
    const multiEnvelope = {
      character: 'cypher', text: 'Hello.', audio_b64: 'QUJDREVG', audio_segments: ['QUJD', 'REVG'],
      mime: 'audio/mpeg', cached: false, fallback: false, reason: null,
    };
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(multiEnvelope));
      await playPromise;
    });
    expect(latest.progress).toEqual({ elapsed: 0, total: 4 });
    TestRenderer.act(() => { FakeSourceNode.instances[0].onended(); });
    expect(latest.playing).toBe(true);
    TestRenderer.act(() => { FakeSourceNode.instances[1].onended(); });
    expect(latest.playing).toBe(false);
    expect(latest.progress).toEqual({ elapsed: 0, total: 0 });
  });

  // Scripted briefing lines play through a shared HTMLAudioElement,
  // not WebAudio: iOS mutes ambient-category WebAudio with the
  // silent switch / a never-running context, which left Spencer
  // with no briefing sound after PRs #232-#236 (2026-12-16).
  class FakeAudioElement {
    constructor() {
      FakeAudioElement.instances.push(this);
      this.src = ''; this.muted = false; this.volume = 1;
      this.preload = ''; this.playsInline = false;
      this.paused = true; this.currentTime = 0; this.duration = 6;
      this.playCalls = 0; this.rejectWith = null;
    }
    setAttribute() {}
    play() {
      this.playCalls += 1;
      if (this.rejectWith) return Promise.reject(this.rejectWith);
      this.paused = false;
      this.onplaying?.();
      return Promise.resolve();
    }
    pause() { this.paused = true; }
  }
  const BRIEFING_LINE = 'Orion Technologies \u2014 unauthorized traffic detected between two network segments. Sensitive resources may be exposed.';

  it('scripted briefing line plays via HTMLAudioElement: no fetch, no WebAudio, ended advances', async () => {
    FakeAudioElement.instances = [];
    globalThis.Audio = FakeAudioElement;
    try {
      mount();
      await TestRenderer.act(async () => { await latest.play(BRIEFING_LINE, 'cypher', 'briefing'); });
      expect(globalThis.fetch).not.toHaveBeenCalled();
      expect(FakeAudioContext.instances.length).toBe(0);
      const el = FakeAudioElement.instances[0];
      expect(el.src).toBe('/audio/briefing/cypher-24f977584b91808c.mp3');
      expect(el.playsInline).toBe(true);
      expect(el.preload).toBe('auto');
      expect(el.muted).toBe(false);
      expect(el.volume).toBe(0.9);
      expect(el.playCalls).toBe(1);
      expect(latest.playing).toBe(true);
      expect(latest.loading).toBe(false);
      expect(latest.needsGesture).toBe(false);
      expect(latest.subtitle).toBe(BRIEFING_LINE);
      // Mouth level is faked from the element clock (no analyser —
      // that would route back through WebAudio).
      expect(voiceRefOut.current.talking).toBe(true);
      expect(voiceRefOut.current.level).toBeGreaterThan(0);
      expect(voiceRefOut.current.bands).toHaveLength(24);
      // 'ended' is what advances the briefing turn.
      TestRenderer.act(() => { el.onended(); });
      expect(latest.playing).toBe(false);
      expect(latest.subtitle).toBe('');
      expect(voiceRefOut.current.talking).toBe(false);
    } finally { delete globalThis.Audio; }
  });

  it('briefing element primed inside a gesture, then reused for turns', async () => {
    FakeAudioElement.instances = [];
    globalThis.Audio = FakeAudioElement;
    try {
      unlockVoiceAudio(); // entry tap: primes element + context
      await Promise.resolve();
      expect(FakeAudioElement.instances.length).toBe(1);
      const el = FakeAudioElement.instances[0];
      expect(el.playCalls).toBe(1); // silent muted prime
      mount();
      await TestRenderer.act(async () => { await latest.play(BRIEFING_LINE, 'cypher', 'briefing'); });
      expect(FakeAudioElement.instances.length).toBe(1); // same element
      expect(el.src).toBe('/audio/briefing/cypher-24f977584b91808c.mp3');
      expect(el.muted).toBe(false);
      expect(latest.playing).toBe(true);
      expect(getSharedBriefingAudioElement()).toBe(el);
    } finally { delete globalThis.Audio; }
  });

  it('late priming resolution never pauses/mutes the real summary line', async () => {
    FakeAudioElement.instances = [];
    globalThis.Audio = FakeAudioElement;
    try {
      const el = getSharedBriefingAudioElement();
      let resolvePrime;
      el.play = function () { this.playCalls += 1; this.paused = false; return new Promise((r) => { resolvePrime = r; }); };
      unlockVoiceAudio(); // prime starts, promise pending
      expect(el.muted).toBe(true);
      mount();
      // Summary swaps src and plays before prime resolves.
      el.play = FakeAudioElement.prototype.play;
      await TestRenderer.act(async () => { await latest.play(BRIEFING_LINE, 'cypher', 'briefing'); });
      expect(el.paused).toBe(false);
      resolvePrime();
      await Promise.resolve(); await Promise.resolve();
      expect(el.paused).toBe(false); // prime did not kill the voice
      expect(el.muted).toBe(false);
      expect(latest.playing).toBe(true);
    } finally { delete globalThis.Audio; }
  });

  it('autoplay refusal (NotAllowedError) holds for the tap gate, never silent-advances', async () => {
    FakeAudioElement.instances = [];
    globalThis.Audio = FakeAudioElement;
    try {
      mount();
      const el = getSharedBriefingAudioElement();
      const err = new Error('blocked'); err.name = 'NotAllowedError';
      el.rejectWith = err;
      await TestRenderer.act(async () => { await latest.play(BRIEFING_LINE, 'cypher', 'briefing'); });
      expect(latest.needsGesture).toBe(true);
      expect(latest.playing).toBe(false);
      // Gate tap: element now allowed, replay plays.
      el.rejectWith = null;
      await TestRenderer.act(async () => { await latest.play(BRIEFING_LINE, 'cypher', 'briefing'); });
      expect(latest.needsGesture).toBe(false);
      expect(latest.playing).toBe(true);
    } finally { delete globalThis.Audio; }
  });

  it('scripted line pause/resume/stop ride the element; mute+volume apply live', async () => {
    FakeAudioElement.instances = [];
    globalThis.Audio = FakeAudioElement;
    try {
      mount();
      await TestRenderer.act(async () => { await latest.play(BRIEFING_LINE, 'cypher', 'briefing'); });
      const el = FakeAudioElement.instances[0];
      el.currentTime = 2.5;
      TestRenderer.act(() => { latest.pause(); });
      expect(el.paused).toBe(true);
      expect(latest.paused).toBe(true);
      expect(latest.playing).toBe(false);
      expect(latest.progress).toEqual({ elapsed: 2.5, total: 6 });
      TestRenderer.act(() => { latest.resume(); });
      expect(el.paused).toBe(false);
      expect(latest.playing).toBe(true);
      expect(el.currentTime).toBe(2.5); // resumed in place, not restarted
      TestRenderer.act(() => { latest.setVolume(0.4); });
      expect(el.volume).toBe(0.4);
      TestRenderer.act(() => { latest.setMuted(true); });
      expect(el.muted).toBe(true);
      TestRenderer.act(() => { latest.stop(); });
      expect(el.paused).toBe(true);
      expect(latest.playing).toBe(false);
      expect(el.onended).toBeNull();
    } finally { delete globalThis.Audio; }
  });

  it('playing state only on actual playing event; never-starting element holds for tap', async () => {
    FakeAudioElement.instances = [];
    globalThis.Audio = FakeAudioElement;
    vi.useFakeTimers();
    try {
      mount();
      const el = getSharedBriefingAudioElement();
      // iOS leaves element paused despite resolved play() promise.
      el.play = function () { this.playCalls += 1; return Promise.resolve(); };
      await TestRenderer.act(async () => { await latest.play(BRIEFING_LINE, 'cypher', 'briefing'); });
      expect(latest.playing).toBe(false); // no pause-icon-over-silence
      expect(latest.loading).toBe(true);
      await TestRenderer.act(async () => { vi.advanceTimersByTime(4000); });
      expect(latest.playing).toBe(false);
      expect(latest.loading).toBe(false);
      expect(latest.needsGesture).toBe(true);
    } finally { vi.useRealTimers(); delete globalThis.Audio; }
  });

  it('dynamic briefing text (closing explain) plays backend segments via the element, in order', async () => {
    FakeAudioElement.instances = [];
    globalThis.Audio = FakeAudioElement;
    const created = [];
    const origCreate = URL.createObjectURL;
    const origRevoke = URL.revokeObjectURL;
    URL.createObjectURL = (blob) => { const u = `blob:seg-${created.length}`; created.push(u); return u; };
    URL.revokeObjectURL = () => {};
    globalThis.fetch = vi.fn(async () => jsonResponse({
      character: 'cypher', text: 'In this incident, you secured the network.',
      audio_b64: 'QUJDREVG', audio_segments: ['QUJD', 'REVG'],
      mime: 'audio/mpeg', cached: false, fallback: false,
    }));
    try {
      mount();
      await TestRenderer.act(async () => {
        await latest.play('In this incident, you secured the network.', 'cypher', 'briefing');
      });
      const el = FakeAudioElement.instances[0];
      expect(created).toEqual(['blob:seg-0', 'blob:seg-1']);
      expect(el.src).toBe('blob:seg-0');
      expect(el.muted).toBe(false);
      expect(latest.playing).toBe(true);
      // Segment 1 ends -> segment 2 on the same element.
      await TestRenderer.act(async () => { el.onended?.(); });
      expect(el.src).toBe('blob:seg-1');
      expect(latest.playing).toBe(true);
      await TestRenderer.act(async () => { el.onended?.(); });
      expect(latest.playing).toBe(false);
      expect(latest.subtitle).toBe('');
    } finally {
      URL.createObjectURL = origCreate;
      URL.revokeObjectURL = origRevoke;
      delete globalThis.Audio;
    }
  });

  it('reports no total when there is no audio — the player shows elapsed only, never a fake total', async () => {
    const gate = deferred();
    globalThis.fetch = vi.fn(() => gate.promise);
    mount();

    let playPromise;
    TestRenderer.act(() => { playPromise = latest.play('Hello.'); });
    await TestRenderer.act(async () => {
      gate.resolve(jsonResponse(fallbackEnvelope));
      await playPromise;
    });
    expect(latest.fallback).toBe(true);
    expect(latest.progress).toEqual({ elapsed: 0, total: 0 });
  });
});

describe('warmVoice', () => {
  class FakeAnalyser {
    constructor() { this.fftSize = 0; this.frequencyBinCount = 48; }
    connect() {}
    getByteFrequencyData(data) { for (let i = 0; i < data.length; i++) data[i] = i * 5; }
  }
  class FakeGain {
    constructor() { this.gain = { value: 1 }; }
    connect() {}
  }
  class FakeSourceNode {
    constructor() { FakeSourceNode.instances.push(this); this.buffer = null; }
    connect() {}
    start() { this.started = true; }
    stop() { this.stopped = true; }
  }
  class FakeAudioContext {
    constructor() { FakeAudioContext.instances.push(this); this.destination = {}; this.state = 'running'; this.currentTime = 0; }
    resume() { return Promise.resolve(); }
    close() { return Promise.resolve(); }
    decodeAudioData() { FakeAudioContext.decodeCount += 1; return Promise.resolve({ duration: 2 }); }
    createBufferSource() { return new FakeSourceNode(); }
    createGain() { return new FakeGain(); }
    createAnalyser() { return new FakeAnalyser(); }
  }

  const audioEnvelope = { character: 'cypher', text: 'Hello.', audio_b64: 'QUJD', mime: 'audio/mpeg', cached: false, fallback: false, reason: null };
  const fallbackEnvelope = { character: 'cypher', text: 'Hello.', audio_b64: null, mime: 'audio/mpeg', cached: false, fallback: true, reason: 'voice_not_configured' };

  beforeEach(() => {
    FakeAudioContext.instances = [];
    FakeAudioContext.decodeCount = 0;
    FakeSourceNode.instances = [];
    globalThis.window = { AudioContext: FakeAudioContext };
    __clearVoiceCache();
    __resetSharedVoiceAudio();
  });

  afterEach(() => {
    delete globalThis.window;
  });

  it('fetches and decodes the audio into the in-tab cache without playing anything', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse(audioEnvelope));
    await expect(warmVoice('Hello.')).resolves.toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(FakeAudioContext.decodeCount).toBe(1);
    expect(FakeSourceNode.instances.length).toBe(0); // warmed, not played

    // A later play() of the same text finds the decoded buffers and
    // starts at once: no second fetch, no re-decode.
    let latest;
    function Probe() {
      const voiceRef = React.useRef({ talking: false, level: 0 });
      latest = useCypherVoice(voiceRef);
      return null;
    }
    let root;
    TestRenderer.act(() => { root = TestRenderer.create(React.createElement(Probe)); });
    try {
      await TestRenderer.act(async () => { await latest.play('Hello.'); });
      expect(globalThis.fetch).toHaveBeenCalledTimes(1);
      expect(FakeAudioContext.decodeCount).toBe(1);
      expect(latest.playing).toBe(true);
      expect(FakeSourceNode.instances.length).toBe(1);
    } finally {
      TestRenderer.act(() => { root.unmount(); });
    }
  });

  it('returns true immediately when the text is already warmed', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse(audioEnvelope));
    await expect(warmVoice('Hello.')).resolves.toBe(true);
    await expect(warmVoice('Hello.')).resolves.toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(FakeAudioContext.decodeCount).toBe(1);
  });

  it('returns false on a fallback envelope and on a fetch failure', async () => {
    globalThis.fetch = vi.fn(async () => jsonResponse(fallbackEnvelope));
    await expect(warmVoice('Hello.')).resolves.toBe(false);
    expect(FakeAudioContext.decodeCount).toBe(0);

    globalThis.fetch = vi.fn(async () => { throw new Error('network down'); });
    await expect(warmVoice('Hello.')).resolves.toBe(false);
  });
});
