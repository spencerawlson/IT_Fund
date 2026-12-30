// Content-export sync tests: the committed artifacts (backend/data/content.json
// and src/data/content-public.js) must match a fresh build from the sources,
// the free tier must match src/lib/subscription.js, and the public module must
// contain zero premium content. Run by `vitest run` (and therefore by CI).
// If any of these fail after a curriculum edit, run `node scripts/export-content.mjs`.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildContentJson,
  buildPublicData,
  census,
  deriveLessonExcerpt,
  flattenCardsI18n,
  validateCisspPhase2,
  validateSecplusTasks,
  normaliseTrack,
  FREE_LESSON_IDS as LIB_FREE_LESSONS,
  FREE_DECK_IDS as LIB_FREE_DECKS,
  allDecks,
} from './export-content-lib.mjs';
import { FREE_LESSON_IDS, FREE_DECKS } from '@/lib/subscription';
import { tracks, freeLessonContent, freeCipherNotes, lessonExcerpts, freeLessonContentI18n, lessonExcerptsI18n, freeDeckContentI18n, deckTitlesI18n, catalogueI18n } from '@/data/content-public';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// Audit canary set (deliverable 03, F-01): verbatim premium strings that must
// never appear in any public artifact. The last one is the premium cypher note
// (net-switch-route) — it must also stay out of the public module.
const CANARIES = [
  'Bell-LaPadula enforces confidentiality',
  'Treat it as likely C2 beaconing',
  'A control should never cost more than the value of the asset it protects',
  'What is the goal of a Business Continuity Plan',
  'four canons of the ISC2 Code of Ethics',
  'NetFlow shows a workstation opening an HTTPS connection',
  'Longest prefix match is decided before administrative distance',
];

const text = (s) => typeof s === 'string' && s.trim().length > 0;

