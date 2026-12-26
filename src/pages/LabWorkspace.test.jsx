import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AuthProvider } from '@/lib/AuthContext';
import LabWorkspace from './LabWorkspace';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = readFileSync(join(ROOT, 'src/pages/LabWorkspace.jsx'), 'utf8');

const ANON_AUTH = { user: null, isLoadingAuth: false, authChecked: true };

// Effects never run under SSR, so the page renders its loading state without
// any network — that is what this smoke test asserts. The mission-mode
// behaviour is guarded by source assertions below, the same pattern as
// MissionWorkspace.test.jsx.
function renderPage() {
  return renderToString(
    <ThemeProvider>
      <AuthProvider initialAuth={ANON_AUTH}>
        <StaticRouter location="/labs/net-eigrp-tshoot-001">
          <Routes>
            <Route path="/labs/:labId" element={<LabWorkspace />} />
          </Routes>
        </StaticRouter>
      </AuthProvider>
    </ThemeProvider>,
  );
}

describe('LabWorkspace', () => {
  it('renders the loading state without throwing (SSR smoke, no network)', () => {
    const html = renderPage();
    expect(typeof html).toBe('string');
    expect(html).toContain('Starting lab environment');
  });

  it('shows the Free badge with "No plan needed" on free labs (Spencer, 2026-11-16)', () => {
    // A visitor must be able to tell at a glance that this lab needs no
    // plan. The badge keys off the free set in @/lib/subscription, never a
    // hardcoded list, so it follows the entitlement if it ever changes.
    expect(SRC).toContain("isLabFree(labId) && <Badge>{t('common.free')}</Badge>");
    expect(SRC).toContain("t('lab.freeNoPlanPeriod')");
  });

  it('terminal labs show no objectives checklist in either mode — terminal is the only place to check (Spencer, 2026-12-26)', () => {
    // Same rule as Operation Broken Shield (MissionWorkspace): the student
    // checks where they stand with `objectives` / `progress` / `hint` in the
    // Mission Console. The Objectives card must only render for non-terminal labs.
    expect(SRC).not.toContain('Mission Objectives');
    expect(SRC).toContain("t('lab.objectives')");
    expect(SRC).toMatch(/\{\!usesTerminal && \(\s*<Card level=\{2\}>[\s\S]*?t\('lab\.objectives'\)/);
    // No progress bar or count may leak onto the page in mission mode.
    expect(SRC).not.toMatch(/gameMode[\s\S]{0,200}ProgressBar/);
  });

  it('the mission-mode banner tells the student to check via the terminal', () => {
    // Banner prose is localized; the typed commands inside it stay English
    // (pinned in englishLeakage.test.jsx against the catalogue).
    expect(SRC).toContain("t('mission.bannerRun')");
  });

  it('every lab terminal opens with the objectives hint — plain labs append it to the shell banner (Spencer, 2026-12-26)', () => {
    // Objectives live behind the `objectives` command; the opening banner
    // must tell the student to type it first, in both modes.
    expect(SRC).toContain(": [...labBanner, t('mission.bannerRun'), ''];");
  });

  it('terminal objectives / progress / hint exist and are not mission-mode gated', () => {
    // The runner is shared by both modes, so these work in mission mode too.
    expect(SRC).toContain("if (c === 'objectives')");
    expect(SRC).toContain("if (c === 'check')");
    expect(SRC).toContain('checkRemaining');
    expect(SRC).toContain("if (c === 'progress'");
    expect(SRC).toContain("if (c === 'hint')");
    // The objectives list is numbered so `attest [n]` can address a row.
    expect(SRC).toContain('${i + 1}. [');
  });

  it('live labs can attest from the terminal in mission mode (the hidden card held the only "I did this" buttons)', () => {
    expect(SRC).toContain("if (c === 'attest')");
    expect(SRC).toContain("t('mission.term.attestAuto')");
    expect(SRC).toContain("t('mission.term.attestUsage')");
    expect(SRC).toContain('await attest(target)');
    expect(SRC).toContain("t('mission.term.helpAttest')");
    // The command wires into the same flow as the button: record the
    // attestation as a finding, then re-validate.
    expect(SRC).toContain('recordFindings(session.id, { [objective.validator]: { attested: true } })');
    // ...and it reports honestly whether the record landed.
    expect(SRC).toContain("t('mission.term.recorded'");
  });

  it('the under-console caption points at the terminal in mission mode and keeps the card wording for plain labs', () => {
    // Captions are localized catalogue strings; typed command names inside
    // them (attest/objectives/help) stay English in every locale.
    expect(SRC).toContain("t('lab.captionAttest')");
    expect(SRC).toContain("t('lab.captionAutoObjectives')");
    // Plain (non-mission) labs keep the button wording and the help hint.
    expect(SRC).toContain("t('lab.captionDidThis')");
    expect(SRC).toContain("t('lab.captionAutoHelp')");
  });

  it('the completion dossier still renders in mission mode (the debrief stays)', () => {
    expect(SRC).toContain('{done && gameMode && (');
    expect(SRC).toContain('<MissionDossier lab={lab} mission={mission}');
  });

  it('redirects mission-only labs to their mission instead of starting a session (Spencer, 2026-11-16)', () => {
    // Operation Broken Shield is mission-only everywhere: /labs/net-acl-001
    // sends the learner to /missions/op-broken-shield before any session
    // starts — the lab has no standalone workspace anymore.
    expect(SRC).toContain('MISSION_ONLY_LABS[labId]');
    expect(SRC).toContain('navigate(`/missions/${missionId}`, { replace: true })');
  });

  it('shows the Phase 0 lab-hours meter under the session header (compact, metered-only)', () => {
    // The meter lives between the sticky session header and the workspace
    // grid, so a learner mid-lab sees the clock without scrolling. The
    // component itself renders nothing when unmetered or still loading,
    // and a muted "unavailable" line when its fetch failed — the page
    // never blocks on it.
    expect(SRC).toContain("import LabUsageMeter from '@/components/LabUsageMeter'");
    expect(SRC).toContain("const { usage: labUsage } = useLabUsage();");
    expect(SRC).toContain('<LabUsageMeter usage={labUsage} compact />');
    const headerClose = SRC.indexOf('</header>');
    const meter = SRC.indexOf('<LabUsageMeter usage={labUsage} compact />');
    const main = SRC.indexOf('<main className={`mx-auto grid');
    expect(headerClose).toBeGreaterThan(-1);
    expect(meter).toBeGreaterThan(headerClose);
    expect(main).toBeGreaterThan(meter);
  });

  it('lab XP stays gated on server-verified completion — the meter never touches it', () => {
    // Billing must never touch XP (design §Lab XP): only a server-verified
    // completion earns XP; attested-only completions earn nothing.
    expect(SRC).toContain('recordVerifiedLabCompletion(session.lab_id, LESSONS_FOR_LAB[session.lab_id] || [])');
    expect(SRC).toContain('if (!session.attested) {');
  });
});
