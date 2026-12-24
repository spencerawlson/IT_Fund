// English-leakage chrome pass (2026-12-17): FR/ES render checks for the
// surfaces that used to leak English — mission topology/story, SOC signs,
// mission hand-off, exam/lab/academy chrome keys, and the 15 lesson-video
// titles. Only typed commands, code, and callsigns stay English.
import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { LanguageProvider } from './LanguageContext';
import { MESSAGES, translate } from './locales';
import MissionTopology from '@/components/missions/MissionTopology';
import MissionStory from '@/components/missions/MissionStory';
import MissionHandoff from '@/components/academy/lesson/MissionHandoff';
import { SOC_DRESSING, makeSign } from '@/components/three/socDressing';
import { WALKTHROUGH_VIDEO_IDS } from '@/pages/academy/LessonView';
import LabGallery from '@/components/lab/LabGallery';
import { SUBJECTS, displayLabel, isSimulator } from '@/pages/Lab';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Contact from '@/pages/Contact';
import { AuthProvider } from '@/lib/AuthContext';
import { ThemeProvider } from '@/components/ThemeProvider';
import { detectMilestones, localizedRank } from '@/lib/milestones';

const inLang = (lang, node) => renderToString(
  <LanguageProvider initialLang={lang}>{node}</LanguageProvider>,
).replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

describe('mission topology/story chrome', () => {
  it('renders French topology labels and state, English device IDs', () => {
    const html = inLang('fr', <MissionTopology inspected={['R1']} guestBlocked trustedAllowed onInspect={() => {}} />);
    expect(html).toContain('BLOQUÉ');
    expect(html).toContain('AUTORISÉ');
    expect(html).toContain('inspecté');
    expect(html).toContain('PC1');
    expect(html).not.toContain('BLOCKED');
  });

  it('renders Spanish story devices and generic beats', () => {
    const html = inLang('es', <MissionStory />);
    expect(html).toContain('TÚ');
    expect(html).toContain('RED');
    expect(html).toContain('OBJETIVO');
  });

  it('renders French story devices', () => {
    const html = inLang('fr', <MissionStory />);
    expect(html).toContain('VOUS');
    expect(html).toContain('RÉSEAU');
    expect(html).toContain('CIBLE');
  });
});

describe('SOC signs', () => {
  // A fake canvas that records every fillText call, like socDressing.test.js.
  function fakeCanvasFactory(texts) {
    return (w, h) => {
      const ctx = {
        fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',
        fillRect() {}, strokeRect() {}, clearRect() {}, beginPath() {}, moveTo() {}, lineTo() {},
        stroke() {}, arc() {}, fill() {}, save() {}, restore() {}, translate() {}, scale() {},
        measureText: (s) => ({ width: String(s).length * 10 }),
        fillText: (s) => texts.push(String(s)),
      };
      return { width: w, height: h, getContext: () => ctx };
    };
  }

  it('paints French sign text, robot names stay English', () => {
    const texts = [];
    const createCanvas = fakeCanvasFactory(texts);
    for (const sign of SOC_DRESSING.signs) makeSign(sign, { createCanvas, lang: 'fr' });
    const joined = texts.join(' | ');
    expect(joined).toContain('Cypher');
    expect(joined).not.toContain('Monitoring');
    expect(joined).not.toContain('Workbench');
  });

  it('paints Spanish sign text', () => {
    const texts = [];
    const createCanvas = fakeCanvasFactory(texts);
    for (const sign of SOC_DRESSING.signs) makeSign(sign, { createCanvas, lang: 'es' });
    const joined = texts.join(' | ');
    expect(joined).toContain('Sentinel');
    expect(joined).not.toContain('Tool wall');
  });
});

describe('mission hand-off', () => {
  it('shows the French launch button', () => {
    const html = inLang('fr', (
      <StaticRouter location="/academy/network/lesson/net-security">
        <MissionHandoff missionId="op-broken-shield" lessonId="net-security" />
      </StaticRouter>
    ));
    expect(html).toContain('Lancer la mission');
    expect(html).not.toContain('Launch Mission');
  });

  it('shows the Spanish launch button', () => {
    const html = inLang('es', (
      <StaticRouter location="/academy/network/lesson/net-security">
        <MissionHandoff missionId="op-broken-shield" lessonId="net-security" />
      </StaticRouter>
    ));
    expect(html).toContain('Iniciar misión');
  });
});

describe('exam/lab/academy chrome catalogue', () => {
  const keys = [
    'exam.start', 'exam.flagReview', 'exam.domain.cissp.1', 'exam.domain.security-plus.1',
    'exam.domain.aws-saa.1', 'exam.domain.cysa.1', 'exam.domain.aws-security.1',
    'lab.checkWork', 'lab.builderDevices', 'challenge.start', 'academy.play.kickerFlashcards',
    'flash.gotIt', 'quiz.seeResults', 'lesson.start', 'badge.earned', 'tutor.askCypher',
    'mission.term.helpObjectives', 'topology.state.blocked', 'soc.monitoring.title',
  ];
  it('every chrome key is translated in FR and ES', () => {
    for (const key of keys) {
      for (const lang of ['fr', 'es']) {
        expect(MESSAGES[lang][key], `${lang} ${key}`).toBeTruthy();
        expect(MESSAGES[lang][key], `${lang} ${key}`).not.toBe(MESSAGES.en[key]);
      }
    }
  });

  it('typed commands stay English inside localized console prose', () => {
    expect(translate('fr', 'mission.bannerHelp')).toContain('help');
    expect(translate('es', 'mission.term.attestUsage')).toContain('attest');
    expect(translate('fr', 'report.gateSuffix')).toContain('objectives');
  });
});