describe('content export', () => {
  it('free tier in the export matches src/lib/subscription.js (single source of truth)', () => {
    expect([...LIB_FREE_LESSONS].sort()).toEqual([...FREE_LESSON_IDS].sort());
    expect([...LIB_FREE_DECKS].sort()).toEqual([...FREE_DECKS].sort());
  });

  it('committed backend/data/content.json matches a fresh build (ignoring generatedAt)', () => {
    const fresh = buildContentJson();
    const committed = JSON.parse(readFileSync(join(ROOT, 'backend', 'data', 'content.json'), 'utf8'));
    const { generatedAt: _freshAt, ...freshRest } = fresh;
    const { generatedAt: _committedAt, ...committedRest } = committed;
    expect(committedRest).toEqual(freshRest);
  });

  it('committed src/data/content-public.js matches a fresh build', () => {
    const fresh = buildPublicData();
    expect({ tracks, freeLessonContent, freeCipherNotes, lessonExcerpts, freeLessonContentI18n, lessonExcerptsI18n, freeDeckContentI18n, deckTitlesI18n, catalogueI18n }).toEqual({
      tracks: fresh.tracks,
      freeLessonContent: fresh.freeLessonContent,
      freeCipherNotes: fresh.freeCipherNotes,
      lessonExcerpts: fresh.lessonExcerpts,
      freeLessonContentI18n: fresh.freeLessonContentI18n,
      lessonExcerptsI18n: fresh.lessonExcerptsI18n,
      freeDeckContentI18n: fresh.freeDeckContentI18n,
      deckTitlesI18n: fresh.deckTitlesI18n,
      catalogueI18n: fresh.catalogueI18n,
    });
  });

  // Flashcards/exams i18n (mechanism PR #263; first content 2026-12-17):
  // overlays keyed by card UUID (shared-UUID rule), premium translations
  // gated like lessons (premium-bundle rule). The five FREE decks (57
  // cards, 7 puzzles) and the twelve Security+ decks (223 cards, 6 puzzles,
  // second tranche 2026-12-17) and the twenty-five CISSP decks (334
  // cards incl. all eight deep dives cissp-d1b..cissp-d8b 2026-12-19,
  // 5 puzzles) are fully translated fr+es; every
  // other deck's cards are still English and the census says exactly that;
  // deck titles/summaries are translated for all 231 decks (catalogue tranche). Public
  // bundle: free decks' bodies + translated deck titles (already-public
  // structure) — Security+/CISSP card bodies stay behind the entitled API.
  describe('cards i18n mechanism', () => {
    const SECURITY_DECKS = [
      'sec-concepts', 'sec-threats', 'sec-malware', 'sec-crypto', 'sec-iam',
      'sec-architecture', 'sec-ops', 'sec-governance', 'sec-ai-apps',
      'sec-801-ai', 'sec-801-attacks', 'sec-801-defence',
    ];
    const CISSP_DECKS = [
      'cissp-mindset', 'cissp-d1', 'cissp-d1b', 'cissp-d2', 'cissp-d2b',
      'cissp-d3', 'cissp-d3b', 'cissp-d4', 'cissp-d4b', 'cissp-d5', 'cissp-d5b',
      'cissp-d6', 'cissp-d6b', 'cissp-d7', 'cissp-d7b', 'cissp-d8', 'cissp-d8b',
      'cissp-cap-d1', 'cissp-cap-d2', 'cissp-cap-d3', 'cissp-cap-d4',
      'cissp-cap-d5', 'cissp-cap-d6', 'cissp-cap-d7', 'cissp-cap-d8',
    ];
    const CYBER_BEGINNER_DECKS = [
      'cy-frameworks', 'cy-crypto', 'cy-concepts',
      'cy-soc', 'cy-threat-actors', 'cy-malware',
    ];
    const GIT_DECKS = [
      'git-basics', 'git-staging-commits', 'git-remotes', 'git-branching',
      'git-conflicts', 'git-undo', 'git-workflows', 'git-internals-hygiene',
    ];
    // py-basics is already in LIB_FREE_DECKS; these are the eight
    // remaining Python decks translated 2026-12-19/20 (Python complete).
    const PYTHON_DECKS = [
      'py-flow', 'py-collections', 'py-files-errors', 'py-oop',
      'py-automation', 'py-concurrency', 'py-testing-packaging',
      'py-security-tools',
    ];
    // All 10 Routing decks translated 2026-12-20 (Routing complete),
    // plus Cloud cl-core-services … cl-sre (cl-concepts is already
    // in LIB_FREE_DECKS; Cloud complete 2026-12-21), plus Cyber
    // cy-threat-intel, cy-detection-labs and cy-vulns (2026-12-21;
    // cy-threat-actors/cy-malware already in CYBER_BEGINNER_DECKS).
    const ROUTING_DECKS = [
      'rt-fundamentals', 'rt-static', 'rt-rip', 'rt-ospf', 'rt-eigrp',
      'rt-isis', 'rt-bgp', 'rt-redistribution', 'rt-routing-security',
      'rt-routing-troubleshooting',
    ];
    const CLOUD_DECKS = [
      'cl-core-services', 'cl-billing-support', 'cl-networking',
      'cl-architecture', 'cl-containers-iac', 'cl-security',
      'cl-ccsp', 'cl-sre',
    ];
    const CYBER_NEXT_DECKS = ['cy-threat-intel', 'cy-detection-labs', 'cy-vulns',
      'cy-cloud-arch', 'cy-net-arch', 'cy-secure-proto', 'cy-risk',
      'cy-governance', 'secplus-soc-scenarios', 'secplus-hardening-vuln',
      'secplus-secops-tooling', 'secplus-ir-scenarios',
      'secplus-threat-scenarios', 'secplus-malware-scenarios',
      'secplus-social-web-scenarios', 'secplus-vuln-scenarios',
      'secplus-cloud-scenarios', 'secplus-netarch-scenarios',
      'secplus-dataprotect-scenarios', 'secplus-resilience-scenarios',
      'secplus-concepts-scenarios', 'secplus-crypto-scenarios',
      'secplus-risk-scenarios', 'secplus-governance-scenarios',
      'secplus-thirdparty-scenarios'];
    // AWS SAA all 11 decks translated 2026-12-22 (saa-iam …
    // saa-storage-cost), CySA+ all 8 decks (cysa-soc-foundations …
    // cysa-reporting), AWS Security all 10 decks
    // (awss-threat-detect … awss-governance), AI all 9 decks
    // (ai-ml-basics … ai-governance), Terraform all 9 decks
    // (tf-iac-basics … tf-prod-security) and C++ all 9 decks
    // (cpp-basics … cpp-safety, C++ complete) and Go all 8 decks
    // (go-basics … go-stdlib-testing, Go complete, 2026-12-23).
    const AWS_SAA_DECKS = [
      'saa-iam', 'saa-network-security', 'saa-data-protection',
      'saa-ha-compute', 'saa-decoupling', 'saa-backup-dr',
      'saa-storage', 'saa-databases', 'saa-caching-cdn',
      'saa-compute-cost', 'saa-storage-cost',
    ];
    const CYSA_DECKS = [
      'cysa-soc-foundations', 'cysa-vuln-basics', 'cysa-siem-soar',
      'cysa-threat-hunting', 'cysa-vuln-management',
      'cysa-incident-response', 'cysa-attack-frameworks',
      'cysa-reporting',
    ];
    const AWS_SECURITY_DECKS = [
      'awss-threat-detect', 'awss-logging', 'awss-iam-foundations',
      'awss-incident-response', 'awss-monitor-analyze',
      'awss-network-security', 'awss-iam-advanced',
      'awss-data-protection', 'awss-secure-compute', 'awss-governance',
    ];
    const AI_DECKS = ['ai-ml-basics', 'ai-dl-basics', 'ai-llm-basics', 'ai-rag', 'ai-apis-tools', 'ai-finetune-eval', 'ai-agents', 'ai-security', 'ai-governance'];
    const TERRAFORM_DECKS = ['tf-iac-basics', 'tf-core-workflow', 'tf-resources', 'tf-variables', 'tf-expressions', 'tf-state-backends', 'tf-modules', 'tf-meta-lifecycle', 'tf-prod-security'];
    const CPP_DECKS = ['cpp-basics', 'cpp-types', 'cpp-control-functions', 'cpp-pointers', 'cpp-oop', 'cpp-stl', 'cpp-raii', 'cpp-modern-templates', 'cpp-safety'];
    const GO_DECKS = ['go-basics', 'go-types', 'go-control-functions', 'go-collections', 'go-structs-interfaces', 'go-errors', 'go-concurrency', 'go-stdlib-testing'];
    const RUST_DECKS = ['rust-basics', 'rust-types', 'rust-control-functions', 'rust-ownership', 'rust-structs-enums', 'rust-errors', 'rust-traits-generics', 'rust-concurrency'];
    const SQL_DECKS = ['sql-basics', 'sql-select', 'sql-aggregates', 'sql-joins', 'sql-ddl-dml', 'sql-subqueries', 'sql-indexes-norm', 'sql-transactions-security'];
    const DOCKER_DECKS = ['docker-basics', 'docker-images', 'docker-run', 'docker-data-net', 'docker-compose', 'docker-registry', 'docker-optimization-security', 'docker-ops'];
    const K8S_DECKS = ['k8s-basics', 'k8s-workloads', 'k8s-config', 'k8s-networking', 'k8s-storage', 'k8s-deployments', 'k8s-operations', 'k8s-security'];
    const TRANSLATED_DECKS = ['cy-web', 'cy-detection', 'cy-ir-forensics', ...LIB_FREE_DECKS, ...SECURITY_DECKS, ...CISSP_DECKS, ...CYBER_BEGINNER_DECKS, ...GIT_DECKS, ...PYTHON_DECKS, ...ROUTING_DECKS, ...CLOUD_DECKS, ...CYBER_NEXT_DECKS, ...AWS_SAA_DECKS, ...CYSA_DECKS, ...AWS_SECURITY_DECKS, ...AI_DECKS, ...TERRAFORM_DECKS, ...CPP_DECKS, ...GO_DECKS, ...RUST_DECKS, ...SQL_DECKS, ...DOCKER_DECKS, ...K8S_DECKS];
    it('exports free + Security+ + CISSP + Cyber beginner/next + Git + Python + Routing 10 + Cloud 8 + AWS SAA 11 + CySA+ 8 + AWS Security 10 + AI 9 + Terraform 9 + C++ 9 + Go 8 + Rust 8 + SQL 8 + Docker 8 + Kubernetes 8 decks fr/es, census 3192/206, all 231 deck titles', () => {
      const full = buildContentJson();
      for (const lang of ['fr', 'es']) {
        expect(Object.keys(full.cardsI18n[lang])).toHaveLength(3192);
        expect(Object.keys(full.puzzlesI18n[lang])).toHaveLength(53);
        expect(Object.keys(full.deckI18n[lang]).sort()).toEqual(allDecks.map((d) => d.id).sort());
      }
      // Shared-UUID rule: every translated key is a real card id from a
      // translated deck, and each translated deck is complete.
      const translatedCardIds = new Set(
        allDecks.filter((d) => TRANSLATED_DECKS.includes(d.id)).flatMap((d) => d.cards.map((c) => c.id)),
      );
      expect(translatedCardIds.size).toBe(3192);
      for (const lang of ['fr', 'es']) {
        expect(new Set(Object.keys(full.cardsI18n[lang]))).toEqual(translatedCardIds);
      }
      const fresh = buildPublicData();
      for (const lang of ['fr', 'es']) {
        expect(Object.keys(fresh.freeDeckContentI18n[lang]).sort()).toEqual([...LIB_FREE_DECKS].sort());
        expect(Object.keys(fresh.deckTitlesI18n[lang]).sort()).toEqual(allDecks.map((d) => d.id).sort());
        for (const d of allDecks) {
          expect(fresh.deckTitlesI18n[lang][d.id].title, `${lang} ${d.id} title`).toBeTruthy();
          expect(fresh.deckTitlesI18n[lang][d.id].summary, `${lang} ${d.id} summary`).toBeTruthy();
        }
      }
      expect(census().translatedCards).toEqual({ fr: 3192, es: 3192 });
      expect(census().translatedDecks).toEqual({ fr: 206, es: 206 });
      expect(census().translatedDeckTitles).toEqual({ fr: 231, es: 231 });
      expect(census().translatedCatalogue).toEqual({
        fr: { paths: 13, courses: 21, tracks: 21 },
        es: { paths: 13, courses: 21, tracks: 21 },
      });
      expect(catalogueI18n.fr.courses['network-engineering'].title).toBe('Ingénierie réseau');
      expect(catalogueI18n.es.courses['network-engineering'].title).toBe('Ingeniería de redes');
      expect(catalogueI18n.fr.paths.networking.title).toBe('Réseaux');
      expect(catalogueI18n.es.tracks.routing.title).toBe('Protocolos de enrutamiento');
    });

    it('flattens a valid overlay by UUID + deck id', () => {
      const deck = allDecks.find((d) => d.id === 'net-osi');
      const card = deck.cards[0];
      const flat = flattenCardsI18n({
        fr: {
          'net-osi': {
            title: 'Titre FR',
            cards: {
              [card.id]: { q: 'Q FR', a: 'A FR', x: 'X FR', wrong: card.wrong.map((_, i) => `W${i} FR`) },
            },
          },
        },
        es: {},
      });
      expect(flat.cardsI18n.fr[card.id]).toEqual({
        q: 'Q FR', a: 'A FR', x: 'X FR', wrong: card.wrong.map((_, i) => `W${i} FR`),
      });
      expect(flat.deckI18n.fr['net-osi']).toEqual({ title: 'Titre FR' });
      expect(flat.cardsI18n.es).toEqual({});
    });

    it('rejects unknown deck, unknown/wrong-deck UUID, wrong-length wrong[]', () => {
      const deck = allDecks.find((d) => d.id === 'net-osi');
      const other = allDecks.find((d) => d.id === 'cissp-d3');
      const card = deck.cards[0];
      const good = { q: 'Q', a: 'A', x: 'X', wrong: card.wrong.map(() => 'W') };
      expect(() => flattenCardsI18n({ fr: { 'no-such-deck': {} }, es: {} })).toThrow(/unknown deck/);
      expect(() => flattenCardsI18n({
        fr: { 'net-osi': { cards: { '00000000-0000-4000-8000-000000000000': good } } }, es: {},
      })).toThrow(/not in that deck/);
      // A real UUID filed under the wrong deck is still a hard error.
      expect(() => flattenCardsI18n({
        fr: { 'cissp-d3': { cards: { [card.id]: good } } }, es: {},
      })).toThrow(/not in that deck/);
      expect(other).toBeDefined();
      expect(() => flattenCardsI18n({
        fr: { 'net-osi': { cards: { [card.id]: { ...good, wrong: ['only-one'] } } } }, es: {},
      })).toThrow(/wrong\[\] must have/);
      expect(() => flattenCardsI18n({ de: {}, fr: {}, es: {} })).toThrow(/unknown language/);
    });
  });

  it('premium translated bodies stay out of the public module (i18n canary)', () => {
    const source = readFileSync(join(ROOT, 'src', 'data', 'content-public.js'), 'utf8');
    // sec-malware is premium: its fr/es bodies are gated like English.
    // Only the translated excerpt (overview first paragraph) is public.
    const frPremium = "Le credential stuffing essaie des paires identifiant/mot de passe";
    const esPremium = 'El credential stuffing prueba pares de usuario';
    expect(source).not.toContain(frPremium);
    expect(source).not.toContain(esPremium);
    // it-hardware / net-security are premium too: only excerpts public.
    expect(source).not.toContain('Le matériel serveur est conçu pour être entretenu');
    expect(source).not.toContain('La inspección ARP dinámica (DAI) lo bloquea');
    // lx-secure is premium too: only its excerpt is public.
    expect(source).not.toContain('Passez à l’authentification par clé et désactivez');
    expect(source).not.toContain('fail2ban vigila los registros');
    // rt-routing-security is premium too: only its excerpt is public.
    expect(source).not.toContain('Un routeur pirate qui forme une adjacence');
    expect(source).not.toContain('Un router no autorizado que forma una adyacencia');
    // py-flow is premium too (only free py-basics joins the bundle):
    // its fr/es bodies stay behind the entitled API, excerpt public.
    expect(source).not.toContain('Les valeurs falsy sont');
    expect(source).not.toContain('Los valores falsy son');
    // py-security-tools and the Routing lessons are premium too:
    // only excerpts public (cl-concepts is free, so its body IS
    // bundled — asserted via freeLessonContentI18n in lessonI18n.test).
    expect(source).not.toContain('Ne stockez jamais les mots de passe');
    expect(source).not.toContain('Nunca almacenes contraseñas con un hash');
    expect(source).not.toContain("L'horizon partagé (split horizon) interdit");
    expect(source).not.toContain('El horizonte dividido (split horizon) prohíbe');
    // Routing finisher + Cloud lessons are premium too: only excerpts
    // public (cl-concepts is free, so its body IS bundled).
    expect(source).not.toContain('Les réflecteurs de route suppriment');
    expect(source).not.toContain('Los reflectores de ruta eliminan');
    expect(source).not.toContain('Les Reserved Instances et les Savings Plans donnent');
    expect(source).not.toContain('Reserved Instances y Savings Plans dan grandes');
    // Cloud finisher + Cyber next lessons are premium too.
    expect(source).not.toContain('Les SCP n\'accordent jamais rien');
    expect(source).not.toContain('Las SCP nunca conceden nada');
    expect(source).not.toContain('Le stack counting compte les occurrences');
    expect(source).not.toContain('El stack counting cuenta ocurrencias');
    // Cyber next 8 lessons are premium too: only excerpts public.
    expect(source).not.toContain('Les mauvaises configurations — buckets');
    expect(source).not.toContain('Las malas configuraciones —buckets');
    expect(source).not.toContain('Le triage répond à une question');
    expect(source).not.toContain('La clasificación responde una pregunta');
    // Cyber secplus scenario next 8 lessons are premium too.
    expect(source).not.toContain('CVSS mesure la vulnérabilité');
    expect(source).not.toContain('CVSS mide la vulnerabilidad');
    expect(source).not.toContain('La responsabilité partagée est une frontière');
    expect(source).not.toContain('Responsabilidad compartida es frontera');
    // Cyber finisher lessons are premium too: only excerpts public.
    expect(source).not.toContain('La vitesse de déplacement latéral est une métrique');
    expect(source).not.toContain('La velocidad de movimiento lateral es una métrica');
    expect(source).not.toContain('Évaluez les fournisseurs pendant que vous avez du levier');
    expect(source).not.toContain('Los créditos SLA son reembolsos');
    // AWS SAA first 8 lessons are premium too: only excerpts public.
    expect(source).not.toContain("L'habitude IAM la plus importante");
    expect(source).not.toContain('El hábito de IAM más importante');
    expect(source).not.toContain('La résilience aux ransomwares est une conception');
    expect(source).not.toContain('La resiliencia al ransomware es un diseño');
    // AWS SAA finisher + CySA+ first 5 lessons are premium too.
    expect(source).not.toContain('La ruée de troupeau (thundering herd)');
    expect(source).not.toContain('La estampida (thundering herd)');
    expect(source).not.toContain('La fatigue des alertes — la désensibilisation');
    expect(source).not.toContain('La fatiga de alertas —la desensibilización');
    // CySA+ finisher + AWS Security first 5 lessons are premium too.
    expect(source).not.toContain('La chaîne de possession (chain of custody) est le registre');
    expect(source).not.toContain('La cadena de custodia es el registro documentado');
    expect(source).not.toContain("GuardDuty est régional. L'activer dans us-east-1");
    expect(source).not.toContain('GuardDuty es regional. Habilitarlo en us-east-1');
    // AWS Security finisher + AI first 3 lessons are premium too.
    expect(source).not.toContain("Les groupes de sécurité et les listes de contrôle d'accès réseau (NACL) filtrent");
    expect(source).not.toContain('Los grupos de seguridad y las listas de control de acceso de red (NACL) filtran');
    expect(source).not.toContain("L'apprentissage supervisé utilise des exemples étiquetés");
    expect(source).not.toContain('El aprendizaje supervisado usa ejemplos etiquetados');
    // AI finisher + Terraform first 2 lessons are premium too.
    expect(source).not.toContain('Le découpage compte. Les fragments doivent être assez ciblés');
    expect(source).not.toContain('La fragmentación importa. Los fragmentos deben ser lo bastante enfocados');
    expect(source).not.toContain("Le gain est l'idempotence");
    expect(source).not.toContain('La recompensa es la idempotencia');
    // Terraform finisher + C++ first lesson are premium too.
    expect(source).not.toContain('Traitez depends_on comme un scalpel');
    expect(source).not.toContain('Trata depends_on como un bisturí');
    expect(source).not.toContain('un seul point-virgule manquant arrête tout le processus');
    expect(source).not.toContain('un solo punto y coma que falte detiene todo el proceso');
    // C++ finisher lessons are premium too: only excerpts public.
    expect(source).not.toContain('Traiter l\'UB comme un simple bogue le sous-estime');
    expect(source).not.toContain('Tratar el UB como un simple error lo subestima');
    // Go lessons are premium too: only excerpts public.
    expect(source).not.toContain('Un import inutilisé ou une variable locale inutilisée est une erreur');
    expect(source).not.toContain('Una importación sin usar o una variable local sin usar es un error');
    // Rust lessons are premium too: only excerpts public.
    expect(source).not.toContain("Les bogues que Rust élimine n'ont rien d'exotique");
    expect(source).not.toContain('Los errores que Rust elimina no son exóticos');
    // SQL lessons are premium too: only excerpts public.
    expect(source).not.toContain("Une jointure n'est fiable qu'à la hauteur");
    expect(source).not.toContain('Una unión es tan fiable como la relación que sigue');
    // Docker lessons are premium too: only excerpts public.
    expect(source).not.toContain("c'est la recette, figée");
    expect(source).not.toContain('es la receta, congelada');
    // Kubernetes lessons are premium too: only excerpts public.
    expect(source).not.toContain('la boucle de contrôleur qui relie tout le système');
    expect(source).not.toContain('el bucle controlador que une todo el sistema');
    const full = buildContentJson();
    expect(JSON.stringify(full.lessonsI18n.fr['py-flow'])).toContain('Les valeurs falsy sont');
    expect(JSON.stringify(full.lessonsI18n.es['py-flow'])).toContain('Los valores falsy son');
    expect(JSON.stringify(full.lessonsI18n.fr['sec-malware'])).toContain(frPremium);
    expect(JSON.stringify(full.lessonsI18n.es['sec-malware'])).toContain(esPremium);
    expect(Object.keys(full.lessonsI18n.fr).sort()).toEqual(['ai-agents', 'ai-apis-tools', 'ai-dl-basics', 'ai-finetune-eval', 'ai-governance', 'ai-llm-basics', 'ai-ml-basics', 'ai-rag', 'ai-security', 'awss-data-protection', 'awss-governance', 'awss-iam-advanced', 'awss-iam-foundations', 'awss-incident-response', 'awss-logging', 'awss-monitor-analyze', 'awss-network-security', 'awss-secure-compute', 'awss-threat-detect', 'cissp-cap-d1', 'cissp-cap-d2', 'cissp-cap-d3', 'cissp-cap-d4', 'cissp-cap-d5', 'cissp-cap-d6', 'cissp-cap-d7', 'cissp-cap-d8', 'cissp-d1', 'cissp-d1b', 'cissp-d2', 'cissp-d2b', 'cissp-d3', 'cissp-d3b', 'cissp-d4', 'cissp-d4b', 'cissp-d5', 'cissp-d5b', 'cissp-d6', 'cissp-d6b', 'cissp-d7', 'cissp-d7b', 'cissp-d8', 'cissp-d8b', 'cissp-mindset', 'cl-architecture', 'cl-billing-support', 'cl-ccsp', 'cl-concepts', 'cl-containers-iac', 'cl-core-services', 'cl-networking', 'cl-security', 'cl-sre', 'cpp-basics', 'cpp-control-functions', 'cpp-modern-templates', 'cpp-oop', 'cpp-pointers', 'cpp-raii', 'cpp-safety', 'cpp-stl', 'cpp-types', 'cy-ad-cloud-attacks', 'cy-cloud-arch', 'cy-concepts', 'cy-crypto', 'cy-detection', 'cy-detection-labs', 'cy-frameworks', 'cy-governance', 'cy-ir-forensics', 'cy-linux', 'cy-malware', 'cy-net-arch', 'cy-pentest', 'cy-risk', 'cy-secure-proto', 'cy-soc', 'cy-threat-actors', 'cy-threat-intel', 'cy-vulns', 'cy-web', 'cysa-attack-frameworks', 'cysa-incident-response', 'cysa-reporting', 'cysa-siem-soar', 'cysa-soc-foundations', 'cysa-threat-hunting', 'cysa-vuln-basics', 'cysa-vuln-management', 'docker-basics', 'docker-compose', 'docker-data-net', 'docker-images', 'docker-ops', 'docker-optimization-security', 'docker-registry', 'docker-run', 'git-basics', 'git-branching', 'git-conflicts', 'git-internals-hygiene', 'git-remotes', 'git-staging-commits', 'git-undo', 'git-workflows', 'go-basics', 'go-collections', 'go-concurrency', 'go-control-functions', 'go-errors', 'go-stdlib-testing', 'go-structs-interfaces', 'go-types', 'it-binary-basics', 'it-files-cli', 'it-hardware', 'it-os-boot', 'it-storage-memory', 'it-what-is-it', 'k8s-basics', 'k8s-config', 'k8s-deployments', 'k8s-networking', 'k8s-operations', 'k8s-security', 'k8s-storage', 'k8s-workloads', 'lx-bash', 'lx-cli', 'lx-logs', 'lx-network', 'lx-packages', 'lx-perms', 'lx-secure', 'lx-systemd', 'lx-text', 'lx-users', 'net-devices-media', 'net-ip-subnet', 'net-ops', 'net-osi', 'net-ports', 'net-security', 'net-services-wireless', 'net-switch-route', 'net-troubleshoot', 'py-automation', 'py-basics', 'py-collections', 'py-concurrency', 'py-files-errors', 'py-flow', 'py-oop', 'py-security-tools', 'py-testing-packaging', 'rt-bgp', 'rt-eigrp', 'rt-fundamentals', 'rt-isis', 'rt-ospf', 'rt-redistribution', 'rt-rip', 'rt-routing-security', 'rt-routing-troubleshooting', 'rt-static', 'rust-basics', 'rust-concurrency', 'rust-control-functions', 'rust-errors', 'rust-ownership', 'rust-structs-enums', 'rust-traits-generics', 'rust-types', 'saa-backup-dr', 'saa-caching-cdn', 'saa-compute-cost', 'saa-data-protection', 'saa-databases', 'saa-decoupling', 'saa-ha-compute', 'saa-iam', 'saa-network-security', 'saa-storage', 'saa-storage-cost', 'sec-801-ai', 'sec-801-attacks', 'sec-801-defence', 'sec-ai-apps', 'sec-architecture', 'sec-concepts', 'sec-crypto', 'sec-governance', 'sec-iam', 'sec-malware', 'sec-ops', 'sec-threats', 'secplus-cloud-scenarios', 'secplus-concepts-scenarios', 'secplus-crypto-scenarios', 'secplus-dataprotect-scenarios', 'secplus-governance-scenarios', 'secplus-hardening-vuln', 'secplus-ir-scenarios', 'secplus-malware-scenarios', 'secplus-netarch-scenarios', 'secplus-resilience-scenarios', 'secplus-risk-scenarios', 'secplus-secops-tooling', 'secplus-soc-scenarios', 'secplus-social-web-scenarios', 'secplus-thirdparty-scenarios', 'secplus-threat-scenarios', 'secplus-vuln-scenarios', 'sql-aggregates', 'sql-basics', 'sql-ddl-dml', 'sql-indexes-norm', 'sql-joins', 'sql-select', 'sql-subqueries', 'sql-transactions-security', 'tf-core-workflow', 'tf-expressions', 'tf-iac-basics', 'tf-meta-lifecycle', 'tf-modules', 'tf-prod-security', 'tf-resources', 'tf-state-backends', 'tf-variables']);
    expect(Object.keys(full.lessonsI18n.es).sort()).toEqual(['ai-agents', 'ai-apis-tools', 'ai-dl-basics', 'ai-finetune-eval', 'ai-governance', 'ai-llm-basics', 'ai-ml-basics', 'ai-rag', 'ai-security', 'awss-data-protection', 'awss-governance', 'awss-iam-advanced', 'awss-iam-foundations', 'awss-incident-response', 'awss-logging', 'awss-monitor-analyze', 'awss-network-security', 'awss-secure-compute', 'awss-threat-detect', 'cissp-cap-d1', 'cissp-cap-d2', 'cissp-cap-d3', 'cissp-cap-d4', 'cissp-cap-d5', 'cissp-cap-d6', 'cissp-cap-d7', 'cissp-cap-d8', 'cissp-d1', 'cissp-d1b', 'cissp-d2', 'cissp-d2b', 'cissp-d3', 'cissp-d3b', 'cissp-d4', 'cissp-d4b', 'cissp-d5', 'cissp-d5b', 'cissp-d6', 'cissp-d6b', 'cissp-d7', 'cissp-d7b', 'cissp-d8', 'cissp-d8b', 'cissp-mindset', 'cl-architecture', 'cl-billing-support', 'cl-ccsp', 'cl-concepts', 'cl-containers-iac', 'cl-core-services', 'cl-networking', 'cl-security', 'cl-sre', 'cpp-basics', 'cpp-control-functions', 'cpp-modern-templates', 'cpp-oop', 'cpp-pointers', 'cpp-raii', 'cpp-safety', 'cpp-stl', 'cpp-types', 'cy-ad-cloud-attacks', 'cy-cloud-arch', 'cy-concepts', 'cy-crypto', 'cy-detection', 'cy-detection-labs', 'cy-frameworks', 'cy-governance', 'cy-ir-forensics', 'cy-linux', 'cy-malware', 'cy-net-arch', 'cy-pentest', 'cy-risk', 'cy-secure-proto', 'cy-soc', 'cy-threat-actors', 'cy-threat-intel', 'cy-vulns', 'cy-web', 'cysa-attack-frameworks', 'cysa-incident-response', 'cysa-reporting', 'cysa-siem-soar', 'cysa-soc-foundations', 'cysa-threat-hunting', 'cysa-vuln-basics', 'cysa-vuln-management', 'docker-basics', 'docker-compose', 'docker-data-net', 'docker-images', 'docker-ops', 'docker-optimization-security', 'docker-registry', 'docker-run', 'git-basics', 'git-branching', 'git-conflicts', 'git-internals-hygiene', 'git-remotes', 'git-staging-commits', 'git-undo', 'git-workflows', 'go-basics', 'go-collections', 'go-concurrency', 'go-control-functions', 'go-errors', 'go-stdlib-testing', 'go-structs-interfaces', 'go-types', 'it-binary-basics', 'it-files-cli', 'it-hardware', 'it-os-boot', 'it-storage-memory', 'it-what-is-it', 'k8s-basics', 'k8s-config', 'k8s-deployments', 'k8s-networking', 'k8s-operations', 'k8s-security', 'k8s-storage', 'k8s-workloads', 'lx-bash', 'lx-cli', 'lx-logs', 'lx-network', 'lx-packages', 'lx-perms', 'lx-secure', 'lx-systemd', 'lx-text', 'lx-users', 'net-devices-media', 'net-ip-subnet', 'net-ops', 'net-osi', 'net-ports', 'net-security', 'net-services-wireless', 'net-switch-route', 'net-troubleshoot', 'py-automation', 'py-basics', 'py-collections', 'py-concurrency', 'py-files-errors', 'py-flow', 'py-oop', 'py-security-tools', 'py-testing-packaging', 'rt-bgp', 'rt-eigrp', 'rt-fundamentals', 'rt-isis', 'rt-ospf', 'rt-redistribution', 'rt-rip', 'rt-routing-security', 'rt-routing-troubleshooting', 'rt-static', 'rust-basics', 'rust-concurrency', 'rust-control-functions', 'rust-errors', 'rust-ownership', 'rust-structs-enums', 'rust-traits-generics', 'rust-types', 'saa-backup-dr', 'saa-caching-cdn', 'saa-compute-cost', 'saa-data-protection', 'saa-databases', 'saa-decoupling', 'saa-ha-compute', 'saa-iam', 'saa-network-security', 'saa-storage', 'saa-storage-cost', 'sec-801-ai', 'sec-801-attacks', 'sec-801-defence', 'sec-ai-apps', 'sec-architecture', 'sec-concepts', 'sec-crypto', 'sec-governance', 'sec-iam', 'sec-malware', 'sec-ops', 'sec-threats', 'secplus-cloud-scenarios', 'secplus-concepts-scenarios', 'secplus-crypto-scenarios', 'secplus-dataprotect-scenarios', 'secplus-governance-scenarios', 'secplus-hardening-vuln', 'secplus-ir-scenarios', 'secplus-malware-scenarios', 'secplus-netarch-scenarios', 'secplus-resilience-scenarios', 'secplus-risk-scenarios', 'secplus-secops-tooling', 'secplus-soc-scenarios', 'secplus-social-web-scenarios', 'secplus-thirdparty-scenarios', 'secplus-threat-scenarios', 'secplus-vuln-scenarios', 'sql-aggregates', 'sql-basics', 'sql-ddl-dml', 'sql-indexes-norm', 'sql-joins', 'sql-select', 'sql-subqueries', 'sql-transactions-security', 'tf-core-workflow', 'tf-expressions', 'tf-iac-basics', 'tf-meta-lifecycle', 'tf-modules', 'tf-prod-security', 'tf-resources', 'tf-state-backends', 'tf-variables']);
    // Translated slides derive from the translated body, localized title.
    expect(full.lessonsI18n.fr['sec-concepts'].slides[0].title).toBe("Vue d'ensemble");
    expect(full.lessonsI18n.es['sec-concepts'].slides[0].title).toBe('Resumen');
  });

  it('public module contains zero premium content (audit canary set)', () => {
    const source = readFileSync(join(ROOT, 'src', 'data', 'content-public.js'), 'utf8');
    for (const canary of CANARIES) {
      expect(source, `canary leaked into public module: ${canary}`).not.toContain(canary);
    }
    // And the full dataset does contain them (the export did not silently drop content).
    const full = readFileSync(join(ROOT, 'backend', 'data', 'content.json'), 'utf8');
    for (const canary of CANARIES) {
      expect(full, `canary missing from full dataset: ${canary}`).toContain(canary);
    }
  });

  // Lesson excerpts (SEO Phase 2, decision (b), Spencer 2026-11-23): the
  // overview's FIRST paragraph is public for every lesson, premium included.
  // Nothing else from the premium body goes public — that is the whole of
  // this model, so these tests pin both sides of it.
  describe('lesson excerpts (overview first paragraph, public)', () => {
    it('derives the first paragraph only, with inline-code markup stripped', () => {
      expect(deriveLessonExcerpt({ overview: ['Use `int` and `str`.', 'Second paragraph.'] })).toBe(
        'Use int and str.',
      );
      expect(deriveLessonExcerpt({ overview: ['First.', 'Second.'] })).toBe('First.');
      expect(deriveLessonExcerpt({ overview: ['  First with spaces.  ', 'Second.'] })).toBe(
        'First with spaces.',
      );
    });

    it('returns empty for a missing, empty, or single-blank overview', () => {
      expect(deriveLessonExcerpt({})).toBe('');
      expect(deriveLessonExcerpt({ overview: [] })).toBe('');
      expect(deriveLessonExcerpt({ overview: ['   ', 'Second.'] })).toBe('Second.');
      expect(deriveLessonExcerpt({ overview: [null, 'Second.'] })).toBe('Second.');
    });

    it('covers all 231 lessons and matches the full build exactly', () => {
      const full = buildContentJson();
      const fresh = buildPublicData();
      expect(Object.keys(fresh.lessonExcerpts).sort()).toEqual(Object.keys(full.lessons).sort());
      for (const [id, lesson] of Object.entries(full.lessons)) {
        expect(fresh.lessonExcerpts[id], `${id}: excerpt`).toBe(deriveLessonExcerpt(lesson));
        expect(fresh.lessonExcerpts[id].length, `${id}: excerpt non-empty`).toBeGreaterThan(0);
      }
      // Measured distribution (2026-11-23): first paragraphs run 25–78
      // words (mean 44.2, median 43) — real paragraphs, not thin stubs.
      const words = Object.values(fresh.lessonExcerpts).map((e) => e.split(/\s+/).length);
      expect(Math.min(...words)).toBeGreaterThanOrEqual(20);
      expect(words.reduce((s, w) => s + w, 0) / words.length).toBeGreaterThan(35);
    });

    it('committed public module contains the excerpts and nothing else gated', () => {
      const source = readFileSync(join(ROOT, 'src', 'data', 'content-public.js'), 'utf8');
      const full = buildContentJson();
      // A premium lesson's excerpt IS public now (net-ports, no backticks).
      expect(lessonExcerpts['net-ports']).toBe(full.lessons['net-ports'].overview[0]);
      expect(source).toContain(lessonExcerpts['net-ports']);
      // But the rest of every premium lesson stays gated: the second
      // overview paragraph and the learn body paragraphs must not appear in
      // the public module. (Learn HEADINGS are not asserted: short generic
      // ones like "Functions" legitimately appear in the free lessons'
      // bodies. Body paragraphs are long prose and distinctive. A paragraph
      // a free lesson also carries is that free lesson's own text.)
      const freeParagraphs = new Set(
        Object.values(buildPublicData().freeLessonContent).flatMap((lesson) => [
          ...(lesson.overview || []),
          ...(lesson.learn || []).flatMap((s) => (s.body || []).filter((p) => typeof p === 'string')),
        ]),
      );
      for (const [id, lesson] of Object.entries(full.lessons)) {
        if (LIB_FREE_LESSONS.includes(id)) continue; // free bodies are public
        if (lesson.overview[1]) {
          expect(source, `${id}: overview[1] leaked`).not.toContain(lesson.overview[1]);
        }
        for (const part of lesson.learn || []) {
          for (const p of (part.body || []).filter((x) => typeof x === 'string')) {
            if (freeParagraphs.has(p)) continue;
            expect(source, `${id}: learn body leaked`).not.toContain(p);
          }
        }
      }
      // Bell-LaPadula canary: the gated body never appears in public, while
      // the cissp-d3 excerpt (which does not mention it) does.
      expect(source).not.toContain('Bell-LaPadula');
      expect(source).toContain(lessonExcerpts['cissp-d3']);
    });
  });


  it('public module carries exactly the free tier bodies (57 cards, 5 lessons)', () => {
    const publicCards = tracks.flatMap((t) => t.tiers.flatMap((tier) => tier.decks)).flatMap((d) => d.cards);
    expect(publicCards.filter((c) => c.q).length).toBe(57);
    expect(Object.keys(freeLessonContent).sort()).toEqual([...LIB_FREE_LESSONS].sort());
    // Premium decks keep structure (ids + counts) but no bodies; puzzles are
    // stubs ({id, legacyId, deckId}), never bodies.
    const premium = tracks
      .flatMap((t) => t.tiers.flatMap((tier) => tier.decks))
      .filter((d) => !LIB_FREE_DECKS.includes(d.id));
    expect(premium.length).toBeGreaterThan(200);
    for (const deck of premium) {
      expect(deck.cards.every((c) => c.q === undefined && c.a === undefined)).toBe(true);
      for (const puzzle of deck.puzzles) {
        expect(Object.keys(puzzle).sort()).toEqual(['deckId', 'id', 'legacyId']);
      }
      expect(deck.cards.length).toBeGreaterThan(0); // ids + count still present
    }
  });

  it('every deck has a lesson and every lesson belongs to a real deck (1:1)', () => {
    const full = buildContentJson();
    const deckIds = new Set(allDecks.map((d) => d.id));
    expect(Object.keys(full.lessons).sort()).toEqual([...deckIds].sort());
  });

  it('every lesson has valid reading content (moved from lessonContent.test.js)', () => {
    const full = buildContentJson();
    for (const [id, c] of Object.entries(full.lessons)) {
      expect(c.overview?.length, `${id}: overview paragraphs`).toBeGreaterThanOrEqual(1);
      expect(c.overview.every(text), `${id}: overview text`).toBe(true);
      expect(c.learn?.length, `${id}: learn sections`).toBeGreaterThanOrEqual(2);
      c.learn.forEach((part) => {
        expect(text(part.heading), `${id}: learn heading`).toBe(true);
        expect(part.body.length, `${id}: body of "${part.heading}"`).toBeGreaterThanOrEqual(1);
        expect(part.body.some(text), `${id}: body needs at least one paragraph`).toBe(true);
        part.body.filter((p) => !text(p)).forEach(({ stack }) => {
          expect(stack?.items?.length, `${id}: stack in "${part.heading}"`).toBeGreaterThanOrEqual(2);
          stack.items.forEach((it) => expect(text(it.badge) && text(it.name) && text(it.does)).toBe(true));
          expect(new Set(stack.items.map((it) => it.name)).size, `${id}: stack names unique`).toBe(stack.items.length);
          if (stack.mnemonic) expect(stack.items.every((it) => text(it.word))).toBe(true);
        });
      });
    }
  });

  it('further-reading links are valid, public, and ride the export to the right artifact', () => {
    const full = buildContentJson();
    const isHttp = (u) => typeof u === 'string' && (u.startsWith('https://') || u.startsWith('http://'));
    for (const [id, c] of Object.entries(full.lessons)) {
      if (c.further_reading === undefined) continue;
      // At most 3 per lesson; each entry is a non-empty title plus a real
      // http(s) URL — never a paywalled, login-gated, or invented one.
      // (Every seeded URL was curl-checked 200 before it was added.)
      expect(Array.isArray(c.further_reading), `${id}: further_reading is a list`).toBe(true);
      expect(c.further_reading.length, `${id}: at most 3 links`).toBeLessThanOrEqual(3);
      expect(c.further_reading.length, `${id}: at least 1 link`).toBeGreaterThanOrEqual(1);
      for (const link of c.further_reading) {
        expect(text(link.title), `${id}: link title`).toBe(true);
        expect(isHttp(link.url), `${id}: link url is http(s): ${link.url}`).toBe(true);
      }
    }
    // The seed is the Python track: every Python lesson carries links in
    // the full dataset; the free one (py-basics) also carries them in the
    // public module, and premium ones stay out of it entirely.
    const pyIds = ['py-basics', 'py-flow', 'py-collections', 'py-files-errors', 'py-oop', 'py-automation', 'py-concurrency', 'py-testing-packaging', 'py-security-tools'];
    for (const id of pyIds) {
      expect(full.lessons[id].further_reading?.length, `${id}: seeded links`).toBeGreaterThanOrEqual(1);
    }
    expect(freeLessonContent['py-basics'].further_reading?.length).toBeGreaterThanOrEqual(1);
    expect(freeLessonContent['py-flow']).toBeUndefined();
  });

  it('every card has a question, an answer, and three distractors', () => {
    const full = buildContentJson();
    let count = 0;
    for (const track of full.tracks) {
      for (const tier of track.tiers) {
        for (const deck of tier.decks) {
          for (const card of deck.cards) {
            count += 1;
            expect(text(card.q), `${card.id}: question`).toBe(true);
            expect(text(card.a), `${card.id}: answer`).toBe(true);
            expect(card.wrong?.length, `${card.id}: distractors`).toBe(3);
          }
        }
      }
    }
    expect(count).toBeGreaterThan(3000);
  });

  it('Security+ and CISSP options carry no padding phrases', () => {
    // Balance option lengths with real content, never with empty endings
    // such as ", under the conditions described here".
    const padding = /[,(] ?(?:(?:as|in|under|for|on|with|by) [a-z -]*?\b(?:conditions|circumstances|assumptions|environments?|setups?|deployments?|production|workloads|practice|described(?: here)?|configured|deployed|implemented|understood|purposes?|normal use|general use|everyday use|operations?|a rule|general rule|of course|the whole|broad terms|simple terms|this case|many cases|general|principle|designed|intended|expected)|the (?:usual|common|standard|conventional) (?:form|variant)|(?:in|under|for|on|with|by) this [a-z]+|(?:in|for) (?:ordinary|day-to-day) use|as (?:shown|noted|such|a whole|stated here|commonly used|generally defined)|put simply|briefly|overall|in (?:short|effect|essence|summary|reality|the main))\)?$/;
    const decks = buildContentJson().tracks
      .flatMap((t) => t.tiers.flatMap((tier) => tier.decks))
      .filter((deck) => deck.secplus?.[0] || deck.cissp?.[0] || deck.id.startsWith('sec-'));
    const padded = decks.flatMap((deck) => deck.cards)
      .flatMap((c) => [c.a, ...c.wrong]).filter((o) => padding.test(o) || o.endsWith('with the decision recorded for review'));
    expect(decks.length).toBeGreaterThan(40);
    expect(padded).toEqual([]);
  });

  it('answers are not length-biased: correct-option length rank is ~uniform per pool/language', () => {
    // Audit 2026-12-21 B-001/B-011/B-012: the correct option was
    // second-longest in 58% of cards ("always pick the second-longest"
    // scored 45.5/100 on the CISSP simulator, 64-75% on other certs,
    // zero knowledge), shortest in 85% of diagnostic items and 52% of
    // judgment items. The old guard here only capped "correct is
    // longest" — a one-sided rule that manufactured the inverse cue.
    // Assert the full rank distribution instead: each rank (longest /
    // second / third / shortest) within 20-30% (chance = 25%) for
    // every pool and language, so any length-only strategy scores
    // ~25%. The exporter asserts the same at export time
    // (assertLengthRankDistribution); this pins it in CI per track too.
    const full = buildContentJson();
    const shares = (items) => {
      const counts = [0, 0, 0, 0];
      for (const { a, wrong } of items) {
        counts[wrong.filter((w) => w.length > a.length).length] += 1;
      }
      return counts.map((c) => c / items.length);
    };
    const expectUniform = (label, items) => {
      if (items.length < 40) return;
      shares(items).forEach((share, i) => {
        expect(share, `${label} rank ${i + 1} of ${items.length}`).toBeGreaterThanOrEqual(0.2);
        expect(share, `${label} rank ${i + 1} of ${items.length}`).toBeLessThanOrEqual(0.3);
      });
    };
    const decks = full.tracks.flatMap((t) => t.tiers.flatMap((tier) => tier.decks));
    const cards = decks.flatMap((deck) => deck.cards);
    expect(cards.length).toBeGreaterThan(3000);
    expectUniform('cards en all', cards);
    for (const track of full.tracks) {
      const trackCards = track.tiers.flatMap((tier) => tier.decks.flatMap((deck) => deck.cards));
      expectUniform(`cards en track ${track.id}`, trackCards);
    }
    for (const tag of ['cissp', 'secplus', 'saa', 'cysa', 'awss']) {
      const pool = decks.filter((deck) => (deck[tag] || [null])[0]).flatMap((deck) => deck.cards);
      expectUniform(`exam pool ${tag} en`, pool);
    }
    const cardById = new Map(cards.map((c) => [c.id, c]));
    for (const lang of ['fr', 'es']) {
      const overlay = full.cardsI18n[lang];
      const entries = Object.entries(overlay);
      expectUniform(`cards ${lang} overlay all`, entries.map(([, c]) => c));
      const byTrack = new Map();
      for (const [id, c] of entries) {
        const trackId = cardById.get(id)?.trackId;
        if (!byTrack.has(trackId)) byTrack.set(trackId, []);
        byTrack.get(trackId).push(c);
      }
      for (const [trackId, items] of byTrack) {
        expectUniform(`cards ${lang} overlay track ${trackId}`, items);
      }
      const cisspPool = decks.filter((deck) => (deck.cissp || [null])[0])
        .flatMap((deck) => deck.cards)
        .filter((c) => overlay[c.id])
        .map((c) => overlay[c.id]);
      expectUniform(`exam pool cissp ${lang} overlay`, cisspPool);
    }
    const phase2 = full.cisspPhase2;
    for (const [label, qs, i18n] of [
      ['judgment', phase2.judgmentQuestions, phase2.judgmentI18n],
      ['diagnostic', phase2.diagnosticQuestions, phase2.diagnosticI18n],
    ]) {
      const asItems = (overlay) => qs.map((q) => {
        const opts = overlay ? overlay[q.id].options : q.options;
        return {
          a: opts[q.correctIndex].text,
          wrong: opts.filter((_, i) => i !== q.correctIndex).map((o) => o.text),
        };
      });
      expectUniform(`${label} en`, asItems(null));
      for (const lang of ['fr', 'es']) expectUniform(`${label} ${lang}`, asItems(i18n[lang]));
    }
  });
});

