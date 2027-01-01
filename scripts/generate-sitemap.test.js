// SEO Phase 2 (2.2) + lesson excerpts (decision (b)) + guides
// (AI-visibility fix, Nov 2026) + localized front door (2026-12-17): the
// generated sitemap lists exactly what is prerendered — 27 static + 12
// localized (/fr + /es twins of /, /pricing, /academy/courses,
// /academy/paths and the two study guides) + 21 courses + 63 modules +
// 13 paths + all 231 lessons
// (free and premium — every lesson now has a public excerpt, so every
// lesson page is a real article) — and nothing that isn't (no track
// redirects, no player routes).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectSitemapUrls } from './generate-sitemap.mjs';
import { lessonExcerpts } from '../src/data/content-public.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.road2cissp.com';

const isCourse = (loc) => /^https:\/\/www\.road2cissp\.com\/academy\/courses\/[^/]+$/.test(loc);
const isModule = (loc) => /^https:\/\/www\.road2cissp\.com\/academy\/courses\/[^/]+\/[^/]+$/.test(loc);
const isPath = (loc) => loc.startsWith(`${SITE}/academy/paths/`);
const isLesson = (loc) => loc.startsWith(`${SITE}/academy/lessons/`);
const isDynamic = (loc) => isCourse(loc) || isModule(loc) || isPath(loc) || isLesson(loc);

describe('generate-sitemap (SEO Phase 2)', () => {
  const urls = collectSitemapUrls();
  const locs = urls.map((u) => u.loc);

  it('lists 370 URLs: 42 static (incl. 14 localized) + 21 courses + 63 modules + 13 paths + 231 lessons', () => {
    expect(urls).toHaveLength(370);
    expect(locs.filter((l) => !isDynamic(l))).toHaveLength(42);
    expect(locs.filter(isCourse)).toHaveLength(21);
    expect(locs.filter(isModule)).toHaveLength(63);
    expect(locs.filter(isPath)).toHaveLength(13);
    expect(locs.filter(isLesson)).toHaveLength(231);
  });

  it('lists all 231 lessons — one per public excerpt, free and premium', () => {
    const lessonIds = locs.filter(isLesson).map((l) => l.split('/').pop()).sort();
    expect(lessonIds).toEqual(Object.keys(lessonExcerpts).sort());
  });

  it('lists no track URLs (they redirect to the course page) and no player routes', () => {
    for (const loc of locs) {
      expect(loc, `track URL in sitemap: ${loc}`).not.toMatch(/\/academy\/[^/]+\/lesson\//);
      expect(loc, `player URL in sitemap: ${loc}`).not.toMatch(/\/(deck|boss)\//);
    }
    // Every /academy/* URL is a course, module, path, lesson, or one of the
    // static academy pages (/academy/courses, /academy/paths, /academy/roadmap…).
    const staticAcademy = ['/academy/courses', '/academy/paths', '/academy/roadmap', '/academy/cissp/glossary', '/academy/badges', '/academy/exam',
      '/fr/academy/courses', '/fr/academy/paths', '/es/academy/courses', '/es/academy/paths'];
    for (const loc of locs.filter((l) => l.includes('/academy/'))) {
      const path = new URL(loc).pathname;
      expect(isDynamic(loc) || staticAcademy.includes(path), `unexpected academy URL: ${loc}`).toBe(true);
    }
  });

  it('has no duplicates, all on the www host, with YYYY-MM-DD lastmods', () => {
    expect(new Set(locs).size).toBe(locs.length);
    for (const { loc, lastmod, changefreq } of urls) {
      expect(loc.startsWith(`${SITE}/`)).toBe(true);
      expect(lastmod).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(['weekly', 'monthly', 'yearly']).toContain(changefreq);
    }
  });

  it('carries the static entries over with their existing lastmods (not the build date)', () => {
    const byLoc = new Map(urls.map((u) => [u.loc, u]));
    expect(byLoc.get(`${SITE}/pricing`).lastmod).toBe('2026-12-17'); // hreflang cluster landed
    expect(byLoc.get(`${SITE}/practice`).lastmod).toBe('2026-11-07');
  });

  it('stamps dynamic routes with the content export date', () => {
    const generatedAt = JSON.parse(readFileSync(join(ROOT, 'backend', 'data', 'content.json'), 'utf8')).generatedAt.slice(0, 10);
    for (const { loc, lastmod } of urls.filter((u) => isDynamic(u.loc))) {
      expect(lastmod, loc).toBe(generatedAt);
    }
  });

  it('carries reciprocal hreflang alternates on the whole localized cluster', () => {
    const byLoc = new Map(urls.map((u) => [u.loc, u]));
    for (const base of ['', '/pricing', '/schools', '/academy/courses', '/academy/paths',
      '/guides/security-plus-study-guide', '/guides/cissp-study-guide']) {
      const cluster = [`${SITE}${base || '/'}`, `${SITE}/fr${base}`, `${SITE}/es${base}`];
      for (const loc of cluster) {
        const entry = byLoc.get(loc);
        expect(entry, loc).toBeTruthy();
        expect(entry.alternates.map((a) => a.hreflang)).toEqual(['en', 'fr-FR', 'es', 'x-default']);
        expect(entry.alternates.map((a) => a.href)).toEqual([...cluster, cluster[0]]);
      }
    }
    // Nothing outside the cluster claims alternates.
    for (const u of urls) {
      const path = new URL(u.loc).pathname;
      const inCluster = /^\/((fr|es)(\/(pricing|schools|academy\/(courses|paths)|guides\/(security-plus|cissp)-study-guide))?|(pricing|schools|academy\/(courses|paths)|guides\/(security-plus|cissp)-study-guide))?$/.test(path);
      expect(Boolean(u.alternates), u.loc).toBe(inCluster);
    }
    // The committed XML carries the same alternates (xhtml:link).
    const xml = readFileSync(join(ROOT, 'public', 'sitemap.xml'), 'utf8');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect((xml.match(/hreflang="fr-FR"/g) || [])).toHaveLength(21);
    expect((xml.match(/<loc>/g) || [])).toHaveLength(370);
  });

  it('is deterministic: two collections are identical', () => {
    expect(collectSitemapUrls()).toEqual(urls);
  });
});
