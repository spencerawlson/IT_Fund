// Localized SEO guides (2026-12-17): Security+ and CISSP study guides in
// English, France French (fr-FR) and Spanish, each at its own crawlable
// URL (/guides/…, /fr/guides/…, /es/guides/…). One fr-FR version serves
// France, francophone Canada, Haiti and francophone Africa; one `es`
// version serves Spain, Latin America and Spanish speakers in the US and
// Canada — no per-country duplicates (see docs/SEO.md).
//
// Copy rules pinned by LocalizedGuides.test.jsx:
// - {labs} / {cards} are filled from COUNTS at render time, never literals.
// - $29/month is the live monthly price; no annual-plan claim (the annual
//   price is still being set up), no pass or job guarantee.
// - Lesson links point only at lessons whose bodies are fully translated
//   (Security+ 9/9, CISSP 19/19 in fr/es); every other internal link goes
//   to a page that exists in the same language.

export const SECURITY_PLUS_GUIDE_PATH = '/guides/security-plus-study-guide';
export const CISSP_GUIDE_PATH = '/guides/cissp-study-guide';

const SEC_LESSONS = [
  'sec-concepts', 'sec-threats', 'sec-malware', 'sec-crypto', 'sec-iam',
  'sec-architecture', 'sec-ops', 'sec-governance', 'sec-ai-apps',
];
const CISSP_LESSONS = [
  'cissp-mindset', 'cissp-d1', 'cissp-d2', 'cissp-d3', 'cissp-d4',
  'cissp-d5', 'cissp-d6', 'cissp-d7', 'cissp-d8',
];
const lessons = (ids, labels) => ids.map((id, i) => ({ id, label: labels[i] }));