// ---------------------------------------------------------------------------
// PR 2 — Permanent Identity Foundation (UUID migration, plan v2.2 §4).
// Cards and puzzles carry stable UUID v4 ids; the frozen legacy map pairs
// each pre-migration positional id with its UUID. Written BEFORE the
// implementation and observed failing on the pre-migration code.
// ---------------------------------------------------------------------------
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const FREE_DECK_SET = new Set(LIB_FREE_DECKS);

function loadLegacyMap() {
  return JSON.parse(readFileSync(join(ROOT, 'scripts', 'legacy-card-ids.json'), 'utf8'));
}

function allExportedCards(content) {
  return content.tracks.flatMap((t) => t.tiers.flatMap((tier) => tier.decks)).flatMap((d) => d.cards);
}

function allExportedPuzzles(content) {
  return content.tracks.flatMap((t) => t.tiers.flatMap((tier) => tier.decks)).flatMap((d) => d.puzzles || []);
}

describe('PR 2: frozen legacy map (test areas #1, #2)', () => {
  it('scripts/legacy-card-ids.json exists with exactly 3,349 card + 76 puzzle entries', () => {
    const map = loadLegacyMap();
    expect(map.cards).toHaveLength(3349); // closed map; 26 audit + 99 SY0-801 cards are post-migration
    expect(map.puzzles).toHaveLength(76);
  });

  it('every map entry is {legacyId, id, deckId, rev} with a unique UUID v4 and rev 1', () => {
    const map = loadLegacyMap();
    const seenUuids = new Set();
    const seenLegacy = new Set();
    for (const entries of [map.cards, map.puzzles]) {
      for (const e of entries) {
        expect(Object.keys(e).sort()).toEqual(['deckId', 'id', 'legacyId', 'rev']);
        expect(e.id).toMatch(UUID_V4);
        expect(seenUuids.has(e.id)).toBe(false);
        seenUuids.add(e.id);
        expect(seenLegacy.has(e.legacyId)).toBe(false);
        seenLegacy.add(e.legacyId);
        expect(e.rev).toBe(1);
        expect(typeof e.legacyId).toBe('string');
        expect(typeof e.deckId).toBe('string');
      }
    }
  });

  it('map pairs match the export exactly, both directions (cards and puzzles)', () => {
    const map = loadLegacyMap();
    const content = buildContentJson();
    const cards = allExportedCards(content);
    const puzzles = allExportedPuzzles(content);
    expect(cards).toHaveLength(3474);
    expect(puzzles).toHaveLength(76);

    const cardByUuid = new Map(cards.map((c) => [c.id, c]));
    const puzzleByUuid = new Map(puzzles.map((p) => [p.id, p]));
    for (const e of map.cards) {
      const c = cardByUuid.get(e.id);
      expect(c).toBeDefined();
      expect(c.legacyId).toBe(e.legacyId);
      expect(c.deckId).toBe(e.deckId);
    }
    for (const e of map.puzzles) {
      const p = puzzleByUuid.get(e.id);
      expect(p).toBeDefined();
      expect(p.legacyId).toBe(e.legacyId);
      expect(p.deckId).toBe(e.deckId);
    }
    const mapCardByUuid = new Map(map.cards.map((e) => [e.id, e]));
    const mapPuzzleByUuid = new Map(map.puzzles.map((e) => [e.id, e]));
    for (const c of cards) {
      if (c.legacyId === undefined) continue;
      const e = mapCardByUuid.get(c.id);
      expect(e).toBeDefined();
      expect(e.legacyId).toBe(c.legacyId);
    }
    for (const p of puzzles) {
      if (p.legacyId === undefined) continue;
      const e = mapPuzzleByUuid.get(p.id);
      expect(e).toBeDefined();
      expect(e.legacyId).toBe(p.legacyId);
    }
  });

  it('every card id and every puzzle id in the full dataset is a UUID v4', () => {
    const content = buildContentJson();
    for (const c of allExportedCards(content)) expect(c.id).toMatch(UUID_V4);
    for (const p of allExportedPuzzles(content)) expect(p.id).toMatch(UUID_V4);
  });

  it('every exported card carries rev (int >= 1) and a 6-element tuple shape survives the export', () => {
    const content = buildContentJson();
    for (const c of allExportedCards(content)) {
      expect(Number.isInteger(c.rev) && c.rev >= 1).toBe(true);
      expect(typeof c.q).toBe('string');
      expect(typeof c.a).toBe('string');
      expect(typeof c.x).toBe('string');
      expect(Array.isArray(c.wrong) && c.wrong.length === 3).toBe(true);
    }
  });
});

