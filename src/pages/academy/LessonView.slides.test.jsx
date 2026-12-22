import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AuthProvider } from '@/lib/AuthContext';
import LessonView, { walkthroughVideoFor, musiclessVideoUrl, readMusicPref, MUSIC_PREF_KEY } from './LessonView';

// react-test-renderer needs the act environment flag in a DOM-less run.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ANON_AUTH = { user: null, isLoadingAuth: false, authChecked: true };

// The lesson page loads its body through the content API, so the API is
// stubbed per lesson — with a derived slide deck attached, exactly as the
// export pipeline produces it. Subscription is a mutable mock so each test
// picks its own state. Written BEFORE the carousel wiring and observed
// failing on pristine code (LessonView renders no carousel at all).
const mockSubscription = { subscribed: true, loading: false, free: new Set(['tf-iac-basics', 'net-osi']) };

const mockContent = {
  'tf-iac-basics': {
    overview: ['OSI overview.'],
    learn: [{ heading: 'Layers', body: ['Each layer adds its own header.'] }],
    architecture: null,
    examples: [],
    cheatSheet: [],
    slides: [
      { title: 'Overview', caption: 'The OSI model has seven layers.', diagram: { template: 'layers', labels: ['Physical', 'Data Link'] } },
      { title: 'Layers', caption: 'Each layer adds its own header.', diagram: { template: 'flow', labels: [] } },
    ],
  },
  // Premium lesson with no walkthrough video (py-files-errors/py-oop/
  // py-automation gained videos Dec 22, which suppresses Slides):
  // slides/paywall fixture.
  'tf-core-workflow': {
    overview: ['Ports overview.'],
    learn: [{ heading: 'Well-known ports', body: ['Port 443 is HTTPS.'] }],
    architecture: null,
    examples: [],
    cheatSheet: [],
    slides: [
      { title: 'Overview', caption: 'Ports identify services.', diagram: { template: 'concept', labels: [] } },
      { title: 'Well-known ports', caption: 'Port 443 is HTTPS.', diagram: { template: 'flow', labels: [] } },
    ],
  },
  // Has a verbatim video in WALKTHROUGH_VIDEO_FOR: slides must not render.
  'net-osi': {
    overview: ['OSI overview.'],
    learn: [{ heading: 'Layers', body: ['Each layer adds its own header.'] }],
    architecture: null,
    examples: [],
    cheatSheet: [],
    slides: [
      { title: 'Overview', caption: 'The OSI model has seven layers.', diagram: { template: 'layers', labels: ['Physical', 'Data Link'] } },
    ],
  },
};

vi.mock('@/lib/academy', () => ({
  useAcademy: () => ({ resume: null, lessons: {} }),
}));
vi.mock('@/lib/subscription', () => ({
  useSubscription: () => ({ subscribed: mockSubscription.subscribed, loading: mockSubscription.loading }),
  isLessonFree: (id) => mockSubscription.free.has(id),
  isLabFree: (id) => id === 'net-vlan-001' || id === 'py-basics-001',
  // Mirrors the real free sets in @/lib/subscription (UpgradePrompt reads FREE_LABS).
  FREE_LABS: new Set(['net-vlan-001', 'py-basics-001']),
}));
// AuthProvider's visibilitychange effect needs a DOM; the paywall only reads
// isAuthenticated, so stub the context (anonymous) instead of mounting it.
vi.mock('@/lib/AuthContext', () => ({
  AuthProvider: ({ children }) => children,
  useAuth: () => ({ isAuthenticated: false }),
}));
vi.mock('@/lib/content', () => ({
  getLessonContent: async (id) => ({
    content: mockContent[id] || { overview: ['Overview.'], learn: [], architecture: null, examples: [], cheatSheet: [] },
    cipherNote: null,
  }),
  getDeckContent: async () => ({ deck: {}, cards: [], puzzles: [] }),
  lessonTextFromContent: () => '',
  // No sync seeding in the stubbed world: the async mock above provides
  // the stub bodies (the real bundle content would break the stub
  // assertions), as before.
  getFreeLessonContentSync: () => null,
}));
vi.mock('@/hooks/useDocumentTitle', () => ({ default: () => {} }));
vi.mock('@/components/academy/tutor/CypherLessonPanel', () => ({ default: () => null }));
// The deck's Cypher integration point: a marker proves it is wired to the slide on screen.
vi.mock('@/components/academy/tutor/CypherSlideExplain', () => ({ default: ({ slide }) => `explain:${slide.title}` }));

