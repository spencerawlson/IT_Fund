import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import MissionBriefing from './MissionBriefing';

// Behavioural coverage for the briefing screen (the split, 2026-11-16):
// the mission opening that used to live in MissionWorkspace now plays
// here — the robots read the briefing in the 3D room, the showcase tours
// the four devices, then the connecting transition hands the learner to
// the terminal page. Same harness as the old MissionWorkspace opening
// test: the network + voice are stubbed, the whole opening runs on fake
// timers, and the phase is read back from the caption
// ("Equipment tour — <device>") and the Skip button. Navigation is
// captured from a MemoryRouter location watcher.
//
// react-test-renderer needs the act environment flag in a DOM-less run.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const BRIEF = [
  'Orion Technologies — unauthorized traffic detected between two network segments. Sensitive resources may be exposed.',
  'Investigate the topology, inspect the firewall policies, and find the unauthorized path.',
  'Correct the configuration with least privilege — block the intruder, keep legitimate traffic flowing — then document the incident and file your report.',
  'Check where you stand in the Mission Console: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown.',
];

const MISSION_DEF = {
  id: 'op-broken-shield',
  title: 'Operation Broken Shield',
  callsign: 'OPERATION BROKEN SHIELD',
  brief: BRIEF,
  xp: 80,
  description: 'Broken Shield',
};

const FLOOD_DEF = {
  id: 'op-packet-flood',
  title: 'Operation Packet Flood',
  callsign: 'OPERATION PACKET FLOOD',
  brief: ['A flood of packets is hitting the web server. Find the source.'],
  xp: 120,
  description: 'Packet Flood',
};

const OBJECTIVES = [
  { id: 'topology', label: 'Inspect every device in the topology', passed: false },
  { id: 'firewall-inspect', label: 'Read the firewall rules', passed: false },
  { id: 'deny-guest', label: 'Block the intruder', passed: false },
  { id: 'permit-others', label: 'Keep the door open for friends', passed: false },
  { id: 'apply', label: 'Apply the rule where it counts', passed: false },
  { id: 'guest-blocked', label: 'Prove the guest is locked out', passed: false },
  { id: 'trusted-allowed', label: 'Prove friends still get in', passed: false },
  { id: 'document', label: 'Write up the incident', passed: false },
  { id: 'report', label: 'File the mission report', passed: false },
];

const START_RESPONSE = {
  attempt: { id: 'att-1', status: 'IN_PROGRESS' },
  resumed: false,
  session: { id: 'sess-1', status: 'ACTIVE', validation_results: [] },
  objectives: OBJECTIVES,
};

// The voice is the phase machine's clock: each briefing turn plays, then
// ends, and the machine advances when loading and playing are both false.
// The fake speaks each turn for 2 s of fake time after a 0.3 s fetch.
// stall: the mock voice never ends (a stalled turn — the briefing-cap
// test). setPlaying/setLoading: stashed from the briefing screen's own
// useCypherVoice instance so a test can flip the voice mid-showcase;
// the child CypherVoiceButton mounts a second instance, so only the
// FIRST call's setters are kept (setState dispatchers are stable, so
// one stash per test is enough) — reset in beforeEach, because the
// hoisted object persists across tests in the file.
const voiceControl = vi.hoisted(() => ({
  playCalls: [], playChars: [], stall: false, neverPlay: false, setPlaying: null, setLoading: null, unlocked: false, gesture: false, unlockSubs: new Set(),
}));
const startControl = vi.hoisted(() => ({ resumed: false }));
const defControl = vi.hoisted(() => ({ def: null }));

const voiceStatusControl = vi.hoisted(() => ({ characters: { cypher: true, sentinel: false, patch: false } }));

vi.mock('@/api/missions', () => ({
  missionsApi: {
    getMission: vi.fn(async () => defControl.def),
    start: vi.fn(async () => ({ ...START_RESPONSE, resumed: startControl.resumed })),
    getAttempt: vi.fn(async () => ({ attempt: { id: 'att-1' }, objectives: OBJECTIVES })),
    action: vi.fn(async () => ({})),
    complete: vi.fn(async () => ({})),
    history: vi.fn(async () => []),
  },
}));

