// Traduction fr-FR (français de France) des leçons Security+ — source
// d'auteur uniquement, lue par scripts/export-content.mjs. Ne jamais
// importer depuis le code de l'application : les corps premium traduits
// passent par l'API de contenu avec droit d'accès, comme l'anglais.
// Structure strictement parallèle à ../security.js (mêmes sections,
// paragraphes, exemples, lignes de fiche et URL) — le test de parité
// src/i18n/lessonI18n.test.js le vérifie.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'sec-concepts': {
    overview: [
      "Chaque décision de sécurité, de l'achat d'un pare-feu à la rédaction d'une politique de mots de passe, remonte à une poignée d'idées fondamentales. Maîtrisez-les précisément et le reste de Security+ devient une simple question d'application.",
      "Cette leçon couvre la triade CIA et la non-répudiation, le modèle AAA, la façon dont les contrôles sont catégorisés et typés, le zero trust, l'analyse des écarts, les technologies de leurre et pourquoi la gestion des changements est un contrôle de sécurité.",
    ],
    learn: [
      {
        heading: 'CIA, non-répudiation et AAA',
        body: [
          "La confidentialité protège les données des regards non autorisés ; le chiffrement en est l'outil principal. L'intégrité garantit que les données n'ont pas été modifiées ; le hachage détecte les changements, car un fichier modifié produit une empreinte différente. La disponibilité maintient les systèmes et les données utilisables au moment où l'on en a besoin, grâce à la redondance, aux sauvegardes et à la résilience.",
          "La non-répudiation signifie qu'un expéditeur ne peut pas nier de façon crédible avoir envoyé quelque chose. Les signatures numériques l'assurent, car seul le détenteur de la clé privée a pu produire la signature.",
          "AAA signifie Authentication (prouver qui vous êtes), Authorization (décider ce que vous avez le droit de faire) et Accounting (enregistrer ce que vous avez fait). Ce sont les journaux d'Accounting qui rendent les enquêtes et les audits possibles.",
        ],
      },
      {
        heading: 'Catégories et types de contrôles',
        body: [
          "SY0-701 regroupe les contrôles en quatre catégories selon leur mode de mise en œuvre : techniques (pare-feux, chiffrement), managériaux (politiques, évaluations des risques), opérationnels (rondes de gardiennage, sensibilisation, assurés par des personnes) et physiques (serrures, clôtures).",
          "Séparément, chaque contrôle a un type qui décrit ce qu'il fait : préventif (empêche un événement), dissuasif (le décourage), détectif (l'identifie ; une caméra de sécurité est avant tout détective), correctif (répare après coup), compensatoire (une alternative quand le contrôle principal n'est pas réalisable) et directif (indique aux personnes quoi faire, comme une politique).",
          "Un contrôle compensatoire classique : un système ancien qui ne peut pas être corrigé est isolé sur son propre segment avec des règles strictes, ce qui réduit le risque que le correctif manquant aurait traité.",
        ],
      },
      {
        heading: 'Zero trust',
        body: [
          "Le zero trust abandonne l'idée d'un réseau interne de confiance : ne jamais faire confiance, toujours vérifier, pour chaque requête, en fonction de l'identité, de l'état de l'appareil et du contexte. Être sur le réseau local de l'entreprise ne donne aucun droit en soi.",
          "Le modèle comprend un plan de contrôle, où le moteur de politiques (policy engine) décide et où l'administrateur de politiques (policy administrator) émet la décision, et un plan de données, où le point d'application des politiques (policy enforcement point) autorise ou bloque la connexion réelle entre le sujet et la ressource.",
        ],
      },
      {
        heading: 'Analyse des écarts, leurres et gestion des changements',
        body: [
          "Une analyse des écarts (gap analysis) compare votre posture de sécurité actuelle à une norme cible, souvent un référentiel comme le NIST CSF ou ISO 27001, et transforme les différences en feuille de route.",
          "Un honeypot est un système leurre qui attire les attaquants pour que vous puissiez les observer et les détecter ; les honeynets, honeyfiles et honeytokens appliquent la même idée aux réseaux, aux documents et aux identifiants. Les utilisateurs légitimes ne devraient jamais y toucher : toute interaction est donc une alerte à haut niveau de confiance.",
          "La gestion des changements est un contrôle de sécurité, car des changements non relus provoquent des pannes et ouvrent des vulnérabilités. Un bon enregistrement de changement comprend l'approbation, l'analyse d'impact, les résultats de tests et un plan de retour arrière.",
        ],
      },
    ],
    examples: [
      {
        title: 'Associer les contrôles à la CIA et à leur type',
        code: 'Contrôle                        Objectif CIA     Type\n------------------------------  ---------------  ----------\nBitLocker sur les portables     Confidentialité  Préventif\nContrôle SHA-256 des fichiers   Intégrité        Détectif\nSauvegarde nocturne + test      Disponibilité    Correctif\nCaméra à la porte du serveur    Confidentialité  Détectif\nApprobations signées            Non-répudiation  Préventif',
        explanation: "Classez chaque contrôle selon l'objectif qu'il protège et la façon dont il agit. Les manques apparaissent vite : ici, rien ne dissuade, donc une bannière d'avertissement ou un gardien visible ajouterait une couche dissuasive.",
      },
    ],
    cheatSheet: [
      ['Confidentialité / Intégrité / Disponibilité', 'Chiffrement / hachage / redondance'],
      ['Non-répudiation', "Impossible de nier l'envoi : signatures numériques"],
      ['AAA', 'Authentication, Authorization, Accounting'],
      ['Catégories', 'Techniques, managériaux, opérationnels, physiques'],
      ['Types', 'Préventif, dissuasif, détectif, correctif, compensatoire, directif'],
      ['Caméra', 'Détective (aussi dissuasive)'],
      ['Contrôle compensatoire', "Alternative quand le contrôle principal n'est pas réalisable"],
      ['Zero trust', "Ne jamais faire confiance, toujours vérifier ; moteur de politiques + point d'application"],
      ['Analyse des écarts', 'Posture actuelle comparée à une norme cible'],
      ['Honeypot', 'Leurre : toute interaction est suspecte'],
    ],
    further_reading: [
      { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
      { title: 'NIST SP 800-207 : Zero Trust Architecture', url: 'https://csrc.nist.gov/pubs/sp/800/207/final' },
      { title: 'Certification CompTIA Security+', url: 'https://www.comptia.org/en-us/certifications/security/' },
    ],
  },

  'sec-threats': {
    overview: [
      "Les défenses n'ont de sens que face à un adversaire réel. Savoir qui attaque, pourquoi, et comment les attaquants entrent le plus souvent (massivement par les personnes) vous dit où concentrer vos efforts.",
      "Cette leçon couvre les acteurs de la menace et leurs motivations, le shadow IT, la famille des attaques de phishing et d'ingénierie sociale, les ruses physiques comme le tailgating, et la notion de surface d'attaque.",
    ],
    learn: [
      {
        heading: 'Les acteurs de la menace',
        body: [
          "Les acteurs étatiques disposent des ressources et de la persistance les plus importantes et sont souvent à l'origine des menaces persistantes avancées (APT) : de longues campagnes discrètes à but d'espionnage ou de perturbation. Le crime organisé est motivé par l'argent (rançongiciels, fraude). Les hacktivistes sont motivés par une idéologie ou une cause, et privilégient les défigurations de sites, les fuites et les DDoS. Les initiés (insiders) ont déjà un accès, ce qui les rend dangereux, qu'ils soient malveillants ou simplement négligents. Les attaquants peu qualifiés utilisent des outils écrits par d'autres.",
          "Le shadow IT (systèmes et applications utilisés sans l'approbation du service informatique) n'est pas un attaquant, mais il crée un risque non géré : des données dans des services cloud non approuvés, des logiciels non corrigés, aucune journalisation.",
        ],
      },
      {
        heading: 'Le phishing et ses variantes',
        body: [
          "Le phishing est un message frauduleux qui pousse le destinataire à agir : cliquer sur un lien, ouvrir une pièce jointe, saisir des identifiants. Le spear phishing vise des personnes précises avec des détails recherchés ; le whaling vise les dirigeants. Le vishing est du phishing vocal par téléphone, et le smishing passe par SMS.",
          "La fraude au président (business email compromise, BEC) utilise un compte e-mail professionnel piraté ou usurpé pour demander des paiements ou des changements de coordonnées bancaires. La défense est procédurale : vérifiez tout changement de paiement hors bande, en appelant un numéro connu.",
          "Le typosquatting (détournement d'URL) enregistre des domaines sosies comme `examp1e.com` pour le phishing et les logiciels malveillants. Une attaque watering hole compromet un site web qu'un groupe cible visite fréquemment, atteignant toute une communauté plutôt qu'une seule personne.",
        ],
      },
      {
        heading: 'Prétexte et ingénierie sociale physique',
        body: [
          "Le prétexte (pretexting) invente un scénario crédible pour soutirer des informations ou un accès, comme un appelant se faisant passer pour le support informatique qui a besoin de votre mot de passe pour « réparer votre compte ».",
          "Le tailgating (ou piggybacking) consiste à suivre une personne autorisée à travers une porte sécurisée. Les sas de contrôle d'accès (mantraps), les politiques de badges et la formation le réduisent.",
          "La défense la plus efficace contre l'ingénierie sociale est la sensibilisation à la sécurité combinée à des procédures de vérification. Les filtres techniques aident, mais ce sont les personnes qui sont visées.",
        ],
      },
      {
        heading: "Surface d'attaque",
        body: [
          "La surface d'attaque est l'ensemble des points par lesquels un attaquant pourrait tenter d'entrer : services exposés, ports ouverts, comptes utilisateurs, API, intégrations tierces, et les personnes elles-mêmes. Réduisez-la en supprimant les services, ports et comptes inutilisés, et en sachant ce que vous exploitez réellement.",
        ],
      },
    ],
    examples: [
      {
        title: 'Décortiquer un e-mail de spear phishing',
        code: 'From: "Anna Cole (CFO)" <anna.cole@examp1e-corp.com>\nReply-To: anna.cole.cfo@gmail.com\nSubject: URGENT - virement avant 15 h\n\nMerci de payer la facture jointe aujourd\'hui. Je suis en\nréunion du conseil, donc par e-mail uniquement - n\'appelez pas.',
        explanation: "Quatre indices : un domaine sosie (examp1e), un Reply-To différent du From, une urgence fabriquée et une demande d'éviter le téléphone. La défense est une règle de processus : vérifiez les changements de paiement en appelant un numéro connu.",
      },
    ],
    cheatSheet: [
      ['Acteur étatique', 'Le plus de ressources ; APT'],
      ['Hacktiviste', 'Motivé par une idéologie'],
      ['Shadow IT', 'Systèmes non approuvés : risque non géré'],
      ['Spear phishing / whaling', 'Personnes ciblées / dirigeants'],
      ['Vishing / smishing', 'Phishing vocal / par SMS'],
      ['Prétexte', 'Scénario inventé pour soutirer des infos'],
      ['Watering hole', 'Compromettre un site que le groupe visite'],
      ['Typosquatting', 'Domaines sosies'],
      ['BEC', 'Fausses demandes de paiement ; vérifier hors bande'],
      ['Tailgating', 'Suivre quelqu\'un à travers une porte sécurisée'],
      ["Surface d'attaque", "Tous les points d'entrée ; la réduire"],
    ],
    further_reading: [
      { title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
      { title: 'CISA — Bonnes pratiques de cybersécurité', url: 'https://www.cisa.gov/topics/cybersecurity-best-practices' },
      { title: 'Phishing scams — NCSC', url: 'https://www.ncsc.gov.uk/collection/phishing-scams' },
    ],
  },

  'sec-malware': {
    overview: [
      "Les logiciels malveillants sont le moyen par lequel la plupart des attaques transforment un accès en dégâts. Reconnaître les familles et les signes qu'elles laissent, et savoir comment les identifiants sont abusés à grande échelle, c'est le travail quotidien d'un analyste en sécurité.",
      "Cette leçon couvre les vers, virus, chevaux de Troie, rançongiciels, rootkits, bombes logiques, logiciels malveillants sans fichier et botnets ; le credential stuffing et le password spraying ; les indicateurs de compromission ; et les attaques de la chaîne d'approvisionnement.",
    ],
    learn: [
      {
        heading: 'Les familles de logiciels malveillants',
        body: [
          "Les familles diffèrent par leur façon d'arriver, de se cacher et d'agir ensuite — et l'examen teste exactement ces distinctions. Les couleurs les regroupent par comportement : chaudes pour ceux qui se propagent seuls, froides pour les discrets, et sa propre couleur d'alarme pour l'extorsion.",
          { stack: {
            title: 'Familles de logiciels malveillants',
            items: [
              { badge: 'Ver', name: 'Ver (worm)', tag: "s'auto-réplique", tone: 4, does: "Se copie d'un réseau à l'autre sans aucune action de l'utilisateur — il scanne, exploite et se déplace tout seul, c'est pourquoi les vers se propagent de façon explosive. Corrigez agressivement et segmentez le réseau pour qu'un hôte ne puisse pas tous les atteindre.", examples: 'WannaCry (2017) a exploité la faille SMB EternalBlue' },
              { badge: 'Virus', name: 'Virus', tag: 'hôte + clic requis', tone: 4, does: "S'attache à un fichier hôte et a besoin qu'un utilisateur l'ouvre ou l'exécute avant de pouvoir se propager — pas d'hôte, pas d'action, pas d'infection. Les signatures antivirus classiques et le fait de ne pas ouvrir les pièces jointes non fiables sont les défenses de base.", examples: "Le ver se propage seul ; un virus a besoin de votre aide" },
              { badge: 'Trojan', name: 'Cheval de Troie (dont RAT — Remote Access Trojan)', tag: 'déguisé en logiciel légitime', tone: 3, does: "Se fait passer pour un logiciel utile tout en cachant une charge malveillante. Un RAT va plus loin : il donne à l'attaquant le contrôle interactif à distance de la machine, comme s'il était au clavier.", examples: 'Vérifiez les téléchargements ; liste blanche d\'applications' },
              { badge: 'Ransom', name: 'Rançongiciel (ransomware)', tag: 'chiffre contre paiement', tone: 5, does: "Chiffre les fichiers (souvent après les avoir d'abord volés — double extorsion) et exige un paiement pour la clé. Le contrôle de reprise clé, ce sont des sauvegardes hors ligne ou immuables réellement testées ; payer finance la campagne suivante.", examples: 'Sauvegardes hors ligne + testées = reprise' },
              { badge: 'Rootkit', name: 'Rootkit', tag: "se cache au fond du système", tone: 1, does: "S'enfouit dans le système d'exploitation — les rootkits noyau siègent sous les outils mêmes qui les détecteraient — pour se dissimuler, lui et d'autres logiciels malveillants. Quand il est au niveau du noyau, le nettoyage est un pari : réinstallez depuis un support sain connu.", examples: "S'il possède le noyau, réinstallez, ne nettoyez pas" },
              { badge: 'Logic', name: 'Bombe logique', tag: 'déclenchée par condition', tone: 3, does: "Code malveillant dormant qui se déclenche sur une condition ou une date — un compte administrateur supprimé, une date de fin de contrat. Souvent plantée par un initié disposant d'un accès légitime, d'où l'importance de la revue de code et d'un départ rapide des accès.", examples: "Classique de la menace interne" },
              { badge: 'Fileless', name: 'Logiciel malveillant sans fichier', tag: 'tourne en mémoire', tone: 2, does: "Vit en RAM et abuse d'outils légitimes comme PowerShell et WMI, ne laissant presque rien sur le disque pour un antivirus traditionnel. L'analyse de fichiers le manque ; la surveillance comportementale EDR détecte ce qu'il fait.", examples: "L'antivirus voit les fichiers — l'EDR voit le comportement" },
              { badge: 'Botnet', name: 'Botnet', tag: 'armée contrôlée par C2', tone: 7, does: "Un réseau de machines compromises qui reçoit ses ordres de serveurs de commande et contrôle (C2) — loué pour des DDoS, du spam et du credential stuffing. Défendez-vous en bloquant les C2 connus en périphérie, en corrigeant, et en traquant le trafic de balisage régulier.", examples: 'C2 = commande et contrôle' },
            ],
          } },
        ],
      },
      {
        heading: 'Attaques sur les identifiants',
        body: [
          "Le credential stuffing essaie des paires identifiant/mot de passe divulguées d'un site sur d'autres sites. Ça fonctionne parce que les gens réutilisent leurs mots de passe ; l'authentification multifacteur (MFA) en bloque l'essentiel.",
          "Le password spraying essaie quelques mots de passe courants sur de nombreux comptes, en restant sous les seuils de verrouillage. On le détecte par des échecs répartis sur de nombreux comptes depuis la même source, plutôt que de nombreux échecs sur un seul compte.",
        ],
      },
      {
        heading: 'Indicateurs de compromission',
        body: [
          "Un indicateur de compromission (IoC) est une preuve qu'un système a pu être compromis : empreintes de fichiers connus comme malveillants, connexions à des adresses IP ou domaines C2 connus, verrouillages de comptes inhabituels, nouveaux comptes administrateurs inattendus, ou voyage impossible (impossible travel).",
          "Le voyage impossible désigne des connexions d'un même compte depuis des lieux trop éloignés pour voyager entre les deux dans le temps écoulé, par exemple Londres puis Singapour vingt minutes plus tard. C'est un signal clé de détection de menace sur l'identité, signe d'un identifiant ou d'une session volés.",
        ],
      },
      {
        heading: "Attaques de la chaîne d'approvisionnement",
        body: [
          "Une attaque de la chaîne d'approvisionnement compromet un fournisseur ou un composant pour atteindre ses clients. SolarWinds (2020) a livré une mise à jour piégée à des milliers d'organisations ; la porte dérobée xz Utils (2024) a été glissée dans une bibliothèque open source très répandue par un contributeur patient. Les défenses incluent la gestion des risques fournisseurs, les nomenclatures logicielles (SBOM) et la vérification de ce que vous installez.",
        ],
      },
      {
        heading: 'Erreurs courantes : ce que les analystes ratent',
        body: [
          "L'erreur la plus coûteuse est de payer une rançon avant de vérifier si les sauvegardes fonctionnent. Les attaquants savent que les sauvegardes sont la voie de reprise, donc les rançongiciels modernes les chiffrent ou les suppriment d'abord — une sauvegarde que vous n'avez jamais testée en restauration est un espoir, pas un plan. Vérifiez la restauration, puis décidez.",
          "Une deuxième erreur est de nettoyer un hôte profondément compromis au lieu de le réinstaller. Un rootkit noyau siège sous les outils qui le trouveraient, donc un scan « propre » ne prouve rien ; reconstruisez depuis un support sain connu et réinitialisez les identifiants que cet hôte a touchés.",
          "Une troisième est de traiter le verdict d'un seul antivirus comme la réponse. Un résultat propre unique signifie que ce moteur n'a pas reconnu le fichier, pas que le fichier est sûr — examinez le comportement (un document Word qui lance PowerShell, une DLL non signée qui balise chaque minute) avant de fermer l'alerte.",
        ],
      },
    ],
    examples: [
      {
        title: 'Lire les indicateurs d\'une alerte EDR',
        code: 'parent: WINWORD.EXE\nchild:  powershell.exe -nop -w hidden -enc SQBFAFgAIAAoAE4A...\nnet:    TLS to 185.220.101.4:443 every 60s (+/-2s)\nfile:   C:\\Users\\ana\\AppData\\Roaming\\upd.dll  (unsigned)',
        explanation: "Office qui lance un PowerShell encodé, une connexion sortante périodique (balisage) et une DLL non signée dans un chemin inscriptible par l'utilisateur pointent ensemble vers un dropper de macro avec C2. Isolez l'hôte avant de le nettoyer.",
      },
    ],
    cheatSheet: [
      ['Ver', "S'auto-réplique, aucune action de l'utilisateur"],
      ['Virus', "A besoin d'un fichier hôte et d'une action de l'utilisateur"],
      ['Cheval de Troie / RAT', 'Logiciel déguisé / contrôle à distance'],
      ['Rançongiciel', 'Chiffre contre paiement ; sauvegardes hors ligne'],
      ['Rootkit', "Se cache dans le système ; réinstaller"],
      ['Bombe logique', 'Déclenchée par une condition ou une date'],
      ['Sans fichier', 'En mémoire, utilise PowerShell ; EDR'],
      ['Botnet', 'Machines compromises via C2'],
      ['Credential stuffing', 'Paires divulguées réutilisées ; la MFA le bloque'],
      ['Password spraying', 'Peu de mots de passe, beaucoup de comptes'],
      ['Voyage impossible', 'Connexions trop éloignées, trop vite'],
      ["Chaîne d'approvisionnement", 'SolarWinds 2020, xz Utils 2024'],
    ],
    further_reading: [
      { title: 'CISA — Avis de cybersécurité', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories' },
      { title: 'Microsoft Defender Antivirus sous Windows', url: 'https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-windows' },
      { title: 'MITRE ATT&CK Techniques — Enterprise', url: 'https://attack.mitre.org/techniques/enterprise/' },
    ],
  },
};
