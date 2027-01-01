// Phone-size checks in Chromium (Android) and WebKit (iOS) against a built app.
//
//   npm run build && npx vite preview --port 4319 &  then  node scripts/mobile-check.mjs
//   (BASE_URL overrides http://localhost:4319). Needs: npx playwright-core install chromium webkit
//
// Catches the mobile regressions found by hand on 2026-10-17: sideways overflow, a wrapped landing
// header, acronym underlines WebKit silently refused to draw, and tap-to-explain.
import { chromium, webkit, devices } from 'playwright-core';

const BASE = process.env.BASE_URL || 'http://localhost:4319';
const PAGES = ['/', '/app', '/academy/courses', '/academy/lessons/py-basics', '/practice', '/library', '/academy/roadmap', '/signin', '/pricing', '/schools'];
const PHONES = { chromium: [chromium, devices['Pixel 7']], webkit: [webkit, devices['iPhone 13']] };

const failures = [];
const fail = (msg) => { failures.push(msg); console.log(`  FAIL ${msg}`); };

// Navigate with retries: WebKit on a loaded CI runner can stall a page's
// load event past the default 30 s timeout — that failed three CI runs in a
// row, each time on a different route (/academy/courses, /app, /academy/courses
// again), while Chromium passed the same routes. A fresh navigation usually
// lands at once, so retry before giving up; a page that still won't load
// after the retries throws, exactly as an unretried goto would, and fails
// the job. The overflow/error measurement after each navigation is unchanged.
const NAV_TIMEOUT_MS = 60000;
const NAV_ATTEMPTS = 3;
async function goto(page, url) {
  let lastError;
  for (let attempt = 1; attempt <= NAV_ATTEMPTS; attempt += 1) {
    try {
      await page.goto(url, { waitUntil: 'load', timeout: NAV_TIMEOUT_MS });
      return;
    } catch (e) {
      lastError = e;
      if (attempt < NAV_ATTEMPTS) console.log(`  navigation to ${url.replace(BASE, '')} timed out (attempt ${attempt}/${NAV_ATTEMPTS}) — retrying`);
    }
  }
  throw lastError;
}

async function underlineDrawn(page) {
  // Pixel-diff a strip under the first visible acronym with and without its highlight. Animation is
  // off (see newContext below); two highlight-free shots must match, or the result means nothing.
  const box = await page.evaluate(() => {
    for (const r of CSS.highlights?.get('acronym') || []) {
      const b = r.getBoundingClientRect();
      if (b.width > 8 && b.top > 0 && b.bottom < innerHeight) return { x: b.left, y: b.bottom - 5, width: b.width, height: 8 };
    }
    return null;
  });
  if (!box) return null;
  // Each shot waits for two animation frames first, so the browser has
  // actually painted the highlight change: on a loaded CI runner WebKit
  // could still be painting when the "with underline" shot was taken, and
  // the check reported underlines "registered but not drawn" on pages that
  // draw them fine (passes locally and on main, failed twice on #126).
  const painted = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  let result = false;
  for (let attempt = 0; attempt < 3 && result !== true; attempt += 1) {
    await painted();
    const withHl = await page.screenshot({ clip: box });
    await page.evaluate(() => { window.__hl = CSS.highlights.get('acronym'); CSS.highlights.delete('acronym'); });
    await painted();
    await page.waitForTimeout(100);
    const without = await page.screenshot({ clip: box });
    await page.waitForTimeout(300);
    const control = await page.screenshot({ clip: box });
    await page.evaluate(() => CSS.highlights.set('acronym', window.__hl));
    result = !without.equals(control) ? 'unstable' : !withHl.equals(without);
    if (result !== true) await page.waitForTimeout(500);
  }
  return result;
}

