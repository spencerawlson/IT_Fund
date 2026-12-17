#!/usr/bin/env node
// Automated locale QA (phase 2C, 2026-12-17): the checks a translator PR
// must pass before human/native review. Companion docs:
// docs/LOCALIZATION-GLOSSARY.md (terminology + do-not-translate list) and
// docs/LOCALIZATION-QA.md (the human checklist).
//
// Usage: node scripts/locale-qa.mjs [--json]
// Exit 1 when any error is found; warnings never fail the run.
//
// Checks, per non-English catalogue against English:
//   - missing keys (in EN, absent in FR/ES) and extra keys (not in EN)
//   - empty / whitespace-only values
//   - placeholder mismatch: {name} sets must match EN exactly
//     (translate() substitutes {name}; a dropped or renamed placeholder
//     renders literally to the learner)
//   - untranslated strings: value byte-identical to EN, unless the key is
//     allowlisted below with a reason (do-not-translate content, cognates)
//   - stray leading/trailing whitespace, doubled spaces
// Plus mission-script parity: FR and ES carry the same mission ids, the
// same fields, the same brief length and the same beat keys — a missing
// spoken line is silent at runtime, so parity is the only guard.
import { MESSAGES } from '../src/i18n/locales.js';
import { MISSIONS_I18N, GENERIC_CLOSING_EXPLAIN_I18N } from '../src/data/missionsI18n.js';

