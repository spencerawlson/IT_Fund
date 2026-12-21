import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  getDeckCards,
  getDeckContent,
  getLessonContent,
  getModuleNote,
  fetchExam,
  fetchExamLang,
  getFreeLessonContentSync,
  fetchDiagnostic,
  submitDiagnostic,
  resolveCards,
  clearContentCache,
  lessonTextFromContent,
  ContentError,
} from './content';
import { getDeck } from '../data/academy';

// The entitled content service is the boundary between the public bundle
// (free content only) and the API (premium content, entitlement-checked).
// These tests mock fetch; they never touch the network or the backend.

const premiumDeck = {
  deck: { id: 'cissp-d3', title: 'Security Architecture' },
  cards: [
    { id: 'cissp-d3-0', deckId: 'cissp-d3', trackId: 'cissp', q: 'Premium Q?', a: 'Premium A', e: 'Why', wrong: ['W1', 'W2', 'W3'] },
    { id: 'cissp-d3-1', deckId: 'cissp-d3', trackId: 'cissp', q: 'Premium Q2?', a: 'Premium A2', e: 'Why2', wrong: ['W1', 'W2', 'W3'] },
  ],
  puzzles: [],
};

function mockFetch(handler) {
  vi.stubGlobal('fetch', vi.fn(handler));
}

function okJson(payload) {
  return async () => ({ ok: true, status: 200, json: async () => payload });
}

beforeEach(() => { clearContentCache(); });
afterEach(() => { vi.unstubAllGlobals(); });

