import { describe, expect, it } from 'vitest';
import securityEn from '@/data/catalog/lessons/security';
import cisspEn from '@/data/catalog/lessons/cissp';
import introItEn from '@/data/catalog/lessons/intro-it';
import networkEn from '@/data/catalog/lessons/network';
import linuxEn from '@/data/catalog/lessons/linux';
import routingEn from '@/data/catalog/lessons/routing';
import cyberEn from '@/data/catalog/lessons/cyber';
import gitEn from '@/data/catalog/lessons/git';
import pythonEn from '@/data/catalog/lessons/python';
import cloudEn from '@/data/catalog/lessons/cloud';
import awsSaaEn from '@/data/catalog/lessons/aws-saa';
import cysaEn from '@/data/catalog/lessons/cysa';
import awsSecurityEn from '@/data/catalog/lessons/aws-security';
import aiEn from '@/data/catalog/lessons/ai';
import terraformEn from '@/data/catalog/lessons/terraform';
import cppEn from '@/data/catalog/lessons/cpp';
import goEn from '@/data/catalog/lessons/go';
import rustEn from '@/data/catalog/lessons/rust';
import sqlEn from '@/data/catalog/lessons/sql';
import dockerEn from '@/data/catalog/lessons/docker';
import kubernetesEn from '@/data/catalog/lessons/kubernetes';
import { LESSON_CONTENT_I18N, LESSON_I18N_QUEUE } from '@/data/catalog/lessonContentI18n';
import { freeLessonContentI18n, lessonExcerptsI18n } from '@/data/content-public';
import { getLessonContent, getFreeLessonContentSync, clearContentCache } from '@/lib/content';
import { getLessonExcerpt } from '@/data/academy';

// Phase 2 lesson i18n: Security+ complete (9/9), CISSP complete 25/25
// (cissp-mindset, cissp-d1..cissp-d8, all eight deep dives
// cissp-d1b..cissp-d8b, cissp-cap-d1..cissp-cap-d8),
// Introduction to IT complete (6/6), Networking complete (9/9),
// Linux complete (10/10) and Cybersecurity Operations complete
// (37/37, cy-linux..secplus-thirdparty-scenarios in lesson order,
// final 8 added 2026-12-22) and Git complete
// (8/8) and Python complete (9/9) and Routing complete (10/10) and
// Cloud complete (9/9), AWS Solutions Architect – Associate
// complete (11/11, saa-iam … saa-storage-cost, 2026-12-22),
// CySA+ complete (8/8, cysa-soc-foundations … cysa-reporting,
// 2026-12-22), AWS Security – Specialty complete (10/10,
// awss-threat-detect … awss-governance, 2026-12-22), AI
// Engineering complete (9/9, ai-ml-basics … ai-governance,
// 2026-12-22), Terraform complete (9/9, tf-iac-basics …
// tf-prod-security, 2026-12-22) and C++ complete (9/9,
// cpp-basics … cpp-safety, 2026-12-22) and Go complete (8/8,
// go-basics … go-stdlib-testing, 2026-12-23) and Rust complete (8/8,
// rust-basics … rust-concurrency, 2026-12-23) and SQL complete (8/8,
// sql-basics … sql-transactions-security, 2026-12-23) and Docker complete (8/8,
// docker-basics … docker-ops, 2026-12-23) and Kubernetes complete
// (8/8, k8s-basics … k8s-security, 2026-12-23), fr-FR + es —
// 228/228 lessons per language, every lesson body translated.
// LESSON_I18N_QUEUE is empty.
const CYBER37 = Object.keys(cyberEn);
const ROUTING10 = Object.keys(routingEn);
const CLOUD9 = Object.keys(cloudEn);
const SAA11 = Object.keys(awsSaaEn);
const CYSA8 = Object.keys(cysaEn);
const AWSS10 = Object.keys(awsSecurityEn);
const AI9 = Object.keys(aiEn);
const TF9 = Object.keys(terraformEn);
const CPP9 = Object.keys(cppEn);
const GO8 = Object.keys(goEn);
const RUST8 = Object.keys(rustEn);
const SQL8 = Object.keys(sqlEn);
const DOCKER8 = Object.keys(dockerEn);
const K8S8 = Object.keys(kubernetesEn);
const TRANSLATED = [...Object.keys(securityEn), ...Object.keys(cisspEn),
  ...Object.keys(introItEn), ...Object.keys(networkEn), ...Object.keys(linuxEn),
  ...CYBER37, ...Object.keys(gitEn),
  ...Object.keys(pythonEn), ...ROUTING10, ...CLOUD9, ...SAA11, ...CYSA8, ...AWSS10, ...AI9, ...TF9, ...CPP9, ...GO8, ...RUST8, ...SQL8, ...DOCKER8, ...K8S8];