// Keys whose FR/ES value legitimately equals English. Every entry needs a
// reason; anything not listed here and identical to EN is an error.
// Glossary: docs/LOCALIZATION-GLOSSARY.md "Do-not-translate list".
export const IDENTICAL_ALLOWLIST = {
  // Cognates / proper nouns / shipped short forms identical in FR-FR or ES
  // (module, question, concept, FAQ, Linux, 3D, DevOps, min, lab(s)...).
  fr: {
    'common.module': 'FR-FR cognate/proper noun identical to EN',
    'common.minutes': 'FR-FR cognate/proper noun identical to EN',
    'common.questions.one': 'FR-FR cognate/proper noun identical to EN',
    'common.questions.other': 'FR-FR cognate/proper noun identical to EN',
    'common.modules.one': 'FR-FR cognate/proper noun identical to EN',
    'common.modules.other': 'FR-FR cognate/proper noun identical to EN',
    'common.concepts.one': 'FR-FR cognate/proper noun identical to EN',
    'common.concepts.other': 'FR-FR cognate/proper noun identical to EN',
    'common.level.expert': 'FR-FR cognate/proper noun identical to EN',
    'footer.faq': 'FR-FR cognate/proper noun identical to EN',
    'footer.contact': 'FR-FR cognate/proper noun identical to EN',
    'academy.badges': 'FR-FR cognate/proper noun identical to EN',
    'academy.missions': 'FR-FR cognate/proper noun identical to EN',
    'landingView.pillar.cloud': 'FR-FR cognate/proper noun identical to EN',
    'catalog.modules': 'FR-FR cognate/proper noun identical to EN',
    'catalog.moduleEyebrow': 'FR-FR cognate/proper noun identical to EN',
    'library.conceptsCount': 'FR-FR cognate/proper noun identical to EN',
    'lesson.questionsPuzzles': 'FR-FR cognate/proper noun identical to EN',
    'lesson.eyebrowShort': 'FR-FR cognate/proper noun identical to EN',
    'lesson.architecture': 'FR-FR cognate/proper noun identical to EN',
    'console.track.linux': 'FR-FR cognate/proper noun identical to EN',
    'visual.filter.3d': 'FR-FR cognate/proper noun identical to EN',
    'visual.category.devops': 'FR-FR cognate/proper noun identical to EN',
    'common.volume': 'FR-FR cognate/loanword identical to EN (glossary)',
    'common.correct': 'FR-FR cognate/loanword identical to EN (glossary)',
    'common.question': 'FR-FR cognate/loanword identical to EN (glossary)',
    'soc.operationLive': 'placeholder-only template, no prose to translate',
    'exam.questionsCert': 'FR-FR cognate/loanword identical to EN (glossary)',
    'exam.navAria': 'FR-FR cognate/loanword identical to EN (glossary)',
    'lab.terminal': 'FR-FR cognate/loanword identical to EN (glossary)',
    'lab.missions': 'FR-FR cognate/loanword identical to EN (glossary)',
    'lab.guide.legend.cloud': 'FR-FR cognate/loanword identical to EN (glossary)',
    'lab.breakNormal': 'FR-FR cognate/loanword identical to EN (glossary)',
    'challenge.pts': 'FR-FR cognate/loanword identical to EN (glossary)',
    'academy.play.kickerQuiz': 'FR-FR cognate/loanword identical to EN (glossary)',
    'academy.play.modeAria': 'FR-FR cognate/loanword identical to EN (glossary)',
    'quiz.questionOf': 'FR-FR cognate/loanword identical to EN (glossary)',
    'lesson.widget.message': 'FR-FR cognate/loanword identical to EN (glossary)',
    'badge.documentTitle': 'FR-FR cognate/loanword identical to EN (glossary)',
    'badge.title': 'FR-FR cognate/loanword identical to EN (glossary)',
    'lesson.prereqModule': 'FR-FR cognate/loanword identical to EN (glossary)',
    'common.celebrationKind.badge': 'FR-FR cognate/loanword identical to EN (glossary)',
    'visual.subject.kubernetes.label': 'proper noun (product name) identical in FR-FR/ES',
    'module.documentTitle': 'FR-FR cognate/loanword identical to EN (glossary)',
    'module.tab.quiz': 'FR-FR cognate/loanword identical to EN (glossary)',
  },
  es: {
    'nav.labs': 'shipped ES short form for Labs (glossary)',
    'common.minutes': 'ES cognate/proper noun identical to EN',
    'footer.legal': 'ES cognate/proper noun identical to EN',
    'console.track.linux': 'ES cognate/proper noun identical to EN',
    'console.labsCount.one': 'ES cognate/proper noun identical to EN',
    'console.labsCount.other': 'ES cognate/proper noun identical to EN',
    'visual.filter.3d': 'ES cognate/proper noun identical to EN',
    'visual.category.hardware': 'ES cognate/proper noun identical to EN',
    'visual.category.devops': 'ES cognate/proper noun identical to EN',
    'soc.bin.cables': 'ES cognate/loanword identical to EN (glossary)',
    'soc.operationLive': 'placeholder-only template, no prose to translate',
    'lab.terminal': 'ES cognate/loanword identical to EN (glossary)',
    'lab.beta': 'ES cognate/loanword identical to EN (glossary)',
    'lab.builderCables': 'ES cognate/loanword identical to EN (glossary)',
    'lab.guide.legend.pc': 'ES cognate/loanword identical to EN (glossary)',
    'lab.guide.legend.router': 'ES cognate/loanword identical to EN (glossary)',
    'lab.guide.legend.switch': 'ES cognate/loanword identical to EN (glossary)',
    'lab.breakNormal': 'ES cognate/loanword identical to EN (glossary)',
    'challenge.pts': 'ES cognate/loanword identical to EN (glossary)',
    'lesson.widget.decimal': 'ES cognate/loanword identical to EN (glossary)',
    'visual.subject.kubernetes.label': 'proper noun (product name) identical in FR-FR/ES',
  },
};

export function placeholders(value) {
  return [...String(value).matchAll(/\{([A-Za-z0-9_]+)\}/g)].map((m) => m[1]).sort();
}