describe('bundled premium stubs carry no bodies', () => {
  it('a premium deck in the public module has stubs, not questions', () => {
    const deck = getDeck('cissp-d3');
    expect(deck).toBeDefined();
    expect(deck.cards.length).toBeGreaterThan(0);
    for (const card of deck.cards) {
      expect(card.q).toBeUndefined();
      expect(card.a).toBeUndefined();
      expect(card.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
      expect(Number.isInteger(card.rev) && card.rev >= 1).toBe(true);
      expect(card.legacyId === undefined || typeof card.legacyId === 'string').toBe(true); // post-migration cards have no legacyId
    }
    // cissp-d3 has no puzzles; cissp-d1 does — its stubs carry exactly
    // {id, legacyId, deckId} and no puzzle bodies.
    const withPuzzles = getDeck('cissp-d1');
    expect(withPuzzles.puzzles.length).toBeGreaterThan(0);
    for (const puzzle of withPuzzles.puzzles) {
      expect(Object.keys(puzzle).sort()).toEqual(['deckId', 'id', 'legacyId']);
      expect(puzzle.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    }
  });
});

describe('getDeckCards / getDeckContent', () => {
  it('returns bundled cards for a free deck without fetching', async () => {
    mockFetch(vi.fn());
    const cards = await getDeckCards('net-osi');
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) {
      expect(typeof card.q).toBe('string');
      expect(typeof card.a).toBe('string');
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it('fetches a premium deck with the session cookie', async () => {
    mockFetch(okJson(premiumDeck));
    const { deck, cards, puzzles } = await getDeckContent('cissp-d3');
    expect(fetch).toHaveBeenCalledWith('/api/content/deck/cissp-d3', { credentials: 'include' });
    expect(deck.id).toBe('cissp-d3');
    expect(cards).toHaveLength(2);
    expect(cards[0].q).toBe('Premium Q?');
    expect(puzzles).toEqual([]);
  });

  it('caches a deck: the second call does not fetch again', async () => {
    mockFetch(okJson(premiumDeck));
    await getDeckCards('cissp-d3');
    await getDeckCards('cissp-d3');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('surfaces a 402 as a ContentError with the status', async () => {
    mockFetch(async () => ({ ok: false, status: 402, json: async () => ({ detail: 'Subscription required' }) }));
    await expect(getDeckCards('cissp-d3')).rejects.toMatchObject({ status: 402 });
    try {
      await getDeckCards('cissp-d3');
    } catch (err) {
      expect(err).toBeInstanceOf(ContentError);
    }
  });

  it('a failed fetch is not cached: the next call retries', async () => {
    mockFetch(async () => ({ ok: false, status: 503, json: async () => ({}) }));
    await expect(getDeckCards('cissp-d3')).rejects.toMatchObject({ status: 503 });
    mockFetch(okJson(premiumDeck));
    const cards = await getDeckCards('cissp-d3');
    expect(cards).toHaveLength(2);
  });

  // Flashcards i18n: lang threads to the API, cache is per-lang, and the
  // served lang/counts come back. Premium decks are untranslated (English
  // reported); the free decks ship complete fr/es in the bundle.
  it('threads lang to the premium deck API and caches per language', async () => {
    mockFetch(okJson({ ...premiumDeck, lang: 'en', translatedCards: 0, cardCount: 2 }));
    const fr = await getDeckContent('cissp-d3', 'fr');
    expect(fetch).toHaveBeenCalledWith('/api/content/deck/cissp-d3?lang=fr', { credentials: 'include' });
    expect(fr.lang).toBe('en');
    expect(fr.translatedCards).toBe(0);
    await getDeckContent('cissp-d3', 'fr');
    expect(fetch).toHaveBeenCalledTimes(1); // same lang: cached
    await getDeckContent('cissp-d3');
    expect(fetch).toHaveBeenCalledTimes(2); // English is a separate entry
    expect(fetch).toHaveBeenLastCalledWith('/api/content/deck/cissp-d3', { credentials: 'include' });
  });

  it('free deck serves bundled fr/es complete, same card UUIDs', async () => {
    mockFetch(vi.fn());
    const fr = await getDeckContent('net-osi', 'fr');
    expect(fetch).not.toHaveBeenCalled(); // free decks never hit the API
    expect(fr.lang).toBe('fr');
    expect(fr.translatedCards).toBe(fr.cardCount);
    expect(fr.cardCount).toBe(12);
    expect(fr.cards[0].q).toBe('La couche 1 du modèle OSI est la…');
    expect(fr.cards.map((c) => c.id)).toEqual(getDeck('net-osi').cards.map((c) => c.id));
    expect(fr.translatedPuzzles).toBe(fr.puzzleCount);
    expect(fr.puzzleCount).toBe(2);
    const es = await getDeckContent('net-osi', 'es');
    expect(es.lang).toBe('es');
    expect(es.translatedCards).toBe(12);
    expect(es.cards[0].q).toBe('La capa 1 de OSI es la…');
  });
});

describe('getLessonContent', () => {
  it('returns bundled reading for a free lesson without fetching', async () => {
    mockFetch(vi.fn());
    const { content, cipherNote } = await getLessonContent('net-osi');
    expect(content).toBeTruthy();
    expect(fetch).not.toHaveBeenCalled();
    expect(cipherNote === null || typeof cipherNote === 'string').toBe(true);
  });

  it('fetches a premium lesson body', async () => {
    const payload = { content: { learn: [{ heading: 'H', body: ['B'] }] }, cipherNote: 'Remember this.' };
    mockFetch(okJson(payload));
    const result = await getLessonContent('cissp-d3');
    expect(fetch).toHaveBeenCalledWith('/api/content/lesson/cissp-d3', { credentials: 'include' });
    expect(result.content.learn[0].heading).toBe('H');
    expect(result.cipherNote).toBe('Remember this.');
  });
});

describe('getModuleNote', () => {
  it('returns the full note when entitled', async () => {
    mockFetch(okJson({ body: 'Full note.', example: 'Ex.', tip: 'Tip.' }));
    const note = await getModuleNote('some-concept', 'Short detail.');
    expect(note.body).toBe('Full note.');
    expect(note.example).toBe('Ex.');
  });

  it('falls back to the short detail on 402', async () => {
    mockFetch(async () => ({ ok: false, status: 402, json: async () => ({}) }));
    const note = await getModuleNote('some-concept', 'Short detail.');
    expect(note).toEqual({ body: 'Short detail.' });
  });
});

describe('fetchExam', () => {
  it('asks the API for a fresh exam for the cert', async () => {
    const payload = { questions: [{ id: 'q-0', domain: 1, card: { id: 'c-0' }, options: ['A'], correct: 0 }], quotas: { 1: 1 }, shortfalls: [] };
    mockFetch(okJson(payload));
    const result = await fetchExam('secplus');
    expect(fetch).toHaveBeenCalledWith('/api/content/exam/secplus', { credentials: 'include' });
    expect(result.questions).toHaveLength(1);
  });

  it('threads lang to the exam API (all-or-nothing server-side)', async () => {
    const payload = { questions: [], quotas: {}, shortfalls: [], lang: 'en' };
    mockFetch(okJson(payload));
    const result = await fetchExam('secplus', 'fr');
    expect(fetch).toHaveBeenCalledWith('/api/content/exam/secplus?lang=fr', { credentials: 'include' });
    expect(result.lang).toBe('en');
  });
});

describe('fetchExamLang', () => {
  it('asks which language the pool serves, without building an exam', async () => {
    mockFetch(okJson({ cert: 'cissp', requestedLang: 'fr', lang: 'en' }));
    const result = await fetchExamLang('cissp', 'fr');
    expect(fetch).toHaveBeenCalledWith('/api/content/exam/cissp/lang?lang=fr', { credentials: 'include' });
    expect(result.lang).toBe('en');
  });
});

describe('getFreeLessonContentSync practice language', () => {
  it('serves bundled fr practice cards/puzzles with counts, not English', () => {
    const fr = getFreeLessonContentSync('net-osi', 'fr');
    expect(fr.deckLang).toBe('fr');
    expect(fr.translatedCards).toBe(fr.cardCount);
    expect(fr.translatedPuzzles).toBe(fr.puzzleCount);
    expect(fr.deckCards[0].q).toBe('La couche 1 du modèle OSI est la…');
  });
});

describe('diagnostic lang threading', () => {
  it('fetchDiagnostic threads lang and defaults to English', async () => {
    mockFetch(okJson({ questions: [], lang: 'fr' }));
    const result = await fetchDiagnostic('fr');
    expect(fetch).toHaveBeenCalledWith('/api/content/cissp-diagnostic?lang=fr', { credentials: 'include' });
    expect(result.lang).toBe('fr');
    mockFetch(okJson({ questions: [], lang: 'en' }));
    await fetchDiagnostic();
    expect(fetch).toHaveBeenCalledWith('/api/content/cissp-diagnostic', { credentials: 'include' });
  });

  it('submitDiagnostic threads lang to the score endpoint', async () => {
    mockFetch(okJson({ total: 40, correct: 0, lang: 'es' }));
    const result = await submitDiagnostic({ q1: 0 }, 'es');
    expect(fetch).toHaveBeenCalledWith(
      '/api/content/cissp-diagnostic/score?lang=es',
      expect.objectContaining({ method: 'POST', body: JSON.stringify({ answers: { q1: 0 } }) }),
    );
    expect(result.lang).toBe('es');
  });
});

describe('resolveCards', () => {
  it('resolves stubs to full cards, fetching each deck once', async () => {
    mockFetch(okJson(premiumDeck));
    const stubs = [{ id: 'cissp-d3-0', deckId: 'cissp-d3', trackId: 'cissp' }, { id: 'cissp-d3-1', deckId: 'cissp-d3', trackId: 'cissp' }];
    const resolved = await resolveCards(stubs);
    expect(resolved.map((c) => c.id)).toEqual(['cissp-d3-0', 'cissp-d3-1']);
    expect(resolved[0].q).toBe('Premium Q?');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('drops stubs whose deck cannot be read and keeps the rest', async () => {
    mockFetch(async (url) => (
      url.includes('cissp-d3')
        ? { ok: true, status: 200, json: async () => premiumDeck }
        : { ok: false, status: 402, json: async () => ({}) }
    ));
    const stubs = [
      { id: 'cissp-d3-0', deckId: 'cissp-d3', trackId: 'cissp' },
      { id: 'cissp-d1-0', deckId: 'cissp-d1', trackId: 'cissp' },
    ];
    const resolved = await resolveCards(stubs);
    expect(resolved.map((c) => c.id)).toEqual(['cissp-d3-0']);
  });

  it('resolves free-deck stubs from the bundle without fetching', async () => {
    mockFetch(vi.fn());
    const free = getDeck('net-osi');
    const stubs = free.cards.slice(0, 2).map((c) => ({ id: c.id, deckId: c.deckId, trackId: c.trackId }));
    const resolved = await resolveCards(stubs);
    expect(resolved).toHaveLength(2);
    expect(resolved[0].q).toBe(free.cards[0].q);
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe('lessonTextFromContent', () => {
  // Shaped like lesson 3.3 (net-security): Overview + Learn + architecture
  // + examples + cheat sheet — the reading body the student sees on the
  // page, and the only text Cypher may explain from.
  const lesson = {
    overview: [
      'Attackers who get onto a network, even as a guest, often start at Layer 2, where many switches trust by default.',
      'This lesson covers the classic Layer 2 attacks and their switch defences.',
    ],
    learn: [
      {
        heading: 'Layer 2 attacks and defences',
        body: [
          'DHCP snooping drops untrusted DHCP replies.',
          { stack: { title: 'The OSI model, top to bottom', items: [
            { badge: 'L7', name: 'Application', does: 'Where users live.', examples: 'HTTP, DNS' },
            { badge: 'L2', name: 'Data Link', does: 'Switching and framing.', examples: 'Ethernet' },
          ] } },
        ],
      },
    ],
    architecture: {
      diagram: '+---+\n| X |\n+---+',
      caption: 'A screened subnet sits between two firewalls.',
    },
    examples: [
      { title: 'DHCP starvation', code: 'dhcp-starve --interface eth0', explanation: 'The attacker exhausts the pool.' },
    ],
    cheatSheet: [['DHCP snooping', 'Drops untrusted DHCP replies.']],
  };

  it('flattens the reading body in page order', () => {
    const text = lessonTextFromContent(lesson);
    for (const fragment of [
      'Attackers who get onto a network',
      'Layer 2 attacks and defences',
      'DHCP snooping drops untrusted DHCP replies.',
      'The OSI model, top to bottom',
      'Application — Where users live. — Examples: HTTP, DNS',
      'A screened subnet sits between two firewalls.',
      'DHCP starvation',
      'dhcp-starve --interface eth0',
      'The attacker exhausts the pool.',
      'DHCP snooping: Drops untrusted DHCP replies.',
    ]) {
      expect(text).toContain(fragment);
    }
    // The ASCII diagram itself is not text the tutor should quote.
    expect(text).not.toContain('+---+');
    // Page order: overview first, cheat sheet last.
    expect(text.indexOf('Attackers who get onto a network')).toBeLessThan(text.indexOf('DHCP snooping:'));
  });

  it('returns empty text with no reading body', () => {
    expect(lessonTextFromContent(null)).toBe('');
    expect(lessonTextFromContent(undefined)).toBe('');
    expect(lessonTextFromContent({})).toBe('');
    expect(lessonTextFromContent({ content: null })).toBe('');
  });

  it('caps the text at 12,000 chars', () => {
    const big = { overview: ['x'.repeat(20000)] };
    const text = lessonTextFromContent(big);
    expect(text.length).toBeLessThanOrEqual(12000 + '[Lesson text truncated]'.length + 1);
    expect(text).toContain('[Lesson text truncated]');
  });
});