describe('PR 2: stable ids under reorder and insert (fixture tracks)', () => {
  // Fixture UUIDs are NOT in the frozen map: they simulate new cards, which
  // export with a UUID and no legacyId (never an invented positional id).
  const U1 = '11111111-1111-4111-8111-111111111111';
  const U2 = '22222222-2222-4222-8222-222222222222';
  const U3 = '33333333-3333-4333-8333-333333333333';
  const U_NEW = '44444444-4444-4444-8444-444444444444';
  const card = (uuid, q) => [uuid, q, `Answer to ${q}`, `Why ${q}`, [`wrong ${q} a`, `wrong ${q} b`, `wrong ${q} c`], 1];
  const fixtureTrack = (cardsA) => ({
    id: 'fixture-track',
    title: 'Fixture track',
    tiers: {
      beginner: [{ id: 'fixture-a', title: 'Fixture A', sources: [], cards: cardsA }],
    },
  });
  const deckCards = (normalised) => normalised.tiers[0].decks[0].cards;

  it('reordering cards does not re-number or re-assign any existing card', () => {
    const before = deckCards(normaliseTrack(fixtureTrack([card(U1, 'Q one'), card(U2, 'Q two'), card(U3, 'Q three')])));
    const after = deckCards(normaliseTrack(fixtureTrack([card(U3, 'Q three'), card(U1, 'Q one'), card(U2, 'Q two')])));
    const byQuestion = (rows) => new Map(rows.map((c) => [c.q, c.id]));
    expect(byQuestion(after)).toEqual(byQuestion(before));
  });

  it('inserting a new card keeps every existing id; the new card gets a UUID with no legacyId', () => {
    const before = deckCards(normaliseTrack(fixtureTrack([card(U1, 'Q one'), card(U2, 'Q two')])));
    const after = deckCards(normaliseTrack(fixtureTrack([card(U1, 'Q one'), card(U_NEW, 'Q new'), card(U2, 'Q two')])));
    expect(after.map((c) => c.id)).toEqual([U1, U_NEW, U2]);
    expect(after[0].id).toBe(before[0].id);
    expect(after[2].id).toBe(before[1].id);
    expect(after[1].legacyId).toBeUndefined();
    expect(after[1].rev).toBe(1);
  });

  it('a duplicated card gets a new UUID and starts unstudied (no legacyId carried over)', () => {
    const rows = deckCards(normaliseTrack(fixtureTrack([card(U1, 'Q one'), card(U_NEW, 'Q one')])));
    expect(rows[0].id).toBe(U1);
    expect(rows[1].id).toBe(U_NEW);
    expect(rows[1].legacyId).toBeUndefined();
  });
});

