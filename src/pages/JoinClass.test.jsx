import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderToString } from 'react-dom/server';
import TestRenderer, { act } from 'react-test-renderer';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ClassForm, endOfDay } from './admin/Classes';
import JoinClass, { JoinClassView } from './JoinClass';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock('@/lib/AuthContext', () => ({ useAuth: () => ({ isAuthenticated: true, isLoadingAuth: false, signInWith() {} }) }));
vi.mock('@/components/Seo', () => ({ default: () => null }));

const INFO = { school_name: 'Collège Test', class_name: 'AEC 1', ends_at: '2030-01-31T17:00:00+00:00', ended: false, full: false, joined: false };
const view = (info, props = {}) => renderToString(
  <MemoryRouter><JoinClassView info={{ ...INFO, ...info }} onJoin={() => {}} onLeave={() => {}} {...props} /></MemoryRouter>,
);

describe('JoinClassView', () => {
  it('shows what the teacher sees, and joining waits for consent', () => {
    const html = view({});
    expect(html).toContain('What your teacher can see');
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>.*Join the class/);
  });
  it('signed out: asks to sign in instead of offering the form', () => {
    const html = view({}, { signIn: <span>sign-in buttons</span> });
    expect(html).toContain('sign-in buttons');
    expect(html).not.toContain('type="checkbox"');
  });
  it('full or ended: no way to join', () => {
    for (const [state, text] of [[{ full: true }, 'This class is full'], [{ ended: true }, 'This class has ended']]) {
      expect(view(state)).toContain(text);
      expect(view(state)).not.toContain('type="checkbox"');
    }
  });
  it('a member can leave, even when the class is full', () => {
    expect(view({ joined: true, full: true })).toContain('Leave the class');
  });
});

describe('JoinClass page', () => {
  const assign = vi.fn();
  let calls;
  beforeEach(() => {
    calls = [];
    vi.stubGlobal('window', { location: { assign }, addEventListener() {}, removeEventListener() {} });
    vi.stubGlobal('fetch', vi.fn(async (url, options = {}) => {
      calls.push([options.method || 'GET', url, options.body]);
      if (url.includes('/school/join/') && options.method === 'POST') return { ok: false, status: 409, json: async () => ({}) };
      if (url.includes('/school/join/')) return { ok: true, json: async () => INFO };
      return { ok: false, status: 404 };
    }));
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  it('sends the consent, and explains it when the last seat is gone', async () => {
    let page;
    await act(async () => {
      page = TestRenderer.create(
        <MemoryRouter initialEntries={['/join/abc']}><Routes><Route path="/join/:code" element={<JoinClass />} /></Routes></MemoryRouter>,
      );
    });
    await act(async () => { page.root.findByProps({ type: 'checkbox' }).props.onChange({ target: { checked: true } }); });
    await act(async () => { page.root.findByType('form').props.onSubmit({ preventDefault() {} }); });
    expect(calls).toContainEqual(['POST', '/api/school/join/abc', '{"consent":true}']);
    expect(page.root.findByProps({ role: 'alert' }).children.join('')).toContain('This class is full');
    expect(assign).not.toHaveBeenCalled();
    act(() => page.unmount());
  });
});

describe('admin class form', () => {
  it('runs access to the end of the chosen day, and shows that same day when editing', () => {
    const ends_at = endOfDay('2027-02-15');
    expect(new Date(ends_at).getHours()).toBe(23);
    const html = renderToString(<ClassForm item={{ seats: 20, ends_at, ai_enabled: false }} onSubmit={() => {}} submitLabel="Save" />);
    expect(html).toContain('value="2027-02-15"');
    expect(html).not.toContain('name="school_name"');
  });
});