const EN = { ...securityEn, ...cisspEn, ...introItEn, ...networkEn, ...linuxEn,
  ...cyberEn, ...gitEn,
  ...pythonEn, ...routingEn,
  ...Object.fromEntries(CLOUD9.map((id) => [id, cloudEn[id]])),
  ...Object.fromEntries(SAA11.map((id) => [id, awsSaaEn[id]])),
  ...Object.fromEntries(CYSA8.map((id) => [id, cysaEn[id]])),
  ...Object.fromEntries(AWSS10.map((id) => [id, awsSecurityEn[id]])),
  ...Object.fromEntries(AI9.map((id) => [id, aiEn[id]])),
  ...Object.fromEntries(TF9.map((id) => [id, terraformEn[id]])),
  ...Object.fromEntries(CPP9.map((id) => [id, cppEn[id]])),
  ...Object.fromEntries(GO8.map((id) => [id, goEn[id]])),
  ...Object.fromEntries(RUST8.map((id) => [id, rustEn[id]])),
  ...Object.fromEntries(SQL8.map((id) => [id, sqlEn[id]])),
  ...Object.fromEntries(DOCKER8.map((id) => [id, dockerEn[id]])),
  ...Object.fromEntries(K8S8.map((id) => [id, kubernetesEn[id]])) };

function shape(lesson) {
  return {
    overview: lesson.overview?.length,
    learnSections: lesson.learn?.length,
    learnBody: lesson.learn?.map((s) => s.body.map((p) => (typeof p === 'string' ? 'p' : `stack:${p.stack.items.length}:${p.stack.items.map((i) => i.tone).join(',')}`))),
    examples: lesson.examples?.length,
    cheatSheet: lesson.cheatSheet?.length,
    furtherReadingUrls: lesson.further_reading?.map((r) => r.url),
    architectureLines: lesson.architecture?.diagram.split('\n').length ?? null,
  };
}

