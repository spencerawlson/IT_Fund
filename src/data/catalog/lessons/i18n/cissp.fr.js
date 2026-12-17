// Traduction fr-FR des leçons CISSP — source d'auteur uniquement (voir security.fr.js).
// Structure strictement parallèle à ../cissp.js.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
// Traduction fr-FR (français de France) des leçons CISSP traduites
// (cissp-mindset, cissp-d1, cissp-d1b à cissp-d8, cissp-cap-d1 à cissp-cap-d8 —
// les 19 leçons CISSP, file terminée le 2026-12-17). Structure strictement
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

  'cissp-d1b': {
    overview: [
      "Cette plongée approfondie prolonge le domaine 1 dans les mécanismes de gouvernance que l'examen affectionne : ce que contiennent réellement les plans de continuité d'activité et de reprise après sinistre, comment la reprise est testée, comment les mesures de sécurité sont classées, comment les politiques s'articulent et comment les personnes elles-mêmes sont contrôlées.",
      "Cette leçon couvre le contenu des plans BCP et DRP, l'analyse d'impact sur l'activité (business impact analysis, BIA), le RTO et le RPO, les types de tests de reprise, du contrôle de liste au test en parallèle, les types et catégories de mesures, la hiérarchie de la politique aux lignes directrices et les mesures de sécurité relatives au personnel.",
    ],
    learn: [
      {
        heading: 'Continuité : plans et analyse',
        body: [
          "Le plan de continuité d'activité (business continuity plan, BCP) maintient les fonctions critiques de l'entreprise pendant une perturbation ; le plan de reprise après sinistre (disaster recovery plan, DRP) restaure les systèmes informatiques. Le DRP est le sous-ensemble axé sur l'informatique de l'effort plus large de continuité, et le BCP appartient à l'entreprise, pas seulement à l'informatique.",
          "Un BCP contient l'analyse d'impact sur l'activité, les stratégies de reprise, les procédures d'activation du plan, les rôles et responsabilités, les plans de communication et la maintenance du plan. Un DRP contient les procédures de reprise des systèmes, les objectifs de RTO et de RPO, les étapes de sauvegarde et de restauration et les détails du site de secours.",
          "L'analyse d'impact sur l'activité identifie les fonctions critiques et leurs dépendances, le temps d'arrêt maximal tolérable (maximum tolerable downtime, MTD), les objectifs de RTO et de RPO ainsi que les impacts financiers et opérationnels d'une perturbation. La BIA détermine les priorités du BCP comme du DRP.",
          "Le RTO indique la rapidité avec laquelle une fonction doit être restaurée ; le RPO indique la perte de données tolérable. Le RTO doit tenir dans le temps d'arrêt maximal tolérable, et le RPO détermine la fréquence des sauvegardes.",
        ],
      },
      {
        heading: 'Tester la reprise',
        body: [
          "Du moins perturbant au plus perturbant : le contrôle de liste ou relecture, l'exercice structuré (tabletop) où l'équipe parcourt le plan étape par étape, la simulation où l'équipe s'entraîne dans un scénario fictif, le test en parallèle où les systèmes de reprise fonctionnent à côté de la production, et l'interruption complète où la production bascule réellement.",
          "Les exercices structurés sont peu coûteux et fondés sur la discussion, parfaits pour repérer les lacunes du plan. Les simulations ajoutent du réalisme sans toucher à la production. Les tests en parallèle valident le plan de près, mais exigent une capacité en double. L'interruption complète est la plus réaliste et la plus risquée ; on la pratique donc rarement et avec prudence.",
        ],
      },
      {
        heading: 'Mesures de sécurité : types et catégories',
        body: [
          "Les types de mesures décrivent leur intention : les mesures préventives empêchent les incidents (règles de pare-feu), les mesures détectives les repèrent en cours (IDS), les mesures correctives restaurent après coup (sauvegardes), les mesures dissuasives découragent l'attaquant (panneaux d'avertissement, politiques), les mesures de reprise restaurent les opérations (basculement) et les mesures compensatoires se substituent à la mesure principale quand celle-ci n'est pas réalisable.",
          "Les catégories de mesures décrivent où elles vivent : administratives (politiques, formation, procédures), techniques (pare-feu, chiffrement, authentification appliquée par les systèmes) et physiques (agents de sécurité, serrures, caméras). Une même mesure possède à la fois un type et une catégorie.",
          "Politiques, normes, procédures et lignes directrices forment une hiérarchie. La politique énonce une intention générale obligatoire et requiert l'approbation de la direction générale ; les normes donnent des précisions obligatoires ; les procédures sont des instructions étape par étape ; les lignes directrices sont recommandées, pas obligatoires.",
        ],
      },
      {
        heading: 'Sécurité du personnel',
        body: [
          "Les personnes sont à la fois un atout et un risque. La séparation des tâches répartit les tâches critiques pour que la fraude exige une collusion. Les congés obligatoires forcent quelqu'un d'autre à exercer les fonctions d'une personne, ce qui peut révéler une fraude ou des irrégularités. La rotation des postes réduit à la fois les occasions de fraude et les points de connaissance uniques.",
          "Ces mesures fonctionnent en ensemble : la séparation des tâches empêche la fraude unilatérale, les congés obligatoires détectent la fraude en cours et la rotation des postes limite le temps pendant lequel une personne occupe un poste sensible sans être observée.",
        ],
      },
      {
        heading: 'Sites de secours et évaluation des mesures',
        body: [
          "Les sites de reprise arbitrent entre coût et rapidité. Un site chaud (hot site) est prêt à prendre le relais immédiatement, avec des données et des systèmes en direct ; un site tiède (warm site) dispose du matériel et de la connectivité, mais les données doivent y être restaurées ; un site froid (cold site) n'est qu'un espace vide avec de l'électricité. Les accords de réciprocité, où deux organisations hébergent mutuellement leur reprise, sont peu coûteux mais fragiles : le partenaire peut être touché par le même sinistre. Le choix découle des chiffres de la BIA, pas seulement du budget.",
          "Le temps d'arrêt maximal tolérable est le budget de reprise tout entier : il égale l'objectif de temps de reprise (RTO) plus le temps de reprise du travail, le temps nécessaire après le retour des systèmes avant que les personnes puissent réellement retravailler. Les mesures elles-mêmes doivent être évaluées, pas seulement installées : vérifiez qu'une mesure est bien conçue et qu'elle fonctionne efficacement dans la durée, car une mesure qui existe sur le papier et échoue en pratique est pire qu'aucune mesure — elle crée une fausse confiance.",
        ],
      },
    ],
    examples: [
      {
        title: 'De la BIA aux objectifs de reprise',
        code: "Fonction         MTD      RTO      RPO      Stratégie\n---------------  -------  -------  -------  ------------------------------\nPrise de commande 8 h     4 h      15 min   Site tiède + envoi des journaux\nPaie             5 jours  2 jours  24 h     Restauration de la sauvegarde nocturne\nWiki intranet    14 jours 7 jours  1 semaine Reconstruction de la sauvegarde hebdomadaire",
        explanation: "La BIA fixe le MTD ; le RTO doit tenir à l'intérieur et le RPO détermine la fréquence des sauvegardes. La stratégie (et son coût) découle de ces chiffres, et non l'inverse.",
      },
    ],
    cheatSheet: [
      ['BCP ou DRP', "Les fonctions de l'entreprise continuent / les systèmes informatiques sont restaurés"],
      ['Contenu du BCP', 'BIA, stratégies, activation, rôles, communications, maintenance'],
      ['Contenu du DRP', 'Procédures de reprise, RTO/RPO, sauvegardes, site de secours'],
      ['La BIA identifie', 'Fonctions critiques, dépendances, MTD, RTO/RPO, impacts'],
      ['RTO / RPO', 'Rapidité de restauration / perte de données acceptable'],
      ['Ordre des tests', 'Liste de contrôle, exercice structuré, simulation, parallèle, interruption complète'],
      ['Types de mesures', 'Préventives, détectives, correctives, dissuasives, de reprise, compensatoires'],
      ['Catégories de mesures', 'Administratives, techniques, physiques'],
      ['Hiérarchie', 'Politique (intention) > norme (précisions) > procédure (étapes) > lignes directrices (recommandé)'],
      ['Congés obligatoires', 'Mesure détective contre la fraude'],
      ['Rotation des postes', "Moins d'occasions de fraude, aucun point de connaissance unique"],
    ],
    further_reading: [
      { title: 'NIST SP 800-34, Contingency Planning Guide', url: 'https://csrc.nist.gov/pubs/sp/800/34/r1/final' },
      { title: 'NIST SP 800-53, Security and Privacy Controls', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
      { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
    ],
  },

  'cissp-d2': {
    overview: [
      "Le domaine 2 (10 %) consiste à savoir quelles informations vous détenez, qui en est responsable, comment elles sont classées, combien de temps vous les conservez et comment vous les détruisez. Cela semble administratif, mais des données jamais inventoriées ou jamais détruites sont à l'origine de nombreuses violations.",
      "Cette leçon couvre l'inventaire des actifs, la classification et les rôles, la rémanence des données et l'assainissement des supports, la conservation, les rôles du RGPD et la pseudonymisation, la définition du périmètre et l'adaptation des référentiels de base, ainsi que la gestion des droits numériques (DRM).",
    ],
    learn: [
      {
        heading: 'Le connaître, le posséder, le classer',
        body: [
          "La première étape de la sécurité des actifs consiste à identifier et inventorier les actifs : vous ne pouvez pas protéger ce dont vous ignorez l'existence.",
          "Le propriétaire des données les classe et en porte la responsabilité ultime ; les dépositaires (custodians) mettent en œuvre les protections que le propriétaire prescrit. La classification du gouvernement américain, du niveau le plus élevé : Top Secret, Secret, Confidential, puis Unclassified. Les schémas commerciaux utilisent des niveaux comme confidentiel ou propriétaire, privé, sensible et public.",
          "Une politique de conservation ne garde les données que le temps nécessaire sur le plan légal et opérationnel. La surconservation accroît l'impact d'une violation et le coût de la découverte électronique (e-discovery).",
        ],
      },
      {
        heading: 'Assainissement des supports',
        body: [
          "La rémanence des données est le résidu laissé sur un support après la suppression, et c'est pourquoi l'assainissement compte. La norme NIST SP 800-88 définit trois niveaux : Clear (écrasement, adapté à une réutilisation à l'intérieur de l'organisation), Purge (techniques plus fortes qui déjouent la récupération en laboratoire, adapté à une réutilisation à l'extérieur) et Destroy (destruction physique).",
          "La démagnétisation ne fonctionne pas sur les SSD, car ils ne sont pas magnétiques. Utilisez l'effacement cryptographique, la commande d'effacement sécurisé du fabricant ou la destruction physique.",
        ],
      },
      {
        heading: 'Rôles et techniques de protection des données personnelles',
        body: [
          "Dans le RGPD, le responsable du traitement détermine les finalités et les moyens du traitement des données personnelles ; le sous-traitant agit pour le compte du responsable du traitement. Un fournisseur de cloud est généralement un sous-traitant.",
          "La pseudonymisation remplace les identifiants de sorte que les données ne puissent plus être reliées à une personne sans des informations supplémentaires conservées séparément. Les données pseudonymisées restent des données personnelles au sens du RGPD ; les données véritablement anonymisées n'en sont plus.",
        ],
      },
      {
        heading: 'Référentiels de base et DRM',
        body: [
          "La définition du périmètre (scoping) sélectionne, dans un référentiel de base standard comme le NIST SP 800-53, les mesures pertinentes pour un système ; l'adaptation (tailoring) les ajuste ensuite à l'environnement. La gestion des droits numériques (digital rights management, DRM) protège la façon dont le contenu est utilisé après sa diffusion, en contrôlant la copie, l'impression et le transfert.",
        ],
      },
      {
        heading: 'Manipulation, étiquetage et états des données',
        body: [
          "La classification n'est utile que si elle détermine la manipulation. L'étiquetage et le marquage rendent la classe visible sur les documents, les supports et les écrans, et les règles de manipulation suivent : les données restreintes sont chiffrées, soumises à un contrôle d'accès et jamais envoyées par e-mail hors de l'organisation ; les données internes restent à l'intérieur ; les données publiques ont surtout besoin d'intégrité, pour que personne ne puisse les modifier à l'insu de tous. Les règles doivent être écrites, enseignées et appliquées — un schéma de classification que personne ne suit n'est que de la décoration.",
          "La protection change selon l'état des données. Les données au repos sont protégées par le chiffrement et le contrôle d'accès ; les données en transit, par TLS et les VPN ; les données en cours d'utilisation sont les plus difficiles, car elles doivent être déchiffrées pour être traitées — d'où l'importance du contrôle d'accès, des protections mémoire et de l'exécution de confiance. La tokenisation remplace les valeurs sensibles par des jetons conservés dans un coffre, de sorte qu'une base de données volée ne livre rien d'utilisable ; le masquage cache une partie d'une valeur, par exemple en n'affichant que les quatre derniers chiffres d'un numéro de carte, pour l'affichage et les tests.",
        ],
      },
    ],
    examples: [
      {
        title: 'Tableau de classification et de manipulation des données',
        code: "Classe        Exemple               Stockage          Transmission      Élimination\n------------  --------------------  ----------------  ----------------  -----------------\nRestreint     Données de carte, santé Chiffré, MFA    TLS + blocage DLP Purge ou destruction\nConfidentiel  Contrats, salaires    Chiffré           TLS               Purge\nInterne       Politiques, organigramme Contrôle d'accès Tout canal interne Clear\nPublic        Site marketing        Tout              Tout              Aucune",
        explanation: "Le propriétaire des données attribue la classe ; le dépositaire applique les règles de manipulation. Une classification sans règles de manipulation ne change rien.",
      },
    ],
    cheatSheet: [
      ['Première étape', 'Identifier et inventorier les actifs'],
      ['Propriétaire ou dépositaire', 'Classe et porte la responsabilité / met en œuvre'],
      ['Classification américaine', 'Top Secret > Secret > Confidential > Unclassified'],
      ['Rémanence des données', 'Données résiduelles après suppression'],
      ['NIST 800-88', 'Clear, Purge, Destroy'],
      ['SSD', "Pas de démagnétisation : effacement cryptographique, effacement sécurisé, destruction"],
      ['Conservation', 'Uniquement le temps nécessaire'],
      ['Responsable ou sous-traitant', 'Décide de la finalité / agit pour le compte'],
      ['Pseudonymisé', "Reste une donnée personnelle (anonymisé, non)"],
      ['Périmètre / adaptation', 'Sélectionner les mesures pertinentes / les ajuster'],
      ['DRM', "Contrôle l'utilisation après diffusion"],
    ],
    further_reading: [
      { title: 'NIST SP 800-88, Media Sanitization', url: 'https://csrc.nist.gov/pubs/sp/800/88/r1/final' },
      { title: 'Texte intégral du RGPD', url: 'https://gdpr-info.eu/' },
      { title: 'Aperçu du droit européen de la protection des données', url: 'https://commission.europa.eu/law/law-topic/data-protection_en' },
    ],
  },

  'cissp-d2b': {
    overview: [
      "Cette plongée approfondie prolonge le domaine 2 au-delà de la classification et de l'assainissement, sur toute la vie des données : les phases du cycle de vie que la protection doit suivre, les rôles qui gouvernent les données, la durée de conservation et le moment où la destruction doit s'arrêter, le fonctionnement de la prévention des pertes de données sur le réseau, le poste et le cloud, et les mesures qui protègent les données dans les environnements cloud.",
      "Cette leçon couvre les six phases du cycle de vie des données, propriétaire, intendant (steward) et dépositaire, les durées de conservation et les obligations de conservation légale (legal holds), la DLP réseau, poste et cloud, la souveraineté et la résidence des données, ainsi que les mesures de protection des données dans le cloud.",
    ],
    learn: [
      {
        heading: 'Le cycle de vie des données et ses rôles',
        body: [
          "La protection doit suivre les données à chaque phase de leur cycle de vie : la plupart des violations exploitent les phases de partage et d'archivage, pas la base de données elle-même.",
          { stack: {
            title: 'Le cycle de vie des données',
            items: [
              { badge: '1', name: 'Créer (Create)', does: 'Les données sont générées ou capturées. Classez-les dès ici.' },
              { badge: '2', name: 'Stocker (Store)', does: "Elles sont versées au stockage. Chiffrez-les et contrôlez l'accès." },
              { badge: '3', name: 'Utiliser (Use)', does: 'Elles sont consultées ou traitées. Appliquez le moindre privilège et journalisez les accès.' },
              { badge: '4', name: 'Partager (Share)', does: "Elles sont mises à la disposition d'autres personnes. Appliquez la DLP et un transfert sécurisé." },
              { badge: '5', name: 'Archiver (Archive)', does: 'Elles passent en stockage à long terme. Suivez les règles de conservation.' },
              { badge: '6', name: 'Détruire (Destroy)', does: 'Elles sont supprimées définitivement. Assainissez ou détruisez les clés (crypto-shredding).' },
            ],
          } },
          "Le propriétaire des données en porte la responsabilité ultime et les classe. L'intendant des données (data steward) gère au quotidien leur qualité et leur manipulation selon la politique du propriétaire. Le dépositaire (custodian) entretient les systèmes qui stockent et traitent les données. Le propriétaire décide, l'intendant supervise la manipulation, le dépositaire exploite.",
          "Les exigences de manipulation augmentent avec la classification : les classifications élevées exigent marquage, chiffrement et contrôle d'accès strict, tandis que les données publiques ont surtout besoin d'intégrité. Les règles doivent être écrites, enseignées et appliquées, sinon elles n'existent pas.",
        ],
      },
      {
        heading: 'Conservation et obligations de conservation légale',
        body: [
          "Une durée de conservation est fixée par les exigences légales et réglementaires ainsi que par le besoin de l'entreprise, en retenant la plus longue des deux, et sa justification doit être documentée. La surconservation gonfle l'impact des violations et les coûts de découverte électronique ; la sous-conservation expose à la non-conformité.",
          "Une obligation de conservation légale (legal hold, ou litigation hold) suspend la destruction normale afin de préserver les données pertinentes pour un litige. Détruire des données sous le coup d'une telle obligation peut être qualifié de destruction de preuves (spoliation). Les obligations et les calendriers de conservation s'étendent aux sauvegardes et aux archives, pas seulement aux données en production.",
        ],
      },
      {
        heading: 'Prévention des pertes de données',
        body: [
          "La DLP réseau inspecte les données en mouvement aux points de sortie, comme les e-mails, les téléversements web et les transferts de fichiers. La DLP sur le poste contrôle les clés USB, l'impression, le presse-papiers et le stockage local des appareils, fermant la voie d'exfiltration par support amovible (« sneakernet »). La DLP cloud, souvent fournie par un CASB, analyse les téléversements, les liens de partage et les applications collaboratives SaaS.",
          "En cas de violation de politique, la DLP peut bloquer, mettre en quarantaine, chiffrer ou alerter. Les nouveaux déploiements devraient commencer en mode surveillance et alerte avant d'imposer des blocages, afin de ne pas casser les flux de travail légitimes dès le premier jour.",
        ],
      },
      {
        heading: 'Les données dans le cloud',
        body: [
          "C'est le client, et non le fournisseur, qui possède les données d'une application SaaS ; les contrats devraient énoncer explicitement la propriété, la restitution et la suppression. En IaaS, le client possède les données et les couches du système d'exploitation, tandis que le fournisseur possède l'hyperviseur et tout ce qui est en dessous ; les clés gérées par le client (BYOK), le chiffrement du stockage et les points de terminaison privés sont donc des mesures que le client doit appliquer lui-même.",
          "La souveraineté des données signifie que les données sont soumises aux lois du pays où elles sont stockées ou traitées, ce qui détermine le choix de la région cloud pour les données réglementées. La résidence des données ne concerne que le lieu de stockage ; on peut respecter la résidence et échouer sur la souveraineté.",
          "Les outils de découverte et de classification des données analysent automatiquement les magasins de données pour trouver et étiqueter les données sensibles, comme les données personnelles ou les numéros de carte. Vous ne pouvez pas appliquer de règles de manipulation à des données que vous n'avez pas trouvées ; c'est pourquoi la découverte précède l'application.",
        ],
      },
      {
        heading: 'Minimisation et droits de la personne concernée',
        body: [
          "Ne collectez que les données dont vous avez besoin, ne les gardez que le temps nécessaire et n'y donnez accès qu'à ceux qui en ont besoin. La minimisation des données est à la fois un principe de protection de la vie privée et une mesure de sécurité : des données jamais collectées ne peuvent pas fuiter, et des données supprimées à temps ne peuvent pas être volées. Chaque champ, chaque copie et chaque année de conservation supplémentaires sont un risque porté sans bénéfice.",
          "Le droit de la protection des données donne aux personnes des droits sur leurs données, et l'examen attend que vous en connaissiez la forme. Dans le RGPD, une personne concernée peut demander l'accès à ses données, la rectification des erreurs, l'effacement et la portabilité vers un autre fournisseur. L'effacement doit atteindre les sauvegardes et les archives dans la mesure du possible — « nous avons supprimé l'enregistrement en production » n'est pas une réponse complète quand les mêmes données se trouvent dans la sauvegarde du mois dernier. Quand une demande arrive, la première étape consiste à vérifier l'identité du demandeur avant de divulguer quoi que ce soit.",
        ],
      },
    ],
    examples: [
      {
        title: 'Assainir les supports selon le NIST SP 800-88',
        code: "Support                    Quitte l'organisation ?  Méthode\n-------------------------  -----------------------  --------------------------------\nDisque dur, réutilisé en interne  Non               Clear  (écrasement unique)\nDisque dur, vendu à un recycleur  Oui               Purge  (ATA Secure Erase) ou destruction\nSSD, toute réutilisation          L'un ou l'autre   Purge  (effacement cryptographique / commande sanitize)\nSSD, fin de vie                   Oui               Destroy (déchiquetage), avec certificat",
        explanation: "La méthode dépend de la destination du support et de la classification des données. La démagnétisation ne fait rien aux SSD.",
      },
    ],
    cheatSheet: [
      ['Cycle de vie', 'Créer, stocker, utiliser, partager, archiver, détruire'],
      ['Propriétaire / intendant / dépositaire', 'Responsabilité ultime, classe / gère la manipulation / entretient les systèmes'],
      ['Manipulation', "Augmente avec la classification ; doit être écrite et appliquée"],
      ['Durée de conservation', "Exigence légale et besoin de l'entreprise, la plus longue des deux"],
      ['Conservation légale', 'Suspend la destruction pour un litige ; couvre les sauvegardes'],
      ['DLP réseau', 'Données en mouvement aux points de sortie'],
      ['DLP poste', 'USB, impression, presse-papiers, stockage local'],
      ['DLP cloud', 'CASB analysant téléversements et partages'],
      ['Actions DLP', 'Bloquer, mettre en quarantaine, chiffrer, alerter'],
      ['Propriété en SaaS', 'Le client possède les données'],
      ['Souveraineté / résidence', "Quelles lois s'appliquent / où les données sont stockées"],
      ['Mesures IaaS', 'BYOK, chiffrement du stockage, points de terminaison privés'],
      ["Découverte d'abord", "Trouver et étiqueter avant d'appliquer les règles"],
    ],
    further_reading: [
      { title: 'Microsoft Purview, prévention des pertes de données', url: 'https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp' },
      { title: 'NIST SP 800-60, Mapping Information Types to Security Categories', url: 'https://csrc.nist.gov/pubs/sp/800/60/v1/r1/final' },
      { title: 'Normes PCI DSS', url: 'https://www.pcisecuritystandards.org/standards/pci-dss/' },
    ],
  },

  'cissp-d3': {
    overview: [
      "Le domaine 3 (13 %) couvre la façon dont les systèmes sécurisés sont conçus et construits, des modèles de sécurité formels aux racines de confiance matérielles, en passant par les choix de cryptographie et la protection physique des installations.",
      "Cette leçon couvre les modèles de sécurité classiques, la base de calcul de confiance et le moniteur de référence, les TPM, les Critères communs, les principes de conception sécurisée, les attaques par canal auxiliaire, ECC contre RSA et la sécurité physique, y compris l'extinction d'incendie et le CPTED.",
    ],
    learn: [
      {
        heading: 'Modèles de sécurité',
        body: [
          "Bell-LaPadula impose la confidentialité : pas de lecture vers le haut (no read up — vous ne pouvez pas lire au-dessus de votre habilitation) et pas d'écriture vers le bas (no write down — vous ne pouvez pas faire fuiter en écrivant à un niveau inférieur). Il modélise la classification militaire.",
          "Biba impose l'intégrité et est l'inverse : pas de lecture vers le bas (ne faites pas confiance à des données moins fiables) et pas d'écriture vers le haut (ne contaminez pas des données plus dignes de confiance). Clark-Wilson impose l'intégrité par des transactions bien formées et la séparation des tâches : les utilisateurs n'atteignent les données qu'à travers des programmes, le triplet d'accès sujet, programme et objet.",
          "Brewer-Nash, le modèle de la muraille de Chine (Chinese Wall), empêche les conflits d'intérêts : l'accès change dynamiquement selon ce à quoi vous avez déjà accédé, de sorte qu'un consultant qui a vu les données de la banque A ne peut pas ensuite voir celles de sa concurrente, la banque B.",
        ],
      },
      {
        heading: 'Systèmes de confiance',
        body: [
          "La base de calcul de confiance (trusted computing base, TCB) regroupe tout le matériel, le micrologiciel et les logiciels qui appliquent la politique de sécurité. Le moniteur de référence est le concept qui médiatise chaque accès ; il doit être inviolable, toujours invoqué et assez petit pour être vérifié.",
          "Un TPM (Trusted Platform Module) fournit une racine de confiance matérielle pour les clés, le démarrage mesuré et l'attestation ; BitLocker l'utilise pour sceller les clés de chiffrement de disque. Les Critères communs (Common Criteria) sont le cadre international d'évaluation des produits de sécurité, avec des niveaux d'assurance EAL1 à EAL7 et des profils de protection définissant les exigences.",
        ],
      },
      {
        heading: 'Principes de conception et attaques',
        body: [
          "Les principes de conception sécurisée comprennent l'échec en sécurité (fail securely — revenir par défaut à un état sûr en cas de panne), les réglages par défaut sécurisés, le moindre privilège, la confiance zéro (zero trust) et la protection de la vie privée dès la conception (privacy by design).",
          "Une attaque par canal auxiliaire extrait des secrets de la temporisation, de la consommation électrique ou des émissions, plutôt que de casser l'algorithme. Spectre et Meltdown ont exploité l'exécution spéculative des processeurs.",
          "La cryptographie sur courbes elliptiques offre une force égale avec des clés beaucoup plus courtes que RSA : une clé ECC de 256 bits est à peu près aussi forte qu'une clé RSA de 3 072 bits.",
        ],
      },
      {
        heading: 'Sécurité physique',
        body: [
          "Pour les centres de données, on préfère l'extinction par agent propre (comme le FM-200) ou les gicleurs à préaction. Un système à préaction ne remplit ses tuyaux qu'après la détection, ce qui réduit les dégâts d'eau accidentels.",
          "Le CPTED (Crime Prevention Through Environmental Design, prévention du crime par l'aménagement de l'environnement) utilise l'éclairage, les lignes de vue et l'aménagement paysager pour dissuader le crime avant même qu'une serrure ou un agent soit nécessaire.",
        ],
      },
      {
        heading: 'Gestion des clés et racine de confiance matérielle',
        body: [
          "La cryptographie échoue bien plus souvent dans la gestion des clés que dans les mathématiques. Le cycle de vie d'une clé comprend la génération, la distribution, le stockage, la rotation, la sauvegarde et la destruction : générez-la avec une source aléatoire appropriée et une longueur suffisante, distribuez-la sans l'exposer, stockez-la séparément des données qu'elle protège, faites-la tourner selon le calendrier et immédiatement en cas de compromission, et détruisez-la de façon sécurisée à sa retraite. Ne codez jamais une clé en dur dans le code source, et ne laissez jamais une seule personne détenir à la fois les données et leur clé.",
          "Le matériel donne aux clés un foyer que le logiciel ne peut pas copier. Un module de sécurité matériel (hardware security module, HSM) est un matériel dédié qui génère et stocke les clés et effectue les opérations sans que la clé quitte jamais l'appareil ; un service de gestion de clés offre la même discipline comme service cloud géré. Les modules validés portent une validation FIPS 140-3, l'assurance que l'examen recherche. Le démarrage sécurisé et le démarrage mesuré étendent la même idée à la machine elle-même : chaque étape vérifie la suivante avant de lui passer le contrôle, et le TPM enregistre les mesures afin qu'un système modifié puisse être détecté et refusé.",
        ],
      },
    ],
    examples: [
      {
        title: 'Bell-LaPadula contre Biba',
        code: "Habilitation du sujet : SECRET\n\nBell-LaPadula (confidentialité)\n  lire  TOP SECRET   -> refusé   (pas de lecture vers le haut)\n  écrire CONFIDENTIAL -> refusé   (pas d'écriture vers le bas)\n\nBiba (intégrité), intégrité du sujet : MOYENNE\n  lire  BAS          -> refusé   (pas de lecture vers le bas)\n  écrire HAUT        -> refusé   (pas d'écriture vers le haut)",
        explanation: "Les deux modèles sont des images en miroir : Bell-LaPadula empêche les secrets de fuiter vers le bas ; Biba empêche les données non fiables de contaminer les données de confiance.",
      },
    ],
    cheatSheet: [
      ['Bell-LaPadula', "Confidentialité : pas de lecture vers le haut, pas d'écriture vers le bas"],
      ['Biba', "Intégrité : pas de lecture vers le bas, pas d'écriture vers le haut"],
      ['Clark-Wilson', "Transactions bien formées ; triplet d'accès"],
      ['Brewer-Nash', "Muraille de Chine : conflits d'intérêts"],
      ['TCB / moniteur de référence', "Tous les composants d'application / médiatise chaque accès"],
      ['TPM', 'Racine de confiance matérielle, démarrage mesuré'],
      ['Critères communs', 'EAL1 à 7, profils de protection'],
      ['Échec en sécurité', 'Revenir par défaut à un état sûr'],
      ['Canal auxiliaire', 'Temporisation, consommation, émissions (Spectre, Meltdown)'],
      ['ECC contre RSA', 'ECC 256 bits ≈ RSA 3 072 bits'],
      ["Incendie en centre de données", 'Agent propre (FM-200) ou préaction'],
      ['CPTED', "L'aménagement de l'environnement dissuade le crime"],
    ],
    further_reading: [
      { title: 'Portail des Critères communs', url: 'https://www.commoncriteriaportal.org/' },
      { title: 'Résumé du Trusted Platform Module (TCG)', url: 'https://trustedcomputinggroup.org/resource/trusted-platform-module-tpm-summary/' },
      { title: 'FIPS 140-3, Cryptographic Module Validation', url: 'https://csrc.nist.gov/pubs/fips/140-3/final' },
    ],
  },

  'cissp-d4': {
    overview: [
      "Le domaine 4 (13 %) est l'architecture réseau sécurisée : protéger les données pendant qu'elles circulent, isoler ce qui ne devrait pas communiquer et donner aux utilisateurs accès à exactement ce dont ils ont besoin sans faire confiance au réseau lui-même.",
      "Cette leçon couvre les modes et protocoles IPsec, TLS et DNSSEC, 802.1X avec EAP-TLS, la segmentation et la microsegmentation, le ZTNA, les hôtes bastions, les réseaux convergents, les CDN et le risque lié à l'IoT.",
    ],
    learn: [
      {
        heading: 'Protéger les données en transit',
        body: [
          "IPsec fonctionne à la couche 3. AH (Authentication Header) ne fournit que l'intégrité et l'authentification ; ESP (Encapsulating Security Payload) ajoute la confidentialité, et c'est ce que la plupart des VPN utilisent. Le mode transport protège la charge utile entre deux hôtes ; le mode tunnel encapsule le paquet d'origine tout entier, ce qu'utilisent les VPN site à site. TLS se place habituellement entre les couches 4 et 6, selon le modèle.",
          "DNSSEC signe les réponses DNS, fournissant intégrité et authenticité mais pas de confidentialité ; DNS over HTTPS (DoH) et DNS over TLS (DoT) ajoutent le chiffrement.",
        ],
      },
      {
        heading: "Contrôler l'accès au réseau",
        body: [
          "EAP-TLS, la méthode 802.1X courante la plus forte, exige des certificats à la fois sur le client et sur le serveur. PEAP n'exige qu'un certificat serveur et protège un échange de mot de passe à l'intérieur d'un tunnel TLS.",
          "L'accès réseau à confiance zéro (Zero Trust Network Access, ZTNA) remplace l'accès VPN large par un accès par application, conscient de l'identité : les utilisateurs atteignent des applications précises et n'arrivent jamais « sur le réseau ». Un hôte bastion ou hôte de rebond (jump host) est un point d'entrée unique, durci et surveillé, vers une zone sécurisée, de plus en plus remplacé par les courtiers ZTNA.",
        ],
      },
      {
        heading: "Limiter le rayon d'impact",
        body: [
          "La segmentation du réseau limite surtout le rayon d'impact et les déplacements latéraux, et c'est aussi une technique de réduction du périmètre PCI DSS. La microsegmentation applique des politiques fines à des charges de travail individuelles, un élément de base de la confiance zéro.",
          "Les appareils IoT sont souvent faibles et rarement corrigés, ce qui en fait des points de pivot idéaux. Placez-les sur des segments isolés avec des règles de sortie strictes.",
        ],
      },
      {
        heading: 'Réseaux convergents et CDN',
        body: [
          "Les réseaux convergents transportent le stockage (FCoE, iSCSI), la voix (VoIP) et d'autres trafics sur IP et Ethernet standard. C'est pratique, mais cela élargit la surface d'attaque de ces services, qui fonctionnaient autrefois sur des supports séparés.",
          "Un CDN absorbe les attaques DDoS et protège les serveurs d'origine, et il est souvent combiné à un WAF en périphérie.",
        ],
      },
      {
        heading: 'Sans fil, VPN et protocoles à retirer',
        body: [
          "La sécurité sans fil a dépassé les mots de passe partagés. WPA3 remplace l'échange de clé prépartagée de WPA2 par l'authentification simultanée d'égaux (Simultaneous Authentication of Equals), donnant à chaque session une confidentialité persistante (forward secrecy) : capturer une session n'expose pas les autres ; les déploiements d'entreprise utilisent encore WPA2 ou WPA3 avec 802.1X et EAP-TLS pour des certificats par utilisateur. WEP et WPA sont cassés et les réseaux ouverts n'offrent aucune protection — l'examen considère comme fausse toute réponse qui s'appuie sur eux.",
          "L'accès à distance est une décision de confiance, pas seulement un tunnel. Un VPN étend le réseau jusqu'à l'utilisateur distant, et c'est pourquoi le tunnel partagé (split tunnelling) est risqué : le trafic qui contourne le tunnel contourne aussi l'inspection. L'accès à confiance zéro vérifie l'identité et la posture de l'appareil pour chaque application au lieu de faire confiance au réseau. Et certains protocoles devraient simplement être retirés plutôt que protégés : Telnet, FTP et SNMPv1 envoient les identifiants en clair, alors remplacez-les par SSH, SFTP et SNMPv3 au lieu de surveiller une faiblesse que vous auriez pu éliminer.",
        ],
      },
    ],
    examples: [
      {
        title: 'Paquet IPsec en mode tunnel',
        code: "Original :  [En-tête IP 10.1.1.5 -> 10.2.2.9][TCP][données]\n\nESP mode tunnel :\n[Nouvel IP 203.0.113.1 -> 198.51.100.7][En-tête ESP][ IP 10.1.1.5 -> 10.2.2.9 | TCP | données ][Remorque ESP][ICV]\n                                             \\_____________ chiffré _____________/",
        explanation: "Le mode tunnel enveloppe et chiffre le paquet d'origine tout entier, cachant les adresses internes entre les passerelles ; le mode transport ne chiffre que la charge utile.",
      },
    ],
    cheatSheet: [
      ['Couche IPsec', 'Couche 3'],
      ['AH ou ESP', 'Intégrité/authentification seulement ou confidentialité en plus'],
      ['Transport ou tunnel', 'Charge utile seulement ou paquet entier (site à site)'],
      ['DNSSEC', 'Intégrité et authenticité, pas de confidentialité'],
      ['DoH / DoT', 'DNS chiffré'],
      ['EAP-TLS', 'Certificats client et serveur'],
      ['PEAP', 'Certificat serveur seulement'],
      ['ZTNA', "Accès par application, conscient de l'identité, au lieu du VPN"],
      ['Segmentation', "Limite le rayon d'impact ; périmètre PCI"],
      ['Microsegmentation', 'Politique par charge de travail'],
      ['IoT', 'Isoler, sortie stricte'],
      ['CDN', "Absorbe les DDoS, protège l'origine"],
    ],
    further_reading: [
      { title: 'RFC 4301, Security Architecture for the Internet Protocol', url: 'https://www.rfc-editor.org/rfc/rfc4301' },
      { title: 'RFC 8446, The Transport Layer Security Protocol', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
      { title: 'NIST SP 800-77, Guide to IPsec VPNs', url: 'https://csrc.nist.gov/pubs/sp/800/77/r1/final' },
    ],
  },

  'cissp-d5': {
    overview: [
      "Le domaine 5 (13 %) est la gestion des identités et des accès : s'assurer que les bonnes personnes, et elles seules, atteignent les bonnes ressources, et que tout ce qu'elles font leur est attribuable.",
      "Cette leçon couvre la séquence du contrôle d'accès, les taux d'erreur biométriques, Kerberos, la fédération, l'accès juste-à-temps, les revues d'accès, les recommandations modernes sur les mots de passe, la gestion des sessions et l'accès conditionnel.",
    ],
    learn: [
      {
        heading: "La séquence du contrôle d'accès",
        body: [
          "Identification (revendiquer une identité), authentification (la prouver), autorisation (recevoir des permissions) et traçabilité (accountability — les actions sont journalisées et attribuables). La traçabilité dépend d'identités uniques ; les comptes partagés la brisent.",
        ],
      },
      {
        heading: 'Biométrie',
        body: [
          "Une erreur de type I est un faux rejet : un utilisateur légitime est refusé. Une erreur de type II est une fausse acceptation : un imposteur entre, l'échec de sécurité le plus grave. Resserrer un système échange l'une contre l'autre. Le taux d'erreur croisé (crossover error rate, CER) est le point où les deux taux sont égaux, et un CER plus bas signifie un système plus précis.",
        ],
      },
      {
        heading: 'Kerberos et fédération',
        body: [
          "Kerberos repose sur un tiers de confiance, le centre de distribution de clés (Key Distribution Center, KDC), qui contient le service d'authentification (Authentication Service) et le service d'octroi de tickets (Ticket-Granting Service). Ses principales faiblesses sont que le KDC est un point de défaillance unique et qu'il exige une heure synchronisée : un décalage d'horloge de plus de cinq minutes (le réglage par défaut) brise l'authentification.",
          "L'identité fédérée consiste à faire confiance à des identités émises par le fournisseur d'identité d'une autre organisation, mise en œuvre avec SAML, OIDC ou WS-Federation.",
        ],
      },
      {
        heading: 'Garder les accès à la bonne taille',
        body: [
          "L'accès juste-à-temps (just-in-time) n'accorde des droits élevés que lorsqu'ils sont nécessaires, pour une durée limitée, éliminant les privilèges permanents. Les revues d'accès périodiques, où les managers recertifient les accès de leur équipe, éliminent l'accumulation de privilèges et les comptes orphelins.",
          "Le NIST SP 800-63B privilégie la longueur des mots de passe, le filtrage des nouveaux mots de passe contre les listes de mots de passe compromis et l'absence de rotation périodique forcée : ne changez un mot de passe que sur preuve de compromission.",
          "La gestion des sessions exige des délais d'expiration, des jetons sécurisés et imprévisibles, une réauthentification pour les actions sensibles et une invalidation à la déconnexion et au changement de mot de passe. L'accès fondé sur le risque (conditionnel) ajuste les exigences selon le contexte, comme l'appareil, le lieu et le score de risque, par exemple en exigeant la MFA depuis les appareils inconnus et en bloquant les déplacements impossibles.",
        ],
      },
      {
        heading: "Provisionnement, rôles et authentificateur moderne",
        body: [
          "L'identité est un cycle de vie, et la plupart des échecs surviennent au milieu. Le provisionnement devrait suivre automatiquement les événements des RH : un nouvel employé reçoit l'accès dont son rôle a besoin, un transfert déclenche une revue des anciennes permissions et un départ déclenche un retrait immédiat. Les écarts ont des noms que l'examen utilise : l'accumulation de privilèges (privilege creep) est l'accès accumulé au fil des changements de rôle, et les comptes orphelins sont des comptes dont le propriétaire est parti mais dont l'accès demeure.",
          "Les modèles d'autorisation répondent différemment à la même question. Le contrôle d'accès fondé sur les rôles accorde des permissions à des rôles construits à partir des fonctions ; le contrôle d'accès fondé sur les attributs décide à partir des attributs du sujet, de la ressource et de l'environnement, comme le service, l'habilitation et l'heure ; le contrôle d'accès fondé sur des règles applique des règles fixées par une autorité, comme les étiquettes du contrôle d'accès obligatoire. L'examen les oppose directement ; sachez donc lequel convient à un scénario plutôt que lequel semble le plus moderne.",
          "La force de l'authentification tient au facteur, pas au nombre. Un mot de passe plus un code SMS font deux facteurs, mais les codes SMS peuvent être interceptés et détournés par échange de carte SIM ; c'est donc le deuxième facteur le plus faible. L'authentification résistante à l'hameçonnage utilise des clés de sécurité FIDO2 et des clés d'accès (passkeys), où la clé privée ne quitte jamais l'appareil et où le défi signé ne peut pas être rejoué sur un faux site. Préférez le facteur qui survit à l'attaque décrite dans le scénario.",
        ],
      },
    ],
    examples: [
      {
        title: "Taux d'erreur biométriques",
        code: "Seuil   FRR (type I)   FAR (type II)\n-----   ------------   -------------\nBas     1 %            8 %\nMoyen   3 %            3 %   <- taux d'erreur croisé (CER)\nÉlevé   9 %            0,5 %",
        explanation: "Augmenter la sensibilité échange les fausses acceptations contre des faux rejets. Le CER compare les systèmes ; un CER plus bas signifie un appareil plus précis. Pour la porte d'un centre de données, réglez vers un FAR bas.",
      },
    ],
    cheatSheet: [
      ['Séquence', 'Identifier, authentifier, autoriser, tracer'],
      ['Erreur de type I', 'Faux rejet'],
      ['Erreur de type II', 'Fausse acceptation (pire)'],
      ['CER', "FRR = FAR ; plus bas, c'est mieux"],
      ['KDC Kerberos', 'AS + TGS ; point de défaillance unique'],
      ["Décalage d'horloge", '> 5 minutes brise Kerberos'],
      ['Fédération', "Faire confiance à un autre IdP : SAML, OIDC, WS-Fed"],
      ['Accès juste-à-temps', 'Élévation temporaire, aucun privilège permanent'],
      ["Revues d'accès", 'Éliminent accumulation et orphelins'],
      ['NIST 800-63B', 'Longueur, filtrage des compromissions, pas de rotation forcée'],
      ['Accès conditionnel', "L'appareil, le lieu et le risque décident des exigences"],
    ],
    further_reading: [
      { title: 'NIST SP 800-63B, Digital Identity Guidelines: Authentication', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html' },
      { title: "Clés d'accès (Google Identity)", url: 'https://developers.google.com/identity/passkeys' },
      { title: "Aperçu de l'authentification Kerberos (Microsoft)", url: 'https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview' },
    ],
  },
  'cissp-d6': {
    "overview": [
      "Le domaine 6 (12 %) demande comment vous savez que vos mesures de sécurité fonctionnent réellement. L'évaluation et les tests vont des analyses automatisées aux audits indépendants, et leurs résultats doivent parvenir à la direction dans des termes que l'entreprise comprend.",
      "Cette leçon couvre les évaluations de vulnérabilités par rapport aux tests d'intrusion, les types d'audit et les rapports SOC, les techniques de surveillance et de test, la simulation de brèches et d'attaques, les indicateurs de sécurité et la protection des journaux d'audit."
    ],
    "learn": [
      {
        "heading": "Évaluations et audits",
        "body": [
          "Une évaluation de vulnérabilités trouve et classe les faiblesses ; un test d'intrusion les exploite activement pour prouver leur impact. Les deux exigent une autorisation.",
          "Les audits internes sont réalisés par le personnel de l'organisation ; les audits externes sont réalisés pour des parties externes, comme des régulateurs ou des clients ; les audits par un tiers sont réalisés par un cabinet indépendant et offrent le plus haut degré d'indépendance.",
          "Les rapports SOC 1 couvrent les contrôles pertinents pour l'information financière. Les rapports SOC 2 couvrent en détail la sécurité et les autres critères des services de confiance (Trust Services Criteria), pour une diffusion restreinte. SOC 3 est un résumé public."
        ]
      },
      {
        "heading": "Techniques de test",
        "body": [
          "La surveillance par transactions synthétiques exécute une activité utilisateur simulée et scénarisée pour tester la disponibilité et les performances ; la surveillance des utilisateurs réels (real user monitoring, RUM) observe les utilisateurs réels. Les tests par injection de fautes (fuzz testing) envoient des entrées mal formées ou aléatoires pour provoquer des plantages : le fuzzing par mutation modifie des entrées valides, le fuzzing par génération construit des entrées à partir d'une spécification. Les tests de cas d'abus (misuse case testing) examinent comment un attaquant pourrait détourner des fonctionnalités légitimes.",
          "La couverture de code mesure la part du code que les tests ont exercée ; les tests d'interface vérifient les interactions entre composants, y compris les API, les interfaces utilisateur et les interfaces physiques. Un test de régression confirme qu'un changement n'a pas brisé les fonctionnalités existantes ; automatisez-le dans l'intégration continue (CI).",
          "La simulation de brèches et d'attaques (breach and attack simulation, BAS) émule les attaques en continu et en sécurité pour valider que les mesures fonctionnent, en complément des tests d'intrusion périodiques."
        ]
      },
      {
        "heading": "Indicateurs et preuves",
        "body": [
          "Les KPI (indicateurs clés de performance) rendent compte des résultats passés ; les KRI (indicateurs clés de risque) alertent tôt sur la montée du risque. Présentez les deux à la direction en termes métier.",
          "Protégez les journaux d'audit, car les attaquants les modifient ou les suppriment pour dissimuler leur activité. Centralisez-les, restreignez leur accès et utilisez un stockage en écriture unique ou des contrôles d'intégrité."
        ]
      },
      {
        "heading": "Gestion des vulnérabilités et piste d'audit",
        "body": [
          "L'analyse est un programme, pas un événement. Le cycle de vie de la gestion des vulnérabilités suit la découverte, l'évaluation, la priorisation, la correction et la vérification : trouvez les faiblesses, classez-les par risque plutôt que par gravité brute, corrigez-les dans cet ordre et testez à nouveau pour confirmer la correction. Un constat critique sur un système exposé à Internet passe avant un constat critique sur une machine de laboratoire isolée, car le risque est l'exploitabilité multipliée par l'impact métier — et un scanner ne peut pas connaître votre impact métier.",
          "Votre façon d'analyser change ce que vous voyez. Les analyses authentifiées s'identifient auprès de la cible et signalent les correctifs manquants et les erreurs de configuration avec beaucoup moins de faux positifs ; les analyses non authentifiées ne voient que ce que voit un acteur extérieur. Un faux positif gaspille une correction ; un faux négatif est pire, car il certifie qu'un trou est sûr. Pour les rapports d'assurance, retenez la différence entre le type I et le type II : le type I décrit la conception des contrôles à un instant donné, tandis que le type II teste s'ils ont fonctionné efficacement sur une période — et seul le type II apporte la preuve que les contrôles ont réellement fonctionné."
        ]
      }
    ],
    "examples": [
      {
        "title": "Lire un rapport SOC 2 de type II",
        "code": "Périmètre : Plateforme SaaS de production (pas l'application mobile)\nPériode :   1er janv. - 30 juin\nCritères :  Sécurité, Disponibilité\nOpinion :   Avec réserve\nException : CC6.2 - 4 des 25 partants échantillonnés ont gardé leur accès > 5 jours\nCUEC :      Le client doit gérer son propre provisionnement des utilisateurs",
        "explanation": "Une affirmation « SOC 2 » vous apprend peu de chose. Le périmètre, la période, les exceptions et les contrôles complémentaires de l'entité utilisatrice (complementary user entity controls, CUEC) vous disent ce qui a été testé et ce qui reste votre tâche."
      }
    ],
    "cheatSheet": [
      [
        "Éval. de vulnérabilités vs test d'intrusion",
        "Trouver et classer vs exploiter pour prouver l'impact"
      ],
      [
        "Audit interne / externe / par un tiers",
        "Personnel propre / pour des parties extérieures / cabinet indépendant"
      ],
      [
        "SOC 1 / 2 / 3",
        "Financier / détail des services de confiance / résumé public"
      ],
      [
        "Synthétique vs RUM",
        "Utilisateurs scénarisés vs utilisateurs réels"
      ],
      [
        "Fuzzing",
        "Mutation (modifier) vs génération (à partir d'une spécification)"
      ],
      [
        "Cas d'abus",
        "Comment un attaquant détourne les fonctionnalités"
      ],
      [
        "Couverture de code vs tests d'interface",
        "Code exercé vs interactions entre composants"
      ],
      [
        "BAS",
        "Émulation d'attaques continue et sûre"
      ],
      [
        "KPI vs KRI",
        "Performance passée vs alerte précoce sur le risque"
      ],
      [
        "Journaux d'audit",
        "Centraliser, restreindre, écriture unique"
      ],
      [
        "Test de régression",
        "Le changement n'a rien brisé ; à automatiser en CI"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-115, Technical Guide to Information Security Testing",
        "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
      },
      {
        "title": "NIST SP 800-53A, Assessing Security and Privacy Controls",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/a/r5/final"
      },
      {
        "title": "Rapports SOC 2 de l'AICPA",
        "url": "https://www.aicpa-cima.com/topic/audit-and-assurance/audit-and-assurance-greater-than-soc-2"
      }
    ]
  },
  'cissp-d7': {
    "overview": [
      "Le domaine 7 (13 %) est celui des opérations de sécurité : mener les enquêtes, gérer les incidents, appliquer les correctifs, sauvegarder et restaurer, et protéger les personnes. C'est là que la politique rencontre l'appel téléphonique de 3 heures du matin.",
      "Cette leçon couvre le processus de gestion des incidents, les règles de preuve et les types d'enquête, la provocation policière par rapport à l'appât, les stratégies de sauvegarde, les types de test de reprise après sinistre, la gestion des correctifs, la corrélation SIEM, la surveillance des flux sortants et la sécurité des personnes."
    ],
    "learn": [
      {
        "heading": "Gestion des incidents",
        "body": [
          "Le processus de gestion des incidents de l'ISC2 suit la détection, la réponse (confinement), l'atténuation, le signalement, la reprise, la correction et les leçons apprises. Les règles de corrélation du SIEM pilotent la détection en reliant des événements apparentés de différentes sources en une seule alerte significative, comme des échecs de connexion répétés suivis d'un succès depuis un nouveau pays. La surveillance des flux sortants (DLP, journaux de proxy, NetFlow) détecte les données qui quittent l'organisation."
        ]
      },
      {
        "heading": "Preuves et enquêtes",
        "body": [
          "La règle de la meilleure preuve (best evidence rule) signifie que les tribunaux préfèrent les preuves originales aux copies ; les images forensiques aux empreintes vérifiées sont acceptées comme duplicatas. Le ouï-dire (hearsay) est une information de seconde main qui ne vient pas d'une connaissance directe, bien que les documents d'entreprise créés dans le cours normal des affaires puissent constituer une exception.",
          "Les enquêtes sont administratives, pénales, civiles ou réglementaires. Les affaires pénales exigent une preuve au-delà du doute raisonnable ; les affaires civiles, une prépondérance des preuves.",
          "La provocation (entrapment) incite quelqu'un à commettre un crime qu'il n'aurait pas commis autrement, ce qui est illégal. L'appât (enticement) attire quelqu'un déjà décidé à commettre le crime, ce qui est légal. Un pot de miel (honeypot) correctement utilisé relève de l'appât."
        ]
      },
      {
        "heading": "Sauvegardes, tests de reprise et correctifs",
        "body": [
          "Une sauvegarde incrémentale capture les changements depuis la dernière sauvegarde, quel qu'en soit le type : rapide à réaliser, lente à restaurer (la sauvegarde complète plus chaque incrémentale depuis). Une sauvegarde différentielle capture les changements depuis la dernière sauvegarde complète : plus lente à réaliser, plus rapide à restaurer (la sauvegarde complète plus la différentielle la plus récente).",
          "Les tests de reprise après sinistre, du moins perturbateur au plus perturbateur : relecture (liste de contrôle), revue sur table (tabletop), simulation, test en parallèle et interruption complète, où la production bascule réellement. Faites les tests d'interruption complète rarement et avec prudence.",
          "La gestion des correctifs suit l'évaluation, le test, l'approbation, le déploiement et la vérification. Les correctifs d'urgence passent tout de même par un processus de changement accéléré."
        ]
      },
      {
        "heading": "Les personnes d'abord",
        "body": [
          "En cas d'urgence, évacuez d'abord les personnes ; les systèmes et les données sont secondaires. Les portes des voies d'évacuation se déverrouillent en cas de défaillance (fail safe) pour la sécurité des personnes."
        ]
      },
      {
        "heading": "Ordre de volatilité et dimension humaine des opérations",
        "body": [
          "Les preuves numériques disparaissent dans un ordre connu ; collectez donc d'abord les plus volatiles : registres et cache du processeur, puis mémoire, puis état du réseau et processus en cours, puis disque, puis journaux et archives distants. Une capture de la mémoire vive peut contenir des clés de chiffrement et des logiciels malveillants en cours d'exécution qui s'évanouissent dès que la machine s'éteint — voilà pourquoi l'examen pénalise l'extinction d'un système suspect avant l'imagerie de sa mémoire.",
          "Les opérations sont aussi une discipline du changement. Chaque changement, y compris un correctif d'urgence, passe par un processus de changement documenté avec approbation, tests proportionnés au risque, plan de retour arrière et vérification ensuite ; un changement d'urgence est accéléré, jamais sauté. Et la dimension humaine ne disparaît jamais : la sensibilisation à la sécurité et les simulations d'hameçonnage réduisent les clics qui déclenchent la plupart des incidents, les alarmes de contrainte et les pièces sécurisées protègent les personnes lors d'une urgence physique, et la première priorité de toute urgence reste toujours de faire sortir les personnes en sécurité."
        ]
      }
    ],
    "examples": [
      {
        "title": "Registre de chaîne de possession",
        "code": "Élément :  Ordinateur portable SN 5CG1234XYZ, fichier image CASE-17-01.E01\nSHA-256 :  9f2c...e41a (acquisition) = 9f2c...e41a (vérification)\n2024-05-12 09:14  Collecté par  J. Ortiz   au bureau 4.12\n2024-05-12 09:40  Imagé par     J. Ortiz   bloqueur en écriture WB-2\n2024-05-12 10:05  Transféré     J. Ortiz -> casier à preuves 3 (K. Lee)\nSac scellé n°  0047812",
        "explanation": "Chaque transfert est consigné avec qui, quand et pourquoi, et l'empreinte prouve que l'image n'a jamais changé. Un trou dans ce registre peut rendre la preuve irrecevable."
      }
    ],
    "cheatSheet": [
      [
        "Étapes d'incident ISC2",
        "Détecter, répondre, atténuer, signaler, reprendre, corriger, leçons"
      ],
      [
        "Règle de la meilleure preuve",
        "Originaux préférés ; images avec empreinte acceptées"
      ],
      [
        "Ouï-dire",
        "Seconde main ; exception des documents d'entreprise"
      ],
      [
        "Pénal vs civil",
        "Au-delà du doute raisonnable vs prépondérance"
      ],
      [
        "Provocation vs appât",
        "Inciter (illégal) vs attirer celui qui est déjà décidé (légal)"
      ],
      [
        "Incrémentale",
        "Sauvegarde rapide, restauration lente"
      ],
      [
        "Différentielle",
        "Sauvegarde plus lente, restauration rapide"
      ],
      [
        "Tests de reprise",
        "Relecture → revue sur table → simulation → parallèle → interruption complète"
      ],
      [
        "Processus de correctif",
        "Évaluer, tester, approuver, déployer, vérifier"
      ],
      [
        "Corrélation SIEM",
        "Événements apparentés → une alerte"
      ],
      [
        "Urgence",
        "Les personnes d'abord ; les portes se déverrouillent (fail safe)"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-61, Computer Security Incident Handling Guide",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final"
      },
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "Aperçu de Microsoft Sentinel",
        "url": "https://learn.microsoft.com/en-us/azure/sentinel/overview"
      }
    ]
  },
  'cissp-d8': {
    "overview": [
      "Le domaine 8 (10 %) est la sécurité du développement logiciel. La plupart des vulnérabilités sont écrites, pas installées ; l'endroit le moins coûteux pour les corriger est donc dans les exigences et la conception, bien avant que le code n'atteigne la production.",
      "Cette leçon couvre la sécurité tout au long du cycle de développement (SDLC), les modèles de maturité, DevSecOps et l'analyse de composition logicielle, la sécurité des API, les concepts d'intégrité des bases de données, le bac à sable, les assistants de code par IA et l'évaluation des logiciels acquis."
    ],
    "learn": [
      {
        "heading": "La sécurité dans le SDLC",
        "body": [
          "Intégrez la sécurité dès le tout début, dans les exigences et la conception ; les défauts corrigés plus tard coûtent beaucoup plus cher (« shift left »). DevSecOps intègre la sécurité automatisée dans les pipelines DevOps : SAST, analyse de composition logicielle (software composition analysis, SCA), DAST, analyse de l'infrastructure en tant que code et analyse des secrets s'exécutent en CI/CD.",
          "La SCA identifie les composants tiers et leurs vulnérabilités connues, en produisant ou en consommant des SBOM. Les assistants de code par IA ajoutent le risque que du code non sûr ou problématique sur le plan des licences soit accepté sans revue ; gardez donc la revue humaine, le SAST et la SCA sur le code généré aussi."
        ]
      },
      {
        "heading": "Mesurer la maturité",
        "body": [
          "OWASP SAMM (ouvert) et BSIMM (descriptif, fondé sur ce que font les entreprises réelles) mesurent la maturité du programme de sécurité logicielle. CMMI évalue la maturité des processus de 1 à 5.",
          {
            "stack": {
              "title": "Niveaux de maturité CMMI, du plus élevé au plus bas",
              "items": [
                {
                  "badge": "5",
                  "name": "En optimisation (Optimising)",
                  "does": "Amélioration continue des processus, fondée sur les données."
                },
                {
                  "badge": "4",
                  "name": "Géré quantitativement (Quantitatively Managed)",
                  "does": "Les processus sont mesurés et contrôlés par des indicateurs."
                },
                {
                  "badge": "3",
                  "name": "Défini (Defined)",
                  "does": "Processus standard documentés dans toute l'organisation."
                },
                {
                  "badge": "2",
                  "name": "Géré (Managed)",
                  "does": "Les processus sont planifiés et suivis par projet."
                },
                {
                  "badge": "1",
                  "name": "Initial",
                  "does": "Ad hoc et imprévisible ; le succès dépend des exploits individuels."
                }
              ]
            }
          }
        ]
      },
      {
        "heading": "Les concepts que l'examen adore",
        "body": [
          "Le polymorphisme est la même interface avec des comportements différents (un concept orienté objet). La polyinstanciation stocke plusieurs versions des mêmes données à différents niveaux de classification, empêchant les attaques par inférence dans les bases de données à contrôle d'accès obligatoire.",
          "Une transaction de base de données ACID garantit l'atomicité, la cohérence, l'isolation et la durabilité, préservant l'intégrité des transactions. Un bac à sable (sandbox) est un environnement restreint qui limite ce que le code peut faire ; les navigateurs isolent les onglets en bac à sable, et les applications mobiles sont isolées les unes des autres.",
          "L'autorisation défaillante au niveau de l'objet (broken object-level authorisation, BOLA) est le numéro un de l'OWASP API Security Top 10 : vérifiez que l'appelant est propriétaire de chaque objet qu'il demande."
        ]
      },
      {
        "heading": "Logiciels acquis",
        "body": [
          "Évaluez les logiciels tiers au regard de vos exigences de sécurité, des pratiques de développement du fournisseur et des obligations contractuelles. Pour le SaaS, examinez les rapports SOC 2 et les conditions de traitement des données. Le séquestre de code (code escrow) fait conserver le code source par un tiers au cas où le fournisseur ferait faillite, protégeant les acheteurs de logiciels commerciaux critiques."
        ]
      },
      {
        "heading": "Modélisation des menaces et paysage OWASP",
        "body": [
          "La décision de sécurité la moins coûteuse se prend à la conception, avant qu'une ligne de code n'existe. La modélisation des menaces parcourt ce que fait le système, ce qui peut mal tourner et ce qu'il faut faire ; STRIDE donne les catégories de menace, et DREAD évalue chacune selon les dommages, la reproductibilité, l'exploitabilité, les utilisateurs touchés et la découvrabilité. Le résultat n'est pas un document — ce sont des changements de conception : une mesure ajoutée, une frontière de confiance déplacée, une fonctionnalité repensée.",
          "L'OWASP Top 10 est le raccourci de l'examen pour ce qui tourne mal dans les applications web, et le contrôle d'accès défaillant y occupe la première place : des fonctions qui ne vérifient pas si l'appelant peut faire ce qu'il demande. La revue de code attrape ce que les scanners manquent, mais elle a ses propres limites : l'analyse automatisée (SAST) produit des faux positifs qu'une personne doit trier, et la revue manuelle est lente ; les équipes matures utilisent donc les deux — l'automatisation pour la couverture, les humains pour le jugement sur les constats qui comptent."
        ]
      }
    ],
    "examples": [
      {
        "title": "Un pipeline DevSecOps, étape par étape",
        "code": "commit      -> analyse des secrets (bloquer les clés poussées)\nbuild       -> SAST sur le source, SCA sur les dépendances (SBOM)\npackage     -> analyse de l'image de conteneur, analyse des erreurs de configuration IaC\nstaging     -> DAST contre l'application en cours d'exécution\nrelease     -> artefact signé, enregistrement de changement\nproduction  -> surveillance à l'exécution, retour vers les exigences",
        "explanation": "Chaque étape attrape une classe différente de défaut ; l'échec d'une porte bloque la publication, tout comme un test unitaire qui échoue."
      }
    ],
    "cheatSheet": [
      [
        "Shift left",
        "La sécurité dès les exigences et la conception"
      ],
      [
        "DevSecOps",
        "SAST, SCA, DAST, analyse IaC et des secrets en CI/CD"
      ],
      [
        "SCA",
        "Composants tiers + CVE (SBOM)"
      ],
      [
        "SAMM / BSIMM",
        "Modèle de maturité ouvert / descriptif, tiré du réel"
      ],
      [
        "CMMI 1–5",
        "Initial, Géré, Défini, Géré quantitativement, En optimisation"
      ],
      [
        "Polyinstanciation",
        "Versions par habilitation ; arrête l'inférence"
      ],
      [
        "ACID",
        "Atomicité, Cohérence, Isolation, Durabilité"
      ],
      [
        "BOLA",
        "OWASP API n° 1 : vérifier la propriété de l'objet"
      ],
      [
        "Séquestre de code",
        "Un tiers conserve le source si le fournisseur fait faillite"
      ],
      [
        "Assistants de code par IA",
        "Revue, SAST, SCA sur le code généré"
      ],
      [
        "Logiciels acquis",
        "Exigences, pratiques du fournisseur, SOC 2"
      ]
    ],
    "further_reading": [
      {
        "title": "OWASP Top Ten",
        "url": "https://owasp.org/www-project-top-ten/"
      },
      {
        "title": "OWASP Application Security Verification Standard",
        "url": "https://owasp.org/www-project-application-security-verification-standard/"
      },
      {
        "title": "NIST SP 800-218, Secure Software Development Framework",
        "url": "https://csrc.nist.gov/pubs/sp/800/218/final"
      }
    ]
  },
  'cissp-cap-d1': {
    "overview": [
      "Les scénarios du domaine 1 testent si vous pensez comme un conseiller en risques, pas comme un technicien. L'examen récompense la réponse qui suit le processus de risque : évaluer, choisir un traitement, documenter et faire accepter ce qui reste par le bon propriétaire.",
      "Ce capstone exerce les schémas : mesures compensatoires quand la correction est impossible, fermeture des écarts entre BIA et plan par la direction, évaluation avant d'agir sur une nouvelle réglementation, et acheminement des exceptions aux politiques par le processus formel."
    ],
    "learn": [
      {
        "heading": "Quand vous ne pouvez pas corriger, compensez",
        "body": [
          "La correction n'est pas toujours possible : aucun correctif n'existe, ou l'entreprise ne peut pas tolérer d'interruption. La réponse CISSP n'est jamais « ne rien faire » et rarement « débrancher unilatéralement » — c'est une mesure compensatoire qui réduit la probabilité ou l'impact pendant que le risque est formellement suivi.",
          "Les mesures compensatoires doivent être documentées, limitées dans le temps lorsque c'est possible, et liées à l'acceptation du risque par le propriétaire approprié. Les mesures « temporaires » sans propriétaire ni date de revue deviennent des mesures fantômes permanentes."
        ]
      },
      {
        "heading": "Évaluer d'abord, les exceptions par le processus",
        "body": [
          "Nouvelle réglementation, nouvelle menace, nouvelle demande métier — la première étape est presque toujours d'évaluer l'écart entre ce qui est exigé et ce qui existe. Agir sans évaluer, c'est deviner, et l'examen punit les devinettes.",
          "Les exceptions aux politiques sont légitimes, mais seulement par le processus d'exception : justification métier documentée, analyse de risque, mesures compensatoires, date d'expiration et approbation du propriétaire du risque. L'ancienneté n'est pas une mesure de sécurité."
        ]
      },
      {
        "heading": "Comment aborder un scénario D1",
        "body": [
          "Les questions du domaine 1 vous placent dans un rôle de gouvernance et demandent quoi faire en premier, au mieux ou ensuite. La réponse est rarement une correction technique. Demandez-vous à qui appartient la décision : la direction générale est propriétaire de l'acceptation du risque et de l'approbation des politiques, le propriétaire des données est propriétaire de la classification, et le professionnel de la sécurité conseille et met en œuvre. Une option où l'équipe de sécurité accepte le risque au nom de l'entreprise est généralement fausse.",
          "Ensuite, cherchez l'étape du processus que le scénario a sautée. Si une nouvelle réglementation s'applique, une évaluation des écarts précède l'achat d'outils. Si une mesure ne peut pas être appliquée, une exception documentée avec mesures compensatoires et expiration précède le simple fait d'ignorer l'exigence. Le devoir de prudence (due care) signifie agir comme une personne prudente le ferait ; la diligence raisonnable (due diligence) signifie vérifier que cela s'est réellement produit.",
          "Enfin, retenez l'ordre de priorité qui traverse tout l'examen : la sécurité des personnes d'abord, puis les obligations légales et réglementaires, puis les objectifs métier, puis les préférences technologiques."
        ]
      },
      {
        "heading": "Le registre des risques et le risque lié aux tiers",
        "body": [
          "Le risque vit dans un registre, pas dans la tête des gens. Chaque entrée consigne le risque, sa probabilité et son impact, le traitement choisi, le risque résiduel après les mesures, le propriétaire et la date de revue. Le registre permet à la direction de voir l'ensemble du tableau des risques d'un coup et fait de l'acceptation du risque une vraie décision plutôt qu'un haussement d'épaules. Quand un scénario décrit un risque que personne n'a documenté et dont personne n'est propriétaire, la bonne réponse est généralement de le consigner et de le remonter au propriétaire.",
          "Les tiers portent votre risque sans porter votre responsabilité ultime. La diligence raisonnable a lieu avant le contrat : les pratiques de sécurité du fournisseur, sa stabilité financière et la sensibilité des données qu'il détiendra. Le contrat porte ensuite les mesures : exigences de sécurité, niveaux de service, droits d'audit, obligations de notification de brèche, et retour ou destruction des données à la fin. Et la diligence ne s'arrête pas à la signature — la surveillance continue, des questionnaires aux rapports d'audit indépendants, est ce qui attrape un fournisseur dont les mesures se sont dégradées après la vente."
        ]
      }
    ],
    "examples": [
      {
        "title": "Une acceptation formelle du risque",
        "code": "Risque :      Serveur de BD non corrigé ORDDB01 (CVE-2024-xxxx), aucun correctif du fournisseur\nCompensatoire : VLAN isolé, signature IPS, accès depuis le niveau applicatif seulement\nRésiduel :    Moyen\nPropriétaire : VP des opérations (signé)\nExpiration :  90 jours ou correctif du fournisseur, selon la première échéance\nRevue :       Mensuelle par le comité des risques de sécurité",
        "explanation": "L'acceptation est une décision métier documentée avec un propriétaire, des mesures compensatoires et une expiration, jamais un silencieux « on vivra avec »."
      }
    ],
    "cheatSheet": [
      [
        "Aucun correctif + impossible de s'arrêter",
        "Mesure compensatoire + acceptation du risque documentée"
      ],
      [
        "Écart entre BIA et plan",
        "Signaler à la direction ; revue de la stratégie"
      ],
      [
        "Nouvelle réglementation",
        "Analyse des écarts d'abord, puis feuille de route"
      ],
      [
        "Exception à une politique",
        "Processus formel : justification, approbation du risque, expiration"
      ],
      [
        "Traitement du risque",
        "Éviter, transférer, atténuer, accepter — dans cet ordre de réflexion"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-39, Managing Information Security Risk",
        "url": "https://csrc.nist.gov/pubs/sp/800/39/final"
      },
      {
        "title": "NIST SP 800-37, Risk Management Framework",
        "url": "https://csrc.nist.gov/pubs/sp/800/37/r2/final"
      },
      {
        "title": "Certification CISSP",
        "url": "https://www.isc2.org/certifications/cissp"
      }
    ]
  },
  'cissp-cap-d2': {
    "overview": [
      "Les scénarios du domaine 2 tournent autour d'une vérité : les données survivent à tous les autres actifs de l'histoire. L'examen teste si vous protégez les données tout au long de leur cycle de vie — y compris les moments délicats du départ, des tests et du litige.",
      "Ce capstone exerce la rémanence des données au départ, la raison pour laquelle les données de production n'ont jamais leur place en test, et la façon dont une obligation de conservation légale gèle le calendrier de conservation."
    ],
    "learn": [
      {
        "heading": "Départs et rémanence",
        "body": [
          "Quand une personne ayant un accès sensible part, le confinement précède le nettoyage : révoquez immédiatement l'accès pour que rien d'autre ne puisse sortir, puis traitez le matériel selon la politique de manipulation des supports — assainir, détruire ou réaffecter selon la classification.",
          "Un formatage rapide n'est pas un assainissement. Adaptez la méthode à la classification : effacement cryptographique ou destruction pour les niveaux les plus élevés, documentés et avec témoin."
        ]
      },
      {
        "heading": "Données de test et obligations de conservation légale",
        "body": [
          "Des données personnelles de production dans un environnement de test sont une brèche en attente : les systèmes de test portent rarement des contrôles d'accès, une journalisation ou une surveillance de niveau production. La réponse est toujours des données masquées, anonymisées ou synthétiques.",
          "Une obligation de conservation pour litige (litigation hold) suspend le calendrier normal de conservation et de destruction des données concernées. Détruire des données sous obligation de conservation est une spoliation. En cas de doute, conservez et demandez au service juridique."
        ]
      },
      {
        "heading": "Comment aborder un scénario D2",
        "body": [
          "Les questions de sécurité des actifs tournent sur qui décide et ce qu'exige la classification des données. Le propriétaire des données, un responsable métier, classe les données et approuve l'accès ; le dépositaire, généralement les TI, met en œuvre les mesures ; les utilisateurs suivent les règles de manipulation. Quand une option demande au dépositaire de décider de la classification, ou laisse un utilisateur choisir comment manipuler des données restreintes, c'est généralement un distracteur.",
          "Suivez les données tout au long de leur cycle de vie : création, stockage, utilisation, partage, archivage et destruction. La plupart des scénarios brisent un maillon. Des données personnelles de production copiées dans un environnement de test brisent l'« utilisation » et exigent un masquage ou des données synthétiques. Un disque qui quitte l'organisation brise la « destruction » et exige une purge ou une destruction physique adaptée au support. Une obligation de conservation légale prime sur les calendriers normaux de conservation et de suppression jusqu'à ce que le conseiller juridique la lève.",
          "En cas de doute, choisissez la réponse qui réduit la quantité de données sensibles conservées, car les données que vous ne gardez pas ne peuvent pas fuiter."
        ]
      },
      {
        "heading": "Quand la classification rencontre le monde réel",
        "body": [
          "Les scénarios testent la classification sur les bords délicats. Un document qui mélange du contenu restreint et du contenu public prend la classification la plus élevée ; une copie hérite de la classification de l'original ; et la déclassification exige la décision du propriétaire, pas le jugement d'un utilisateur selon lequel les données « semblent vieilles ». Quand deux règles entrent en conflit, la manipulation la plus stricte l'emporte — l'examen ne récompense jamais la lecture commode.",
          "Les services partagés rendent le cycle de vie plus difficile. Dans le stockage infonuagique multilocataire, l'isolation entre locataires est le travail du fournisseur et sa vérification est le vôtre, par les rapports d'audit et les clauses contractuelles. L'élimination exige la même rigueur que la collecte : les supports qui quittent l'organisation reçoivent une méthode d'assainissement adaptée à leur classification, une destruction avec témoin lorsque c'est requis, et un certificat de destruction versé comme preuve. Une élimination non documentée est une élimination non prouvée, et un auditeur la traitera comme une absence d'élimination."
        ]
      }
    ],
    "examples": [
      {
        "title": "Des données de test sûres",
        "code": "-- copy production structure, not production people\nINSERT INTO test.customers (id, name, email, card_last4)\nSELECT id,\n       'Customer ' || id,\n       'user' || id || '@example.test',\n       '0000'\nFROM prod.customers TABLESAMPLE SYSTEM (1);",
        "explanation": "Les environnements de test reçoivent des valeurs masquées ou synthétiques qui gardent la forme des vraies données. De vraies données personnelles en test sont une brèche en attente d'un auditeur."
      }
    ],
    "cheatSheet": [
      [
        "Départ d'un employé",
        "Révoquer l'accès d'abord, puis assainir le matériel"
      ],
      [
        "Formatage rapide",
        "Pas un assainissement pour les supports sensibles"
      ],
      [
        "Données de production en test",
        "Jamais — utilisez des données masquées ou synthétiques"
      ],
      [
        "Obligation de conservation pour litige",
        "Suspend la conservation/destruction ; conserver"
      ],
      [
        "Spoliation",
        "Détruire des données sous obligation — exposition juridique grave"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-88, Media Sanitization",
        "url": "https://csrc.nist.gov/pubs/sp/800/88/r1/final"
      },
      {
        "title": "Prévention des pertes de données Microsoft Purview",
        "url": "https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp"
      },
      {
        "title": "Normes PCI DSS",
        "url": "https://www.pcisecuritystandards.org/standards/pci-dss/"
      }
    ]
  },
  'cissp-cap-d3': {
    "overview": [
      "Les scénarios du domaine 3 testent les principes d'architecture sous pression : ce que fait le système quand il tombe en panne, comment les mesures se superposent et où vivent les clés. L'examen adore les conceptions qui semblent raisonnables jusqu'à ce qu'un principe soit violé.",
      "Ce capstone exerce les valeurs par défaut sûres en cas de défaillance, la défense en profondeur comme superposition de fonctions différentes, et la séparation des clés d'avec les données qu'elles protègent."
    ],
    "learn": [
      {
        "heading": "Échouer en sécurité, superposer les défenses",
        "body": [
          "Échouer en sécurité (fail-secure, fail closed) signifie qu'une défaillance refuse l'accès plutôt qu'elle ne l'accorde. Toute conception où un bogue devient une vulnérabilité a cela à l'envers. Refuser par défaut est la version discrète du même principe.",
          "La défense en profondeur, ce n'est pas deux pare-feu — ce sont des fonctions de contrôle différentes superposées de sorte que le manqué de l'une est attrapé par l'autre : un pare-feu pour le contrôle d'accès plus un IPS pour la prévention des menaces, par exemple."
        ]
      },
      {
        "heading": "Les clés vivent à part des données",
        "body": [
          "Quiconque détient à la fois le texte chiffré et la clé détient le texte en clair. Les clés appartiennent à un domaine de sécurité dédié — un KMS ou un HSM avec des fonctions d'administration séparées — jamais à côté des données, dans le code source, ou dans la poche du même administrateur.",
          "Les questions de gestion des clés à l'examen se réduisent presque toujours à la séparation et au cycle de vie : générer de façon sûre, stocker séparément, faire tourner selon le calendrier et en cas de compromission, détruire à la retraite."
        ]
      },
      {
        "heading": "Comment aborder un scénario D3",
        "body": [
          "Les questions d'architecture de sécurité récompensent les principes plutôt que les produits. Cherchez quel principe de conception le scénario viole : moindre privilège, défense en profondeur, valeurs par défaut sûres, séparation des fonctions, économie de mécanisme, médiation complète ou conception ouverte. La bonne réponse restaure généralement le principe plutôt qu'elle n'ajoute un seul nouvel outil.",
          "Les scénarios de cryptographie dans ce domaine portent surtout sur la gestion des clés. Des algorithmes forts ne servent à rien si la clé se trouve à côté des données, ne tourne jamais ou est partagée entre tous les clients. Préférez les réponses qui déplacent les clés dans un HSM ou un service de gestion de clés, séparent les fonctions entre administrateurs de clés et utilisateurs des données, et prévoient le changement d'algorithme (agilité cryptographique), y compris le passage aux algorithmes post-quantiques comme ML-KEM.",
          "Pour les questions de conception physique, la sécurité des personnes prime sur la protection des actifs : les portes d'une voie d'évacuation se déverrouillent (fail safe) en cas de perte de courant, même quand c'est moins sûr."
        ]
      },
      {
        "heading": "Pièges de conception : les principes derrière les distracteurs",
        "body": [
          "L'examen cache le principe violé dans une conception plausible. Le moindre privilège signifie qu'un sujet ne reçoit que l'accès dont sa tâche a besoin ; le besoin de savoir est la même idée appliquée à l'information. L'économie de mécanisme dit que les conceptions plus simples sont plus faciles à vérifier et plus difficiles à briser — une conception avec trois mesures qui se chevauchent pour un même travail est un signal d'alerte, pas une force. Et la conception ouverte, le principe de Kerckhoffs, dit que la sécurité doit reposer sur la clé, pas sur le secret de l'algorithme : un système qui n'est sûr que tant que personne ne le comprend n'est pas sûr.",
          "La médiation complète est le principe que la plupart des scénarios violent discrètement : chaque accès, par chaque sujet, à chaque objet, doit être vérifié à chaque fois. Mettre en cache une décision d'autorisation, faire confiance à une vérification faite plus tôt dans la session ou sauter la vérification pour les appelants « internes » brisent tous ce principe. Quand un scénario montre un raccourci autour d'une vérification, la correction est de restaurer la vérification au point d'accès — pas d'ajouter une journalisation qui consigne l'accès non autorisé après coup."
        ]
      }
    ],
    "examples": [
      {
        "title": "Échouer en mode fermé dans le code",
        "code": "def is_authorised(user, resource):\n    try:\n        return policy_service.check(user, resource)\n    except Exception:\n        log.error('policy service unavailable')\n        return False   # fail closed: deny when unsure",
        "explanation": "Quand une dépendance de sécurité tombe, la valeur par défaut sûre est de refuser. Retourner True dans la branche except transformerait chaque panne en porte ouverte."
      }
    ],
    "cheatSheet": [
      [
        "Fail-secure",
        "Les défaillances refusent l'accès (fail closed)"
      ],
      [
        "Défense en profondeur",
        "Superposer des fonctions de contrôle différentes, pas des doublons"
      ],
      [
        "Clés + données ensemble",
        "Une brèche donne les deux — domaines de sécurité séparés"
      ],
      [
        "KMS / HSM",
        "Stockage dédié des clés avec fonctions séparées"
      ],
      [
        "Refuser par défaut",
        "La version discrète du fail-secure"
      ]
    ],
    "further_reading": [
      {
        "title": "FIPS 140-3, Cryptographic Module Validation",
        "url": "https://csrc.nist.gov/pubs/fips/140-3/final"
      },
      {
        "title": "Portail Common Criteria",
        "url": "https://www.commoncriteriaportal.org/"
      },
      {
        "title": "Résumé du Trusted Platform Module (TCG)",
        "url": "https://trustedcomputinggroup.org/resource/trusted-platform-module-tpm-summary/"
      }
    ]
  },
  'cissp-cap-d4': {
    "overview": [
      "Les scénarios du domaine 4 portent sur le déplacement sûr des bits à travers un espace non fiable et sur le maintien du trafic hostile loin des actifs fiables. L'examen teste si vous prenez le bon outil : chiffrement en transit, inspection qui ne peut pas être contournée, et segmentation avant tout le reste.",
      "Ce capstone exerce les VPN site à site, la défaite de l'évasion par fragmentation et la segmentation des réseaux non fiables en premier."
    ],
    "learn": [
      {
        "heading": "Chiffrer le chemin, inspecter honnêtement",
        "body": [
          "Le trafic qui traverse Internet entre des sites reçoit un VPN IPsec site à site : confidentialité et intégrité sur des réseaux non fiables. C'est la réponse standard ; les alternatives exotiques sont des distracteurs.",
          "Les attaquants fragmentent les paquets pour échapper à la correspondance de signatures. La défense est la normalisation : réassembler à l'IPS avant l'inspection, pour que l'analyseur voie ce que le point de terminaison verra."
        ]
      },
      {
        "heading": "Segmenter le non fiable d'abord",
        "body": [
          "Les réseaux invités, IoT et partenaires sont non fiables par définition. La première étape de conception est toujours la segmentation — VLAN et zones de pare-feu séparés — avant de régler la moindre règle de surveillance ou d'accès.",
          "La segmentation contient le déplacement latéral. Tout le reste (surveillance, NAC, mots de passe) est secondaire par rapport au fait de ne pas laisser le réseau hostile toucher le réseau fiable."
        ]
      },
      {
        "heading": "Comment aborder un scénario D4",
        "body": [
          "Les scénarios de sécurité réseau vous demandent de protéger le trafic et de limiter où un attaquant peut aller. Commencez par identifier ce qui traverse un réseau non fiable ; ce trafic exige chiffrement et authentification, comme IPsec entre sites ou TLS pour les applications. Puis regardez les frontières de confiance : invités, sous-traitants, appareils IoT et technologie opérationnelle appartiennent à leurs propres segments avec des règles de refus par défaut entre eux et le réseau d'entreprise.",
          "Beaucoup de distracteurs ajoutent de la surveillance là où la prévention est possible, ou ajoutent un appareil sans traiter la conception. Un IDS qui alerte sur le déplacement latéral est utile, mais segmenter le réseau plat supprime le chemin. Un VPN ne sert à rien si l'ordinateur portable distant est déjà compromis, voilà pourquoi la confiance zéro vérifie l'état de l'appareil et l'identité pour chaque demande.",
          "Connaissez aussi les faiblesses des protocoles : Telnet, FTP et SNMPv1 envoient les identifiants en clair ; la meilleure réponse les remplace donc par SSH, SFTP et SNMPv3 plutôt que de simplement les surveiller."
        ]
      },
      {
        "heading": "Quand le chiffrement n'est pas la réponse",
        "body": [
          "Le chiffrement protège les données en transit ; il ne corrige pas un réseau plat, un initié de confiance ou un point de terminaison compromis. Un scénario qui propose TLS comme réponse au déplacement latéral est un piège : l'attaquant est déjà à l'intérieur, et le trafic chiffré vers l'hôte suivant reste une attaque. La segmentation, le moindre privilège et les mesures sur les points de terminaison sont ce qui arrête le déplacement ; le chiffrement est ce qui arrête l'écoute, et les deux problèmes exigent des réponses différentes.",
          "L'inspection a la même limite. L'interception TLS permet à un proxy de déchiffrer et d'inspecter le trafic, mais elle brise la confiance de bout en bout, exige les clés privées ou une racine de confiance sur chaque client, et crée une cible de grande valeur dans le proxy lui-même. Utilisez-la là où le risque la justifie et où la loi le permet, avec le compromis énoncé ouvertement. Le contrôle d'accès au réseau ajoute la pièce manquante à la bordure : vérifiez l'état de l'appareil et l'identité avant que l'appareil ne rejoigne le réseau, plutôt que de découvrir un ordinateur portable non corrigé après sa connexion."
        ]
      }
    ],
    "examples": [
      {
        "title": "Segmenter le Wi-Fi invité",
        "code": "VLAN 10  Corporate   10.10.0.0/16   802.1X (EAP-TLS)\nVLAN 50  Guest       172.20.0.0/22  WPA3-Personal + captive portal\n\nFirewall policy (zone guest):\n  allow  guest -> internet : 80, 443\n  deny   guest -> corporate: any   (log)\n  deny   guest -> mgmt     : any   (log)",
        "explanation": "Les invités sont non fiables par définition ; la zone invité atteint donc Internet et rien d'autre ; journaliser les refus montre quiconque sonde vers l'intérieur."
      }
    ],
    "cheatSheet": [
      [
        "Sites à travers Internet",
        "VPN IPsec site à site"
      ],
      [
        "Évasion par fragmentation",
        "Réassembler à l'IPS avant l'inspection"
      ],
      [
        "Réseaux invités / non fiables",
        "Segmenter d'abord (VLAN + zones de pare-feu)"
      ],
      [
        "Déplacement latéral",
        "Contenu par la segmentation"
      ],
      [
        "ping et ports",
        "ICMP n'a pas de ports — utilisez un test de port, pas ping"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-77, Guide to IPsec VPNs",
        "url": "https://csrc.nist.gov/pubs/sp/800/77/r1/final"
      },
      {
        "title": "RFC 4301, Security Architecture for the Internet Protocol",
        "url": "https://www.rfc-editor.org/rfc/rfc4301"
      },
      {
        "title": "ICANN : qu'est-ce que DNSSEC ?",
        "url": "https://www.icann.org/resources/pages/dnssec-what-is-it-why-important-2019-03-05-en"
      }
    ]
  },
  'cissp-cap-d5': {
    "overview": [
      "Les scénarios du domaine 5 testent le cycle de vie de l'identité sous stress : prouver qui est quelqu'un sans partager de secrets, borner les dommages quand une session est volée, et traiter un identifiant exposé comme compromis dès l'instant où il fuit.",
      "Ce capstone exerce la fédération pour l'authentification unique, les mesures de session comme complément de la MFA, et la rotation immédiate des secrets exposés."
    ],
    "learn": [
      {
        "heading": "Fédérer, ne pas partager",
        "body": [
          "Quand les utilisateurs ont besoin d'accéder à un service tiers, fédérez : SAML pour l'authentification unique d'entreprise, OIDC pour les applications web modernes. Le fournisseur d'identité authentifie ; le service fait confiance à l'assertion. Les mots de passe ne traversent jamais la frontière.",
          "Les comptes partagés détruisent la traçabilité. Toute réponse d'examen qui propose de partager des identifiants — de service ou humains — est fausse."
        ]
      },
      {
        "heading": "Les sessions sont la seconde moitié de l'authentification",
        "body": [
          "La MFA prouve l'identité à la connexion ; elle ne dit rien de la session ensuite. Des délais d'expiration courts, des déconnexions en cas d'inactivité et une réauthentification renforcée pour les actions privilégiées bornent le rayon d'impact d'une session volée.",
          "Un secret exposé est un secret compromis. Révoquez et faites tourner d'abord, enquêtez ensuite — l'ordre compte, car chaque minute de retard est une occasion pour l'attaquant."
        ]
      },
      {
        "heading": "Comment aborder un scénario D5",
        "body": [
          "Les questions d'identité suivent le cycle de vie du compte : provisionnement, revue, changement et retrait. Beaucoup de problèmes viennent du milieu. Les gens changent de rôle et gardent d'anciennes permissions (accumulation de privilèges) ; la correction est donc des revues d'accès périodiques par le propriétaire des données et un provisionnement fondé sur les rôles, lié aux événements des RH. Les partants gardent leur accès parce que le déprovisionnement est manuel ; la correction est donc un retrait automatisé sur le dossier de fin d'emploi.",
          "Préférez la fédération et l'authentification unique aux identifiants partagés ou dupliqués, et la MFA résistante à l'hameçonnage (FIDO2/clés d'accès) aux codes qui peuvent être relayés. Rappelez-vous que l'authentification n'est que la moitié du travail : les jetons de session, les clés d'API et les comptes de service sont aussi des identifiants ; des durées de session courtes, une réauthentification pour les actions sensibles et des identifiants de service en coffre-fort et en rotation apparaissent donc dans beaucoup de bonnes réponses.",
          "La traçabilité exige des identifiants uniques. Un compte administrateur partagé ne peut pas montrer qui a fait un changement ; le remplacer par des comptes nominatifs et une gestion des accès privilégiés vaut donc presque toujours mieux qu'ajouter de la journalisation au compte partagé."
        ]
      },
      {
        "heading": "Les pièges du cycle de vie",
        "body": [
          "La plupart des scénarios d'identité échouent sur une transition du cycle de vie. L'arrivée est généralement bien gérée ; le transfert est là où l'accumulation de privilèges croît, car l'accès du nouveau rôle est ajouté et celui de l'ancien rôle est oublié ; le départ est là où les comptes orphelins persistent, car le déprovisionnement est un ticket manuel dont personne n'est propriétaire. La correction de l'examen a toujours la même forme : lier le provisionnement aux événements des RH, revoir l'accès à chaque changement de rôle et retirer l'accès automatiquement quand le dossier RH se ferme.",
          "L'accès privilégié mérite sa propre discipline. La gestion des accès privilégiés met les identifiants d'administration en coffre-fort, les délivre juste-à-temps, enregistre la session et fait tourner le mot de passe après usage — de sorte qu'un mot de passe administrateur volé est inutile une heure plus tard et que chaque action privilégiée est attribuable à une personne nommée. Retenez la distinction sous-jacente : la vérification d'identité (identity proofing) établit qui est quelqu'un à l'inscription, avec documents et contrôles ; l'authentification vérifie cette identité plus tard, à chaque connexion. Un authentificateur fort ne peut pas corriger une vérification d'identité faible."
        ]
      }
    ],
    "examples": [
      {
        "title": "Politique d'authentification renforcée",
        "code": "Session : connexion avec mot de passe + MFA push à 09:00\n\nAction                       Exigence\n---------------------------  ------------------------------\nLire les tableaux de bord    session existante\nChanger les coordonnées bancaires du bénéficiaire    se réauthentifier avec une clé FIDO2\nAjouter un rôle d'admin      FIDO2 + approbation d'un second admin\nInactivité > 15 min          se reconnecter",
        "explanation": "La MFA à la connexion prouve l'identité une fois ; le renforcement et des délais d'inactivité courts bornent ce qu'une session volée peut faire, à la mesure du risque de chaque action."
      }
    ],
    "cheatSheet": [
      [
        "Authentification unique sans partager de mots de passe",
        "Fédération SAML / OIDC"
      ],
      [
        "Comptes partagés",
        "Détruisent la traçabilité — jamais la réponse"
      ],
      [
        "Détournement de session malgré la MFA",
        "Délais courts + réauthentification renforcée"
      ],
      [
        "Clé d'API exposée",
        "Révoquer et faire tourner D'ABORD, puis enquêter"
      ],
      [
        "Portée de la MFA",
        "Prouve l'identité à la connexion ; les sessions exigent leurs propres mesures"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-63B, Digital Identity Guidelines: Authentication",
        "url": "https://pages.nist.gov/800-63-3/sp800-63b.html"
      },
      {
        "title": "Clés d'accès (Google Identity)",
        "url": "https://developers.google.com/identity/passkeys"
      },
      {
        "title": "Aperçu de l'authentification Kerberos (Microsoft)",
        "url": "https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview"
      }
    ]
  },
  'cissp-cap-d6': {
    "overview": [
      "Les scénarios du domaine 6 testent si vous choisissez la bonne évaluation pour la question posée — et si vous savez distinguer un constat d'un risque. L'examen punit à la fois tester la mauvaise chose et traiter la sortie d'un scanner comme une liste de tâches.",
      "Ce capstone exerce l'adéquation des types de test aux cibles, la priorisation par le risque plutôt que par le nombre, et l'exigence de preuves pour les affirmations des fournisseurs."
    ],
    "learn": [
      {
        "heading": "Bon test, bonne cible",
        "body": [
          "Les tests d'intrusion simulent des attaquants contre des systèmes en cours d'exécution ; le SAST examine le code source ; le DAST automatise des vérifications en boîte noire d'applications en cours d'exécution ; les analyses de vulnérabilités énumèrent les problèmes connus. « Meilleure assurance contre l'application en cours d'exécution » pointe vers le test d'intrusion.",
          "Aucun test unique ne couvre tout. Les programmes matures les superposent : SAST dans le pipeline, DAST en préproduction, tests d'intrusion pour les publications à haut risque, analyses pour l'hygiène continue."
        ]
      },
      {
        "heading": "Les constats ne sont pas des risques",
        "body": [
          "Cinq cents constats de scanner sont un point de départ, pas un plan. Priorisez par le risque : exploitabilité multipliée par impact métier. Un système critique exposé à Internet passe avant une machine de laboratoire isolée, quelle que soit la gravité brute.",
          "Les affirmations des fournisseurs sont du marketing jusqu'à vérification. SOC 2, ISO 27001, lettres de test d'intrusion — lisez le rapport réel : périmètre, période, méthodologie et réserves. La gestion du risque lié aux tiers fonctionne sur des preuves."
        ]
      },
      {
        "heading": "Comment aborder un scénario D6",
        "body": [
          "Les questions d'évaluation vous demandent d'adapter le test à la question posée. L'analyse de vulnérabilités trouve largement les faiblesses connues ; le test d'intrusion prouve si elles peuvent être exploitées et enchaînées ; la revue de code et le SAST trouvent les défauts avant la publication ; un audit SOC 2 ou ISO 27001 donne une assurance indépendante sur les mesures d'un fournisseur. Choisissez l'option qui répond à la question réelle du scénario, à la bonne profondeur.",
          "Les tests doivent être autorisés. Avant tout test d'intrusion, des règles d'engagement écrites doivent définir le périmètre, le calendrier, les méthodes et les contacts d'urgence, signées par quelqu'un ayant autorité sur les systèmes. Une option qui commence les tests sur une demande verbale, ou qui teste les systèmes d'un tiers sans son consentement, est fausse, aussi efficace qu'elle paraisse.",
          "Les résultats ne comptent que lorsqu'ils parviennent aux décideurs. Les constats devraient être classés par risque pour l'entreprise, recevoir des propriétaires et des dates, être présentés en termes de gestion et être retestés après correction."
        ]
      },
      {
        "heading": "À quoi ressemblent de bonnes preuves",
        "body": [
          "Une évaluation ne vaut que par ses preuves. De bonnes preuves sont suffisantes, c'est-à-dire assez nombreuses pour soutenir la conclusion ; appropriées, c'est-à-dire pertinentes et fiables pour la question posée ; et collectées de façon indépendante là où ça compte. La page marketing d'un fournisseur n'est rien de tout cela ; un rapport d'audit signé avec un périmètre et une période définis est les trois. Quand un scénario propose une affirmation sans preuves, la bonne réponse est de demander les preuves, pas d'accepter l'affirmation ni de la rejeter d'emblée.",
          "L'échantillonnage et le suivi décident si les constats signifient quelque chose. Tester chaque transaction est rarement possible ; les auditeurs échantillonnent donc — et l'échantillon doit représenter la population, sinon la conclusion ne tient pas. Après correction, le constat n'est pas fermé parce qu'un ticket le dit : retestez la mesure et confirmez que la faiblesse a disparu. Un constat fermé sans vérification est la façon la plus courante pour un problème corrigé de revenir discrètement."
        ]
      }
    ],
    "examples": [
      {
        "title": "Choisir le bon test",
        "code": "Question                                         Meilleur test\n-----------------------------------------------  ----------------------------\nY a-t-il des défauts dans notre source avant publication ?    SAST en CI\nL'application en cours d'exécution est-elle exploitable par un attaquant ?   Test d'intrusion autorisé\nNos détections attrapent-elles de vraies techniques ?         Simulation de brèches et d'attaques\nLe correctif du mois dernier fonctionne-t-il toujours ?               Régression + nouvelle analyse",
        "explanation": "Chaque test répond à une question différente. Choisissez-le selon ce que vous devez prouver, puis assurez-vous que chaque constat reçoit un propriétaire et une date."
      }
    ],
    "cheatSheet": [
      [
        "Assurance sur l'application en cours d'exécution",
        "Test d'intrusion"
      ],
      [
        "Défauts du code source",
        "SAST (boîte blanche)"
      ],
      [
        "500 constats d'analyse",
        "Prioriser par le risque, pas par le nombre"
      ],
      [
        "Fournisseur « conforme »",
        "Lire le rapport réel : périmètre, période, réserves"
      ],
      [
        "Superposition des tests",
        "SAST + DAST + test d'intrusion + analyses, chacun à sa place"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-115, Technical Guide to Information Security Testing",
        "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
      },
      {
        "title": "Rapports SOC 2 de l'AICPA",
        "url": "https://www.aicpa-cima.com/topic/audit-and-assurance/audit-and-assurance-greater-than-soc-2"
      },
      {
        "title": "OWASP Fuzzing",
        "url": "https://owasp.org/www-community/Fuzzing"
      }
    ]
  },
  'cissp-cap-d7': {
    "overview": [
      "Les scénarios du domaine 7 se produisent au pire moment possible — et l'examen vérifie si vos instincts suivent l'ordre de réponse aux incidents plutôt que la panique. Confiner d'abord, réfléchir ensuite, apprendre toujours.",
      "Ce capstone exerce la séquence confiner → éradiquer → reprendre, le tri des alertes par fidélité, et la revue des leçons apprises qui empêche la récidive."
    ],
    "learn": [
      {
        "heading": "Confiner avant de guérir",
        "body": [
          "Chiffrement actif, exfiltration active, déplacement latéral actif : isolez d'abord les systèmes touchés du réseau. Chaque minute de propagation multiplie la facture de reprise. La forensique, les sauvegardes et les blâmes attendent tous le confinement.",
          "L'éradication avant la reprise, sinon vous restaurez l'attaquant avec les données. Vérifiez que la cause racine a disparu avant de remettre les systèmes en service."
        ]
      },
      {
        "heading": "Trier par fidélité, clore en apprenant",
        "body": [
          "Toute alerte n'est pas un incident. Triez par fidélité et corroboration : un seul échec de connexion est du bruit ; la même IP qui échoue cinq cents fois est un dossier. Réglez le bruit, poursuivez le signal.",
          "L'étape la plus importante est la dernière : la revue des leçons apprises. Mettez à jour les guides d'intervention, les mesures et la surveillance à partir de ce que l'incident a enseigné, sinon il récidivera à l'heure prévue."
        ]
      },
      {
        "heading": "Comment aborder un scénario D7",
        "body": [
          "Les scénarios d'opérations décrivent souvent un incident en cours et demandent l'étape suivante. Utilisez la séquence de réponse aux incidents : détecter et analyser, puis confiner, puis éradiquer, puis reprendre, puis apprendre. Si l'attaque est active, le confinement précède la fin de l'enquête ; si elle est confinée, la conservation des preuves précède la reconstruction des systèmes. La reprise avant l'éradication invite l'attaquant à revenir.",
          "La manipulation des preuves a des règles fermes : collecter par ordre de volatilité, travailler sur des copies vérifiées (empreinte avant et après) et garder une chaîne de possession pour tout ce qui peut aller devant un tribunal. Notifiez selon le plan ; le conseiller juridique et la direction décident de la notification externe, pas l'analyste de quart.",
          "Pour les questions de continuité, la priorité est la sécurité des personnes, puis la restauration des fonctions métier les plus critiques dans l'ordre fixé par l'analyse d'impact sur l'activité, pas dans l'ordre où les TI tombent dessus."
        ]
      },
      {
        "heading": "Communication et horloge juridique",
        "body": [
          "Un incident est un problème de communication autant qu'un problème technique, et l'examen teste qui décide quoi. Le conseiller juridique et la direction générale décident de la notification externe — aux régulateurs, aux clients et aux forces de l'ordre — pas l'analyste de quart. Les obligations de notification sont fixées par la loi et le contrat, et elles portent des horloges : au titre du RGPD, une violation de données personnelles doit être signalée à l'autorité de contrôle dans les 72 heures suivant sa découverte. Manquez l'horloge et l'incident devient un échec de conformité par-dessus un échec de sécurité.",
          "Gardez la réponse elle-même hors du réseau compromis : utilisez des canaux hors bande pour la coordination, car un attaquant dans le système de messagerie lit le pont de conférence de l'incident. Après l'incident, la revue des leçons apprises est l'étape qui empêche le suivant — mettez à jour le guide d'intervention, corrigez la mesure qui a échoué et testez la correction. Les exercices sur table font le même travail avant un incident : faites parcourir un scénario sur papier à l'équipe pour que le premier vrai test ne soit pas la première fois que quelqu'un ouvre le plan."
        ]
      }
    ],
    "examples": [
      {
        "title": "Première heure d'un incident de rançongiciel",
        "code": "00:00  Déclarer l'incident ; ouvrir le pont ; assigner le commandant d'incident et le scribe\n00:05  Isoler les sous-réseaux touchés (confinement réseau EDR)\n00:15  Conserver : mémoire de 2 hôtes, journaux pare-feu + EDR\n00:20  Notifier le juridique et la direction par un canal hors bande\n00:30  Périmètre : quels comptes, quelles données, une exfiltration est-elle observée ?\n00:45  Confirmer que les sauvegardes sont intactes et hors ligne",
        "explanation": "Confiner d'abord, conserver les preuves, communiquer hors bande, puis établir le périmètre. Restaurer avant d'établir le périmètre ramène généralement l'attaquant avec les données."
      }
    ],
    "cheatSheet": [
      [
        "Attaque active MAINTENANT",
        "Isoler d'abord (confiner → éradiquer → reprendre)"
      ],
      [
        "Un seul échec de connexion",
        "Bruit — trier par fidélité et corroboration"
      ],
      [
        "Avant de clore un incident",
        "Revue des leçons apprises ; mettre à jour les guides"
      ],
      [
        "Éradication avant reprise",
        "Sinon vous restaurez aussi l'attaquant"
      ],
      [
        "Jouer avec le MTTR",
        "Vitesse de clôture < qualité de l'apprentissage"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-61, Computer Security Incident Handling Guide",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final"
      },
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "Aperçu de Microsoft Sentinel",
        "url": "https://learn.microsoft.com/en-us/azure/sentinel/overview"
      }
    ]
  },
  'cissp-cap-d8': {
    "overview": [
      "Les scénarios du domaine 8 testent si la sécurité est intégrée ou ajoutée après coup : ce qui se passe avant l'adoption d'une dépendance, ce qui se passe à l'instant où un secret fuit, et où dans le cycle de vie un bogue coûte le moins cher à tuer.",
      "Ce capstone exerce la diligence raisonnable sur la chaîne d'approvisionnement, la réponse à un déversement de secret et l'économie du shift-left."
    ],
    "learn": [
      {
        "heading": "Faire confiance, mais vérifier la chaîne d'approvisionnement",
        "body": [
          "Chaque dépendance est du code que vous n'avez pas écrit, qui s'exécute avec vos privilèges. Avant l'adoption : compatibilité de licence, santé de la maintenance (commits, mainteneurs, réponse aux problèmes) et vulnérabilités connues via la SCA. La popularité n'est pas la diligence.",
          "Générez et gardez un SBOM pour que, lorsque le prochain Log4Shell tombe, vous sachiez en quelques minutes si vous êtes exposé au lieu de le découvrir en quelques semaines."
        ]
      },
      {
        "heading": "Déversement de secret : révoquer d'abord, shift-left toujours",
        "body": [
          "Un secret dans le contrôle de version est compromis dès l'instant où il est poussé — les dépôts sont copiés, sauvegardés et mis en miroir. Révoquez et faites tourner immédiatement, déplacez vers un coffre-fort et ajoutez une analyse en pré-commit pour que cela ne puisse pas récidiver.",
          "Les bogues coûtent le moins cher là où ils naissent : la modélisation des menaces à la conception bat un constat de test d'intrusion, qui bat un correctif d'urgence en production. Le shift-left est de l'économie, pas de l'idéologie."
        ]
      },
      {
        "heading": "Comment aborder un scénario D8",
        "body": [
          "Les questions de sécurité logicielle récompensent l'intégration précoce de la sécurité. Un défaut trouvé dans les exigences ou la conception coûte beaucoup moins cher à corriger qu'un défaut trouvé en production ; les réponses qui ajoutent la modélisation des menaces, des normes de code sûr et des tests automatisés dans le pipeline battent donc généralement celles qui reposent sur un test d'intrusion final.",
          "Le code tiers fait partie de votre logiciel. Tenez une nomenclature logicielle (SBOM), analysez les dépendances à la recherche de vulnérabilités connues, épinglez et vérifiez les versions, et évaluez la maintenance et la licence d'une nouvelle bibliothèque avant de l'adopter. Pour les logiciels acquis ou le SaaS, demandez des preuves comme des résultats de tests de sécurité ou une attestation plutôt que l'assurance d'un fournisseur.",
          "Quand quelque chose tourne mal, confinez d'abord : un secret divulgué est révoqué et mis en rotation avant le nettoyage de l'historique, et une publication vulnérable est corrigée ou annulée avant la rédaction de l'analyse de cause racine."
        ]
      },
      {
        "heading": "La décision de dépendance, étape par étape",
        "body": [
          "Adopter une dépendance, c'est adopter le code, les mainteneurs et les vulnérabilités de quelqu'un d'autre. Avant qu'elle n'entre dans la construction, vérifiez la compatibilité de la licence avec votre produit, la santé de la maintenance — commits récents, mainteneurs réactifs, voie pour les correctifs de sécurité — et les vulnérabilités connues en elle et dans tout ce qu'elle tire. Épinglez les versions et gardez un fichier de verrouillage pour que la construction que vous avez testée soit celle que vous livrez ; une dépendance non épinglée peut changer sous vous entre le test et la publication.",
          "L'intégrité ne s'arrête pas au source. Signez les artefacts de publication pour que les consommateurs puissent vérifier ce qu'ils ont reçu, et préférez les constructions reproductibles, où le même source produit toujours le même binaire. Les protections à l'exécution comme un pare-feu applicatif web ou l'autoprotection applicative à l'exécution peuvent compenser une faiblesse connue, mais ce sont des mesures compensatoires, pas des corrections : la vulnérabilité est toujours dans le code, et la bonne réponse à long terme reste de la corriger."
        ]
      }
    ],
    "examples": [
      {
        "title": "Répondre à un secret commité",
        "code": "$ git log -p | grep -n 'AKIA'\n  commit 3f9a... +AWS_ACCESS_KEY_ID=AKIA...\n1. Revoke the key in IAM now (assume it is compromised)\n2. Review CloudTrail for its use since the commit time\n3. Move secrets to a vault; inject at runtime\n4. Add gitleaks as a pre-commit hook and in CI",
        "explanation": "Supprimer la ligne ne sert à rien : la clé est dans l'historique et dans chaque clone. Révoquez d'abord, enquêtez ensuite, puis corrigez le processus pour que cela ne puisse pas récidiver."
      }
    ],
    "cheatSheet": [
      [
        "Nouvelle dépendance",
        "Licence + maintenance + CVE (SCA) d'abord"
      ],
      [
        "Secret commité",
        "Révoquer MAINTENANT, coffre-fort, analyse en pré-commit"
      ],
      [
        "Correction de bogue la moins chère",
        "Exigences/conception — shift-left"
      ],
      [
        "SBOM",
        "Connaître votre exposition quand le prochain Log4Shell tombe"
      ],
      [
        "Popularité",
        "Pas une mesure de sécurité"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-218, Secure Software Development Framework",
        "url": "https://csrc.nist.gov/pubs/sp/800/218/final"
      },
      {
        "title": "Nomenclature logicielle de la CISA",
        "url": "https://www.cisa.gov/sbom"
      },
      {
        "title": "OWASP API Security Top 10 (2023)",
        "url": "https://owasp.org/API-Security/editions/2023/en/0x11-t10/"
      }
    ]
  },
};
