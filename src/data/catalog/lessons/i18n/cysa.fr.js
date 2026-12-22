// Traduction fr-FR (français de France, registre « vous ») des leçons
// CySA+ (8/8 : cysa-soc-foundations … cysa-reporting en ordre de
// leçons ; les 3 dernières ajoutées le 2026-12-22, cours complet) —
// source d'auteur uniquement, lue par scripts/export-content.mjs.
// Ne jamais importer depuis le code de l'application : les corps
// premium traduits passent par l'API de contenu avec droit d'accès,
// comme l'anglais. Structure strictement parallèle à ../cysa.js —
// le test de parité src/i18n/lessonI18n.test.js le vérifie. Les
// commandes, le code et les acronymes restent en anglais ; les
// commentaires et libellés sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "cysa-soc-foundations": {
    "cheatSheet": [
      [
        "Niveaux du SOC",
        "Le niveau 1 trie les alertes ; le niveau 2 enquête sur les escalades ; le niveau 3 chasse les menaces et soutient la réponse."
      ],
      [
        "Vrai positif / faux positif / faux négatif",
        "Vraie attaque alertée / activité bénigne alertée / vraie attaque manquée. Les faux négatifs sont les plus dangereux."
      ],
      [
        "Fatigue des alertes",
        "Désensibilisation par excès de faux positifs ; guérie par le réglage, la corrélation et l'automatisation."
      ],
      [
        "SIEM",
        "Collecte, normalise et corrèle les journaux pour une détection centrale ; ne bloque pas le trafic en ligne."
      ],
      [
        "Événement contre incident",
        "Un événement est toute occurrence observable ; un incident est une violation de politique ou de sécurité confirmée."
      ],
      [
        "Gravité contre priorité",
        "La gravité est l'impact technique ; la priorité est l'ordre de réponse incluant le contexte d'affaires."
      ],
      [
        "Runbook contre playbook",
        "Un runbook est étape par étape pour un type d'alerte ; un playbook est un plan de réponse conditionnel plus large."
      ],
      [
        "MTTD / MTTR / temps de présence",
        "Temps moyen de détection, temps moyen de réponse, et combien de temps un attaquant reste non détecté."
      ],
      [
        "Ligne de base",
        "Un profil de comportement normal utilisé pour repérer les anomalies."
      ],
      [
        "Enrichissement",
        "Ajouter automatiquement le contexte d'actif, de renseignement sur les menaces et d'alertes liées à un ticket."
      ],
      [
        "ZTNA",
        "Architecture réseau Zero Trust : accès par utilisateur, par appareil, par application après vérification."
      ],
      [
        "SASE",
        "Secure access service edge : réseau + sécurité (SWG, CASB, ZTNA) livrés depuis le cloud."
      ],
      [
        "Concepts de journalisation",
        "Ingestion, configuration, intégrité et sécurité, synchronisation du temps (NTP), rétention."
      ],
      [
        "PAM / gestion des secrets",
        "Mettre en coffre et faire tourner les identifiants privilégiés ; garder les clés API et secrets hors du code."
      ],
      [
        "OT / ICS / SCADA",
        "Technologie opérationnelle : disponibilité d'abord ; correctifs et analyses suivent les contraintes de production."
      ]
    ],
    "examples": [
      {
        "code": "Alerte : 25 échecs de connexion pour svc_backup depuis 10.4.2.88, puis 1 succès\n1. Est-ce réel ?        La source est un poste ; svc_backup ne se connecte que depuis BKP01\n2. Qu'est-ce qui est touché ?  Compte de domaine avec droits de sauvegarde (haute valeur)\n3. Est-ce que ça se propage ?   La même source a touché 3 serveurs en 10 min\n4. Gravité/priorité ? Compromission d'identifiants sur un compte privilégié -> P1\n5. Escalader ?          Oui : niveau 2 + désactiver le compte selon le runbook",
        "explanation": "Un script de tri cohérent transforme une file bruyante en décisions ; la valeur de l'actif et la propagation définissent la priorité, pas la gravité par défaut de l'alerte.",
        "title": "Trier une alerte en cinq questions"
      }
    ],
    "further_reading": [
      {
        "title": "CompTIA Cybersecurity Analyst (CySA+)",
        "url": "https://www.comptia.org/certifications/cybersecurity-analyst"
      },
      {
        "title": "Cadre de cybersécurité du NIST",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "NIST SP 800-61 Rév. 3 — Réponse aux incidents",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
      }
    ],
    "learn": [
      {
        "body": [
          "Un SOC est typiquement structuré en niveaux parce que toutes les alertes ne méritent pas la même profondeur d'attention. Les analystes de niveau 1 sont la première ligne : ils surveillent la file d'alertes, effectuent le tri initial, enrichissent les tickets avec du contexte et escaladent tout ce qui semble véritablement malveillant. Leur travail est de filtrer — séparer le signal du bruit à volume, et le faire de façon cohérente.",
          "Les analystes de niveau 2 prennent les cas escaladés et mènent l'investigation approfondie : corréler les journaux entre sources, extraire des captures de paquets, examiner la télémétrie des terminaux et déterminer la portée. Le niveau 3 est là où vivent la chasse aux menaces et le travail proactif — une recherche fondée sur des hypothèses pour des menaces qui ont échappé à l'automatisation — aux côtés du soutien à la réponse aux incidents et de l'ingénierie de détection. Le chemin d'escalade va du niveau 1 au niveau 2 au niveau 3 à la direction, et il est défini dans le plan de réponse aux incidents pour que personne n'improvise la chaîne de commandement pendant une crise.",
          "Ce qui fait fonctionner le tri, c'est la priorisation, et la priorisation exige du contexte. Une alerte n'est jamais seulement une alerte : c'est un événement sur un actif, avec une gravité attachée, enrichi par le renseignement sur les menaces. La gravité est l'impact technique de l'événement ; la priorité est l'ordre de réponse, qui intègre le contexte d'affaires. Une alerte critique sur un contrôleur de domaine passe avant la même alerte sur un serveur d'impression, parce que la criticité de l'actif change ce que l'événement signifie. Les analystes qui trient sans contexte d'actif devinent."
        ],
        "heading": "Comment le SOC est organisé"
      },
      {
        "body": [
          "La précision commence par le vocabulaire. Un événement est toute occurrence observable — une connexion, une connexion bloquée, une correspondance d'empreinte de fichier. Un incident est un événement confirmé comme une violation de politique ou de sécurité. Seuls les incidents déclenchent le processus formel de réponse aux incidents ; tout le reste est du tri, de l'investigation ou du réglage. Confondre les deux gaspille les ressources de réponse ou en prive les vrais incidents.",
          "Chaque alerte porte aussi une classification. Un vrai positif est une alerte pour un événement malveillant réel. Un faux positif signale une activité bénigne — agaçant, mais le coût est le temps des analystes. Un faux négatif est le dangereux : une vraie attaque qui n'a produit aucune alerte. La fatigue des alertes — la désensibilisation qui vient de la noyade dans les faux positifs — est la façon dont les vrais positifs sont manqués. Le réglage, la corrélation et l'automatisation sont les remèdes, pas demander aux analystes d'essayer simplement plus fort.",
          "Les runbooks et les playbooks gardent le tri cohérent. Un runbook est une procédure documentée étape par étape pour un type d'alerte précis — vérifiez ce journal, cherchez cette empreinte, escaladez si X. Un playbook est plus large : un plan de réponse conditionnel qui relie plusieurs runbooks, outils et décisions. Les runbooks rendent le niveau 1 cohérent ; les playbooks rendent les réponses complexes reproductibles. Et l'enrichissement — ajouter automatiquement le propriétaire de l'actif, le renseignement sur les menaces et les alertes liées à un ticket — est ce qui permet à un analyste de niveau 1 de prendre une bonne décision en deux minutes au lieu de vingt."
        ],
        "heading": "Alertes, événements et l'anatomie du tri"
      },
      {
        "body": [
          "Le SIEM — gestion des informations et des événements de sécurité — est le système nerveux du SOC. Il collecte les journaux des pare-feu, IDS/IPS, EDR, serveurs, systèmes d'identité et pistes d'audit du cloud, les normalise dans un schéma commun pour que les journaux de différents fournisseurs puissent être cherchés et comparés ensemble, et les corrèle : relier des événements liés entre sources en un seul incident pour qu'une attaque produise un dossier au lieu de cinquante alertes.",
          "La normalisation mérite l'accent parce qu'elle est invisible quand elle fonctionne. Un pare-feu appelle une adresse source src_ip, un agent de terminaux l'appelle srcAddr, et sans normalisation l'analyste ne peut pas demander « montrez-moi tout ce que cette IP a touché » dans les deux. Les analyseurs extraient les champs des journaux bruts dans le schéma du SIEM, et la qualité de ces analyseurs détermine discrètement la qualité de chaque détection construite par-dessus.",
          "Sachez ce que le SIEM ne fait pas. Il ne bloque pas le trafic en ligne — c'est le travail de l'IPS, et les blocages de l'IPS deviennent des événements à vérifier, pas une vérité fiable. Il ne remplace pas les agents de terminaux. Il fournit une visibilité centrale, et sa valeur est entièrement en aval de la qualité des journaux, de la couverture et du réglage. Un SIEM avec une mauvaise télémétrie est une usine à alertes très chère."
        ],
        "heading": "Le SIEM au centre"
      },
      {
        "body": [
          "La journalisation commence avant le SIEM : l'ingestion doit capturer les bons événements, la configuration décide ce qui est journalisé et à quelle verbosité, l'intégrité et la sécurité protègent les journaux contre la falsification — hachage, accès restreint, transfert vers un stockage séparé — la synchronisation du temps (NTP) garde les horodatages comparables entre sources, et la rétention définit combien de temps les journaux restent cherchables, c'est-à-dire la fenêtre de retour criminalistique. Une alerte avec une horloge fausse est une preuve que vous ne pouvez pas utiliser.",
          "L'accès a dépassé le périmètre. L'architecture réseau Zero Trust (ZTNA) accorde l'accès par utilisateur, appareil et application après vérification, au lieu de faire confiance à tout ce qui est dans le réseau. Le secure access service edge (SASE) combine les fonctions de réseau et de sécurité — passerelle web sécurisée, courtier de sécurité d'accès au cloud, ZTNA — livrées depuis le cloud, pour qu'un travailleur à distance obtienne les mêmes contrôles qu'un travailleur au bureau. Le cloud hybride répartit les charges entre sur site et cloud, et le SOC doit voir les deux côtés avec la même télémétrie.",
          "Sur l'hôte, le durcissement supprime ce qui n'est pas nécessaire, la structure de fichiers définit où vivent la configuration et les journaux, et une poignée de fichiers critiques — /etc/passwd, /etc/shadow, la base SAM, les stockages de tâches planifiées — sont les premières choses qu'un attaquant cible et les premières qu'un analyste vérifie. Les processus système révèlent la compromission quand ils se comportent anormalement. L'identité est l'autre plan de contrôle : l'authentification prouve qui vous êtes, l'autorisation décide ce que vous pouvez faire, la gestion des accès privilégiés (PAM) met en coffre et fait tourner les identifiants d'administrateur, et la gestion des secrets garde les clés API et les mots de passe hors du code et de la configuration.",
          "Le chiffrement protège les données au repos et en transit ; les concepts de protection des données — classification, traitement et prévention des pertes — décident ce qui obtient les contrôles les plus forts. L'infrastructure en dessous est de plus en plus native du cloud, virtualisée ou conteneurisée, et atteinte par des API qui sont elles-mêmes une surface d'attaque à surveiller. La gestion des appareils couvre les flottes mobiles et de terminaux : un appareil non géré est un risque non géré.",
          "Enfin, la technologie opérationnelle (OT) — les systèmes de contrôle industriel (ICS) et la supervision et acquisition de données (SCADA) — fait tourner les usines, les services publics et les pipelines, et elle suit des règles différentes : la disponibilité bat la confidentialité, les fenêtres de correctifs se mesurent en arrêts planifiés, et une analyse qui serait routinière en TI peut arrêter une ligne de production. Le travail de l'analyste est de surveiller l'OT avec la même discipline, en utilisant la même journalisation et détection, sans le traiter comme un autre réseau de bureau."
        ],
        "heading": "Concepts d'architecture de sécurité (1.1)"
      },
      {
        "body": [
          "Trois indicateurs dominent les rapports du SOC. Le temps moyen de détection (MTTD) est le temps moyen entre la compromission et la détection — un MTTD plus bas limite combien de temps un attaquant opère sans être vu. Le temps moyen de réponse (MTTR) est le temps moyen entre la détection et le confinement ou la remédiation — la vitesse à laquelle le SOC transforme la connaissance en action. Le temps de présence est combien de temps un attaquant reste non détecté dans l'environnement, et les moyennes du secteur se mesurent en jours à semaines, raison pour laquelle la chasse aux menaces existe.",
          "Les lignes de base rendent ces indicateurs significatifs. Une ligne de base est un profil de comportement normal — heures de connexion normales, volumes de trafic normaux, arbres de processus normaux — et les écarts par rapport à elle sont ce qui déclenche l'investigation. Sans ligne de base, chaque anomalie est un pile ou face ; avec une, l'analyste peut dire à quoi ressemble « anormal » pour cet environnement précis.",
          "Enfin, la surveillance continue est la posture permanente du SOC : collecte et analyse continues de la télémétrie de sécurité, pas un audit annuel ou une revue trimestrielle. Les cadres comme le NIST CSF l'attendent, et tout l'intérêt de la structure en niveaux, des runbooks et du SIEM est de rendre la surveillance continue durable — assez précise pour y faire confiance, assez automatisée pour passer à l'échelle, et assez mesurée pour s'améliorer."
        ],
        "heading": "Mesurer le SOC"
      }
    ],
    "overview": [
      "Un centre d'opérations de sécurité (SOC) est l'endroit où la détection devient action. Chaque alerte qu'un pare-feu, un agent de terminaux ou un système d'identité produit atterrit dans le SOC, et les analystes décident — habituellement en quelques minutes — s'il s'agit de bruit, d'une mauvaise configuration ou du premier signe d'un intrus. La différence entre un événement contenu et une brèche se décide souvent dans cette file de tri.",
      "Cette leçon couvre l'organisation du SOC, la façon dont les alertes sont triées et escaladées, ce qu'un SIEM fait réellement de toute cette télémétrie, et les indicateurs — MTTD, MTTR, temps de présence — selon lesquels l'efficacité d'un SOC se mesure."
    ]
  },
  "cysa-vuln-basics": {
    "cheatSheet": [
      [
        "Analyse de vulnérabilités",
        "Découverte automatisée des faiblesses connues dans les systèmes."
      ],
      [
        "Avec identifiants contre sans identifiants",
        "Les analyses avec identifiants s'authentifient et voient les niveaux de correctifs et configurations ; les analyses sans identifiants ne voient que les faiblesses exposées sur le réseau. Exécutez les deux."
      ],
      [
        "Analyse fondée sur agent",
        "Un agent léger sur l'hôte rapporte les vulnérabilités continuellement ; couvre les systèmes hors ligne et éphémères."
      ],
      [
        "CVSS",
        "Norme ouverte notant la gravité 0,0–10,0 ; groupes de métriques de base, temporelles et environnementales. 9,0–10,0 est critique."
      ],
      [
        "CVE",
        "Identifiant public unique pour une vulnérabilité connue, au format CVE-AAAA-NNNNN."
      ],
      [
        "NVD",
        "Base du NIST enrichissant les CVE avec des scores CVSS et des références."
      ],
      [
        "Remédiation contre atténuation contre acceptation",
        "Corriger la cause racine / réduire l'exposition sans corriger / accepter formellement le risque avec approbation et expiration."
      ],
      [
        "Contrôle compensatoire",
        "Segmentation, signatures IPS ou surveillance qui rendent survivable un défaut incorrigible."
      ],
      [
        "Évaluation de vulnérabilités contre test d'intrusion",
        "L'évaluation trouve et rapporte ; le test d'intrusion exploite pour prouver l'impact."
      ],
      [
        "CIS Benchmarks",
        "Conseils de configuration sécurisée fondés sur le consensus, utilisés pour l'analyse de conformité."
      ],
      [
        "Inventaire des actifs",
        "Vous ne pouvez pas analyser ce dont vous ignorez l'existence."
      ],
      [
        "Analyse interne contre externe",
        "Vue de l'intérieur (après compromission) contre vue de l'attaquant depuis l'extérieur."
      ],
      [
        "Analyse passive contre active",
        "Écouter sans sonder contre envoyer du trafic pour des réponses plus complètes."
      ],
      [
        "Analyse de ligne de base",
        "Vérifier la configuration contre PCI DSS, CIS Benchmarks ou ISO 27000."
      ],
      [
        "Nmap / Masscan / Angry IP Scanner",
        "Outils d'analyse et de cartographie réseau."
      ],
      [
        "Burp Suite / ZAP / Nikto",
        "Analyseurs d'applications web."
      ],
      [
        "Nessus / Nuclei / OpenVAS",
        "Analyseurs de vulnérabilités."
      ],
      [
        "ScoutSuite / Prowler / Trivy / Checkov",
        "Outils d'évaluation de l'infrastructure cloud."
      ],
      [
        "Atomic Red Team / Caldera",
        "Simulation d'attaque par brèche : exécuter des techniques d'adversaire pour tester les détections."
      ]
    ],
    "examples": [
      {
        "code": "Hôte 10.0.5.20 (Ubuntu 22.04)\nSans identifiants :  22/tcp OpenSSH 8.9p1 (bannière)  -> 3 CVE « possibles »\nAvec identifiants :  openssh-server 1:8.9p1-3ubuntu0.10 (dpkg)\n                   -> 0 CVE ; le fournisseur a rétroporté les correctifs",
        "explanation": "Les vérifications de bannière devinent à partir des chaînes de version et manquent les rétroportages de distribution ; l'analyse authentifiée lit la base de paquets et supprime les faux positifs.",
        "title": "Comparer les analyses avec et sans identifiants"
      }
    ],
    "further_reading": [
      {
        "title": "Base nationale des vulnérabilités",
        "url": "https://nvd.nist.gov/"
      },
      {
        "title": "Programme CVE",
        "url": "https://www.cve.org/"
      },
      {
        "title": "FIRST — CVSS",
        "url": "https://www.first.org/cvss/"
      }
    ],
    "learn": [
      {
        "body": [
          "Un analyseur de vulnérabilités sonde les systèmes et compare ce qu'il trouve à une base de faiblesses connues — correctifs manquants, mauvaises configurations, identifiants faibles, services exposés. C'est une découverte automatisée, et sa valeur est la couverture : il vérifie chaque actif dans le périmètre, de la même façon, chaque fois, sans se fatiguer ni sauter les serveurs ennuyeux.",
          "Les analyses avec identifiants s'authentifient à la cible avec les identifiants fournis et voient ce que l'analyseur ne pourrait jamais observer de l'extérieur : niveaux de correctifs installés, réglages du registre, politique de sécurité locale, correctifs urgents manquants. Les analyses sans identifiants ne voient que ce qui est exposé sur le réseau. Aucune ne suffit seule — les analyses authentifiées trouvent les correctifs manquants, les non authentifiées confirment ce qu'un attaquant peut réellement atteindre — donc les programmes matures exécutent les deux.",
          "L'analyse fondée sur agent ajoute une troisième option : un agent léger sur l'hôte qui rapporte continuellement les vulnérabilités sans analyse réseau planifiée. Les agents règlent les angles morts de l'analyse périodique — portables endormis pendant la fenêtre d'analyse, instances cloud qui vivent quelques heures — et ils collectent continuellement plutôt que selon un horaire. Le compromis est le déploiement et la maintenance de la flotte d'agents elle-même.",
          "Le périmètre d'analyse est une décision formelle, pas une pensée après coup : l'ensemble défini d'actifs inclus dans une analyse. Analyser hors périmètre peut violer des contrats, des règlements ou le bon sens — et l'analyse est souvent planifiée hors des heures de bureau parce qu'une analyse agressive peut dégrader la performance ou faire planter des systèmes patrimoniaux fragiles. Une analyse qui fait tomber la production n'est pas une analyse réussie."
        ],
        "heading": "Comment fonctionne l'analyse de vulnérabilités"
      },
      {
        "body": [
          "Chaque constat a besoin d'un langage commun pour « à quel point est-ce grave ». CVSS — le système commun de notation des vulnérabilités — est la norme ouverte pour noter la gravité des vulnérabilités de 0,0 à 10,0. Il a trois groupes de métriques : les métriques de base décrivent les propriétés intrinsèques du défaut (vecteur d'attaque, complexité, privilèges requis, impact), les métriques temporelles ajustent les facteurs qui changent avec le temps (maturité du code d'exploitation, niveau de remédiation), et les métriques environnementales ajustent votre déploiement précis. Un score de 9,0 à 10,0 est critique ; 7,0 à 8,9 est élevé.",
          "Connaissez les limites de CVSS, parce que l'examen les teste. CVSS mesure la gravité — à quel point la vulnérabilité est grave dans l'abstrait — pas la probabilité d'exploitation dans votre environnement. Un 9,8 sur un système isolé sans code d'exploitation dans la nature peut compter moins qu'un 7,5 avec exploitation active. La notation guide l'attention ; elle ne remplace pas le jugement.",
          "CVE et la NVD sont la couche d'identification sous le score. Un CVE est un identifiant public unique pour une vulnérabilité connue, au format CVE-AAAA-NNNNN, pour que tout le secteur puisse désigner le même défaut sans ambiguïté. La NVD — la base nationale des vulnérabilités du NIST — est la principale source américaine qui enrichit chaque CVE avec des scores CVSS, des références et les produits touchés. Quand un analyseur rapporte un constat, il pointe en fin de compte vers une entrée CVE dans la NVD."
        ],
        "heading": "CVSS, CVE et la NVD"
      },
      {
        "body": [
          "Chaque constat confirmé se termine par l'une de trois dispositions, et les confondre est un échec opérationnel et d'audit. La remédiation corrige la cause racine — habituellement en corrigeant ou reconfigurant — pour que la vulnérabilité n'existe plus. L'atténuation réduit l'exposition sans corriger entièrement le défaut : une signature IPS, la segmentation réseau, la désactivation d'une fonction vulnérable. Une exception, ou acceptation du risque, est l'acceptation formelle documentée de la vulnérabilité sans la corriger, approuvée par un propriétaire du risque avec une date d'expiration.",
          "L'atténuation est préférée quand aucun correctif n'existe — un zero-day, un système patrimonial que le fournisseur ne soutient plus, ou un changement qui ne peut pas être fait pendant une période d'affaires critique. L'outil de choix est le contrôle compensatoire : une segmentation qui isole le serveur incorrigible, une signature IPS qui bloque l'exploitation, une surveillance renforcée qui attraperait son usage. Les contrôles compensatoires ne font pas disparaître le constat ; ils le rendent survivable jusqu'à ce que la remédiation soit possible.",
          "Les exceptions ont besoin d'un flux de travail, sinon elles deviennent permanentes. Un processus d'exception sain exige une demande, une évaluation du risque, l'approbation d'un propriétaire et une date d'expiration qui force la réévaluation. Le risque des exceptions indéfinies est l'accumulation silencieuse — chaque risque accepté est petit, mais le portefeuille grandit jusqu'à devenir le chemin d'attaque. L'acceptation du risque est une décision avec une durée de vie."
        ],
        "heading": "Remédiation, atténuation et acceptation"
      },
      {
        "body": [
          "Une évaluation de vulnérabilités trouve et rapporte les faiblesses ; un test d'intrusion tente de les exploiter pour prouver l'impact. L'évaluation répond « qu'est-ce qui ne va pas », le test d'intrusion répond « qu'est-ce qu'un attaquant peut réellement en faire ». Les évaluations sont plus larges et plus sûres à exécuter régulièrement ; les tests d'intrusion sont plus profonds et habituellement ponctuels. Les programmes ont besoin des deux, à des cadences différentes.",
          "L'analyse de conformité de configuration vérifie les systèmes contre des lignes de base sécurisées plutôt que des CVE connus — en demandant « ce système est-il configuré comme nous avons décidé qu'il devait l'être ? » Les CIS Benchmarks sont la référence standard ici : des conseils de configuration sécurisée fondés sur le consensus pour les plateformes et applications, construits par des praticiens et librement disponibles. Un système peut être entièrement corrigé et rester insécurisé parce que sa configuration a dérivé de la ligne de base.",
          "Cette dérive mérite d'être nommée explicitement. La dérive de configuration, ce sont les systèmes qui divergent graduellement de leurs lignes de base sécurisées avec le temps — la règle de pare-feu ajoutée pour un projet et jamais retirée, le service réactivé par une mise à jour. L'analyse de conformité continue existe parce que la dérive est constante, et la gestion des vulnérabilités qui ne suit que les CVE manque les mauvaises configurations que les attaquants exploitent réellement. Et l'enchaînement de vulnérabilités est la raison pour laquelle même les constats de faible gravité comptent : les attaquants combinent plusieurs défauts mineurs en un chemin d'exploitation sérieux, donc le « faible » que vous avez reporté peut être le tremplin vers le « critique » que vous craigniez."
        ],
        "heading": "L'analyse en contexte"
      },
      {
        "body": [
          "L'analyse commence par l'inventaire des actifs : vous ne pouvez pas analyser ce dont vous ignorez l'existence, et les actifs non gérés sont ceux que les attaquants trouvent d'abord. La planification pèse ensuite la planification horaire (quand les analyses tournent), les opérations (quelles fonctions d'affaires sont touchées), la performance (le trafic d'analyse peut saturer les liens), les niveaux de sensibilité (avec quelle agressivité sonder), la segmentation (quelles zones réseau sont dans le périmètre) et les exigences réglementaires (les analyses PCI DSS ont leurs propres règles).",
          "Les types d'analyse se choisissent selon la question. Les analyses internes tournent depuis l'intérieur du réseau et voient ce qu'un hôte compromis verrait ; les analyses externes tournent depuis l'extérieur et voient la vue de l'attaquant. Les analyses fondées sur agent rapportent continuellement depuis l'hôte ; les analyses sans agent sondent sur le réseau. Les analyses avec identifiants s'authentifient et voient les niveaux de correctifs ; les analyses sans identifiants ne voient que ce qui est exposé. Les analyses passives écoutent sans envoyer de sondes — sûres pour les systèmes fragiles — tandis que les analyses actives envoient du trafic et obtiennent des réponses plus complètes. Les analyses de découverte et de cartographie énumèrent les hôtes et services ; l'empreinte d'appareil identifie les systèmes d'exploitation et versions ; l'analyse de ligne de base de sécurité vérifie la configuration contre une norme — PCI DSS, CIS Benchmarks ou la série ISO 27000.",
          "Les outils eux-mêmes tombent en familles. Analyse et cartographie réseau : Angry IP Scanner et Masscan pour la découverte rapide d'hôtes et de ports. Outils polyvalents : Nmap pour sonder, le Metasploit Framework pour valider l'exploitabilité, Maltego pour l'analyse de liens, Recon-ng pour la reconnaissance fondée sur OSINT. Analyseurs d'applications web : Burp Suite, Zed Attack Proxy (ZAP) et Nikto pour trouver les défauts dans les applications web. Analyseurs de vulnérabilités : Nessus, Nuclei et OpenVAS pour la chasse systématique aux CVE. Évaluation de l'infrastructure cloud : ScoutSuite, Prowler, Trivy et Checkov pour les mauvaises configurations dans les comptes cloud et l'infrastructure en code. Simulation d'attaque par brèche (BAS) : Atomic Red Team et Caldera pour exécuter en sécurité de vraies techniques d'adversaire contre vos propres défenses afin de prouver si les détections se déclenchent."
        ],
        "heading": "Méthodes d'analyse et outils d'évaluation (2.1 / 2.2)"
      }
    ],
    "overview": [
      "Vous ne pouvez pas défendre ce que vous n'avez pas inventorié, et vous ne pouvez pas corriger ce que vous n'avez pas trouvé. L'analyse de vulnérabilités est la découverte automatisée et systématique des faiblesses connues dans les systèmes — la lampe de poche qui transforme une surface d'attaque inconnue en liste priorisée de problèmes.",
      "Cette leçon couvre le fonctionnement des analyses, la façon dont les constats sont notés et nommés par CVSS et CVE, et la décision fondamentale que chaque constat impose : le remédier, l'atténuer, ou accepter formellement le risque."
    ]
  },
  "cysa-siem-soar": {
    "cheatSheet": [
      [
        "Corrélation",
        "Relier des événements liés entre sources en un seul incident."
      ],
      [
        "Règle de corrélation",
        "Logique qui déclenche une alerte quand un modèle défini d'événements se produit."
      ],
      [
        "Cas d'usage SIEM",
        "Un scénario de détection défini cartographié à une menace précise."
      ],
      [
        "Réglage",
        "Ajuster les seuils, ajouter des listes d'autorisation et exiger des conditions pour réduire les faux positifs."
      ],
      [
        "SOAR",
        "Orchestration, automatisation et réponse de sécurité : des playbooks automatisés qui agissent sur les alertes."
      ],
      [
        "Déclencheur de playbook",
        "La condition d'alerte qui démarre une séquence d'actions automatisées."
      ],
      [
        "Risque d'automatisation",
        "Le confinement entièrement automatisé peut perturber les affaires légitimes ; gardez selon la confiance et la réversibilité."
      ],
      [
        "IOC contre IOA",
        "Un IOC est un artefact de compromission (empreinte, IP) ; un IOA décrit un comportement d'attaque. Les IOA sont plus durables."
      ],
      [
        "STIX / TAXII",
        "STIX est le format du renseignement sur les menaces ; TAXII est le protocole pour l'échanger."
      ],
      [
        "UEBA",
        "Établit la ligne de base du comportement normal des utilisateurs et entités pour signaler les anomalies."
      ],
      [
        "Wireshark / tcpdump",
        "Capture et analyse de paquets ; Zeek journalise connexions/DNS/fichiers, Snort et Suricata sont des IDS à signatures."
      ],
      [
        "CyberChef",
        "Décodage et analyse dans le navigateur des charges utiles encodées."
      ],
      [
        "OTX / MISP / OpenCTI",
        "Plateformes de renseignement sur les menaces agrégeant indicateurs et contexte."
      ],
      [
        "EDR / XDR / MDM",
        "Détection et réponse sur terminaux ; XDR la prolonge entre télémétries ; MDM couvre les appareils mobiles."
      ],
      [
        "WHOIS / AbuseIPDB / GEO-IP",
        "Propriété de domaine, abus rapportés et géolocalisation IP : vérifications de réputation."
      ],
      [
        "Strings / VirusTotal / YARA",
        "Analyse de fichiers : extraire le texte, vérifier les empreintes contre des moteurs, apparier des modèles."
      ],
      [
        "Joe Sandbox / Cuckoo Sandbox",
        "Faire détoner des fichiers suspects en isolement et enregistrer le comportement."
      ],
      [
        "EVTX / JSON / YAML",
        "Journaux d'événements Windows, données API/journaux, configuration — les formats que les analystes lisent."
      ],
      [
        "Risques de l'IA",
        "Hallucinations, exposition de données, empoisonnement de modèle, invites malveillantes (injection d'invite)."
      ],
      [
        "Gouvernance de l'IA",
        "La conformité légale/réglementaire et les politiques d'usage de l'IA bornent ce qui peut aller à un modèle."
      ],
      [
        "API / webhooks / plug-ins",
        "Comment SOAR intègre SIEM, pare-feu, EDR et tickets."
      ]
    ],
    "examples": [
      {
        "code": "title: Force brute puis succès depuis une source\nlogsource: { product: windows, service: security }\ndetection:\n  fail:    { EventID: 4625 }\n  success: { EventID: 4624 }\n  condition: fail | count(TargetUserName) by IpAddress > 10 and success\ntimeframe: 10m\nlevel: high",
        "explanation": "Aucun événement seul n'est intéressant ; la séquence depuis une IP en dix minutes l'est. Écrire les règles en Sigma vous laisse convertir la même logique vers Splunk, Sentinel ou Elastic.",
        "title": "Une règle de corrélation (Sigma)"
      }
    ],
    "further_reading": [
      {
        "title": "Tutoriel de recherche Splunk",
        "url": "https://docs.splunk.com/Documentation/Splunk/latest/SearchTutorial/Aboutthesearchapp"
      },
      {
        "title": "Vue d'ensemble de Microsoft Sentinel",
        "url": "https://learn.microsoft.com/en-us/azure/sentinel/overview"
      },
      {
        "title": "Elastic Security — Moteur de détection",
        "url": "https://www.elastic.co/guide/en/security/current/detection-engine-overview.html"
      }
    ],
    "learn": [
      {
        "body": [
          "La corrélation d'événements est la proposition de valeur centrale du SIEM : relier des événements liés entre sources en un seul incident. Cinq échecs de connexion sur le VPN, une connexion réussie depuis un nouveau pays et une alerte de voyage impossible pour le même utilisateur sont trois événements et une histoire. Sans corrélation, l'analyste travaille trois tickets ; avec, il travaille un dossier avec un récit.",
          "Une règle de corrélation est la logique qui déclenche une alerte quand un modèle défini d'événements se produit — une séquence, un seuil, une combinaison entre sources. Un cas d'usage SIEM est le scénario de détection défini derrière la règle, cartographié à une menace précise : voyage impossible, force brute suivie d'un succès, modèles de rappel de logiciel malveillant. Les bons programmes écrivent d'abord les cas d'usage et ensuite les règles, parce qu'une règle sans modèle de menace n'est qu'une devinette avec de la syntaxe.",
          "L'agrégation se tient à côté de la corrélation dans la boîte à outils de réduction du bruit : combiner des événements similaires en un pour réduire le volume d'alertes. Dix mille refus de pare-feu identiques deviennent un événement agrégé avec un compteur. L'agrégation ne détecte rien de nouveau — elle rend le détectable gérable. Et une liste de surveillance est la lentille personnalisée de l'analyste : une liste d'entités comme des IP, des utilisateurs ou des domaines sur lesquelles le SIEM alerte chaque fois qu'elles apparaissent, utile pour suivre des personnes d'intérêt, des actifs critiques ou l'infrastructure d'un acteur de menace."
        ],
        "heading": "Corrélation : transformer les événements en incidents"
      },
      {
        "body": [
          "Aucune règle de corrélation ne survit au premier contact avec un environnement réel. Le réglage est la façon dont une détection bruyante devient utile : ajuster les seuils pour que le comportement normal arrête de déclencher, ajouter des listes d'autorisation pour les entités connues bonnes, et exiger des conditions supplémentaires avant qu'une alerte se déclenche. Une règle qui se déclenche cent fois par jour avec un vrai positif n'est pas une détection — elle entraîne les analystes à l'ignorer.",
          "Le réglage est continu parce que les environnements changent. Nouvelles applications, nouveaux utilisateurs, nouvelle infrastructure déplacent tous la ligne de base, et chaque changement peut rendre une règle réglée bruyante à nouveau — ou pire, rendre aveugle une règle qui fonctionnait. La discipline est de revoir régulièrement la performance de détection : taux de vrais positifs par règle, tendances du volume d'alertes et écarts de couverture par rapport aux menaces auxquelles vous faites réellement face.",
          "Connaissez les modes de défaillance. Une règle sur-réglée supprime de vraies attaques — les faux négatifs que personne ne remarque jusqu'à l'incident. Une règle sous-réglée noie les analystes — fatigue des alertes qui laisse passer les vrais positifs. Le réglage est l'échange entre ces deux, et il n'est jamais fini, seulement entretenu."
        ],
        "heading": "Réglage : le travail sans fin"
      },
      {
        "body": [
          "SOAR — orchestration, automatisation et réponse de sécurité — est ce qui arrive quand les playbooks deviennent exécutables. Là où un SIEM détecte, SOAR agit : exécuter des playbooks automatisés qui enrichissent les tickets, créent des dossiers, bloquent des IP, désactivent des comptes et isolent des terminaux en réponse aux alertes. Le déclencheur est la condition d'alerte qui démarre une séquence d'actions automatisées ; le playbook est le flux de travail lui-même.",
          "Les cibles réalistes d'automatisation sont les parties répétitives et à faible jugement du tri : l'enrichissement (tirer automatiquement le propriétaire de l'actif, le renseignement sur les menaces et les alertes liées dans le ticket), la création de tickets et le confinement réversible comme bloquer une IP connue malveillante. Ce sont les tâches qui consomment des heures d'analyste sans exiger le jugement d'analyste, et les automatiser est la façon dont un SOC passe à l'échelle sans embaucher linéairement.",
          "Le risque principal de la réponse entièrement automatisée est de se tromper à la vitesse machine. Le confinement automatisé peut perturber les affaires légitimes — isoler le portable du PDG pendant une réunion du conseil à cause d'un faux positif est un événement de carrière. Les programmes matures gardent l'automatisation selon la confiance : entièrement automatique pour les actions à haute confiance et réversibles ; approbation humaine pour les destructives ou touchant les affaires. L'automatisation doit multiplier le jugement de l'analyste, pas le remplacer.",
          "L'intégration est ce qui rend SOAR réel : les API connectent le SIEM au pare-feu, à l'EDR et au système de tickets ; les webhooks poussent les événements entre outils en temps réel ; les plug-ins prolongent la plateforme vers de nouveaux produits. Normaliser les processus — playbooks et runbooks documentés, coordination d'équipe claire — et rationaliser les opérations par l'automatisation, l'enrichissement des données, le réglage des règles et alertes et les tableaux de bord est la façon dont un SOC devient plus rapide sans devenir plus gros."
        ],
        "heading": "SOAR : l'automatisation avec jugement"
      },
      {
        "body": [
          "L'intégration des flux de renseignement sur les menaces donne automatiquement à chaque alerte son contexte : le SIEM apparie les indicateurs observés — IP, domaines, empreintes — contre des flux d'artefacts connus malveillants et attache les résultats à l'alerte. Une alerte « le poste a parlé à 203.0.113.44 » devient « le poste a parlé à un serveur C2 de rançongiciel connu », et la première décision de l'analyste est à moitié prise.",
          "Deux vocabulaires comptent ici. Un IOC — indicateur de compromission — est un artefact de compromission comme une empreinte, une IP ou un domaine ; c'est la preuve que quelque chose s'est déjà produit. Un IOA — indicateur d'attaque — décrit un comportement en cours, comme un modèle de processus suspect. Les IOC sont précis et expirent vite quand les attaquants font tourner leur infrastructure ; les IOA décrivent un comportement et restent pertinents plus longtemps. Les détections construites sur les IOA sont plus durables que celles construites sur les IOC.",
          "STIX et TAXII sont les normes qui laissent ce renseignement circuler entre organisations et outils : STIX est le format pour exprimer le renseignement sur les menaces, TAXII est le protocole pour l'échanger. Ensemble, ils sont la façon dont un flux d'un fournisseur, d'une agence gouvernementale ou d'un groupe de partage sectoriel arrive dans votre SIEM sous une forme lisible par machine. Et UEBA — analyse du comportement des utilisateurs et entités — prolonge la même idée au comportement : établir la ligne de base de l'activité normale des utilisateurs et appareils pour signaler les anomalies, ce qui est la façon d'attraper l'initié et le compte compromis qu'aucune signature ne reconnaîtrait."
        ],
        "heading": "Le renseignement sur les menaces dans le pipeline"
      },
      {
        "body": [
          "L'analyse de paquets est le premier arrêt quand le réseau raconte l'histoire : Wireshark et tcpdump capturent et dissèquent le trafic, tandis que Snort, Suricata et Zeek le surveillent continuellement — Snort et Suricata comme détection d'intrusion fondée sur signatures, Zeek comme moniteur de sécurité réseau qui journalise les connexions, le DNS et les fichiers sous forme structurée. Quand une charge utile semble encodée, CyberChef la décode et l'analyse dans le navigateur sans toucher le réseau de production.",
          "L'analyse de journaux est le travail du SIEM, alimenté par des plateformes de renseignement sur les menaces — AlienVault OTX (Open Threat Exchange), MISP (Malware Information Sharing Platform) et OpenCTI (Open Cyber Threat Intelligence) — qui agrègent les indicateurs et le contexte de la communauté. La sécurité des terminaux est l'EDR et son extension XDR, qui corrèlent la télémétrie des terminaux, du réseau et de l'identité ; la gestion des appareils mobiles (MDM) couvre les téléphones et tablettes. Les vérifications de réputation commencent avec WHOIS pour la propriété de domaine, AbuseIPDB pour les abus rapportés et GEO-IP pour l'endroit où une adresse prétend être.",
          "L'analyse de fichiers répond « ce binaire est-il malveillant » : la commande strings extrait le texte lisible, VirusTotal vérifie une empreinte contre des dizaines de moteurs, et les règles YARA apparient des modèles dans les fichiers et la mémoire. Quand un fichier ou une URL doit être exécuté pour être compris, le bac à sable — Joe Sandbox, Cuckoo Sandbox — le fait détoner en isolement et enregistre ce qu'il fait. La reconnaissance de modèles relie le tout : les expressions régulières taillent les indicateurs dans les journaux, et lire une commande suspecte — un one-liner PowerShell en base64, un curl vers un site de collage brut — est une compétence en soi. L'analyse d'e-mails a son propre outil dans MXToolbox, vérifiant le DNS, les listes noires et la configuration du serveur de messagerie. L'analyse du comportement des utilisateurs et entités (UEBA), sous forme ouverte OpenUBA, établit la ligne de base du comportement normal des utilisateurs et appareils pour signaler les anomalies que les signatures manquent.",
          "Les données elles-mêmes arrivent dans des formats que l'analyste doit lire : JSON et XML pour les API et journaux, YAML pour la configuration, et EVTX — le format de journal d'événements Windows — pour les preuves sur l'hôte. Et quand les outils s'épuisent, les scripts comblent l'écart : Python pour l'analyse de journaux et l'automatisation d'API, PowerShell pour l'investigation Windows, script shell pour Linux."
        ],
        "heading": "La boîte à outils de l'analyste (1.3)"
      },
      {
        "body": [
          "L'IA est entrée dans le SOC comme outil et comme risque. Du côté outil, les analystes l'utilisent pour comparer des artefacts — ce binaire ressemble-t-il à un échantillon connu ? — pour analyser des fichiers journaux à un volume qu'aucun humain ne peut lire, pour rédiger des documents et rapports, pour enquêter sur les incidents en corrélant les événements entre sources, et pour piloter l'automatisation et l'orchestration dans les playbooks SOAR.",
          "Les risques sont précis et testables. Les hallucinations sont des sorties confiantes, plausibles et fausses — une IA qui invente un indicateur ou une ligne de journal qui n'a jamais existé. L'exposition de données arrive quand des journaux sensibles ou des détails d'incident sont collés dans un modèle dont l'opérateur les conserve. L'empoisonnement de modèle corrompt les données d'entraînement pour que le modèle classe mal sur demande. Les invites malveillantes — injection d'invite — trompent le modèle pour qu'il ignore ses instructions, par exemple par du texte caché dans un fichier journal ou un ticket qu'on lui demande de résumer.",
          "La gouvernance est la réponse : la conformité légale ou réglementaire contraint quelles données peuvent être envoyées à un modèle, et les politiques d'usage de l'IA définissent quels outils sont approuvés, ce qui peut y être collé et quand un humain doit vérifier la sortie. La règle pour l'analyste est la même que pour toute automatisation : l'IA accélère le jugement, elle ne le remplace pas — chaque constat assisté par IA est vérifié contre les preuves brutes avant de devenir une décision."
        ],
        "heading": "L'IA dans les opérations de sécurité (1.6)"
      }
    ],
    "overview": [
      "Un SIEM qui déclenche dix mille alertes par jour n'est pas une capacité de détection — c'est un générateur de bruit. La différence entre un SIEM qui fonctionne et un que les analystes ignorent, c'est la corrélation, la logique qui transforme des événements épars en incidents cohérents, et le réglage, la discipline qui garde cette logique honnête.",
      "Cette leçon couvre la corrélation et le réglage, l'automatisation SOAR qui les prolonge, et le renseignement sur les menaces qui donne à chaque alerte son contexte — des IOC et IOA à STIX et TAXII."
    ]
  },
  "cysa-threat-hunting": {
    "cheatSheet": [
      [
        "Chasse aux menaces",
        "Recherche proactive, fondée sur des hypothèses, de menaces qui ont échappé à la détection automatisée."
      ],
      [
        "Boucle de chasse",
        "Émettre l'hypothèse, enquêter, découvrir et informer."
      ],
      [
        "Pilotée par le renseignement contre pilotée par les données",
        "La pilotée par le renseignement part des rapports de menace et des TTP ; la pilotée par les données explore la télémétrie pour des anomalies."
      ],
      [
        "Balisage C2",
        "Rappels réguliers à faible volume à intervalles fixes vers des domaines rares."
      ],
      [
        "Tunneling DNS",
        "Longs sous-domaines encodés avec un volume élevé de requêtes vers des domaines rares."
      ],
      [
        "Analyse NetFlow",
        "Qui a parlé à qui, quand et combien — sans le contenu des paquets."
      ],
      [
        "Living-off-the-land",
        "Attaquants utilisant des outils légitimes (PowerShell, WMI) pour échapper à la détection. Détectez le mauvais usage, pas l'outil."
      ],
      [
        "En-têtes d'e-mail",
        "Return-Path, la chaîne Received et SPF/DKIM/DMARC montrent la vraie origine d'un message."
      ],
      [
        "Ordre de volatilité",
        "Collectez d'abord les preuves les plus volatiles : cache et RAM avant disque et journaux."
      ],
      [
        "Analyse de chronologie",
        "Ordonner les artefacts par horodatage pour reconstruire l'attaque."
      ],
      [
        "APT / menace interne",
        "Acteur patient bien doté contre personne fiable abusant de l'accès."
      ],
      [
        "Pyramide de la douleur",
        "Empreintes et IP sont bon marché à changer pour les attaquants ; les TTP sont coûteuses."
      ],
      [
        "Confiance : actualité, pertinence, exactitude",
        "À quel point un rapport de renseignement est frais, applicable et corroboré."
      ],
      [
        "OSINT / sources fermées / partage",
        "Sources publiques, flux privés et renseignement partagé entre organisations."
      ],
      [
        "IoC atomique contre comportemental",
        "Un seul fait (empreinte, IP) contre un modèle d'activité ; le comportemental dure plus longtemps."
      ],
      [
        "STRIDE",
        "Usurpation, falsification, répudiation, divulgation d'informations, DoS, élévation de privilège."
      ],
      [
        "Cartographie des menaces / cartes de chaleur",
        "Tracer les menaces contre les systèmes ; visualiser la couverture de détection et les angles morts."
      ],
      [
        "Tromperie cybernétique",
        "Pots de miel et identifiants leurres qui gaspillent le temps de l'attaquant et révèlent ses méthodes."
      ],
      [
        "BEC / typosquatting / raccourcisseurs d'URL",
        "Fraude par usurpation, domaines ressemblants, destinations de liens cachées."
      ],
      [
        "Voyage impossible",
        "Même compte à deux endroits distants plus vite qu'une personne ne pourrait voyager."
      ]
    ],
    "examples": [
      {
        "code": "SELECT run_key_value, COUNT(DISTINCT host) AS hosts\nFROM autoruns\nGROUP BY run_key_value\nORDER BY hosts ASC\nLIMIT 10;\n\n-- résultat : C:\\Users\\Public\\svchost.exe   hosts = 1",
        "explanation": "Le logiciel légitime tourne sur des centaines de machines ; un autorun vu sur un hôte, dans un dossier public, avec un nom de binaire système, est là où regarder d'abord.",
        "title": "Compter les piles pour trouver les autoruns rares"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "MITRE ATT&CK — Techniques d'entreprise",
        "url": "https://attack.mitre.org/techniques/enterprise/"
      },
      {
        "title": "CISA — Menaces et avis cybernétiques",
        "url": "https://www.cisa.gov/topics/cyber-threats-and-advisories"
      }
    ],
    "learn": [
      {
        "body": [
          "Une chasse commence par une hypothèse : une supposition éclairée sur le comportement d'attaquant à tester contre la télémétrie. « Les affiliés de rançongiciel abusent de notre passerelle RDP » est une hypothèse ; « regardons les journaux » n'en est pas une. L'hypothèse concentre la chasse, définit quelles preuves la confirmeraient ou la réfuteraient, et empêche l'analyste de se noyer dans les données.",
          "La boucle elle-même a quatre mouvements : émettre l'hypothèse, enquêter, découvrir et informer. Vous formez l'hypothèse, fouillez la télémétrie pour la tester, découvrez soit une activité malveillante soit une hypothèse réfutée, et informez l'organisation — nouvelles détections, configurations durcies, runbooks mis à jour. Une chasse qui ne trouve rien a quand même de la valeur si elle produit une détection ou ferme un angle mort ; la seule chasse ratée est celle qui n'enseigne rien.",
          "Les chasses viennent de deux directions. La chasse pilotée par le renseignement part des rapports de menace et des TTP connues des acteurs — cartographier un playbook de rançongiciel publié contre votre propre télémétrie. La chasse pilotée par les données explore la télémétrie pour des anomalies sans piste de renseignement précise, cherchant l'étrangeté statistique qui s'avère être un intrus. Les programmes matures font les deux : le renseignement vous dit où regarder d'abord, les données vous disent ce que vous ne cherchiez pas."
        ],
        "heading": "La boucle de chasse"
      },
      {
        "body": [
          "Le renseignement sur les menaces commence par qui attaque. Une menace persistante avancée (APT) est un acteur bien doté et patient — habituellement soutenu par un État — qui travaille une cible pendant des mois. Une menace interne est l'employé, l'entrepreneur ou le partenaire qui a déjà accès et en abuse. Les deux se jugent par leurs tactiques, techniques et procédures (TTP) : ce qu'ils font, comment ils le font, et les outils et commandes précis qu'ils utilisent.",
          "Tout le renseignement n'est pas également utile. La Pyramide de la douleur classe les indicateurs selon ce qu'il coûte à l'attaquant de les changer : empreintes et IP en bas (triviales à faire tourner), noms de domaine et artefacts réseau au milieu, et TTP en haut — changer votre façon d'opérer est coûteux. La confiance dans un rapport de renseignement vient de trois facteurs : l'actualité (à quel point est-il frais), la pertinence (s'applique-t-il à votre secteur et vos systèmes) et l'exactitude (a-t-il été corroboré). Une faible confiance ne signifie pas le jeter — elle signifie vérifier avant d'agir.",
          "Les méthodes de collecte se divisent en trois : renseignement de sources ouvertes (OSINT) depuis du matériel public, renseignement de sources fermées depuis des flux privés ou classifiés, et partage de renseignement sur les menaces entre organisations — ISAC, flux de fournisseurs, avis gouvernementaux. Les indicateurs de compromission (IoC) viennent en deux types : indicateurs atomiques (une empreinte, une IP, un domaine — un seul fait) et indicateurs comportementaux (un modèle d'activité). Les indicateurs atomiques expirent vite ; les comportementaux durent.",
          "La modélisation des menaces rend la pensée explicite : STRIDE parcourt l'usurpation, la falsification, la répudiation, la divulgation d'informations, le déni de service et l'élévation de privilège pour chaque composant. La cartographie des menaces trace ces menaces contre vos systèmes, et les cartes de chaleur — y compris la couverture ATT&CK Navigator — montrent où la détection est forte et où elle est aveugle. La tromperie cybernétique complète l'ensemble : pots de miel et identifiants leurres qui gaspillent le temps de l'attaquant et révèlent ses méthodes. L'intérêt de tout cela est le même : comprendre l'adversaire assez bien pour le chasser, pas seulement réagir à lui."
        ],
        "heading": "Concepts de renseignement sur les menaces (1.4)"
      },
      {
        "body": [
          "Le réseau se rappelle ce que les terminaux essaient d'oublier. Le balisage de commande et contrôle (C2) a une forme reconnaissable dans les journaux : des rappels réguliers et à faible volume à intervalles fixes, souvent vers des domaines rares ou nouvellement enregistrés, avec de petits nombres d'octets cohérents. Les humains naviguent irrégulièrement ; les logiciels malveillants appellent la maison selon un horaire. Cette régularité est le signal.",
          "Le tunneling DNS abuse du seul protocole que presque chaque réseau autorise partout. Dans les journaux, il ressemble à de longs sous-domaines encodés avec un volume élevé de requêtes vers des domaines rares — données exfiltrées ou commandes reçues dans des requêtes DNS qu'aucun résolveur légitime ne générerait. Dix mille requêtes vers des sous-domaines d'apparence aléatoire d'un seul domaine en une heure n'est pas une mauvaise configuration ; c'est un canal d'exfiltration ou un tunnel en cours d'établissement.",
          "L'analyse NetFlow répond à la question structurelle : qui a parlé à qui, quand, et combien — sans le contenu des paquets. C'est ainsi que vous repérez le poste téléversant des gigaoctets vers une IP externe à 2 h du matin, le serveur parlant à une adresse qu'il n'a jamais contactée, le modèle de mouvement latéral d'un hôte analysant ses voisins. Les données de flux sont assez compactes pour être conservées des mois, ce qui en fait le terrain de chasse pour les intrusions lentes et à longue présence."
        ],
        "heading": "Lire la télémétrie réseau"
      },
      {
        "body": [
          "Sur le terminal, les relations de processus racontent l'histoire. Les relations parent-enfant de processus inattendues — Word engendrant PowerShell, rundll32.exe tournant sans ligne de commande et faisant des connexions externes — sont des signes classiques d'injection de processus et d'exécution de charge utile. Les attaquants pratiquent de plus en plus le living-off-the-land : utiliser des outils système légitimes comme PowerShell, WMI et PsExec au lieu de logiciels malveillants personnalisés, parce que les outils fiables contournent les listes d'autorisation et laissent moins de résidu criminalistique. La défense n'est pas de bloquer l'outil mais de détecter son mauvais usage.",
          "L'e-mail reste le vecteur d'accès initial le plus commun, et les en-têtes sont la preuve. Return-Path, la chaîne Received et les résultats SPF, DKIM et DMARC montrent d'où un message vient réellement contre d'où il prétend venir. Un e-mail de « banque » dont la chaîne Received commence chez un FAI résidentiel et échoue aux trois vérifications d'authentification n'est pas un e-mail de banque. La détonation d'URL — ouvrir en sécurité un lien suspect dans un bac à sable pour observer son comportement — répond à ce que le lien fait sans risquer un poste.",
          "La persistance dans les systèmes d'e-mail est plus subtile que les logiciels malveillants : les attaquants créent des règles de transfert automatique ou des règles qui cachent leur activité, copiant silencieusement le courrier entrant vers des adresses externes ou déplaçant les notifications de sécurité hors de la boîte de réception. La revue des règles de boîte aux lettres appartient à chaque enquête de compromission, parce que l'attaquant qui continue de lire l'e-mail de la victime garde son accès aux réinitialisations de mot de passe.",
          "Les indicateurs d'ingénierie sociale méritent leur propre vocabulaire. La compromission d'e-mail d'affaires (BEC) est une fraude par usurpation — un message qui semble venir d'un dirigeant ou d'un fournisseur, ordonnant un paiement ou une réinitialisation d'identifiants. Le typosquatting enregistre des domaines ressemblants (rnicrosoft.com, your-bank-secure.com) pour attraper le clic imprudent, et les raccourcisseurs d'URL cachent la vraie destination derrière un lien d'apparence fiable. Les indicateurs fondés sur l'identité complètent le tableau : une compromission de compte IAM, un accès non autorisé et le voyage impossible — le même compte se connectant depuis deux endroits distants plus vite qu'une personne ne pourrait voyager."
        ],
        "heading": "Preuves des terminaux et des e-mails"
      },
      {
        "body": [
          "Quand la chasse fait surface une piste, la criminalistique la confirme. La criminalistique de mémoire trouve ce que la criminalistique de disque ne peut pas : logiciels malveillants sans fichier, code injecté et clés de chiffrement qui n'existent que dans la RAM. Un processus qui semble propre sur le disque mais a des fils injectés en mémoire est la signature de l'art moderne, et la capture de mémoire est souvent le seul moyen de le voir.",
          "La collecte suit l'ordre de volatilité : rassemblez d'abord les preuves les plus éphémères — cache et registres du CPU, RAM, connexions réseau, processus en cours — avant de passer au disque et aux journaux. Les preuves volatiles disparaissent dès qu'un système est éteint ou redémarré, donc l'ordre n'est pas une suggestion. Un analyste qui image le disque avant de capturer la mémoire a déjà perdu la charge utile sans fichier.",
          "L'analyse de chronologie reconstruit ensuite l'attaque en ordonnant les artefacts par horodatage — modifications de fichiers, entrées de journal, changements de registre — en un seul récit de ce qui s'est passé quand. Et la sculpture de fichiers (file carving) récupère les fichiers supprimés de l'espace disque non alloué, utile quand les attaquants essaient de couvrir leurs traces. Ensemble, elles transforment une compromission confirmée en histoire complète : accès initial, persistance, mouvement latéral et exfiltration, chacun avec son horodatage."
        ],
        "heading": "Confirmer avec la criminalistique"
      }
    ],
    "overview": [
      "La détection automatisée attrape le connu. La chasse aux menaces existe pour tout le reste — le logiciel malveillant nouveau, l'outil légitime mal utilisé, l'exfiltration lente qu'aucune signature ne décrit. C'est une recherche proactive, fondée sur des hypothèses, dans la télémétrie pour des menaces qui ont échappé aux défenses automatisées.",
      "Cette leçon couvre la façon dont les chasses sont structurées, à quoi ressemble le comportement d'attaquant dans la télémétrie réseau, de terminaux et d'e-mails, et les techniques criminalistiques qui confirment ce que la chasse découvre."
    ]
  },
  "cysa-vuln-management": {
    "cheatSheet": [
      [
        "EPSS",
        "Système de notation de prédiction d'exploitation : probabilité estimée qu'une vulnérabilité soit exploitée dans les 30 prochains jours."
      ],
      [
        "KEV de la CISA",
        "Catalogue des vulnérabilités connues pour être activement exploitées ; les inscriptions KEV passent avant la priorisation par CVSS seul."
      ],
      [
        "CVSS contre probabilité",
        "CVSS mesure la gravité, pas la probabilité d'exploitation. Appariez-le avec EPSS et KEV."
      ],
      [
        "Validation",
        "Confirmer qu'un constat d'analyseur est réel et exploitable avant d'agir dessus."
      ],
      [
        "SLA de remédiation",
        "Un délai pour corriger les vulnérabilités fondé sur la gravité, par ex. critiques en jours."
      ],
      [
        "Flux d'exception",
        "Demande, évaluation du risque, approbation du propriétaire, date d'expiration. Les exceptions indéfinies s'accumulent en chemins d'attaque."
      ],
      [
        "Contrôle compensatoire",
        "Segmentation, signatures IPS ou surveillance qui réduisent l'exposition quand la correction est impossible."
      ],
      [
        "Dérive de configuration",
        "Systèmes divergent graduellement des lignes de base sécurisées ; attrapée par l'analyse de conformité continue."
      ],
      [
        "Vieillissement des vulnérabilités",
        "Combien de temps les vulnérabilités restent ouvertes au-delà de leurs SLA de remédiation."
      ],
      [
        "Divulgation coordonnée",
        "Le chercheur rapporte en privé, le fournisseur remédie, la divulgation publique suit le correctif."
      ],
      [
        "Types de contrôles",
        "Administratifs (politiques), techniques (pare-feu, chiffrement), physiques (serrures, badges)."
      ],
      [
        "Fonctions de contrôles",
        "Préventive, détective, réactive, corrective."
      ],
      [
        "Appétit / inhérent / résiduel",
        "Volonté d'accepter le risque ; risque avant contrôles ; risque après contrôles."
      ],
      [
        "Accepter / transférer / éviter / atténuer",
        "Les quatre stratégies de gestion du risque."
      ],
      [
        "SAST contre DAST",
        "SAST lit le code source ; DAST sonde l'application en cours d'exécution."
      ],
      [
        "SAMM",
        "Modèle de maturité d'assurance logicielle : mesure la maturité du développement sécurisé."
      ],
      [
        "SCA / SBOM",
        "L'analyse de composition logicielle inventorie les composants ; le SBOM les liste tous."
      ],
      [
        "Gestion de la surface d'attaque",
        "Découvrir et réduire continuellement ce qui est exposé."
      ]
    ],
    "examples": [
      {
        "code": "CVE              CVSS  EPSS   KEV  Actif           Ordre\n---------------  ----  -----  ---  --------------  -----\nCVE-2023-4966    9.4   0.97   Oui  NetScaler bord  1\nCVE-2024-1111    9.8   0.01   Non  Lab isolé       3\nCVE-2023-2222    7.5   0.62   Non  API de paiement 2",
        "explanation": "Le 9,8 tombe en dernier : presque aucune probabilité d'exploitation sur un hôte injoignable. La probabilité (EPSS, KEV) multipliée par la valeur de l'actif pilote l'ordre.",
        "title": "Classement fondé sur le risque avec EPSS et KEV"
      }
    ],
    "further_reading": [
      {
        "title": "Catalogue des vulnérabilités exploitées connues de la CISA",
        "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
      },
      {
        "title": "NIST SP 800-40 Rév. 4 — Gestion des correctifs",
        "url": "https://csrc.nist.gov/pubs/sp/800/40/r4/final"
      },
      {
        "title": "Base nationale des vulnérabilités",
        "url": "https://nvd.nist.gov/"
      }
    ],
    "learn": [
      {
        "body": [
          "CVSS mesure la gravité, pas la probabilité d'exploitation, et cet écart est là où vit la priorisation. EPSS — le système de notation de prédiction d'exploitation — le comble : la probabilité estimée qu'une vulnérabilité soit exploitée dans la nature dans les trente prochains jours, exprimée comme un score de 0 à 1. Un CVSS 9,8 avec un EPSS de 0,001 est un problème théorique ; un CVSS 7,5 avec un EPSS de 0,9 est une urgence opérationnelle.",
          "Le catalogue KEV de la CISA est l'instrument plus tranchant : la liste des vulnérabilités connues pour être activement exploitées dans la nature, entretenue par la CISA. Une inscription KEV est la vérité du terrain, pas une prédiction — quelqu'un exploite ceci maintenant, contre de vraies cibles. Les agences fédérales doivent remédier les entrées KEV selon des délais contraignants, et chaque organisation devrait traiter KEV comme sa priorité absolue. Le scénario d'examen classique est direct : un CVSS 9,8 sans exploitation connue contre un CVSS 7,5 inscrit au KEV — remédiez d'abord l'entrée KEV.",
          "La priorisation informée par les menaces généralise le principe : pondérez les vulnérabilités par le renseignement actif sur les menaces pertinent pour votre secteur, pas seulement par le score. Une vulnérabilité dans le concentrateur VPN que les affiliés de rançongiciel de votre secteur ciblent passe avant un défaut mieux noté dans un produit que personne n'attaque. La notation vous dit à quel point c'est grave ; le renseignement sur les menaces vous dit à quel point c'est probable ; la criticité de l'actif vous dit combien ça compte pour vous. La priorisation est les trois multipliés."
        ],
        "heading": "Au-delà de CVSS : prioriser par le risque"
      },
      {
        "body": [
          "Les constats avancent dans un pipeline : découverte, validation, priorisation, remédiation ou atténuation, et vérification. La validation de vulnérabilité — confirmer qu'un constat d'analyseur est réel et exploitable avant d'agir dessus — est l'étape que les programmes immatures sautent. Les analyseurs produisent des faux positifs ; corriger une vulnérabilité fantôme gaspille une fenêtre de changement et érode la confiance dans le programme. Validez d'abord, surtout pour les constats qui piloteront des changements d'urgence.",
          "Le test d'intrusion joue un rôle défini dans ce pipeline : il valide l'exploitabilité et démontre l'impact. Là où l'analyseur dit « ceci pourrait être exploité », le test d'intrusion dit « voici comment, et voici ce que ça donne ». Cette preuve est ce qui justifie la correction d'urgence auprès d'un propriétaire de système réticent et ce qui sépare les constats qui ont besoin d'un week-end de ceux qui peuvent attendre le cycle.",
          "La gestion continue des vulnérabilités est le modèle d'exploitation qui remplace le cycle trimestriel d'analyse et de panique : découverte, priorisation et remédiation continues comme processus permanent. Les actifs changent chaque jour — nouveaux systèmes, nouveaux logiciels, nouvelles expositions — et une évaluation ponctuelle se dégrade dès qu'elle se termine. L'objectif est un pipeline qui ne s'arrête jamais, pas un projet qui se termine."
        ],
        "heading": "Le flux de remédiation"
      },
      {
        "body": [
          "Un SLA de remédiation est un délai pour corriger les vulnérabilités fondé sur la gravité — constats critiques en jours, élevés en semaines, moyens dans le cycle. Les SLA transforment « nous devrions corriger ça » en engagement responsable avec un propriétaire et une date, et l'indicateur qui compte est le temps moyen de remédiation par gravité : à quelle vitesse l'organisation ferme réellement ce qu'elle a promis de fermer.",
          "Le flux d'exception gère les constats qui ne peuvent pas être corrigés à temps : une demande, une évaluation du risque, l'approbation du propriétaire et une date d'expiration qui force la réévaluation. Le mode de défaillance est l'exception indéfinie — risque accepté qui n'expire jamais et s'accumule silencieusement jusqu'à ce que les vulnérabilités acceptées deviennent le chemin d'attaque. Chaque exception devrait avoir une prochaine date de revue, sinon ce n'est pas une exception ; c'est une reddition.",
          "La dérive de configuration est la fuite lente dans chaque programme : les systèmes divergent graduellement de leurs lignes de base sécurisées avec le temps quand les administrateurs font des changements, les mises à jour réactivent des services et les correctifs temporaires deviennent permanents. La dérive est la raison pour laquelle l'analyse de conformité tourne continuellement et pourquoi « nous avons durci ce serveur l'an dernier » n'est pas une posture de sécurité. La ligne de base est le contrat ; la dérive en est la rupture."
        ],
        "heading": "SLA, exceptions et dérive"
      },
      {
        "body": [
          "Un programme de divulgation de vulnérabilités est le canal officiel pour que les chercheurs externes rapportent les défauts — la page « rapporter une vulnérabilité » avec un périmètre, un refuge sûr et un engagement de réponse. La divulgation coordonnée de vulnérabilités est le processus qu'il permet : le chercheur rapporte en privé, le fournisseur remédie, et le défaut n'est divulgué publiquement qu'après qu'un correctif existe. Les organisations sans programme de divulgation reçoivent quand même des rapports ; elles les reçoivent juste sur les réseaux sociaux.",
          "La santé du programme se mesure, ne se ressent pas. Les indicateurs qui comptent : temps moyen de remédiation par gravité, pourcentage d'actifs couverts par l'analyse, vieillissement des exceptions — combien de temps les vulnérabilités restent ouvertes au-delà de leurs SLA de remédiation — et la couverture d'analyse elle-même, le pourcentage d'actifs réellement analysés pendant la période. Les actifs non analysés sont un risque non mesuré, et un programme qui ne peut pas rapporter sa couverture ne peut pas prétendre gérer ses vulnérabilités.",
          "Reliez les indicateurs et ils racontent une histoire. Un MTTR en hausse avec une couverture stable signifie que le pipeline de remédiation est le goulot. Une couverture en baisse avec un MTTR stable signifie que l'inventaire des actifs se dégrade. Un vieillissement des vulnérabilités en hausse signifie que les exceptions s'accumulent. L'analyste qui peut lire ces tendances peut corriger le programme, pas seulement les constats."
        ],
        "heading": "Divulgation et santé du programme"
      },
      {
        "body": [
          "Les contrôles viennent en types et fonctions. Par type : les contrôles administratifs sont les politiques, procédures et formation ; les contrôles techniques sont les pare-feu, le chiffrement et les contrôles d'accès ; les contrôles physiques sont les serrures, badges et gardes. Par fonction : les contrôles préventifs arrêtent un événement, les contrôles détectifs le trouvent, les contrôles réactifs le contiennent et les contrôles correctifs restaurent le fonctionnement normal. Un programme de vulnérabilités les utilise tous — le correctif est préventif, l'analyse est détective, la signature IPS est réactive, la reconstruction est corrective.",
          "Le risque a son propre vocabulaire. L'appétit pour le risque est combien de risque l'organisation est prête à accepter ; le risque inhérent est le risque avant les contrôles ; le risque résiduel est ce qui reste après eux. Les quatre stratégies de gestion du risque sont accepter (prendre le risque en connaissance de cause, avec un propriétaire et une expiration), transférer (l'assurer ou le contracter ailleurs), éviter (arrêter de faire la chose risquée) et atténuer (le réduire avec des contrôles). Chaque disposition de vulnérabilité est l'une de ces quatre déguisée.",
          "La sécurité des applications prolonge la gestion des vulnérabilités dans le code. Le test statique de sécurité des applications (SAST) lit le code source pour les défauts avant qu'il ne tourne ; le test dynamique de sécurité des applications (DAST) sonde l'application en cours d'exécution. Le modèle de maturité d'assurance logicielle (SAMM) donne aux organisations un moyen de mesurer à quel point leurs pratiques de développement sécurisé sont matures. Le risque de tiers est l'autre flanc : la chaîne d'approvisionnement — fournisseurs, bibliothèques et services que vous n'avez pas écrits — porte des vulnérabilités que vous n'avez pas créées. L'analyse de composition logicielle (SCA) inventorie les composants open source dans votre logiciel, et une nomenclature logicielle (SBOM) est la liste résultante : chaque composant et version, pour que quand le prochain Log4Shell arrive, vous puissiez répondre en quelques minutes si vous êtes touché.",
          "La gestion de la surface d'attaque est la discipline continue derrière tout cela : découvrir et réduire ce qui est exposé — services face à Internet, sous-domaines oubliés, TI fantôme — pour qu'il y ait moins à analyser, prioriser et corriger."
        ],
        "heading": "Contrôles, risque et chaîne d'approvisionnement (2.4)"
      }
    ],
    "overview": [
      "L'analyse trouve les vulnérabilités ; la gestion décide quoi en faire. Un analyseur rapportera joyeusement dix mille constats, et l'organisation qui essaie de tous les corriger dans l'ordre CVSS passera son année à corriger les mauvaises choses pendant que les exploitées attendent.",
      "Cette leçon couvre la priorisation fondée sur le risque — EPSS, le catalogue KEV de la CISA et la prise de décision informée par les menaces — plus les flux de remédiation, les SLA et les indicateurs qui transforment les constats en problèmes corrigés."
    ]
  },
  "cysa-incident-response": {
    "cheatSheet": [
      [
        "Phases du NIST SP 800-61",
        "Préparation ; Détection et analyse ; Confinement, éradication et reprise ; Activité post-incident."
      ],
      [
        "Préparation",
        "Équipe de réponse, outils, playbooks, plans de communication et contrat de réponse — construits avant l'incident."
      ],
      [
        "Confinement court terme contre long terme",
        "Le court terme isole immédiatement ; le long terme maintient l'activité pendant la réponse."
      ],
      [
        "Éradication",
        "Retirer toute présence de l'attaquant — logiciel malveillant, portes dérobées, persistance, identifiants compromis — et le vérifier."
      ],
      [
        "Reprise",
        "Restaurer depuis des sauvegardes saines connues après confirmation de l'éradication, par ordre de priorité."
      ],
      [
        "Image forensique",
        "Une copie bit à bit du support ; l'analyse se fait sur la copie, jamais sur l'original."
      ],
      [
        "Chaîne de possession",
        "Registre documenté de qui a manipulé les preuves, quand et comment. Les trous détruisent l'admissibilité."
      ],
      [
        "Blocage en écriture",
        "Empêche toute écriture sur le support de preuve pendant la collecte."
      ],
      [
        "Incident contre violation",
        "Une violation est une acquisition non autorisée confirmée de données ; les lois de violation se déclenchent sur les violations."
      ],
      [
        "Règle RGPD des 72 heures",
        "Les autorités de contrôle doivent être notifiées dans les 72 heures suivant la prise de connaissance d'une violation."
      ],
      [
        "Tabletop contre simulation",
        "Discuter un scénario contre le travailler dans un environnement contrôlé."
      ],
      [
        "Conservation juridique",
        "Préserver les données pertinentes quand un litige ou une réglementation est possible ; arrêter la suppression normale."
      ],
      [
        "Libération de l'isolement",
        "Retourner les systèmes en service seulement après vérification de l'éradication."
      ],
      [
        "Analyse des causes profondes",
        "Pourquoi l'incident s'est produit, pas seulement ce qui s'est produit."
      ],
      [
        "Développement d'actions correctives",
        "Transformer les leçons tirées en changements avec responsables et échéances."
      ],
      [
        "NIST SP 800-61 Rév. 3",
        "Révision d'avril 2025, organisée autour des fonctions du NIST CSF 2.0."
      ]
    ],
    "examples": [
      {
        "code": "1. EDR : isoler du réseau l'hôte FIN-WS-14 (garde le canal EDR)\n2. Capturer la mémoire : winpmem.exe C:\\ir\\FIN-WS-14.raw\n3. La hacher :            certutil -hashfile C:\\ir\\FIN-WS-14.raw SHA256\n4. Journaliser la chaîne : qui, quand, empreinte, lieu de stockage\n5. Puis imager le disque, puis éradiquer",
        "explanation": "L'isolement arrête la propagation tout en gardant la machine sous tension, si bien que la mémoire volatile (processus, clés, code injecté) survit pour l'analyse.",
        "title": "Confiner un hôte compromis sans perdre les preuves"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-61 Rév. 3 — Réponse aux incidents",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
      },
      {
        "title": "FIRST — Guides de réponse aux incidents",
        "url": "https://www.first.org/resources/guides/"
      },
      {
        "title": "CISA — Cybermenaces et avis",
        "url": "https://www.cisa.gov/topics/cyber-threats-and-advisories"
      }
    ],
    "learn": [
      {
        "body": [
          "Le NIST SP 800-61 définit quatre phases : Préparation ; Détection et analyse ; Confinement, éradication et reprise ; et Activité post-incident. Les phases forment un cycle, pas une ligne — les leçons tirées alimentent la préparation, et la préparation détermine la qualité de chaque autre phase. Le NIST SP 800-61 Rév. 3 (avril 2025) a remplacé la Rév. 2 et réorganise la réponse aux incidents autour des fonctions du NIST Cybersecurity Framework 2.0 ; le cycle en quatre phases ci-dessus reste le modèle que suivent la plupart des plans de réponse et l'examen.",
          "La préparation, c'est tout ce qui est construit avant l'incident : l'équipe de réponse avec des rôles définis, les outils et les accès dont elle aura besoin, les playbooks pour les scénarios probables, et les plans de communication pour les parties prenantes, le service juridique et le public. C'est aussi des relations — un contrat de réponse aux incidents (IR retainer), un cabinet externe pré-contracté pour du renfort, signé avant d'en avoir besoin, car négocier des contrats pendant une violation, c'est perdre des jours que vous n'avez pas.",
          "La détection et l'analyse, c'est le passage de relais du SOC au processus de réponse : confirmer qu'un événement est un incident, déterminer la portée, et comprendre ce que l'attaquant a fait. La qualité de l'analyse détermine la qualité de la réponse — confinez trop tôt et vous alertez l'attaquant avant de comprendre son implantation ; confinez trop tard et les dommages se propagent. Une salle de crise (war room) — un espace ou un canal de coordination centralisé avec des rôles définis — garde l'analyse et les décisions au même endroit plutôt que dispersées dans des fils de discussion."
        ],
        "heading": "Le cycle de vie du NIST SP 800-61"
      },
      {
        "body": [
          "Quand un rançongiciel est confirmé sur un hôte, la première priorité est le confinement : isolez l'hôte du réseau immédiatement. Chaque minute de retard, c'est du déplacement latéral. Le confinement à court terme isole la menace rapidement — débrancher le câble réseau, désactiver le port du commutateur, révoquer les sessions et les clés d'accès du compte cloud. Le confinement à long terme maintient l'activité pendant que la menace est neutralisée — VLAN segmentés, contrôles temporaires durcis — en gagnant du temps pour une réponse approfondie.",
          "L'éradication, c'est retirer toute présence de l'attaquant : le logiciel malveillant, les portes dérobées, les mécanismes de persistance, les identifiants compromis. Une éradication partielle, c'est ainsi que les incidents reviennent — la tâche planifiée de l'attaquant ou son compte de service volé survit, et l'environnement « récupéré » est compromis de nouveau en quelques jours. L'éradication doit être vérifiée, pas supposée, et cette vérification est ce qui sépare une réponse d'une pause.",
          "La reprise restaure les systèmes en fonctionnement normal à partir de sauvegardes saines connues et d'images durcies — jamais à partir de l'état compromis, et jamais avant que l'éradication soit confirmée. Les systèmes reviennent par ordre de priorité, avec une surveillance renforcée guettant toute récidive. La tension entre préservation des preuves et continuité d'activité traverse tout cela : la criminalistique veut les systèmes figés, l'entreprise les veut de retour. Cette tension se résout en préparation, en décidant d'avance qui l'emporte et quand, pas en débat pendant l'incident."
        ],
        "heading": "Confinement, éradication, reprise"
      },
      {
        "body": [
          "La criminalistique numérique est la collecte et l'analyse scientifiques de preuves numériques, et sa première règle est que les preuves doivent résister à l'examen — de la direction, des régulateurs, et potentiellement d'un tribunal. Une image forensique est une copie bit à bit du support de stockage utilisée pour l'analyse ; l'original est préservé intact, et tout l'examen se fait sur la copie. Le blocage en écriture (write-blocking) — matériel ou logiciel qui empêche toute écriture sur le support de preuve — garantit que l'original ne peut pas être modifié pendant l'imagerie.",
          "La chaîne de possession (chain of custody) est le registre documenté de qui a manipulé les preuves, quand et comment, de la collecte à la présentation. Un trou dans la chaîne, c'est un argument que les preuves ont été altérées, et une chaîne ininterrompue est ce qui rend la preuve numérique admissible. Les analystes qui sautent la paperasse n'ont pas gagné du temps ; ils ont détruit la valeur de la preuve.",
          "La collecte suit l'ordre de volatilité, l'analyse forensique suit la chronologie, et les deux servent le même but : une reconstruction défendable de ce qui s'est passé. Sachez aussi ce que la criminalistique n'est pas : les analystes devraient généralement éviter l'attribution définitive d'une attaque. Concentrez-vous sur les TTP — ce que l'attaquant a fait et comment — car l'attribution est un jugement politique et de renseignement que la plupart des organisations ne sont pas équipées pour porter, et se tromper publiquement est pire que ne pas la faire."
        ],
        "heading": "Criminalistique : des preuves qui tiennent"
      },
      {
        "body": [
          "Le rôle du conseiller juridique dans la réponse aux incidents est de protéger le privilège, de gérer les obligations de notification de violation, et de guider la manipulation des preuves pour que l'enquête ne crée pas de responsabilité. Quand le service juridique dirige l'enquête, ses conclusions peuvent être protégées par le privilège avocat-client — c'est pourquoi impliquer le juridique tôt est une décision stratégique, pas une courtoisie.",
          "Un incident n'est pas automatiquement une violation. Une violation est une acquisition non autorisée confirmée de données — un seuil plus élevé avec des conséquences réglementaires. La distinction compte parce que les lois de notification de violation se déclenchent sur les violations, pas sur les incidents : ce qui s'est passé, les types de données touchées, les mesures prises, et ce que les personnes touchées devraient faire. En vertu du RGPD, les autorités de contrôle doivent être notifiées dans les 72 heures suivant la prise de connaissance d'une violation admissible. L'horloge démarre à la prise de connaissance, c'est pourquoi la vitesse de détection et d'analyse est une affaire juridique autant que technique.",
          "L'activité post-incident boucle la boucle avec la revue des leçons tirées : une analyse sans blâme de ce qui s'est passé, de ce qui a fonctionné, de ce qui a échoué, et de ce qui change, avec des actions assignées et des responsables. Le sans-blâme n'est pas optionnel — une revue qui punit l'honnêteté garantit que la prochaine revue n'entendra rien. Documentez ce qui a bien marché à côté de ce qui n'a pas marché ; cela renforce les contrôles et les décisions qui ont fonctionné et dit à l'équipe que la revue vise l'amélioration, pas la punition."
        ],
        "heading": "La couche juridique et d'affaires"
      },
      {
        "body": [
          "Un plan que personne n'a pratiqué est un espoir, pas un plan. La formation prend deux formes : les exercices sur table (tabletop), où l'équipe discute un scénario autour d'une table et trouve les trous du plan, et les simulations, où l'équipe travaille réellement l'incident dans un environnement contrôlé. Les deux testent les mêmes choses — qui décide, qui communique, et si les playbooks tiennent sous pression — et les deux réinjectent leurs conclusions dans la préparation.",
          "La manipulation des preuves a un ajout que l'équipe de réponse ne doit pas manquer : une conservation juridique (legal hold). Quand un litige ou une action réglementaire est possible, les données pertinentes doivent être préservées et non supprimées, pivotées ou écrasées — y compris les sauvegardes et les journaux qui expireraient normalement. La validation d'intégrité des données — hacher les preuves à la collecte et les revérifier plus tard — prouve que rien n'a changé entre-temps.",
          "Clore un incident a ses propres étapes. La libération de l'isolement ne retourne les systèmes en fonctionnement normal qu'après vérification que la menace a disparu — un hôte libéré trop tôt est une réinfection en attente. La restauration remet les services en ordre de priorité avec une surveillance renforcée. L'analyse des causes profondes (RCA) demande ensuite pourquoi l'incident s'est produit, pas seulement ce qui s'est produit : le correctif manquant, la source de journaux non surveillée, le processus qui a échoué. Le développement d'actions correctives transforme la réponse en changements — nouvelles détections, nouveaux contrôles, playbooks mis à jour — avec responsables et échéances, pour que le prochain incident soit un incident différent."
        ],
        "heading": "Formation, preuves et clôture (3.3)"
      }
    ],
    "overview": [
      "Toutes les organisations connaîtront des incidents. Celles qui les traversent bien ne sont pas celles qui ont les meilleurs outils — ce sont celles qui ont décidé, avant la crise, qui fait quoi, dans quel ordre, et avec quelle autorité. La réponse aux incidents, c'est cette décision, écrite et répétée.",
      "Cette leçon couvre le cycle de réponse du NIST SP 800-61, du confinement à la reprise, la criminalistique numérique qui préserve les preuves en chemin, et les réalités juridiques et d'affaires qui façonnent chaque réponse."
    ]
  },
  "cysa-attack-frameworks": {
    "cheatSheet": [
      [
        "MITRE ATT&CK",
        "Base de connaissances des tactiques, techniques et procédures des adversaires organisée en matrice."
      ],
      [
        "Tactique contre technique contre procédure",
        "La tactique est l'objectif de l'adversaire ; la technique est la méthode ; la procédure est la mise en œuvre spécifique."
      ],
      [
        "Cyber kill chain",
        "Reconnaissance, militarisation, livraison, exploitation, installation, C2, actions sur les objectifs. Brisez n'importe quel maillon pour défaire l'attaque."
      ],
      [
        "Modèle en diamant",
        "Relie adversaire, capacité, infrastructure et victime pour chaque événement d'intrusion ; pivotez à travers pour étendre les enquêtes."
      ],
      [
        "ATT&CK Navigator",
        "Visualise la couverture des techniques à travers les défenses en cartes de chaleur, révélant les angles morts."
      ],
      [
        "Défense informée par la menace",
        "Prioriser les contrôles contre les TTP les plus pertinentes pour votre secteur."
      ],
      [
        "Détections TTP contre IOC",
        "Les détections fondées sur les TTP décrivent le comportement et sont durables ; celles fondées sur les IOC expirent avec la rotation d'infrastructure."
      ],
      [
        "MITRE D3FEND",
        "Base de connaissances de techniques défensives reliées à ATT&CK."
      ],
      [
        "Émulation d'adversaire",
        "Simuler les TTP d'un acteur de la menace spécifique pour tester vos défenses."
      ]
    ],
    "examples": [
      {
        "code": "Observé                                    Tactique            Technique\n-----------------------------------------  ------------------  ----------------\nConnexion VPN avec mot de passe volé       Accès initial       T1078 Valid Accounts\nBerceau de téléchargement PowerShell       Exécution           T1059.001\nClé Run ajoutée                            Persistance         T1547.001\nLecture de la mémoire LSASS                Accès identifiants  T1003.001\nArchiver vers C:\\temp\\out.7z              Collecte            T1074 Data Staged",
        "explanation": "La cartographie transforme un récit en lacunes : si vous n'aviez aucune alerte pour T1003.001, c'est votre prochaine détection à construire.",
        "title": "Relier un incident à ATT&CK"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "MITRE ATT&CK — Atténuations d'entreprise",
        "url": "https://attack.mitre.org/mitigations/enterprise/"
      },
      {
        "title": "Lockheed Martin — Cyber Kill Chain",
        "url": "https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html"
      }
    ],
    "learn": [
      {
        "body": [
          "MITRE ATT&CK est une base de connaissances des tactiques, techniques et procédures des adversaires, organisée en matrice devenue le langage commun de l'industrie. Une tactique est l'objectif de l'adversaire — le « pourquoi », comme l'accès initial, la persistance ou l'exfiltration. Une technique est comment il l'atteint — le « comment », comme l'hameçonnage ou les tâches planifiées. Une procédure est la mise en œuvre spécifique — le logiciel malveillant, la commande ou la séquence réelle qu'un acteur particulier utilise. Tactique, technique, procédure : objectif, méthode, mise en œuvre.",
          "La matrice récompense l'étude parce qu'elle transforme des alertes vagues en énoncés précis. L'extraction d'identifiants via l'accès à LSASS, c'est l'accès aux identifiants (Credential Access, T1003). Les tâches planifiées utilisées pour la persistance, c'est la persistance (T1053). Se déplacer dans l'environnement avec WMI ou PsExec, c'est le déplacement latéral ; obscurcir les charges utiles pour éviter la détection, c'est l'évasion de défense. Quand un analyste dit « nous avons une détection T1053 qui se déclenche », chaque défenseur de l'industrie sait exactement quel comportement est visé.",
          "ATT&CK améliore les modèles plus anciens en étant non linéaire et granulaire. Les intrusions réelles ne marchent pas à travers les phases dans l'ordre — les attaquants reviennent en arrière, sautent des étapes et poursuivent plusieurs tactiques simultanément. ATT&CK décrit cette réalité : un menu de comportements qui peuvent survenir dans n'importe quelle séquence, chacun relié à des conseils de détection et d'atténuation. C'est une carte du territoire, pas un script du voyage."
        ],
        "heading": "MITRE ATT&CK : le playbook de l'adversaire"
      },
      {
        "body": [
          "La cyber kill chain décrit les sept phases d'une intrusion dans l'ordre : reconnaissance, militarisation (weaponization), livraison, exploitation, installation, commande et contrôle, et actions sur les objectifs. Son idée stratégique est que perturber n'importe quelle phase unique défait l'attaque — vous n'avez pas besoin de tout arrêter, juste un maillon. Sa limite est la linéarité : elle modélise bien la compromission initiale et mal tout ce qui suit.",
          "Le modèle en diamant de l'analyse d'intrusion complète les deux en reliant quatre éléments de chaque événement d'intrusion : l'adversaire, sa capacité, l'infrastructure qu'il utilise, et la victime. Chaque événement est un diamant connectant qui, avec quoi, à travers quelle infrastructure, contre qui. Pivoter à travers le diamant — d'une IP malveillante aux autres victimes qu'elle a touchées, d'une capacité à l'adversaire connu pour l'utiliser — c'est ainsi que les analystes étendent un indicateur unique en une image complète de l'intrusion.",
          "Utilisez les référentiels ensemble. La kill chain vous donne le récit de campagne : où en sommes-nous dans l'intrusion ? ATT&CK vous donne le détail comportemental : quelle technique exactement cette alerte décrit-elle ? Le modèle en diamant vous donne les pivots analytiques : quoi d'autre se connecte à ce que nous venons de trouver ? Un analyste à l'aise avec les trois peut prendre une alerte et la déplier en toute l'opération."
        ],
        "heading": "La kill chain et le modèle en diamant"
      },
      {
        "body": [
          "La défense informée par la menace est la discipline de prioriser les contrôles contre les TTP les plus pertinentes pour votre secteur et votre paysage de menaces — pas contre chaque technique de la matrice également. Un hôpital et un entrepreneur de défense font face à des adversaires différents ; leurs investissements en détection devraient différer en conséquence. ATT&CK Navigator visualise cela en cartes de chaleur : la couverture des techniques à travers vos défenses, montrant d'un coup d'œil quels comportements adverses vous pouvez détecter et lesquels sont des angles morts.",
          "L'argument de durabilité est central. Les détections fondées sur les TTP décrivent le comportement de l'attaquant — motifs d'injection de processus, séquences d'authentification inhabituelles — et elles survivent aux changements d'infrastructure parce que le comportement change lentement. Les détections fondées sur les IOC décrivent des artefacts — une empreinte, un domaine — et elles expirent dès que l'attaquant pivote son infrastructure. Les deux ont leurs usages, mais un programme de détection bâti surtout sur les IOC est un programme qui demande à être nourri constamment ; un programme bâti sur les TTP se bonifie avec le temps.",
          "MITRE D3FEND étend l'image au côté défensif : une base de connaissances de techniques défensives reliées à ATT&CK, si bien que chaque technique adverse se relie aux contre-mesures qui la défont. Et les exercices d'émulation d'adversaire bouclent la boucle — simuler les TTP d'un acteur de la menace spécifique contre votre propre environnement pour tester si les défenses que vous prétendez avoir fonctionnent réellement. Relier les incidents à ATT&CK après la réponse standardise les rapports et révèle les lacunes systémiques de détection : si chaque incident implique la même technique non couverte, la lacune est la conclusion."
        ],
        "heading": "Défense informée par la menace"
      }
    ],
    "overview": [
      "Les défenseurs qui pensent en alertes isolées perdent contre les attaquants qui pensent en campagnes. Des référentiels comme MITRE ATT&CK, la chaîne d'attaque cyber (cyber kill chain) et le modèle en diamant donnent aux analystes un langage commun pour décrire ce que fait un attaquant — pas seulement quelle alerte s'est déclenchée, mais quelle étape de l'intrusion elle représente.",
      "Cette leçon couvre les trois référentiels, comment ils se relient à la détection et à la réponse, et la discipline de la défense informée par la menace : prioriser les contrôles contre les comportements adverses qui vous menacent réellement."
    ]
  },
  "cysa-reporting": {
    "cheatSheet": [
      [
        "Indicateurs contre KPI",
        "Les indicateurs mesurent l'activité ; les KPI relient les mesures aux objectifs d'affaires."
      ],
      [
        "Résumé d'incident pour dirigeants",
        "Impact d'affaires, portée, actions prises, prochaines étapes — aucun jargon technique."
      ],
      [
        "Rapports de tendance",
        "MTTD, MTTR, volume d'alertes et taux de vrais positifs tracés dans le temps pour montrer la direction du programme."
      ],
      [
        "Vieillissement des vulnérabilités",
        "Combien de temps les vulnérabilités restent ouvertes au-delà de leurs SLA de remédiation."
      ],
      [
        "Couverture d'analyse",
        "Le pourcentage d'actifs analysés pendant la période ; les actifs non analysés sont un risque non mesuré."
      ],
      [
        "Matrice de communication",
        "Définit qui est informé de quoi, quand et par qui pendant un incident."
      ],
      [
        "Notification de violation",
        "Ce qui s'est passé, types de données touchées, mesures prises, ce que les personnes devraient faire."
      ],
      [
        "Règle RGPD des 72 heures",
        "Les autorités de contrôle doivent être notifiées dans les 72 heures suivant la prise de connaissance d'une violation."
      ],
      [
        "Privilège avocat-client",
        "Le conseiller juridique dirigeant l'enquête protège ses conclusions."
      ],
      [
        "Rapport des leçons tirées",
        "Analyse post-incident sans blâme avec actions assignées ; documentez aussi ce qui a bien marché."
      ],
      [
        "Tableau de bord de risque",
        "Classe les unités d'affaires ou les systèmes selon l'exposition aux vulnérabilités."
      ],
      [
        "Inhibiteurs à la remédiation",
        "Contrats, gouvernance, interruption d'affaires, systèmes hérités ou propriétaires, disponibilité des correctifs."
      ],
      [
        "Déclaration et escalade d'incident",
        "Le dossier formel qu'un incident existe et qui en est responsable."
      ],
      [
        "Rapport interne de renseignement sur les menaces",
        "Ce qui a été appris sur l'adversaire, partagé pour la prochaine détection."
      ],
      [
        "Temps moyen de fermeture",
        "Combien de temps prennent les incidents de la détection à la fermeture."
      ],
      [
        "Taux de clic des campagnes d'hameçonnage",
        "Si la couche humaine s'améliore."
      ]
    ],
    "examples": [
      {
        "code": "Ce qui s'est passé : l'hameçonnage a mené à une boîte finance compromise (12 mai).\nImpact :              aucun paiement fait ; 340 e-mails clients exposés.\nActions :             compte désactivé en 20 min ; règles retirées ; MFA imposée.\nObligations :         le juridique évalue la notification RGPD (horloge 72 h depuis le 12 mai 10 h 00).\nProchaines étapes :   MFA résistante à l'hameçonnage pour la finance d'ici le 30 juin (resp. : TI Ops).",
        "explanation": "Cinq lignes en termes d'affaires, avec responsables et dates. Les empreintes, les IP et les extraits de journaux appartiennent au rapport technique, pas ici.",
        "title": "Un résumé d'incident pour dirigeants"
      }
    ],
    "further_reading": [
      {
        "title": "FIRST — CVSS",
        "url": "https://www.first.org/cvss/"
      },
      {
        "title": "NIST SP 800-53 Rév. 5 — Contrôles de sécurité et de vie privée",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
      },
      {
        "title": "Cadre de cybersécurité du NIST",
        "url": "https://www.nist.gov/cyberframework"
      }
    ],
    "learn": [
      {
        "body": [
          "Commencez par la distinction que l'examen teste : les indicateurs mesurent l'activité ; les KPI relient les mesures aux objectifs d'affaires. « Nous avons fermé 400 tickets » est un indicateur. « Nous avons réduit le temps moyen de remédiation des vulnérabilités critiques de 30 jours à 9 jours par rapport à notre SLA de 14 jours » est un KPI — il connecte le travail à un objectif que l'entreprise a choisi. Les dirigeants financent les KPI ; ils survolent les indicateurs.",
          "Le MTTD et le MTTR méritent leur place dans les rapports comme indicateurs de tendance : pas des nombres uniques mais une direction dans le temps, montrant si la détection et la réponse deviennent plus rapides ou plus lentes. Les rapports de tendance — volume d'alertes, taux de vrais positifs et MTTR tracés sur les trimestres — transforment les données opérationnelles en récit sur la santé du programme. Les chiffres d'un seul trimestre sont des anecdotes ; quatre trimestres de mouvement sont des preuves.",
          "Les programmes de vulnérabilités ont leurs propres indicateurs essentiels : le vieillissement des vulnérabilités, combien de temps les constats restent ouverts au-delà de leurs SLA de remédiation ; et la couverture d'analyse, le pourcentage d'actifs analysés pendant la période. Les actifs non analysés sont un risque non mesuré, et le vieillissement montre si les exceptions et les retards s'accumulent. Avec le temps moyen de remédiation par gravité, ils répondent à la seule question que la direction pose réellement sur les vulnérabilités : devenons-nous plus sûrs ou non ?"
        ],
        "heading": "Des indicateurs qui signifient quelque chose"
      },
      {
        "body": [
          "Différentes parties prenantes ont besoin de rapports différents à partir des mêmes faits. Un résumé d'incident pour dirigeants contient l'impact d'affaires, la portée, les actions prises et les prochaines étapes — sans jargon technique. Les dirigeants ont besoin de décisions, pas de captures de paquets : ce qui est arrivé à l'entreprise, ce que ça coûte, ce qui est fait, et ce qu'ils doivent approuver. Les journaux complets et les empreintes de fichiers appartiennent à l'annexe technique, pas au briefing.",
          "Quand le conseil demande « sommes-nous en sécurité », la bonne réponse est un cadrage du risque, jamais un oui. Aucun analyste honnête ne prétend à la sécurité absolue ; la réponse professionnelle décrit le risque résiduel en termes d'affaires — ce que le programme couvre, où sont les lacunes, ce que montrent les tendances, et ce qu'un investissement changerait. « Sommes-nous en sécurité » veut vraiment dire « gérons-nous le risque de façon acceptable », et le travail de l'analyste est de rendre cette réponse concrète.",
          "Les constats techniques atteignent les publics non techniques en commençant par le risque et l'impact d'affaires, puis en appuyant avec juste assez de détail. Une matrice de communication aux parties prenantes rend cela systématique : un plan définissant qui est informé de quoi, quand et par qui pendant un incident — dirigeants, juridique, relations publiques, TI, RH, clients — pour que la notification soit une procédure, pas une improvisation. Et la note de passation de quart du SOC maintient la continuité entre les gens qui font le travail : enquêtes ouvertes, actions en attente et éléments à surveiller, pour que rien ne tombe entre les quarts."
        ],
        "heading": "Communiquer avec les parties prenantes"
      },
      {
        "body": [
          "Plusieurs référentiels de conformité exigent des rapports de gestion des vulnérabilités comme condition d'affaires : PCI DSS, HIPAA, SOC 2 et d'autres demandent chacun des preuves que les vulnérabilités sont trouvées, suivies et remédiées dans des délais définis. Les rapports de conformité ne sont donc pas un fardeau sur le programme de sécurité — pour les organisations réglementées, c'est l'un des produits principaux du programme, et les indicateurs ci-dessus sont sa matière première.",
          "La notification de violation a ses propres exigences formelles. Une notification doit couvrir ce qui s'est passé, les types de données touchées, les mesures prises et ce que les personnes touchées devraient faire — et les délais sont la loi, pas une courtoisie. En vertu du RGPD, les autorités de contrôle doivent être notifiées dans les 72 heures suivant la prise de connaissance d'une violation admissible. Le privilège avocat-client protège l'enquête elle-même quand le conseiller juridique la dirige, c'est pourquoi le juridique appartient à la structure de réponse dès le départ plutôt que d'être appelé après l'envoi des notifications.",
          "Le rapport des leçons tirées est le produit de rapport final de chaque incident : une analyse post-incident sans blâme avec des actions assignées et des responsables. Il diffère d'un rapport forensique, qui documente les preuves et les constats techniques pour un usage juridique potentiel — le rapport d'incident couvre la chronologie et l'impact d'affaires, le rapport forensique couvre les artefacts et l'analyse. Documentez ce qui a bien marché à côté de ce qui a échoué ; cela renforce les contrôles qui ont fonctionné et garde la revue honnête. Et la communication de divulgation responsable — des déclarations publiques coordonnées et factuelles faites après la remédiation — est la façon dont l'organisation parle de l'incident au monde extérieur sans créer de nouvelle responsabilité."
        ],
        "heading": "Conformité, juridique et le dossier post-incident"
      },
      {
        "body": [
          "Les rapports d'analyse de vulnérabilités sont les documents de travail du Domaine 2.0 : constats de conformité par rapport à la norme auditée, tableaux de bord de risque qui classent les unités d'affaires ou les systèmes selon leur exposition, et plans d'action avec responsables et dates. Le plan d'action nomme ses dépendances — le correctif qui a besoin d'une fenêtre de maintenance, le correctif du fournisseur qui n'existe pas encore — et ses inhibiteurs à la remédiation : accords contractuels qui limitent le changement, gouvernance organisationnelle, interruption des processus d'affaires, dégradation de la fonctionnalité si le correctif est appliqué, systèmes hérités ou propriétaires que personne ne peut corriger, et la disponibilité du correctif elle-même. Nommer l'inhibiteur transforme « pas corrigé » d'une excuse en un risque géré.",
          "Les rapports d'incident et d'opérations de sécurité ont leurs propres produits. La déclaration et l'escalade d'incident est le dossier formel qu'un incident existe et qui en est responsable ; le résumé pour dirigeants le porte vers le haut. Le plan de communication nomme chaque public — identification des parties prenantes, équipe juridique, relations publiques, agences de rapports réglementaires, forces de l'ordre, clients — et les canaux que chacun reçoit. La passation de quart et d'incident maintient le travail continu ; le rapport interne de renseignement sur les menaces transforme ce qui a été appris sur l'adversaire en conseils pour le prochain quart et la prochaine détection.",
          "Les indicateurs derrière les deux rapports sont ceux dont vit le SOC : volume d'alertes, taux de faux positifs et de vrais positifs, temps moyen de fermeture, temps moyen de détection, temps moyen de réponse et temps moyen de remédiation — plus le taux de clic des campagnes d'hameçonnage, qui mesure si la couche humaine s'améliore. Les rapports post-incident bouclent la boucle : le rapport après action, les leçons tirées et l'analyse des causes profondes, chacun avec ses responsables et ses dates. Un rapport sur lequel personne n'agit est un exercice de classement ; un rapport qui change une décision, c'est le travail."
        ],
        "heading": "Ce que contiennent les rapports (4.1 / 4.2)"
      }
    ],
    "overview": [
      "La meilleure analyse du monde ne vaut rien si elle ne change jamais une décision. Les rapports, c'est ainsi que le travail de sécurité devient action d'affaires — comment un incident devient du financement, une tendance de vulnérabilités devient un changement de politique, et le labeur quotidien d'un SOC devient une conversation de conseil d'administration sur le risque.",
      "Cette leçon couvre les indicateurs de sécurité et ce qui les rend significatifs, comment communiquer avec les dirigeants et les autres parties prenantes, et les obligations de rapports de conformité et juridiques qui façonnent tout programme sérieux."
    ]
  }
};