describe('lesson video titles', () => {
  it('all 137 videos have EN/FR/ES title and blurb, FR/ES differ from EN', () => {
    expect(WALKTHROUGH_VIDEO_IDS).toHaveLength(137);
    for (const id of WALKTHROUGH_VIDEO_IDS) {
      for (const part of ['title', 'blurb']) {
        const key = `video.${id}.${part}`;
        expect(MESSAGES.en[key], key).toBeTruthy();
        expect(MESSAGES.fr[key], key).toBeTruthy();
        expect(MESSAGES.es[key], key).toBeTruthy();
        expect(MESSAGES.fr[key], key).not.toBe(MESSAGES.en[key]);
        expect(MESSAGES.es[key], key).not.toBe(MESSAGES.en[key]);
      }
    }
  });
});

describe('visual lab subject catalogue + legal/contact (2026-12-17 leak batch)', () => {
  it('every gallery subject has FR/ES label and blurb', () => {
    expect(SUBJECTS.length).toBeGreaterThan(40);
    for (const s of SUBJECTS) {
      for (const part of ['label', 'blurb']) {
        const key = `visual.subject.${s.id}.${part}`;
        expect(MESSAGES.en[key], key).toBeTruthy();
        expect(MESSAGES.fr[key], key).toBeTruthy();
        expect(MESSAGES.es[key], key).toBeTruthy();
        if (part === 'blurb') {
          expect(MESSAGES.fr[key], key).not.toBe(MESSAGES.en[key]);
          expect(MESSAGES.es[key], key).not.toBe(MESSAGES.en[key]);
        }
      }
    }
  });

  it('subject titles/blurbs carry no encoding corruption (2026-12-20 UPS title)', () => {
    // FR UPS shipped as "’onduleur (UPS)" (missing L) and equipment blurbs
    // carried "?" where accented letters belonged.
    expect(MESSAGES.fr['visual.subject.ups.label']).toBe('L’onduleur (UPS)');
    for (const s of SUBJECTS) {
      for (const part of ['label', 'blurb']) {
        const key = `visual.subject.${s.id}.${part}`;
        for (const lang of ['fr', 'es']) {
          expect(MESSAGES[lang][key], `${lang} ${key}`).not.toContain('?');
          expect(MESSAGES[lang][key], `${lang} ${key}`).not.toMatch(/^’/);
        }
      }
    }
  });

  it('gallery renders French subject titles/blurbs, not English', () => {
    const html = inLang('fr', (
      <LabGallery subjects={SUBJECTS} categories={['Hardware', 'Networking']} onSelect={() => {}} isSimulator={isSimulator} displayLabel={displayLabel} />
    ));
    expect(html).toContain('Commutateur réseau');
    expect(html).toContain('voyants de liaison');
    expect(html).not.toContain('Network Switch Simulator');
    expect(html).not.toContain('Drive a live 48-port switch');
  });

  it('gallery renders Spanish subject titles/blurbs, not English', () => {
    const html = inLang('es', (
      <LabGallery subjects={SUBJECTS} categories={['Hardware']} onSelect={() => {}} isSimulator={isSimulator} displayLabel={displayLabel} />
    ));
    expect(html).toContain('Switch de red');
    expect(html).not.toContain('Network Switch Simulator');
  });

  const renderPublic = (lang, Page, path) => inLang(lang, (
    <ThemeProvider>
      <AuthProvider initialAuth={{ user: null, isLoadingAuth: false, authChecked: true }}>
        <StaticRouter location={path}><Page /></StaticRouter>
      </AuthProvider>
    </ThemeProvider>
  ));

  it('privacy/terms/contact render in French and Spanish', () => {
    const frPrivacy = renderPublic('fr', Privacy, '/privacy');
    expect(frPrivacy).toContain('Politique de confidentialité');
    expect(frPrivacy).toContain('ne vendons vos données personnelles');
    expect(frPrivacy).not.toContain('What we do not do');
    const esTerms = renderPublic('es', Terms, '/terms');
    expect(esTerms).toContain('Términos del servicio');
    expect(esTerms).toContain('nivel gratuito');
    expect(esTerms).not.toContain('The free tier');
    const frContact = renderPublic('fr', Contact, '/contact');
    expect(frContact).toContain('Nous contacter');
    expect(frContact).not.toContain('Before you write');
  });

  it('milestone celebrations and ranks localize', () => {
    const fr = detectMilestones({ xp: 0, badges: [] }, { xp: 100, badges: ['first-steps'] }, 'fr');
    expect(fr.map((m) => m.title).join(' ')).toContain('Niveau');
    expect(fr.map((m) => m.title).join(' ')).toContain('Badge obtenu');
    expect(fr.map((m) => m.title).join(' ')).not.toContain('Badge earned');
    expect(localizedRank('Security Analyst', 'es')).toBe('Analista de seguridad');
    expect(localizedRank('Security Analyst', 'en')).toBe('Security Analyst');
  });
});
