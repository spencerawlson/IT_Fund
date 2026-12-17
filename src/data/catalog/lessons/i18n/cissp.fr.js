// Traduction fr-FR des leçons CISSP — source d'auteur uniquement (voir security.fr.js).
// Structure strictement parallèle à ../cissp.js.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
// Traduction fr-FR (français de France) des leçons CISSP traduites
// (cissp-mindset, cissp-d1, cissp-d1b à cissp-d5). Structure strictement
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

};
