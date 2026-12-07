import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/components/ThemeProvider';
import { CoursesIndex, ModuleDetail } from './Courses';

// react-test-renderer needs the act environment flag in a DOM-less run.
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// Mounted: the module page reads progress from useAcademy; an empty state
// (no lessons, no bosses) renders every lesson row as not-started.
vi.mock('@/lib/academy', () => ({
  useAcademy: () => ({ resume: null, lessons: {}, bosses: {} }),
  bossKey: (trackId, tier) => `${trackId}:${tier}`,
  BOSS_PASS_PCT: 80,
}));

async function flush(times = 5) {
  for (let i = 0; i < times; i++) {
    await act(async () => { await new Promise((r) => setTimeout(r, 0)); });
  }
}

async function renderModule(courseSlug, moduleSlug) {
  let root;
  act(() => {
    root = TestRenderer.create(
      <ThemeProvider>
        <StaticRouter location={`/academy/courses/${courseSlug}/${moduleSlug}`}>
          <Routes>
            <Route path="/academy/courses/:courseSlug/:moduleSlug" element={<ModuleDetail />} />
          </Routes>
        </StaticRouter>
      </ThemeProvider>,
    );
  });
  await flush();
  return root;
}

describe('ModuleDetail breadcrumbs (navigation fix, 2026-11-18)', () => {
  it('shows Home › Courses › Course › Module, with Courses linking to the index', async () => {
    const root = await renderModule('network-engineering', 'advanced');
    const nav = root.root.findByProps({ 'aria-label': 'Breadcrumb' });
    const links = nav.findAllByType('a').map((n) => ({ href: n.props.href, label: n.children.join('') }));
    const current = nav.findAllByType('span').map((n) => n.children.join(''));
    expect(links[0]).toEqual({ href: '/', label: 'Home' });
    expect(links[1]).toEqual({ href: '/academy/courses', label: 'Courses' });
    expect(links[2]).toEqual({ href: '/academy/courses/network-engineering', label: 'Network Engineering' });
    // Home, Courses, course — the module itself is the current page.
    expect(links.length).toBe(3);
    expect(current).toHaveLength(1);
    expect(current[0]).toMatch(/^Module 3/);
  });
});

async function renderCoursesIndex(location) {
  let root;
  act(() => {
    root = TestRenderer.create(
      <ThemeProvider>
        <StaticRouter location={location}>
          <Routes>
            <Route path="/academy/courses" element={<CoursesIndex />} />
          </Routes>
        </StaticRouter>
      </ThemeProvider>,
    );
  });
  await flush();
  return root;
}

describe('CoursesIndex search (?q=, 2026-12-07)', () => {
  it('filters by skill: ?q=linux shows the two Linux courses only', async () => {
    const root = await renderCoursesIndex('/academy/courses?q=linux');
    const headings = root.root.findAllByType('h2').map((n) => n.children.join(''));
    expect(headings).toContain('Linux Administration');
    expect(headings).toContain('Cybersecurity Operations');
    expect(headings).not.toContain('CISSP Domains');
    expect(headings).not.toContain('Network Engineering');
    const status = root.root.findByProps({ role: 'status' });
    expect(status.children.join('')).toMatch(/2 courses matching/);
  });

  it('shows every course with no query, and an empty state for no matches', async () => {
    const all = await renderCoursesIndex('/academy/courses');
    const headings = all.root.findAllByType('h2').map((n) => n.children.join(''));
    expect(headings).toContain('CISSP Domains');
    expect(headings.length).toBeGreaterThan(10);
    const none = await renderCoursesIndex('/academy/courses?q=zzzznope');
    const status = none.root.findByProps({ role: 'status' });
    expect(status.children.join('')).toMatch(/No courses match/);
  });
});

describe('Courses AWS-style shell (2026-12-07)', () => {
  it('renders flat on the index: no glass panels, no violet action colour, peach course tiles', async () => {
    const root = await renderCoursesIndex('/academy/courses');
    const html = JSON.stringify(root.toJSON());
    expect(html).not.toContain('glass-');
    expect(html).not.toContain('bg-action');
    expect(html).not.toContain('text-action');
    expect(html).toContain('bg-[#fdf0e4]');
    expect(html).toContain('border border-slate-200 bg-white');
  });

  it('renders flat on a module page: no glass panels, no violet action colour', async () => {
    const root = await renderModule('network-engineering', 'advanced');
    const html = JSON.stringify(root.toJSON());
    expect(html).not.toContain('glass-');
    expect(html).not.toContain('bg-action');
    expect(html).not.toContain('text-action');
    expect(html).toContain('border border-slate-200 bg-white');
  });
});
