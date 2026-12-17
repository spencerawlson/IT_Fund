// Static guard for the 2026-11-08 mobile-responsiveness repair.
//
// No phone browser exists in the sandbox (Playwright browsers are not
// installed and the Muse browser binary refuses to start), so the repo's
// `scripts/mobile-check.mjs` cannot run here. This test guards the exact
// fixes instead: if someone reverts one, the suite fails. It reads source
// files, not rendered output — the real check is mobile-check.mjs plus a
// phone pass on the live site (see docs/mobile-audit.md).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (rel) => readFileSync(path.join(root, rel), 'utf8');

describe('mobile responsiveness guards', () => {
  it('lab terminal header wraps and hides its caption on phones', () => {
    const s = src('src/pages/LabWorkspace.jsx');
    expect(s).toContain('flex flex-wrap items-center gap-2');
    expect(s).toContain('hidden text-caption sm:inline');
  });

  it('lab workspace sticky header wraps on narrow phones (2026-11-24)', () => {
    const s = src('src/pages/LabWorkspace.jsx');
    // The sticky header row (icon + truncating title + timer + Reset +
    // Lesson + Exit) needs ~380px in one line — worst case is the
    // "expired" timer text, wider than any "MM:SS" countdown — so on a
    // 320–375px phone the non-wrapping row pushed the whole page wider
    // than the viewport (sideways scroll). The row must wrap; the
    // terminal-card header in the same file already did.
    expect(s).toContain('mx-auto flex max-w-6xl flex-wrap items-center gap-2 rounded-card px-3 py-2 sm:gap-3 sm:px-4');
  });

  it('flow-diagram rail uses small circles on phones, large from sm up', () => {
    const s = src('src/components/lab/FlowDiagram.jsx');
    expect(s).toContain('h-11 w-11');
    expect(s).toContain('sm:h-14 sm:w-14');
    expect(s).toContain('top-[22px]');
    expect(s).toContain('sm:top-7');
  });

  it('module tabs shrink on phones instead of squeezing', () => {
    const s = src('src/pages/Module.jsx');
    expect(s).toContain('text-xs font-semibold');
    expect(s).toContain('sm:text-sm');
    expect(s).toContain('min-w-0 flex-1 items-center justify-center');
  });

  it('lab progress stats keep a phone-friendly gap', () => {
    const s = src('src/pages/LabProgress.jsx');
    expect(s).toContain('grid grid-cols-3 gap-2 sm:gap-3');
  });

  it('lesson cheat-sheet table sits in a horizontal-scroll wrapper', () => {
    const s = src('src/pages/academy/LessonView.jsx');
    expect(s).toContain('<div className="overflow-x-auto">');
  });

  it('break-it scenario buttons meet the 44px tap target', () => {
    const s = src('src/components/lab/BreakItControls.jsx');
    expect(s).toContain('min-h-11');
    expect(s).not.toContain('min-h-[36px]');
  });

  it('small Button variant meets the 44px tap target (33 usages)', () => {
    const s = src('src/components/ui-glass/Button.jsx');
    expect(s).toContain("sm: 'min-h-11 gap-1.5 px-3 text-small'");
    expect(s).not.toContain('min-h-9');
  });

  it('mascot quiz controls meet the 44px tap target', () => {
    const s = src('src/components/StudyMascot.jsx');
    expect(s.match(/min-h-11/g)?.length).toBeGreaterThanOrEqual(3);
  });

  it('flashcard read-aloud button meets the 44px tap target', () => {
    const s = src('src/components/FlashcardSession.jsx');
    expect(s).toContain('inline-flex min-h-11 items-center gap-1 rounded-lg border');
  });

  it('tab triggers are a full 44px tall', () => {
    const s = src('src/components/ui-glass/Tabs.jsx');
    expect(s).toContain('px-3 py-3 text-small font-semibold');
    expect(s).not.toContain('px-3 py-2.5 text-small font-semibold');
  });

  it('exam chrome buttons meet the 44px tap target in all three exam pages', () => {
    for (const f of ['src/pages/academy/PracticeExam.jsx', 'src/pages/academy/SecplusPracticeExam.jsx', 'src/pages/academy/CertPracticeExam.jsx']) {
      const s = src(f);
      expect(s).toContain('inline-flex min-h-11 items-center gap-1.5 rounded-control');
      expect(s).toContain('rounded-control min-h-11 px-3 py-1.5 text-small font-semibold text-ink-2 hover:text-ink-1');
      expect(s).toContain('rounded-control min-h-11 px-3 py-1.5 text-small font-semibold text-ink-2 hover:text-danger');
    }
  });

  it('lesson copy-code button meets the 44px tap target', () => {
    const s = src('src/pages/academy/LessonView.jsx');
    expect(s).toContain('inline-flex min-h-11 items-center gap-1.5 rounded-control px-3 text-small font-semibold text-terminal-muted');
    expect(s).not.toContain('min-h-9');
  });

  it('topology builder palette and view controls meet the 44px tap target', () => {
    const s = src('src/components/labs/TopologyBuilder.jsx');
    expect(s.match(/min-h-11/g)?.length).toBeGreaterThanOrEqual(3);
  });
});

