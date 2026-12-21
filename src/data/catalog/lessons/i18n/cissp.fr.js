// Traduction fr-FR des leçons CISSP — source d'auteur uniquement (voir security.fr.js).
// Structure strictement parallèle à ../cissp.js.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
// Traduction fr-FR (français de France) des leçons CISSP traduites
// (cissp-mindset, cissp-d1, cissp-d1b à cissp-d8, cissp-d3b/d4b/d5b/d6b,
// cissp-cap-d1 à cissp-cap-d8 — les 23 leçons CISSP ; les quatre leçons
// en profondeur traduites le 2026-12-19, file vide). Structure strictement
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
      {
        heading: "Objectif 1.3 — Référentiels de gouvernance en pratique",
        body: [
          "La gouvernance aligne la fonction sécurité sur la stratégie, les objectifs et l’appétit pour le risque, avec des responsables nommés et une voie d’escalade vers le conseil. Les référentiels sont des outils d’alignement, pas des badges : ISO/IEC 27001 structure un SMSI, les publications NIST donnent le langage des mesures et du risque, COBIT gouverne les décisions informatiques d’entreprise, SABSA construit l’architecture de sécurité depuis les exigences métier, PCI DSS lie les paiements par carte, et FedRAMP autorise les services cloud pour l’usage fédéral américain.",
          "La tâche managériale est de cartographier, pas de collectionner. Pour chaque référentiel adopté, nommez les décisions qu’il éclaire, le responsable qui en répond, les mesures que le conseil examine, et ses recoupements avec d’autres référentiels pour ne pas auditer deux fois la même mesure. La due diligence est l’enquête avant décision ; le due care est agir raisonnablement sur ce que vous avez trouvé — la gouvernance échoue quand une moitié manque.",
        ],
      },
      {
        heading: "Objectif 1.4 — Vie privée, frontières et propriété intellectuelle",
        body: [
          "Le droit de la vie privée suit la donnée et la personne, pas seulement votre bureau. RGPD, loi californienne, PIPL chinoise, POPIA sud-africaine et PIPEDA canadienne diffèrent en portée, droits et délais de notification, mais partagent limitation de finalité, base légale, minimisation et responsabilité. Le flux transfrontalier ajoute mécanismes de transfert et souveraineté : où la donnée est stockée, quels tribunaux peuvent la contraindre et quels sous-traitants la touchent doivent être tranchés avant qu’un fournisseur déplace le traitement dans un autre pays.",
          "Propriété intellectuelle et contrôles commerciaux relèvent du même objectif. Droit d’auteur, brevet, marque et secret commercial protègent des choses différentes pour des durées différentes, variables selon la juridiction — nommez la juridiction avant de citer un nombre d’années. Les contrôles d’import-export peuvent restreindre la cryptographie forte et les technologies à double usage. La bonne réponse met revue juridique et base documentée avant la commodité technique.",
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
      {
        heading: "Objectif 1.2 — Cinq piliers, pas trois",
        body: [
          "Confidentialité, intégrité et disponibilité ne sont que trois des cinq piliers. L’authenticité prouve qu’une personne, un appareil ou un enregistrement est bien ce qu’il prétend être, et la non-répudiation empêche un émetteur de nier ensuite une action accomplie. Une instruction de paiement signée montre la différence : le chiffrement protège la confidentialité en transit, une somme de contrôle appuie l’intégrité, mais la signature liée à une identité vérifiée donne authenticité et non-répudiation en cas de contestation.",
          "Les scénarios d’examen testent quel pilier une mesure livre réellement. Sauvegardes et redondance servent la disponibilité, pas l’authenticité. Le contrôle d’accès sert la confidentialité, pas la non-répudiation. Quand une question parle de déni, d’approbation contestée ou de preuve d’origine, cherchez signatures numériques, horodatage de confiance et journaux infalsifiables — et vérifiez que clés et identités ont été correctement établies, sinon la preuve s’effondre.",
        ],
      },
      {
        heading: "Objectif 1.5 — Types d’enquête",
        body: [
          "Enquêtes administrative, pénale, civile, réglementaire et sectorielle diffèrent par qui mène, quels pouvoirs s’appliquent, quel niveau de preuve vaut et qui doit être notifié. Une enquête RH sur des frais est administrative, régie par la politique d’emploi. Le vol est pénal, avec pouvoirs policiers et preuve hors de tout doute raisonnable. Un litige contractuel est civil, tranché à la prépondérance des probabilités. Un régulateur contraint les dossiers par la loi, et un organisme sectoriel impose ses normes par contrat.",
          "Choisir le mauvais type abîme le dossier : interroger un suspect avant avis juridique, fouiller des appareils personnels sans autorité, ou détruire des dossiers qu’un régulateur peut contraindre. Décidez le type tôt avec un juriste, préservez les preuves au niveau le plus strict probable, limitez la connaissance au besoin d’en connaître, et consignez la chaîne de possession dès la première collecte. Les enquêtes parallèles doivent être coordonnées pour ne pas se contaminer.",
        ],
      },
      {
        heading: "Objectif 1.12 — Sensibilisation qui change les comportements",
        body: [
          "Un programme de sensibilisation, éducation et formation se conçoit, il ne s’annonce pas. Segmentez les publics par rôle et risque, avec des méthodes adaptées : simulations d’hameçonnage avec accompagnement, champions sécurité dans les équipes métier, gamification quand elle motive vraiment, et éducation ciblée pour développeurs, dirigeants et utilisateurs privilégiés. Les revues de contenu doivent suivre les technologies et tendances émergentes comme l’hameçonnage généré par IA, les arnaques crypto et la fraude blockchain, sinon la formation enseigne l’attaque de l’an passé.",
          "Mesurez l’efficacité par le comportement, pas la présence. Suivez taux et qualité des signalements, délai de signalement, résultats d’accompagnement des cliqueurs répétés et motifs d’incidents réels, puis ajustez le contenu. Classements punitifs et pénalités sur bonus suppriment les signalements et enseignent la dissimulation. Le programme réussit quand le personnel signale tôt, que les managers renforcent et que les leçons des incidents nourrissent le cycle suivant.",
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
      {
        heading: "Objectif 2.5 — Fin de vie, fin de support",
        body: [
          "Fin de vie et fin de support sont des risques différents. Fin de vie signifie que le produit n’est plus vendu ni développé ; fin de support signifie que correctifs de sécurité et aide fournisseur cessent, moment où l’actif devient une vulnérabilité permanente. Les décisions de rétention couvrent les deux : combien de temps garder actif et données, quelles mesures compensatoires l’isolent entre-temps, et quoi le remplace avant la fin du support.",
          "Les actifs non supportés exigent une exception encadrée, pas une tolérance silencieuse : inventoriez-les, segmentez-les, restreignez les données qu’ils peuvent porter, surveillez-les davantage, et consignez responsable, date d’expiration et plan de remplacement financé. La rétention des données s’applique toujours — les dossiers d’un système retiré peuvent devoir migrer sous obligation légale, et les médias quittant le contrôle exigent une sanitisation selon leur classification.",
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
      {
        heading: "Objectif 3.9 — Mesures d’installation qui tiennent",
        body: [
          "Les mesures d’installation protègent les conditions dont les systèmes ont besoin : alimentation redondante et génération de secours, HVAC dimensionné pour la charge thermique avec détection de fuite, prévention, détection et suppression d’incendie mettant la vie d’abord, et surveillance environnementale eau, fumée et température. Armoires de câblage et répartiteurs intermédiaires exigent le même contrôle d’accès que les salles serveurs, car l’accès réseau là est l’accès réseau partout.",
          "Stockage de médias et de preuves exige un espace contrôlé, journalisé, résistant au feu, à entrée restreinte. Zones restreintes et de travail séparent visiteurs, nettoyeurs et fournisseurs des fonctions critiques, avec escorte et vérification de badges réelles. Testez les mesures : un générateur jamais chargé, une suppression jamais inspectée et une porte calée ouverte sont des constats, pas des mesures.",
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

  'cissp-d3b': {
    "cheatSheet": [
      [
        "Objectifs",
        "3.2 modèles, 3.3 choix des mesures, 3.6 crypto, 3.7 cryptanalyse, 3.8/3.9 site, 3.10 cycle de vie"
      ],
      [
        "Garde des clés",
        "HSM/KMS, séparée des données, double contrôle"
      ],
      [
        "Exposition de clé soupçonnée",
        "Rotation/révocation immédiate, sans attendre le calendrier"
      ],
      [
        "Récolter maintenant, déchiffrer plus tard",
        "Inventorier les données de longue durée, planifier la migration post-quantique"
      ],
      [
        "BLP / Biba",
        "Confidentialité / intégrité — une propriété chacun"
      ],
      [
        "Moniteur de référence",
        "Inviolable, toujours invoqué, vérifiable"
      ],
      [
        "EAL",
        "Rigueur de l'assurance d'évaluation, pas solidité"
      ],
      [
        "ICS/embarqué",
        "Segmenter, flux à sens unique, surveiller, corriger les achats"
      ],
      [
        "HYOK",
        "Quorum du client seulement ; le fournisseur ne peut pas déchiffrer"
      ],
      [
        "Site de repli",
        "Hors de l'empreinte de sinistre du site principal"
      ]
    ],
    "examples": [
      {
        "code": "Option              Qui peut déchiffrer seul ?   Accès fournisseur ?\n------------------  --------------------------   ------------------\nClé en base         Toute personne avec BDD+app  Oui\nKMS du fournisseur  Systèmes du fournisseur      Oui, par conception\nBYOK en HSM cloud   Service cloud sur demande    Limité\nHYOK HSM externe    Quorum du client seulement   Non",
        "explanation": "Choisissez selon qui doit être incapable de déchiffrer, pas selon la commodité.",
        "title": "Décision de garde"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-57, gestion des clés",
        "url": "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"
      },
      {
        "title": "FIPS 140-3, validation des modules cryptographiques",
        "url": "https://csrc.nist.gov/pubs/fips/140-3/final"
      },
      {
        "title": "NIST SP 800-82, sécurité OT",
        "url": "https://csrc.nist.gov/pubs/sp/800/82/r3/final"
      }
    ],
    "learn": [
      {
        "body": [
          "Chiffrer avec la clé à côté des données, c'est de la décoration. La question d'architecture est la garde : qui peut utiliser la clé, avec quel quorum, avec quel audit, et que se passe-t-il quand cette personne part. Les modules de sécurité matériels (hardware security modules, HSM) et les services de clés gérés existent pour que le matériel de clé n'apparaisse jamais dans la mémoire d'une application ni dans une ligne de base de données ; le double contrôle (dual control) et la connaissance partagée (split knowledge) existent pour qu'aucune personne seule — contrainte, négligente ou malveillante — ne puisse reconstruire une clé racine.",
          "Planifiez tout le cycle de vie avant de générer la première clé : génération avec une source aléatoire éprouvée, distribution, stockage séparé des données, rotation selon le calendrier et immédiatement en cas d'exposition soupçonnée, sauvegarde sous le même quorum, et destruction attestée et enregistrée. L'agilité cryptographique (crypto-agility) appartient au même plan : les algorithmes vieillissent, et les données qui doivent rester secrètes pendant des décennies font face dès aujourd'hui à la collecte « récolter maintenant, déchiffrer plus tard » (harvest-now-decrypt-later), ce qui explique pourquoi la migration post-quantique commence par l'inventaire des endroits où la cryptographie à clé publique protège des données de longue durée."
        ],
        "heading": "Objectif 3.6 — La garde des clés est la mesure de sécurité"
      },
      {
        "body": [
          "Bell-LaPadula protège la confidentialité et ne dit rien de l'intégrité ; Biba protège l'intégrité et ne dit rien de la confidentialité ; Clark-Wilson ajoute les transactions bien formées et la séparation des tâches pour l'intégrité commerciale ; Brewer-Nash fait dépendre l'accès de l'historique pour prévenir les conflits d'intérêts. Les pièges de l'examen associent un modèle correct à la mauvaise propriété — nommez d'abord la propriété, puis le modèle.",
          "Sous chaque modèle se trouve le moniteur de référence (reference monitor) : inviolable, toujours invoqué, assez petit pour être vérifié. La médiation complète signifie aucun contournement pour la performance, aucune porte dérobée d'administrateur, aucune décision en cache qui survit à son contexte. La confiance zéro (zero trust) est la même idée à l'échelle du réseau : authentifier et autoriser à chaque requête, avec l'appareil et le contexte, jamais selon l'emplacement ni selon une connexion de ce matin."
        ],
        "heading": "Objectif 3.2 — Les modèles résolvent une propriété à la fois"
      },
      {
        "body": [
          "Les niveaux d'assurance d'évaluation (Evaluation Assurance Levels, EAL) des Critères communs (Common Criteria) mesurent la rigueur avec laquelle un produit a été évalué, pas la solidité de ses fonctions. Un EAL plus élevé donne plus d'assurance sur les affirmations formulées ; il ne transforme pas une conception faible en conception solide, et il ne remplace pas votre propre revue d'architecture.",
          "Les systèmes embarqués et industriels brisent l'hypothèse « tout corriger » : identifiants codés en dur, protocoles non authentifiés et durées de service de dix ans y sont normaux. La réponse managériale est une architecture compensatoire — cellules segmentées, flux de données à sens unique, hôtes de rebond (jump hosts), listes d'autorisation et surveillance — plus des exigences d'achat pour que la génération de remplacement arrive gérable. Dans le cloud, la même question de garde revient : clés gérées par le fournisseur, apportez votre propre clé (bring-your-own-key, BYOK) et gardez votre propre clé (hold-your-own-key, HYOK) diffèrent selon qui peut réellement utiliser la clé, et seule la dernière laisse le fournisseur incapable de déchiffrer."
        ],
        "heading": "Objectifs 3.4/3.5 — Évaluation, systèmes embarqués et architecture cloud"
      },
      {
        "body": [
          "La conception physique, c'est la défense en profondeur avec des murs : espace public au périmètre, fonctions sensibles au cœur, chaque couche exigeant un justificatif plus fort et laissant une trace. Le choix du site en fait partie — une installation de secours partageant la plaine inondable, l'alimentation électrique ou la zone d'incendie du site principal n'est pas un site de repli, aussi bonnes que soient ses baies.",
          "La sécurité des personnes prime sur l'équipement dans chaque décision d'extinction, et la conception compte quand même : les systèmes à préaction et les agents propres protègent les personnes sans faire d'un déclenchement accidentel le sinistre. La prévention de la criminalité par l'aménagement du milieu (Crime Prevention Through Environmental Design, CPTED) — éclairage, lignes de vue, aménagement paysager, définition territoriale — dissuade avant même qu'une serrure soit mise à l'épreuve."
        ],
        "heading": "Objectifs 3.8/3.9 — Le bâtiment est une mesure en couches"
      },
      {
        "body": [
          "Clés : garde séparée des données, HSM/KMS, double contrôle, rotation dès le soupçon, migration post-quantique planifiée selon la durée de secret. Modèles : BLP confidentialité, Biba intégrité, Clark-Wilson transactions et séparation des tâches, Brewer-Nash conflits. Moniteur de référence : inviolable, toujours invoqué, vérifiable ; médiation complète, aucun contournement. Évaluation : l'EAL est la rigueur de l'assurance, pas la solidité. Systèmes incorrigibles : segmenter, flux à sens unique, surveiller, corriger les achats. Physique : couches de l'extérieur vers l'intérieur, site de repli hors de l'empreinte du sinistre, sécurité des personnes d'abord.",
          "Scénario de labo écrit : un hôpital exploite des appareils d'imagerie avec des mots de passe codés en dur sur le même réseau que la facturation, les clés de l'archive se trouvent dans la base de données de l'archive, et la salle de secours est de l'autre côté du couloir. Décidez, dans l'ordre, ce que vous isolez aujourd'hui, quelle garde vous déplacez ce trimestre, et ce que vous écrivez dans le prochain achat — puis défendez chaque choix par numéro d'objectif."
        ],
        "heading": "Essentiel de l'examen — récapitulatif à haut rendement"
      },
      {
        heading: "Objectif 3.3 — Choisir les mesures depuis les exigences",
        body: [
          "Le choix des mesures part des exigences de sécurité du système : classification des données, obligations réglementaires, objectifs de reprise, modèle de menace et propriétés de sécurité à prouver. Tracez chaque exigence vers des mesures candidates, comparez efficacité, coût, utilisabilité et risque résiduel, puis consignez pourquoi l’ensemble choisi satisfait l’exigence. Acheter d’abord un lot standard et y mapper les exigences ensuite inverse la logique et laisse des trous sans responsable.",
          "Les exigences décident aussi quoi ne pas acheter. Si les données patient doivent rester au pays et revenir en quatre heures, épinglage régional, garde des clés et restauration testée sont les mesures choisies ; un outil à la mode ne satisfaisant ni l’une ni l’autre n’en est pas une. Revisitez le choix quand exigences, menaces ou architecture changent, et testez que chaque mesure fonctionne toujours comme conçue.",
        ],
      },
      {
        heading: "Objectif 3.6 — Algorithmes et PKI en un passage",
        body: [
          "Le chiffrement symétrique comme AES utilise une clé partagée et va vite pour les gros volumes ; les méthodes asymétriques comme RSA et la cryptographie sur courbes elliptiques utilisent des paires de clés pour échange, signatures et identité. Diffie-Hellman convient d’un secret partagé sur un canal non fiable, et les signatures numériques prouvent origine et intégrité, pas confidentialité. Le hachage prouve l’intégrité, jamais le secret. Le choix d’algorithme suit durée de vie des données, performance et crypto-agilité, y compris la migration post-quantique pour les secrets durables.",
          "L’infrastructure à clés publiques rend ces clés dignes de confiance : une autorité de certification émet des certificats liant identité et clé publique, l’enregistrement vérifie le demandeur, et la révocation par CRL ou OCSP retire la confiance quand une clé est compromise. Les échecs managériaux sont certificats expirés, départs non révoqués, clés stockées près des données et absence d’inventaire de ce que la cryptographie protège.",
        ],
      },
      {
        heading: "Objectif 3.7 — Attaques cryptanalytiques",
        body: [
          "La cryptanalyse attaque les mathématiques ou l’implémentation. L’attaquant à chiffré seul travaille depuis la sortie interceptée ; à texte clair connu, il détient des paires ; à texte clair ou chiffré choisi, il soumet des entrées et observe les résultats ; l’analyse de fréquence exploite les motifs des chiffrements faibles. La force brute essaie les clés jusqu’à trouver la bonne, d’où l’importance de la longueur de clé et de l’entropie des mots de passe plutôt que du secret de l’algorithme.",
          "Les attaques d’implémentation contournent des mathématiques fortes : canaux auxiliaires fuyant par temps, puissance ou cache, injection de fautes perturbant le matériel jusqu’à révéler les clés, homme du milieu défaisant un échange de clés non authentifié, pass-the-hash réutilisant du matériel d’identification volé, et exploitation Kerberos abusant tickets et clés de service faibles. Le rançongiciel utilise la cryptographie contre la disponibilité. La défense combine algorithmes éprouvés, implémentation correcte, garde des clés et authentification du protocole.",
        ],
      },
      {
        heading: "Objectif 3.8 — Principes de conception des sites",
        body: [
          "La conception des sites et installations applique la défense en couches au lieu : choisissez un site loin des zones inondables, dangers chimiques et ciblage évident, puis arrangez zones publiques, restreintes et critiques pour que chaque couche exige un justificatif plus fort et laisse une trace. La prévention du crime par l’environnement utilise éclairage, lignes de vue, paysagement et définition territoriale claire pour dissuader et exposer l’intrusion avant qu’une serrure soit testée.",
          "Les décisions de conception se rattrapent mal, donc elles appartiennent aux exigences : flux visiteurs ne traversant jamais les zones serveurs, quais de livraison séparés des bureaux, installations de secours hors de l’empreinte du sinistre principal, et espace d’expansion ne forçant pas les fonctions sensibles en zones publiques. Une belle mesure dans un bâtiment mal situé reste un bâtiment mal situé.",
        ],
      },
      {
        heading: "Objectif 3.10 — Cycle de vie du système d’information",
        body: [
          "Le cycle de vie du système d’information est plus large que le développement logiciel : besoins et exigences des parties, analyse des exigences, conception d’architecture, développement ou implémentation, intégration, vérification et validation, transition vers les opérations, exploitation et maintenance, puis retrait et élimination. Le travail de sécurité appartient à chaque étape, de la classification des données avant conception à la sanitisation des médias à l’élimination.",
          "Le retrait teste la discipline du cycle. Les systèmes retirés laissent données, licences, règles pare-feu, comptes et entrées réseau orphelins que attaquants et auditeurs trouvent. Un retrait encadré migre les dossiers sous rétention et obligation légale, révoque accès et certificats, retire les règles, sanitise les médias et consigne qui a approuvé chaque étape.",
        ],
      },
    ],
    "overview": [
      "Objectifs couverts (référentiel ISC2, en vigueur le 15 avril 2024) : 3.2 modèles de sécurité ; 3.3 choix des mesures selon les exigences ; 3.5 vulnérabilités d’architecture ; 3.6 solutions cryptographiques ; 3.7 attaques cryptanalytiques ; 3.8 conception des sites ; 3.10 cycle de vie du système.2 cryptographie et gestion des clés ; 3.3 conception de la sécurité physique et des sites ; 3.4 architecture sécurisée des systèmes et du cloud. Cette leçon en profondeur suppose le socle du domaine 3 acquis et va là où une seule leçon ne peut pas aller : la garde des clés, les limites des modèles, l'assurance de l'évaluation, les systèmes impossibles à corriger et les bâtiments comme mesure de sécurité.",
      "Comment utiliser cette leçon : lisez pour les décisions, pas pour les définitions. Chaque section se termine par un choix qu'un responsable de la sécurité doit défendre — où vivent les clés, quelle propriété de modèle manque, ce qu'une note d'évaluation ne prouve pas, et comment protéger un système que vous ne pouvez pas changer."
    ]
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

  'cissp-d4b': {
      "cheatSheet": [
        [
          "Objectifs",
          "4.1 architecture, 4.2 composants, 4.3 canaux"
        ],
        [
          "Piège multicouche",
          "Le chiffrement interne aveugle les points d'inspection externes"
        ],
        [
          "Règle des convergents",
          "Support partagé : isolation réintroduite ; la QoS n'est pas la sécurité"
        ],
        [
          "Segmentation",
          "Plus petite conversation nécessaire ; microsegmenter par charge"
        ],
        [
          "Règle de bascule",
          "Les chemins de secours gardent la même politique, sans la contourner"
        ],
        [
          "Redondance",
          "Défaillances indépendantes seulement ; config partagée, destin partagé"
        ],
        [
          "Honnêteté des supports",
          "La fibre est résilience, la cryptographie est confidentialité"
        ],
        [
          "Défaillance du NAC",
          "Basculer vers la remédiation, jamais ouvert sur le LAN"
        ],
        [
          "Tunnel partagé",
          "Trafic contourné non inspecté : accepter explicitement ou router"
        ],
        [
          "Accès des tiers",
          "Limité dans le temps, par système, MFA, approuvé, journalisé"
        ],
        [
          "DDoS volumétrique",
          "Absorbé en amont ; la saturation du lien bat le filtrage local"
        ],
        [
          "Abus de confiance",
          "Usurpation, détournement, DNS, jumeaux : vérifier, puis surveiller"
        ]
      ],
      "examples": [
        {
          "code": "Chemin                       Voit / fait confiance      Réponse de conception\n---------------------------  -------------------------  ------------------------------\nTLS dans un tunnel IPsec     IDS : texte chiffré seul   Détecter au terminal/passerelle\nPoste -> baie de stockage    LAN plat, étiquettes QoS   Segmenter ; QoS n'est pas autorisation\nPartant connaît la clé Wi-Fi Secret partagé, révocation 802.1X, certificats par utilisateur\nSaaS + DNS en tunnel partagé Contourne inspection/journ. Le router, ou couvrir le contournement\nVPN fournisseur permanent     Portée tierce permanente   Limité dans le temps, par système, journalisé\nLien de bascule 5G           Contourne règles du siège Même tunnel et politique qu'Internet\nAttaque directe sur origine  CDN/WAF entièrement contournés Origine : sortie CDN seulement",
          "explanation": "Pour chaque chemin, demandez ce que la mesure qui s'y trouve peut réellement voir et quelle confiance elle retire réellement. La plupart des constats réseau sont des chemins que personne n'a dessinés.",
          "title": "Qui peut atteindre quoi, et que peut voir la mesure ?"
        }
      ],
      "further_reading": [
        {
          "title": "NIST SP 800-207, architecture à confiance zéro",
          "url": "https://csrc.nist.gov/pubs/sp/800/207/final"
        },
        {
          "title": "NIST SP 800-41, lignes directrices sur les pare-feu et leur politique",
          "url": "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
        },
        {
          "title": "RFC 8446, le protocole Transport Layer Security",
          "url": "https://www.rfc-editor.org/rfc/rfc8446"
        }
      ],
      "learn": [
        {
          "body": [
            "Les modèles OSI et TCP/IP ne sont pas des questions de culture générale ; ils vous disent où une mesure peut agir et ce qu'elle peut voir. IPsec, à la couche réseau, protège tout ce qui est au-dessus et aveugle tout ce qui se trouve entre les passerelles. TLS protège une conversation applicative et laisse visibles les adresses, les horaires et les volumes. DNSSEC authentifie les réponses sans cacher les questions, tandis que le DNS chiffré cache les questions et peut aveugler votre propre supervision. Les protocoles multicouches aggravent cela : TLS dans un tunnel IPsec est une protection forte et un point d'inspection aveugle, un tunnel dans un tunnel cache le réseau interne à l'opérateur externe, et une encapsulation qui contourne une règle de pare-feu est un défaut de conception, pas une astuce habile. Placez la détection là où le texte en clair pertinent existe légitimement — terminaux, passerelles applicatives, proxys tenant compte de l'identité — et ne supposez jamais qu'une mesure voit le trafic simplement parce que le trafic passe près d'elle.",
            "Les protocoles sécurisés se choisissent par canal, pas par habitude : SSH plutôt que Telnet, SFTP plutôt que FTP, SNMPv3 plutôt que les chaînes de communauté, LDAPS, HTTPS, et des plans de gestion authentifiés et chiffrés pour les équipements réseau eux-mêmes. Les protocoles convergents — voix, stockage et données utilisateurs partageant Ethernet et IP — font s'effondrer des séparations que la physique fournissait autrefois, si bien que la segmentation, la qualité de service et l'authentification doivent être réintroduites par conception ; la QoS priorise, elle n'autorise jamais. Le sans-fil et le cellulaire sont des transports, pas des zones de confiance : WPA3-Enterprise avec certificats par utilisateur, 5G privée ou publique traitée comme non fiable jusqu'à ce qu'elle soit tunnelisée et inspectée, et réseaux de diffusion de contenu qui ne protègent les origines que lorsque l'origine refuse le trafic direct. L'architecture est la discipline qui rend ces affirmations vraies sur le schéma et dans la configuration."
          ],
          "heading": "Objectif 4.1 — Architecture : modèles, protocoles et ce que le chiffrement cache"
        },
        {
          "body": [
            "La segmentation est le moment où l'architecture devient une arithmétique du risque. Chaque chemin que vous autorisez est un chemin qu'un attaquant hérite après la première compromission, si bien que la question de conception n'est jamais « ces systèmes peuvent-ils se parler ? » mais « quelle est la plus petite conversation dont cette fonction a besoin ? » La microsegmentation applique cette question par charge de travail, avec une politique tenant compte de l'identité au lieu de plages d'adresses qui dérivent. Une DMZ garde sa place pour les services exposés au public, les interfaces de gestion appartiennent à un plan distinct accessible uniquement par des points d'entrée renforcés et supervisés, et les invités, l'IoT, la voix, le stockage et la technologie opérationnelle reçoivent chacun des limites adaptées au peu de confiance qu'on peut leur accorder et à la difficulté de les corriger.",
            "Deux modes de défaillance reviennent sans cesse. Le premier est la segmentation par étiquette : des VLAN dessinés sur un schéma avec des règles permissives entre eux, un réseau plat derrière un périmètre fort, ou un trafic est-ouest que personne n'inspecte parce que le pare-feu ne surveille que le nord-sud. Le second est la bascule qui abandonne la conception : un lien de secours, un chemin cellulaire ou une sortie directe vers le cloud qui contourne l'inspection précisément lorsque l'organisation est sous tension et la moins observante. Testez les chemins, y compris ceux d'urgence. Une limite qui n'existe que dans la configuration principale est un espoir, et l'examen traite l'espoir comme un distracteur."
          ],
          "heading": "Objectif 4.1 — Segmentation : la décision du rayon d'impact"
        },
        {
          "body": [
            "Les composants sécurisés commencent par le cycle de vie et la défaillance. Le matériel redondant ne supprime un point de défaillance unique que lorsque les défaillances sont indépendantes : une paire en haute disponibilité recevant la même poussée de configuration défectueuse, partageant une alimentation, un fournisseur en amont ou un plan de gestion, est une seule défaillance portant deux châssis. Les pare-feu, commutateurs et points d'accès en fin de vie qui ne reçoivent plus de correctifs de sécurité ne « fonctionnent » pas encore ; ce sont des équipements de bordure incorrigibles aux failles publiées, à remplacer ou à isoler derrière des mesures compensatoires avec un plan daté. Le choix des supports de transmission suit la même honnêteté : la fibre résiste mieux que le cuivre aux écoutes et aux interférences et a sa place sur les liaisons sensibles ou exposées, le sans-fil est un support partagé que quiconque à portée peut entendre, et aucun de ces faits ne remplace le chiffrement — le support est la résilience, la cryptographie est la confidentialité.",
            "Le contrôle d'accès réseau décide qui et quoi peut se joindre au réseau, et son mode de défaillance est révélateur. 802.1X avec authentification par certificat admet les utilisateurs et appareils connus ; les contrôles de posture, le profilage et l'isolation des invités traitent le reste ; et lorsque le service d'authentification est injoignable, les ports basculent vers un segment de remédiation restreint, jamais ouverts sur tout le LAN. La sécurité des terminaux complète le tableau des composants parce que le terminal est l'endroit où les canaux chiffrés se terminent : agents gérés, chiffrement de disque, pare-feu hôtes et correctifs sont en effet des mesures réseau, puisqu'un terminal compromis emprunte chaque canal légitime que vous avez construit. Un appareil de prestataire non géré mérite un accès par application avec contrôles de posture, pas une place sur le réseau."
          ],
          "heading": "Objectif 4.2 — Composants : matériel, supports, admission, terminaux"
        },
        {
          "body": [
            "Chaque canal de communication transporte ses propres données et ses propres abus. La voix sur IP exige une signalisation et des médias chiffrés et des enregistrements authentifiés, faute de quoi écoutes, fraude téléphonique et détournement d'enregistrement suivent ; la collaboration multimédia crée des enregistrements, des transcriptions et des exports de discussion dont la classification, la conservation, l'utilisation par le fournisseur et le consentement des participants doivent être réglés avant le déploiement, pas découverts dans une page de réglages. Les communications de données héritent de la même discipline : protégez le canal de façon adaptée aux données, authentifiez les deux extrémités lorsque le risque l'exige, et rappelez-vous qu'un canal que vous ne pouvez pas inspecter est un canal auquel vous avez choisi de faire confiance.",
            "L'accès distant est la version la plus tranchante de ce choix. Un VPN traditionnel étend le réseau à l'utilisateur ; le tunnel partagé (split tunnelling) décide ensuite quel trafic contourne l'inspection, le contrôle DNS et la journalisation, et ce contournement doit être une acceptation explicite du risque couverte par des mesures sur le terminal, pas un réglage de performance par défaut. L'accès réseau à confiance zéro (ZTNA) accorde une portée par application après contrôles d'identité et d'appareil et ne dépose jamais l'utilisateur « sur le réseau ». Les réseaux virtualisés — sortie directe SD-WAN, application SASE à la bordure — déplacent le périmètre vers chaque agence et chaque portable, si bien que la politique doit être gérée centralement et tenir compte de l'identité, faute de quoi cinquante agences deviennent cinquante périmètres. La connectivité des tiers reçoit le traitement le plus strict de tous : pas de VPN fournisseur permanent vers la production, mais un accès limité dans le temps, par système, avec approbation, authentification multifacteur, journalisation de session et un contrat qui le dit."
          ],
          "heading": "Objectif 4.3 — Canaux : voix, collaboration, accès distant et tiers"
        },
        {
          "body": [
            "Les attaques réseau s'atténuent là où elles opèrent, et les couches mal assorties sont la mauvaise réponse classique. Le déni de service distribué volumétrique sature votre lien avant que votre pare-feu puisse aider, si bien que l'absorption vit en amont, chez les fournisseurs, les services de nettoyage, l'anycast et la capacité CDN ; les inondations à la couche applicative se traitent à la bordure par limitation de débit et pare-feu applicatif web. L'usurpation abuse de la confiance dans les adresses : la validation des adresses sources et le filtrage en sortie empêchent votre réseau de lancer du trafic usurpé, la surveillance DHCP (DHCP snooping) avec inspection ARP dynamique empêche l'interception sur le LAN, et l'authentification du courrier empêche l'usurpation de domaine. Le détournement abuse de la confiance dans le routage et les sessions : autorisation d'origine de route RPKI et surveillance des annonces pour BGP, jetons de session protégés et TLS pour le type applicatif.",
            "Les attaques DNS et sans-fil abusent de canaux dont tout le monde a besoin. L'empoisonnement de cache trouve sa réponse dans la validation DNSSEC, la tunnelisation et l'exfiltration dans les résolveurs approuvés, le contrôle en sortie et la surveillance des requêtes, et le DNS-over-HTTPS incontrôlé dans une politique qui garde la résolution visible pour l'organisation. Les points d'accès jumeaux maléfiques (evil twin) réussissent lorsque les clients ne valident pas le certificat du serveur d'authentification ; les points d'accès pirates réussissent lorsque personne ne regarde. Les attaques sur le chemin (on-path) réussissent en général là où l'authentification est optionnelle, où les certificats sont acceptés sans critique, ou où des protocoles en clair survivent « à l'intérieur » du réseau. Le schéma de gestion est constant : nommez la confiance dont on abuse, retirez-la ou vérifiez-la, et surveillez la tentative — former les utilisateurs à être prudents est la couche la plus faible, jamais la conception."
          ],
          "heading": "Attaques (Objectifs 4.1–4.3) — Atténuer : atténuer à la couche où elles vivent"
        },
        {
          "body": [
            "Architecture : les modèles localisent les mesures et leur aveuglement ; le chiffrement multicouche cache le trafic interne à l'inspection externe ; les services convergents exigent une isolation réintroduite par conception ; les chemins sans-fil, cellulaires et CDN sont non fiables jusqu'à preuve du contraire ; la segmentation limite le rayon d'impact, microsegmentation par charge de travail, gestion sur son propre plan, la bascule ne doit pas contourner la politique. Composants : la redondance exige l'indépendance, le matériel de bordure en fin de vie est remplacé ou isolé, la fibre est résilience et non confidentialité, le NAC bascule vers la remédiation et jamais ouvert, les terminaux non gérés obtiennent des applications et non des réseaux. Canaux : voix et collaboration sont des données avec des enregistrements ; le tunnel partagé est une acceptation explicite du risque ; ZTNA plutôt que VPN large ; SD-WAN/SASE exige une politique centrale tenant compte de l'identité ; accès fournisseur limité dans le temps, par système, journalisé. Attaques : DDoS volumétrique absorbé en amont, usurpation traitée par validation et liaisons d'inspection, détournement BGP par RPKI et surveillance, DNS par validation plus contrôle en sortie, jumeaux maléfiques par validation de certificat.",
            "Scénario de labo écrit : une entreprise fait passer TLS dans des tunnels site à site dans lesquels son IDS ne voit rien, voix et stockage sur un LAN plat, une clé sans-fil partagée connue des partants, un VPN à tunnel partagé avec DNS non géré, un VPN fournisseur permanent et une bascule 5G qui contourne le pare-feu. Classez les corrections par rayon d'impact, nommez l'objectif derrière chacune et dites quelles preuves montreraient que chaque limite tient réellement."
          ],
          "heading": "Essentiel de l'examen — récapitulatif à haut rendement"
        }
      ],
      "overview": [
        "Objectifs couverts (référentiel ISC2, en vigueur le 15 avril 2024) : 4.1 principes de conception sécurisée dans les architectures réseau ; 4.2 composants réseau sécurisés ; 4.3 canaux de communication sécurisés ; 4.4 prévention et atténuation des attaques réseau.",
        "Cette leçon en profondeur suppose le socle du domaine 4 acquis et pose la question de gestion derrière chaque schéma réseau : qui peut atteindre quoi, par quel chemin, avec quelle preuve, et que se passe-t-il lorsque ce chemin est détourné ou tombe en panne ? Une mesure réseau ne vaut que par le trafic qu'elle voit réellement et la confiance qu'elle retire réellement. Lisez pour les choix que vous devrez défendre : segmentation, points d'inspection, protection des canaux, accès des tiers et comportement en bascule."
      ]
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
  'cissp-d5b': {
    "cheatSheet": [
      [
        "Objectifs",
        "5.1 accès, 5.2 identification/authentification, 5.3 fédération, 5.4 autorisation, 5.5 cycle de vie, 5.6 systèmes d'authentification"
      ],
      [
        "Source faisant autorité",
        "Les RH pilotent arrivée–mutation–départ ; les propriétaires approuvent, l'informatique met en œuvre"
      ],
      [
        "Ordre de départ",
        "Désactiver + révoquer les sessions d'abord ; supprimer en dernier, après conservation"
      ],
      [
        "Accumulation / orphelin / dormant",
        "Accumulé / propriétaire parti / inutilisé — les revues retirent les trois"
      ],
      [
        "DAC / MAC / RBAC / ABAC",
        "Propriétaire / étiquettes / rôle / attributs+contexte décident"
      ],
      [
        "Séparation des tâches",
        "Refuser les combinaisons toxiques au provisionnement, pas à la revue"
      ],
      [
        "Élévation juste-à-temps",
        "Privilège temporaire, lié à la tâche ; aucun administrateur permanent"
      ],
      [
        "Règle de récupération",
        "Chemin de réinitialisation au moins aussi fort que la connexion qu'il remplace"
      ],
      [
        "FIDO2 / clés d'accès",
        "Liées à l'origine ; la page d'hameçonnage ne reçoit rien de rejouable"
      ],
      [
        "Kerberos",
        "KDC = AS + TGS, horloges synchronisées ; ticket d'or si la clé TGT tombe"
      ],
      [
        "OIDC contre OAuth",
        "Qui s'est authentifié contre ce que l'app peut faire"
      ],
      [
        "Stuffing contre spraying",
        "Nombreuses paires compromises contre quelques mots de passe, nombreux comptes"
      ]
    ],
    "examples": [
      {
        "code": "Artefact          Question à laquelle il répond   Erreur classique\n----------------  ------------------------------   -------------------------\nAssertion SAML    Le IdP atteste : cet utilisateur, L'accepter sans vérifier\n                  ces attributs                    audience/expiration\nJeton ID OIDC     Qui s'est authentifié, quand,    L'utiliser comme identifiant\n                  et comment (authN)               d'accès à une API\nJeton d'accès     Cette app peut agir pour         Le traiter comme preuve\nOAuth             l'utilisateur, dans cette portée de qui est l'utilisateur\nCookie de session Ce navigateur s'est connecté     Long, non lié, survit à la\n                  plus tôt (jeton porteur)         déconnexion/changement",
        "explanation": "Choisissez et validez selon la question à laquelle l'artefact répond réellement ; la plupart des échecs de fédération sont des erreurs de catégorie, pas une cryptographie cassée.",
        "title": "Que prouve le jeton ?"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-63B, lignes directrices d'identité numérique : authentification",
        "url": "https://pages.nist.gov/800-63-3/sp800-63b.html"
      },
      {
        "title": "Clés d'accès (Google Identity)",
        "url": "https://developers.google.com/identity/passkeys"
      },
      {
        "title": "Vue d'ensemble de l'authentification Kerberos (Microsoft)",
        "url": "https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview"
      }
    ],
    "learn": [
      {
        "body": [
          "Chaque identité a une vie : elle est vérifiée et enregistrée, provisionnée avec des accès, modifiée quand son titulaire change de poste, revue, puis finalement retirée. La plupart des échecs réels ne sont pas à la porte d'entrée — ils sont au milieu et à la fin. Une mutation qui ajoute les accès de la nouvelle équipe sans retirer ceux de l'ancienne crée une accumulation de privilèges ; un départ dont personne n'a informé l'informatique crée un compte orphelin ; un compte que personne n'a utilisé depuis un an est dormant, et dormant ne veut pas dire inoffensif, parce qu'un attaquant qui le trouve hérite d'accès que personne ne surveille.",
          "La correction managériale consiste à rendre un système faisant autorité et à laisser les événements piloter le reste. Les ressources humaines sont normalement la source de vérité pour les employés : une embauche, une mutation ou une cessation enregistrée là devrait déclencher le provisionnement, l'ajustement et le déprovisionnement partout ailleurs, idéalement automatiquement (la synchronisation d'annuaire et des normes comme SCIM existent exactement pour cela). L'accès de naissance (birthright access) — ce que tout le monde dans un rôle reçoit le premier jour — devrait être petit et automatique ; tout ce qui le dépasse est demandé, approuvé par le propriétaire de la ressource, et limité dans le temps quand c'est possible. Quand l'examen demande qui approuve l'accès, la réponse est le propriétaire des données ou du système, pas l'informatique : l'informatique met en œuvre, les propriétaires autorisent.",
          "Le déprovisionnement a un ordre, et cet ordre est un piège favori. Désactivez d'abord, révoquez les sessions et jetons actifs avec, puis retirez les appartenances aux groupes et les droits, et ne supprimez le compte qu'après avoir satisfait les besoins de conservation et d'enquête — supprimer d'abord peut détruire les preuves et la piste d'audit dont vous pourriez avoir besoin. La même discipline s'applique aux identités non humaines : comptes de service, clés API et identités machine ont aussi besoin de propriétaires, de rotation et d'expiration, et un compte de service partagé dont personne n'a changé le mot de passe depuis l'installation est un orphelin qui attend d'être trouvé. Les revues d'accès périodiques ferment la boucle : les managers recertifient ce que leurs gens détiennent, et tout ce qui est non réclamé ou injustifié est retiré. Une revue qui approuve tout sans regarder n'est pas une mesure de sécurité ; c'est de la paperasse."
        ],
        "heading": "Objectifs 5.5 + 5.2 — L'identité est un cycle de vie, et c'est au milieu qu'elle casse"
      },
      {
        "body": [
          "Nommez le facteur décisif et le modèle se nomme lui-même. Si le propriétaire de la ressource décide qui peut accéder à ses données, c'est le contrôle d'accès discrétionnaire (discretionary access control, DAC) — flexible, courant, et seulement aussi bon que le jugement des propriétaires. Si une autorité centrale attribue des étiquettes et des habilitations et que le système les applique quels que soient les souhaits du propriétaire, c'est le contrôle d'accès obligatoire (mandatory access control, MAC) — rigide par conception, chez lui là où la classification compte. Si les permissions s'attachent aux fonctions et que les gens en héritent en occupant un rôle, c'est le contrôle d'accès basé sur les rôles (role-based access control, RBAC), le cheval de trait du provisionnement d'entreprise. Si la décision pèse les attributs du sujet, de la ressource et de l'environnement — département, santé de l'appareil, emplacement, heure, valeur de la transaction — c'est le contrôle d'accès basé sur les attributs (attribute-based access control, ABAC), le plus expressif et le plus difficile à garder compréhensible. Le contrôle basé sur les règles applique des règles fixées par l'autorité (autoriser ce réseau, refuser cette heure) ; le contrôle basé sur le risque ajuste l'exigence au risque du moment, renforçant l'authentification quand le contexte semble anormal.",
          "Deux raffinements séparent une réussite d'un échec de peu. D'abord, la séparation des tâches est une propriété d'autorisation, pas une politesse d'effectifs : la personne qui peut créer un fournisseur ne doit pas être celle qui peut payer ce fournisseur, et les systèmes de provisionnement devraient refuser les combinaisons toxiques plutôt que compter sur les revues pour les attraper plus tard. Ensuite, le privilège permanent est l'ennemi : l'élévation juste-à-temps accorde les droits d'administrateur pour une tâche et une fenêtre bornées, puis les reprend, si bien qu'un compte ordinaire volé n'est pas un domaine volé. Le moindre privilège, le besoin d'en connaître et les interfaces contraintes — menus et vues qui n'offrent simplement jamais l'action dangereuse — sont le même instinct à différentes couches : rendre la mauvaise chose impossible ou temporaire, pas seulement interdite."
        ],
        "heading": "Objectif 5.4 — Les modèles d'accès résolvent des problèmes différents"
      },
      {
        "body": [
          "L'identification revendique, l'authentification prouve, l'autorisation permet, la redevabilité attribue — et la redevabilité s'effondre dès que les comptes sont partagés, parce qu'un journal qui dit « admin l'a fait » n'accuse personne. La vérification d'identité vient avant tout cela : la force avec laquelle vous avez vérifié qui est quelqu'un à l'inscription plafonne ce qu'une connexion ultérieure peut signifier, ce qui explique pourquoi la récupération de compte — la réinitialisation au centre d'assistance, le lien envoyé par e-mail — doit être au moins aussi forte que l'authentification qu'elle remplace. Les attaquants le savent ; un appel téléphonique convaincant à un centre d'assistance a défait plus de MFA que n'importe quelle cryptanalyse.",
          "Jugez les facteurs selon l'attaque du scénario. Les mots de passe échouent face à la réutilisation, à l'hameçonnage (phishing) et aux devinettes ; les recommandations modernes (NIST SP 800-63B) favorisent donc la longueur, le filtrage contre les mots de passe connus comme compromis, et le changement sur preuve de compromission plutôt que selon un calendrier. Les codes SMS ajoutent un facteur mais voyagent sur un canal qui peut être détourné par échange de SIM et intercepté : c'est donc le plus faible des seconds facteurs. Les approbations push échouent face à la fatigue — approuvez assez de demandes à 2 h du matin et l'une finit par être touchée — sauf si une correspondance de numéro ou un contexte est affiché. Les authentificateurs résistants à l'hameçonnage (clés de sécurité FIDO2 et clés d'accès) lient la réponse à l'origine du vrai site, si bien qu'une page sosie ne reçoit rien de rejouable ; cette propriété, pas la commodité, explique pourquoi l'examen les préfère quand l'hameçonnage est la menace. La biométrie échange les faux rejets contre les fausses acceptations, et pour une porte qui protège des actifs, vous réglez vers le refus des imposteurs, même au prix d'incommoder le personnel.",
          "Derrière la connexion se trouvent les systèmes. Kerberos donne une authentification unique par tickets dans un royaume, avec le centre de distribution de clés (Key Distribution Center, KDC) comme tiers de confiance et point de défaillance unique ; il exige aussi des horloges synchronisées, et ses tickets peuvent être volés et rejoués (pass-the-ticket) ou forgés en entier si la clé du compte d'octroi de tickets tombe (un ticket d'or, golden ticket). LDAP est le protocole d'annuaire qui stocke et interroge les identités — c'est un annuaire téléphonique avec une opération de liaison, pas un système d'authentification en soi. Pour les équipements réseau, RADIUS centralise l'authentification, l'autorisation et la journalisation pour l'accès réseau, tandis que TACACS+ sépare les trois et chiffre toute la charge utile, ce qui explique pourquoi il convient à l'administration des équipements, où l'autorisation par commande compte."
        ],
        "heading": "Objectifs 5.2 + 5.6 — La force d'authentification tient au facteur, pas au nombre"
      },
      {
        "body": [
          "La fédération permet à une organisation de faire confiance aux identités affirmées par le fournisseur d'identité d'une autre, si bien que les utilisateurs s'authentifient une fois, chez eux, et atteignent les services partenaires sans second mot de passe. Les protocoles se divisent par tâche. SAML transporte des assertions XML signées, établies depuis longtemps dans l'authentification unique d'entreprise. OpenID Connect (OIDC) est une couche d'identité au-dessus d'OAuth 2.0 et répond à « qui est cet utilisateur ? » avec un jeton d'identité (ID token). OAuth 2.0 lui-même répond à une autre question — « cette application peut-elle agir au nom de l'utilisateur, et jusqu'où ? » — avec des jetons d'accès à portée limitée ; c'est une délégation d'autorisation, pas une authentification, et traiter un jeton d'accès comme une preuve d'identité est une erreur de conception classique que l'examen adore.",
          "La confiance empruntée doit être bornée. La partie utilisatrice valide la signature, l'émetteur, l'audience et l'expiration de l'assertion — sautez la vérification de l'audience et un jeton émis pour un service en ouvre un autre. Les sessions après fédération restent des sessions : elles ont besoin d'expirations, d'identifiants sécurisés et imprévisibles, de réauthentification pour les actions sensibles, et d'invalidation à la déconnexion et au changement de mot de passe, sinon la connexion forte protège un cookie faible et volable. Et la fédération concentre le risque exactement comme elle concentre la commodité : compromettez le fournisseur d'identité et chaque service qui lui fait confiance tombe ensemble, ce qui explique pourquoi le fournisseur d'identité reçoit la protection, la surveillance et la discipline de récupération les plus fortes du parc."
        ],
        "heading": "Objectif 5.3 — La fédération est une confiance empruntée ; sachez ce que le jeton prouve"
      },
      {
        "body": [
          "L'accès physique et logique est un seul problème à deux couches : un badge, un sas et une baie verrouillée décident qui peut toucher la machine ; les comptes, groupes et politiques décident ce que la toucher permet. L'accès distant élargit les deux — chaque VPN, portail et console cloud est une porte qui doit exiger la même preuve que le bâtiment, ajustée à l'appareil et au contexte, parce que l'emplacement réseau d'une requête ne prouve presque plus rien.",
          "Les attaques contre les identifiants sont industrielles, la défense doit donc l'être aussi. Le credential stuffing rejoue à grande échelle des paires identifiant–mot de passe compromises, pariant sur la réutilisation ; la pulvérisation de mots de passe (password spraying) essaie quelques mots de passe courants sur de nombreux comptes pour rester sous les seuils de verrouillage ; les deux sont émoussées par le filtrage des mots de passe compromis, la MFA, une limitation qui surveille entre les comptes plutôt que par compte, et les signaux de voyage impossible et de risque. L'hameçonnage avec adversaire au milieu (adversary-in-the-middle, AiTM) relaie la vraie connexion et vole le cookie de session après la réussite de la MFA — la leçon est que la MFA protège l'événement de connexion, tandis que la liaison du jeton, les sessions courtes et les facteurs résistants à l'hameçonnage protègent ce qui suit. Le pass-the-hash réutilise un hachage de mot de passe volé là où le protocole l'accepte comme preuve, ce qui explique pourquoi les mots de passe d'administrateur local uniques et l'administration par niveaux comptent : la compromission d'un poste de travail ne doit pas être la clé de chaque serveur. Dans chaque cas, la réponse managériale superpose prévention, détection et un chemin de récupération qui ne rend pas le compte à l'attaquant."
        ],
        "heading": "Objectif 5.1 — Le contrôle d'accès rencontre l'attaquant"
      },
      {
        "body": [
          "Cycle de vie : les RH (ou la source faisant autorité) pilotent arrivée–mutation–départ ; accès de naissance petit et automatique, le reste approuvé par le propriétaire ; désactiver et révoquer les sessions avant de supprimer ; les revues retirent accumulation, orphelins et accès dormants ; les comptes de service ont propriétaires, rotation et expiration. Modèles : DAC le propriétaire décide, MAC les étiquettes décident, RBAC la fonction décide, ABAC les attributs et le contexte décident, le basé-risque renforce avec le risque ; la séparation des tâches refuse les combinaisons toxiques ; le juste-à-temps tue le privilège permanent. Authentification : récupération pas plus faible que la connexion ; longueur et filtrage des compromissions plutôt que rotation forcée ; SMS plus faible second facteur, push exige la correspondance de numéro, FIDO2/clés d'accès résistent à l'hameçonnage ; Kerberos exige un temps synchronisé et un KDC protégé ; RADIUS pour l'accès réseau, TACACS+ pour l'administration des équipements. Fédération : assertions SAML, OIDC prouve qui, OAuth délègue jusqu'où — ne confondez jamais les deux derniers ; valider signature, émetteur, audience, expiration ; protéger le fournisseur d'identité comme les clés de chaque bâtiment. Attaques : le stuffing parie sur la réutilisation, le spraying esquive le verrouillage, l'AiTM vole la session après la MFA, pass-the-hash/ticket rejoue la preuve — superposer MFA, filtrage, limitation, sessions courtes et liées et administration par niveaux.",
          "Scénario de labo écrit : un groupe hospitalier a 400 comptes dormants, des infirmières mutées de service gardant l'accès à l'ancien service, un compte de service partagé exploitant l'archive d'imagerie avec un mot de passe vieux de cinq ans, des réinitialisations au centre d'assistance accordées sur le seul numéro d'employé, et un nouveau portail patient fédéré au fournisseur d'identité du personnel. Décidez, dans l'ordre, ce que vous désactivez aujourd'hui, quelle automatisation du cycle de vie vous construisez ce trimestre, comment vous séparez la confiance patient et personnel, et ce que vous écrivez dans la politique pour les comptes de service et les réinitialisations — puis défendez chaque choix par numéro d'objectif."
        ],
        "heading": "Essentiel de l'examen — récapitulatif à haut rendement"
      }
    ],
    "overview": [
      "Objectifs couverts (référentiel ISC2, en vigueur le 15 avril 2024) : 5.1 accès aux actifs ; 5.2 identification et authentification ; 5.3 fédération ; 5.4 mécanismes d'autorisation ; 5.5 cycle de vie de provisionnement des identités et des accès ; 5.6 systèmes d'authentification.",
      "Cette leçon en profondeur suppose le socle du domaine 5 acquis et va là où une seule leçon ne peut pas aller : la mécanique arrivée–mutation–départ (joiner–mover–leaver), quel modèle d'accès convient à un scénario, ce qu'un jeton prouve, et comment les identifiants sont réellement volés. Comment utiliser cette leçon : lisez pour les décisions, pas pour les définitions. Chaque section se termine par un choix qu'un responsable de la sécurité doit défendre — qui est la source faisant autorité pour une identité, ce qui se passe l'heure où quelqu'un part, quelle propriété de modèle le scénario teste, et à quelle attaque votre facteur choisi survit ou non."
    ]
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
  'cissp-d6b': {
    "cheatSheet": [
      [
        "Objectifs",
        "6.1 stratégie, 6.2 test des mesures, 6.3 données des processus, 6.4 rapport, 6.5 audits"
      ],
      [
        "Règle de portée",
        "Suit le risque et le flux de données ; la fragilité ne change que la méthode"
      ],
      [
        "Conception contre fonctionnement",
        "La politique prouve l'intention ; les transactions échantillonnées prouvent le fonctionnement"
      ],
      [
        "Évaluer / tester / équipe rouge",
        "Trouver / exploiter / tester détection et réponse"
      ],
      [
        "Analyse avec identifiants",
        "Lit la vérité des correctifs et de la configuration qu'une vue extérieure manque"
      ],
      [
        "Piège de couverture",
        "Lignes exécutées, pas assertions, interfaces ni cas de détournement"
      ],
      [
        "Preuves de journal",
        "Centrales, protégées, synchronisées, conservées selon le besoin"
      ],
      [
        "KPI contre KRI",
        "Performance passée contre avertissement précoce du risque"
      ],
      [
        "Discipline d'exception",
        "Propriétaire, expiration, mesures compensatoires, date de réexamen"
      ],
      [
        "Règle de fermeture",
        "Retester avant de fermer ; le statut du ticket est une affirmation"
      ],
      [
        "SOC 2 I contre II",
        "Conception à un moment contre fonctionnement sur une période"
      ],
      [
        "Échantillon d'audit",
        "Population indépendante, choisi par l'auditeur, les échecs élargissent"
      ]
    ],
    "examples": [
      {
        "code": "Preuve                   Prouve                  Ne prouve pas\n-----------------------  ----------------------  ------------------------\nPolitique approuvée      Intention de conception La mesure a fonctionné\nEntretien avec propriét. Croyance et conscience  Que quelque chose est arrivé\nUne performance observée Capacité aujourd'hui    Fonctionnement toute l'année\nTransactions échantillon. Fonctionnement sur période Chaque cas était propre\nSOC 2 type I             Conception à un moment  Efficacité dans le temps\nSOC 2 type II            Fonctionnement sur période Systèmes hors portée\nSauvegardes vertes       Données écrites         Restauration selon RTO/RPO\nConstat d'analyseur      Une vérification a correspondu Exploitable ici, maintenant",
        "explanation": "Associez la preuve à l'affirmation. La plupart des échecs d'évaluation sont des erreurs de catégorie : une preuve de conception offerte pour des affirmations de fonctionnement.",
        "title": "Que prouve réellement cette preuve ?"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-115, guide technique des tests de sécurité de l'information",
        "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
      },
      {
        "title": "NIST SP 800-53A, évaluation des mesures de sécurité et de vie privée",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/a/r5/final"
      },
      {
        "title": "Rapports SOC 2 de l'AICPA",
        "url": "https://www.aicpa-cima.com/topic/audit-and-assurance/audit-and-assurance-greater-than-soc-2"
      }
    ],
    "learn": [
      {
        "body": [
          "L'évaluation échoue avant de commencer quand la portée est dessinée autour de la commodité plutôt que du risque. Partez des actifs et des flux de données dont la compromission ferait mal, des menaces qui les atteignent plausiblement, et des mesures sur lesquelles vous comptez vous appuyer — puis choisissez des méthodes qui testent ces mesures. Un test d'intrusion du niveau Web qui exempte la base de données derrière lui, une analyse qui exclut le concentrateur VPN fragile par lequel le personnel s'authentifie chaque jour, un audit d'un produit fournisseur que vous n'exploitez pas : chacun fabrique de l'assurance en définissant la partie difficile hors de portée. La fragilité change la méthode — revue de configuration, analyse passive, avis du fournisseur, instance de test — jamais l'honnêteté de la portée.",
          "La stratégie signifie aussi cadence et déclencheurs. L'évaluation continue et périodique répond à des questions différentes : l'analyse de vulnérabilités et la simulation de brèche et d'attaque (breach-and-attack simulation, BAS) surveillent la dérive entre les événements, tandis que les tests d'intrusion, les audits et les tests de restauration prouvent la profondeur à un moment donné. Réévaluez au changement — nouveau système, nouvelles données, nouveau fournisseur, incident majeur — pas seulement selon le calendrier. Et l'autorisation fait partie de la stratégie, pas de la paperasse après coup : portée écrite, règles d'engagement, un propriétaire qui peut réellement consentir pour chaque système touché, et un chemin d'arrêt et de notification quand les tests trouvent quelque chose hors de la clôture. L'examen traite les tests non autorisés comme un accès non autorisé, aussi bonne que soit l'intention."
        ],
        "heading": "Objectif 6.1 — La stratégie d'abord : qu'essayons-nous de prouver ?"
      },
      {
        "body": [
          "Chaque affirmation sur une mesure a deux moitiés : elle a été bien conçue, et elle a fonctionné. Les politiques, les diagrammes et une seule performance observée prouvent la première ; seule une preuve dans le temps prouve la seconde. C'est pourquoi échantillonner de vraies transactions — départs retracés des dossiers RH aux dates de désactivation, changements retracés du ticket au déploiement, remboursements retracés jusqu'à deux approbateurs distincts — surpasse les entretiens et les visites guidées. L'enquête vous dit ce que les gens croient ; l'inspection vous dit ce qui était prévu ; l'observation vous dit ce qui s'est passé pendant que vous regardiez ; la réexécution et l'échantillonnage vous disent ce qui se passe réellement. Choisissez la méthode qui correspond à l'affirmation, et méfiez-vous de toute évaluation construite entièrement à partir des deux plus faibles.",
          "La boîte à outils technique se divise de la même façon. L'évaluation de vulnérabilités trouve et classe ; le test d'intrusion exploite pour prouver l'impact ; l'équipe rouge (red team) poursuit un objectif furtivement pour tester la détection et la réponse de bout en bout ; la simulation de brèche et d'attaque émule en sécurité des techniques connues en continu pour attraper la dérive des mesures. Les analyses avec identifiants voient les niveaux de correctifs et la configuration locale qu'une vue externe ne peut pas voir ; les analyses sans authentification voient ce qu'un étranger voit — il vous faut les deux vues et ne pas les confondre. Le test logiciel a ses propres pièges : la couverture de code compte les lignes exécutées, pas les assertions formulées ni les interfaces exercées ; le fuzzing prouve que des entrées mal formées ne plantent pas l'analyseur, pas que la logique d'autorisation est juste ; les cas de mauvais usage testent comment les fonctions sont détournées, ce que les cas d'usage ne demandent jamais. Dans chaque cas, validez avant d'agir : un constat d'analyseur et un déni de fournisseur sont tous deux des affirmations jusqu'à ce que quelqu'un vérifie la version réelle, le rétroportage et la configuration."
        ],
        "heading": "Objectif 6.2 — Test des mesures : la conception n'est pas le fonctionnement"
      },
      {
        "body": [
          "Les données des processus de sécurité sont la matière première de chaque affirmation ultérieure, leur intégrité est donc une mesure en soi. Les journaux appartiennent à un magasin central, à accès restreint, inviolable, avec des horloges synchronisées et une conservation fixée par les besoins de détection, d'enquête et juridiques — pas sur chaque serveur, écrasés en sept jours, revus par les administrateurs dont ils enregistrent les actions. La séparation des tâches s'applique aux preuves : les gens ne doivent pas être les seuls réviseurs de leur propre activité privilégiée. La même discipline couvre les données de gestion des comptes, les dossiers de formation et la vérification des sauvegardes : collectées d'une source indépendante, conservées assez longtemps pour compter, et protégées des gens qu'elles pourraient incriminer.",
          "Les indicateurs transforment ces données en gouvernance, et les indicateurs peuvent mentir par définition. Une moyenne de temps de détection qui exclut les cas reclassés comme événements, un taux de correction qui retire les actifs incorrigibles du dénominateur, un taux d'achèvement de formation présenté comme une réduction du risque — chacun est une définition choisie pour flatter. Les indicateurs honnêtes énoncent leur population, associent l'activité au résultat (taux de clics et taux de signalement, pas seulement l'achèvement), séparent les indicateurs de performance qui rapportent le passé des indicateurs de risque qui avertissent tôt, et survivent à un échantillon indépendant de leurs classifications. Quand on découvre qu'un indicateur exclut les mauvais cas, le geste managérial est de corriger la définition, de réénoncer la tendance et de le dire à la gouvernance — la comparabilité avec un historique trompeur vaut moins qu'une image vraie."
        ],
        "heading": "Objectif 6.3 — Données des processus : journaux, indicateurs et piste de preuves"
      },
      {
        "body": [
          "Les constats deviennent des décisions de risque par l'analyse : exploitabilité dans votre environnement, impact d'affaires de l'actif, mesures compensatoires déjà présentes, et fenêtre d'exposition. Les scores de gravité bruts ne peuvent pas le faire pour vous — une faille critique sur un système de labo isolé et la même faille sur la passerelle de paiement sont des risques différents portant la même étiquette. Priorisez par risque, attribuez un propriétaire nommé et une date, et là où une correction doit attendre, gouvernez l'attente : une exception limitée dans le temps avec mesures compensatoires, surveillance et date de réexamen, acceptée par le propriétaire du risque — jamais un ticket silencieux, une vérification supprimée, ou une étiquette de faux positif appliquée par commodité.",
          "Le rapport est en couches parce que les publics décident de choses différentes. Les dirigeants reçoivent le risque d'affaires, la tendance et la décision de financement ou d'acceptation requise, en langage clair ; les ingénieurs reçoivent les étapes de reproduction, les versions touchées et les conseils de correction ; les auditeurs reçoivent la portée, la méthode, l'échantillon et les preuves. Une évaluation, trois profondeurs, aucune contradiction. Puis fermez la boucle : une remédiation revendiquée n'est pas une remédiation prouvée. Retestez le constat — réanalyse ciblée, vérification par le testeur, exercice de restauration — parce que les corrections échouent, les corrections partielles font passer les tickets, et les changements introduisent de nouvelles failles. Un programme d'évaluation dont les constats ne sont jamais retestés est une boîte à suggestions avec un analyseur attaché."
        ],
        "heading": "Objectif 6.4 — Analyser, rapporter, remédier, retester"
      },
      {
        "body": [
          "Un audit vend une chose : l'assurance objective. L'audit interne la fournit de l'intérieur, et sa ligne hiérarchique décide s'il le peut — relever du comité d'audit ou du conseil préserve l'indépendance ; relever du directeur des systèmes d'information dont les systèmes sont audités invite des constats adoucis. Les audits externes et tiers ajoutent de l'indépendance au prix du contexte, ce qui explique pourquoi la portée, la période et les critères doivent être lus avant l'opinion : un rapport SOC 2 de type I décrit la conception des mesures à un moment donné, le type II teste l'efficacité du fonctionnement sur des mois, SOC 1 traite des mesures de rapport financier, et aucun d'eux ne couvre les systèmes hors de la portée énoncée ni les responsabilités que le rapport vous renvoie comme mesures complémentaires de l'entité utilisatrice.",
          "La discipline d'échantillonnage est là où les audits se gagnent et se perdent. La population doit venir d'une source indépendante — cessations RH, journal complet des changements, inventaire complet des actifs — et l'auditeur choisit l'échantillon, parce que des preuves choisies par l'équipe auditée prouvent la curation, pas la mesure. Les échecs d'échantillon sont des constats, pas du bruit : trois déprovisionnements tardifs sur vingt-cinq départs signifient que la mesure fonctionne à environ quatre-vingt-huit pour cent, et la réponse correcte est un échantillon plus grand, une note de déficience honnête et une réparation des causes racines — jamais un nouvel échantillon tiré jusqu'à ce qu'un passe. La revue de direction ne ferme le circuit que lorsqu'elle enregistre des décisions, des propriétaires et des échéances et les suit ; des indicateurs présentés chaque trimestre sans action consignée, c'est du théâtre, pas de la gouvernance."
        ],
        "heading": "Objectif 6.5 — Audits : l'indépendance est le produit"
      },
      {
        "body": [
          "Stratégie : la portée suit le risque et le flux de données ; la fragilité change la méthode, pas la portée ; réévaluer au changement ; autorisation écrite et règles d'engagement avant tout test. Test : la conception n'est pas le fonctionnement — échantillonner les transactions dans le temps ; l'évaluation trouve, le test d'intrusion exploite, l'équipe rouge teste la détection et la réponse, la BAS surveille la dérive ; les analyses avec identifiants voient la vérité locale, les analyses externes voient la vue de l'étranger ; la couverture n'est pas la justesse, le fuzzing n'est pas la logique. Données des processus : journaux centraux, protégés, synchronisés dans le temps ; personne ne revoit seulement sa propre activité ; les indicateurs énoncent leur population et associent activité et résultat ; le KPI rapporte le passé, le KRI avertit tôt. Rapport : prioriser par risque, pas par gravité brute ; les exceptions sont limitées dans le temps avec mesures compensatoires et un propriétaire ; rapports en couches pour dirigeants, ingénieurs, auditeurs ; retester avant de fermer. Audits : l'indépendance est le produit — l'audit interne relève du côté du conseil ; type I conception, type II fonctionnement ; population indépendante, échantillon choisi par l'auditeur ; les échecs d'échantillon élargissent le regard.",
          "Scénario de labo écrit : une entreprise de paiements a des tableaux de bord de sauvegarde verts sans test de restauration, un test d'intrusion dont la portée évite sa base de données de paiements, des constats d'analyse fermés sur la parole du fournisseur, des indicateurs de détection qui excluent les brèches reclassées, et un audit interne relevant du directeur des systèmes d'information. Décidez ce que vous testez d'abord, ce que vous redéfinissez en portée, quel indicateur vous réénoncez au conseil, et quel changement de ligne hiérarchique vous proposez — puis défendez chaque choix par numéro d'objectif."
        ],
        "heading": "Essentiel de l'examen — récapitulatif à haut rendement"
      }
    ],
    "overview": [
      "Objectifs couverts (référentiel ISC2, en vigueur le 15 avril 2024) : 6.1 stratégies d'évaluation et de test ; 6.2 test des mesures de sécurité ; 6.3 données des processus de sécurité ; 6.4 analyse et rapport des constats ; 6.5 audits internes et tiers.",
      "Cette leçon en profondeur suppose le socle du domaine 6 acquis et pose la question managériale derrière chaque technique : quelle preuve rendrait cette affirmation vraie ? Une analyse, un test, un audit et un indicateur ne sont pas interchangeables — chacun prouve une chose différente, à un public différent, avec une durée de validité différente. Lisez pour le choix que vous devez défendre : portée, méthode, échantillon, indépendance, et ce qui se passe après l'arrivée du rapport."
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

  'cissp-d7b': {
    overview: [
      "Objectifs couverts (référentiel ISC2, en vigueur le 15 avril 2024) : 7.1 enquêtes ; 7.2 journalisation et surveillance ; 7.3 gestion des configurations ; 7.4 opérations fondamentales ; 7.5 protection des ressources ; 7.6 gestion des incidents ; 7.7 mesures de détection et de prévention ; 7.8 gestion des correctifs et des vulnérabilités ; 7.9 gestion des changements ; 7.10 stratégies de reprise ; 7.11 processus de reprise après sinistre ; 7.12 tests du plan de reprise après sinistre ; 7.13 continuité d'activité ; 7.14 sécurité physique ; 7.15 sécurité des personnes.",
      "Cette leçon en profondeur suppose le socle du domaine 7 acquis et pose la question managériale derrière chaque appel téléphonique de 3 heures du matin : quand quelque chose casse, est attaqué ou brûle, quelles preuves, quel processus et quel chemin de reprise existent déjà — décidés au calme, avant d'en avoir besoin ? Les opérations sont l'endroit où la politique devient soit une capacité répétée, soit se révèle n'être que du papier. Lisez pour les choix que vous devez défendre : comment les enquêtes préservent les options, comment la surveillance voit les abus qui semblent autorisés, comment les changements et les correctifs restent maîtrisés sous pression, et comment la reprise se prouve au lieu de se promettre.",
    ],
    learn: [
      { heading: "Objectifs 7.1–7.2 — Enquêtes, journalisation et surveillance : voir clairement, le prouver ensuite", body: [
        "Les enquêtes sont de quatre types — administratives, pénales, civiles et réglementaires — et le type décide de la charge de la preuve, du pouvoir de perquisition et de qui doit être impliqué avant que quiconque ne touche un clavier. Les affaires pénales exigent une preuve au-delà du doute raisonnable, les affaires civiles une prépondérance des preuves, et une enquête interne qui piétine les preuves peut détruire des poursuites que l'entreprise souhaitera ensuite. Le service juridique est donc impliqué tôt, les preuves sont collectées par ordre de volatilité (registres et cache, mémoire, état du réseau et processus en cours, disque, puis journaux et archives distants), les images forensiques sont hachées à l'acquisition et à la vérification, et chaque transfert est consigné dans une chaîne de possession. Les artefacts diffèrent selon la source — ordinateur, réseau et appareil mobile laissent chacun des traces différentes — et le rapport documente ce qui a été trouvé, comment, et ce que cela ne prouve pas. La provocation (entrapment) incite à commettre un crime et est illégale ; l'appât (enticement) attire quelqu'un déjà décidé et est légal, et c'est pourquoi un pot de miel (honeypot) correctement utilisé est une mesure de sécurité et un employé provoqué une responsabilité.",
        "La journalisation et la surveillance sont les sens qui rendent les enquêtes et la détection possibles. Un SIEM corrèle des événements apparentés de différentes sources en une seule alerte significative ; la détection et la prévention d'intrusion surveillent le trafic et les hôtes ; la surveillance continue suppose que l'environnement change chaque jour ; la surveillance des flux sortants observe les données qui partent, via le DLP, les journaux de proxy et NetFlow ; les flux de renseignement sur les menaces et la chasse aux menaces cherchent ce que les signatures n'ont pas encore nommé ; et l'analyse du comportement des utilisateurs et des entités (user and entity behaviour analytics, UEBA) établit une référence du comportement normal, de sorte que des identifiants valides se comportant anormalement déclenchent quand même une alerte. La gestion des journaux est le fondement peu glamour : centralisée hors des hôtes, à accès restreint, inviolable, aux horloges synchronisées, conservée plus longtemps que votre délai de détection réaliste, et ne contenant jamais de mots de passe ni de secrets — parce qu'un magasin de journaux plein d'identifiants est lui-même la violation. Des journaux locaux écrasés en sept jours, sur des machines qu'un attaquant contrôle, ne sont pas des preuves ; ce sont un compte à rebours.",
      ]},
      { heading: "Objectifs 7.3–7.5 — Configuration, opérations fondamentales, protection des ressources : le quotidien maîtrisé", body: [
        "La gestion des configurations maintient le parc dans un état connu : provisionnement à partir de configurations de référence approuvées, automatisation pour que les constructions se répètent à l'identique, et détection de la dérive qui répond à quel réglage a changé, quand, et sous quel enregistrement de changement. Les concepts d'opérations fondamentales gouvernent les personnes qui l'exploitent. Le moindre privilège et le besoin d'en connaître limitent ce que chaque compte peut atteindre ; la séparation des tâches garantit que personne ne demande, n'approuve et n'exécute seul une action sensible ; la gestion des comptes privilégiés met les accès administratifs en coffre, les fait tourner et les enregistre au lieu de les partager ; la rotation des postes et les congés obligatoires brisent la dissimulation dont la fraude a besoin ; et les accords de niveau de service (SLA) énoncent, de façon mesurable, ce que les opérations doivent à l'entreprise. Le piège managérial est de traiter tout cela comme de la bureaucratie : chaque élément existe parce qu'un échec précis et répété — l'administrateur solitaire, le mot de passe root partagé, l'employé qui ne prend jamais de congé — a continué à coûter de l'argent aux organisations.",
        "La protection des ressources applique la même discipline aux supports et aux actifs physiques. La gestion des supports inventorie les bandes, les disques et les supports amovibles, les marque selon leur classification, contrôle qui peut les manipuler, les chiffre en transit et au stockage, et les détruit ou les assainit de façon vérifiable en fin de vie. Les techniques de protection des supports sont en couches : transport verrouillé, environnements de stockage contrôlés, procédures de manipulation auxquelles le personnel est réellement formé, et registres de possession qui survivent à un audit. Le schéma de l'examen est constant — une mesure qui dépend de ce que tout le monde s'en souvienne, à chaque fois, sans inventaire ni vérification, n'est pas une mesure. Si les bandes de sauvegarde voyagent dans une fourgonnette non verrouillée, le chiffrement du serveur d'où elles viennent n'est que décoration.",
      ]},
      { heading: "Objectifs 7.6–7.7 — Gestion des incidents et mesures défensives : le mauvais jour, répété", body: [
        "La gestion des incidents enchaîne détection, réponse, atténuation, signalement, reprise, correction et leçons apprises — dans cet ordre, et l'ordre est la leçon. La réponse commence par le confinement : arrêtez la propagation avant de restaurer quoi que ce soit, parce qu'une reprise dans un réseau non confiné réinfecte la reprise. L'atténuation réduit l'impact pendant que la cause est traitée ; le signalement satisfait aux obligations légales, réglementaires et contractuelles de notification selon leurs délais, pas ceux de l'équipe ; la reprise rétablit le service ; la correction élimine la cause racine ; et les leçons apprises modifient les mesures, la formation ou l'architecture pour que le même incident ne puisse pas se reproduire de la même façon. Fermer le ticket au rétablissement, la cause toujours en production, est l'échec que l'examen pénalise. Les rôles, le pouvoir de déclaration et les voies de communication sont nommés à l'avance, parce qu'un incident est le pire moment possible pour négocier qui commande.",
        "Les mesures de détection et de prévention sont les défenses permanentes que ces incidents mettent à l'épreuve. Les pare-feu — réseau, nouvelle génération et applicatifs web — font respecter ce qui peut passer et inspectent ce qu'ils peuvent réellement voir ; un IDS détecte, un IPS prévient, et tous deux sont aveugles là où le trafic est chiffré au-delà de leur emplacement. Les listes d'autorisation ne permettent que les applications ou destinations approuvées, les listes de blocage bloquent le mal connu, et le choix entre les deux énonce quelle erreur vous préférez. Le bac à sable fait détoner le contenu non fiable loin de la production, les pots de miel et les réseaux de pots de miel transforment les adresses inutilisées en signal pur, l'anti-logiciels malveillants est une couche plutôt que la stratégie, les services de sécurité tiers étendent la couverture sans transférer la responsabilité ultime, et les outils d'apprentissage automatique trouvent des motifs à grande échelle tout en exigeant encore réglage, propriété et un humain qui répond de leurs alertes. Chaque mesure a besoin d'un propriétaire et d'un indicateur, sinon elle se dégrade en décoration qui rapporte du vert.",
      ]},
      { heading: "Objectifs 7.8–7.9 — Correctifs et changements : un mouvement maîtrisé sous pression", body: [
        "La gestion des correctifs et des vulnérabilités commence par savoir ce que vous exploitez : un inventaire des actifs et des logiciels, l'analyse des vulnérabilités et leur admission, puis une priorisation selon l'exploitabilité et l'exposition plutôt que le seul score de gravité — une faille exposée à Internet avec un exploit public passe avant un score plus élevé derrière trois couches. Les correctifs sont évalués, testés de façon proportionnée, approuvés, déployés pendant des fenêtres de maintenance et vérifiés ensuite, avec des indicateurs qui suivent le temps d'exposition par gravité. Les cas difficiles définissent le programme : un correctif critique qui casse une application héritée n'est pas sauté en silence, il reçoit une solution de contournement, des mesures compensatoires, un propriétaire nommé et une date d'expiration, formellement acceptés par quelqu'un ayant le pouvoir de les accepter. Les correctifs d'urgence suivent tout de même un processus accéléré. Un analyseur dont personne ne possède les constats, comme une file de correctifs que personne ne priorise, produit des rapports plutôt qu'une réduction du risque.",
        "La gestion des changements est la même discipline appliquée à toute modification, pas seulement aux correctifs : demande, évaluation de l'impact et du risque, tests, approbation par quelqu'un d'autre que le demandeur, plan de retour arrière, mise en œuvre planifiée, vérification et mise à jour de la documentation et des configurations de référence. Les changements standard sont préapprouvés parce qu'ils sont routiniers et à faible risque ; les changements normaux suivent le chemin complet ; les changements d'urgence sont accélérés, jamais sautés, la documentation étant complétée ensuite. Le but n'est pas la paperasse — c'est que la plupart des pannes sont auto-infligées, et qu'un processus de changement maîtrisé est la façon dont une organisation prouve qu'un changement était voulu, testé et réversible. Quand l'examen propose un ingénieur qui déploie seul à 2 heures du matin sans le dire à personne, ou qui attend une semaine pendant qu'une panne continue, la réponse défendable est le chemin d'urgence qui existe précisément pour cette nuit-là.",
      ]},
      { heading: "Objectifs 7.10–7.15 — Reprise, continuité, sécurité physique, personnes : survivre à la pire semaine", body: [
        "Les stratégies de reprise se choisissent au regard des tolérances de temps et de perte de données fixées par l'entreprise, pas par les préférences de l'informatique. Le stockage des sauvegardes couvre des copies cloud, sur site et hors site, avec des copies immuables ou hors ligne que les rançongiciels ne peuvent pas atteindre et des tests de restauration qui prouvent que les copies fonctionnent ; les sauvegardes incrémentales se restaurent lentement, les différentielles plus vite, et les deux ne valent rien sans test. Les sites de reprise échangent coût contre vitesse : les sites froids sont de l'espace, les sites tièdes contiennent le matériel en attente des données, les sites chauds tournent en miroir et prêts, les accords réciproques empruntent la capacité d'un partenaire, et les sites de traitement multiples, avec haute disponibilité, qualité de service et tolérance aux pannes, maintiennent le service malgré les défaillances de composants. Les processus de reprise après sinistre gouvernent ensuite l'événement lui-même — réponse, sécurité des personnes, communications, évaluation, restauration, formation et sensibilisation — et les tests du plan de reprise montent de la relecture et de la revue sur table, en passant par la simulation et le test en parallèle, jusqu'à la rare et risquée interruption complète. La planification et les exercices de continuité d'activité élargissent la lentille au-delà de l'informatique : locaux alternatifs, travail à distance, défaillance des fournisseurs et disponibilité du personnel, parce que des systèmes restaurés que personne ne peut atteindre ne reprennent rien.",
        "La sécurité physique et la sécurité des personnes ferment le domaine là où il a commencé : avec les personnes. Les mesures périmétriques — clôtures, éclairage, barrières, gardes, sas d'accès — et les mesures internes — serrures, sas anti-talonnage (mantraps), caméras, alarmes, gestion des visiteurs — se superposent pour que le talonnage, les portes calées ouvertes et les visiteurs non escortés soient empêchés, pas simplement enregistrés. La sécurité des personnes couvre la sécurité des déplacements, la formation de sensibilisation, la gestion des urgences et les procédures de contrainte, et sa règle prime sur tout autre objectif de ce domaine : en cas d'urgence, évacuez d'abord les personnes, les portes des voies d'évacuation se déverrouillent en cas de défaillance (fail safe), et les systèmes, les données et les preuves viennent ensuite. Le manager qui enferme le personnel avec un intrus pour protéger une salle de serveurs a échoué à l'examen et au travail. Les opérations, de bout en bout, sont la discipline de décider ces choses à l'avance, de les répéter et de pouvoir prouver qu'elles fonctionnent.",
      ]},
      { heading: "Essentiel de l'examen — récapitulatif à haut rendement", body: [
        "Enquêtes : quatre types, charge de la preuve différente, service juridique tôt, ordre de volatilité, images hachées, chaîne de possession, appât légal et provocation non. Surveillance : corrélation SIEM, journaux centraux protégés conservés au-delà du délai de détection, surveillance des flux sortants, UEBA pour les abus d'apparence autorisée, chasse aux menaces pour ce qui n'a pas de nom. Maîtrise quotidienne : configurations de référence avec détection de la dérive, moindre privilège, séparation des tâches, accès privilégiés gérés, rotation des postes, supports chiffrés et suivis en transit. Incidents : détecter, répondre et confiner, atténuer, signaler, reprendre, corriger, leçons apprises — jamais restaurer dans un réseau non confiné, jamais fermer au rétablissement. Défenses : WAF pour les attaques applicatives, l'IDS détecte et l'IPS prévient, pots de miel comme signal pur, bac à sable, listes d'autorisation contre listes de blocage, les outils d'IA ont encore besoin de propriétaires. Correctifs et changements : prioriser selon l'exploitabilité et l'exposition, mesures compensatoires avec propriétaires et expirations, changement d'urgence accéléré et documenté, jamais sauté. Reprise : sauvegardes immuables ou hors ligne avec restaurations testées, sites froids, tièdes et chauds selon l'indisponibilité tolérée, tests du plan de reprise de la relecture à l'interruption complète, la continuité d'activité couvre les personnes et les locaux, les couches physiques empêchent le talonnage, et les personnes passent toujours en premier.",
        "Scénario de labo écrit : une entreprise conserve sept jours de journaux locaux, partage un seul compte administrateur, envoie les bandes de sauvegarde dans une fourgonnette non verrouillée, restaure les victimes d'un rançongiciel avant de confiner la propagation, saute en silence un correctif critique parce qu'il casse une application héritée, déploie des correctifs d'urgence sans enregistrement de changement, n'a jamais testé une restauration et laisse le personnel talonner pour entrer dans le centre de données. Classez les corrections par rayon d'impact, nommez l'objectif derrière chacune et énoncez quelle preuve montrerait que chaque mesure fonctionne réellement.",
      ]},
      {
        heading: "Objectif 7.13 — Exercices de continuité d’activité",
        body: [
          "La planification de continuité appartient au métier, et les exercices prouvent que les personnes peuvent l’exécuter. Discussions sur table parcourent les décisions, exercices fonctionnels pratiquent contournements manuels et communications, et exercices complets font tourner les processus alternatifs pour de vrai. La seule répétition de bascule IT ne teste pas si paie, contact client, notification réglementaire et coordination fournisseur fonctionnent quand le bâtiment ou un système clé disparaît.",
          "Chaque exercice exige objectifs, participants des unités métier, contraintes réalistes, observateurs consignant les écarts, et actions correctives suivies avec responsables et dates. Exercez les parties gênantes : autorité de décision quand les dirigeants sont injoignables, listes de contact périmées, dépendances à un seul fournisseur. Un plan de continuité non testé est une hypothèse.",
        ],
      },
    ],
    examples: [{ title: "Quel objectif, et qu'est-ce qui prouve que la mesure fonctionne ?", code: "Constat                          Objectif  Preuve de fonctionnement\n-------------------------------  --------  ------------------------------\nJournaux disparus avant détection 7.2      Conservation centrale au-delà du délai\nCompte administrateur partagé    7.4       Usage privilégié en coffre, enregistré\nBandes dans une fourgonnette ouverte 7.5   Supports chiffrés, registres de possession\nRestauration avant confinement   7.6       Chronologie d'incident, confiné d'abord\nCorrectif critique sauté en silence 7.8    Propriétaire, mesure compensatoire, expiration\nCorrectif d'urgence sans enregistrement 7.9 Approbation accélérée, documenté après\nSauvegardes jamais testées en restauration 7.10 Résultats de tests de restauration chronométrés\nTalonnage vers le centre de données 7.14   Portes verrouillées entre elles, journaux d'entrée", explanation: "Chaque constat opérationnel se rattache à un objectif nommé. Corrigez le processus derrière et exigez une preuve de fonctionnement, pas un nettoyage ponctuel." }],
    cheatSheet: [
      ["Objectifs", "7.1 enquêtes à 7.15 sécurité des personnes (15 objectifs)"],
      ["Ordre de volatilité", "Registres, mémoire, état du réseau, disque, journaux distants"],
      ["Chaîne de possession", "Qui a détenu la preuve, quand, hachée à chaque étape"],
      ["Règle des journaux", "Centraux, protégés, conservés au-delà du délai de détection"],
      ["UEBA et flux sortants", "Attrape les abus d'apparence autorisée et les données qui partent"],
      ["Séparation des tâches", "Personne ne demande, n'approuve et n'exécute seul"],
      ["Ordre d'incident", "Détecter, confiner, atténuer, signaler, reprendre, corriger, apprendre"],
      ["Pot de miel", "Aucun utilisateur légitime : tout contact est un signal ; appât"],
      ["Exception de correctif", "Mesures compensatoires, propriétaire, expiration — jamais en silence"],
      ["Changement d'urgence", "Accéléré et documenté, jamais sauté"],
      ["Règle des sauvegardes", "Copies immuables ou hors ligne, restaurations testées, hors site"],
      ["Les personnes d'abord", "Évacuer d'abord ; les portes de secours se déverrouillent (fail safe)"],
    ],
    further_reading: [
      { title: "NIST SP 800-61 Rev. 3, recommandations sur la réponse aux incidents", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final" },
      { title: "NIST SP 800-34 Rev. 1, guide de planification de contingence", url: "https://csrc.nist.gov/pubs/sp/800/34/r1/final" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
    ],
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
  'cissp-d8b': {
    overview: [
      "Objectifs couverts (référentiel ISC2, en vigueur le 15 avril 2024) : 8.1 sécurité dans le cycle de développement logiciel ; 8.2 mesures de sécurité dans les écosystèmes de développement ; 8.3 évaluation de l'efficacité de la sécurité logicielle ; 8.4 impact de sécurité des logiciels acquis ; 8.5 lignes directrices et normes de codage sécurisé.",
      "Cette leçon en profondeur suppose le socle du domaine 8 acquis et pose la question managériale derrière chaque publication : à quel moment de la vie de ce système la sécurité a-t-elle été décidée, et quelle preuve subsiste que la décision a tenu ? La plupart des défauts applicatifs ne sont pas installés par des attaquants ; ils sont écrits, relus, fusionnés et livrés par nous. Lisez pour les choix que vous devez défendre : les portes du cycle de vie, les mesures sur les dépôts et les pipelines, des tests qui prouvent quelque chose, l'évaluation des fournisseurs et des normes de codage qui survivent à la pression des échéances.",
    ],
    learn: [
      { heading: "Objectif 8.1 — Le cycle de vie : la sécurité décidée tôt, ou payée tard", body: [
        "Chaque méthodologie de développement a un endroit où la sécurité entre ou est plaquée après coup. Le modèle en cascade (waterfall) prend les exigences de sécurité et la modélisation des menaces dans les phases d'exigences et de conception, avec des portes qui doivent passer avant la construction. L'agile prend les mêmes décisions en plus petits morceaux : critères d'acceptation de sécurité dans les récits (stories), cas d'abus à côté des cas d'usage, et une définition du terminé (definition of done) qui inclut revue, analyse et tests, de sorte qu'aucun sprint n'est « terminé » avec la sécurité reportée à une phase de durcissement qui ne sera jamais planifiée. Les modèles en spirale et itératifs revisitent le risque à chaque cycle, ce qui convient aux systèmes à haut risque. La méthodologie n'est jamais l'excuse : quel que soit le modèle choisi par l'entreprise, le travail du responsable de la sécurité est de nommer les points de décision, de les doter d'une équipe de produit intégrée qui inclut la sécurité, et de refuser le schéma où la première revue de sécurité a lieu la semaine avant la publication, quand seules les corrections cosmétiques sont encore abordables.",
        "Les modèles de maturité transforment cet argument en programme. OWASP SAMM donne une feuille de route ouverte et prescriptive couvrant gouvernance, conception, mise en œuvre, vérification et opérations ; BSIMM décrit ce que les entreprises réelles font réellement, donc il sert de référence comparative plutôt que de prescription ; CMMI évalue la maturité des processus, de l'ad hoc à l'optimisation, et ne dit rien par lui-même sur le code sécurisé. L'exploitation et la maintenance font partie du cycle de vie, pas une pensée après coup : cadence des correctifs, composants en fin de vie, gestion des changements avec analyse d'impact et retour arrière, et mise hors service sécurisée qui détruit les données et révoque les identifiants. Les environnements de test obéissent à la même discipline — les données de production sont masquées ou synthétisées avant d'atteindre les développeurs, parce qu'une copie de test avec de vrais dossiers clients est une violation de production en attente d'un mot de passe plus faible.",
      ]},
      { heading: "Objectif 8.2 — L'écosystème : dépôts, pipelines et chaîne d'approvisionnement", body: [
        "Le logiciel moderne est assemblé, pas écrit : bibliothèques, cadres applicatifs, conteneurs, outils de construction et assistants par IA contribuent tous du code dont l'organisation répondra. Les mesures gardent donc l'écosystème. Les dépôts de code reçoivent protection des branches, revue indépendante obligatoire, commits signés quand le risque le justifie, analyse des secrets qui bloque les poussées (push), et jetons au moindre privilège qui expirent. Le pipeline CI/CD est une infrastructure de production dotée d'un pouvoir de production, il déploie donc avec sa propre identité auditée — jamais des identifiants de développeur partagés depuis des portables — et chaque étape fait échouer la construction comme un test qui échoue : analyse des secrets au commit, SAST et analyse de composition logicielle (SCA) à la construction, analyse des images et de l'infrastructure en tant que code à l'empaquetage, DAST contre l'application en cours d'exécution en préproduction (staging), et un artefact signé avec provenance à la publication. Un SBOM enregistre ce qu'il y a dedans, de sorte que la prochaine faille critique de bibliothèque devient une requête, pas un projet d'archéologie.",
        "DevSecOps, c'est ce pipeline plus la rétroaction : la surveillance à l'exécution, l'admission des vulnérabilités et les leçons des incidents refluent vers les exigences et les priorités du carnet de produit (backlog). Les pièges managériaux sont constants. Un analyseur dont personne ne possède les constats est de la décoration ; donnez à chaque constat un propriétaire et une échéance selon la gravité. Épingler les dépendances pour toujours afin d'éviter les ruptures échange une vulnérabilité connue contre de la commodité. Laisser le serveur de construction approuver sa propre production, ou les développeurs approuver leurs propres changements, retire l'indépendance qui fait de la revue une preuve. Et le code généré par les assistants par IA est une entrée non fiable aux bonnes manières : il peut porter des motifs non sûrs, des fragments problématiques sur le plan des licences et des dépendances hallucinées, il passe donc la même revue, la même analyse et les mêmes tests que le code d'une nouvelle recrue — parce que la responsabilité en incombe à celui qui fusionne, pas au modèle.",
      ]},
      { heading: "Objectif 8.3 — Efficacité : des tests qui prouvent, des indicateurs qui disent vrai", body: [
        "L'évaluation répond à une question : le logiciel est-il réellement sûr, et comment le saurions-nous ? Chaque technique prouve une tranche différente. Le SAST lit le source et trouve tôt les motifs dangereux, mais ne peut pas prouver la logique d'autorisation à l'exécution. Le DAST sonde l'application en cours d'exécution de l'extérieur. L'IAST l'instrumente de l'intérieur pendant les tests. Le fuzzing nourrit les analyseurs syntaxiques et les interfaces d'entrées mal formées pour trouver plantages et défauts de mémoire. La revue de code — humaine, indépendante, jamais auto-approuvée — attrape les erreurs de conception et de logique que les outils ne voient pas. Le test d'intrusion prouve l'exploitabilité en contexte. Une analyse propre est une affirmation sur ce qu'un outil a cherché, jamais un certificat que l'application est sûre ; l'examen adore le manager qui sait quelle preuve correspond à quelle affirmation.",
        "L'audit, la journalisation et les indicateurs ferment la boucle. Les applications journalisent les événements de sécurité — authentification, échecs d'autorisation, actions administratives — vers un magasin central, à accès restreint et inviolable, et ne journalisent jamais mots de passe, jetons ni données de paiement complètes, parce que le magasin de journaux devient alors la violation. L'analyse des risques des constats pèse exploitabilité, exposition et impact d'affaires, et l'atténuation est suivie jusqu'au retest, pas jusqu'à la fermeture du ticket. Les indicateurs doivent résister aux manipulations : la vitesse de fermeture seule récompense les corrections superficielles, suivez donc les défauts échappés, les taux de réouverture, le temps moyen de correction par gravité et la part des publications qui passent les portes sans exception. Un processus d'exception existe — propriétaire, expiration, mesures compensatoires, acceptation formelle — parce qu'une porte sans contournement légitime sera contournée illégitimement à la première échéance.",
      ]},
      { heading: "Objectif 8.4 — Logiciels acquis : vous héritez du cycle de vie du fournisseur", body: [
        "Les logiciels achetés, ouverts et gérés arrivent tous avec les pratiques de développement de quelqu'un d'autre à l'intérieur. L'évaluation commence avant la sélection : exigences de sécurité dans le contrat, preuves du cycle de développement sécurisé du fournisseur, engagements de divulgation des vulnérabilités et d'application des correctifs, droit d'audit ou rapports SOC 2 à jour pour les services, conditions de traitement des données et de sous-traitants, et clauses de sortie qui rendent les données sous une forme utilisable. Le séquestre de code (code escrow) protège la continuité si un fournisseur fait faillite ; il ne fait rien pour la sécurité du code tant que le fournisseur prospère. Un logiciel commercial sur étagère n'est pas sûr parce qu'il est commercial, et l'assurance verbale d'une équipe de vente n'est pas une preuve — le manager demande ce qui serait montré à un auditeur et intègre le prix de la réponse dans la décision.",
        "Le logiciel libre exige la même discipline avec d'autres signaux : obligations de licence, nombre et activité des mainteneurs, cadence de publication, vulnérabilités connues et rapidité de leur correction, et si le projet est une dépendance porteuse maintenue par un seul bénévole fatigué. L'analyse de composition logicielle et le SBOM gardent cet inventaire à jour après l'adoption, parce que l'évaluation à l'achat se dégrade le jour où un mainteneur s'en va. Les services gérés et le SaaS déplacent les opérations, pas la responsabilité ultime : l'organisation possède toujours la classification, la configuration des accès, les identifiants d'intégration et la décision des données qui peuvent partir. Quand un fournisseur ne peut pas satisfaire l'exigence, les options honnêtes sont des mesures compensatoires avec acceptation formelle du risque, un autre fournisseur, ou ne pas adopter — abaisser l'exigence en silence est la façon dont les incidents de chaîne d'approvisionnement commencent.",
      ]},
      { heading: "Objectif 8.5 — Codage sécurisé : normes, API, bases de données, code malveillant, IA", body: [
        "Les lignes directrices de codage sécurisé existent pour que les classes de défauts connues soient empêchées par construction, pas redécouvertes par les testeurs. Validez les entrées côté serveur contre une liste d'autorisation, encodez les sorties pour leur contexte, utilisez des requêtes paramétrées pour chaque appel de base de données, vérifiez l'autorisation pour chaque objet et chaque fonction côté serveur — l'autorisation défaillante au niveau de l'objet dans les API est exactement l'oubli de demander « cet appelant est-il propriétaire de cet enregistrement ? » — gérez les erreurs sans fuiter de traces d'appel ni de secrets, utilisez des bibliothèques cryptographiques éprouvées plutôt que d'inventer des schémas, et gérez sessions et jetons comme des identifiants. Les API ajoutent validation de schéma, limitation du débit, authentification sur chaque point de terminaison et un versionnement qui retire les anciennes versions plus faibles. Les bases de données ajoutent leur propre couche : transactions ACID pour l'intégrité, vues et limites d'agrégation contre les attaques par inférence qui déduisent des valeurs protégées de requêtes permises, et polyinstanciation là où le même enregistrement doit exister à différents niveaux de classification sans fuiter entre eux.",
        "Le code malveillant est la même discipline vue du côté de l'attaquant : les virus s'attachent, les vers se propagent d'eux-mêmes, les chevaux de Troie se déguisent, les rançongiciels chiffrent pour extorsion, les bombes logiques attendent un déclencheur, les rootkits se cachent et les portes dérobées contournent. La défense est en couches — moindre privilège pour que le code tourne avec peu de pouvoir, bac à sable pour le code non fiable, listes d'autorisation d'applications, anti-logiciels malveillants comme une couche plutôt que la stratégie, et artefacts signés vérifiés avant installation pour qu'un serveur de mise à jour compromis ne puisse pas trojaniser le parc. Les fonctionnalités d'IA et d'apprentissage automatique étendent encore la surface : les données d'entraînement peuvent être empoisonnées, les modèles peuvent être extraits ou inversés pour fuiter ce qu'ils ont appris, les invites (prompts) peuvent être injectées via du contenu non fiable, et une fonctionnalité d'IA sans propriétaire nommé n'a personne qui en réponde. La norme est constante dans tout cela : entrées non fiables, moindre privilège, provenance vérifiée et un propriétaire nommé qui répond du résultat.",
      ]},
      { heading: "Essentiel de l'examen — récapitulatif à haut rendement", body: [
        "Cycle de vie : exigences de sécurité et modélisation des menaces à la conception, critères de sécurité dans la définition du terminé, SAMM prescrit, BSIMM compare aux pairs, CMMI n'évalue que les processus, données de test masquées, mise hors service qui détruit données et accès. Écosystème : protection des branches et revue indépendante, secrets bloqués à la poussée, pipeline qui déploie avec sa propre identité auditée, portes SAST, SCA et DAST qui font échouer les constructions, SBOM pour l'inventaire, code généré relu comme non fiable. Efficacité : chaque test prouve une tranche différente, les analyses propres ne certifient rien, journaux centraux et sans secrets, indicateurs qui suivent défauts échappés et réouvertures, exceptions possédées et expirantes. Logiciels acquis : clauses contractuelles et preuves avant l'achat, le séquestre est de la continuité, pas de la sécurité, santé et licence du logiciel libre vérifiées, le SaaS déplace les opérations, pas la responsabilité ultime. Codage : valider les entrées, encoder les sorties, paramétrer les requêtes, autoriser chaque objet, inférence et polyinstanciation dans les bases de données, mises à jour signées contre les constructions trojanisées, les fonctionnalités d'IA ont besoin de propriétaires, de provenance et de défenses contre l'injection.",
        "Scénario de labo écrit : une entreprise ne revoit la sécurité qu'avant la publication, déploie depuis des portables avec des identifiants partagés, a des secrets dans l'historique du dépôt, une bibliothèque non maintenue avec une faille critique, des données de production dans l'environnement de test, une API qui rend n'importe quel enregistrement par son identifiant, des mises à jour non signées et un assistant par IA dont le code fusionne sans revue. Classez les corrections par rayon d'impact, nommez l'objectif derrière chacune et énoncez quelle preuve montrerait que chaque mesure fonctionne réellement.",
      ]},
    ],
    examples: [{ title: "Où la sécurité a-t-elle été décidée, et qu'est-ce qui prouve qu'elle a tenu ?", code: "Constat                          Décidé à          Preuve de fonctionnement\n-------------------------------  ----------------  ------------------------------\nDéfaut de conception livré à chaque publication Exigences Modèle de menaces et critères de sécurité\nSecrets dans l'historique du dépôt Commit          Poussée bloquée ; clés renouvelées\nFaille critique de bibliothèque, sans propriétaire Construction Entrée SBOM, propriétaire, échéance\nDéploiement depuis des portables, identité partagée Publication Identité du pipeline au journal d'audit\nDonnées de production en test    Environnement     Données masquées ou synthétiques vérifiées\nAPI rendant tout enregistrement par identifiant Norme de codage Vérifications de propriété côté serveur\nMise à jour non signée trojanisée Publication      Signature vérifiée avant installation\nCode d'IA fusionné sans revue    Revue             Mêmes portes que le code humain", explanation: "Chaque constat se rattache à un point de décision du cycle de vie. Corrigez le point de décision et exigez une preuve de fonctionnement, pas un nettoyage ponctuel." }],
    cheatSheet: [
      ["Objectifs", "8.1 cycle de vie, 8.2 écosystème, 8.3 efficacité, 8.4 acquis, 8.5 codage"],
      ["Shift left", "Exigences et conception, pas la semaine avant la publication"],
      ["Définition du terminé", "Inclut revue, analyse et tests de sécurité"],
      ["SAMM / BSIMM / CMMI", "Feuille de route / référence des pairs / maturité des processus seulement"],
      ["Règle du dépôt", "Protection des branches, revue indépendante, secrets bloqués"],
      ["Identité du pipeline", "CI/CD déploie de façon auditée ; jamais d'identifiants de portable partagés"],
      ["SBOM", "Inventaire qui transforme la prochaine CVE en requête"],
      ["Analyse propre", "Prouve ce que l'outil a vérifié, jamais que l'application est sûre"],
      ["Règle des journaux", "Centraux, protégés et ne contenant jamais de secrets"],
      ["Logiciels acquis", "Preuves et clauses contractuelles ; le séquestre n'est pas la sécurité"],
      ["Autorisation API", "Vérifier la propriété de l'objet côté serveur, à chaque requête"],
      ["Code non fiable", "Généré, acquis ou mis à jour : relire, analyser, vérifier la signature"],
    ],
    further_reading: [
      { title: "NIST SP 800-218, cadre de développement logiciel sécurisé", url: "https://csrc.nist.gov/pubs/sp/800/218/final" },
      { title: "OWASP Application Security Verification Standard", url: "https://owasp.org/www-project-application-security-verification-standard/" },
      { title: "OWASP SAMM", url: "https://owaspsamm.org/" },
    ],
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