vi.mock('@/api/voice', async () => {
  const React = await import('react');
  function useCypherVoice() {
    const [playing, setPlaying] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [subtitle, setSubtitle] = React.useState('');
    // First call wins: the briefing screen's own hook (children render
    // after it); the second instance is CypherVoiceButton's.
    if (voiceControl.setPlaying === null) {
      voiceControl.setPlaying = setPlaying;
      voiceControl.setLoading = setLoading;
    }
    const play = React.useCallback(async (text, character = 'cypher', purpose = 'lesson') => {
      voiceControl.playCalls.push(text);
      voiceControl.playPurposes = [...(voiceControl.playPurposes || []), purpose];
      voiceControl.playChars.push(character);
      if (voiceControl.neverPlay) {
        // A play() that returns with every flag false and never plays
        // (the 2026-12-16 error-path shape): the phase machine must
        // not read it as a finished turn.
        setLoading(false);
        return text;
      }
      setLoading(true);
      setSubtitle(text);
      setTimeout(() => {
        setLoading(false);
        setPlaying(true);
      }, 300);
      if (!voiceControl.stall) {
        setTimeout(() => {
          setPlaying(false);
          setSubtitle('');
        }, 2300);
      }
      return text;
    }, []);
    const stop = React.useCallback(() => {
      setPlaying(false);
      setLoading(false);
      setSubtitle('');
    }, []);
    return {
      play, stop, playing, loading, fallback: false, error: '', subtitle,
      needsGesture: false, unlock: () => {},
      muted: false, setMuted: () => {}, volume: 0.9, setVolume: () => {},
    };
  }
  return { useCypherVoice, __clearVoiceCache: () => {}, unlockVoiceAudio: () => {}, isVoiceAudioUnlocked: () => voiceControl.unlocked, hasVoiceGesture: () => voiceControl.gesture, subscribeVoiceUnlock: (cb) => { voiceControl.unlockSubs.add(cb); return () => voiceControl.unlockSubs.delete(cb); }, fetchVoiceStatus: () => Promise.resolve({ configured: true, characters: voiceStatusControl.characters }) };
});

vi.mock('@/api/analytics', () => ({ logCypherEvent: vi.fn() }));

vi.mock('@/components/academy/tutor/TutorAssist', async (importOriginal) => ({
  ...(await importOriginal()),
  useTutorEnabled: () => false,
  useTutor: () => ({
    text: '', loading: false, error: '', ask: vi.fn(), stop: vi.fn(),
  }),
  TutorText: () => null,
  Thinking: () => null,
}));

vi.mock('@/lib/academy', async (importOriginal) => ({
  ...(await importOriginal()),
  recordMissionCompletion: vi.fn(),
  recordVerifiedLabCompletion: vi.fn(),
}));

vi.mock('@/hooks/useDocumentTitle', () => ({ default: () => {} }));
vi.mock('@/components/ThemeProvider', () => ({
  useTheme: () => ({ theme: 'light' }),
  ThemeProvider: ({ children }) => children,
}));
vi.mock('@/components/UpgradePrompt', () => ({ default: () => null }));

// The router location, captured on every render — the redirect assertion.
let lastPath = null;
function LocationCapture() {
  const loc = useLocation();
  lastPath = loc.pathname;
  return null;
}