async function flush(times = 5) {
  for (let i = 0; i < times; i++) {
    await act(async () => { await new Promise((r) => setTimeout(r, 0)); });
  }
}

async function renderLesson(lessonId) {
  let root;
  act(() => {
    root = TestRenderer.create(
      <AuthProvider initialAuth={ANON_AUTH}>
        <ThemeProvider>
          <StaticRouter location={`/academy/lessons/${lessonId}`}>
            <Routes>
              <Route path="/academy/lessons/:lessonId" element={<LessonView />} />
            </Routes>
          </StaticRouter>
        </ThemeProvider>
      </AuthProvider>,
    );
  });
  await flush();
  return root;
}

describe('LessonView slide carousel', () => {
  beforeEach(() => {
    mockSubscription.subscribed = true;
    mockSubscription.loading = false;
  });

  // The switch's radios, in order: Read, Slides.
  function chooseView(root, label) {
    const radios = root.root.findAll((n) => n.props?.role === 'radio' && n.type === 'button');
    const radio = radios[{ Read: 0, Slides: 1 }[label]];
    act(() => { radio.props.onClick(); });
  }

  it('opens on Read: the full text, a Read/Slides switch, and no stacked deck', async () => {
    mockSubscription.subscribed = false; // free lesson: no subscription needed
    const root = await renderLesson('tf-iac-basics');
    const out = JSON.stringify(root.toJSON());
    expect(out).toContain('How do you want to learn this?');
    expect(out).toContain('OSI overview.');
    expect(out).toContain('Each layer adds its own header.');
    // One view at a time: the deck is not shown under the text.
    expect(out).not.toContain('Slide 1 of 2');
    const radios = root.root.findAll((n) => n.props?.role === 'radio' && n.type === 'button');
    expect(radios.map((r) => r.props['aria-checked'])).toEqual([true, false]);
  });

  it('Slides swaps the text for the deck on a free lesson, and Read swaps back', async () => {
    mockSubscription.subscribed = false;
    const root = await renderLesson('tf-iac-basics');
    chooseView(root, 'Slides');
    let out = JSON.stringify(root.toJSON());
    expect(out).toContain('Slide 1 of 2');
    expect(out).toContain('The OSI model has seven layers.');
    expect(out).not.toContain('OSI overview.'); // the reading text is not shown twice
    expect(out).toContain('Read the full lesson');
    expect(out).toContain('explain:Overview'); // Cypher integration point, for the current slide
    chooseView(root, 'Read');
    out = JSON.stringify(root.toJSON());
    expect(out).toContain('OSI overview.');
    expect(out).not.toContain('Slide 1 of 2');
  });

  it('shows the deck on a premium lesson for a subscriber who picks Slides', async () => {
    mockSubscription.subscribed = true;
    const root = await renderLesson('tf-core-workflow');
    chooseView(root, 'Slides');
    const out = JSON.stringify(root.toJSON());
    expect(out).toContain('Slide 1 of 2');
    expect(out).toContain('Ports identify services.');
  });

  it('a non-subscriber on a premium lesson sees the paywall and NO slides', async () => {
    mockSubscription.subscribed = false;
    const root = await renderLesson('tf-core-workflow');
    const out = JSON.stringify(root.toJSON());
    expect(out).toContain('Premium content');
    expect(out).not.toContain('Ports identify services.');
    expect(out).not.toContain('Slide 1 of 2');
  });

  it('a lesson with a video has no Slides mode or nav, Read text shows', async () => {
    mockSubscription.subscribed = false; // net-osi is free in the mock
    const root = await renderLesson('net-osi');
    const out = JSON.stringify(root.toJSON());
    expect(out).toContain('OSI overview.');
    expect(out).not.toContain('How do you want to learn this?');
    expect(out).not.toContain('Slide 1 of 1');
    expect(out).not.toContain('The OSI model has seven layers.');
    const radios = root.root.findAll((n) => n.props?.role === 'radio' && n.type === 'button');
    expect(radios).toHaveLength(0);
    const navLinks = root.root.findAll((n) => n.type === 'a' && n.props?.href === '#slides');
    expect(navLinks).toHaveLength(0);
  });
});

