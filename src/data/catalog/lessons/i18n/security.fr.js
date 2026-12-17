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

  'sec-crypto': {
    overview: [
      "La cryptographie sous-tend presque tous les autres contrôles : HTTPS, les VPN, le chiffrement de disque, le stockage des mots de passe, la signature de code. Vous n'avez pas besoin des mathématiques, mais vous devez savoir quel outil fait quel travail et quelles clés vont où.",
      "Cette leçon couvre le chiffrement symétrique et asymétrique, les signatures numériques, le hachage, les sels (salts) et l'étirement de clé (key stretching), les certificats et l'infrastructure à clés publiques (PKI), la confidentialité persistante parfaite (perfect forward secrecy) et la cryptographie post-quantique.",
    ],
    learn: [
      {
        heading: 'Chiffrement symétrique et asymétrique',
        body: [
          "Le chiffrement symétrique utilise une seule clé partagée pour chiffrer et déchiffrer. Il est rapide, et AES (AES-256 en particulier) est la norme ; DES et 3DES sont dépréciés. La partie difficile, c'est de distribuer la clé en toute sécurité.",
          "Le chiffrement asymétrique utilise une paire de clés : une clé publique que vous pouvez partager avec n'importe qui et une clé privée que vous ne partagez jamais. RSA et la cryptographie sur courbes elliptiques (ECC) sont les familles courantes. La cryptographie asymétrique est plus lente, donc elle sert à l'échange de clés et aux signatures, tandis que les données en masse sont chiffrées de façon symétrique. TLS fait exactement cela.",
        ],
      },
      {
        heading: 'Quelle clé pour quel travail',
        body: [
          "Pour envoyer un message confidentiel à quelqu'un, chiffrez-le avec la clé publique du destinataire : seule sa clé privée peut le déchiffrer.",
          "Pour signer, vous utilisez votre propre clé privée. N'importe qui peut vérifier la signature avec votre clé publique, ce qui prouve l'intégrité (le message n'a pas été modifié), l'authentification (il vient bien de vous) et la non-répudiation (vous ne pouvez pas le nier).",
        ],
      },
      {
        heading: 'Hachage et stockage des mots de passe',
        body: [
          "Le hachage produit une empreinte (hash) à sens unique des données. MD5 ne convient pas à la sécurité car des collisions pratiques existent (deux entrées différentes avec la même empreinte) ; utilisez SHA-256 ou SHA-3.",
          "Pour les mots de passe, ajoutez un sel, des données aléatoires stockées avec chaque empreinte pour que des mots de passe identiques donnent des empreintes différentes, ce qui défait les tables arc-en-ciel (rainbow tables) précalculées. Ajoutez aussi l'étirement de clé, qui rend chaque hachage délibérément lent avec PBKDF2, bcrypt ou Argon2, de sorte qu'une attaque par force brute contre une base de données volée devient impraticable.",
        ],
      },
      {
        heading: 'Certificats et PKI',
        body: [
          "Un certificat numérique lie une clé publique à une identité, signé par une autorité de certification (Certificate Authority, CA). La confiance suit une chaîne depuis une CA racine, en passant par des CA intermédiaires, jusqu'au certificat feuille que présente un serveur.",
          "Pour obtenir un certificat, vous générez une paire de clés et envoyez à la CA une demande de signature de certificat (certificate signing request, CSR) contenant votre clé publique et les détails du sujet ; la clé privée ne vous quitte jamais. La révocation se vérifie rapidement avec OCSP, souvent via l'agrafage OCSP (OCSP stapling), où le serveur joint une réponse récente ; les CRL sont l'ancienne méthode fondée sur des listes.",
        ],
      },
      {
        heading: 'Confidentialité persistante et avenir quantique',
        body: [
          "La confidentialité persistante parfaite (perfect forward secrecy, PFS) utilise des clés de session éphémères (échange de clés DHE ou ECDHE), de sorte qu'une clé privée à long terme d'un serveur volée plus tard ne peut pas déchiffrer les sessions passées enregistrées. TLS 1.3 la rend obligatoire.",
          "La cryptographie post-quantique désigne des algorithmes conçus pour résister aux attaques de futurs ordinateurs quantiques. Le NIST a normalisé ML-KEM (FIPS 203) pour l'établissement de clés et ML-DSA (FIPS 204) pour les signatures en 2024.",
        ],
      },
    ],
    examples: [
      {
        title: 'Hacher un fichier et générer une clé et une CSR (OpenSSL)',
        code: 'sha256sum installer.iso                          # comparer avec l\'empreinte publiée par le fournisseur\n\nopenssl req -new -newkey rsa:3072 -nodes \\\n  -keyout server.key -out server.csr \\\n  -subj "/CN=www.example.com"\n# envoyez server.csr à la CA ; server.key ne quitte jamais cette machine',
        explanation: "La CSR ne contient que la clé publique et le sujet ; en retour, la CA délivre un certificat signé correspondant.",
      },
      {
        title: 'Inspecter une chaîne de certificats en direct',
        code: 'openssl s_client -connect example.com:443 -servername example.com -showcerts </dev/null',
        explanation: "Affiche les certificats feuille et intermédiaires que le serveur envoie et indique si la chaîne se vérifie.",
      },
    ],
    cheatSheet: [
      ['Symétrique', 'Une clé partagée ; rapide ; AES-256'],
      ['Asymétrique', 'Paire publique/privée ; RSA, ECC'],
      ['Message confidentiel', 'Chiffrer avec la clé publique du destinataire'],
      ['Signature numérique', 'Signer avec votre clé privée'],
      ['MD5', 'Collisions : pas pour la sécurité'],
      ['Sel', 'Unique par mot de passe ; défait les tables arc-en-ciel'],
      ['Étirement de clé', 'PBKDF2, bcrypt, Argon2'],
      ['CA / CSR', 'Délivre les certificats / demande avec votre clé publique'],
      ['OCSP (agrafage)', 'Vérification rapide de révocation (CRL plus ancien)'],
      ['PFS', 'DHE/ECDHE éphémères ; obligatoire dans TLS 1.3'],
      ['PQC', 'ML-KEM (FIPS 203), ML-DSA (FIPS 204)'],
    ],
    further_reading: [
      { title: 'RFC 8446 : The Transport Layer Security (TLS) Protocol Version 1.3', url: 'https://www.rfc-editor.org/info/rfc8446/' },
      { title: 'NIST — Normes et lignes directrices cryptographiques', url: 'https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines' },
      { title: "Comment ça marche — Let's Encrypt", url: 'https://letsencrypt.org/how-it-works/' },
    ],
  },

  'sec-iam': {
    overview: [
      "L'identité est le nouveau périmètre. La plupart des violations impliquent des identifiants volés ou mal utilisés, donc une authentification forte, des modèles d'autorisation sensés et des cycles de vie de comptes disciplinés comptent parmi les contrôles à plus forte valeur que vous puissiez mettre en œuvre.",
      "Cette leçon couvre les facteurs de l'authentification multifacteur (MFA) et les authentificateurs résistants au hameçonnage (phishing), l'authentification unique (single sign-on, SSO) et la fédération (SAML, OAuth, OpenID Connect), les quatre modèles de contrôle d'accès, la gestion des accès privilégiés et le cycle de vie des comptes.",
    ],
    learn: [
      {
        heading: 'Authentification multifacteur',
        body: [
          "Les facteurs sont des catégories : quelque chose que vous savez (mot de passe, code PIN), quelque chose que vous avez (téléphone, clé matérielle), quelque chose que vous êtes (empreinte digitale, visage), plus quelque part où vous êtes (lieu) comme attribut. La MFA exige des facteurs de catégories différentes, donc deux mots de passe restent un seul facteur.",
          "Toutes les MFA ne se valent pas. Les codes SMS peuvent être interceptés par échange de carte SIM (SIM swapping), et les invites push peuvent être bombardées jusqu'à la fatigue. FIDO2 et les clés d'accès (passkeys), qui utilisent des authentificateurs matériels ou de plateforme, résistent le mieux au hameçonnage car l'identifiant est lié au domaine du vrai site et n'est jamais saisi.",
        ],
      },
      {
        heading: 'SSO et fédération',
        body: [
          "L'authentification unique permet à une seule authentification de donner accès à de nombreuses applications, ce qui réduit la fatigue des mots de passe. Elle concentre aussi le risque, donc le fournisseur d'identité (identity provider, IdP) a besoin de la protection la plus forte dont vous disposez.",
          "SAML est une norme fondée sur XML pour le SSO web fédéré : l'IdP émet des assertions signées auxquelles un fournisseur de services fait confiance. OAuth 2.0 sert à l'autorisation déléguée, en laissant une application agir en votre nom avec une portée limitée, sans votre mot de passe. OpenID Connect ajoute l'authentification par-dessus OAuth avec un jeton d'identité (ID token), ce qu'utilise « Se connecter avec Google ».",
        ],
      },
      {
        heading: "Modèles de contrôle d'accès",
        body: [
          "Le contrôle d'accès obligatoire (Mandatory Access Control, MAC) utilise des étiquettes et des habilitations définies par le système, et les utilisateurs ne peuvent pas changer les permissions ; il est utilisé dans les systèmes militaires et gouvernementaux. Le contrôle d'accès discrétionnaire (Discretionary Access Control, DAC) laisse le propriétaire des données définir les permissions, comme sur les partages de fichiers NTFS.",
          "Le contrôle d'accès fondé sur les rôles (Role-Based Access Control, RBAC) accorde les permissions selon la fonction : attribuez les permissions aux rôles et les utilisateurs aux rôles. Le contrôle d'accès fondé sur les attributs (Attribute-Based Access Control, ABAC) évalue des attributs comme le service, l'heure, l'appareil et la sensibilité des données, et c'est le plus granulaire ; les politiques IAM cloud relèvent largement de l'ABAC.",
        ],
      },
      {
        heading: 'Privilèges et cycle de vie des comptes',
        body: [
          "Le moindre privilège signifie ne donner que l'accès nécessaire pour faire le travail. Associez-le à des revues d'accès régulières pour repérer l'accumulation de privilèges (privilege creep), l'accumulation lente de droits au fil des changements de poste.",
          "La gestion des accès privilégiés (privileged access management, PAM) met les identifiants administrateurs en coffre, fournit une élévation juste-à-temps plutôt qu'un privilège permanent, et enregistre les sessions privilégiées.",
          "Le provisionnement crée les comptes à l'embauche ; le déprovisionnement retire l'accès au départ. Les comptes orphelins laissés par les partants sont l'un des constats d'audit les plus courants.",
        ],
      },
    ],
    examples: [
      {
        title: "Flux de code d'autorisation OAuth avec PKCE",
        code: '1. L\'application crée code_verifier (aléatoire) et code_challenge = SHA256(verifier)\n2. Navigateur -> IdP /authorize?response_type=code&code_challenge=...\n3. L\'utilisateur se connecte (MFA) -> l\'IdP redirige avec ?code=abc123\n4. Application -> IdP /token  { code=abc123, code_verifier=... }\n5. L\'IdP vérifie SHA256(verifier) == challenge -> renvoie les jetons d\'accès et d\'identité',
        explanation: "PKCE prouve que celui qui échange le code est le même client que celui qui a commencé le flux, donc un code intercepté est inutile. La RFC 9700 recommande ce flux pour chaque client.",
      },
    ],
    cheatSheet: [
      ['Facteurs', 'Savoir, avoir, être (+ quelque part où vous êtes)'],
      ['Deux mots de passe', 'Toujours un seul facteur'],
      ['MFA résistante au hameçonnage', "FIDO2 / clés d'accès"],
      ['Codes SMS', "Vulnérables à l'échange de carte SIM"],
      ['SAML', 'SSO web fédéré en XML (assertions IdP → SP)'],
      ['OAuth 2.0', 'Autorisation déléguée'],
      ['OpenID Connect', "Authentification (jeton d'identité) sur OAuth"],
      ['MAC / DAC', 'Étiquettes et habilitations / le propriétaire décide'],
      ['RBAC / ABAC', 'Rôle professionnel / attributs (le plus granulaire)'],
      ['PAM', 'Coffre, juste-à-temps, enregistrement des sessions'],
      ['Déprovisionnement', "Retirer l'accès au départ ; aucun orphelin"],
    ],
    further_reading: [
      { title: 'NIST SP 800-63B : Digital Identity Guidelines — Authentication and Lifecycle Management', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html' },
      { title: "Fiche de synthèse OWASP sur l'authentification", url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html' },
      { title: "Présentation des méthodes d'authentification Microsoft Entra", url: 'https://learn.microsoft.com/en-us/entra/identity/authentication/overview-authentication' },
    ],
  },

  'sec-architecture': {
    overview: [
      "Une bonne architecture fait du chemin sécurisé le chemin par défaut. Au lieu d'ajouter des contrôles après coup, vous décidez dès le départ comment les données sont protégées dans chaque état, où les systèmes sont séparés, et comment l'ensemble continue de fonctionner quand des éléments tombent en panne.",
      "Cette leçon couvre les états des données et les techniques de protection, la DLP, les ICS/SCADA, l'infrastructure as code, les WAF, les IDS et IPS, l'échec ouvert par opposition à l'échec fermé, la haute disponibilité, la règle de sauvegarde 3-2-1 et le SASE.",
    ],
    learn: [
      {
        heading: 'Protéger les données',
        body: [
          "Les données ont trois états : au repos (sur le disque ; utilisez le chiffrement intégral du disque ou de la base de données), en transit (sur le réseau ; utilisez TLS ou un VPN) et en cours d'utilisation (en mémoire pendant le traitement ; protégées par des enclaves sécurisées et l'informatique confidentielle).",
          "La tokenisation remplace une donnée sensible par un jeton non sensible et conserve la vraie valeur dans un coffre sécurisé ; elle est courante pour les numéros de carte. Le masquage des données cache une partie de la donnée, comme `****-1234`, pour l'affichage et les environnements hors production. La prévention de la perte de données (data loss prevention, DLP) détecte et bloque les données sensibles qui quittent l'organisation, sur les postes, sur le réseau et dans les services cloud.",
        ],
      },
      {
        heading: 'Environnements spéciaux et infrastructure as code',
        body: [
          "Les systèmes de contrôle industriel (ICS/SCADA) font fonctionner l'électricité, l'eau et la fabrication. Ils sont souvent anciens et difficiles à corriger, et la disponibilité y est critique : segmentez donc les réseaux de technologie opérationnelle (OT) des réseaux informatiques et contrôlez strictement ce qui passe entre les deux.",
          "L'infrastructure as code donne une configuration cohérente, relisible et reproductible. Analysez les modèles à la recherche de mauvaises configurations (stockage ouvert, groupes de sécurité permissifs) avant le déploiement, afin que les erreurs soient repérées en revue plutôt qu'en production.",
        ],
      },
      {
        heading: "Dispositifs d'inspection et modes de défaillance",
        body: [
          "Un pare-feu applicatif web (web application firewall, WAF) protège les applications web à la couche 7, en bloquant l'injection SQL, le XSS et les attaques similaires. Un IDS surveille le trafic et alerte ; un IPS se place en ligne et peut bloquer. Les deux détectent par signatures, par écarts par rapport à une référence d'anomalie ou par analyse comportementale.",
          "Quand un dispositif tombe en panne, il peut échouer en mode ouvert (fail open, laisser passer le trafic) ou en mode fermé (fail closed, le bloquer). Les dispositifs de sécurité échouent en général en mode fermé pour protéger la confidentialité ; les systèmes de sécurité des personnes, comme les portes de sortie de secours, échouent en mode ouvert pour protéger les gens.",
        ],
      },
      {
        heading: 'Résilience et accès moderne',
        body: [
          "La haute disponibilité conçoit les systèmes pour qu'ils continuent de fonctionner malgré les pannes, grâce à la redondance, au clustering, à la répartition de charge et au basculement. Les sauvegardes suivent la règle 3-2-1 : trois copies, sur deux types de supports, dont une hors site, et gardez une copie hors ligne ou immuable pour que les rançongiciels ne puissent pas la chiffrer.",
          "Le SASE (Secure Access Service Edge) fournit le réseau et la sécurité depuis le cloud, ensemble : passerelle web sécurisée (secure web gateway, SWG), CASB, accès réseau zero trust (zero trust network access, ZTNA) et SD-WAN. Le SSE (Security Service Edge) est le sous-ensemble limité à la sécurité.",
        ],
      },
    ],
    examples: [
      {
        title: 'Tokeniser un numéro de carte',
        code: 'Le paiement reçoit le PAN  4111 1111 1111 1111\nLe coffre stocke           tok_8f3a29 -> 4111 1111 1111 1111\nLa base des commandes garde tok_8f3a29  (affiché **** **** **** 1111)\nLes remboursements appellent le coffre tok_8f3a29 -> PAN, dans le périmètre PCI uniquement',
        explanation: "Seul le coffre voit le vrai numéro de carte, donc la base des commandes et l'analytique sortent du périmètre PCI. Le masquage (****1111) sert à l'affichage ; la tokenisation retire la donnée.",
      },
    ],
    cheatSheet: [
      ['Au repos / en transit / en cours d\'utilisation', 'Chiffrement du disque / TLS / enclaves sécurisées'],
      ['Tokenisation', 'Échange contre un jeton ; vraie valeur dans un coffre'],
      ['Masquage', 'Cache partiel : ****-1234'],
      ['DLP', 'Empêcher les données sensibles de sortir'],
      ['ICS/SCADA', 'Anciens, disponibilité critique : segmenter l\'OT'],
      ['WAF', 'Protection web à la couche 7'],
      ['IDS et IPS', 'Alertes / blocage en ligne'],
      ['Échec fermé / ouvert', 'Dispositifs de sécurité / sécurité des personnes'],
      ['Sauvegardes 3-2-1', '3 copies, 2 supports, 1 hors site (+ copie hors ligne)'],
      ['SASE / SSE', 'Réseau + sécurité depuis le cloud / sécurité uniquement'],
    ],
    further_reading: [
      { title: 'NIST SP 800-41 Rev. 1 : Guidelines on Firewalls and Firewall Policy', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final' },
      { title: 'AWS Well-Architected Framework — Pilier sécurité', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html' },
      { title: 'CISA Zero Trust Maturity Model', url: 'https://www.cisa.gov/zero-trust-maturity-model' },
    ],
  },

  'sec-ops': {
    overview: [
      "Les opérations de sécurité sont l'endroit où les contrôles rencontrent la réalité : trouver et hiérarchiser les vulnérabilités, surveiller les attaques, et répondre quand l'une d'elles réussit. C'est le plus grand domaine de Security+, avec 28 % de l'examen.",
      "Cette leçon couvre les CVE et le CVSS, l'analyse de vulnérabilités, le SIEM, le SOAR et l'EDR, le cycle de vie de la réponse aux incidents du NIST, le traitement des preuves, la chasse aux menaces et les exercices sur table.",
    ],
    learn: [
      {
        heading: 'Gestion des vulnérabilités',
        body: [
          "Un CVE est un identifiant public unique pour une vulnérabilité connue, sous la forme CVE-YYYY-NNNNN. Le CVSS note la gravité de 0 à 10. Hiérarchisez avec le contexte, pas seulement la note : est-elle exploitée dans la nature (par exemple, figure-t-elle dans le catalogue Known Exploited Vulnerabilities de la CISA), et quelle est la valeur et l'exposition de l'actif touché ?",
          "Une analyse authentifiée (credentialed scan) se connecte aux hôtes et voit beaucoup plus de choses (correctifs manquants, configuration locale) ; une analyse non authentifiée montre la vue extérieure qu'obtiendrait un attaquant. Un faux positif signale une vulnérabilité qui n'existe pas et fait perdre du temps ; un faux négatif en manque une vraie, ce qui est pire.",
        ],
      },
      {
        heading: 'Outils de surveillance',
        body: [
          "Un SIEM agrège et corrèle les journaux de tout l'environnement pour détecter les incidents. Le SOAR ajoute des playbooks de réponse automatisés, par exemple enrichir une alerte et isoler un hôte automatiquement. L'EDR surveille le comportement des postes et permet aux intervenants d'enquêter et de contenir ; le XDR étend la détection au réseau, au cloud et à l'identité.",
        ],
      },
      {
        heading: 'Réponse aux incidents',
        body: [
          'Le NIST SP 800-61r2 définit quatre phases de réponse aux incidents.',
          { stack: {
            title: 'Cycle de vie de la réponse aux incidents du NIST (SP 800-61r2)',
            items: [
              { badge: '1', name: 'Préparation', does: "Plans, playbooks, outils, formation et contacts, prêts avant que quoi que ce soit n'arrive." },
              { badge: '2', name: 'Détection et analyse', does: "Repérer l'incident, le confirmer et en délimiter l'impact." },
              { badge: '3', name: 'Confinement, éradication et reprise', does: 'Arrêter la propagation, retirer la cause, restaurer les systèmes.' },
              { badge: '4', name: "Activité post-incident", does: 'Leçons tirées, et réinjecter les correctifs dans la préparation.' },
            ],
          } },
          'La révision de 2025, SP 800-61r3, rattache la réponse aux incidents aux fonctions du NIST CSF 2.0.',
          "Après la détection d'un rançongiciel sur un hôte, la première priorité est le confinement : isolez l'hôte du réseau pour arrêter la propagation. Préservez les preuves, et ne vous contentez pas de l'éteindre si l'analyse forensique de la mémoire compte, car la RAM est perdue.",
        ],
      },
      {
        heading: 'Traitement des preuves',
        body: [
          "Suivez l'ordre de volatilité : recueillez d'abord les preuves les plus volatiles. Le cache du processeur et la RAM viennent avant les fichiers temporaires, puis le disque, puis les journaux distants, les archives en dernier.",
          "La chaîne de traçabilité (chain of custody) documente qui a manipulé les preuves, quand et comment. Sans elle, les preuves peuvent être irrecevables.",
        ],
      },
      {
        heading: 'Travail proactif',
        body: [
          "La chasse aux menaces (threat hunting) recherche de façon proactive les menaces qui ont échappé à la détection. Elle part d'une hypothèse (« si un attaquant avait utilisé des identifiants VPN volés, nous verrions... ») et est souvent rattachée aux techniques MITRE ATT&CK. Un exercice sur table (tabletop exercise) est un passage en revue, sous forme de discussion, d'un scénario d'incident : une façon peu coûteuse et efficace de tester les plans, les rôles et la communication.",
        ],
      },
    ],
    examples: [
      {
        title: 'Hiérarchiser trois constats',
        code: 'Constat                       CVSS  KEV  Exposition        Priorité\n----------------------------  ----  ---  ----------------  --------\nRCE VPN (CVE-2024-xxxx)       9.8   Oui  Face à Internet   1 (aujourd\'hui)\nInjection SQL appli RH        8.6   Non  Interne seulement 2 (ce sprint)\nFaille navigateur portable dev 6.5  Non  Utilisateurs      3 (cycle de correctifs)',
        explanation: "Le CVSS seul mettrait les deux premiers à égalité. L'exploitation connue (KEV) et l'exposition à Internet font du VPN l'urgence du jour.",
      },
    ],
    cheatSheet: [
      ['CVE', 'Identifiant public d\'une vulnérabilité connue'],
      ['CVSS', 'Gravité de 0 à 10 ; ajouter exploitabilité + contexte de l\'actif'],
      ['CISA KEV', 'Exploitée connue : corriger en premier'],
      ['Analyse authentifiée', 'Vue intérieure, beaucoup plus de détails'],
      ['Faux positif / négatif', 'Constat inexistant / vraie vulnérabilité manquée'],
      ['SIEM / SOAR', 'Corréler les journaux / automatiser la réponse'],
      ['EDR / XDR', 'Poste / tous les domaines'],
      ['Phases IR du NIST', 'Préparation ; Détection et analyse ; Confinement, éradication, reprise ; Post-incident'],
      ['Première étape face à un rançongiciel', 'Confiner : isoler l\'hôte'],
      ['Ordre de volatilité', 'RAM avant disque ; archives en dernier'],
      ['Chaîne de traçabilité', 'Qui, quand, comment : recevabilité'],
    ],
    further_reading: [
      { title: 'NIST SP 800-61 Rev. 3 : Incident Response Recommendations and Considerations for Cybersecurity Risk Management', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
      { title: 'Common Vulnerability Scoring System (CVSS) — FIRST', url: 'https://www.first.org/cvss/' },
      { title: 'National Vulnerability Database (NVD)', url: 'https://nvd.nist.gov/vuln' },
    ],
  },

  'sec-governance': {
    overview: [
      "La gouvernance, le risque et la conformité transforment la sécurité d'un passe-temps technique en fonction d'entreprise : décider quels risques comptent, écrire les règles, respecter les obligations légales et le prouver aux auditeurs.",
      "Cette leçon couvre le risque quantitatif (SLE, ARO, ALE), les réponses au risque et l'appétence pour le risque, la hiérarchie des politiques, les contrats avec les tiers, les principales réglementations et normes, les rôles liés aux données, les rapports d'audit et l'analyse d'impact sur l'activité.",
    ],
    learn: [
      {
        heading: 'Le risque quantitatif',
        body: [
          "La perte unitaire attendue (Single Loss Expectancy, SLE) est le coût d'une seule occurrence : SLE = valeur de l'actif × facteur d'exposition, où le facteur d'exposition est la fraction de l'actif perdue. Un actif d'une valeur de 100 000 $ avec un facteur d'exposition de 25 % a une SLE de 25 000 $.",
          "La perte annuelle attendue (Annualized Loss Expectancy, ALE) est le coût annuel attendu : ALE = SLE × ARO, où l'ARO est la fréquence annuelle d'occurrence. Si cet événement se produit une fois tous les deux ans (ARO de 0,5), l'ALE est de 12 500 $, ce qui vous dit qu'un contrôle coûtant plus que cela par an ne vaut pas la peine pour ce seul risque.",
        ],
      },
      {
        heading: 'Gérer le risque',
        body: [
          "Il existe quatre réponses : accepter (vivre avec), éviter (arrêter l'activité risquée), transférer (déplacer l'impact financier, par exemple avec une cyberassurance) et atténuer (réduire la probabilité ou l'impact avec des contrôles).",
          "L'appétence pour le risque est la quantité de risque qu'une organisation est prête à accepter pour atteindre ses objectifs ; la tolérance est la variation acceptable autour de celle-ci. Un registre des risques consigne les risques identifiés avec leurs responsables, leurs évaluations et les réponses choisies, et il est revu régulièrement.",
        ],
      },
      {
        heading: 'Politiques et tiers',
        body: [
          "Une politique énonce le quoi et le pourquoi à un haut niveau. Une norme (standard) fixe des exigences précises et obligatoires (par exemple, AES-256 pour les données au repos). Une procédure est le comment, étape par étape. Les lignes directrices sont des recommandations, pas des obligations.",
          "Les contrats : un contrat-cadre de services (Master Service Agreement, MSA) fixe les conditions générales d'une relation, et un énoncé des travaux (Statement of Work, SOW) définit le travail précis dans ce cadre. Un accord de niveau de service (Service Level Agreement, SLA) fixe les niveaux de service, un accord de confidentialité (Non-Disclosure Agreement, NDA) protège la confidentialité, et un protocole d'entente (Memorandum of Understanding, MOU) est une déclaration d'intention moins formelle.",
        ],
      },
      {
        heading: 'Réglementations, rôles et assurance',
        body: [
          "Le RGPD (GDPR) réglemente les données personnelles des personnes dans l'UE : les violations doivent être signalées à l'autorité de contrôle dans les 72 heures, et les amendes peuvent atteindre 4 % du chiffre d'affaires annuel mondial. PCI DSS protège les données de cartes de paiement ; c'est une norme sectorielle imposée par les contrats avec les réseaux de cartes, pas une loi.",
          "Le propriétaire des données est responsable des données et les classifie ; le dépositaire des données met en œuvre les protections. En droit de la protection des données, le responsable du traitement décide pourquoi et comment les données personnelles sont traitées, et le sous-traitant les traite pour le compte du responsable du traitement.",
          "Un rapport SOC 2 de type I vérifie que les contrôles sont bien conçus à un instant donné ; le type II montre qu'ils ont fonctionné efficacement sur une période, généralement de 6 à 12 mois. Une analyse d'impact sur l'activité (Business Impact Analysis, BIA) identifie les fonctions critiques et l'impact de leur perte, en fixant le RTO et le RPO ; c'est le fondement de la planification de la continuité d'activité.",
        ],
      },
    ],
    examples: [
      {
        title: 'Exemple chiffré : le contrôle vaut-il la peine ?',
        code: "Valeur de l'actif (AV)      100 000 $\nFacteur d'exposition (EF)   25 %\nSLE = AV x EF               25 000 $\nARO                         0,5   (une fois tous les deux ans)\nALE = SLE x ARO             12 500 $ par an\n\nLe contrôle coûte 4 000 $/an et ramène l'ARO à 0,1 :\nNouvelle ALE = 25 000 x 0,1 2 500 $\nValeur = 12 500 - 2 500 - 4 000 = 6 000 $ économisés par an",
        explanation: "Un contrôle est justifié quand la réduction de l'ALE dépasse son coût annuel.",
      },
    ],
    cheatSheet: [
      ['SLE', 'AV × EF'],
      ['ALE', 'SLE × ARO'],
      ['Réponses au risque', 'Accepter, éviter, transférer, atténuer'],
      ['Cyberassurance', 'Transférer'],
      ['Appétence / tolérance au risque', 'Combien de risque / variation acceptable'],
      ['Politique / norme / procédure', 'Quoi et pourquoi / exigences obligatoires / comment'],
      ['MSA / SOW / SLA', 'Conditions générales / travail précis / niveaux de service'],
      ['RGPD (GDPR)', "Données personnelles dans l'UE ; notification sous 72 h ; jusqu'à 4 % du chiffre d'affaires"],
      ['PCI DSS', 'Données de cartes ; norme sectorielle, pas une loi'],
      ['Propriétaire / dépositaire', 'Responsable, classifie / met en œuvre les contrôles'],
      ['SOC 2 type I / II', 'Conception à un instant / fonctionnement dans le temps'],
      ['BIA', 'Fonctions critiques, impact, RTO/RPO'],
    ],
    further_reading: [
      { title: 'NIST Risk Management Framework (RMF)', url: 'https://csrc.nist.gov/projects/risk-management' },
      { title: 'CIS Critical Security Controls', url: 'https://www.cisecurity.org/controls' },
      { title: 'NIST Privacy Framework', url: 'https://www.nist.gov/privacy-framework' },
    ],
  },

  'sec-ai-apps': {
    overview: [
      "Les applications sont l'endroit où les attaquants rencontrent directement vos données, et les fonctions d'IA ajoutent une nouvelle catégorie d'entrées capable de vous répondre. Les bases du code sécurisé arrêtent encore la plupart des attaques, tandis que les systèmes d'IA exigent quelques habitudes nouvelles qui leur sont propres.",
      "Cette leçon couvre l'injection et d'autres failles web classiques, la sécurité mémoire, la validation des entrées, la signature de code, SAST et DAST, les SBOM, et les menaces liées à l'IA : injection de prompt, empoisonnement des données, autonomie excessive et hypertrucages (deepfakes).",
    ],
    learn: [
      {
        heading: "Attaques classiques contre les applications",
        body: [
          "L'injection SQL insère du SQL par l'entrée de l'utilisateur pour que la base de données l'exécute. Corrigez-la avec des requêtes paramétrées, qui envoient les valeurs séparément du SQL, plus des comptes de base de données au moindre privilège pour limiter les dégâts si quelque chose passe malgré tout.",
          "Le cross-site scripting (XSS) injecte un script qui s'exécute dans le navigateur des autres utilisateurs. Corrigez-le en encodant la sortie selon le contexte où elle apparaît, et ajoutez une Content Security Policy (CSP). La falsification de requête intersite (cross-site request forgery, CSRF) pousse le navigateur d'un utilisateur connecté à envoyer une requête non souhaitée ; les jetons anti-CSRF et les cookies SameSite l'arrêtent.",
          "Un dépassement de tampon (buffer overflow) écrit au-delà des limites d'un tampon mémoire, ce qui peut permettre à un attaquant d'exécuter du code. Les langages à gestion mémoire sûre l'empêchent, et ASLR et DEP rendent l'exploitation beaucoup plus difficile.",
        ],
      },
      {
        heading: 'Développer en sécurité',
        body: [
          "La validation des entrées vérifie que l'entrée correspond au type, à la longueur et au format attendus, et elle doit avoir lieu côté serveur ; les contrôles côté client servent à l'expérience utilisateur et se contournent trivialement.",
          "La signature de code prouve que le logiciel vient bien de l'éditeur et n'a pas été modifié en transit, protégeant les utilisateurs et la chaîne d'approvisionnement. SAST analyse le code source de façon statique ; DAST teste l'application en fonctionnement depuis l'extérieur. Utilisez les deux dans la CI/CD, car chacun trouve des choses que l'autre ne peut pas trouver.",
          "Un SBOM (Software Bill of Materials, nomenclature logicielle) est un inventaire de chaque composant de votre logiciel. Quand une vulnérabilité de bibliothèque est annoncée, il vous permet de trouver les systèmes touchés en quelques minutes au lieu de quelques semaines.",
        ],
      },
      {
        heading: "Menaces liées à l'IA",
        body: [
          "L'injection de prompt (prompt injection) est une entrée qui écrase les instructions d'un modèle de langage (OWASP LLM01). L'injection directe vient de l'utilisateur ; l'injection indirecte cache des instructions dans des documents, des e-mails ou des pages web que le modèle lit. Traitez la sortie du modèle comme non fiable et gardez les actions sensibles hors du contrôle du modèle.",
          "L'empoisonnement des données (data poisoning) corrompt les données d'entraînement pour manipuler le comportement d'un modèle : contrôlez donc la provenance et l'intégrité des données d'entraînement. L'autonomie excessive (excessive agency) est le risque qu'un agent doté d'outils étendus mène des actions nuisibles quand il est manipulé : limitez ses outils et ses autorisations, et exigez une approbation humaine pour les actions à fort impact.",
          "Les attaquants utilisent aussi l'IA : voix et vidéos hypertruquées, et du phishing convaincant à grande échelle. Vérifiez les demandes inhabituelles hors bande, et formez le personnel à s'attendre à des médias synthétiques.",
        ],
      },
    ],
    examples: [
      {
        title: "Injection SQL et sa correction",
        code: "# Vulnérable : l'entrée devient une partie du SQL\nquery = f\"SELECT * FROM users WHERE name = '{name}'\"\n#   name = \"x' OR '1'='1\"  ->  renvoie tous les utilisateurs\n\n# Corrigé : requête paramétrée, valeur envoyée séparément\ncursor.execute(\"SELECT * FROM users WHERE name = %s\", (name,))",
        explanation: "Avec des paramètres, la base de données traite toute l'entrée comme une valeur, jamais comme du SQL.",
      },
    ],
    cheatSheet: [
      ['Injection SQL', 'Requêtes paramétrées + base de données au moindre privilège'],
      ['XSS', 'Encodage de la sortie + CSP'],
      ['CSRF', 'Jetons anti-CSRF + cookies SameSite'],
      ['Dépassement de tampon', 'Langages à gestion mémoire sûre, ASLR, DEP'],
      ['Validation des entrées', 'Côté serveur : type, longueur, format'],
      ['Signature de code', "Identité de l'éditeur + intégrité"],
      ['SAST / DAST', "Code source / application en fonctionnement"],
      ['SBOM', 'Inventaire des composants pour réagir vite aux CVE'],
      ['Injection de prompt', 'OWASP LLM01 ; indirecte via les documents'],
      ['Empoisonnement des données', "Données d'entraînement corrompues"],
      ['Autonomie excessive', 'Limiter les outils ; approbation humaine'],
      ['Hypertrucages (deepfakes)', 'Vérifier hors bande'],
    ],
    further_reading: [
      { title: 'OWASP Top Ten', url: 'https://owasp.org/projects/top-ten' },
      { title: 'OWASP Top 10 for Large Language Model Applications', url: 'https://owasp.org/projects/top-10-for-large-language-model-applications' },
      { title: 'NIST AI Risk Management Framework (AI RMF)', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
    ],
  },
};