for (const [engine, [type, device]] of Object.entries(PHONES)) {
  console.log(`\n${engine} (${device.viewport.width}x${device.viewport.height})`);
  const browser = await type.launch();
  const context = await browser.newContext({ ...device, reducedMotion: 'reduce' });
  // Ambient background off: its CSS animation would make the pixel comparison meaningless.
  await context.addInitScript(() => { try { localStorage.setItem('itfund-ambient-bg', 'off'); } catch { /* ignore */ } });
  // No backend runs here, so API calls go to the preview proxy, which fails
  // fast (500, refused connection to the absent :8000) and the app treats
  // any API failure as a signed-out visitor. Do NOT stub **/api/** with
  // context.route: the interception stalls WebKit's load event on repeat
  // navigations — the entry module script is fetched but never executes,
  // DOMContentLoaded never fires, and goto times out (reproduced locally
  // Dec 5: /app hung ~80% of second navigations with the stub, 0/5 without).
  const page = await context.newPage();
  const errors = [];
  const consoleErrors = [];
  // Page errors from the absent API are skipped, like the console noise
  // below: WebKit reports an in-flight /api fetch killed by the next
  // navigation as "<url> due to access control checks", an unhandled
  // rejection from the aborted fetch — not an app bug. A real JS crash
  // (no /api/ in the message) still fails the route.
  page.on('pageerror', (e) => { if (!/\/api\//.test(e.message)) errors.push(e.message); });
  // Console errors (failed module loads, CSP blocks) do not raise pageerror;
  // keep them so a blank page says why. Proxy noise from the absent API is skipped.
  page.on('console', (m) => { if (m.type() === 'error' && !/\/api\//.test(m.text())) consoleErrors.push(m.text()); });
  // Which file failed: the console message alone does not name it.
  page.on('response', (r) => { if (r.status() >= 400 && !/\/api\//.test(r.url())) consoleErrors.push(`HTTP ${r.status()} ${r.url().replace(BASE, '')}`); });
  page.on('requestfailed', (r) => { if (!/\/api\//.test(r.url())) consoleErrors.push(`request failed ${r.url().replace(BASE, '')}: ${r.failure()?.errorText}`); });

  for (const path of PAGES) {
    errors.length = 0;
    consoleErrors.length = 0;
    await goto(page, BASE + path);
    // Wait for the page to actually render (its <h1>), not a fixed delay:
    // WebKit on a CI runner can take several seconds to boot the app.
    await page.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(600);
    const m = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      acronyms: CSS.highlights?.get('acronym')?.size ?? 0,
      h1: !!document.querySelector('h1'),
    }));
    console.log(`  ${path}  overflow=${m.overflow}px acronyms=${m.acronyms} errors=${errors.length}`);
    if (m.overflow > 1) fail(`${engine} ${path}: page scrolls sideways by ${m.overflow}px`);
    // The Practice terminal input must stay at 16px: iOS zooms the page when
    // an input below 16px takes focus, and this one is autofocused — the
    // native app zoomed on every visit (terminal off the screen's right
    // edge, last tab missing). The labs never load here (/api is down, so the
    // proxy 500s), but the input still renders, so this catches a regression even
    // without a backend.
    if (path === '/practice') {
      const inputSize = await page.evaluate(() => {
        const input = document.querySelector('[aria-label="Terminal command"]');
        return input ? parseFloat(getComputedStyle(input).fontSize) : null;
      });
      console.log(`  terminal input font-size=${inputSize}px`);
      if (inputSize === null) fail(`${engine} /practice: no terminal command input found`);
      else if (inputSize < 16) fail(`${engine} /practice: terminal input is ${inputSize}px — iOS zooms inputs below 16px`);
    }
    if (errors.length) fail(`${engine} ${path}: page error: ${errors[0]}`);
    if (!m.h1) {
      const seen = await page.evaluate(() => (document.body?.innerText || '').replace(/\s+/g, ' ').slice(0, 160));
      fail(`${engine} ${path}: page did not render a heading — shows "${seen}"`
        + (consoleErrors.length ? ` — console: ${consoleErrors.slice(0, 4).join(' | ')}` : ''));
    }
  }

  // Landing header: brand and buttons each on one line. Count the text's
  // line boxes — not the element height: buttons are 44px tall on purpose
  // (touch targets), which is not wrapping.
  await goto(page, BASE + '/');
  await page.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(800);
  const header = await page.evaluate(() =>
    [...document.querySelectorAll('header span, header a')].filter((e) => e.offsetHeight).map((e) => {
      // Text only: an icon beside the label is its own box, not a second line.
      const tops = new Set();
      const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        if (!n.textContent.trim()) continue;
        const r = document.createRange();
        r.selectNodeContents(n);
        for (const b of r.getClientRects()) if (b.width > 0) tops.add(Math.round(b.top));
      }
      return [e.innerText.trim(), tops.size];
    }));
  for (const [text, lines] of header) if (lines > 1) fail(`${engine} landing header "${text}" wraps (${lines} lines)`);

  // Underlines actually painted (WebKit once dropped them all).
  // In WebKit this pixel comparison must NOT run in the mobile-emulation
  // context: page.screenshot() returns a solid black frame for this page
  // when isMobile is set (reproduced Dec 5: 100% black in the iPhone
  // context, normal in a plain viewport at the same size, fullPage shots
  // black too), so with/without/control shots are identical and the check
  // always reports "registered but not drawn" — even though WebKit does
  // paint the underlines. The painting is engine behaviour, not mobile
  // behaviour, so run the pixel check in a plain WebKit context at the
  // same viewport and scale; the mobile-specific checks above stay in the
  // emulated context.
  let drawn;
  if (engine === 'webkit') {
    const plain = await browser.newContext({ viewport: device.viewport, deviceScaleFactor: device.deviceScaleFactor, reducedMotion: 'reduce' });
    await plain.addInitScript(() => { try { localStorage.setItem('itfund-ambient-bg', 'off'); } catch { /* ignore */ } });
    const plainPage = await plain.newPage();
    await goto(plainPage, BASE + '/');
    await plainPage.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
    await plainPage.waitForTimeout(800);
    drawn = await underlineDrawn(plainPage);
    await plain.close();
  } else {
    drawn = await underlineDrawn(page);
  }
  console.log(`  underline drawn: ${drawn}`);
  if (drawn === false) fail(`${engine}: acronym underlines are registered but not drawn`);
  if (drawn === 'unstable') fail(`${engine}: underline check inconclusive (page still animating)`);
  if (drawn === null) fail(`${engine}: no visible acronym on the landing page`);

  // Tap a plain-text acronym: tooltip appears; tap elsewhere: it closes.
  await goto(page, BASE + '/app');
  await page.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
  // Wait until an acronym is actually tappable (registered, laid out, on
  // screen), not a fixed 1.2 s: on a slow CI WebKit the highlight ranges
  // can land after that, which failed the check on a page the change under
  // test never touched. Wait for registration first (React hydration on
  // this second navigation to /app can lag the heading, which is
  // prerendered): without it the band wait below burns its 10 s on an
  // empty registry and the check reports "no tappable acronym" for a page
  // that has 19 of them.
  await page.waitForFunction(() => (CSS.highlights?.get('acronym')?.size ?? 0) > 0, null, { timeout: 30000 }).catch(() => {});
  await page.waitForFunction(() => [...(CSS.highlights?.get('acronym') || [])].some((r) => {
    const b = r.getBoundingClientRect();
    return b.width && b.top > 100 && b.bottom < innerHeight - 120 && !r.startContainer.parentElement.closest('a,button');
  }), null, { timeout: 10000 }).catch(() => {});
  const pt = await page.evaluate(() => {
    for (const r of CSS.highlights?.get('acronym') || []) {
      const b = r.getBoundingClientRect();
      if (b.width && b.top > 100 && b.bottom < innerHeight - 120 && !r.startContainer.parentElement.closest('a,button')) {
        return { t: r.toString(), x: b.left + b.width / 2, y: b.top + b.height / 2 };
      }
    }
    return null;
  });
  if (!pt) fail(`${engine}: no tappable acronym on /app`);
  else {
    await page.touchscreen.tap(pt.x, pt.y);
    await page.waitForTimeout(400);
    const tip = (await page.locator('[role=tooltip]').count()) ? await page.locator('[role=tooltip]').textContent() : null;
    console.log(`  tap ${pt.t} -> ${tip ? tip.slice(0, 60) : 'NO TOOLTIP'}`);
    if (!tip?.startsWith(`${pt.t}:`)) fail(`${engine}: tapping ${pt.t} did not explain it`);
    const vw = device.viewport.width;
    const box = tip && await page.locator('[role=tooltip]').boundingBox();
    if (box && (box.x < 0 || box.x + box.width > vw)) fail(`${engine}: tooltip runs off screen`);
    await page.touchscreen.tap(vw / 2, 60);
    await page.waitForTimeout(300);
    if (await page.locator('[role=tooltip]').count()) fail(`${engine}: tooltip did not close on tapping elsewhere`);
  }
  await browser.close();
}

if (failures.length) {
  console.log(`\n${failures.length} mobile check(s) failed`);
  process.exit(1);
}
console.log('\nAll mobile checks passed');