describe('lesson i18n (Security+ + CISSP + Intro IT + Networking + Linux + Cyber 37 + Git + Python + Routing 10 + Cloud 9 + AWS SAA 11 + CySA+ 8 + AWS Security 10 + AI 9 + Terraform 9 + C++ 9 + Go 8 + Rust 8 + SQL 8 + Docker 8 + Kubernetes 8, fr/es)', () => {
  it('translates all Security+, CISSP, Intro IT, Networking, Linux, all 37 Cyber, all Git, all Python, all Routing, all Cloud, all AWS SAA, all CySA+, all AWS Security, all AI, all Terraform, all C++, all Go, all Rust, all SQL, all Docker and all Kubernetes lessons in fr and es (228/228)', () => {
    for (const lang of ['fr', 'es']) {
      expect(Object.keys(LESSON_CONTENT_I18N[lang]).sort()).toEqual([...TRANSLATED].sort());
    }
  });

  it('translated bodies are structurally parallel to English', () => {
    for (const lang of ['fr', 'es']) {
      for (const id of TRANSLATED) {
        expect(shape(LESSON_CONTENT_I18N[lang][id]), `${lang}:${id}`).toEqual(shape(EN[id]));
        // No paragraph left in English by accident (headings may share
        // proper nouns, bodies may not be verbatim copies).
        const enParas = EN[id].learn.flatMap((s) => s.body.filter((p) => typeof p === 'string'));
        const trParas = LESSON_CONTENT_I18N[lang][id].learn.flatMap((s) => s.body.filter((p) => typeof p === 'string'));
        trParas.forEach((p, i) => expect(p, `${lang}:${id} para ${i}`).not.toBe(enParas[i]));
        expect(LESSON_CONTENT_I18N[lang][id].overview[0]).not.toBe(EN[id].overview[0]);
      }
    }
  });

  it('queue manifest counts match the English sources exactly', () => {
    expect(LESSON_I18N_QUEUE.map((q) => q.lessonId)).toEqual(
      Object.keys(cisspEn).filter((id) => !TRANSLATED.includes(id)),
    );
    for (const q of LESSON_I18N_QUEUE) {
      const lesson = cisspEn[q.lessonId];
      const stacks = lesson.learn.flatMap((s) => s.body.filter((p) => typeof p === 'object'));
      expect(q.langs).toEqual(['fr', 'es']);
      expect(q.overview).toBe(lesson.overview.length);
      expect(q.learnSections).toBe(lesson.learn.length);
      expect(q.learnParagraphs).toBe(lesson.learn.flatMap((s) => s.body.filter((p) => typeof p === 'string')).length);
      expect(q.stacks).toBe(stacks.length);
      expect(q.stackItems).toBe(stacks.reduce((a, p) => a + p.stack.items.length, 0));
      expect(q.examples).toBe(lesson.examples.length);
      expect(q.cheatSheet).toBe(lesson.cheatSheet.length);
      expect(q.furtherReading).toBe(lesson.further_reading.length);
      const json = JSON.stringify(lesson);
      expect(q.sourceChars).toBe(json.length);
      expect(q.sourceWords).toBe(json.split(/\s+/).length);
      // Queued lessons are not half-translated.
      expect(LESSON_CONTENT_I18N.fr[q.lessonId]).toBeUndefined();
      expect(LESSON_CONTENT_I18N.es[q.lessonId]).toBeUndefined();
    }
    // Every CISSP lesson is either translated or queued, never both/neither.
    const covered = [...TRANSLATED.filter((id) => id in cisspEn),
      ...LESSON_I18N_QUEUE.map((q) => q.lessonId)].sort();
    expect(covered).toEqual(Object.keys(cisspEn).sort());
  });

  it('public bundle carries only the free lesson translation + excerpts', () => {
    for (const lang of ['fr', 'es']) {
      // sec-concepts (Security+), net-osi (Networking), lx-cli
      // (Linux), py-basics (Python) and cl-concepts (Cloud) are the
      // five free lessons, now all translated (2026-12-20);
      // sec-threats/sec-malware, every Intro IT lesson, the other Linux
      // lessons, the other Python lessons and the Routing lessons are
      // premium and must never be bundled, in any language.
      expect(Object.keys(freeLessonContentI18n[lang]).sort()).toEqual(['cl-concepts', 'lx-cli', 'net-osi', 'py-basics', 'sec-concepts']);
      expect(freeLessonContentI18n[lang]['sec-concepts'].overview[0])
        .toBe(LESSON_CONTENT_I18N[lang]['sec-concepts'].overview[0]);
      expect(Object.keys(lessonExcerptsI18n[lang]).sort()).toEqual([...TRANSLATED].sort());
      expect(lessonExcerptsI18n[lang]['sec-malware'])
        .toBe(LESSON_CONTENT_I18N[lang]['sec-malware'].overview[0]);
    }
  });

  it('free lesson serves fr/es from the bundle and reports the language', async () => {
    clearContentCache();
    const fr = await getLessonContent('sec-concepts', 'fr');
    expect(fr.lang).toBe('fr');
    expect(fr.content.overview[0]).toContain('Chaque décision de sécurité');
    const es = getFreeLessonContentSync('sec-concepts', 'es');
    expect(es.lang).toBe('es');
    expect(es.content.learn[0].heading).toContain('no repudio');
    const en = getFreeLessonContentSync('sec-concepts');
    expect(en.lang).toBe('en');
  });

  it('translated excerpts serve fr/es, unknown lessons fall back', () => {
    expect(getLessonExcerpt('sec-malware', 'fr')).toContain('Les logiciels malveillants');
    expect(getLessonExcerpt('sec-crypto', 'fr')).not.toBe(getLessonExcerpt('sec-crypto', 'en'));
    // cissp-d6 was the last queue head; it now serves French/Spanish.
    expect(getLessonExcerpt('cissp-d6', 'fr')).toContain('Le domaine 6');
    expect(getLessonExcerpt('cissp-cap-d8', 'es')).toContain('Los escenarios del dominio 8');
    expect(getLessonExcerpt('it-what-is-it', 'fr')).toContain("L'informatique est la discipline");
    expect(getLessonExcerpt('net-osi', 'es')).toContain('Cada conversación de red');
    expect(getLessonExcerpt('net-switch-route', 'fr')).toContain('Les commutateurs déplacent les trames');
    expect(getLessonExcerpt('lx-cli', 'fr')).toContain("La ligne de commande est l'interface native");
    expect(getLessonExcerpt('lx-secure', 'es')).toContain('Una instalación de Linux por defecto');
    expect(getLessonExcerpt('rt-routing-security', 'fr')).toContain('Les protocoles de routage');
    expect(getLessonExcerpt('rt-routing-security', 'es')).toContain('Los protocolos de enrutamiento');
    expect(getLessonExcerpt('cy-linux', 'fr')).not.toBe(getLessonExcerpt('cy-linux', 'en'));
    expect(getLessonExcerpt('cy-soc', 'es')).not.toBe(getLessonExcerpt('cy-soc', 'en'));
    expect(getLessonExcerpt('git-basics', 'fr')).toContain('Tout projet sérieux');
    expect(getLessonExcerpt('git-basics', 'es')).toContain('Todo proyecto serio');
    expect(getLessonExcerpt('git-internals-hygiene', 'fr')).not.toBe(getLessonExcerpt('git-internals-hygiene', 'en'));
    expect(getLessonExcerpt('py-basics', 'fr')).toContain('Python est le langage');
    expect(getLessonExcerpt('py-basics', 'es')).toContain('Python es el lenguaje');
    expect(getLessonExcerpt('py-testing-packaging', 'fr')).not.toBe(getLessonExcerpt('py-testing-packaging', 'en'));
    expect(getLessonExcerpt('py-security-tools', 'fr')).toContain('Les équipes de sécurité');
    expect(getLessonExcerpt('py-security-tools', 'es')).toContain('Los equipos de seguridad');
    expect(getLessonExcerpt('cl-concepts', 'fr')).toContain('Le cloud a changé');
    expect(getLessonExcerpt('cl-concepts', 'es')).toContain('La computación en la nube');
    expect(getLessonExcerpt('rt-fundamentals', 'fr')).toContain('Le routage, c\'est');
    expect(getLessonExcerpt('rt-isis', 'es')).toContain('IS-IS es un protocolo');
    expect(getLessonExcerpt('rt-bgp', 'fr')).toContain('BGP est le protocole de routage');
    expect(getLessonExcerpt('rt-bgp', 'es')).toContain('BGP es el protocolo de enrutamiento');
    expect(getLessonExcerpt('rt-routing-troubleshooting', 'fr')).not.toBe(getLessonExcerpt('rt-routing-troubleshooting', 'en'));
    expect(getLessonExcerpt('cl-containers-iac', 'es')).not.toBe(getLessonExcerpt('cl-containers-iac', 'en'));
    expect(getLessonExcerpt('cl-security', 'fr')).toContain("Dans le cloud, l'identité");
    expect(getLessonExcerpt('cl-security', 'es')).toContain('En la nube, la identidad');
    expect(getLessonExcerpt('cl-sre', 'fr')).not.toBe(getLessonExcerpt('cl-sre', 'en'));
    expect(getLessonExcerpt('cy-threat-intel', 'fr')).toContain('Le renseignement sur les menaces');
    expect(getLessonExcerpt('cy-threat-intel', 'es')).toContain('La inteligencia de amenazas');
    expect(getLessonExcerpt('cy-vulns', 'fr')).not.toBe(getLessonExcerpt('cy-vulns', 'en'));
    expect(getLessonExcerpt('cy-cloud-arch', 'fr')).toContain('La sécurité du cloud');
    expect(getLessonExcerpt('cy-cloud-arch', 'es')).toContain('La seguridad en la nube');
    expect(getLessonExcerpt('cy-governance', 'fr')).not.toBe(getLessonExcerpt('cy-governance', 'en'));
    expect(getLessonExcerpt('secplus-soc-scenarios', 'es')).not.toBe(getLessonExcerpt('secplus-soc-scenarios', 'en'));
    expect(getLessonExcerpt('secplus-hardening-vuln', 'fr')).toContain('Le durcissement et la gestion des vulnérabilités');
    expect(getLessonExcerpt('secplus-cloud-scenarios', 'es')).toContain('La seguridad en la nube es la disciplina');
    expect(getLessonExcerpt('secplus-netarch-scenarios', 'fr')).toContain("L'architecture réseau est la discipline");
    expect(getLessonExcerpt('secplus-thirdparty-scenarios', 'es')).toContain('Tu seguridad ahora depende de otras empresas');
    expect(getLessonExcerpt('saa-iam', 'fr')).toContain("Toute architecture AWS repose sur l'identité");
    expect(getLessonExcerpt('saa-iam', 'es')).toContain('Toda arquitectura de AWS se apoya en la identidad');
    expect(getLessonExcerpt('saa-databases', 'fr')).not.toBe(getLessonExcerpt('saa-databases', 'en'));
    expect(getLessonExcerpt('saa-caching-cdn', 'fr')).toContain('La performance sur AWS tient rarement');
    expect(getLessonExcerpt('saa-storage-cost', 'es')).not.toBe(getLessonExcerpt('saa-storage-cost', 'en'));
    expect(getLessonExcerpt('cysa-soc-foundations', 'fr')).toContain("Un centre d'opérations de sécurité (SOC) est l'endroit");
    expect(getLessonExcerpt('cysa-soc-foundations', 'es')).toContain('Un centro de operaciones de seguridad (SOC) es donde');
    expect(getLessonExcerpt('cysa-vuln-management', 'fr')).not.toBe(getLessonExcerpt('cysa-vuln-management', 'en'));
    expect(getLessonExcerpt('cysa-incident-response', 'fr')).toContain('Toutes les organisations connaîtront des incidents');
    expect(getLessonExcerpt('cysa-incident-response', 'es')).toContain('Toda organización tendrá incidentes');
    expect(getLessonExcerpt('cysa-reporting', 'fr')).not.toBe(getLessonExcerpt('cysa-reporting', 'en'));
    expect(getLessonExcerpt('awss-threat-detect', 'fr')).toContain('La détection des menaces dans AWS');
    expect(getLessonExcerpt('awss-threat-detect', 'es')).toContain('La detección de amenazas en AWS');
    expect(getLessonExcerpt('awss-monitor-analyze', 'fr')).not.toBe(getLessonExcerpt('awss-monitor-analyze', 'en'));
    expect(getLessonExcerpt('awss-network-security', 'fr')).toContain('La sécurité réseau dans AWS');
    expect(getLessonExcerpt('awss-network-security', 'es')).toContain('La seguridad de red en AWS');
    expect(getLessonExcerpt('awss-governance', 'fr')).not.toBe(getLessonExcerpt('awss-governance', 'en'));
    expect(getLessonExcerpt('ai-ml-basics', 'fr')).toContain("L'apprentissage automatique construit");
    expect(getLessonExcerpt('ai-ml-basics', 'es')).toContain('El aprendizaje automático construye');
    expect(getLessonExcerpt('ai-llm-basics', 'fr')).not.toBe(getLessonExcerpt('ai-llm-basics', 'en'));
    expect(getLessonExcerpt('ai-rag', 'fr')).toContain('La génération augmentée par récupération');
    expect(getLessonExcerpt('ai-rag', 'es')).toContain('La generación aumentada por recuperación');
    expect(getLessonExcerpt('ai-governance', 'fr')).not.toBe(getLessonExcerpt('ai-governance', 'en'));
    expect(getLessonExcerpt('tf-iac-basics', 'fr')).toContain('Terraform transforme');
    expect(getLessonExcerpt('tf-iac-basics', 'es')).toContain('Terraform convierte');
    expect(getLessonExcerpt('tf-core-workflow', 'fr')).not.toBe(getLessonExcerpt('tf-core-workflow', 'en'));
    expect(getLessonExcerpt('tf-resources', 'fr')).toContain('Les ressources sont les noms de Terraform');
    expect(getLessonExcerpt('tf-prod-security', 'es')).not.toBe(getLessonExcerpt('tf-prod-security', 'en'));
    expect(getLessonExcerpt('cpp-basics', 'fr')).toContain('C++ est un langage compilé');
    expect(getLessonExcerpt('cpp-basics', 'es')).toContain('C++ es un lenguaje compilado');
    expect(getLessonExcerpt('cpp-types', 'fr')).toContain('C++ est typé statiquement');
    expect(getLessonExcerpt('cpp-safety', 'es')).not.toBe(getLessonExcerpt('cpp-safety', 'en'));
    expect(getLessonExcerpt('go-basics', 'fr')).toContain('Go est un langage compilé');
    expect(getLessonExcerpt('go-basics', 'es')).toContain('Go es un lenguaje compilado');
    expect(getLessonExcerpt('go-concurrency', 'fr')).not.toBe(getLessonExcerpt('go-concurrency', 'en'));
    expect(getLessonExcerpt('go-stdlib-testing', 'es')).not.toBe(getLessonExcerpt('go-stdlib-testing', 'en'));
    expect(getLessonExcerpt('rust-basics', 'fr')).toContain('Rust est un langage de programmation système');
    expect(getLessonExcerpt('rust-basics', 'es')).toContain('Rust es un lenguaje de programación de sistemas');
    expect(getLessonExcerpt('rust-concurrency', 'fr')).not.toBe(getLessonExcerpt('rust-concurrency', 'en'));
    expect(getLessonExcerpt('rust-concurrency', 'es')).not.toBe(getLessonExcerpt('rust-concurrency', 'en'));
    expect(getLessonExcerpt('sql-basics', 'fr')).toContain('Presque toutes les applications');
    expect(getLessonExcerpt('sql-basics', 'es')).toContain('Casi todas las aplicaciones');
    expect(getLessonExcerpt('sql-transactions-security', 'fr')).not.toBe(getLessonExcerpt('sql-transactions-security', 'en'));
    expect(getLessonExcerpt('sql-transactions-security', 'es')).not.toBe(getLessonExcerpt('sql-transactions-security', 'en'));
    expect(getLessonExcerpt('docker-basics', 'fr')).toContain('Avant les conteneurs');
    expect(getLessonExcerpt('docker-basics', 'es')).toContain('Antes de los contenedores');
    expect(getLessonExcerpt('docker-ops', 'fr')).not.toBe(getLessonExcerpt('docker-ops', 'en'));
    expect(getLessonExcerpt('docker-ops', 'es')).not.toBe(getLessonExcerpt('docker-ops', 'en'));
    expect(getLessonExcerpt('k8s-basics', 'fr')).toContain('Docker a appris au monde');
    expect(getLessonExcerpt('k8s-basics', 'es')).toContain('Docker enseñó al mundo');
    expect(getLessonExcerpt('k8s-security', 'fr')).not.toBe(getLessonExcerpt('k8s-security', 'en'));
    expect(getLessonExcerpt('k8s-security', 'es')).not.toBe(getLessonExcerpt('k8s-security', 'en'));
    expect(getLessonExcerpt('no-such-lesson', 'fr')).toBe('');
    expect(LESSON_I18N_QUEUE.map((q) => q.lessonId)).toEqual([]);
    // Deep dives serve translated excerpts in both languages.
    expect(getLessonExcerpt('cissp-d3b', 'fr')).toContain('Objectifs couverts');
    expect(getLessonExcerpt('cissp-d4b', 'fr')).toContain('Objectifs couverts');
    expect(getLessonExcerpt('cissp-d4b', 'es')).toContain('Objetivos cubiertos');
    expect(getLessonExcerpt('cissp-d5b', 'es')).toContain('Objetivos cubiertos');
    expect(getLessonExcerpt('cissp-d6b', 'fr')).not.toBe(getLessonExcerpt('cissp-d6b', 'en'));
    expect(getLessonExcerpt('cissp-d7b', 'fr')).toContain('Objectifs couverts');
    expect(getLessonExcerpt('cissp-d8b', 'es')).toContain('Objetivos cubiertos');
  });
});
