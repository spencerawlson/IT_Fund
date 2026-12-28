import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { toCsv } from '@/lib/classCsv';
import Teach from './Teach';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const auth = vi.hoisted(() => ({ isAuthenticated: true, isLoadingAuth: false, signInWith: vi.fn() }));
vi.mock('@/lib/AuthContext', () => ({ useAuth: () => auth }));
vi.mock('@/components/Seo', () => ({ default: () => null }));

const STUDENT = { id: 'u1', display_name: 'Ana', email: 'ana@example.com', last_active: '2027-01-10T15:00:00+00:00', lessons_passed: 3, labs_completed: 1, exams: [{ exam: 'Security+', best: 84, attempts: 2 }] };
const CLASS = { id: 'c1', school_name: 'Collège Test', class_name: 'AEC 1', seats: 20, ends_at: '2027-02-15T17:00:00+00:00', join_code: 'old', students: [STUDENT] };

describe('teacher page', () => {
  let classes;
  let posts;
  const confirm = vi.fn();
  beforeEach(() => {
    auth.isAuthenticated = true;
    classes = [CLASS];
    posts = [];
    vi.stubGlobal('window', { location: { origin: 'https://x.test' }, confirm });
    vi.stubGlobal('fetch', vi.fn(async (url, options = {}) => {
      if (options.method === 'POST') { posts.push(url); classes = [{ ...CLASS, join_code: 'new', students: [] }]; }
      return { ok: true, json: async () => (url.endsWith('/teaching') ? { classes } : { providers: ['google'] }) };
    }));
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  const mount = async () => {
    let page;
    await act(async () => { page = TestRenderer.create(<Teach />); });
    return page;
  };
  const text = (page) => JSON.stringify(page.toJSON());

  it('lists the students, and removes one only after confirmation', async () => {
    const page = await mount();
    expect(text(page)).toContain('Security+: 84% best (2 attempts)');
    const remove = () => page.root.findByProps({ 'aria-label': 'Remove Ana from the class' }).props.onClick();
    confirm.mockReturnValueOnce(false);
    await act(async () => { await remove(); });
    expect(posts).toEqual([]);
    confirm.mockReturnValueOnce(true);
    await act(async () => { await remove(); });
    expect(posts).toEqual(['/api/school/teaching/c1/remove/u1']);
    expect(text(page)).toContain('https://x.test/join/new');
    expect(text(page)).not.toContain('ana@example.com');
  });

  it('signed out: signs in and comes back here', async () => {
    auth.isAuthenticated = false;
    const page = await mount();
    act(() => { page.root.findAllByType('button')[0].props.onClick(); });
    expect(auth.signInWith).toHaveBeenCalledWith('google', '/teach');
  });

  it('explains it when this account teaches no class', async () => {
    classes = [];
    expect(text(await mount())).toContain('No running class is linked to this account');
  });
});

describe('class CSV', () => {
  it('quotes values, disarms formulas and uses the separator Excel expects', () => {
    expect(toCsv([['=HYPERLINK("x")', 'a;b', 3]], 'fr')).toBe('\uFEFF"\'=HYPERLINK(""x"")";"a;b";"3"\r\n');
    expect(toCsv([['é', '']], 'en')).toBe('\uFEFF"é",""\r\n');
  });
});