export const GUIDES = {
  securityPlus: {
    basePath: SECURITY_PLUS_GUIDE_PATH,
    otherPath: CISSP_GUIDE_PATH,
    en: {
      title: 'Security+ study guide — how to prepare for SY0-701 · Road to CISSP',
      description:
        'A practical Security+ (SY0-701) study guide: the five domains and their weights, a weekly plan, 61 hands-on labs and 3,000+ flashcards, and how to know you are ready.',
      h1: 'Security+ study guide: how to prepare for SY0-701',
      intro:
        'CompTIA Security+ (SY0-701) is 90 questions in 90 minutes, including performance-based tasks. The reliable way to prepare is domain by domain — learn the concept, practise it in a lab, then drill it with flashcards until timed questions feel routine.',
      sections: [
        {
          h: 'What the exam actually tests',
          paras: [
            'Security+ is a working-knowledge exam, not a vocabulary test. Questions put you in a small scenario — a suspicious log line, a firewall rule, a certificate error — and ask what you would do. That is why reading alone underprepares people: you need to have configured, triaged and troubleshot the thing at least once before the clock is running.',
          ],
          bullets: [
            'General Security Concepts — 12%: controls, cryptography basics, zero trust.',
            'Threats, Vulnerabilities & Mitigations — 22%: malware, social engineering, hardening.',
            'Security Architecture — 18%: network design, cloud and data protection.',
            'Security Operations — 28%: identity, access, automation, incident response. The biggest domain — budget your time accordingly.',
            'Security Program Management & Oversight — 20%: governance, risk, compliance, audits.',
          ],
          link: {
            label: 'Check the current exam version and objectives on CompTIA’s Security+ page before you book.',
            href: 'https://www.comptia.org/certifications/security',
          },
        },
        {
          h: 'A study plan that fits a job',
          paras: [
            'Road to CISSP teaches Security+ as nine lessons that follow the domains, backed by {labs} hands-on labs across the platform and {cards} flashcards mapped to the objectives. A rhythm that holds up alongside full-time work:',
          ],
          bullets: [
            'Weeks 1–2 — concepts and threats. One lesson every two days; flashcards daily, even for ten minutes.',
            'Weeks 3–4 — cryptography, identity and architecture. Pair each lesson with a lab so PKI and access control become things you have done, not definitions you have seen.',
            'Weeks 5–6 — operations and governance, then timed practice. Shift from learning new material to closing the gaps your practice scores expose.',
          ],
        },
        {
          h: 'How to know you are ready',
          paras: [
            'Readiness is a measurement, not a feeling. You are close when your timed practice scores are consistently passing rather than passing once, when no single domain lags far behind the rest, and when you can explain why the wrong answers are wrong. Performance-based questions reward calm method: read the whole task, note what “done” looks like, then act. Nobody can guarantee you a pass — be wary of anyone who does — but consistent timed scores across every domain are the best evidence available before exam day.',
          ],
        },
      ],
      lessonsTitle: 'The nine Security+ lessons',
      lessonsIntro:
        'Every lesson below is fully available in English, French and Spanish. Start with the free first lesson; the rest unlock with the subscription.',
      lessons: lessons(SEC_LESSONS, [
        'Security Concepts', 'Threat Actors & Social Engineering',
        'Malware & Attack Indicators', 'Cryptography & PKI',
        'Identity & Access Management', 'Security Architecture',
        'Security Operations', 'Governance, Risk & Compliance',
        'Application & AI Security',
      ]),
      faqTitle: 'Frequently asked questions',
      faqs: [
        {
          q: 'How long does Security+ preparation take?',
          a: 'For someone already working in IT, six to ten weeks at five to eight hours a week is a realistic range. Coming from outside IT, plan on three to four months and spend the first weeks on networking fundamentals — Security+ assumes you know what a port, a subnet and a DNS record are.',
        },
        {
          q: 'Is Security+ worth it before the CISSP?',
          a: 'For most people, yes. Security+ builds the vocabulary and the hands-on reflexes the CISSP later examines at management level, and it is a recognised credential in its own right for support, SOC and junior security roles. It does not guarantee a job — no certificate does — but it is a common requirement in job postings.',
        },
        {
          q: 'What does Road to CISSP cost?',
          a: 'You can start free, with no credit card. The subscription is $29/month and unlocks every track, all {labs} labs and the exam simulators. Cancel anytime; you keep full access until the end of your billing period.',
        },
      ],
      ctaTitle: 'Start with the free lesson',
      ctaText:
        'Begin free — no credit card. When you want every lesson, lab and simulator, it is $29/month, cancel anytime, with access until the end of your billing period.',
      ctaPrimary: 'See pricing',
      ctaSecondary: 'Browse the courses',
      otherGuide: 'Preparing for the CISSP instead? Read the CISSP study guide',
      navCourses: 'Courses',
      navPaths: 'Paths',
      navPricing: 'Pricing',
    },
    fr: {
      h1: 'Guide Security+ : comment préparer l’examen SY0-701',
      intro:
        'L’examen CompTIA Security+ (SY0-701) compte 90 questions en 90 minutes, dont des tâches pratiques. La méthode fiable : avancer domaine par domaine — comprendre le concept, le pratiquer en laboratoire, puis le consolider avec des cartes mémoire jusqu’à ce que les questions chronométrées deviennent routinières.',
      sections: [
        {
          h: 'Ce que l’examen évalue vraiment',
          paras: [
            'Security+ est un examen de savoir-faire, pas un test de vocabulaire. Les questions vous placent dans un petit scénario — une ligne de journal suspecte, une règle de pare-feu, une erreur de certificat — et vous demandent ce que vous feriez. C’est pourquoi la lecture seule ne suffit pas : il faut avoir configuré, trié et dépanné la chose au moins une fois avant que le chronomètre ne tourne.',
          ],
          bullets: [
            'Concepts généraux de sécurité — 12 % : contrôles, bases de la cryptographie, zéro confiance.',
            'Menaces, vulnérabilités et mesures d’atténuation — 22 % : logiciels malveillants, ingénierie sociale, durcissement.',
            'Architecture de sécurité — 18 % : conception réseau, cloud et protection des données.',
            'Opérations de sécurité — 28 % : identité, accès, automatisation, réponse aux incidents. C’est le domaine le plus lourd — répartissez votre temps en conséquence.',
            'Gestion et supervision du programme de sécurité — 20 % : gouvernance, risque, conformité, audits.',
          ],
          link: {
            label: 'Vérifiez la version actuelle de l’examen et ses objectifs sur la page Security+ de CompTIA avant de réserver.',
            href: 'https://www.comptia.org/certifications/security',
          },
        },
        {
          h: 'Un plan de révision compatible avec un emploi',
          paras: [
            'Road to CISSP enseigne Security+ en neuf leçons qui suivent les domaines, avec {labs} laboratoires pratiques sur la plateforme et {cards} cartes mémoire alignées sur les objectifs. Un rythme qui tient à côté d’un emploi à temps plein :',
          ],
          bullets: [
            'Semaines 1 et 2 — concepts et menaces. Une leçon tous les deux jours ; des cartes mémoire chaque jour, même dix minutes.',
            'Semaines 3 et 4 — cryptographie, identité et architecture. Associez chaque leçon à un laboratoire, pour que la PKI et le contrôle d’accès deviennent des gestes accomplis, pas des définitions lues.',
            'Semaines 5 et 6 — opérations et gouvernance, puis entraînement chronométré. Passez de l’apprentissage à la correction des lacunes que vos scores révèlent.',
          ],
        },
        {
          h: 'Comment savoir si vous êtes prêt',
          paras: [
            'Être prêt se mesure, cela ne se ressent pas. Vous approchez du but lorsque vos scores chronométrés sont régulièrement au-dessus du seuil — pas une seule fois —, lorsqu’aucun domaine n’accuse un retard marqué, et lorsque vous savez expliquer pourquoi les mauvaises réponses sont mauvaises. Les tâches pratiques récompensent la méthode : lisez l’énoncé en entier, notez à quoi ressemble le résultat attendu, puis agissez. Personne ne peut vous garantir la réussite — méfiez-vous de qui le promet —, mais des scores chronométrés réguliers dans chaque domaine sont la meilleure preuve disponible avant le jour J.',
          ],
        },
      ],
      lessonsTitle: 'Les neuf leçons Security+',
      lessonsIntro:
        'Chaque leçon ci-dessous est entièrement disponible en français, en anglais et en espagnol. Commencez par la première, gratuite ; les autres se débloquent avec l’abonnement.',
      lessons: lessons(SEC_LESSONS, [
        'Concepts de sécurité', 'Acteurs de la menace et ingénierie sociale',
        'Logiciels malveillants et indicateurs d’attaque', 'Cryptographie et PKI',
        'Gestion des identités et des accès', 'Architecture de sécurité',
        'Opérations de sécurité', 'Gouvernance, risque et conformité',
        'Sécurité des applications et de l’IA',
      ]),
      faqTitle: 'Questions fréquentes',
      faqs: [
        {
          q: 'Combien de temps faut-il pour préparer Security+ ?',
          a: 'Pour une personne déjà en poste dans l’informatique, six à dix semaines à raison de cinq à huit heures par semaine est une fourchette réaliste. Si vous venez d’un autre domaine, comptez trois à quatre mois et consacrez les premières semaines aux fondamentaux des réseaux : Security+ suppose que vous savez ce qu’est un port, un sous-réseau et un enregistrement DNS.',
        },
        {
          q: 'Security+ vaut-il le coup avant le CISSP ?',
          a: 'Pour la plupart des gens, oui. Security+ construit le vocabulaire et les réflexes pratiques que le CISSP examine ensuite au niveau de la gestion, et c’est une certification reconnue en elle-même pour les postes de support, de SOC et de sécurité junior. Elle ne garantit pas un emploi — aucune certification ne le fait —, mais elle figure souvent dans les offres d’emploi.',
        },
        {
          q: 'Combien coûte Road to CISSP ?',
          a: 'Vous pouvez commencer gratuitement, sans carte bancaire. L’abonnement coûte 29 $/mois et débloque tous les parcours, les {labs} laboratoires et les simulateurs d’examen. Résiliable à tout moment ; vous gardez un accès complet jusqu’à la fin de votre période de facturation.',
        },
      ],
      ctaTitle: 'Commencez par la leçon gratuite',
      ctaText:
        'Commencez gratuitement, sans carte bancaire. Pour toutes les leçons, tous les laboratoires et les simulateurs : 29 $/mois, résiliable à tout moment, avec accès jusqu’à la fin de la période de facturation.',
      ctaPrimary: 'Voir les tarifs',
      ctaSecondary: 'Parcourir les cours',
      otherGuide: 'Vous préparez plutôt le CISSP ? Lisez le guide CISSP',
      navCourses: 'Cours',
      navPaths: 'Parcours',
      navPricing: 'Tarifs',
    },
    es: {
      h1: 'Guía de Security+: cómo preparar el examen SY0-701',
      intro:
        'El examen CompTIA Security+ (SY0-701) tiene 90 preguntas en 90 minutos, incluidas tareas prácticas. La forma fiable de prepararlo es dominio a dominio: aprende el concepto, practícalo en un laboratorio y repásalo con tarjetas hasta que las preguntas cronometradas se vuelvan rutina.',
      sections: [
        {
          h: 'Qué evalúa realmente el examen',
          paras: [
            'Security+ es un examen de saber hacer, no de vocabulario. Las preguntas te sitúan en un escenario breve —una línea de registro sospechosa, una regla de cortafuegos, un error de certificado— y te preguntan qué harías. Por eso leer no basta: necesitas haber configurado, clasificado y resuelto el problema al menos una vez antes de que corra el reloj.',
          ],
          bullets: [
            'Conceptos generales de seguridad — 12 %: controles, fundamentos de criptografía, confianza cero.',
            'Amenazas, vulnerabilidades y mitigaciones — 22 %: malware, ingeniería social, endurecimiento.',
            'Arquitectura de seguridad — 18 %: diseño de red, nube y protección de datos.',
            'Operaciones de seguridad — 28 %: identidad, acceso, automatización, respuesta a incidentes. Es el dominio más pesado: reparte tu tiempo en consecuencia.',
            'Gestión y supervisión del programa de seguridad — 20 %: gobierno, riesgo, cumplimiento, auditorías.',
          ],
          link: {
            label: 'Comprueba la versión actual del examen y sus objetivos en la página de Security+ de CompTIA antes de reservar.',
            href: 'https://www.comptia.org/certifications/security',
          },
        },
        {
          h: 'Un plan de estudio compatible con un trabajo',
          paras: [
            'Road to CISSP enseña Security+ en nueve lecciones que siguen los dominios, con {labs} laboratorios prácticos en la plataforma y {cards} tarjetas alineadas con los objetivos. Un ritmo que se sostiene junto a un trabajo a tiempo completo:',
          ],
          bullets: [
            'Semanas 1 y 2 — conceptos y amenazas. Una lección cada dos días; tarjetas a diario, aunque sean diez minutos.',
            'Semanas 3 y 4 — criptografía, identidad y arquitectura. Acompaña cada lección con un laboratorio, para que la PKI y el control de acceso sean cosas que has hecho, no definiciones que has leído.',
            'Semanas 5 y 6 — operaciones y gobierno, y después práctica cronometrada. Pasa de aprender material nuevo a cerrar las brechas que revelan tus resultados.',
          ],
        },
        {
          h: 'Cómo saber si estás listo',
          paras: [
            'Estar listo se mide, no se siente. Estás cerca cuando tus resultados cronometrados aprueban de forma constante —no una sola vez—, cuando ningún dominio queda muy por detrás de los demás y cuando sabes explicar por qué las respuestas incorrectas son incorrectas. Las tareas prácticas premian el método: lee el enunciado completo, anota cómo se ve el resultado esperado y actúa. Nadie puede garantizarte aprobar —desconfía de quien lo prometa—, pero unos resultados cronometrados constantes en cada dominio son la mejor prueba disponible antes del día del examen.',
          ],
        },
      ],
      lessonsTitle: 'Las nueve lecciones de Security+',
      lessonsIntro:
        'Cada lección siguiente está disponible por completo en español, inglés y francés. Empieza con la primera, gratuita; el resto se desbloquea con la suscripción.',
      lessons: lessons(SEC_LESSONS, [
        'Conceptos de seguridad', 'Actores de amenaza e ingeniería social',
        'Malware e indicadores de ataque', 'Criptografía y PKI',
        'Gestión de identidad y acceso', 'Arquitectura de seguridad',
        'Operaciones de seguridad', 'Gobierno, riesgo y cumplimiento',
        'Seguridad de aplicaciones e IA',
      ]),
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          q: '¿Cuánto tiempo lleva preparar Security+?',
          a: 'Para alguien que ya trabaja en TI, de seis a diez semanas con cinco a ocho horas semanales es un plazo realista. Si vienes de otro sector, cuenta con tres o cuatro meses y dedica las primeras semanas a los fundamentos de redes: Security+ da por hecho que sabes qué es un puerto, una subred y un registro DNS.',
        },
        {
          q: '¿Vale la pena Security+ antes del CISSP?',
          a: 'Para la mayoría, sí. Security+ construye el vocabulario y los reflejos prácticos que el CISSP examina después a nivel de gestión, y es una certificación reconocida por sí misma para puestos de soporte, SOC y seguridad junior. No garantiza un empleo —ninguna certificación lo hace—, pero aparece a menudo en las ofertas de trabajo.',
        },
        {
          q: '¿Cuánto cuesta Road to CISSP?',
          a: 'Puedes empezar gratis, sin tarjeta de crédito. La suscripción cuesta 29 $/mes y desbloquea todas las rutas, los {labs} laboratorios y los simuladores de examen. Cancela cuando quieras; conservas el acceso completo hasta el final de tu periodo de facturación.',
        },
      ],
      ctaTitle: 'Empieza con la lección gratuita',
      ctaText:
        'Empieza gratis, sin tarjeta de crédito. Para todas las lecciones, laboratorios y simuladores: 29 $/mes, cancela cuando quieras, con acceso hasta el final del periodo de facturación.',
      ctaPrimary: 'Ver precios',
      ctaSecondary: 'Explorar los cursos',
      otherGuide: '¿Preparas el CISSP? Lee la guía del CISSP',
      navCourses: 'Cursos',
      navPaths: 'Rutas',
      navPricing: 'Precios',
    },
  },

  cissp: {
    basePath: CISSP_GUIDE_PATH,
    otherPath: SECURITY_PLUS_GUIDE_PATH,
    en: {
      title: 'CISSP study guide — the eight domains and a realistic plan · Road to CISSP',
      description:
        'A practical CISSP study guide: the eight domains, the experience requirement, a plan that fits full-time work, 61 hands-on labs and timed simulators.',
      h1: 'CISSP study guide: the eight domains and a realistic plan',
      intro:
        'The CISSP is an adaptive exam of 100–150 questions in 3 hours across eight domains, and it tests judgment more than recall. Most people working full time need three to six months of steady study — longer from IT fundamentals — built domain by domain, with labs and timed practice.',
      sections: [
        {
          h: 'What the exam actually tests',
          paras: [
            'CISSP questions rarely ask for a definition. They describe a situation — a budget choice, a breach, a design trade-off — and ask for the best decision a security manager would make. The famous trap is answering like a technician: the correct option is usually the one that reduces risk for the business, not the one that is most technically elegant.',
          ],
          bullets: [
            'Domain 1, Security & Risk Management (16%) and Domain 3, Security Architecture & Engineering (13%) carry the most weight with Domains 4, 5 and 7 (13% each).',
            'Full certification needs five years of cumulative paid work in two or more domains; a degree or approved credential waives one year. Pass without the experience and you become an Associate of ISC2, with six years to earn it.',
            'The exam outline changes over time — check the current outline on isc2.org before you start, and again before you book.',
          ],
          link: {
            label: 'Read the current CISSP exam outline on ISC2’s site.',
            href: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline',
          },
        },
        {
          h: 'A study plan that fits a job',
          paras: [
            'Road to CISSP teaches the CISSP as nineteen lessons — a mindset lesson, the eight domains with deep dives, and eight capstone scenario lessons — backed by {labs} hands-on labs and {cards} flashcards across the platform. A plan that fits full-time work:',
          ],
          bullets: [
            'Months 1–2 — foundations and the mindset. If networking or Security+ concepts are shaky, shore them up first; the domains assume them.',
            'Months 3–4 — one domain at a time, each paired with labs. Configure, triage and audit in a real terminal so concepts become decisions you have actually made.',
            'Months 5–6 — prove it. Timed simulators under exam conditions, capstone scenarios, and flashcards targeted at whatever the simulator says is weak.',
          ],
        },
        {
          h: 'How to know you are ready',
          paras: [
            'Book the exam when your practice says you are ready, not when your calendar hopes you will be. Three signals together mean you are close: timed simulator scores consistently passing, no domain lagging far behind the rest, and the ability to explain why each wrong answer is wrong. Nobody can guarantee a CISSP pass — the exam is designed to test judgment under ambiguity — but that pattern of evidence is what readiness looks like.',
          ],
        },
      ],
      lessonsTitle: 'Start with the mindset, then the eight domains',
      lessonsIntro:
        'Every lesson below is fully available in English, French and Spanish. The full track adds deep-dive and capstone scenario lessons for each domain — nineteen lessons in total.',
      lessons: lessons(CISSP_LESSONS, [
        'Think Like a Manager',
        'Domain 1: Security & Risk Management',
        'Domain 2: Asset Security',
        'Domain 3: Security Architecture & Engineering',
        'Domain 4: Communication & Network Security',
        'Domain 5: Identity & Access Management',
        'Domain 6: Security Assessment & Testing',
        'Domain 7: Security Operations',
        'Domain 8: Software Development Security',
      ]),
      faqTitle: 'Frequently asked questions',
      faqs: [
        {
          q: 'Do I need the five years of experience before taking the exam?',
          a: 'No. You can sit the exam first; if you pass without the experience, you become an Associate of ISC2 and have six years to earn the five years needed for full certification.',
        },
        {
          q: 'Should I do Security+ before the CISSP?',
          a: 'If you are new to security, yes — Security+ builds the vocabulary and hands-on reflexes, and it is a recognised credential while you accumulate CISSP experience. If you already have years in security roles, go straight to the domains and use practice scores to find your gaps.',
        },
        {
          q: 'What does Road to CISSP cost?',
          a: 'You can start free, with no credit card. The subscription is $29/month and unlocks every track, all {labs} labs and the exam simulators. Cancel anytime; you keep full access until the end of your billing period.',
        },
      ],
      ctaTitle: 'Start free, then study domain by domain',
      ctaText:
        'Begin free — no credit card. When you want every lesson, lab and simulator, it is $29/month, cancel anytime, with access until the end of your billing period.',
      ctaPrimary: 'See pricing',
      ctaSecondary: 'Browse the courses',
      otherGuide: 'Building foundations first? Read the Security+ study guide',
      navCourses: 'Courses',
      navPaths: 'Paths',
      navPricing: 'Pricing',
    },
    fr: {
      h1: 'Guide CISSP : les huit domaines et un plan réaliste',
      intro:
        'Le CISSP est un examen adaptatif de 100 à 150 questions en 3 heures, réparties sur huit domaines, qui évalue le jugement plus que la mémoire. La plupart des personnes en poste à temps plein ont besoin de trois à six mois de travail régulier — davantage en partant des fondamentaux —, domaine par domaine, avec laboratoires et entraînement chronométré.',
      sections: [
        {
          h: 'Ce que l’examen évalue vraiment',
          paras: [
            'Les questions du CISSP demandent rarement une définition. Elles décrivent une situation — un choix budgétaire, une compromission, un arbitrage de conception — et cherchent la meilleure décision qu’un responsable sécurité prendrait. Le piège classique : répondre en technicien. La bonne réponse est le plus souvent celle qui réduit le risque pour l’entreprise, pas la plus élégante techniquement.',
          ],
          bullets: [
            'Le domaine 1, Sécurité et gestion des risques (16 %), et le domaine 3, Architecture et ingénierie de sécurité (13 %), sont parmi les plus lourds, avec les domaines 4, 5 et 7 (13 % chacun).',
            'La certification complète exige cinq ans d’expérience rémunérée cumulée dans au moins deux domaines ; un diplôme ou une certification approuvée en dispense une année. Réussir sans l’expérience fait de vous un Associate of ISC2, avec six ans pour l’acquérir.',
            'Le programme de l’examen évolue — vérifiez la version actuelle sur isc2.org avant de commencer, puis avant de réserver.',
          ],
          link: {
            label: 'Lisez le programme actuel de l’examen CISSP sur le site de l’ISC2.',
            href: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline',
          },
        },
        {
          h: 'Un plan de révision compatible avec un emploi',
          paras: [
            'Road to CISSP enseigne le CISSP en dix-neuf leçons — une leçon sur l’état d’esprit, les huit domaines avec approfondissements, et huit leçons de scénarios de synthèse — avec {labs} laboratoires pratiques et {cards} cartes mémoire sur la plateforme. Un plan qui tient à côté d’un emploi à temps plein :',
          ],
          bullets: [
            'Mois 1 et 2 — les fondations et l’état d’esprit. Si les réseaux ou les concepts Security+ sont fragiles, consolidez-les d’abord : les domaines les supposent acquis.',
            'Mois 3 et 4 — un domaine à la fois, chacun associé à des laboratoires. Configurez, triez et auditez dans un vrai terminal, pour que les concepts deviennent des décisions que vous avez réellement prises.',
            'Mois 5 et 6 — faites vos preuves. Simulateurs chronométrés en conditions d’examen, scénarios de synthèse, et cartes mémoire ciblées sur vos points faibles.',
          ],
        },
        {
          h: 'Comment savoir si vous êtes prêt',
          paras: [
            'Réservez l’examen lorsque vos résultats d’entraînement disent que vous êtes prêt, pas lorsque votre calendrier l’espère. Trois signaux réunis indiquent que vous approchez du but : des scores chronométrés régulièrement au-dessus du seuil, aucun domaine très en retard sur les autres, et la capacité d’expliquer pourquoi chaque mauvaise réponse est mauvaise. Personne ne peut garantir la réussite au CISSP — l’examen est conçu pour éprouver le jugement dans l’ambiguïté —, mais c’est ce faisceau de preuves qui ressemble à être prêt.',
          ],
        },
      ],
      lessonsTitle: 'Commencez par l’état d’esprit, puis les huit domaines',
      lessonsIntro:
        'Chaque leçon ci-dessous est entièrement disponible en français, en anglais et en espagnol. Le parcours complet ajoute des approfondissements et des scénarios de synthèse pour chaque domaine — dix-neuf leçons au total.',
      lessons: lessons(CISSP_LESSONS, [
        'Penser comme un manager',
        'Domaine 1 : Sécurité et gestion des risques',
        'Domaine 2 : Sécurité des actifs',
        'Domaine 3 : Architecture et ingénierie de sécurité',
        'Domaine 4 : Sécurité des communications et des réseaux',
        'Domaine 5 : Gestion des identités et des accès',
        'Domaine 6 : Évaluation et tests de sécurité',
        'Domaine 7 : Opérations de sécurité',
        'Domaine 8 : Sécurité du développement logiciel',
      ]),
      faqTitle: 'Questions fréquentes',
      faqs: [
        {
          q: 'Faut-il les cinq ans d’expérience avant de passer l’examen ?',
          a: 'Non. Vous pouvez passer l’examen d’abord ; si vous réussissez sans l’expérience, vous devenez Associate of ISC2 et disposez de six ans pour acquérir les cinq années exigées pour la certification complète.',
        },
        {
          q: 'Faut-il passer Security+ avant le CISSP ?',
          a: 'Si vous débutez en sécurité, oui : Security+ construit le vocabulaire et les réflexes pratiques, et c’est une certification reconnue pendant que vous accumulez l’expérience du CISSP. Si vous avez déjà des années d’expérience en sécurité, allez directement aux domaines et laissez vos scores d’entraînement révéler vos lacunes.',
        },
        {
          q: 'Combien coûte Road to CISSP ?',
          a: 'Vous pouvez commencer gratuitement, sans carte bancaire. L’abonnement coûte 29 $/mois et débloque tous les parcours, les {labs} laboratoires et les simulateurs d’examen. Résiliable à tout moment ; vous gardez un accès complet jusqu’à la fin de votre période de facturation.',
        },
      ],
      ctaTitle: 'Commencez gratuitement, puis avancez domaine par domaine',
      ctaText:
        'Commencez gratuitement, sans carte bancaire. Pour toutes les leçons, tous les laboratoires et les simulateurs : 29 $/mois, résiliable à tout moment, avec accès jusqu’à la fin de la période de facturation.',
      ctaPrimary: 'Voir les tarifs',
      ctaSecondary: 'Parcourir les cours',
      otherGuide: 'Vous construisez d’abord les fondations ? Lisez le guide Security+',
      navCourses: 'Cours',
      navPaths: 'Parcours',
      navPricing: 'Tarifs',
    },
    es: {
      h1: 'Guía del CISSP: los ocho dominios y un plan realista',
      intro:
        'El CISSP es un examen adaptativo de 100 a 150 preguntas en 3 horas, repartidas en ocho dominios, que evalúa el juicio más que la memoria. La mayoría de quienes trabajan a tiempo completo necesita de tres a seis meses de estudio constante —más si parten de los fundamentos—, dominio a dominio, con laboratorios y práctica cronometrada.',
      sections: [
        {
          h: 'Qué evalúa realmente el examen',
          paras: [
            'Las preguntas del CISSP rara vez piden una definición. Describen una situación —una decisión de presupuesto, una brecha, un compromiso de diseño— y buscan la mejor decisión que tomaría un responsable de seguridad. La trampa clásica es responder como técnico: la respuesta correcta suele ser la que reduce el riesgo para la empresa, no la más elegante técnicamente.',
          ],
          bullets: [
            'El dominio 1, Seguridad y gestión de riesgos (16 %), y el dominio 3, Arquitectura e ingeniería de seguridad (13 %), están entre los más pesados, junto con los dominios 4, 5 y 7 (13 % cada uno).',
            'La certificación completa exige cinco años de experiencia remunerada acumulada en al menos dos dominios; un título o una certificación aprobada exime un año. Aprobar sin la experiencia te convierte en Associate of ISC2, con seis años para adquirirla.',
            'El temario del examen cambia con el tiempo: comprueba la versión actual en isc2.org antes de empezar, y de nuevo antes de reservar.',
          ],
          link: {
            label: 'Lee el temario actual del examen CISSP en el sitio de ISC2.',
            href: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline',
          },
        },
        {
          h: 'Un plan de estudio compatible con un trabajo',
          paras: [
            'Road to CISSP enseña el CISSP en diecinueve lecciones —una sobre la mentalidad, los ocho dominios con profundizaciones y ocho lecciones de escenarios de síntesis—, con {labs} laboratorios prácticos y {cards} tarjetas en la plataforma. Un plan que se sostiene junto a un trabajo a tiempo completo:',
          ],
          bullets: [
            'Meses 1 y 2 — los fundamentos y la mentalidad. Si las redes o los conceptos de Security+ flaquean, refuérzalos primero: los dominios los dan por sabidos.',
            'Meses 3 y 4 — un dominio cada vez, cada uno con laboratorios. Configura, clasifica y audita en un terminal real, para que los conceptos se conviertan en decisiones que realmente has tomado.',
            'Meses 5 y 6 — demuéstralo. Simuladores cronometrados en condiciones de examen, escenarios de síntesis y tarjetas centradas en tus puntos débiles.',
          ],
        },
        {
          h: 'Cómo saber si estás listo',
          paras: [
            'Reserva el examen cuando tu práctica diga que estás listo, no cuando tu calendario lo espere. Tres señales juntas indican que estás cerca: resultados cronometrados que aprueban de forma constante, ningún dominio muy por detrás de los demás y la capacidad de explicar por qué cada respuesta incorrecta es incorrecta. Nadie puede garantizar aprobar el CISSP —el examen está diseñado para poner a prueba el juicio en la ambigüedad—, pero ese conjunto de pruebas es lo que significa estar listo.',
          ],
        },
      ],
      lessonsTitle: 'Empieza por la mentalidad y sigue con los ocho dominios',
      lessonsIntro:
        'Cada lección siguiente está disponible por completo en español, inglés y francés. La ruta completa añade profundizaciones y escenarios de síntesis para cada dominio: diecinueve lecciones en total.',
      lessons: lessons(CISSP_LESSONS, [
        'Piensa como un gerente',
        'Dominio 1: Seguridad y gestión de riesgos',
        'Dominio 2: Seguridad de activos',
        'Dominio 3: Arquitectura e ingeniería de seguridad',
        'Dominio 4: Seguridad de comunicaciones y redes',
        'Dominio 5: Gestión de identidad y acceso',
        'Dominio 6: Evaluación y pruebas de seguridad',
        'Dominio 7: Operaciones de seguridad',
        'Dominio 8: Seguridad del desarrollo de software',
      ]),
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          q: '¿Necesito los cinco años de experiencia antes de hacer el examen?',
          a: 'No. Puedes hacer el examen primero; si apruebas sin la experiencia, te conviertes en Associate of ISC2 y tienes seis años para adquirir los cinco años necesarios para la certificación completa.',
        },
        {
          q: '¿Debería hacer Security+ antes del CISSP?',
          a: 'Si empiezas en seguridad, sí: Security+ construye el vocabulario y los reflejos prácticos, y es una certificación reconocida mientras acumulas la experiencia del CISSP. Si ya tienes años en puestos de seguridad, ve directo a los dominios y deja que tus resultados de práctica revelen tus brechas.',
        },
        {
          q: '¿Cuánto cuesta Road to CISSP?',
          a: 'Puedes empezar gratis, sin tarjeta de crédito. La suscripción cuesta 29 $/mes y desbloquea todas las rutas, los {labs} laboratorios y los simuladores de examen. Cancela cuando quieras; conservas el acceso completo hasta el final de tu periodo de facturación.',
        },
      ],
      ctaTitle: 'Empieza gratis y avanza dominio a dominio',
      ctaText:
        'Empieza gratis, sin tarjeta de crédito. Para todas las lecciones, laboratorios y simuladores: 29 $/mes, cancela cuando quieras, con acceso hasta el final del periodo de facturación.',
      ctaPrimary: 'Ver precios',
      ctaSecondary: 'Explorar los cursos',
      otherGuide: '¿Primero los fundamentos? Lee la guía de Security+',
      navCourses: 'Cursos',
      navPaths: 'Rutas',
      navPricing: 'Precios',
    },
  },
};