export function checkCatalogues(messages = MESSAGES, allowlist = IDENTICAL_ALLOWLIST) {
  const errors = [];
  const warnings = [];
  const en = messages.en || {};
  for (const [lang, catalogue] of Object.entries(messages)) {
    if (lang === 'en') continue;
    for (const key of Object.keys(en)) {
      if (!(key in catalogue)) {
        errors.push({ lang, key, kind: 'missing-key', detail: `in en, absent in ${lang}` });
        continue;
      }
      const value = catalogue[key];
      if (typeof value !== 'string' || value.trim() === '') {
        errors.push({ lang, key, kind: 'empty', detail: 'empty or whitespace-only value' });
        continue;
      }
      const want = placeholders(en[key]);
      const got = placeholders(value);
      if (want.join(',') !== got.join(',')) {
        errors.push({
          lang, key, kind: 'placeholder-mismatch',
          detail: `en placeholders [${want}] vs ${lang} [${got}]`,
        });
      }
      if (value === en[key] && !(allowlist[lang] && key in allowlist[lang])) {
        errors.push({
          lang, key, kind: 'untranslated',
          detail: 'identical to English and not allowlisted (see IDENTICAL_ALLOWLIST)',
        });
      }
      if (value !== value.trim()) {
        warnings.push({ lang, key, kind: 'edge-whitespace', detail: 'leading/trailing whitespace' });
      }
      if (/ {2,}/.test(value)) {
        warnings.push({ lang, key, kind: 'double-space', detail: 'doubled space' });
      }
    }
    for (const key of Object.keys(catalogue)) {
      if (!(key in en)) {
        errors.push({ lang, key, kind: 'extra-key', detail: `in ${lang}, absent in en` });
      }
    }
  }
  return { errors, warnings };
}

export function checkMissionParity(missions = MISSIONS_I18N, generic = GENERIC_CLOSING_EXPLAIN_I18N) {
  const errors = [];
  const langs = ['fr', 'es'];
  for (const lang of langs) {
    if (!generic[lang] || generic[lang].trim() === '') {
      errors.push({ lang, key: 'GENERIC_CLOSING_EXPLAIN_I18N', kind: 'missing-key', detail: `generic closing absent in ${lang}` });
    }
  }
  for (const [id, byLang] of Object.entries(missions)) {
    const [a, b] = langs.map((l) => byLang[l]);
    for (const lang of langs) {
      if (!byLang[lang]) {
        errors.push({ lang, key: id, kind: 'missing-key', detail: `mission absent in ${lang}` });
      }
    }
    if (!a || !b) continue;
    for (const field of ['closingExplain', 'summary']) {
      for (const lang of langs) {
        if (!byLang[lang][field] || byLang[lang][field].trim() === '') {
          errors.push({ lang, key: `${id}.${field}`, kind: 'empty', detail: `spoken field empty in ${lang}` });
        }
      }
    }
    if ((a.brief || []).length !== (b.brief || []).length) {
      errors.push({
        lang: 'fr/es', key: `${id}.brief`, kind: 'parity',
        detail: `brief lines fr=${(a.brief || []).length} es=${(b.brief || []).length}`,
      });
    }
    const beatsA = Object.keys(a.beats || {}).sort().join(',');
    const beatsB = Object.keys(b.beats || {}).sort().join(',');
    if (beatsA !== beatsB) {
      errors.push({ lang: 'fr/es', key: `${id}.beats`, kind: 'parity', detail: `beat keys fr=[${beatsA}] es=[${beatsB}]` });
    }
    // A spoken line identical across FR and ES is almost certainly a copy
    // that was never translated (callsigns/commands are the only shared
    // text, and they never make up a whole line).
    const linesA = [a.summary, a.closingExplain, ...(a.brief || [])];
    const linesB = [b.summary, b.closingExplain, ...(b.brief || [])];
    linesA.forEach((line, i) => {
      if (line && line === linesB[i]) {
        errors.push({ lang: 'fr/es', key: `${id}[${i}]`, kind: 'untranslated', detail: 'spoken line identical in fr and es' });
      }
    });
  }
  return { errors, warnings: [] };
}

export function runLocaleQa() {
  const cat = checkCatalogues();
  const mis = checkMissionParity();
  return {
    errors: [...cat.errors, ...mis.errors],
    warnings: [...cat.warnings, ...mis.warnings],
  };
}

const isMain = process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href;
if (isMain) {
  const { errors, warnings } = runLocaleQa();
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify({ errors, warnings }, null, 2));
  } else {
    for (const w of warnings) console.log(`warn  ${w.lang} ${w.key} ${w.kind}: ${w.detail}`);
    for (const e of errors) console.log(`ERROR ${e.lang} ${e.key} ${e.kind}: ${e.detail}`);
    console.log(`locale-qa: ${errors.length} error(s), ${warnings.length} warning(s)`);
  }
  process.exit(errors.length ? 1 : 0);
}