describe('dashboard card layouts (2026-11-08, phone screenshot)', () => {
  it('navigation pills are opaque so scrolling content cannot ghost through them', () => {
    const css = src('src/index.css');
    expect(css).toContain('.glass-1.nav-solid,');
    expect(css).toContain('.glass-3.nav-solid {');
    expect(css).toContain('background: #ffffff;');
  });

  it('app shell header is a flat white bar, tab bar is a floating pill, and main clears it with room to spare (2026-12-17)', () => {
    const s = src('src/components/shell/AppShell.jsx');
    // Flat white with hairline rules, not glass pills: the bars are opaque
    // (bg-white), so scrolling content cannot ghost through them — same
    // intent as the old nav-solid pills, in the landing's language.
    expect(s).toContain('fixed inset-y-0 left-0 z-40 hidden w-60 border-r border-slate-200 bg-white lg:block');
    expect(s).toContain('sticky top-safe z-40 border-b border-slate-200 bg-white lg:hidden');
    expect(s).toContain('grid max-w-md grid-cols-5 gap-1 rounded-[2rem]');
    expect(s).toContain('pb-[max(0.75rem,env(safe-area-inset-bottom))]');
    expect(s).toContain('min-h-[3.75rem]');
    expect(s).not.toContain('glass-1 nav-solid');
    expect(s).not.toContain('glass-3 nav-solid');
    expect(s).toContain('pb-36 lg:pb-12');
    expect(s).not.toContain('pb-28 lg:pb-12');
  });

  it('spaced-repetition hero stacks on phones with a full-width button', () => {
    const s = src('src/pages/Academy.jsx');
    expect(s).toContain('flex flex-col gap-4 sm:flex-row sm:items-center');
    expect(s).toContain('className="w-full justify-center sm:w-auto">{t(\'academy.startReview\')}');
    // Copy untouched by the layout fix.
    expect(s).toContain("t('academy.dueText')");
  });

  it('logo wordmark opts out of the acronym glossary (WebKit blanks gradient text under a highlight)', () => {
    const s = src('src/components/Logo.jsx');
    expect(s).toContain('data-no-glossary');
    expect(s).toContain('bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent');
  });

  it('practice-exam cards stack on phones instead of squeezing the copy', () => {
    for (const f of ['src/pages/academy/Courses.jsx', 'src/pages/CisspRoadmap.jsx']) {
      const s = src(f);
      expect(s).toContain('flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between');
      expect(s).toContain('w-full shrink-0 justify-center sm:w-auto');
    }
  });

  it('lesson lab buttons sit in one row with no descriptive copy (2026-11-13)', () => {
    const s = src('src/pages/academy/LessonView.jsx');
    // Spencer 2026-11-13: just the two buttons, side by side, no wording.
    expect(s).not.toContain('See this concept animated, then configure it yourself.');
    expect(s).not.toContain("Do it for real: a hands-on lab terminal for this lesson's skills.");
    // No more two separate cards with a text-plus-button row.
    expect(s).not.toContain('flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between');
    // One wrapping row holding both buttons; full-width on phones, side by side from sm up.
    const row = s.match(/<div className="mb-8 flex flex-wrap gap-3">([\s\S]*?)<\/div>/);
    expect(row).not.toBeNull();
    expect(row[1]).toContain("t('lesson.openVisualLab')");
    expect(row[1]).toContain("t('lesson.launchLab')");
    expect(s.match(/className="w-full justify-center sm:w-auto"/g)?.length).toBe(2);
  });

  it('lesson page cards are all the same width (2026-11-13)', () => {
    const s = src('src/pages/academy/LessonView.jsx');
    // Spencer 2026-11-13: the lesson content card was wider than the Ask
    // Cypher / mission cards above it — the top cards carried max-w-reading
    // (70ch) while the reading, Practice and Resources cards spanned the
    // full PageContainer (max-w-5xl). Every card is now a direct child of
    // PageContainer with no narrower max-width of its own, so they all
    // render at the same width on desktop and mobile. max-w-reading
    // survives ONLY on prose paragraphs inside the cards — the text
    // measure, never the card.
    expect(s).not.toContain('className="mb-8 max-w-reading"');
    expect(s).not.toContain('flex max-w-reading flex-wrap gap-3');
    expect(s).not.toContain('padding="sm" className="mb-8 max-w-reading"');
    expect(s).toContain('<Card level={2} padding="lg" as="article" className="space-y-12">');
    expect(s).toContain('className="mt-6 scroll-mt-28"');
    // Exactly three max-w-reading uses remain, all on prose <p> elements.
    expect((s.match(/max-w-reading/g) || []).length).toBe(3);
  });

  it('focus-mode sticky headers use the opaque pill', () => {
    for (const f of [
      'src/pages/LabLauncher.jsx',
      'src/pages/LabProgress.jsx',
      'src/pages/LabWorkspace.jsx',
      'src/components/academy/lesson/LessonPlayer.jsx',
    ]) {
      expect(src(f)).toContain('glass-1 nav-solid');
    }
  });

  it('landing header shows Sign in on phones and shortens the signup label (2026-11-23)', () => {
    const s = src('src/pages/Landing.jsx');
    expect(s).not.toContain('hidden sm:inline-flex');
    expect(s).toContain("t('landing.signUp')");
    expect(s).toContain('sm:hidden');
    expect(s).toContain('hidden sm:inline');
  });

  it('mobile top bar shows a labeled Sign in pill for signed-out visitors (2026-11-23)', () => {
    const s = src('src/components/shell/AppShell.jsx');
    expect(s).toContain("<span>{t('nav.signIn')}</span>");
  });

  it('the "Up next" hero card is a flat white card with one solid black CTA (AWS-style shell, 2026-12-07)', () => {
    // The old lavender hero surface (continue-card + its tokens) is gone:
    // the hero is flat white like every other shell card, distinct by being
    // the top card with the page's one solid black CTA.
    const s = src('src/components/academy/ui/cards.jsx');
    expect(s).toContain('variant="flat"');
    expect(s).toContain("variant={secondary ? 'plain' : 'navy'}");
    expect(s).not.toContain('continue-card');
    expect(s).not.toContain('surface-continue');
    const css = src('src/index.css');
    expect(css).not.toContain('--surface-continue');
    expect(css).not.toContain('.continue-card');
    const tokens = src('src/lib/design/tokens.js');
    expect(tokens).not.toContain('CONTINUE_SURFACE');
  });

  it('lesson player adapts to the client: single column on phones, wide on desktop (2026-12-17)', () => {
    // Spencer's desktop photo: the guided lesson intro (slide stage +
    // 17rem outline) was capped at max-w-2xl, squeezing the stage to
    // ~380px on a monitor. Phones keep the one focused column; desktop
    // (lg+) widens the player, while question steps and the feedback bar
    // keep a readable measure instead of stretching full-width.
    const player = src('src/components/academy/lesson/LessonPlayer.jsx');
    expect(player).toContain('mx-auto w-full max-w-2xl flex-1 px-4 pb-72 pt-6 sm:px-6 sm:pt-10 lg:max-w-6xl lg:px-8');
    expect(player).toContain('animate-rise mx-auto w-full max-w-3xl');
    expect(player).not.toContain('<main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-72 pt-6 sm:px-6 sm:pt-10">');
    const feedback = src('src/components/academy/lesson/FeedbackBar.jsx');
    expect(feedback).toContain('mx-auto w-full max-w-2xl rounded-card');
    expect(feedback).toContain('lg:max-w-3xl');
    // Reading/slides page uses the wide container too (prose keeps
    // max-w-reading, so text lines do not stretch).
    const view = src('src/pages/academy/LessonView.jsx');
    expect(view).toContain('<PageContainer wide>');
    expect(view).not.toContain('<PageContainer>');
  });
});
