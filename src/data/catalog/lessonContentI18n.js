// Translated lesson bodies, keyed by language then lesson id.
// AUTHORING SOURCE ONLY: read by scripts/export-content.mjs, which ships
// premium translations behind the entitled content API (backend/content.py,
// ?lang=fr|es) and bundles only the FREE lessons' translations into
// src/data/content-public.js. The app must never import this module
// directly — it would bundle every premium translated body for anonymous
// visitors (audit P0-1, same rule as lessonContent.js). Frontend reads
// lesson bodies via src/lib/content.js with a lang argument; a lesson with
// no translation in the requested language falls back to English and the
// API/frontend report the language actually served, never a silent mix.
//
// Adding a translation: author src/data/catalog/lessons/i18n/<track>.<lang>.js
// with structure strictly parallel to the English source (same sections,
// paragraphs, stacks, examples, cheat-sheet rows and further-reading URLs),
// register it below, remove the lesson from LESSON_I18N_QUEUE, then run
// node scripts/export-content.mjs. src/i18n/lessonI18n.test.js pins parity
// and the queue counts against the English sources.
import securityFr from './lessons/i18n/security.fr.js';
import securityEs from './lessons/i18n/security.es.js';
import cisspFr from './lessons/i18n/cissp.fr.js';
import cisspEs from './lessons/i18n/cissp.es.js';
import introItFr from './lessons/i18n/intro-it.fr.js';
import introItEs from './lessons/i18n/intro-it.es.js';
import networkFr from './lessons/i18n/network.fr.js';
import networkEs from './lessons/i18n/network.es.js';
import linuxFr from './lessons/i18n/linux.fr.js';
import linuxEs from './lessons/i18n/linux.es.js';
import routingFr from './lessons/i18n/routing.fr.js';
import routingEs from './lessons/i18n/routing.es.js';
import cyberFr from './lessons/i18n/cyber.fr.js';
import cyberEs from './lessons/i18n/cyber.es.js';
import gitFr from './lessons/i18n/git.fr.js';
import gitEs from './lessons/i18n/git.es.js';
import pythonFr from './lessons/i18n/python.fr.js';
import pythonEs from './lessons/i18n/python.es.js';
import cloudFr from './lessons/i18n/cloud.fr.js';
import cloudEs from './lessons/i18n/cloud.es.js';
import awsSaaFr from './lessons/i18n/aws-saa.fr.js';
import awsSaaEs from './lessons/i18n/aws-saa.es.js';
import cysaFr from './lessons/i18n/cysa.fr.js';
import cysaEs from './lessons/i18n/cysa.es.js';
import awsSecurityFr from './lessons/i18n/aws-security.fr.js';
import awsSecurityEs from './lessons/i18n/aws-security.es.js';
import aiFr from './lessons/i18n/ai.fr.js';
import aiEs from './lessons/i18n/ai.es.js';
import terraformFr from './lessons/i18n/terraform.fr.js';
import terraformEs from './lessons/i18n/terraform.es.js';
import cppFr from './lessons/i18n/cpp.fr.js';
import cppEs from './lessons/i18n/cpp.es.js';
import goFr from './lessons/i18n/go.fr.js';
import goEs from './lessons/i18n/go.es.js';
import rustFr from './lessons/i18n/rust.fr.js';
import rustEs from './lessons/i18n/rust.es.js';
import sqlFr from './lessons/i18n/sql.fr.js';
import sqlEs from './lessons/i18n/sql.es.js';
import dockerFr from './lessons/i18n/docker.fr.js';
import dockerEs from './lessons/i18n/docker.es.js';
import kubernetesFr from './lessons/i18n/kubernetes.fr.js';
import kubernetesEs from './lessons/i18n/kubernetes.es.js';

/** Languages with lesson-body translations (English is the source). */
export const LESSON_I18N_LANGS = ['fr', 'es'];

/** @type {Record<string, Record<string, import('./schema').LessonContent>>} */
export const LESSON_CONTENT_I18N = {
  fr: { ...securityFr, ...cisspFr, ...introItFr, ...networkFr, ...linuxFr, ...routingFr, ...cyberFr, ...gitFr, ...pythonFr, ...cloudFr, ...awsSaaFr, ...cysaFr, ...awsSecurityFr, ...aiFr, ...terraformFr, ...cppFr, ...goFr, ...rustFr, ...sqlFr, ...dockerFr, ...kubernetesFr },
  es: { ...securityEs, ...cisspEs, ...introItEs, ...networkEs, ...linuxEs, ...routingEs, ...cyberEs, ...gitEs, ...pythonEs, ...cloudEs, ...awsSaaEs, ...cysaEs, ...awsSecurityEs, ...aiEs, ...terraformEs, ...cppEs, ...goEs, ...rustEs, ...sqlEs, ...dockerEs, ...kubernetesEs },
};

// Translation queue: empty — Security+ (9/9), CISSP (25/25, incl. all
// eight deep dives cissp-d1b..cissp-d8b translated 2026-12-19),
// Introduction to IT (6/6), Networking (9/9) and Linux & Systems
// Administration (10/10) are fully translated fr-FR + es, plus
// Cybersecurity Operations complete (37/37, cy-linux …
// secplus-thirdparty-scenarios in lesson order, final 8 added
// 2026-12-22), Git complete (8/8,
// 2026-12-19), Python complete (9/9, 2026-12-19/20), Routing
// complete (10/10, 2026-12-20, incl. rt-routing-security) and
// Cloud complete (9/9, 2026-12-20/21), AWS Solutions
// Architect – Associate complete (11/11, saa-iam …
// saa-storage-cost, 2026-12-22), CySA+ complete (8/8,
// cysa-soc-foundations … cysa-reporting, 2026-12-22), AWS
// Security – Specialty complete (10/10, awss-threat-detect …
// awss-governance, 2026-12-22), AI Engineering complete (9/9,
// ai-ml-basics … ai-governance, 2026-12-22), Terraform complete
// (9/9, tf-iac-basics … tf-prod-security, 2026-12-22) and C++
// complete (9/9, cpp-basics … cpp-safety, 2026-12-22) and Go
// complete (8/8, go-basics … go-stdlib-testing, 2026-12-23) and Rust
// complete (8/8, rust-basics … rust-concurrency, 2026-12-23) and SQL
// complete (8/8, sql-basics … sql-transactions-security,
// 2026-12-23) and Docker complete (8/8, docker-basics …
// docker-ops, 2026-12-23) and Kubernetes complete (8/8,
// k8s-basics … k8s-security, 2026-12-23) — 228/228 lessons per
// language, every lesson body translated. Kept as the manifest a future track fills
// in: lessons not yet translated, in lesson order, with exact
// English-source counts (verified by lessonI18n.test.js).
// Counts are per lesson, per language: fr and es each need this much work.
export const LESSON_I18N_QUEUE = [];