function renderBriefing(path = '/missions/op-broken-shield') {
  return TestRenderer.create(
    <MemoryRouter initialEntries={[path]}>
      <LocationCapture />
      <Routes>
        <Route path="/missions/:missionId" element={<MissionBriefing />} />
        <Route path="/missions/:missionId/terminal" element={<div>TERMINAL</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

// Reduced-motion stub: installed by the reduced-motion test, restored in
// afterEach. The briefing screen reads matchMedia at mount (state
// initializer) and in its change-listener effect, so the stub must exist
// before render. This file runs in the node environment (no jsdom
// window), so the stub creates globalThis.window when it does not exist.
let savedMatchMedia;
let matchMediaStubbed = false;
function stubMatchMedia(matches) {
  if (!matchMediaStubbed) {
    savedMatchMedia = typeof globalThis.window === 'undefined' ? undefined : globalThis.window.matchMedia;
    matchMediaStubbed = true;
  }
  if (typeof globalThis.window === 'undefined') globalThis.window = {};
  globalThis.window.matchMedia = () => ({
    matches,
    addEventListener: () => {},
    removeEventListener: () => {},
  });
}

/** Aria-live readout (connecting transition only; no captions). */
function captionOf(root) {
  const nodes = root.findAllByProps({ 'aria-live': 'polite' });
  if (!nodes.length) return null;
  const text = nodes[0].children.filter((c) => typeof c === 'string').join('');
  return text || null;
}

function skipVisible(root) {
  return root.findAll(
    (node) => node.type === 'button'
      && Array.isArray(node.children)
      && node.children.includes('Skip intro'),
  ).length > 0;
}

function gateButton(root) {
  return root.findAll(
    (node) => node.type === 'button'
      && Array.isArray(node.children)
      && node.children.includes('Tap to hear the briefing'),
  )[0] || null;
}

async function tapGate(root) {
  const btn = gateButton(root);
  expect(btn).not.toBeNull();
  await act(async () => { btn.props.onClick(); });
  await flush();
}

function terminalVisible(root) {
  return root.findAll(
    (node) => node.type === 'div'
      && Array.isArray(node.children)
      && node.children.includes('TERMINAL'),
  ).length > 0;
}

async function flush() {
  await act(async () => {});
  await act(async () => {});
  await act(async () => {});
}

async function advance(ms) {
  // Step in small increments: fake timers fire synchronously inside one
  // advanceTimersByTime call, so a single big jump batches every state
  // update in the window into one render — the phase machine never sees
  // `playing` go true and then false as separate renders, and its 400 ms
  // advance timer lands at the end of the window instead of mid-window.
  // The real browser commits each timer's update separately; stepping
  // reproduces that.
  let remaining = ms;
  while (remaining > 0) {
    const step = Math.min(100, remaining);
    await act(async () => {
      vi.advanceTimersByTime(step);
    });
    await flush();
    remaining -= step;
  }
}

async function jump(ms) {
  // One big fake-timer jump (no 100 ms stepping): safe only when the
  // window holds no turn-advance transition — here, only the mock's
  // loading -> playing flip, which advances nothing. Used for the long
  // 60 s briefing-cap stretch, where stepping would be ~600 act calls.
  await act(async () => {
    vi.advanceTimersByTime(ms);
  });
  await flush();
}

describe('MissionBriefing opening — briefing, showcase, redirect', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    voiceControl.playCalls.length = 0;
    voiceControl.playChars.length = 0;
    voiceControl.stall = false;
    voiceControl.neverPlay = false;
    voiceControl.unlocked = false;
    voiceControl.gesture = false;
    voiceControl.unlockSubs.clear();
    voiceControl.setPlaying = null;
    voiceControl.setLoading = null;
    voiceStatusControl.characters = { cypher: true, sentinel: false, patch: false };
    startControl.resumed = false;
    defControl.def = MISSION_DEF;
    lastPath = null;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
    if (matchMediaStubbed) {
      if (savedMatchMedia === undefined) {
        delete globalThis.window.matchMedia;
      } else {
        globalThis.window.matchMedia = savedMatchMedia;
      }
      matchMediaStubbed = false;
    }
  });

  it('autoplays with no tap gate when the entry click unlocked audio', async () => {
    voiceControl.unlocked = true;
    let renderer;
    await act(async () => { renderer = renderBriefing(); });
    await flush();
    const root = renderer.root;
    await advance(2000);
    expect(gateButton(root)).toBeNull();
    expect(voiceControl.playCalls).toHaveLength(1);
    expect(voiceControl.playCalls[0]).toContain('Orion Technologies');
  });

  it('autoplays with no tap gate after any prior gesture, even while resume() is still pending', async () => {
    // The PR #235 hole (2026-12-16): entry tap happened, but the
    // context state had not flipped to 'running' when the phase
    // machine checked — gate showed. Gesture alone must suffice.
    voiceControl.gesture = true;
    voiceControl.unlocked = false;
    let renderer;
    await act(async () => { renderer = renderBriefing(); });
    await flush();
    const root = renderer.root;
    expect(gateButton(root)).toBeNull();
    await advance(2000);
    expect(gateButton(root)).toBeNull();
    expect(voiceControl.playCalls).toHaveLength(1);
  });

  it('a gesture landing while the gate waits dismisses it and starts turn 1', async () => {
    let renderer;
    await act(async () => { renderer = renderBriefing(); });
    await flush();
    const root = renderer.root;
    await advance(2000);
    expect(gateButton(root)).not.toBeNull();
    expect(voiceControl.playCalls).toHaveLength(0);
    // Any tap anywhere in the tab (app-wide unlock listener) fires
    // the subscription; the gate must not hold on unlocked audio.
    await act(async () => {
      voiceControl.gesture = true;
      voiceControl.unlockSubs.forEach((cb) => cb());
    });
    await flush();
    expect(gateButton(root)).toBeNull();
    expect(voiceControl.playCalls).toHaveLength(1);
  });

  it('runs the full opening on a fresh attempt, then redirects to the terminal page', async () => {
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    await flush();
    const root = renderer.root;

    // The mission loaded and the opening started.
    expect(captionOf(root)).toBeNull(); // no captions — voices only (2026-12-17)
    expect(skipVisible(root)).toBe(true);
    expect(lastPath).toBe('/missions/op-broken-shield');

    // Cinematic open (1.8 s) -> briefing turn 1 (Cypher opens).
    await advance(2000);
    await tapGate(root);
    expect(voiceControl.playCalls).toHaveLength(1);
    expect(voiceControl.playCalls[0]).toContain('Orion Technologies');

    // Each turn: 0.3 s fetch, 2 s of audio, then a 0.4 s advance.
    // Turn 2 is Sentinel (topology), turn 3 is Patch (least privilege),
    // turn 4 is Cypher closing (console instructions).
    await advance(300 + 2000 + 500);
    expect(voiceControl.playCalls).toHaveLength(2);
    expect(voiceControl.playCalls[1]).toContain('topology');
    await advance(300 + 2000 + 500);
    expect(voiceControl.playCalls).toHaveLength(3);
    expect(voiceControl.playCalls[2]).toContain('least privilege');
    await advance(300 + 2000 + 500);
    expect(voiceControl.playCalls).toHaveLength(4);
    expect(voiceControl.playCalls[3]).toContain('Mission Console');

    // Past the last turn there is no equipment tour (the devices live only
    // in the terminal's 2D topology since 2026-11-17): once the last turn's
    // audio finishes (2 s) plus the 0.4 s advance, the hand-off starts.
    await advance(300 + 2000 + 500);
    // The briefing screen does NOT jump straight to the
    // terminal — the connecting transition shows first (1.2 s), then
    // "Connection established" (0.8 s), then the terminal page opens.
    expect(captionOf(root)).toBe('Connecting to the mission portal…');
    expect(lastPath).toBe('/missions/op-broken-shield');
    await advance(1200);
    expect(captionOf(root)).toBe('Connection established');
    await advance(800);
    expect(lastPath).toBe('/missions/op-broken-shield/terminal');
    expect(terminalVisible(root)).toBe(true);
    expect(voiceControl.playCalls).toHaveLength(4);

    await act(async () => { renderer.unmount(); });
  });

  it('plays each briefing turn in its speaker’s own pre-registered voice', async () => {
    // All three voices configured (the live backend state since
    // 22:36 EST): Cypher opens, Sentinel reads the topology turn,
    // Patch the security turn, Cypher closes with the console
    // instructions. The character is the second play() argument.
    voiceStatusControl.characters = { cypher: true, sentinel: true, patch: true };
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    await flush();
    await advance(2000);
    await tapGate(renderer.root);
    expect(voiceControl.playCalls).toHaveLength(1);
    await advance(300 + 2000 + 500);
    await advance(300 + 2000 + 500);
    await advance(300 + 2000 + 500);
    expect(voiceControl.playCalls).toHaveLength(4);
    expect(voiceControl.playChars).toEqual(['cypher', 'sentinel', 'patch', 'cypher']);
    // Briefing turns may spend the credits kept back from lesson read-aloud.
    expect(voiceControl.playPurposes.slice(-4)).toEqual(['briefing', 'briefing', 'briefing', 'briefing']);

    await act(async () => { renderer.unmount(); });
  });

  it('keeps each speaker’s voice with no backend voice config at all', async () => {
    // Only Cypher configured (the live state before 22:36 EST): every
    // turn — including Sentinel’s and Patch’s — reads in Cypher’s voice,
    // so the briefing is never silent; the camera and caption still say
    // who is speaking. This is the guard that protects the briefing if
    // a voice ID is ever unconfigured again.
    voiceStatusControl.characters = { cypher: true, sentinel: false, patch: false };
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    await flush();
    await advance(2000);
    await tapGate(renderer.root);
    expect(voiceControl.playCalls).toHaveLength(1);
    await advance(300 + 2000 + 500);
    await advance(300 + 2000 + 500);
    await advance(300 + 2000 + 500);
    expect(voiceControl.playCalls).toHaveLength(4);
    expect(voiceControl.playChars).toEqual(['cypher', 'sentinel', 'patch', 'cypher']);

    await act(async () => { renderer.unmount(); });
  });

  it('a resumed attempt redirects to the terminal immediately — no briefing', async () => {
    // By design: the briefing plays only on a fresh attempt. A resumed
    // learner is mid-mission, not watching an intro, so the briefing
    // screen hands them straight to the terminal.
    startControl.resumed = true;
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    await flush();
    expect(lastPath).toBe('/missions/op-broken-shield/terminal');
    expect(terminalVisible(renderer.root)).toBe(true);
    await advance(10000);
    expect(voiceControl.playCalls).toHaveLength(0);

    await act(async () => { renderer.unmount(); });
  });

  it('briefs a learner the terminal sent here, even though the attempt already exists', async () => {
    // Opening a mission's terminal directly on a brand-new attempt sends the
    // learner here (state.fromTerminal). The terminal's start created the
    // attempt, so this start reports it resumed: the briefing must still play
    // (every mission starts in the SOC room), then hand back as briefed.
    startControl.resumed = true;
    let renderer;
    await act(async () => {
      renderer = renderBriefing({ pathname: '/missions/op-broken-shield', state: { fromTerminal: true } });
    });
    await flush();
    expect(lastPath).toBe('/missions/op-broken-shield');
    await advance(2000);
    await tapGate(renderer.root);
    expect(voiceControl.playCalls).toHaveLength(1);

    await act(async () => { renderer.unmount(); });
  });

  it('replay briefs a resumed attempt instead of bypassing to the terminal', async () => {
    // 2026-12-16 live: Spencer's first briefing fast-forwarded silent,
    // creating the attempt — every later entry was "resumed" and went
    // straight to the terminal, so he could never hear it. The
    // terminal's Replay briefing button lands here with ?replay=1.
    startControl.resumed = true;
    let renderer;
    await act(async () => {
      renderer = renderBriefing('/missions/op-broken-shield?replay=1');
    });
    await flush();
    expect(lastPath).toBe('/missions/op-broken-shield');
    expect(terminalVisible(renderer.root)).toBe(false);
    await advance(2000);
    expect(gateButton(renderer.root)).not.toBeNull();
    await tapGate(renderer.root);
    expect(voiceControl.playCalls).toHaveLength(1);
    expect(voiceControl.playCalls[0]).toContain('Orion Technologies');

    await act(async () => { renderer.unmount(); });
  });

  it('every mission starts in the SOC room: the flood mission is briefed there, with no equipment tour', async () => {
    // Spencer 2026-11-17: every mission starts in the SOC room, where the
    // robots give the instructions. Operation Packet Flood has no devices
    // in the room (its evidence is a capture), so its briefing plays and
    // then hands off to the terminal with no equipment tour.
    defControl.def = FLOOD_DEF;
    let renderer;
    await act(async () => {
      renderer = renderBriefing('/missions/op-packet-flood');
    });
    await flush();
    expect(lastPath).toBe('/missions/op-packet-flood');
    expect(terminalVisible(renderer.root)).toBe(false);

    // Cinematic open (1.8 s) -> the flood briefing is spoken in the room.
    await advance(2000);
    await tapGate(renderer.root);
    expect(voiceControl.playCalls).toHaveLength(1);
    expect(voiceControl.playCalls[0]).toContain('flood of packets');

    // After the turn: no equipment tour, straight to the connecting hand-off.
    await advance(300 + 2000 + 500);
    expect(captionOf(renderer.root) || '').not.toMatch(/Equipment tour/);
    await advance(5000);
    expect(lastPath).toBe('/missions/op-packet-flood/terminal');

    await act(async () => { renderer.unmount(); });
  });

  it('runs the opening under reduced motion — the briefing speaks, then hands off (no freeze)', async () => {
    // Live defect (2026-11-16): with prefers-reduced-motion the whole
    // mission froze — no briefing, no showcase, robots still — because
    // the opening was skipped outright and ModelViewer never called the
    // scene tick. Reduced motion must only gentle the camera (the scene
    // cuts instead of gliding, no greeting tour); speech is not motion,
    // so the opening still plays.
    stubMatchMedia(true);
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    await flush();
    const root = renderer.root;

    // The opening started — not skipped (the old code set the phase to
    // 'done' before the first frame, so the caption was null).
    expect(captionOf(root)).toBeNull(); // no captions — voices only (2026-12-17)
    expect(skipVisible(root)).toBe(true);

    // Cinematic open (1.8 s) -> briefing turn 1 speaks.
    await advance(2000);
    await tapGate(root);
    expect(voiceControl.playCalls).toHaveLength(1);
    expect(voiceControl.playCalls[0]).toContain('Orion Technologies');

    // The rest of the briefing, then the hand-off to the terminal.
    await advance(300 + 2000 + 500);
    await advance(300 + 2000 + 500);
    await advance(300 + 2000 + 500);
    expect(voiceControl.playCalls).toHaveLength(4);
    await advance(300 + 2000 + 500);
    expect(captionOf(root)).toBe('Connecting to the mission portal…');

    await act(async () => { renderer.unmount(); });
  });

  it('the SOC room shows no mission devices — they live in the terminal 2D topology', async () => {
    // Spencer 2026-11-17: the router, the server and the two PCs are not in
    // the 3D room, for any mission; the learner works with them in 2D.
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    // The scene is React.lazy: let its module load before looking for it.
    await act(async () => { await import('@/components/three/MissionSocScene'); });
    await flush();
    const scene = renderer.root.findAll((n) => n.props && Array.isArray(n.props.devices));
    expect(scene.length).toBeGreaterThan(0);
    scene.forEach((n) => expect(n.props.devices).toEqual([]));
    await advance(2000);
    await tapGate(renderer.root);
    await advance(4 * (300 + 2000 + 500));
    expect(captionOf(renderer.root) || '').not.toMatch(/Equipment tour/);

    await act(async () => { renderer.unmount(); });
  });

  it('a stalled briefing turn still advances on the 60 s cap, even after a voice flip', async () => {
    // The cap lives in a ref, not in the phase effect's cleanup: the
    // effect re-runs on every voice flip, and a cleanup there cleared
    // the cap on the first flip — so a turn whose voice actually
    // started was never guarded. Stall the voice (audio starts, then
    // never ends) and the turn must still advance at 60 s.
    voiceControl.stall = true;
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    await flush();
    const root = renderer.root;
    expect(captionOf(root)).toBeNull(); // no captions — voices only (2026-12-17)
    // Cinematic open (1.8 s) -> briefing turn 1 starts and stalls: the
    // mock flips loading -> playing at 0.3 s, then never ends.
    await advance(2000);
    await tapGate(root);
    expect(voiceControl.playCalls).toHaveLength(1);
    // 59 s into the turn the cap has not fired yet.
    await jump(59000);
    expect(voiceControl.playCalls).toHaveLength(1);
    // Past 60 s from the turn start the cap advances to turn 2.
    await jump(2000);
    expect(voiceControl.playCalls).toHaveLength(2);
    expect(voiceControl.playCalls[1]).toContain('topology');

    await act(async () => { renderer.unmount(); });
  }, 30000);

  it('gate holds before turn 1: nothing plays or advances until the tap', async () => {
    // 2026-12-16 live (twice): auto-playing turn 1 on entry left iOS
    // audio suspended and the introduction fast-forwarded silent to
    // "Connection established". The gate must hold indefinitely.
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    await flush();
    await advance(2000);
    expect(gateButton(renderer.root)).not.toBeNull();
    expect(voiceControl.playCalls).toHaveLength(0);
    await advance(20000);
    expect(voiceControl.playCalls).toHaveLength(0);
    expect(lastPath).toBe('/missions/op-broken-shield');
    expect(gateButton(renderer.root)).not.toBeNull();
    await tapGate(renderer.root);
    expect(voiceControl.playCalls).toHaveLength(1);
    expect(gateButton(renderer.root)).toBeNull();
    await act(async () => { renderer.unmount(); });
  });

  it('a turn whose play() never plays does not advance', async () => {
    // Error-path shape: play() returns with loading/playing/
    // needsGesture all false. That must not read as "turn finished".
    voiceControl.neverPlay = true;
    let renderer;
    await act(async () => {
      renderer = renderBriefing();
    });
    await flush();
    await advance(2000);
    await tapGate(renderer.root);
    expect(voiceControl.playCalls).toHaveLength(1);
    await advance(10000);
    expect(voiceControl.playCalls).toHaveLength(1);
    expect(lastPath).toBe('/missions/op-broken-shield');
    await act(async () => { renderer.unmount(); });
  });
});