describe('PR 2: premium/free consistency (test area #12)', () => {
  it('premium puzzle stubs contain exactly {id, legacyId, deckId}', () => {
    const pub = buildPublicData();
    const premiumDecks = pub.tracks
      .flatMap((t) => t.tiers.flatMap((tier) => tier.decks))
      .filter((d) => !FREE_DECK_SET.has(d.id));
    const stubs = premiumDecks.flatMap((d) => d.puzzles);
    const expected = allExportedPuzzles(buildContentJson()).filter((p) => !FREE_DECK_SET.has(p.deckId)).length;
    expect(stubs.length).toBe(expected);
    expect(stubs.length).toBeGreaterThan(0);
    for (const s of stubs) expect(Object.keys(s).sort()).toEqual(['deckId', 'id', 'legacyId']);
  });

  it('premium card stubs carry rev + legacyId and no bodies', () => {
    const pub = buildPublicData();
    const premiumDecks = pub.tracks
      .flatMap((t) => t.tiers.flatMap((tier) => tier.decks))
      .filter((d) => !FREE_DECK_SET.has(d.id));
    expect(premiumDecks.length).toBeGreaterThan(0);
    for (const d of premiumDecks) {
      expect(d.cards.length).toBeGreaterThan(0);
      for (const c of d.cards) {
        expect(c.q).toBeUndefined();
        expect(c.a).toBeUndefined();
        expect(c.x).toBeUndefined();
        expect(c.wrong).toBeUndefined();
        expect(c.id).toMatch(UUID_V4);
        expect(Number.isInteger(c.rev) && c.rev >= 1).toBe(true);
        // Pre-migration cards carry a legacyId from the closed frozen map;
        // cards added after the migration (e.g. audit thin-objective cards)
        // export with UUID only and no invented positional id.
        expect(c.legacyId === undefined || typeof c.legacyId === 'string').toBe(true);
      }
    }
  });

  it('no premium puzzle content appears in the public module (data-driven restricted-field scan)', () => {
    const content = buildContentJson();
    const pubText = JSON.stringify(buildPublicData());
    const committedText = readFileSync(join(ROOT, 'src', 'data', 'content-public.js'), 'utf8');
    // Content-bearing fields only: type/widget/tolerance/unit are not content
    // (a widget name or a number can legitimately appear elsewhere), and the
    // exact-key allowlist test above covers the stub shape by name.
    const CONTENT_FIELDS = ['prompt', 'items', 'answer', 'goal', 'x'];
    const allPuzzles = allExportedPuzzles(content);
    const premiumPuzzles = allPuzzles.filter((p) => !FREE_DECK_SET.has(p.deckId));
    const freePuzzles = allPuzzles.filter((p) => FREE_DECK_SET.has(p.deckId));
    // A goal JSON shared verbatim with a free puzzle is that free puzzle's
    // own content, not a leak (e.g. {"value":42}).
    const freeGoalJson = new Set(
      freePuzzles.filter((p) => p.goal && typeof p.goal === 'object').map((p) => JSON.stringify(p.goal)),
    );
    // A single plain word — or a generic short keyword phrase such as
    // "GROUP BY" / "ORDER BY", which legitimately appears in lesson
    // summaries — is not identifying content. Phrases of 20+ chars and
    // code-like items (punctuation, operators) of 8+ chars are identifying
    // and are still checked; the prompt and explanation tripwires below
    // always run. (The 8-char floor matters: the 5-char token "else:" from
    // a py-files-errors item matches ordinary prose — "everything else:" —
    // in two lesson excerpts, which is not a leak.)
    const isIdentifying = (s) => s.length >= 20 || (s.length >= 8 && /[`'"`;:(){}[\]<>\\/=+*@#$%^&|~]/.test(s));
    expect(premiumPuzzles.length).toBeGreaterThan(0);
    for (const p of premiumPuzzles) {
      for (const field of CONTENT_FIELDS) {
        const value = p[field];
        if (value === undefined || value === null) continue;
        const strings = Array.isArray(value)
          ? value.filter((v) => typeof v === 'string')
          : typeof value === 'string'
            ? [value]
            : typeof value === 'object'
              ? [JSON.stringify(value)]
              : [];
        for (const s of strings) {
          if (!s) continue;
          if (field === 'items' && !isIdentifying(s)) continue;
          if (field === 'goal' && freeGoalJson.has(s)) continue;
          expect(pubText, `premium puzzle ${p.deckId} ${field} leaked into the public build: ${s}`).not.toContain(s);
          expect(committedText, `premium puzzle ${p.deckId} ${field} leaked into content-public.js: ${s}`).not.toContain(s);
        }
      }
    }
  });
});

describe('PR 2: content artifacts are version 2 (test area #17)', () => {
  it('buildContentJson and buildPublicData both report version 2', () => {
    expect(buildContentJson().version).toBe(2);
    expect(buildPublicData().version).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// Lesson slide decks (carousel, 2026-11-23).
// Every lesson gets a derived deck: one Overview slide plus one slide per
// learn section (cap 5). Captions are verbatim lesson text — an overview
// paragraph or a learn section's first paragraph — never invented copy.
// Diagrams come from the small SVG kit (templates below); a section whose
// body carries a LayerStack uses the real stack items as its labels.
// The deck rides inside the lesson object, so the entitled API serves it
// with exactly the lesson's own gating, and the public build carries it
// only for the free lessons. Written BEFORE the implementation and observed
// failing on pristine code (no `slides` field anywhere).
// ---------------------------------------------------------------------------
const SLIDE_TEMPLATES = new Set(['roadmap', 'layers', 'compare', 'terms', 'keywords', 'text']);

describe('lesson slide decks (carousel)', () => {
  it('every lesson has a derived deck: 1 overview slide + one per learn section (cap 5)', () => {
    const full = buildContentJson();
    const ids = Object.keys(full.lessons);
    expect(ids).toHaveLength(231);
    for (const [id, lesson] of Object.entries(full.lessons)) {
      const slides = lesson.slides;
      expect(Array.isArray(slides), `${id}: slides is an array`).toBe(true);
      expect(slides.length, `${id}: deck size`).toBe(1 + Math.min(4, (lesson.learn || []).length));
      expect(slides.length, `${id}: at least 3 slides`).toBeGreaterThanOrEqual(3);
      expect(slides.length, `${id}: at most 5 slides`).toBeLessThanOrEqual(5);
      expect(slides[0].title, `${id}: first slide is the Overview`).toBe('Overview');
    }
  });

  it('every slide caption is verbatim lesson text; titles are the section headings', () => {
    const full = buildContentJson();
    for (const [id, lesson] of Object.entries(full.lessons)) {
      // Non-vacuous: a lesson with no deck makes every assertion below pass
      // without checking anything — the deck must exist first.
      expect(Array.isArray(lesson.slides) && lesson.slides.length, `${id}: deck is non-empty`).toBeGreaterThanOrEqual(3);
      const paragraphs = [
        ...(lesson.overview || []),
        ...(lesson.learn || []).flatMap((s) => (s.body || []).filter((p) => typeof p === 'string')),
      ];
      const headings = (lesson.learn || []).map((s) => s.heading);
      for (const [i, slide] of (lesson.slides || []).entries()) {
        expect(typeof slide.caption, `${id} slide ${i}: caption`).toBe('string');
        expect(slide.caption.trim().length, `${id} slide ${i}: caption non-empty`).toBeGreaterThan(0);
        expect(paragraphs, `${id} slide ${i}: caption is verbatim lesson text`).toContain(slide.caption);
        if (i === 0) {
          expect(slide.title, `${id} slide 0: title`).toBe('Overview');
        } else {
          expect(headings, `${id} slide ${i}: title is a learn heading`).toContain(slide.title);
        }
      }
    }
  });

  it('diagram templates come from the known kit set; stack sections use the real stack items', () => {
    const full = buildContentJson();
    for (const [id, lesson] of Object.entries(full.lessons)) {
      for (const [i, slide] of (lesson.slides || []).entries()) {
        expect(slide.diagram && typeof slide.diagram === 'object', `${id} slide ${i}: diagram`).toBe(true);
        expect(SLIDE_TEMPLATES.has(slide.diagram.template), `${id} slide ${i}: template ${slide.diagram.template}`).toBe(true);
        expect(Array.isArray(slide.diagram.labels), `${id} slide ${i}: labels is an array`).toBe(true);
      }
      // A learn section whose body carries a LayerStack renders as a layers
      // diagram labelled with the stack's real item names (lesson text).
      (lesson.learn || []).slice(0, 4).forEach((section, j) => {
        const stack = (section.body || []).find((p) => p && typeof p === 'object' && p.stack)?.stack;
        if (!stack) return;
        const slide = lesson.slides[j + 1];
        expect(slide.diagram.template, `${id}: stack section "${section.heading}" uses layers`).toBe('layers');
        expect(slide.diagram.labels, `${id}: stack labels are the item names`).toEqual(
          stack.items.map((it) => it.name),
        );
      });
    }
  });

  it('every word a slide visual draws is lesson text (headings, stack names, cheat-sheet rows, inline code)', () => {
    const full = buildContentJson();
    let terms = 0;
    for (const [id, lesson] of Object.entries(full.lessons)) {
      const [overview, ...rest] = lesson.slides;
      // The Overview slide carries no outline: the lesson outline lives only
      // in the deck's outline panel, never inside a slide card.
      expect(overview.diagram.template, `${id}: overview has no diagram`).toBe('text');
      expect(overview.diagram.labels, `${id}: overview carries no outline labels`).toEqual([]);
      expect(overview.caption, `${id}: overview keeps its caption`).toBe((lesson.overview || [])[0]);
      const rows = new Set((lesson.cheatSheet || []).map(([t, d]) => JSON.stringify([t, d])));
      const usedRows = new Set();
      for (const slide of rest) {
        const section = lesson.learn.find((s) => s.heading === slide.title);
        const body = (section.body || []).filter((p) => typeof p === 'string').join('\n');
        const d = slide.diagram;
        if (d.template === 'terms') {
          expect(d.items.length, `${id}: 1-3 terms`).toBeGreaterThan(0);
          expect(d.items.length).toBeLessThanOrEqual(3);
          for (const it of d.items) {
            const key = JSON.stringify([it.term, it.def]);
            expect(rows.has(key), `${id}: "${it.term}" is a cheat-sheet row`).toBe(true);
            expect(usedRows.has(key), `${id}: "${it.term}" appears on one slide only`).toBe(false);
            usedRows.add(key);
            terms += 1;
          }
        } else if (d.template === 'keywords') {
          for (const k of d.labels) expect(body, `${id}: keyword ${k} is inline code in the section`).toContain(`\`${k}\``);
        } else if (d.template === 'compare') {
          for (const side of d.labels) expect(slide.title, `${id}: compare side from the heading`).toContain(side);
        }
      }
    }
    expect(terms, 'most slides teach real cheat-sheet terms').toBeGreaterThan(500);
  });

  it('the public build carries slides only for the 5 free lessons — no premium slide text leaks', () => {
    const pub = buildPublicData();
    expect(Object.keys(pub.freeLessonContent).sort()).toEqual([...LIB_FREE_LESSONS].sort());
    for (const [id, lesson] of Object.entries(pub.freeLessonContent)) {
      expect(Array.isArray(lesson.slides), `${id}: free lesson has slides`).toBe(true);
      expect(lesson.slides.length, `${id}: free deck size`).toBeGreaterThanOrEqual(3);
    }
    // No premium lesson's slide caption appears anywhere in the public module.
    // (A caption shared verbatim with a free lesson's body is that free
    // lesson's own text, not a leak, so those are skipped.)
    const committedText = readFileSync(join(ROOT, 'src', 'data', 'content-public.js'), 'utf8');
    const full = buildContentJson();
    const freeParagraphs = new Set(
      Object.values(pub.freeLessonContent).flatMap((lesson) => [
        ...(lesson.overview || []),
        ...(lesson.learn || []).flatMap((s) => (s.body || []).filter((p) => typeof p === 'string')),
      ]),
    );
    const freeDefs = new Set(
      Object.values(pub.freeLessonContent).flatMap((lesson) => (lesson.cheatSheet || []).map((r) => r[1])),
    );
    for (const [id, lesson] of Object.entries(full.lessons)) {
      if (LIB_FREE_LESSONS.includes(id)) continue;
      for (const slide of lesson.slides || []) {
        if (freeParagraphs.has(slide.caption)) continue;
        // The Overview slide's caption IS the lesson excerpt (decision (b),
        // Spencer 2026-11-23) — public by design since the excerpts landed,
        // not a leak. Section captions (learn first paragraphs) must stay out.
        if (slide.title === 'Overview') continue;
        expect(committedText, `${id}: premium slide caption leaked into the public module`).not.toContain(slide.caption);
      }
      // Premium cheat-sheet rows drawn on slides must not leak either: no
      // premium slide item may appear in the public module. (Matched on the
      // serialised slide item, not loose wording — a public deck summary may
      // share a phrase with a cheat-sheet definition by design.) A row a free
      // lesson also carries is that free lesson's own text, so skipped.
      for (const slide of lesson.slides || []) {
        for (const it of slide.diagram.items || []) {
          if (freeDefs.has(it.def)) continue;
          expect(committedText, `${id}: premium slide term "${it.term}" leaked`).not.toContain(`"def": ${JSON.stringify(it.def)}`);
        }
      }
    }
  });
});


describe('CISSP Phase 2 first slice + queue-1 batch (exporter)', () => {
  it('objective map keeps current production weights separate from 2027', () => {
    const full = buildContentJson();
    const { objectiveMap, relevance, judgmentQuestions, scenarioBacklog } = full.cisspPhase2;
    expect(objectiveMap.current.production).toBe(true);
    expect(objectiveMap.current.version).toBe('2024-04-15');
    expect(objectiveMap.upcoming2027.production).toBe(false);
    expect(objectiveMap.upcoming2027.version).toBe('2027-04-15');
    expect(objectiveMap.current.domains.map((d) => d.weight))
      .toEqual([16, 10, 13, 13, 13, 12, 13, 10]);
    expect(objectiveMap.upcoming2027.domains.reduce((s, d) => s + d.weight, 0)).toBe(100);
    expect(relevance.weightsUnchanged).toBe(true);
    expect(scenarioBacklog).toHaveLength(2);
    expect(scenarioBacklog.every((b) => b.status === 'backlog')).toBe(true);
    expect(judgmentQuestions).toHaveLength(64);
  });

  it('sixty-four judgment questions: 8 each in every domain, complete, varied positions', () => {
    const { judgmentQuestions } = buildContentJson().cisspPhase2;
    const perDomain = {};
    for (const q of judgmentQuestions) {
      perDomain[q.domain] = (perDomain[q.domain] || 0) + 1;
      expect(q.options).toHaveLength(4);
      expect(q.options.every((o) => o.text && o.rationale)).toBe(true);
      expect(q.objectiveId.startsWith(`${q.domain}.`)).toBe(true);
      expect(q.outlineVersion).toBe('2024-04-15');
      expect(q.difficulty).toBeTruthy();
      expect(q.takeaway).toBeTruthy();
      expect(q.translationsPending).toEqual([]);
    }
    expect(perDomain).toEqual({ 1: 8, 2: 8, 3: 8, 4: 8, 5: 8, 6: 8, 7: 8, 8: 8 });
    expect(new Set(judgmentQuestions.map((q) => q.correctIndex)).size).toBeGreaterThanOrEqual(3);
    expect(new Set(judgmentQuestions.map((q) => q.id)).size).toBe(64);
  });

  it('all judgment questions: option lengths balanced, no throwaway stub', () => {
    // Dec 19, 2026 audit of PR #301: the correct option was the longest in
    // all 6 new questions, so length alone scored 6/6. The first fix
    // ("correct is never the longest") manufactured the inverse cue —
    // audit 2026-12-21 B-012: correct shortest in 52% of judgment items.
    // Rank uniformity across the set is asserted in the length-bias
    // distribution test above; here: similar length overall.
    const batch = buildContentJson().cisspPhase2.judgmentQuestions;
    expect(batch).toHaveLength(64);
    for (const q of batch) {
      const lengths = q.options.map((o) => o.text.length);
      expect(Math.min(...lengths)).toBeGreaterThanOrEqual(0.8 * Math.max(...lengths));
    }
  });

  it('judgment questions are fully translated fr + es, length-balanced', () => {
    const { judgmentQuestions, judgmentI18n } = buildContentJson().cisspPhase2;
    expect(Object.keys(judgmentI18n).sort()).toEqual(['es', 'fr']);
    for (const lang of ['fr', 'es']) {
      // Every question, no extras, keyed by the shared UUID.
      expect(Object.keys(judgmentI18n[lang]).sort())
        .toEqual(judgmentQuestions.map((q) => q.id).sort());
      for (const q of judgmentQuestions) {
        const t = judgmentI18n[lang][q.id];
        expect(t.stem).toBeTruthy();
        expect(t.stem).not.toBe(q.stem);
        expect(t.takeaway).toBeTruthy();
        expect(t.options).toHaveLength(4);
        expect(t.options.every((o) => o.text && o.rationale)).toBe(true);
        // No throwaway stub in translation either (rank uniformity is
        // asserted in the length-bias distribution test above).
        const lengths = t.options.map((o) => o.text.length);
        expect(Math.min(...lengths)).toBeGreaterThanOrEqual(0.8 * Math.max(...lengths));
      }
    }
    expect(census().cisspJudgmentTranslated).toEqual({ fr: 64, es: 64 });
  });

  it('diagnostic questions are fully translated fr + es, length-balanced', () => {
    const { diagnosticQuestions, diagnosticI18n } = buildContentJson().cisspPhase2;
    expect(diagnosticQuestions).toHaveLength(62);
    expect(Object.keys(diagnosticI18n).sort()).toEqual(['es', 'fr']);
    for (const lang of ['fr', 'es']) {
      // Every question, no extras, keyed by the shared UUID.
      expect(Object.keys(diagnosticI18n[lang]).sort())
        .toEqual(diagnosticQuestions.map((q) => q.id).sort());
      for (const q of diagnosticQuestions) {
        expect(q.translationsPending).toEqual([]);
        const t = diagnosticI18n[lang][q.id];
        expect(t.stem).toBeTruthy();
        expect(t.stem).not.toBe(q.stem);
        expect(t.takeaway).toBeTruthy();
        expect(t.options).toHaveLength(4);
        expect(t.options.every((o) => o.text && o.rationale)).toBe(true);
        // No throwaway stub in translation either (rank uniformity is
        // asserted in the length-bias distribution test above).
        const lengths = t.options.map((o) => o.text.length);
        expect(Math.min(...lengths)).toBeGreaterThanOrEqual(0.8 * Math.max(...lengths));
      }
    }
    expect(census().cisspDiagnosticTranslated).toEqual({ fr: 62, es: 62 });
  });

  it('objective map is the official 62; diagnostic covers each exactly once', () => {
    const { objectiveMap, diagnosticQuestions, objectiveTraceability } = buildContentJson().cisspPhase2;
    const allObjectives = objectiveMap.current.domains.flatMap((d) => d.objectives.map((o) => o.id));
    // ISC2 outline effective 15 April 2024: 62 objectives (12+6+10+3+6+5+15+5).
    // The pre-audit internal map invented 35 objectives reusing official ids.
    expect(allObjectives).toHaveLength(62);
    expect(objectiveMap.current.domains.map((d) => d.objectives.length))
      .toEqual([12, 6, 10, 3, 6, 5, 15, 5]);
    const covered = diagnosticQuestions.map((q) => q.objectiveId);
    expect(new Set(covered).size).toBe(62);
    for (const objectiveId of allObjectives) expect(covered, objectiveId).toContain(objectiveId);
    const perDomain = {};
    for (const q of diagnosticQuestions) perDomain[q.domain] = (perDomain[q.domain] || 0) + 1;
    expect(perDomain).toEqual({ 1: 12, 2: 6, 3: 10, 4: 3, 5: 6, 6: 5, 7: 15, 8: 5 });
    const q22 = diagnosticQuestions.find((q) => q.objectiveId === '2.2');
    expect(q22.domain).toBe(2);
    expect(q22.lessonId).toBe('cissp-d2');
    // Traceability: every objective mapped to lessons/decks + its questions.
    expect(objectiveTraceability).toHaveLength(62);
    for (const entry of objectiveTraceability) {
      expect(entry.lessonIds.length, entry.objectiveId).toBeGreaterThan(0);
      expect(entry.deckIds.length, entry.objectiveId).toBeGreaterThan(0);
      expect(entry.diagnosticQuestionIds, entry.objectiveId).toHaveLength(1);
      expect(Array.isArray(entry.labSlugs), entry.objectiveId).toBe(true);
    }
    // Audit thin objectives each carry a diagnostic question + traceability.
    for (const thin of ['1.2', '1.3', '1.4', '1.5', '1.12', '2.5', '3.3', '3.6', '3.7', '3.8', '3.9', '3.10', '7.13']) {
      expect(covered, thin).toContain(thin);
      expect(objectiveTraceability.some((e) => e.objectiveId === thin), thin).toBe(true);
    }
  });

  it('judgment bodies are API-only: absent from the public build (canary)', () => {
    const pubText = JSON.stringify(buildPublicData());
    const committedText = readFileSync(join(ROOT, 'src', 'data', 'content-public.js'), 'utf8');
    for (const canary of ['Harborline Insurance', 'Northgate Outfitters', 'Cedarline Freight', 'Valebridge Pay', 'Aldergrove Components', 'Merrivale Health', 'Corvid Financial', 'Pellinore Mutual', 'Sable & Fern', 'Harrowgate Freight', 'Skylark Air', 'Harrowgate Legal', 'Fernwick Home', 'Tarnmoor Mutual', 'cisspPhase2', 'judgmentI18n', 'diagnosticI18n', 'obligation de conservation légale', 'retención legal (legal hold)', 'Une unité métier veut lancer', 'Una unidad de negocio quiere lanzar', 'A business unit wants to launch']) {
      expect(pubText).not.toContain(canary);
      expect(committedText).not.toContain(canary);
    }
    expect(JSON.stringify(buildContentJson())).toContain('Harborline Insurance');
    expect(JSON.stringify(buildContentJson())).toContain('Aldergrove Components');
  });

  it('validation rejects a 2027 production switch and broken questions', () => {
    const full = buildContentJson().cisspPhase2;
    const switched = structuredClone(full.objectiveMap);
    switched.upcoming2027.production = true;
    expect(() => validateCisspPhase2(switched, full.relevance, full.judgmentQuestions, full.scenarioBacklog))
      .toThrow(/2027/);
    const broken = structuredClone(full.judgmentQuestions);
    broken[0].options = broken[0].options.slice(0, 3);
    expect(() => validateCisspPhase2(full.objectiveMap, full.relevance, broken, full.scenarioBacklog))
      .toThrow(/4 options/);
    // A missing judgment translation is a hard export error, never a
    // silent English mix inside a fr/es exam.
    const missing = structuredClone(full.judgmentI18n);
    delete missing.fr[full.judgmentQuestions[0].id];
    expect(() => validateCisspPhase2(
      full.objectiveMap, full.relevance, full.judgmentQuestions,
      full.scenarioBacklog, full.diagnosticQuestions, missing,
    )).toThrow(/judgmentI18n\.fr missing/);
    const unknown = structuredClone(full.judgmentI18n);
    unknown.es['00000000-0000-4000-8000-000000000000'] = unknown.es[full.judgmentQuestions[0].id];
    expect(() => validateCisspPhase2(
      full.objectiveMap, full.relevance, full.judgmentQuestions,
      full.scenarioBacklog, full.diagnosticQuestions, unknown,
    )).toThrow(/unknown question/);
    // Same for the diagnostic overlay: a missing fr/es question is a hard
    // export error, never a silent English mix inside the diagnostic.
    const diagMissing = structuredClone(full.diagnosticI18n);
    delete diagMissing.es[full.diagnosticQuestions[0].id];
    expect(() => validateCisspPhase2(
      full.objectiveMap, full.relevance, full.judgmentQuestions,
      full.scenarioBacklog, full.diagnosticQuestions, full.judgmentI18n,
      diagMissing,
    )).toThrow(/diagnosticI18n\.es missing/);
  });
});

describe('Security+ hands-on tasks', () => {
  const { secplusTasks } = buildContentJson();
  it('covers all five domains', () => {
    expect(new Set(secplusTasks.map((t) => t.domain))).toEqual(new Set([1, 2, 3, 4, 5]));
  });
  it('never reaches the public bundle', () => {
    const source = readFileSync(join(ROOT, 'src', 'data', 'content-public.js'), 'utf8');
    for (const task of secplusTasks) for (const lang of ['en', 'fr', 'es']) expect(source).not.toContain(task[lang].prompt);
  });
  it('refuses an answer without a choice and a missing translation row', () => {
    const [task] = secplusTasks;
    expect(() => validateSecplusTasks([{ ...task, answers: [99, ...task.answers.slice(1)] }])).toThrow(/bad answer/);
    expect(() => validateSecplusTasks([{ ...task, fr: { ...task.fr, rows: task.fr.rows.slice(1) } }])).toThrow(/one row per answer/);
  });
});
