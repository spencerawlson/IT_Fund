// Traduction fr-FR des leçons CISSP — source d'auteur uniquement (voir security.fr.js).
// Structure strictement parallèle à ../cissp.js.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
// Traduction fr-FR (français de France) des deux premières leçons CISSP
// (cissp-mindset, cissp-d1) — entrées uniquement, à placer dans
// src/data/catalog/lessons/i18n/cissp.fr.js. Structure strictement
// parallèle à ../cissp.js (mêmes sections, paragraphes, piles, exemples,
// lignes de fiche et URL).

  'cissp-mindset': {
    overview: [
      "Le CISSP n'est pas un examen technique déguisé en examen de management ; il vous demande réellement de penser comme un responsable de la sécurité qui conseille l'entreprise. Beaucoup de candidats aux solides compétences techniques échouent parce qu'ils choisissent la réponse d'un ingénieur, pas celle d'un conseiller en risques.",
      "Cette leçon couvre les priorités derrière les réponses du CISSP, la responsabilité ultime, le devoir de prudence et la diligence raisonnable, le Code d'éthique de l'ISC2, les mesures de sécurité justifiées par leur coût, la défense en profondeur, ainsi que le format de l'examen et les exigences d'expérience.",
    ],
    learn: [
      {
        heading: 'Les priorités derrière chaque réponse',
        body: [
          "La sécurité des personnes passe en premier, toujours. La protection de la vie prime sur les données, les systèmes et l'argent dans tous les scénarios, et c'est pourquoi les sorties de secours s'ouvrent en cas de panne.",
          "La direction générale porte en dernier ressort la responsabilité ultime (accountability) de la sécurité. La responsabilité d'exécution peut être déléguée aux équipes de sécurité ; la responsabilité ultime, non. Les réponses du CISSP privilégient le point de vue d'un conseiller en risques auprès de l'entreprise, pas celui d'un technicien : choisissez l'option qui aligne la sécurité sur les objectifs de l'entreprise.",
          "Avant de choisir la moindre mesure, comprenez le risque et les exigences de l'entreprise : évaluez, puis traitez. La technologie est rarement la première réponse. Dans la plupart des scénarios, la meilleure « première étape » consiste à recueillir les faits ou à consulter les politiques et les parties prenantes, pas à prendre une mesure drastique et unilatérale.",
        ],
      },
      {
        heading: 'Devoir de prudence, éthique et coût',
        body: [
          "Le devoir de prudence (due care) consiste à faire ce qu'il faut, à agir comme une personne prudente le ferait ; la diligence raisonnable (due diligence) consiste à vérifier que c'est bien fait. Manquer au devoir de prudence, c'est de la négligence.",
          "Le Code d'éthique de l'ISC2 compte quatre canons, appliqués dans l'ordre en cas de conflit : protéger la société, le bien commun, la confiance publique nécessaire et l'infrastructure ; agir honorablement, honnêtement, justement, de façon responsable et légale ; fournir un service diligent et compétent à ses mandants ; faire progresser et protéger la profession.",
          "Une mesure de sécurité ne devrait jamais coûter plus que la valeur de l'actif qu'elle protège. Plus précisément, son coût annuel devrait être inférieur à la réduction de la perte annuelle attendue (annualised loss expectancy, ALE) qu'elle apporte. La défense en profondeur superpose des mesures administratives, techniques et physiques pour qu'aucune défaillance unique ne soit fatale.",
        ],
      },
      {
        heading: "L'examen et la certification",
        body: [
          "L'examen CISSP en anglais utilise le test adaptatif informatisé (computerised adaptive testing, CAT) : de 100 à 150 questions en 3 heures, avec un seuil de réussite de 700 sur 1 000. La certification complète exige 5 ans d'expérience rémunérée dans au moins 2 des 8 domaines ; un diplôme pertinent ou une certification approuvée peut en dispenser 1 an. Si vous réussissez sans l'expérience, vous devenez Associate of ISC2 le temps de l'acquérir.",
        ],
      },
      {
        heading: 'Penser en risques, pas en outils',
        body: [
          "Quand deux réponses semblent toutes deux techniquement correctes, l'examen attend celle qui réduit le plus le risque au moindre coût et qui suit le processus établi. Une correction techniquement élégante qui saute l'évaluation des risques, ignore les politiques ou agit sans l'autorisation du propriétaire est habituellement le distracteur. Demandez-vous : que choisirait un manager prudent, responsable des personnes, des obligations légales et de l'entreprise — et non ce vers quoi un ingénieur se tournerait en premier ?",
          "Le même instinct répond aux questions « que faire en premier ». La première étape consiste presque toujours à recueillir les faits, à vérifier ce qui s'est passé et à consulter les politiques et les parties prenantes — pas à reconfigurer un système, à aviser un régulateur ou à sanctionner quelqu'un sur un soupçon. Agir avant de comprendre transforme un incident gérable en un second incident, et l'examen le sanctionne systématiquement.",
          "La certification elle-même récompense cette même vision à long terme. Elle doit être maintenue par de la formation professionnelle continue — 120 crédits CPE par cycle de trois ans — plus des frais annuels de maintien, et chaque titulaire du CISSP atteste du Code d'éthique comme condition de détention de la certification. Considérez l'examen comme le début de l'obligation professionnelle, pas comme sa fin.",
        ],
      },
    ],
    examples: [
      {
        title: 'Choisir la réponse CISSP',
        code: "Scénario : une alarme incendie retentit pendant que vous êtes\nen train d'imager un serveur compromis pour les preuves.\n\nA. Terminer l'image, puis partir     (protège les preuves)\nB. Éteindre le serveur et partir     (protège les données)\nC. Partir immédiatement              (protège les personnes)  <- réponse\nD. Appeler le RSSI pour décider      (reporte la décision)",
        explanation: "La protection de la vie prime sur les preuves, les données et les systèmes, à chaque fois. Quand plusieurs options sont techniquement sensées, choisissez celle qu'un manager responsable des personnes et de l'entreprise choisirait.",
      },
    ],
    cheatSheet: [
      ['Première priorité', 'La sécurité des personnes'],
      ['Responsabilité ultime', 'La direction générale ; ne se délègue pas'],
      ['Point de vue', "Conseiller en risques auprès de l'entreprise"],
      ['Avant toute mesure', 'Comprendre le risque et les exigences'],
      ['Meilleure première étape', 'Recueillir les faits, consulter politiques et parties prenantes'],
      ['Devoir de prudence / diligence', "Faire ce qu'il faut / vérifier que c'est fait"],
      ['Canons éthiques (ordre)', 'Société ; honorablement ; mandants ; profession'],
      ['Coût d\'une mesure', "Inférieur à la réduction de l'ALE"],
      ['Défense en profondeur', 'Couches administratives, techniques, physiques'],
      ['Examen', 'CAT, 100 à 150 questions, 3 h, 700/1 000'],
      ['Expérience', '5 ans dans au moins 2 domaines (dispense de 1 an possible)'],
    ],
    further_reading: [
      { title: 'Certification CISSP', url: 'https://www.isc2.org/certifications/cissp' },
      { title: "Code d'éthique de l'ISC2", url: 'https://www.isc2.org/ethics' },
      { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
    ],
  },

  'cissp-d1': {
    overview: [
      "Le domaine 1 est le plus important, avec 16 % de l'examen, et il encadre tout le reste : la façon dont les organisations gouvernent la sécurité, analysent et acceptent le risque, respectent leurs obligations légales, poursuivent leur activité malgré les perturbations et gèrent les personnes.",
      "Cette leçon couvre l'analyse des risques et le cadre de gestion des risques du NIST (Risk Management Framework), le risque résiduel, la continuité d'activité et le MTD, le droit de la propriété intellectuelle, les mesures relatives au personnel, le risque lié à la chaîne d'approvisionnement, l'ISO 27001 et la modélisation des menaces STRIDE.",
    ],
    learn: [
      {
        heading: 'Risque',
        body: [
          "L'analyse quantitative des risques utilise des valeurs monétaires (SLE, ARO, ALE) ; l'analyse qualitative utilise des appréciations comme élevé, moyen et faible. La plupart des organisations combinent les deux.",
          "Le cadre de gestion des risques du NIST (SP 800-37) compte sept étapes. L'autorisation est la décision de la direction d'accepter le risque résiduel, le risque qui subsiste après l'application des mesures. Une personne ayant l'autorité nécessaire doit l'accepter explicitement.",
          { stack: {
            title: 'Cadre de gestion des risques du NIST (SP 800-37)',
            items: [
              { badge: '1', name: 'Préparer (Prepare)', does: 'Définir le contexte, les rôles et la stratégie de risque avant tout travail sur le système.' },
              { badge: '2', name: 'Catégoriser (Categorize)', does: "Évaluer le système selon l'impact d'une perte de confidentialité, d'intégrité ou de disponibilité." },
              { badge: '3', name: 'Sélectionner (Select)', does: 'Choisir une base de mesures de sécurité et l\'adapter.' },
              { badge: '4', name: 'Mettre en œuvre (Implement)', does: 'Déployer les mesures et les documenter.' },
              { badge: '5', name: 'Évaluer (Assess)', does: 'Tester que les mesures fonctionnent comme prévu.' },
              { badge: '6', name: 'Autoriser (Authorize)', does: 'Un haut responsable accepte explicitement le risque résiduel.' },
              { badge: '7', name: 'Surveiller (Monitor)', does: 'Suivre en continu les mesures et le risque, et réévaluer en cas de changement.' },
            ],
          } },
          "La modélisation des menaces (threat modelling) révèle les défauts de conception avant leur réalisation. STRIDE, de Microsoft, couvre l'usurpation d'identité (Spoofing), l'altération (Tampering), la répudiation (Repudiation), la divulgation d'informations (Information disclosure), le déni de service (Denial of service) et l'élévation de privilèges (Elevation of privilege).",
        ],
      },
      {
        heading: 'Continuité',
        body: [
          "Un plan de continuité d'activité (business continuity plan, BCP) maintient les fonctions critiques de l'entreprise pendant une perturbation ; le plan de reprise après sinistre (disaster recovery plan, DRP) est le sous-ensemble axé sur l'informatique qui restaure les systèmes. Le temps d'arrêt maximal tolérable (maximum tolerable downtime, MTD) est la durée la plus longue pendant laquelle une fonction peut être interrompue avant des dommages inacceptables, et le RTO doit être inférieur ou égal au MTD.",
        ],
      },
      {
        heading: 'Droit et propriété intellectuelle',
        body: [
          "Un secret commercial est protégé en le gardant secret au moyen de mesures raisonnables (accords de confidentialité, contrôle d'accès) ; il n'y a aucun enregistrement, et la protection dure aussi longtemps qu'il reste secret. Un brevet d'utilité américain dure généralement 20 ans à compter du dépôt. Le droit d'auteur dure toute la vie de l'auteur plus 70 ans. Les marques peuvent être renouvelées indéfiniment tant qu'elles sont utilisées.",
        ],
      },
      {
        heading: 'Personnes, fournisseurs et normes',
        body: [
          "La séparation des tâches répartit les tâches critiques pour qu'aucune personne ne puisse commettre une fraude seule ; la collusion devient nécessaire. La rotation des postes et les congés obligatoires aident à détecter la fraude. Quand quelqu'un part, les RH et l'informatique agissent ensemble, en révoquant les accès au moment de l'annonce ou avant, et en récupérant les actifs.",
          "La gestion des risques liés à la chaîne d'approvisionnement évalue et surveille les fournisseurs, y compris leurs propres fournisseurs, au moyen de nomenclatures logicielles (SBOM), d'exigences de sécurité contractuelles et de clauses de droit d'audit. L'ISO/IEC 27001 spécifie les exigences d'un système de management de la sécurité de l'information (SMSI) ; l'ISO/IEC 27002 fournit les lignes directrices relatives aux mesures de sécurité.",
        ],
      },
      {
        heading: 'Traitements du risque et structure de gouvernance',
        body: [
          "Une fois un risque évalué, il reçoit l'un de quatre traitements : l'éviter en supprimant l'activité, le transférer par l'assurance ou l'externalisation, l'atténuer par des mesures de sécurité, ou l'accepter formellement avec un propriétaire et une date de révision. Le transfert ne transfère jamais la responsabilité ultime : si un fournisseur échoue, l'organisation conserve le risque, et c'est pourquoi les contrats, les niveaux de service et les clauses de droit d'audit comptent. L'appétit pour le risque est la quantité de risque que la direction est prête à prendre pour atteindre ses objectifs ; la tolérance au risque est la variation acceptable autour de cet appétit.",
          "La gouvernance transforme ces décisions en structure. La direction générale approuve les politiques et accepte le risque ; un comité de pilotage de la sécurité aligne la sécurité sur les priorités de l'entreprise dans tous les services ; le RSSI conseille et met en œuvre, mais ne détient pas le risque de l'entreprise. Les politiques énoncent l'intention obligatoire, les normes donnent les précisions, les procédures donnent les étapes et les lignes directrices recommandent. Quand un scénario demande qui décide, la réponse est presque toujours le propriétaire métier, pas l'équipe de sécurité.",
        ],
      },
    ],
    examples: [
      {
        title: 'Risque quantitatif : la mesure vaut-elle le coup ?',
        code: "Valeur de l'actif (AV)            500 000 $\nFacteur d'exposition (EF)         40 %\nSLE = AV x EF                     200 000 $\nARO (une fois tous les 4 ans)     0,25\nALE = SLE x ARO                   50 000 $ par an\n\nCoût de la mesure                 30 000 $ par an\nALE après la mesure               10 000 $ par an\nValeur = 50 000 - 10 000 - 30 000 = 10 000 $ par an  -> justifiée",
        explanation: "Une mesure vaut la peine d'être achetée quand la réduction de l'ALE dépasse son coût annuel. Présentez-la à la direction exactement en ces termes.",
      },
    ],
    cheatSheet: [
      ['Quantitatif ou qualitatif', 'Argent (ALE) ou élevé/moyen/faible'],
      ['Étapes du RMF du NIST', 'Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor'],
      ['Autoriser', 'La direction accepte le risque résiduel'],
      ['Risque résiduel', 'Ce qui subsiste après les mesures'],
      ['BCP ou DRP', "Fonctions de l'entreprise ou restauration informatique"],
      ['MTD', 'Temps d\'arrêt maximal tolérable ; RTO ≤ MTD'],
      ['Secret commercial', 'Protégé tant qu\'il reste secret'],
      ["Brevet / droit d'auteur", '20 ans à compter du dépôt / vie + 70'],
      ['Séparation des tâches', 'La fraude exige une collusion'],
      ['ISO 27001 / 27002', 'Exigences du SMSI / lignes directrices des mesures'],
      ['STRIDE', 'Spoofing, Tampering, Repudiation, Info disclosure, DoS, EoP'],
    ],
    further_reading: [
      { title: 'NIST SP 800-37, Risk Management Framework', url: 'https://csrc.nist.gov/pubs/sp/800/37/r2/final' },
      { title: 'NIST SP 800-30, Guide for Conducting Risk Assessments', url: 'https://csrc.nist.gov/pubs/sp/800/30/r1/final' },
      { title: 'NIST SP 800-39, Managing Information Security Risk', url: 'https://csrc.nist.gov/pubs/sp/800/39/final' },
    ],
  },
};