describe('walkthroughVideoFor language selection', () => {
  it('picks native FR/ES videos with posters, EN fallback where one exists', () => {
    expect(walkthroughVideoFor('sec-malware', 'fr').url).toContain('sec-malware-fr-verbatim-16x9.mp4');
    expect(walkthroughVideoFor('sec-malware', 'es').poster).toBe('/sec-malware-es-video-poster.jpg');
    expect(walkthroughVideoFor('sec-concepts', 'fr').url).toContain('sec-concepts-fr-');
    expect(walkthroughVideoFor('sec-malware', 'en').url).toContain('sec-malware-verbatim-16x9-faststart.mp4');
    expect(walkthroughVideoFor('net-osi', 'fr').url).toContain('net-osi-fr-verbatim-16x9.mp4');
    expect(walkthroughVideoFor('net-osi', 'fr').poster).toBe('/net-osi-fr-video-poster.jpg');
    expect(walkthroughVideoFor('net-osi', 'en').url).toContain('net-osi-verbatim-16x9-faststart.mp4');
    expect(walkthroughVideoFor('lx-cli', 'es').url).toContain('lx-cli-es-verbatim-16x9.mp4');
    expect(walkthroughVideoFor('lx-cli', 'es').poster).toBe('/lx-cli-es-video-poster.jpg');
    expect(walkthroughVideoFor('it-hardware', 'fr').url).toContain('it-hardware-fr-verbatim-16x9.mp4');
    expect(walkthroughVideoFor('it-what-is-it', 'es').url).toContain('it-what-is-it-es-verbatim-16x9.mp4');
    expect(walkthroughVideoFor('lx-cli', 'en').url).toContain('lx-cli-verbatim-16x9.mp4');
    expect(walkthroughVideoFor('lx-cli', 'en').poster).toBe('/lx-cli-video-poster.jpg');
    expect(walkthroughVideoFor('rt-routing-security', 'fr').url).toContain('rt-routing-security-fr-verbatim-16x9.mp4');
    expect(walkthroughVideoFor('rt-routing-security', 'fr').poster).toBe('/rt-routing-security-fr-video-poster.jpg');
    expect(walkthroughVideoFor('rt-routing-security', 'es').url).toContain('rt-routing-security-es-verbatim-16x9.mp4');
    expect(walkthroughVideoFor('rt-routing-security', 'es').poster).toBe('/rt-routing-security-es-video-poster.jpg');
    expect(walkthroughVideoFor('rt-routing-security', 'en').url).toContain('rt-routing-security-verbatim-16x9.mp4');
  });
});

describe('background music toggle', () => {
  it('derives the music-free twin key for EN and FR/ES videos', () => {
    expect(musiclessVideoUrl('https://x.r2.dev/sec-malware-verbatim-16x9-faststart.mp4'))
      .toBe('https://x.r2.dev/sec-malware-verbatim-16x9-faststart-nomusic.mp4');
    expect(musiclessVideoUrl('https://x.r2.dev/net-osi-fr-verbatim-16x9.mp4'))
      .toBe('https://x.r2.dev/net-osi-fr-verbatim-16x9-nomusic.mp4');
    expect(musiclessVideoUrl('https://example.com/watch?v=1')).toBe('https://example.com/watch?v=1');
  });
  it('remembers the choice, defaulting to music on', () => {
    const store = {};
    globalThis.window = { localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } } };
    expect(readMusicPref()).toBe(true);
    store[MUSIC_PREF_KEY] = 'off';
    expect(readMusicPref()).toBe(false);
    store[MUSIC_PREF_KEY] = 'on';
    expect(readMusicPref()).toBe(true);
    delete globalThis.window;
  });
});
