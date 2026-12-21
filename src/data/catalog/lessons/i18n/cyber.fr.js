// Traduction fr-FR (français de France) des leçons Opérations de
// cybersécurité (21/37 : cy-linux … secplus-soc-scenarios en ordre
// de leçons ; cy-cloud-arch … secplus-soc-scenarios ajoutées les
// 2026-12-21) — source
// d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../cyber.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes et le code
// restent en anglais ; les commentaires et libellés sont traduits.

const code = (...lines) => lines.join('\n');

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'cy-linux': {
    overview: [
      "La plupart des serveurs, des outils de sécurité et de l'infrastructure des attaquants tournent sous Linux. Les analystes lisent ses journaux, les testeurs vivent dans son shell, et les deux doivent repérer d'un coup d'œil une permission dangereuse ou un processus suspect.",
      "Cette leçon couvre la navigation et la recherche, les permissions et `chmod`, l'endroit où vivent les comptes et les empreintes de mots de passe, les journaux d'authentification, `sudo` et SUID, les processus et les sockets, les pipelines et base64.",
    ],
    learn: [
      {
        heading: 'Se déplacer et trouver des éléments',
        body: [
          "`pwd` affiche le répertoire courant, `cd` en change et `ls` en liste le contenu. `ls -la` inclut les fichiers cachés, dont le nom commence par un point (comme `.bashrc` ou `.ssh`) — exactement là où la persistance et les secrets ont tendance à se cacher.",
          '`grep` recherche un motif dans du texte : `grep -i "failed" /var/log/auth.log` trouve les échecs de connexion, sans tenir compte de la casse. Le pipe `|` envoie la sortie d\'une commande dans l\'entrée de la suivante, de sorte que de petits outils se combinent en one-liners puissants.',
        ],
      },
      {
        heading: 'Permissions, comptes et privilèges',
        body: [
          "Les permissions sont la lecture (4), l'écriture (2) et l'exécution (1), définies pour le propriétaire, le groupe et tous les autres. `chmod 600 key.pem` donne au propriétaire la lecture et l'écriture et à personne d'autre aucun accès ; SSH refuse d'utiliser une clé privée que d'autres peuvent lire.",
          "`/etc/passwd` liste les comptes mais ne contient plus les empreintes de mots de passe. Les empreintes vivent dans `/etc/shadow`, lisible uniquement par root.",
          "`sudo` exécute une commande en tant qu'un autre utilisateur, root par défaut. Des règles sudo trop larges (par exemple autoriser un éditeur ou un interpréteur en root) sont une voie d'élévation de privilèges : auditez donc sudoers. Un binaire SUID s'exécute avec les privilèges de son propriétaire plutôt que ceux de l'appelant ; les binaires SUID-root sont une cible classique d'escalade, cataloguée sur GTFOBins.",
        ],
      },
      {
        heading: 'Journaux, processus et état du réseau',
        body: [
          "Sous Debian et Ubuntu, les événements d'authentification SSH et sudo vont dans `/var/log/auth.log` ; les systèmes de la famille RHEL utilisent `/var/log/secure`, et les hôtes systemd exposent tout via `journalctl`.",
          "`ps aux` (ou `top` et `htop`) montre les processus en cours d'exécution. Cherchez des parents inhabituels, des noms usurpant des processus système ou une consommation CPU élevée inexpliquée. `ss -tulpn` liste les sockets TCP et UDP en écoute avec le processus propriétaire.",
          "Base64 est un encodage, pas un chiffrement : `base64 -d` l'inverse instantanément. Les attaquants l'utilisent pour faire passer des charges utiles au travers de filtres naïfs ; décodez donc tout ce qui vous semble suspect dans les journaux ou les scripts.",
        ],
      },
    ],
    examples: [
      {
        title: 'Principales sources d\'échecs de connexion SSH',
        code: code(
          'grep "Failed password" /var/log/auth.log \\',
          '  | grep -oE "from [0-9.]+" | cut -d" " -f2 \\',
          '  | sort | uniq -c | sort -nr | head',
        ),
        explanation: "Extrayez l'IP source de chaque échec, comptez les doublons et listez d'abord les sources les plus bruyantes.",
      },
      {
        title: "Vérifications rapides d'élévation de privilèges",
        code: code(
          'sudo -l                                   # que peut lancer cet utilisateur en root ?',
          'find / -perm -4000 -type f 2>/dev/null    # binaires SUID',
          'ls -la ~/.ssh                             # clés et authorized_keys',
          'ss -tulpn                                 # écoutes inattendues',
        ),
        explanation: 'Les défenseurs lancent ces vérifications pour trouver les faiblesses avant les attaquants ; comparez la liste SUID à GTFOBins.',
      },
    ],
    cheatSheet: [
      ['pwd / cd / ls -la', 'Où suis-je / me déplacer / lister, cachés inclus'],
      ['grep -i', 'Rechercher du texte, sans tenir compte de la casse'],
      ['|', 'Envoyer la sortie dans la commande suivante'],
      ['chmod 600', 'Lecture/écriture pour le propriétaire seul (r4 w2 x1)'],
      ['/etc/shadow', 'Empreintes de mots de passe (root seul)'],
      ['/var/log/auth.log', 'Auth SSH/sudo (RHEL : /var/log/secure)'],
      ['sudo', 'Exécuter en tant qu\'un autre utilisateur ; auditer sudoers'],
      ['SUID', 'S\'exécute en tant que propriétaire du fichier ; voir GTFOBins'],
      ['ps aux / ss -tulpn', 'Processus / sockets en écoute'],
      ['base64 -d', 'Décoder : encodage, pas chiffrement'],
    ],
    further_reading: [
      { title: 'Manuel Linux : chmod(1)', url: 'https://man7.org/linux/man-pages/man1/chmod.1.html' },
      { title: 'Manuel Linux : journalctl(1)', url: 'https://man7.org/linux/man-pages/man1/journalctl.1.html' },
      { title: 'Introduction à Linux — The Linux Documentation Project', url: 'https://tldp.org/LDP/intro-linux/html/' },
    ],
  },

  'cy-frameworks': {
    overview: [
      'Les référentiels donnent aux défenseurs une carte commune du déroulement des attaques et de ce qu\'un programme de sécurité doit couvrir. Ils permettent à un SOC de dire « nous n\'avons aucune couverture du mouvement latéral » au lieu de « nous nous sentons exposés ».',
      "Cette leçon couvre les tactiques et techniques de MITRE ATT&CK, la Cyber Kill Chain, le NIST CSF 2.0, le modèle en diamant (Diamond Model), la Pyramide de la douleur (Pyramid of Pain), STIX/TAXII, les équipes violettes (purple teams) et l'OSINT.",
    ],
    learn: [
      {
        heading: 'MITRE ATT&CK',
        body: [
          "ATT&CK est une base de connaissances du comportement réel des adversaires. Les tactiques sont le pourquoi, l'objectif de l'attaquant à chaque étape ; les techniques sont le comment. L'accès initial (Initial Access) consiste à obtenir un premier point d'appui (hameçonnage (phishing), exploitation d'une application exposée, comptes valides). La persistance (Persistence) consiste à rester après un redémarrage (tâches planifiées, clés Run, nouveaux comptes). Le mouvement latéral (Lateral Movement) consiste à se déplacer vers d'autres hôtes (RDP, partages d'administration SMB, pass-the-hash).",
          'Chaque technique a un identifiant, par exemple T1053 (Scheduled Task/Job), qui permet aux outils, aux détections et aux rapports de désigner exactement le même comportement.',
        ],
      },
      {
        heading: 'Kill Chain, CSF et modèle en diamant',
        body: [
          "La Cyber Kill Chain de Lockheed Martin compte sept phases. Briser un seul maillon arrête l'attaque.",
          { stack: {
            title: 'La Cyber Kill Chain',
            items: [
              { badge: '1', name: 'Reconnaissance', does: 'Étudier la cible : personnes, systèmes, services exposés.' },
              { badge: '2', name: 'Armement (Weaponization)', does: 'Associer un exploit à une charge utile, par exemple un document malveillant.' },
              { badge: '3', name: 'Livraison (Delivery)', does: 'Envoyer l\'arme : e-mail d\'hameçonnage, lien malveillant, clé USB abandonnée.' },
              { badge: '4', name: 'Exploitation', does: 'Déclencher la vulnérabilité pour exécuter du code sur la cible.' },
              { badge: '5', name: 'Installation', does: 'Installer un logiciel malveillant (malware) ou une porte dérobée pour la persistance.' },
              { badge: '6', name: 'Commande et contrôle (Command and Control)', does: "Ouvrir un canal pour que l'attaquant pilote l'hôte compromis." },
              { badge: '7', name: 'Actions sur les objectifs (Actions on Objectives)', does: 'Faire ce pour quoi ils sont venus : voler, chiffrer ou détruire des données.' },
            ],
          } },
          'Le NIST CSF 2.0 (2024) organise tout un programme de sécurité en six fonctions.',
          { stack: {
            title: 'Fonctions du NIST CSF 2.0',
            items: [
              { badge: 'GV', name: 'Gouverner (Govern)', tag: 'Nouveau en 2.0', does: "Contexte organisationnel, stratégie de risque, politique et supervision de la chaîne d'approvisionnement ; chapeaute les cinq autres." },
              { badge: 'ID', name: 'Identifier (Identify)', does: "Comprendre les actifs, les risques et le contexte métier." },
              { badge: 'PR', name: 'Protéger (Protect)', does: 'Mesures de protection qui limitent ou contiennent un incident.' },
              { badge: 'DE', name: 'Détecter (Detect)', does: 'Repérer rapidement les événements de cybersécurité.' },
              { badge: 'RS', name: 'Répondre (Respond)', does: 'Agir sur un incident détecté.' },
              { badge: 'RC', name: 'Récupérer (Recover)', does: 'Restaurer les capacités et les services.' },
            ],
          } },
          "Le modèle en diamant relie quatre caractéristiques de chaque intrusion (adversaire, capacité, infrastructure et victime), ce qui aide les analystes à pivoter depuis un élément connu pour découvrir les autres.",
        ],
      },
      {
        heading: 'Pyramide de la douleur et partage de renseignement',
        body: [
          "La Pyramide de la douleur classe les types d'indicateurs selon la douleur infligée aux attaquants quand vous les bloquez. Visez des détections aussi haut que possible.",
          { stack: {
            title: 'La Pyramide de la douleur, du haut vers le bas',
            items: [
              { badge: '6', name: 'TTP', tag: 'Dur', does: 'Tactiques, techniques et procédures. Changer de comportement coûte cher : c\'est ce qui fait le plus mal.' },
              { badge: '5', name: 'Outils (Tools)', tag: 'Exigeant', does: "Force l'attaquant à trouver ou à construire un nouvel outillage." },
              { badge: '4', name: "Artefacts d'hôte et de réseau", tag: 'Agaçant', does: 'Clés de registre, chemins de fichiers, user agents, motifs d\'URI.' },
              { badge: '3', name: 'Noms de domaine', tag: 'Simple', does: 'Peu coûteux à enregistrer, mais demandent un certain effort à remplacer.' },
              { badge: '2', name: 'Adresses IP', tag: 'Facile', does: 'Triviales à faire tourner via des proxies et des hôtes cloud.' },
              { badge: '1', name: "Valeurs d'empreinte", tag: 'Trivial', does: "Changez un octet et l'empreinte change." },
            ],
          } },
          "STIX est un format standard pour décrire le renseignement sur les menaces, et TAXII est le transport pour l'échanger, de sorte que les outils peuvent partager les IoC automatiquement.",
        ],
      },
      {
        heading: 'Équipes violettes et OSINT',
        body: [
          "Une équipe violette, c'est l'équipe rouge et l'équipe bleue qui travaillent ensemble : attaquer, observer si la détection s'est déclenchée, régler, recommencer. Elle améliore la détection bien plus vite qu'un rapport livré des semaines plus tard.",
          "L'OSINT est le renseignement issu de sources publiquement disponibles : moteurs de recherche, réseaux sociaux, enregistrements DNS et journaux de transparence des certificats. Les attaquants l'utilisent pour la reconnaissance ; les défenseurs devraient donc savoir ce qu'il révèle sur eux.",
        ],
      },
    ],
    examples: [
      {
        title: 'Cartographier une mesure dans plusieurs référentiels',
        code: "Besoin : authentification multifacteur pour l'accès distant\n\nNIST CSF 2.0     PR.AA  (Identity Management, Authentication and Access Control)\nISO/IEC 27001    Annexe A 5.17 Informations d'authentification, 8.5 Authentification sécurisée\nCIS Controls v8  6.4 Exiger le MFA pour l'accès réseau distant\nPCI DSS v4.0     8.4.3 MFA pour l'accès réseau distant",
        explanation: "Une mesure bien documentée peut satisfaire plusieurs référentiels à la fois. Une telle cartographie évite aux équipes de construire quatre fois la même mesure pour quatre audits.",
      },
    ],
    cheatSheet: [
      ['Tactique vs technique ATT&CK', 'Objectif (pourquoi) vs méthode (comment)'],
      ['Accès initial (Initial Access)', 'Premier point d\'appui : hameçonnage, applications publiques, comptes valides'],
      ['Persistance (Persistence)', 'Survivre au redémarrage : tâches, clés Run, comptes'],
      ['Mouvement latéral (Lateral Movement)', 'Autres hôtes : RDP, SMB, pass-the-hash'],
      ['Kill Chain', 'Recon → Armement → Livraison → Exploitation → Installation → C2 → Actions'],
      ['NIST CSF 2.0', 'Gouverner, Identifier, Protéger, Détecter, Répondre, Récupérer'],
      ['Modèle en diamant', 'Adversaire, capacité, infrastructure, victime'],
      ['Pyramide de la douleur', 'Empreintes/IP faciles pour les attaquants ; TTP les plus durs'],
      ['STIX / TAXII', 'Format / transport du renseignement'],
      ['Équipe violette', 'Rouge + bleue qui règlent ensemble'],
      ['OSINT', 'Renseignement de sources publiques'],
    ],
    further_reading: [
      { title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
      { title: 'Référentiel de cybersécurité du NIST (NIST Cybersecurity Framework)', url: 'https://www.nist.gov/cyberframework' },
      { title: 'Cyber Kill Chain — Lockheed Martin', url: 'https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html' },
    ],
  },

  'cy-soc': {
    overview: [
      "Un centre des opérations de sécurité (security operations center) transforme un flot d'alertes en quelques décisions confiantes. Les analystes qui connaissent les événements de journal clés, savent lire un en-tête d'e-mail et comprennent ce qu'une recherche d'empreinte prouve — et ne prouve pas — sont ceux qui escaladent les bonnes choses.",
      "Cette leçon couvre les niveaux du SOC, les événements Windows Security que chaque analyste mémorise, Sysmon, l'authentification des e-mails, les bacs à sable (sandboxes) et les recherches d'empreintes, la qualité des alertes et la fatigue d'alerte.",
    ],
    learn: [
      {
        heading: 'Comment un SOC est organisé',
        body: [
          "Le niveau 1 trie les alertes : les valider, les enrichir de contexte et escalader les vraies. Le niveau 2 enquête en profondeur ; le niveau 3 chasse et gère les incidents majeurs. Des critères d'escalade clairs maintiennent le niveau 1 rapide et cohérent.",
          "Un vrai positif est une alerte déclenchée par une activité réellement malveillante ; un faux positif s'est déclenché sur une activité bénigne. Suivre les deux taux mesure la qualité de la détection. La fatigue d'alerte — des analystes submergés par le bruit qui manquent de vraies attaques — est le plus grand ennemi du SOC. Réglez les détections, supprimez l'activité connue comme bonne et automatisez l'enrichissement.",
        ],
      },
      {
        heading: 'Événements Windows à connaître par numéro',
        body: [
          "4624 est une ouverture de session réussie et 4625 une ouverture échouée ; le type d'ouverture de session vous dit comment (le type 10 est RemoteInteractive, c'est-à-dire RDP). 4672 signifie que des privilèges spéciaux ont été attribués à une nouvelle ouverture de session, ce qui signale un administrateur. 4720 signifie qu'un compte utilisateur a été créé, et un compte inattendu est un indicateur de persistance. 1102 signifie que le journal d'audit de sécurité a été effacé, un fort indicateur d'anti-forensique.",
          "Sysmon est un outil Microsoft gratuit qui journalise des détails bien plus riches que les réglages par défaut. Son Event ID 1 enregistre la création de processus avec la ligne de commande complète, ce qui est inestimable pour attraper du PowerShell malveillant et l'activité « living off the land ».",
        ],
      },
      {
        heading: "Analyse d'hameçonnage",
        body: [
          "Chaque serveur de messagerie qui traite un message ajoute un en-tête `Received` ; les lire de bas en haut retrace donc le chemin réellement emprunté par le message.",
          "SPF liste les serveurs autorisés à envoyer pour un domaine, DKIM signe le message pour rendre toute altération détectable, et DMARC vérifie que ces résultats s'alignent sur l'adresse From visible et indique aux destinataires quoi faire en cas d'échec (none, quarantine, reject).",
          "Un bac à sable est un environnement isolé où vous exécutez un fichier suspect et observez son comportement : fichiers déposés, clés de registre modifiées, appels réseau effectués. Une recherche d'empreinte sur un service comme VirusTotal vous dit si ce fichier exact est connu comme malveillant, mais changer un seul octet change l'empreinte, donc « aucun résultat » ne prouve pas grand-chose.",
        ],
      },
    ],
    examples: [
      {
        title: "Note d'alerte de niveau 1",
        code: "Alerte :   Voyage impossible - j.smith (Lisbonne 08:02, Singapour 08:40)\nVérifié :  IP de Singapour = nœud de sortie d'un VPN commercial ; aucune invite MFA journalisée\n           L'ordinateur portable de j.smith montre le Wi-Fi du bureau de Lisbonne à 08:40\nVerdict :  Probable vol de jeton (réutilisation de session sans MFA)\nAction :   Sessions révoquées, mot de passe réinitialisé, escaladé au niveau 2 (P2)\nTicket :   INC-48213",
        explanation: "Une bonne note consigne ce qui a été vérifié, le verdict et l'action, pour que l'analyste suivant puisse continuer sans refaire le travail.",
      },
    ],
    cheatSheet: [
      ['Niveau 1 / 2 / 3', 'Trier / enquêter / chasser et incidents majeurs'],
      ['4624 / 4625', 'Ouverture de session réussie / échouée (type 10 = RDP)'],
      ['4672', 'Privilèges spéciaux attribués'],
      ['4720', 'Compte utilisateur créé'],
      ['1102', 'Journal de sécurité effacé'],
      ['Sysmon ID 1', 'Création de processus avec ligne de commande'],
      ['En-têtes Received', 'À lire de bas en haut'],
      ['SPF / DKIM / DMARC', 'Expéditeurs autorisés / signature / alignement + politique'],
      ['Bac à sable', 'Exécuter en sécurité, observer le comportement'],
      ["Recherche d'empreinte", "Fichier exact connu comme mauvais ; l'absence ne prouve pas grand-chose"],
      ["Fatigue d'alerte", 'Régler, supprimer le connu-bon, automatiser'],
    ],
    further_reading: [
      { title: 'NIST SP 800-61 Rev. 2 : Guide de traitement des incidents de sécurité informatique', url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final' },
      { title: 'ID d\'événements de sécurité Windows à surveiller — Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor' },
      { title: 'SANS Internet Storm Center', url: 'https://isc.sans.edu/' },
    ],
  },

  'cy-web': {
    overview: [
      "Les applications web sont la porte d'entrée de la plupart des organisations et la voie d'accès la plus courante pour les attaquants. L'OWASP Top 10 est la référence commune de ce qui tourne mal, et l'essentiel se résume à faire confiance aux entrées ou à sauter une vérification d'autorisation.",
      "Cette leçon couvre le contrôle d'accès défaillant et l'IDOR, la SSRF, la traversée de chemin (path traversal), le XSS et les drapeaux de cookie, les pièges des JWT, l'injection de commandes, la mauvaise configuration, la désérialisation non sécurisée, la CSP et les outils utilisés pour les tester.",
    ],
    learn: [
      {
        heading: "Contrôle d'accès et IDOR",
        body: [
          "Le contrôle d'accès défaillant (Broken Access Control) est le numéro un de l'OWASP Top 10 (2021). L'exemple classique est l'IDOR (Insecure Direct Object Reference) : changer `/account?id=123` en `124` affiche le compte de quelqu'un d'autre parce que le serveur n'a jamais vérifié la propriété. Appliquez l'autorisation côté serveur à chaque requête, pour chaque objet.",
        ],
      },
      {
        heading: 'Faire faire des choses au serveur : SSRF, traversée, injection de commandes',
        body: [
          "La SSRF (server-side request forgery) fait envoyer au serveur des requêtes vers des cibles internes ou non prévues. Dans le cloud, le prix est le service de métadonnées d'instance à l'adresse `169.254.169.254`, qui peut distribuer des identifiants IAM. IMDSv2 sur AWS exige un jeton de session obtenu par une requête PUT, ce qui bloque la plupart des SSRF.",
          "La traversée de chemin utilise des séquences `../` (souvent encodées en URL) pour lire des fichiers hors du dossier prévu. Canonicalisez les chemins et vérifiez-les par rapport à une liste d'autorisation. L'injection de commandes fait exécuter au serveur des commandes du système d'exploitation via une entrée, par exemple un formulaire ping acceptant `8.8.8.8; cat /etc/passwd`.",
        ],
      },
      {
        heading: 'Attaquer les autres utilisateurs : XSS et sessions',
        body: [
          "Le XSS stocké enregistre un script malveillant sur le serveur pour qu'il s'exécute pour chaque visiteur ; le XSS réfléchi rebondit sur une seule requête ; le XSS DOM vit entièrement dans le JavaScript côté client. Une Content Security Policy restreint les sources depuis lesquelles une page peut charger des scripts, une solide couche de défense en profondeur.",
          "Les drapeaux de cookie comptent : HttpOnly empêche JavaScript de lire le cookie, Secure ne l'envoie qu'en HTTPS, et SameSite limite son envoi sur les requêtes cross-site. Avec les JWT, testez si le serveur accepte `alg: none` ou utilise une clé de signature faible et devinable. Vérifiez toujours les signatures avec un algorithme fixe et attendu.",
        ],
      },
      {
        heading: 'Mauvaise configuration, désérialisation et outillage',
        body: [
          "La mauvaise configuration de sécurité (Security Misconfiguration) couvre les réglages par défaut non sécurisés, les messages d'erreur verbeux, le stockage ouvert et les fonctionnalités inutiles ; durcissez avec des références de base (baselines) et une analyse de configuration automatisée. La désérialisation non sécurisée, transformer des données sérialisées non fiables en objets, peut mener à l'exécution de code ; la liste 2021 la regroupe sous Software and Data Integrity Failures.",
          "Burp Suite (l'édition Community est gratuite) est le proxy d'interception standard pour les tests web ; OWASP ZAP est une alternative entièrement gratuite. Ne vous entraînez que sur des labos et des applications que vous êtes autorisé à tester.",
        ],
      },
    ],
    examples: [
      {
        title: "Injection SQL et le correctif",
        code: "# Vulnérable : l'entrée est collée dans le texte de la requête\nq = \"SELECT * FROM users WHERE name = '\" + name + \"'\"\n# name = \"' OR '1'='1\"  ->  renvoie tous les utilisateurs\n\n# Corrigé : requête paramétrée ; l'entrée n'est jamais que des données\ncur.execute(\"SELECT * FROM users WHERE name = %s\", (name,))",
        explanation: "L'échappement et les listes de blocage sont fragiles. Les requêtes paramétrées séparent le code des données, de sorte qu'aucune entrée ne peut changer la structure de la requête.",
      },
    ],
    cheatSheet: [
      ['OWASP n° 1 (2021)', "Contrôle d'accès défaillant"],
      ['IDOR', "Changer un ID, voir les données d'autrui"],
      ['SSRF', "Le serveur récupère des URL choisies par l'attaquant ; 169.254.169.254"],
      ['IMDSv2', 'Jeton de session (PUT) qui bloque la plupart des SSRF'],
      ['Traversée de chemin', '../ (encodé) sort du dossier'],
      ['XSS stocké / réfléchi / DOM', 'Enregistré / par requête / JS côté client'],
      ['HttpOnly / Secure / SameSite', 'Pas d\'accès JS / HTTPS seul / limites cross-site'],
      ['Pièges JWT', 'alg none, clé de signature faible'],
      ['Injection de commandes', "L'entrée exécute des commandes du système"],
      ['CSP', 'Restreindre les sources de scripts ; défense en profondeur contre le XSS'],
      ['Burp Suite / ZAP', "Proxies d'interception"],
    ],
    further_reading: [
      { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
      { title: 'Série de fiches de synthèse OWASP (Cheat Sheet Series)', url: 'https://cheatsheetseries.owasp.org/' },
      { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
    ],
  },

  'cy-pentest': {
    overview: [
      "Un test d'intrusion (penetration test) est une simulation autorisée et cadrée d'une vraie attaque, qui se termine par un rapport aidant l'organisation à corriger ce qui a été trouvé. La méthode compte autant que les exploits : sans autorisation, c'est un crime, et sans rapport clair, c'est de l'argent gaspillé.",
      "Cette leçon couvre les règles d'engagement et les types de test, la reconnaissance et le scan nmap, l'exploitation avec Metasploit, l'élévation de privilèges, les attaques d'identifiants Windows, le cassage, le pivot et le rapport.",
    ],
    learn: [
      {
        heading: 'Avant le premier paquet',
        body: [
          "Une autorisation écrite et un périmètre convenu, les règles d'engagement, doivent exister avant tout test : ce qui est dans le périmètre, ce qui est hors limites, les fenêtres de test et les contacts d'urgence. Sans eux, tester peut être un crime.",
          "Dans un test en boîte noire, le testeur n'a aucune connaissance préalable de la cible ; boîte blanche signifie une connaissance complète (architecture, code source) ; boîte grise signifie une connaissance partielle, par exemple un compte utilisateur normal.",
        ],
      },
      {
        heading: 'Reconnaissance et scan',
        body: [
          "La reconnaissance passive recueille des informations sans toucher la cible : WHOIS, OSINT, transparence des certificats. La reconnaissance active interagit directement, comme le fait le scan de ports.",
          "`nmap -sS` lance un scan TCP SYN (« half-open ») : il envoie SYN, lit SYN-ACK (ouvert) ou RST (fermé) et ne termine jamais la poignée de main. `-sV` ajoute la détection de service et de version, `-O` détecte le système d'exploitation, et `-A` active ensemble la détection d'OS, la détection de version, les scripts et le traceroute.",
        ],
      },
      {
        heading: 'Exploitation et escalade',
        body: [
          "Metasploit est un référentiel d'exploitation composé de modules et de charges utiles pilotés depuis `msfconsole` ; Meterpreter est sa charge utile avancée en mémoire. L'élévation de privilèges obtient des permissions supérieures à celles de départ : verticale, d'utilisateur à administrateur ; horizontale, d'un utilisateur à un autre.",
          "Le pass-the-hash s'authentifie avec une empreinte NTLM au lieu du mot de passe ; atténuez-le avec LAPS, Credential Guard et un modèle d'administration en niveaux. Le Kerberoasting demande des tickets de service pour des comptes dotés de SPN et les casse hors ligne ; des mots de passe de comptes de service longs et aléatoires ou des comptes de service gérés de groupe (gMSA) le défont. Hashcat (ou John the Ripper) casse les empreintes hors ligne avec l'accélération GPU, et des empreintes fortes et lentes y résistent.",
          "Le pivot utilise un hôte compromis pour atteindre des réseaux qui n'étaient pas directement accessibles, via des tunnels SSH, des proxies SOCKS ou des outils comme chisel.",
        ],
      },
      {
        heading: 'Rapport',
        body: [
          "Le rapport commence par une synthèse pour la direction en termes métier (ce qu'un attaquant pourrait accomplir et avec quelle urgence agir), suivie des constats avec leur gravité, leurs preuves et des étapes de remédiation précises. Le rapport est le produit pour lequel le client paie réellement.",
        ],
      },
    ],
    examples: [
      {
        title: "Un premier scan typique d'une cible autorisée",
        code: code(
          'nmap -sS -p- --min-rate 1000 -oA full 10.10.10.5   # tous les ports TCP, half-open',
          'nmap -sV -sC -p 22,80,445 -oA services 10.10.10.5  # versions + scripts par défaut',
        ),
        explanation: "Trouvez d'abord tous les ports ouverts, puis ne prenez l'empreinte que de ceux-là. `-oA` enregistre les résultats dans tous les formats pour le rapport.",
      },
    ],
    cheatSheet: [
      ["Règles d'engagement", "Autorisation écrite + périmètre d'abord"],
      ['Boîte noire / grise / blanche', 'Aucune / partielle / complète connaissance'],
      ['Recon passive vs active', 'OSINT, WHOIS vs scan'],
      ['nmap -sS', 'Scan SYN half-open'],
      ['-sV / -O / -A', 'Versions / OS / tout'],
      ['Metasploit', "Référentiel d'exploitation ; charge utile Meterpreter"],
      ['Escalade verticale vs horizontale', 'Utilisateur → administrateur vs utilisateur → utilisateur'],
      ['Pass-the-hash', 'Empreinte NTLM comme identifiant ; LAPS, Credential Guard'],
      ['Kerberoasting', 'Casser les tickets de service SPN ; gMSA'],
      ['Hashcat / John', 'Cassage GPU hors ligne'],
      ['Pivot', 'Tunnel via un hôte compromis'],
      ['Première page du rapport', 'Synthèse pour la direction en termes métier'],
    ],
    further_reading: [
      { title: "NIST SP 800-115 : Guide technique des tests et de l'évaluation de la sécurité de l'information", url: 'https://csrc.nist.gov/pubs/sp/800/115/final' },
      { title: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/' },
      { title: 'Documentation Kali Linux', url: 'https://www.kali.org/docs/' },
    ],
  },

  'cy-detection': {
    overview: [
      "L'ingénierie de la détection, c'est écrire, tester et maintenir les règles qui transforment les journaux en alertes. Bien faite, c'est l'ingénierie logicielle appliquée au SOC : versionnée, testée et mesurée par rapport aux vraies techniques des attaquants.",
      "Cette leçon couvre les règles Sigma, YARA et Snort/Suricata, la détection par signature versus par anomalie, la couverture ATT&CK, la détection comme code, les comportements à forte valeur à détecter et la validation que les détections se déclenchent.",
    ],
    learn: [
      {
        heading: 'Langages de règles',
        body: [
          "Sigma est un format générique, agnostique du SIEM, pour les détections dans les journaux : écrivez la logique une fois en YAML, puis convertissez-la en requêtes Splunk, Elastic ou Microsoft Sentinel. Les règles YARA identifient les fichiers de logiciels malveillants avec des chaînes et des conditions, et sont utilisées par les scanners et les bacs à sable. Snort et Suricata sont des moteurs IDS/IPS réseau open source qui font correspondre des règles de signature au trafic.",
          "La détection par signature fait correspondre des motifs connus comme mauvais : précise, mais aveugle aux attaques nouvelles. La détection par anomalie signale les écarts par rapport à une référence de base : elle attrape la nouveauté, mais elle est plus bruyante.",
        ],
      },
      {
        heading: 'Couverture et discipline',
        body: [
          "Cartographier chaque détection sur les techniques ATT&CK montre où vous avez une couverture et où vous êtes aveugle ; une carte thermique des techniques rend les trous évidents. La détection comme code stocke les règles dans git, les teste, les relit comme du code et les déploie via la CI.",
          "Validez qu'une détection fonctionne en émulant la technique en sécurité, par exemple avec Atomic Red Team, et en confirmant que l'alerte se déclenche. Faites-le d'abord dans un labo ou un environnement contrôlé.",
        ],
      },
      {
        heading: 'Comportements qui valent la peine d\'être détectés',
        body: [
          "L'abus de PowerShell montre souvent des commandes encodées (`-enc`) et des download cradles ; activez Script Block Logging (Event ID 4104) pour voir le script décodé. « Living off the land » signifie abuser d'outils intégrés comme `certutil` ou `rundll32` (LOLBins). Ils sont difficiles à bloquer : détectez donc les paires de processus parent/enfant et les arguments inhabituels.",
          "Le beaconing, c'est un logiciel malveillant qui rappelle son C2 à intervalles réguliers, détectable par une régularité de timing et de taille de requêtes. Le tunnelling DNS cache des données ou du C2 dans des requêtes DNS ; cherchez des sous-domaines longs à forte entropie et des volumes de requêtes inhabituellement élevés vers un seul domaine.",
        ],
      },
    ],
    examples: [
      {
        title: 'Une règle Sigma pour PowerShell encodé',
        code: code(
          'title: Ligne de commande PowerShell encodée',
          'logsource:',
          '  category: process_creation',
          '  product: windows',
          'detection:',
          '  selection:',
          '    Image|endswith: \\powershell.exe',
          '    CommandLine|contains:',
          '      - " -enc "',
          '      - " -EncodedCommand "',
          '  condition: selection',
          'level: medium',
          'tags:',
          '  - attack.execution',
          '  - attack.t1059.001',
        ),
        explanation: "Écrite une fois, convertie avec la CLI Sigma dans le langage de requête du SIEM que vous exploitez, et étiquetée vers ATT&CK pour la cartographie de couverture.",
      },
      {
        title: 'Une règle YARA minimale',
        code: code(
          'rule Suspicious_Downloader {',
          '  strings:',
          '    $a = "certutil -urlcache -split -f" nocase',
          '    $b = "FromBase64String" nocase',
          '  condition:',
          '    any of them',
          '}',
        ),
        explanation: 'Des chaînes plus une condition ; les vraies règles ajoutent des chaînes plus précises et des vérifications de type de fichier pour éviter les faux positifs.',
      },
    ],
    cheatSheet: [
      ['Sigma', 'Règles de journaux agnostiques du SIEM (YAML)'],
      ['YARA', 'Règles de motifs pour fichiers malveillants'],
      ['Snort / Suricata', 'Signatures IDS/IPS réseau'],
      ['Signature vs anomalie', 'Connu-mauvais (précise) vs écart (plus bruyante)'],
      ['Cartographie ATT&CK', 'Mesurer la couverture, trouver les trous'],
      ['Détection comme code', 'Git, tests, relecture, CI'],
      ['Événement 4104', 'PowerShell Script Block Logging'],
      ['LOLBins', 'certutil, rundll32 : surveiller parents et arguments'],
      ['Beaconing', 'Rappels C2 réguliers : timing et taille'],
      ['Tunnelling DNS', 'Sous-domaines longs à forte entropie'],
      ['Atomic Red Team', 'Émuler une technique pour tester une détection'],
    ],
    further_reading: [
      { title: 'Sigma — Format de signature générique pour les systèmes SIEM', url: 'https://github.com/SigmaHQ/sigma' },
      { title: 'Règles de détection Elastic', url: 'https://github.com/elastic/detection-rules' },
      { title: 'MITRE ATT&CK — Techniques Enterprise', url: 'https://attack.mitre.org/techniques/enterprise/' },
    ],
  },

  'cy-ir-forensics': {
    overview: [
      "Quand la prévention échoue, la qualité de la réponse décide de l'ampleur des dégâts. Une bonne réponse aux incidents arrête la propagation, préserve les preuves nécessaires pour comprendre ce qui s'est passé et communique sans mettre la puce à l'oreille de l'attaquant.",
      "Cette leçon couvre les preuves volatiles et les images mémoire, l'imagerie forensique et les bloqueurs d'écriture, les obligations de conservation légale, les chronologies et les artefacts Windows clés, le confinement versus l'éradication, la communication hors bande, les playbooks, la notification et les leçons apprises.",
    ],
    learn: [
      {
        heading: 'Préserver les preuves',
        body: [
          "Prenez une image mémoire avant d'éteindre un système : la RAM contient les processus en cours, les connexions réseau, les clés de chiffrement et les logiciels malveillants sans fichier qui disparaissent à l'extinction. Capturez-la avec des outils comme WinPmem (Windows) ou LiME (Linux) et analysez-la avec Volatility.",
          "Une image forensique est une copie bit à bit de tout le disque, y compris les fichiers supprimés et l'espace non alloué, contrairement à une copie de fichiers ordinaire. Calculez l'empreinte de la source et de l'image avant et après l'acquisition pour prouver l'intégrité, et utilisez un bloqueur d'écriture pour empêcher toute modification du support de preuve.",
          "Une obligation de conservation légale (legal hold) ordonne à l'organisation de préserver les données pertinentes de la suppression, en passant outre les calendriers de conservation normaux.",
        ],
      },
      {
        heading: 'Analyse',
        body: [
          "L'analyse chronologique ordonne les artefacts par date pour reconstruire ce que l'attaquant a fait ; des outils comme Plaso construisent des « super-chronologies » à partir de dizaines de sources à la fois.",
          "Sous Windows, les fichiers Prefetch, avec Amcache et ShimCache, montrent quels programmes se sont exécutés et quand, même après que l'attaquant a supprimé l'exécutable.",
        ],
      },
      {
        heading: 'Mener la réponse',
        body: [
          "Le confinement arrête la propagation (isoler les hôtes, désactiver les comptes, bloquer le C2) ; l'éradication retire la cause (logiciel malveillant, persistance, vulnérabilité exploitée). Puis récupérez, et surveillez de près toute réinfection.",
          "Pendant un incident majeur, communiquez hors bande : l'attaquant lit peut-être les e-mails et les discussions habituels. Utilisez un canal séparé convenu à l'avance. Un playbook est une procédure prédéfinie, étape par étape, pour un type d'incident, comme l'hameçonnage, un rançongiciel ou un compte compromis, pour que personne n'improvise sous pression.",
          "La direction décide, avec un conseil juridique, s'il faut notifier les régulateurs et les clients, et quand, selon les lois et contrats applicables. Les délais varient : le RGPD exige 72 heures pour le régulateur, et les entreprises américaines cotées doivent divulguer les incidents importants à la SEC dans les quatre jours ouvrés suivant la détermination de leur importance.",
          "Terminez par une revue des leçons apprises sans blâme, puis mettez à jour les playbooks et les détections.",
        ],
      },
    ],
    examples: [
      {
        title: 'Ordre de volatilité en pratique',
        code: "1. Registres CPU, cache          (disparus en nanosecondes - rarement capturés)\n2. Mémoire, connexions réseau    (winpmem / netstat -ano)\n3. Processus en cours            (arbre de processus EDR)\n4. Disque                        (image forensique via bloqueur d'écriture)\n5. Journaux distants             (SIEM, pare-feu)\n6. Sauvegardes et archives",
        explanation: "Collectez d'abord les preuves les plus volatiles. Débrancher avant de capturer la mémoire détruit le logiciel malveillant en cours d'exécution, les clés et l'état du réseau.",
      },
    ],
    cheatSheet: [
      ["Image mémoire d'abord", 'RAM : processus, connexions, clés, logiciel malveillant sans fichier'],
      ['WinPmem / LiME / Volatility', 'Capturer la RAM Windows / Linux / analyser'],
      ['Image forensique', "Bit à bit, espace supprimé inclus ; en calculer l'empreinte"],
      ["Bloqueur d'écriture", 'Aucune modification du support de preuve'],
      ['Conservation légale', 'Préserver les données ; passe outre la conservation'],
      ['Chronologie (Plaso)', 'Reconstruire les actions par date'],
      ['Prefetch / Amcache / ShimCache', "Ce qui s'est exécuté sous Windows, et quand"],
      ['Confinement vs éradication', 'Arrêter la propagation vs retirer la cause'],
      ['Communication hors bande', "L'attaquant peut lire e-mails et discussions"],
      ['Notification', 'Direction + juridique ; RGPD 72 h, SEC 4 jours ouvrés'],
      ['Leçons apprises', 'Sans blâme ; mettre à jour playbooks et détections'],
    ],
    further_reading: [
      { title: 'NIST SP 800-61 Rev. 2 : Guide de traitement des incidents de sécurité informatique', url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final' },
      { title: "NIST SP 800-86 : Guide d'intégration des techniques forensiques à la réponse aux incidents", url: 'https://csrc.nist.gov/pubs/sp/800/86/final' },
      { title: 'Volatility Foundation — analyse forensique de la mémoire', url: 'https://www.volatilityfoundation.org/' },
    ],
  },

  'cy-ad-cloud-attacks': {
    overview: [
      "Active Directory et les fournisseurs d'identité cloud sont les endroits où un seul compte compromis peut devenir le contrôle de tout. Les attaquants ont rarement besoin d'exploits exotiques : ils suivent les chemins de permissions et volent des jetons.",
      "Cette leçon couvre les chemins d'attaque BloodHound, les Golden Tickets et DCSync, LAPS et le modèle d'administration en niveaux, la fatigue MFA et l'hameçonnage adversary-in-the-middle, et les attaques d'identité cloud, des clés divulguées au vol de jeton.",
    ],
    learn: [
      {
        heading: "Chemins d'attaque Active Directory",
        body: [
          "BloodHound cartographie les relations Active Directory (appartenances aux groupes, sessions, ACL) pour montrer les chemins d'attaque de n'importe quel compte vers les comptes privilégiés. Les défenseurs l'utilisent aussi, pour trouver et supprimer d'abord les chemins les plus risqués.",
          "Un Golden Ticket est un ticket d'octroi de tickets Kerberos forgé avec l'empreinte du compte KRBTGT, qui donne un accès à tout le domaine. Remédiez en réinitialisant le mot de passe KRBTGT deux fois, car le mot de passe précédent reste valide. DCSync usurpe un contrôleur de domaine pour demander des empreintes de mots de passe via la réplication ; il faut des droits de réplication, surveillez donc l'Event ID 4662 pour les GUID de réplication provenant de comptes non-DC.",
        ],
      },
      {
        heading: 'Durcir AD',
        body: [
          "Des mots de passe d'administrateur local partagés permettent à une machine compromise de toutes les déverrouiller. Windows LAPS donne à chaque appareil un mot de passe d'administrateur local unique et rotatif.",
          "Le modèle d'administration en niveaux sépare les comptes d'administration des contrôleurs de domaine, des serveurs et des postes de travail, de sorte que des identifiants volés sur un ordinateur portable ne peuvent jamais exposer un administrateur de domaine.",
        ],
      },
      {
        heading: 'Déjouer le MFA',
        body: [
          "La fatigue MFA (push bombing) inonde de demandes push jusqu'à ce qu'un utilisateur fatigué en approuve une ; la correspondance de nombre et le MFA résistant à l'hameçonnage l'arrêtent. Les kits d'hameçonnage adversary-in-the-middle comme Evilginx servent de proxy à la vraie page de connexion et volent le cookie de session après que l'utilisateur a terminé le MFA. FIDO2 et les clés d'accès (passkeys) y résistent parce que l'identifiant est lié au domaine authentique.",
        ],
      },
      {
        heading: "Attaques d'identité cloud",
        body: [
          "L'accès initial cloud courant vient de clés d'accès divulguées (souvent dans des dépôts de code) et d'un stockage public mal configuré : analysez les dépôts à la recherche de secrets et bloquez les buckets publics par défaut. Un octroi de consentement OAuth illicite trompe un utilisateur pour lui faire approuver l'accès d'une application malveillante à ses données ; restreignez le consentement utilisateur et relisez régulièrement les permissions des applications.",
          "Le plan de contrôle cloud (la couche IAM et API) est critique, car qui le contrôle contrôle chaque ressource. Protégez les comptes root et administrateur global par un MFA fort, des alertes et des procédures break-glass. Le vol de jeton dérobe des jetons de session ou d'actualisation pour agir en tant qu'utilisateur sans le mot de passe ni le MFA ; des durées de vie de jeton courtes, la liaison de jeton et l'accès conditionnel le limitent.",
        ],
      },
    ],
    examples: [
      {
        title: 'Repérer le Kerberoasting',
        code: "Événement 4769 (ticket de service Kerberos demandé)\n  Compte :        jdoe\n  Service :       MSSQLSvc/sql01.corp.local:1433\n  Chiffr. ticket : 0x17 (RC4-HMAC)\n  ...répété pour 46 comptes de service différents en 2 minutes",
        explanation: "Un utilisateur qui demande des tickets RC4 pour des dizaines de SPN est un motif classique de Kerberoasting : les tickets sont cassés hors ligne. Défendez-vous avec de longs mots de passe gMSA et un chiffrement AES uniquement.",
      },
    ],
    cheatSheet: [
      ['BloodHound', "Graphe des chemins d'attaque AD (attaque et défense)"],
      ['Golden Ticket', "TGT forgé depuis l'empreinte KRBTGT ; réinitialiser KRBTGT deux fois"],
      ['DCSync', 'Réplication pour voler les empreintes ; surveiller 4662'],
      ['Windows LAPS', "Mots de passe d'administrateur local uniques et rotatifs"],
      ['Administration en niveaux', 'Administrateurs DC / serveur / poste séparés'],
      ['Fatigue MFA', 'Push bombing ; correspondance de nombre'],
      ['AiTM (Evilginx)', 'Vole le cookie de session ; FIDO2 résiste'],
      ['Clés divulguées / buckets publics', "Premier accès initial cloud"],
      ['Octroi de consentement illicite', 'Application OAuth malveillante ; restreindre le consentement'],
      ['Plan de contrôle', 'La couche IAM/API contrôle tout'],
      ['Vol de jeton', 'Durées courtes, liaison, accès conditionnel'],
    ],
    further_reading: [
      { title: 'Documentation BloodHound', url: 'https://bloodhound.readthedocs.io/' },
      { title: 'HackTricks — Méthodologie Active Directory', url: 'https://book.hacktricks.xyz/windows-hardening/active-directory-methodology' },
      { title: "Vue d'ensemble de l'accès conditionnel Microsoft Entra", url: 'https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview' },
    ],
  },
  "cy-threat-intel": {
    "cheatSheet": [
      [
        "Stratégique / opérationnel / tactique",
        "Dirigeants / campagnes / TTP et IoC"
      ],
      [
        "Cycle de vie",
        "Orientation, collecte, traitement, analyse, diffusion, retour"
      ],
      [
        "CISA KEV",
        "Exploitées connues : corriger d'abord"
      ],
      [
        "EPSS",
        "Probabilité d'exploitation prochaine"
      ],
      [
        "Attribution",
        "Qui : difficile, moins actionnable que les TTP"
      ],
      [
        "TLP",
        "RED, AMBER, GREEN, CLEAR"
      ],
      [
        "Hypothèse",
        "Énoncé testable sur le comportement attaquant"
      ],
      [
        "Stack counting",
        "Valeurs rares dans le parc"
      ],
      [
        "Produit de la chasse",
        "Une détection nouvelle ou meilleure"
      ],
      [
        "Honeytokens",
        "Identifiants leurres : alertes haute fidélité"
      ]
    ],
    "examples": [
      {
        "code": "Pyramide de la douleur\nValeurs de hachage  d41d8cd9...        trivial à changer pour l'attaquant\nAdresses IP         185.220.101.4      facile\nNoms de domaine     upd-check[.]net    simple\nArtefacts           clé Run 'Updater'  agaçant\nOutils              Cobalt Strike      difficile\nTTP                 T1003.001 LSASS    dur - force une nouvelle méthode",
        "explanation": "Bloquer un hachage coûte à l'attaquant une recompilation ; détecter l'accès à la mémoire LSASS lui coûte sa méthode. Priorisez le renseignement que vous pouvez transformer en détections comportementales.",
        "title": "De l'IOC au TTP"
      }
    ],
    "further_reading": [
      {
        "title": "CISA Known Exploited Vulnerabilities Catalog",
        "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
      },
      {
        "title": "FIRST — Exploit Prediction Scoring System (EPSS)",
        "url": "https://www.first.org/epss/"
      },
      {
        "title": "FIRST — Traffic Light Protocol",
        "url": "https://www.first.org/tlp/"
      }
    ],
    "learn": [
      {
        "body": [
          "Le renseignement sur les menaces existe à trois niveaux, de la salle du conseil à la console du SOC.",
          {
            "stack": {
              "items": [
                {
                  "badge": "S",
                  "does": "Tendances et risques à long terme pour les décideurs.",
                  "name": "Stratégique",
                  "tag": "Dirigeants"
                },
                {
                  "badge": "O",
                  "does": "Campagnes précises entre les deux : qui, quoi et quand.",
                  "name": "Opérationnel",
                  "tag": "Planificateurs"
                },
                {
                  "badge": "T",
                  "does": "TTP et IoC à détecter et bloquer.",
                  "name": "Tactique",
                  "tag": "Défenseurs"
                }
              ],
              "title": "Niveaux de renseignement"
            }
          },
          "Le cycle de vie du renseignement part des questions auxquelles votre organisation doit répondre, pas des flux que vous pouvez acheter.",
          {
            "stack": {
              "items": [
                {
                  "badge": "1",
                  "does": "Fixer les besoins : quelles décisions ce renseignement doit-il soutenir ?",
                  "name": "Orientation"
                },
                {
                  "badge": "2",
                  "does": "Recueillir les données des flux, journaux, OSINT et partenaires.",
                  "name": "Collecte"
                },
                {
                  "badge": "3",
                  "does": "Normaliser, traduire et dédupliquer les données brutes.",
                  "name": "Traitement"
                },
                {
                  "badge": "4",
                  "does": "Transformer les données en jugements qui répondent aux besoins.",
                  "name": "Analyse"
                },
                {
                  "badge": "5",
                  "does": "Le livrer au bon public sous une forme utilisable.",
                  "name": "Diffusion"
                },
                {
                  "badge": "6",
                  "does": "Demander aux consommateurs ce qui a aidé, et affiner le cycle suivant.",
                  "name": "Retour"
                }
              ],
              "title": "Le cycle de vie du renseignement"
            }
          }
        ],
        "heading": "Niveaux et cycle de vie du renseignement"
      },
      {
        "body": [
          "Le catalogue Known Exploited Vulnerabilities (KEV) de la CISA liste les vulnérabilités confirmées comme exploitées dans la nature ; corrigez celles-là d'abord (les agences fédérales américaines ont des délais obligatoires). EPSS, de FIRST, estime la probabilité qu'une vulnérabilité soit exploitée bientôt. Combinez KEV, EPSS, CVSS et le contexte de vos actifs plutôt que de trier par CVSS seul.",
          "L'attribution — identifier qui est derrière une attaque — est difficile et souvent moins utile à un défenseur que de connaître les TTP, qui sont ce que vous pouvez réellement détecter."
        ],
        "heading": "Prioriser quoi corriger"
      },
      {
        "body": [
          "Le Traffic Light Protocol étiquette l'ampleur de partage autorisée du renseignement : TLP:RED (destinataires nommés uniquement), AMBER, GREEN et TLP:CLEAR (public).",
          "Une chasse part d'une hypothèse testable sur le comportement de l'attaquant dans votre environnement, par exemple « les attaquants utilisent les tâches planifiées pour la persistance sur les serveurs ». Le stack counting compte les occurrences d'une valeur dans le parc pour faire ressortir les valeurs rares : un autorun sur 3 hôtes sur 5 000 se voit immédiatement.",
          "Une chasse réussie devrait produire une détection automatisée nouvelle ou améliorée. Les chasses qui ne trouvent rien documentent quand même la couverture."
        ],
        "heading": "Partage et chasse"
      },
      {
        "body": [
          "L'avantage clé de la technologie de déception (deception), ce sont des alertes à très haute fidélité, parce que les utilisateurs légitimes ne touchent jamais aux leurres. Les honeytokens, comme de faux identifiants plantés en mémoire ou dans des fichiers, attrapent les attaquants pendant le déplacement latéral."
        ],
        "heading": "Déception"
      },
      {
        "body": [
          "Partez d'un rapport réel : le renseignement dit qu'un affilié ransomware exploite des appliances VPN exposées sur Internet, et liste les adresses IP et user-agents de ses scans. Le rapport seul ne change rien — c'est la chasse qui le transforme en défense.",
          "Formulez une hypothèse testable : « Si l'affilié nous a sondés, les journaux de notre passerelle VPN montreront des tentatives d'authentification depuis ces adresses sur les 30 derniers jours. » Cherchez dans les journaux et vérifiez si une tentative a réussi — un sondage est du bruit, une connexion réussie est un incident.",
          "Quoi que vous trouviez, fermez la boucle. Un résultat positif devient confinement, adresse bloquée et nouvelle détection du motif de scan. Aucun résultat produit quand même quelque chose : une détection qui surveille désormais le motif, et une note que la couverture existe. C'est la différence entre collecter du renseignement et l'utiliser."
        ],
        "heading": "Une chasse travaillée : du renseignement à la détection"
      }
    ],
    "overview": [
      "Le renseignement sur les menaces n'est utile que s'il change ce que font les défenseurs : quelle vulnérabilité corriger d'abord, quel comportement traquer, quelle détection écrire. La chasse (hunting) ferme la boucle en testant le renseignement contre votre propre environnement.",
      "Cette leçon couvre les niveaux de renseignement et son cycle de vie, la priorisation des vulnérabilités avec KEV et EPSS, l'attribution, les règles de partage (TLP), les hypothèses et techniques de chasse, et la déception (deception)."
    ]
  },
  "cy-detection-labs": {
    "cheatSheet": [
      [
        "T1110 credential stuffing",
        "Rafale de 401, nombreux utilisateurs, une source"
      ],
      [
        "T1595 énumération",
        "Pic de 404, nombreux chemins distincts"
      ],
      [
        "T1552.005 SSRF",
        "url= vers 169.254.169.254"
      ],
      [
        "T1083 traversal",
        "Décoder d'abord ; surveiller %252e double encodage"
      ],
      [
        "Volumétrique contre slowloris",
        "RPS élevé contre concurrence qui ne finit jamais"
      ],
      [
        "connflood",
        "Connexions ≈ requêtes"
      ],
      [
        "Rapid reset",
        "CVE-2023-44487 : ouverts ≫ terminés"
      ],
      [
        "NTP monlist",
        "~556x, port source UDP 123"
      ],
      [
        "Réflexion memcached",
        "10 000x+, UDP 11211"
      ],
      [
        "T1036 déguisement",
        "Extension double ou incohérente"
      ],
      [
        "T1547.001 / T1053.005",
        "Clé Run (Sysmon 12/13) / tâche (4698)"
      ],
      [
        "T1071 beacon",
        "Périodicité, pas volume"
      ],
      [
        "events.jsonl",
        "Vérité terrain pour noter les détections"
      ]
    ],
    "examples": [
      {
        "code": "rule: encoded_powershell\ntest:\n  given:  process.command_line = \"powershell.exe -nop -enc SQBFAFgA\"\n  expect: alert\n  given:  process.command_line = \"powershell.exe -File backup.ps1\"\n  expect: no_alert",
        "explanation": "Chaque règle est livrée avec un échantillon malveillant et un échantillon bénin : un changement qui casse la détection ou inonde les analystes de faux positifs échoue en CI, pas en production.",
        "title": "Un test de détection en code"
      }
    ],
    "further_reading": [
      {
        "title": "DetectionLab — Chris Long",
        "url": "https://github.com/clong/DetectionLab"
      },
      {
        "title": "Atomic Red Team",
        "url": "https://github.com/redcanaryco/atomic-red-team"
      },
      {
        "title": "Splunk Attack Range",
        "url": "https://github.com/splunk/attack_range"
      }
    ],
    "learn": [
      {
        "body": [
          "Le credential stuffing (T1110) se voit comme une rafale de réponses 401 pour de nombreux noms d'utilisateur distincts depuis une source contre `/login`. L'énumération et le directory busting (T1595) se voient comme un pic de 404 sur de nombreux chemins distincts depuis une source, avec quelques 200 révélant du vrai contenu ; les accès à `/.git`, `/.env` ou aux chemins d'administration méritent l'attention.",
          "L'exercice SSRF vise un paramètre `url=` vers `169.254.169.254`, le point de terminaison des métadonnées d'instance cloud, où la SSRF peut divulguer des identifiants IAM (T1552.005). Un niveau web ne devrait jamais récupérer des URL arbitraires fournies par l'utilisateur. Pour le path traversal (T1083), une valeur `file=` comme `..%2f..%2fetc/passwd` enseigne la règle de correspondance : décodez une fois avant de comparer, et surveillez le double encodage (`%252e`) qu'un seul décodage laisse en `%2e`."
        ],
        "heading": "Traces d'attaques web"
      },
      {
        "body": [
          "Chez la victime, un flood volumétrique montre beaucoup de requêtes par seconde sur des connexions réutilisées ; slowloris montre la concurrence qui grimpe pendant que les requêtes ne se terminent jamais. Un flood de connexions ouvre un socket neuf par requête (connexions ≈ requêtes), tandis qu'un flood volumétrique réutilise les connexions keep-alive (requêtes très supérieures aux connexions).",
          "Le vecteur rapid-reset modélise CVE-2023-44487 : les flux initiés dépassent largement les flux terminés, et les connexions s'ouvrent puis avortent ou se réinitialisent presque immédiatement.",
          "Le lab d'amplification mesure le facteur d'amplification de chaque protocole sans attaquer personne, parce qu'il ne falsifie jamais une IP source : les grosses réponses reviennent à l'expéditeur. NTP `monlist` amplifie environ 556x, en répondant depuis le port source UDP 123 ; memcached sur UDP 11211 est bien plus haut (la CISA liste 10 000x à 51 000x), ce qui explique pourquoi des serveurs memcached exposés étaient derrière des floods records."
        ],
        "heading": "DDoS et amplification"
      },
      {
        "body": [
          "Le leurre se déguise (T1036) avec une extension double ou incohérente : le nom prétend `.pdf` ou `.txt`, mais le vrai type est exécutable. Corréléz la Mark of the Web (Zone.Identifier) du fichier téléchargé avec son exécution ultérieure.",
          "L'étape de persistance écrit une clé Run, attrapée par les Event ID Sysmon 12 et 13 (clé et valeur de registre définies) sur `...\\CurrentVersion\\Run` ou par un diff Autoruns (T1547.001), et simule une tâche planifiée, attrapée par l'Event ID Security 4698 ou `schtasks.exe` dans la télémétrie de processus (T1053.005). Son beacon C2 (T1071) se trouve par la périodicité, pas le volume : de petits check-ins répétés vers une destination à intervalle presque constant."
        ],
        "heading": "La chaîne du leurre carte-cadeau"
      },
      {
        "body": [
          "Chaque lab écrit un fichier `events.jsonl` : une chronologie de vérité terrain de ce que la simulation a exactement fait. Lancez un exercice, capturez-le avec Sysmon, un EDR ou Wireshark, puis comparez vos alertes au corrigé. Tout ce qui est dans le corrigé et que vous n'avez pas attrapé est votre prochaine détection à écrire."
        ],
        "heading": "Notez-vous avec le corrigé"
      }
    ],
    "overview": [
      "Lire sur les détections ne mène que jusqu'à un certain point. Les simulations CyberSecurity_Lab génèrent de vraies traces d'attaque en sécurité : vous pouvez lancer un exercice, le capturer avec vos propres outils et vérifier ce que vous avez réellement attrapé.",
      "Cette leçon parcourt les quatre labs (attaques web, DDoS, amplification et la chaîne du leurre carte-cadeau), l'apparence de chaque attaque dans la télémétrie, et comment utiliser le corrigé de chaque lab pour noter vos détections."
    ]
  },
  "cy-threat-actors": {
    "cheatSheet": [
      [
        "APT",
        "Dotée de ressources, patiente, ciblée (souvent État-nation)"
      ],
      [
        "Hacktiviste",
        "Cause politique, veut de la publicité"
      ],
      [
        "Types d'initiés",
        "Malveillant, négligent, compromis"
      ],
      [
        "TTP",
        "Tactiques, techniques, procédures"
      ],
      [
        "Whaling",
        "Spear phishing visant les dirigeants"
      ],
      [
        "Vishing / smishing",
        "Phishing vocal / par SMS"
      ],
      [
        "BEC",
        "Fraude e-mail de dirigeant, en général sans malware"
      ],
      [
        "Prétexte",
        "Scénario inventé pour extraire de l'info"
      ],
      [
        "Appâtage",
        "Leurre tentant : clé USB, faux téléchargement"
      ],
      [
        "Tailgating",
        "Suivre quelqu'un à travers une porte sécurisée"
      ],
      [
        "Watering hole",
        "Compromettre les sites que la cible visite"
      ],
      [
        "Typosquatting",
        "Domaines sosies pour le phishing"
      ]
    ],
    "examples": [
      {
        "code": "Type d'acteur      Motif           Cible typique         Pertinence pour un hôpital régional\n-----------------  --------------  --------------------  -----------------------------------\nÉquipe ransomware  Argent          Quiconque paiera     Élevée\nÉtat-nation        Espionnage      Recherche, gouv.      Moyenne (données d'essais cliniques)\nHacktiviste        Idéologie       Sites publics         Faible-moyenne\nInitié             Argent/grief    Son employeur         Moyenne",
        "explanation": "La modélisation des menaces commence par qui risque de venir pour vous et pourquoi ; c'est cela, pas les gros titres, qui décide où va le budget.",
        "title": "Profiler un acteur pour votre organisation"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK — Groups",
        "url": "https://attack.mitre.org/groups/"
      },
      {
        "title": "The DFIR Report",
        "url": "https://thedfirreport.com/"
      },
      {
        "title": "CISA — Acteurs cyber d'État-nation",
        "url": "https://www.cisa.gov/topics/cyber-threats-and-advisories/nation-state-cyber-actors"
      }
    ],
    "learn": [
      {
        "body": [
          "Les menaces persistantes avancées (APT), en général soutenues par un État-nation, sont dotées de ressources, patientes et ciblées : elles séjournent des mois dans les réseaux pour l'espionnage ou le sabotage. Les attaquants opportunistes arrosent ransomware et phishing largement, en optimisant le volume plutôt qu'une victime précise.",
          "Les hacktivistes agissent pour des causes politiques ou sociales et veulent de la publicité — défigurations et DDoS sont leur signature. Le crime organisé veut de l'argent et exploite le ransomware-as-a-service comme une entreprise. Les initiés viennent en trois saveurs : malveillant, négligent (l'utilisateur qui a cliqué) et compromis (dont un extérieur pilote désormais le compte). Le shadow IT — des applications non sanctionnées détenant de vraies données — est un risque adjacent aux initiés qui vit entièrement hors de la visibilité sécurité.",
          "TTP signifie tactiques, techniques et procédures : le manuel de jeu de l'attaquant. MITRE ATT&CK catalogue les TTP pour que les défenseurs détectent des motifs comportementaux plutôt que de chasser des indicateurs individuels. Profiler quels acteurs ciblent votre secteur vous dit quelles TTP prioriser."
        ],
        "heading": "Qui attaque et pourquoi"
      },
      {
        "body": [
          "Le phishing est une tromperie de masse par e-mail ; le spear phishing cible des personnes précises ; le whaling cible les dirigeants seniors avec des prétextes profondément recherchés. Le vishing déplace l'arnaque vers les appels vocaux (« support informatique » demandant votre code MFA) et le smishing vers les SMS, souvent de fausses alertes de livraison ou de banque.",
          "La compromission d'e-mail d'entreprise (BEC) ne porte presque jamais de malware : un compte de dirigeant usurpé ou détourné ordonne un virement ou un changement de facture uniquement sur la confiance, d'où la formation propre des équipes finance. Le prétexte invente un scénario pour extraire de l'information, l'appâtage (baiting) fait miroiter quelque chose de tentant (la clé USB sur le parking), et le tailgating suit une personne autorisée à travers une porte sécurisée.",
          "Les attaques watering hole compromettent les sites que les cibles visitent déjà au lieu de les attaquer directement. Le typosquatting enregistre des domaines sosies pour récolter des identifiants. Les campagnes d'influence coordonnent la désinformation via de faux personas. Le clone phishing copie un vrai e-mail et y remplace les liens par des liens malveillants, tandis que le pharming empoisonne le DNS pour que même des URL correctement tapées atterrissent sur la copie de l'attaquant. La défense contre tout cela, c'est le processus et la culture : vérifiez hors bande."
        ],
        "heading": "Vecteurs d'ingénierie sociale"
      },
      {
        "body": [
          "Savoir qui pourrait vous attaquer n'est utile que si cela change ce que vous faites. Commencez par les acteurs réalistement intéressés par votre organisation et cherchez les techniques qu'ils sont connus pour utiliser ; les groupes MITRE ATT&CK et les rapports de menace des fournisseurs les listent. Puis vérifiez si votre journalisation verrait ces techniques et si vos contrôles les arrêteraient. Cette liste d'écarts est une bien meilleure feuille de route sécurité qu'un top dix générique.",
          "La capacité et le motif fixent aussi les attentes en réponse à incident. Une équipe ransomware motivée par l'argent veut un paiement rapide et passera de l'accès au chiffrement en quelques jours. Un groupe soutenu par un État peut rester caché des mois : trouver un implant devrait donc lancer une chasse aux autres plutôt que se terminer par la réimage d'une machine."
        ],
        "heading": "Transformer la connaissance des acteurs en défense"
      }
    ],
    "overview": [
      "Toute défense commence par savoir qui pourrait attaquer et pourquoi. Une banque fait face au crime organisé qui chasse l'argent ; un sous-traitant de défense fait face à des États-nations qui chassent des secrets ; tout le monde fait face au phishing. Les acteurs de la menace diffèrent en ressources, patience et objectifs — et ces différences dictent les contrôles qui comptent le plus.",
      "Cette leçon couvre les grands types d'acteurs (APT d'État-nation, hacktivistes, initiés, crime organisé), le concept de TTP, et les vecteurs d'ingénierie sociale que Security+ attend que vous reconnaissiez : variantes de phishing, BEC, prétexte, watering holes et plus."
    ]
  },
  "cy-malware": {
    "cheatSheet": [
      [
        "Ransomware",
        "Chiffre les données, exige un paiement"
      ],
      [
        "Double extorsion",
        "Chiffrer + menacer de divulguer"
      ],
      [
        "Troie / RAT",
        "Installateur déguisé / contrôle distant"
      ],
      [
        "Ver contre virus",
        "Se propage seul contre hôte + utilisateur"
      ],
      [
        "Sans fichier",
        "Mémoire seulement via outils légitimes"
      ],
      [
        "Rootkit / bootkit",
        "Se cache dans l'OS / dans le démarrage"
      ],
      [
        "Bombe logique",
        "Se déclenche sur condition ou date"
      ],
      [
        "Porte dérobée",
        "Accès caché contournant l'authentification"
      ],
      [
        "Packer",
        "Évite les signatures par chiffrement"
      ],
      [
        "Polymorphe",
        "Re-chiffre chaque copie"
      ],
      [
        "Process hollowing",
        "Code malveillant dans la mémoire d'un processus légitime"
      ],
      [
        "Wiper",
        "Détruit les données, pas de rançon (NotPetya)"
      ]
    ],
    "examples": [
      {
        "code": "$ sha256sum invoice.exe\n7a1c...9e3f  invoice.exe          -> chercher sur VirusTotal\n$ file invoice.exe\nPE32 executable (GUI) Intel 80386  -> binaire Windows malgré 'invoice'\n$ strings -n 8 invoice.exe | grep -Ei 'http|\\.onion|vssadmin'\nvssadmin delete shadows /all /quiet  -> comportement ransomware",
        "explanation": "Hachage, type de fichier et chaînes prennent une minute et n'exigent aucune exécution. Supprimer les copies d'ombre est un fort indicateur de ransomware. N'exécutez la suite que dans un bac à sable isolé.",
        "title": "Triage statique d'un échantillon"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK — Software",
        "url": "https://attack.mitre.org/software/"
      },
      {
        "title": "MalwareBazaar — abuse.ch",
        "url": "https://bazaar.abuse.ch/"
      },
      {
        "title": "NIST SP 800-83 Rev. 1 : Guide to Malware Incident Prevention and Handling",
        "url": "https://csrc.nist.gov/pubs/sp/800/83/r1/final"
      }
    ],
    "learn": [
      {
        "body": [
          "Le ransomware chiffre les données et exige un paiement ; les souches modernes ajoutent la double extorsion, menaçant de publier les données volées, raison pour laquelle les sauvegardes seules ne le battent plus. Un cheval de Troie se déguise en logiciel légitime que l'utilisateur installe volontiers, et un RAT (Remote Access Trojan) donne ensuite à l'attaquant le contrôle distant complet de la machine.",
          "Les vers se propagent eux-mêmes à travers les réseaux tandis que les virus ont besoin d'un fichier hôte et d'une action utilisateur pour se répandre. Le malware sans fichier tourne entièrement en mémoire via des outils légitimes comme PowerShell et WMI, sans laisser de binaire à trouver pour l'antivirus — mais l'EDR et Sysmon peuvent encore le voir. Les rootkits se cachent en subvertissant le système d'exploitation lui-même, et les bootkits vont plus loin, infectant le processus de démarrage pour survivre même à une réinstallation de l'OS ; Secure Boot est l'atténuation.",
          "Les keyloggers enregistrent les frappes pour voler des identifiants, le spyware surveille secrètement l'activité, les bombes logiques attendent une condition de déclenchement (la vengeance classique de l'admin mécontent) et les portes dérobées fournissent un accès caché contournant l'authentification normale. Les droppers et downloaders sont des malwares de première étape dont le seul travail est de livrer la vraie charge."
        ],
        "heading": "Le zoo des malwares"
      },
      {
        "body": [
          "Les attaquants cachent le malware avec des packers et crypters qui compressent ou chiffrent le binaire pour battre la détection par signature — les exécutables packés à haute entropie sont eux-mêmes un signal d'alerte. Le malware polymorphe re-chiffre chaque copie tandis que le malware métamorphe réécrit son propre code, battant tous deux la détection par hachage. Le process hollowing remplace la mémoire d'un processus légitime par du code malveillant, et l'injection DLL force des processus de confiance à charger des bibliothèques hostiles.",
          "Les botnets mettent en réseau des machines compromises pour le DDoS, le spam et le cryptojacking — le vol de calcul pour miner de la cryptomonnaie, trahi par des pics CPU inexpliqués. Les wipers détruisent les données sans option de récupération (NotPetya se faisait passer pour un ransomware mais était un wiper), et le ransomware-as-a-service laisse les criminels louer des kits d'attaque à des affiliés, abaissant la barrière de compétence pour tout le monde."
        ],
        "heading": "Évasion et analyse"
      },
      {
        "body": [
          "Aucun contrôle unique n'arrête le malware : les défenses couvrent donc chaque étape. Avant l'exécution : filtrage e-mail, blocage des macros venant d'Internet, listes d'autorisation d'applications, et correction des navigateurs et lecteurs de documents. Pendant l'exécution : un EDR qui surveille les comportements comme Office lançant PowerShell ou des renommages massifs de fichiers, et des règles de réduction de surface d'attaque. Après l'exécution : filtrage de sortie réseau pour casser le command and control, et moindre privilège pour qu'un utilisateur compromis ne puisse pas tout atteindre.",
          "La récupération fait partie de la défense. Des sauvegardes hors ligne ou immuables, testées régulièrement, transforment le ransomware d'événement existentiel en événement coûteux. Combinez cela avec un plan d'incident qui dit qui isole les hôtes et qui décide des reconstructions, et l'organisation peut répondre en heures au lieu d'improviser pendant des jours."
        ],
        "heading": "Se défendre contre le malware en couches"
      }
    ],
    "overview": [
      "Le malware n'est pas une seule chose : un ver qui se propage lui-même, un cheval de Troie que l'utilisateur installe volontiers et du code sans fichier vivant seulement en mémoire exigent des défenses complètement différentes. Security+ attend que vous les distinguiez et sachiez ce que chacun implique pour la détection et la réponse.",
      "Cette leçon couvre les grands types de malware — ransomware (y compris la double extorsion), chevaux de Troie et RAT, vers contre virus, malware sans fichier, rootkits et bootkits, spyware, bombes logiques, portes dérobées — plus les techniques d'évasion (packers, polymorphisme, process hollowing) qui les rendent difficiles à attraper."
    ]
  },
  "cy-vulns": {
    "cheatSheet": [
      [
        "Zero-day",
        "Exploité avant que le fournisseur sache/corrige"
      ],
      [
        "Dépassement de tampon",
        "Écrire au-delà des limites ; correction : langages sûrs, ASLR, DEP"
      ],
      [
        "Condition de course",
        "Écart entre contrôle et usage (TOCTOU)"
      ],
      [
        "Correction SQLi",
        "Requêtes paramétrées"
      ],
      [
        "Correction XSS",
        "Encodage de sortie + CSP"
      ],
      [
        "XSS stocké / réfléchi / DOM",
        "Persiste / rebondit / JS côté client"
      ],
      [
        "Correction CSRF",
        "Jetons anti-CSRF, cookies SameSite"
      ],
      [
        "Correction rejeu",
        "Nonces et horodatages"
      ],
      [
        "Liste d'autorisation > liste de refus",
        "Les listes de refus manquent le prochain contournement"
      ],
      [
        "Moindre privilège",
        "Seulement l'accès nécessaire"
      ],
      [
        "Défense en profondeur",
        "En couches ; aucun point unique de défaillance"
      ]
    ],
    "examples": [
      {
        "code": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H   = 9,8 Critique\n\nAV:N  attaque via le réseau\nAC:L  aucune condition spéciale\nPR:N  aucun compte requis\nUI:N  aucune interaction utilisateur\nC/I/A:H  compromission complète",
        "explanation": "Le vecteur vous dit pourquoi c'est critique : un attaquant réseau non authentifié obtient le contrôle complet. CVSS v4.0 est désormais publié ; lisez ses vecteurs de la même façon, avec des métriques supplémentaires en plus.",
        "title": "Lire un vecteur CVSS v3.1"
      }
    ],
    "further_reading": [
      {
        "title": "National Vulnerability Database",
        "url": "https://nvd.nist.gov/"
      },
      {
        "title": "Programme CVE",
        "url": "https://www.cve.org/"
      },
      {
        "title": "FIRST — Common Vulnerability Scoring System",
        "url": "https://www.first.org/cvss/"
      }
    ],
    "learn": [
      {
        "body": [
          "Un zero-day est exploité avant que le fournisseur le connaisse ou le corrige : la réponse est donc l'isolation et la surveillance plutôt que la correction. Les dépassements de tampon écrivent au-delà des limites d'un tampon pour détourner l'exécution, atténués par les langages sûrs, ASLR (qui randomise la disposition mémoire) et DEP/NX. Les conditions de course (time-of-check to time-of-use) exploitent l'écart entre un contrôle de sécurité et l'action qu'il a approuvée.",
          "Les failles d'injection partagent une cause racine : une entrée non fiable traitée comme du code. L'injection SQL manipule les bases de données (correction : requêtes paramétrées), le cross-site scripting injecte des scripts dans les navigateurs des victimes (correction : encodage de sortie plus Content Security Policy), et la famille s'étend à l'injection LDAP, à l'injection de template et à XXE, où les parseurs XML résolvent des entités externes pour lire des fichiers. Le cross-site request forgery trompe un navigateur connecté pour des actions non voulues, contré par les jetons anti-CSRF.",
          "Les attaques par rejeu renvoient des données valides capturées, battues par les nonces et les horodatages. Les attaques par rétrogradation forcent une crypto plus faible, contrées par HSTS et l'imposition de version. Les attaques par canal auxiliaire extraient des secrets du timing ou du comportement du cache — la classe Spectre — atténuées par du code à temps constant."
        ],
        "heading": "Classes de failles à reconnaître"
      },
      {
        "body": [
          "Validez l'entrée contre une liste d'autorisation de valeurs connues bonnes ; les listes de refus manquent toujours le prochain contournement. Encodez la sortie pour son contexte afin que les données ne puissent jamais s'exécuter. Séparez le code des données avec des requêtes paramétrées. Aucune de ces mesures n'est optionnelle — ce sont les vraies corrections, pas des suggestions.",
          "Le moindre privilège n'accorde que l'accès dont une tâche a besoin, limitant le rayon d'impact de toute compromission. La défense en profondeur empile les contrôles pour qu'aucun échec unique ne soit fatal. La réduction de surface d'attaque retire ce que les attaquants pourraient cibler en premier lieu. Et la « sécurité par l'obscurité » — cacher les détails — échoue dès qu'elle est découverte : ne l'utilisez donc que comme une couche parmi beaucoup, selon le principe de Kerckhoffs."
        ],
        "heading": "Les atténuations qui marchent"
      },
      {
        "body": [
          "Différentes techniques trouvent différentes failles. L'analyse statique (SAST) lit le code source à la recherche de motifs comme une entrée non assainie atteignant une requête. Les tests dynamiques (DAST) attaquent l'application en marche depuis l'extérieur. L'analyse de composition logicielle vérifie les bibliothèques tierces contre les CVE connus, ce qui compte parce que la plupart du code applicatif aujourd'hui est constitué de dépendances open source. Le fuzzing nourrit des entrées malformées pour trouver des plantages qui signalent souvent des bugs de sûreté mémoire.",
          "Aucune ne remplace la revue de conception. La modélisation des menaces, par exemple avec STRIDE, demande ce qui pourrait mal tourner avant que le code existe et attrape des classes entières de problèmes, comme un contrôle d'autorisation manquant sur une API, que les scanners peinent à voir. Utilisez les contrôles automatisés bon marché à chaque commit et réservez la revue manuelle et les tests d'intrusion aux composants à plus haut risque."
        ],
        "heading": "Trouver les vulnérabilités avant les attaquants"
      }
    ],
    "overview": [
      "Les vulnérabilités sont la matière première de toute attaque, et Security+ teste si vous savez nommer la classe de faille, expliquer comment elle est exploitée et énoncer la correction. Mémoriser des CVE individuels ne sert à rien ; reconnaître qu'une entrée non assainie plus du SQL construit par chaînes égale injection, c'est la compétence.",
      "Cette leçon couvre les grandes classes de vulnérabilités — zero-days, dépassements de tampon, conditions de course, failles d'injection (SQL, XSS, CSRF, XXE, LDAP, template), faiblesses cryptographiques et de protocole — et les atténuations qui marchent vraiment : validation d'entrée, requêtes paramétrées, encodage de sortie, moindre privilège et défense en profondeur."
    ]
  },
  "cy-cloud-arch": {
    "cheatSheet": [
      [
        "IaaS / PaaS / SaaS",
        "Vous gérez l'OS / le code / données+accès"
      ],
      [
        "Cause n° 1 de compromission cloud",
        "Mauvaise configuration du client"
      ],
      [
        "CSPM",
        "Analyse continue des mauvaises configurations"
      ],
      [
        "Hyperviseur type 1 / 2",
        "Métal nu / sur l'OS hôte"
      ],
      [
        "Évasion de VM",
        "L'invité s'échappe vers l'hyperviseur"
      ],
      [
        "Risque conteneur",
        "Noyau partagé ; exécuter en non-root"
      ],
      [
        "Image dorée",
        "Modèle approuvé et durci"
      ],
      [
        "Infrastructure immuable",
        "Remplacer, ne pas corriger"
      ],
      [
        "Règle des secrets",
        "Injecter à l'exécution, jamais intégrer"
      ],
      [
        "Confiance zéro",
        "Ne jamais faire confiance, toujours vérifier"
      ]
    ],
    "examples": [
      {
        "code": "Charge de travail : application web sur VM IaaS\nFournisseur : centre de données physique, hôtes, hyperviseur, tissu réseau\nClient :      correctifs de l'OS invité, règles de pare-feu, IAM, code applicatif, données, clés de chiffrement\n\nMême application sur un service PaaS managé :\nLe fournisseur ajoute : correctifs de l'OS et du runtime\nLe client garde : IAM, code applicatif, données, configuration",
        "explanation": "Monter dans la pile confie davantage de couches au fournisseur, mais l'identité, les données et la configuration restent toujours chez le client ; c'est là qu'ont lieu la plupart des compromissions cloud.",
        "title": "Responsabilité partagée pour une charge de travail"
      }
    ],
    "further_reading": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/"
      },
      {
        "title": "Microsoft Cloud Adoption Framework",
        "url": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/"
      },
      {
        "title": "Google Cloud Architecture Framework",
        "url": "https://cloud.google.com/architecture/framework"
      }
    ],
    "learn": [
      {
        "body": [
          "L'IaaS loue de l'infrastructure brute (vous gérez l'OS et au-dessus), le PaaS loue une plateforme (vous gérez le code et les données), le SaaS loue un logiciel fini (vous gérez les utilisateurs, les accès et les données). Plus on monte dans la pile, moins on contrôle — et plus le fournisseur sécurise. Les clouds publics sont multilocataires et partagés, les clouds privés sont dédiés, l'hybride mélange les deux, et les clouds communautaires servent des organisations paires.",
          "Les mauvaises configurations — buckets de stockage publics, groupes de sécurité ouverts, clés exposées — causent plus de compromissions que les zero-days. La gestion de la posture de sécurité cloud (CSPM) les recherche en continu. Les migrations « lift-and-shift » déplacent les charges de travail sans les modifier, ce qui est rapide mais emporte les faiblesses du sur-site dans le cloud."
        ],
        "heading": "Modèles et ligne de partage"
      },
      {
        "body": [
          "Les hyperviseurs de type 1 tournent sur le métal nu, tandis que ceux de type 2 tournent au-dessus d'un OS hôte. La prolifération de VM — des machines virtuelles non suivies et non corrigées — est un échec de gestion d'actifs, et l'évasion de VM (l'invité qui s'échappe vers l'hyperviseur) est rare mais catastrophique. Les conteneurs partagent le noyau de l'hôte, donc un bug du noyau fait échapper tous les conteneurs de l'hôte : exécutez-les en non-root, gardez des images minimales et analysez-les en CI.",
          "Durcissez avec des images dorées (modèles approuvés), une infrastructure immuable (remplacer plutôt que corriger), l'analyse de l'infrastructure en code et des secrets injectés à l'exécution — jamais intégrés aux images. La confiance zéro (« ne jamais faire confiance, toujours vérifier ») remplace le réseau plat de l'ère VPN par un accès par requête, conscient de l'identité ; la microsegmentation et les maillages de services (TLS mutuel entre services) en sont l'expression réseau."
        ],
        "heading": "Virtualisation, conteneurs et confiance zéro"
      },
      {
        "body": [
          "La plupart des compromissions cloud viennent de la configuration, pas d'attaques contre le fournisseur. Les erreurs récurrentes sont les buckets ou blobs de stockage laissés publics, des permissions IAM trop larges comme des actions génériques (wildcard) ou des rôles d'administration inutilisés, des clés d'accès à longue durée de vie commitées dans le code, des groupes de sécurité ouverts à 0.0.0.0/0 sur les ports de gestion, et une journalisation jamais activée, de sorte qu'il n'existe aucune trace quand quelque chose tourne mal.",
          "Les corrections relèvent surtout de garde-fous plutôt que d'héroïsme : bloquer l'accès public au niveau du compte, imposer le moindre privilège avec des politiques revues par des outils comme IAM Access Analyzer, utiliser des rôles et des identifiants à courte durée de vie plutôt que des clés, analyser l'infrastructure en code avant le déploiement, et exécuter des contrôles de posture en continu (CSPM) qui alertent quand une ressource dérive de la référence."
        ],
        "heading": "Mauvaises configurations cloud fréquentes"
      }
    ],
    "overview": [
      "La sécurité du cloud commence par une vérité inconfortable : la plupart des compromissions cloud viennent d'une mauvaise configuration du client, pas d'une défaillance du fournisseur. Le modèle de responsabilité partagée trace la limite, et Security+ attend que vous la traciez différemment pour l'IaaS, le PaaS et le SaaS.",
      "Cette leçon couvre les modèles de service et de déploiement cloud, la sécurité de la virtualisation et des conteneurs, et la direction « confiance zéro » (zero trust) que prend l'architecture moderne — plus les contrôles pratiques (CSPM, images dorées, gestion des secrets) qui protègent les parcs cloud."
    ]
  },
  "cy-net-arch": {
    "cheatSheet": [
      [
        "DMZ",
        "Réseau tampon ; pare-feu des deux côtés"
      ],
      [
        "Jamais en DMZ",
        "Les bases de données"
      ],
      [
        "But de la segmentation",
        "Limiter le mouvement latéral"
      ],
      [
        "Hôte bastion",
        "Entrée admin unique et durcie"
      ],
      [
        "Pot de miel",
        "Leurre ; tout contact = alerte"
      ],
      [
        "Jeton de miel",
        "Faux identifiant servant de piège"
      ],
      [
        "Coupure physique",
        "Aucun chemin réseau du tout"
      ],
      [
        "Diode de données",
        "Flux à sens unique dans le matériel"
      ],
      [
        "WAF",
        "Filtre les attaques HTTP"
      ],
      [
        "IDS contre IPS",
        "Alerter seulement contre bloquer en ligne"
      ]
    ],
    "examples": [
      {
        "code": "Zone      Entrant autorisé depuis      Ports\n--------  ---------------------------  ---------\nDMZ/web   Internet                     443\nApp       Niveau web uniquement        8443\nBD        Niveau app uniquement        5432\nGestion   Hôte de rebond admin seul    22, 3389\nDéfaut    tout refuser, journaliser les refus",
        "explanation": "Chaque niveau ne parle qu'à son voisin, de sorte qu'un serveur web compromis ne peut pas joindre la base de données directement. Le refus par défaut et la journalisation rendent le mouvement latéral visible.",
        "title": "Règles de segmentation à trois niveaux"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-41 Rev. 1 : lignes directrices sur les pare-feu et leur politique",
        "url": "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
      },
      {
        "title": "Modèle de maturité confiance zéro de la CISA",
        "url": "https://www.cisa.gov/zero-trust-maturity-model"
      },
      {
        "title": "NIST SP 800-207 : architecture confiance zéro",
        "url": "https://csrc.nist.gov/pubs/sp/800/207/final"
      }
    ],
    "learn": [
      {
        "body": [
          "Une DMZ (sous-réseau filtré) est un réseau tampon entre Internet et le LAN interne, protégé par un pare-feu des deux côtés. Les serveurs web, les relais de messagerie et les concentrateurs VPN y ont leur place ; les bases de données jamais — si un hôte de la DMZ tombe, les données restent à l'intérieur.",
          "La segmentation limite le mouvement latéral et le rayon d'impact : un portable compromis ne devrait jamais atteindre la technologie opérationnelle. Les VLAN séparent au niveau de la couche 2 (attention au saut de VLAN par double étiquetage) tandis que les sous-réseaux séparent à la couche 3, et la microsegmentation descend la politique jusqu'aux charges de travail individuelles. Un hôte de rebond (bastion) est le point d'entrée unique et durci pour l'administration — protégez-le par MFA, journalisez tout, et ne faites jamais de RDP vers les serveurs directement depuis les VLAN utilisateurs."
        ],
        "heading": "Zones et segmentation"
      },
      {
        "body": [
          "Les pots de miel sont des systèmes leurres qui alertent dès qu'on les touche — aucun utilisateur légitime ne le ferait, donc le signal est presque pur. Les réseaux de miel étendent l'idée à de faux réseaux entiers, et les jetons de miel sont de faux identifiants ou fichiers (une fausse clé AWS dans le code) qui déclenchent une alerte immédiate. Les coupures physiques isolent sans aucun chemin réseau (même si les clés USB et les initiés les franchissent), tandis que les diodes de données imposent un flux à sens unique dans le matériel.",
          "Les pare-feu à état suivent les connexions plutôt que de juger les paquets isolément, et les politiques de zones refusent par défaut entre zones de confiance. Un WAF filtre les attaques au niveau HTTP devant les applications web, un IDS ne fait qu'alerter tandis qu'un IPS bloque en ligne (réglez d'abord en mode IDS pour éviter les pannes par faux positifs), et les proxys inverses terminent les connexions des clients pour que les serveurs d'origine restent cachés."
        ],
        "heading": "Déception, isolation et application"
      },
      {
        "body": [
          "Un schéma de segmentation est une affirmation ; les tests en font une preuve. Depuis un hôte de chaque zone, essayez de joindre les services que la conception dit devoir être bloqués, par exemple le port de la base de données depuis le VLAN utilisateurs, et confirmez que la connexion échoue et que le pare-feu journalise le refus. Des outils comme nmap depuis l'intérieur de chaque segment, ou la simulation automatisée de brèche et d'attaque, rendent cela répétable.",
          "Retestez après les changements. Les règles s'accumulent avec le temps : un « any-any » temporaire ajouté pour une migration, un groupe d'objets trop large, une route VPN oubliée. Une revue régulière des règles qui retire celles inutilisées ou masquées, combinée à un contrôle des changements exigeant un responsable métier pour chaque règle, conserve la segmentation que la conception prévoyait."
        ],
        "heading": "Vérifier que la segmentation fonctionne"
      }
    ],
    "overview": [
      "L'architecture réseau est l'endroit où la politique de sécurité devient une géographie : ce qui se trouve dans la DMZ, quels VLAN peuvent se joindre, et où se situe le point d'entrée unique et gardé. Si la topologie est juste, la plupart des attaques tombent à court de route.",
      "Cette leçon couvre les DMZ, la segmentation (VLAN, microsegmentation), les hôtes bastions, la déception (pots de miel, réseaux de miel, jetons de miel), les coupures physiques (air gaps) et les diodes de données, ainsi que les concepts de pare-feu et d'IDS/IPS qui font respecter l'ensemble."
    ]
  },
  "cy-secure-proto": {
    "cheatSheet": [
      [
        "TLS 1.3",
        "Plus rapide, chiffrements faibles abandonnés"
      ],
      [
        "HSTS",
        "Force HTTPS, bloque la rétrogradation"
      ],
      [
        "S/MIME",
        "Chiffrement + signature des e-mails"
      ],
      [
        "SFTP contre FTPS",
        "Sur SSH:22 contre FTP sur TLS"
      ],
      [
        "SNMPv3",
        "Ajoute authentification + chiffrement"
      ],
      [
        "Tunnel / ESP IPSec",
        "Paquet entier / chiffrer+authentifier"
      ],
      [
        "Tunnel divisé contre complet",
        "Entreprise seule contre tout le trafic via VPN"
      ],
      [
        "SAE WPA3",
        "Résiste aux dictionnaires hors ligne"
      ],
      [
        "Enterprise contre Personal",
        "802.1X par utilisateur contre PSK partagée"
      ],
      [
        "Jumeau maléfique",
        "Faux AP clonant un vrai SSID"
      ],
      [
        "Atténuation désauthentification",
        "Trames de gestion protégées 802.11w"
      ]
    ],
    "examples": [
      {
        "code": "Non sécurisé  Port   Remplacer par       Port\n------------  -----  ------------------  -----\nTelnet        23     SSH                 22\nFTP           21     SFTP / FTPS         22 / 990\nHTTP          80     HTTPS (TLS 1.2+)    443\nLDAP          389    LDAPS               636\nSNMPv1/2c     161    SNMPv3 (authPriv)   161\nPOP3/IMAP     110/143 POP3S/IMAPS        995/993",
        "explanation": "Les protocoles hérités envoient les identifiants en clair. Leurs versions sécurisées ajoutent chiffrement et authentification, habituellement sur un autre port.",
        "title": "Remplacements de protocoles non sécurisés"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 8446 : le protocole Transport Layer Security (TLS) version 1.3",
        "url": "https://www.rfc-editor.org/info/rfc8446/"
      },
      {
        "title": "RFC 4301 : architecture de sécurité pour le protocole Internet",
        "url": "https://www.rfc-editor.org/info/rfc4301/"
      },
      {
        "title": "Mozilla — TLS côté serveur",
        "url": "https://wiki.mozilla.org/Security/Server_Side_TLS"
      }
    ],
    "learn": [
      {
        "body": [
          "TLS fournit la confidentialité, l'intégrité et l'authentification du serveur ; la version 1.3 est plus rapide, abandonne les chiffrements faibles et chiffre davantage de la poignée de main — désactivez SSL et tout ce qui est inférieur à 1.2. Les autorités de certification se portent garantes des clés publiques, les en-têtes HSTS forcent les navigateurs sur HTTPS (déjouant les attaques par rétrogradation), et l'épinglage de certificat fait qu'une application ne fait confiance qu'à des certificats précis, quel que soit le magasin d'autorités.",
          "SSH remplace Telnet en clair pour tout, SFTP (sur SSH) vaut mieux que FTPS (FTP sur TLS) pour le transfert de fichiers, SNMPv3 ajoute l'authentification et le chiffrement qui manquent aux chaînes de communauté de v1/v2c, LDAPS chiffre les requêtes d'annuaire, et DNSSEC valide les réponses DNS contre l'empoisonnement de cache. Le mode ESP d'IPSec (chiffrer plus authentifier) en mode tunnel est la construction standard du VPN site à site."
        ],
        "heading": "TLS, certificats et services sécurisés"
      },
      {
        "body": [
          "Les VPN à tunnel divisé n'envoient que le trafic d'entreprise dans le tunnel (plus rapide), tandis que le tunnel complet envoie tout (inspectable et contrôlé). Les VPN site à site relient des réseaux ; les VPN d'accès distant relient des utilisateurs nomades. Le VPN toujours actif se connecte avant l'ouverture de session de l'utilisateur, de sorte que la politique et les correctifs s'appliquent hors réseau.",
          "WPA3 remplace les poignées de main cassables de WPA2 par SAE, qui résiste aux attaques par dictionnaire hors ligne ; WPA2-Enterprise ajoute une authentification 802.1X par utilisateur via RADIUS au lieu d'une seule PSK partagée. Les points d'accès pirates et les jumeaux maléfiques (evil twins, de faux AP clonant un vrai SSID) sont contrés par la prévention d'intrusion sans-fil et le NAC côté filaire. Les attaques de désauthentification usurpent des trames de déconnexion pour capturer des poignées de main — les trames de gestion protégées 802.11w les atténuent. Bluetooth et NFC apportent des risques à courte portée (interception d'appairage, attaques par relais) ; gardez le mode découvrable éteint."
        ],
        "heading": "Architectures VPN et sans-fil"
      },
      {
        "body": [
          "Un bon choix de protocole se laisse facilement saper par des réglages faibles, alors testez ce qu'un serveur offre réellement. `openssl s_client -connect host:443 -tls1_1` devrait échouer sur un serveur moderne, et des outils comme testssl.sh ou le test Qualys SSL Labs listent les versions de protocole prises en charge, les suites de chiffrement, les problèmes de chaîne de certificats et l'absence de HSTS.",
          "Une référence saine aujourd'hui : TLS 1.2 et 1.3 uniquement, échange de clés à secret persistant (ECDHE), chiffrements AEAD comme AES-GCM ou ChaCha20-Poly1305, une chaîne de certificats complète, des certificats renouvelés automatiquement avant expiration, et HSTS sur les services web. Désactivez les anciens protocoles comme SSL 3.0, TLS 1.0 et 1.1 partout, y compris sur les services internes faciles à oublier."
        ],
        "heading": "Vérifier une configuration TLS"
      }
    ],
    "overview": [
      "Les protocoles sont des promesses sur la façon dont les données circulent, et les versions sécurisées des protocoles familiers sont là où vit l'essentiel de la sécurité quotidienne : le S qui transforme HTTP en HTTPS, le 3 qui transforme SNMPv2c en SNMPv3, le tunnel qui transforme l'accès distant d'une exposition en non-événement.",
      "Cette leçon couvre TLS et les certificats, les protocoles sécurisés de gestion et de transfert de fichiers, IPSec, les architectures VPN et la sécurité sans-fil, de WPA3 jusqu'au Bluetooth — les connaissances sur les protocoles que Security+ teste directement."
    ]
  },
  "cy-crypto": {
    "cheatSheet": [
      [
        "Diffie-Hellman",
        "Convenir d'un secret sur un canal public"
      ],
      [
        "Enveloppe numérique",
        "Clé de message symétrique, chiffrée asymétriquement"
      ],
      [
        "DV / OV / EV",
        "Validation domaine / organisation / étendue"
      ],
      [
        "Générique contre SAN",
        "Sous-domaines *.domaine contre plusieurs noms différents"
      ],
      [
        "Auto-signé",
        "Chiffre très bien ; aucune garantie de confiance"
      ],
      [
        "Séquestre de clés",
        "Un tiers détient des copies pour la récupération"
      ],
      [
        "HSM contre TPM",
        "Coffre réseau contre puce de carte mère"
      ],
      [
        "AES-GCM",
        "Chiffrement authentifié : confidentialité + intégrité"
      ],
      [
        "Étapes de signature",
        "Hacher, puis chiffrer l'empreinte avec la clé privée"
      ],
      [
        "Validation de chaîne",
        "Feuille → intermédiaire → racine de confiance"
      ],
      [
        "Épinglage",
        "L'application n'accepte qu'une seule clé précise"
      ],
      [
        "ECC P-256",
        "≈ force RSA-3072, bien moins de calcul"
      ]
    ],
    "examples": [
      {
        "code": "$ echo -n 'hello' | sha256sum\n2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824   (sens unique)\n\n$ openssl enc -aes-256-gcm ...          # réversible avec la clé (confidentialité)\n$ openssl dgst -sha256 -sign key.pem file  # la clé privée signe, la clé publique vérifie (intégrité + origine)",
        "explanation": "Le hachage prouve que le contenu n'a pas changé, le chiffrement le cache, et une signature prouve qui l'a produit. Les mots de passe sont stockés avec des empreintes lentes et salées (Argon2id, bcrypt), jamais chiffrés.",
        "title": "Hachage contre chiffrement contre signature"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-175B Rev. 1 : ligne directrice sur l'utilisation des normes cryptographiques",
        "url": "https://csrc.nist.gov/pubs/sp/800/175/b/r1/final"
      },
      {
        "title": "RFC 5280 : infrastructure à clés publiques Internet X.509, profil de certificat et de CRL",
        "url": "https://www.rfc-editor.org/info/rfc5280/"
      },
      {
        "title": "OWASP — aide-mémoire sur le stockage cryptographique",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Deux parties qui ne se sont jamais rencontrées peuvent quand même convenir d'un secret sur un canal public grâce à Diffie-Hellman : chacune combine une valeur privée avec la valeur publique de l'autre, et toutes deux arrivent au même secret tandis que les écouteurs ne le peuvent pas. Cela résout la distribution de clés sans jamais transmettre la clé elle-même.",
          "Les systèmes réels utilisent rarement un seul type de chiffrement. Une enveloppe numérique chiffre le message avec une clé symétrique rapide, puis chiffre cette clé avec la clé publique du destinataire — la vitesse symétrique pour les données en masse, la commodité asymétrique pour la clé. Les poignées de main TLS fonctionnent de la même façon, et des clés éphémères par session donnent le secret persistant parfait.",
          "Les chiffrements par bloc comme AES chiffrent des morceaux de taille fixe ; les chiffrements par flot chiffrent bit à bit. Préférez les modes authentifiés comme AES-GCM, qui regroupent confidentialité et intégrité, au CBC simple, qui exige un HMAC séparé pour détecter les altérations. Et rappelez-vous la division fondamentale : le hachage est à sens unique sans clé, le chiffrement est réversible avec une clé."
        ],
        "heading": "Convenir de secrets et mélanger les chiffrements"
      },
      {
        "body": [
          "Un certificat lie une clé publique à une identité, garantie par une autorité de certification. Les certificats à validation de domaine (DV) ne prouvent que le contrôle du domaine ; ceux à validation d'organisation (OV) vérifient l'entreprise ; ceux à validation étendue (EV) examinent rigoureusement. Les trois chiffrent à l'identique — la différence est la quantité d'identité vérifiée.",
          "Choisissez les caractères génériques (*.example.com) pour de nombreux sous-domaines d'un même domaine, et les certificats SAN quand un certificat doit couvrir plusieurs noms différents. Les certificats auto-signés chiffrent très bien, mais aucun tiers de confiance ne s'en porte garant, donc les navigateurs avertissent — acceptable dans un labo, pas en production.",
          "La confiance descend une chaîne : la feuille a été signée par un intermédiaire, signé par une racine en laquelle votre système a confiance. Les intermédiaires existent pour que la clé racine puisse rester hors ligne ; si un intermédiaire est compromis, il peut être révoqué sans remplacer la racine. L'épinglage de certificat va plus loin — une application n'accepte qu'une seule clé précise — déjouant les attaques par autorité malveillante au prix de rotations pénibles."
        ],
        "heading": "Certificats et la PKI qui les soutient"
      },
      {
        "body": [
          "Une signature numérique est une empreinte du message chiffrée avec la clé privée de l'expéditeur. La vérification déchiffre avec la clé publique, rehache et compare. Elle prouve l'origine et l'intégrité — mais pas la confidentialité, puisque quiconque peut lire un message signé.",
          "Les clés ont besoin de domiciles et de cycles de vie. Un module de sécurité matériel (HSM) est un coffre relié au réseau qui sert des clés à de nombreux systèmes ; un TPM est une puce qui lie les clés à une seule carte mère. Faites tourner les clés selon un calendrier et immédiatement en cas de compromission soupçonnée, et ne les codez jamais en dur dans un logiciel livré — quiconque télécharge l'application possède la clé.",
          "La cryptographie sur courbes elliptiques donne plus de force par bit que RSA : une courbe de 256 bits rivalise avec RSA-3072, raison pour laquelle ECC domine sur les téléphones et les appareils contraints. Et quand le secret doit aussi cacher l'existence même du message, la stéganographie glisse des données dans des fichiers innocents — mais, contrairement au chiffrement, elle ne fournit aucune garantie mathématique une fois découverte."
        ],
        "heading": "Clés, signatures et où elles vivent"
      }
    ],
    "overview": [
      "La cryptographie est la machinerie silencieuse sous presque chaque contrôle de sécurité : le TLS qui protège une connexion, l'empreinte qui prouve qu'un fichier est intact, la signature qui rend une mise à jour logicielle digne de confiance. Security+ attend que vous connaissiez non seulement les noms, mais aussi quand chaque outil convient.",
      "Cette leçon couvre la façon dont des inconnus conviennent de secrets (échange de clés), comment le chiffrement hybride obtient le meilleur des deux mondes, ce que les certificats prouvent réellement, et comment les pièces — chiffrements, empreintes, signatures — se combinent en systèmes fonctionnels."
    ]
  },
  "cy-concepts": {
    "cheatSheet": [
      [
        "Rançongiciel chiffrant des fichiers",
        "Disponibilité (+ confidentialité si volés)"
      ],
      [
        "Soldes erronés, aucune panne",
        "Intégrité"
      ],
      [
        "DDoS sur la boutique web",
        "Disponibilité"
      ],
      [
        "Identifiants HTTP reniflés",
        "Confidentialité"
      ],
      [
        "AAA",
        "Authentifier, autoriser, journaliser"
      ],
      [
        "Refus implicite",
        "Refuser sauf autorisation explicite"
      ],
      [
        "Confiance zéro",
        "Ne jamais faire confiance, toujours vérifier, en continu"
      ],
      [
        "Microsegmentation",
        "Minuscules zones isolées limitant le mouvement latéral"
      ],
      [
        "Bornes / sas / Faraday",
        "Anti-bélier / anti-talonnage / anti-radio"
      ],
      [
        "FAR contre FRR",
        "Admettre à tort contre refuser à tort ; le CER compare"
      ],
      [
        "Piège biométrique",
        "Impossible de révoquer une empreinte"
      ],
      [
        "Séparation des tâches",
        "Aucune personne seule n'accomplit la fraude"
      ],
      [
        "Congés obligatoires",
        "La fraude exigeant une couverture s'effondre"
      ]
    ],
    "examples": [
      {
        "code": "Actif : base de données clients\nPolitique  classification des données, revues d'accès\nPhysique   centre de données contrôlé par badge\nPérimètre  pare-feu, WAF\nRéseau     BD en sous-réseau isolé\nHôte       OS durci, EDR\nAppli      requêtes paramétrées, utilisateur BD au moindre privilège\nDonnées    chiffrement au repos, masquage de colonnes",
        "explanation": "Aucune couche seule n'est parfaite ; un attaquant qui contourne le WAF rencontre encore le moindre privilège et le chiffrement.",
        "title": "Défense en profondeur autour d'un actif"
      }
    ],
    "further_reading": [
      {
        "title": "Référentiel de cybersécurité du NIST",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "Certification CompTIA Security+",
        "url": "https://www.comptia.org/en-us/certifications/security/"
      },
      {
        "title": "ISO/IEC 27001 — management de la sécurité de l'information",
        "url": "https://www.iso.org/standard/27001"
      }
    ],
    "learn": [
      {
        "body": [
          "La confidentialité garde les secrets secrets, l'intégrité garde les données dignes de confiance, la disponibilité garde les systèmes joignables. Un rançongiciel qui chiffre vos fichiers attaque la disponibilité ; quand il les vole aussi pour une double extorsion, la confidentialité tombe également. Une base de données aux soldes erronés sans panne est un échec d'intégrité — et seule une copie propre vérifiée la restaure, pas n'importe quelle sauvegarde.",
          "La redondance — RAID, grappes, générateurs — achète la disponibilité. Les empreintes, sommes de contrôle et le contrôle de version achètent l'intégrité en détectant les changements. Le chiffrement achète la confidentialité. La plupart des contrôles réels servent principalement un objectif ; savoir lequel vous dit ce qu'une attaque donnée brise réellement.",
          "AAA sépare trois questions : l'authentification (prouver qui vous êtes), l'autorisation (ce que vous pouvez faire) et la journalisation (une trace de ce que vous avez fait). Un badge qui ouvre la porte sans rien journaliser a échoué à la journalisation — et sans cette trace, la réponse aux incidents est aveugle. L'autorisation devrait refuser implicitement par défaut : rien n'est permis sauf octroi explicite."
        ],
        "heading": "CIA et AAA en pratique"
      },
      {
        "body": [
          "L'ancien modèle du château et des douves faisait confiance à tout ce qui était dans le réseau. La confiance zéro ne suppose aucune confiance implicite selon l'emplacement : chaque requête est vérifiée en continu, selon l'identité, la santé de l'appareil et le contexte. Un portable compromis sur le LAN ne bénéficie d'aucun passe-droit.",
          "La microsegmentation découpe le réseau en minuscules zones isolées, de sorte qu'en percer une n'ouvre pas le reste. La validation continue revérifie tout au long de la session plutôt qu'une seule fois à la connexion. Le moteur de politique décide, l'administrateur configure et le point d'application applique — les trois pièces logiques d'une architecture NIST 800-207.",
          "La défense en profondeur empile les contrôles pour qu'un échec ne soit pas une compromission : si l'hameçonnage bat la formation, MFA et EDR se dressent encore en travers. « Supposer la compromission » conçoit la détection, la segmentation et le moindre privilège comme si les attaquants étaient déjà à l'intérieur — parce qu'éventuellement, ils y seront."
        ],
        "heading": "Confiance zéro et défense en couches"
      },
      {
        "body": [
          "Les contrôles physiques sont la couche la plus externe. Les bornes arrêtent les véhicules-béliers ; un sas — deux portes verrouillées entre elles, où la seconde ne s'ouvre qu'après la fermeture de la première — déjoue le talonnage ; une cage de Faraday bloque tous les signaux radio pour les salles où l'exfiltration sans-fil inquiète. Les câbles antivol dissuadent le vol opportuniste de portables, et les registres de visiteurs avec escortes rendent les non-employés responsables.",
          "La biométrie authentifie « quelque chose que vous êtes » : empreinte, iris, visage, voix. Deux taux d'erreur la gouvernent — le taux de fausse acceptation (admettre à tort) et le taux de faux rejet (refuser à tort) — et baisser l'un augmente l'autre. Le taux d'erreur croisé, où les deux sont égaux, permet de comparer les systèmes objectivement.",
          "Le piège de la biométrie est sa permanence : vous ne pouvez pas révoquer une empreinte compromise. Utilisez-la pour la commodité, et associez-la à quelque chose de révocable — un code PIN ou un jeton — quand les enjeux sont élevés."
        ],
        "heading": "Sécurité physique et biométrie"
      },
      {
        "body": [
          "La séparation des tâches divise les tâches critiques pour qu'aucune personne seule ne puisse accomplir une fraude — l'approbateur des paiements ne peut pas aussi les émettre. Le double contrôle va plus loin, exigeant deux personnes autorisées pour une action sensible, comme dans les cérémonies de clés et les gros transferts.",
          "La rotation des postes expose la fraude en mettant des yeux frais sur un rôle, et les congés obligatoires forcent une pause dans tout schéma qui exige une couverture constante — deux contrôles antifraude classiques, surtout en finance. Le « besoin d'en connaître » limite l'accès à l'information à ceux dont le rôle l'exige.",
          "Ces principes se composent : la classification étiquette les données, le besoin d'en connaître limite qui les voit, le moindre privilège limite ce qu'ils peuvent en faire, et la séparation des tâches garantit qu'aucune personne ne contrôle toute la chaîne."
        ],
        "heading": "Principes de conception qui préviennent la fraude"
      }
    ],
    "overview": [
      "Avant tout outil ou protocole, la sécurité repose sur une poignée d'idées qui reviennent à chaque examen et dans chaque vraie revue de conception : ce que vous protégez (la triade CIA), qui entre (AAA) et comment vous organisez la confiance (confiance zéro, défense en profondeur, moindre privilège).",
      "Cette leçon transforme ces abstractions en réflexes de travail — quel objectif une attaque par rançongiciel frappe, pourquoi un sas bat une pancarte polie, et comment les taux d'erreur biométriques s'arbitrent réellement."
    ]
  },
  "cy-risk": {
    "cheatSheet": [
      [
        "Qualitatif contre quantitatif",
        "Notes contre montants en dollars (ALE)"
      ],
      [
        "Matrice des risques",
        "Probabilité × impact"
      ],
      [
        "Inhérent contre résiduel",
        "Avant les contrôles contre après les contrôles"
      ],
      [
        "Appétit contre tolérance",
        "Combien accepté contre variation permise"
      ],
      [
        "Propriétaire du risque",
        "L'activité, pas la sécurité"
      ],
      [
        "ALE 50 k$ × 0,5 ARO",
        "25 k$ justifient des contrôles moins chers"
      ],
      [
        "Résultats de la BIA",
        "Fonctions critiques, RTO/RPO, dépendances"
      ],
      [
        "MTD",
        "Le RTO doit tenir dedans"
      ],
      [
        "BCP contre DRP",
        "Propriété affaires contre informatique ; DRP ⊂ BCP"
      ],
      [
        "Chaud / tiède / froid",
        "Prêt / heures / espace vide"
      ],
      [
        "Incrémentielle contre différentielle",
        "Depuis la dernière sauvegarde contre depuis la dernière complète"
      ],
      [
        "Échelle des tests",
        "Sur table → fonctionnel → interruption complète"
      ]
    ],
    "examples": [
      {
        "code": "ID du risque : R-014\nScénario :     Un rançongiciel chiffre les serveurs de fichiers via l'hameçonnage\nProbabilité :  Probable (4/5)\nImpact :       Majeur (4/5)          -> Risque inhérent 16 (Élevé)\nContrôles :    EDR, sauvegardes hors ligne, formation anti-hameçonnage\nRésiduel :     Possible (3) x Modéré (3) = 9 (Moyen)\nTraitement :   Atténuer ; responsable DSI ; revue trimestrielle",
        "explanation": "Le registre consigne le risque inhérent, les contrôles et le risque résiduel, avec un responsable. La direction décide ensuite si le résiduel tient dans l'appétit.",
        "title": "Entrée qualitative au registre des risques"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-30 Rev. 1 : guide pour mener des évaluations des risques",
        "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
      },
      {
        "title": "NIST SP 800-37 Rev. 2 : référentiel de gestion des risques",
        "url": "https://csrc.nist.gov/pubs/sp/800/37/r2/final"
      },
      {
        "title": "Institut FAIR — analyse factorielle du risque d'information",
        "url": "https://www.fairinstitute.org/"
      }
    ],
    "learn": [
      {
        "body": [
          "Les évaluations qualitatives notent les risques élevé, moyen ou faible — rapide et peu coûteux. Les évaluations quantitatives y mettent des nombres : l'espérance de perte unique multipliée par le taux annualisé d'occurrence donne l'espérance de perte annualisée en dollars. Utilisez le qualitatif pour la vitesse, le quantitatif quand il faut justifier un budget.",
          "Une matrice des risques trace la probabilité contre l'impact, de sorte que le coin rouge — probabilité élevée fois impact élevé — exige une action en premier. Le risque inhérent est ce que vous affrontez avant les contrôles ; le risque résiduel est ce qui reste après. Le but n'est jamais un risque zéro ; c'est un risque résiduel égal ou inférieur à l'appétit fixé par la direction.",
          "Quatre réponses existent pour tout risque : l'atténuer avec des contrôles, le transférer avec une assurance ou l'externalisation, l'accepter avec une approbation formelle, ou l'éviter en arrêtant l'activité. L'acceptation est une décision documentée avec une date d'expiration, pas de la négligence — et le transfert ne supprime jamais votre responsabilité résiduelle."
        ],
        "heading": "Mesurer le risque et y répondre"
      },
      {
        "body": [
          "L'analyse d'impact sur l'activité identifie les fonctions critiques, fixe pour chacune les objectifs de délai et de point de reprise, et cartographie les dépendances dont elles ont besoin. Ses résultats — pas l'intuition de quiconque — pilotent le budget de continuité. La durée maximale d'interruption tolérée coiffe le tout : le RTO doit tenir dans le MTD, sinon la reprise n'est que du théâtre.",
          "Le plan de continuité d'activité garde toute l'organisation en marche et appartient à la direction d'affaires ; le plan de reprise après sinistre restaure les systèmes informatiques et appartient à l'informatique. Le DRP est un sous-ensemble du BCP. La planification de la relève nomme des remplaçants formés pour chaque rôle critique, parce que les incidents n'attendent pas le retour de l'unique expert.",
          "Appariez les sites alternatifs au RTO : les sites chauds tournent prêts pour une reprise en secondes à minutes, les sites tièdes exigent des heures, les sites froids sont un espace vide pour des reconstructions de plusieurs jours. Séparez géographiquement les sites principal et de reprise — un sinistre régional ne doit pas emporter les deux — et pensez aux réseaux électriques et aux plaines inondables, pas seulement au kilométrage."
        ],
        "heading": "Analyse d'impact et continuité"
      },
      {
        "body": [
          "Les sauvegardes complètes copient tout ; l'incrémentielle copie les changements depuis la dernière sauvegarde de tout type (rapide au quotidien, lente à restaurer) ; la différentielle copie les changements depuis la dernière complète (la voie médiane). Alignez la fréquence des sauvegardes sur l'objectif de point de reprise — une bande hebdomadaire ne peut pas servir un RPO de quatre heures.",
          "Testez le réalisme par étapes : les exercices sur table parlent d'un scénario, les exercices fonctionnels basculent réellement les systèmes, les tests d'interruption complète font tourner l'activité depuis le site alternatif. Montez graduellement, parce que les tests les plus réalistes risquent une vraie perturbation. Testez les générateurs en charge chaque mois — un générateur non testé est un espoir, pas un contrôle.",
          "La continuité vit ou meurt par la communication : qui contacte qui, par quels canaux hors bande, avec des messages pré-rédigés pour le personnel, les clients, les régulateurs et les médias. Répétez les arbres d'appels — les gens changent de numéro, et un exercice trouve les branches mortes avant 2 h du matin."
        ],
        "heading": "Sauvegardes, tests et communication"
      }
    ],
    "overview": [
      "La sécurité existe pour gérer le risque, pas pour l'éliminer — et le risque est un langage d'affaires, pas technique. Les dirigeants décident combien de risque accepter ; votre travail est de le mesurer honnêtement, de le chiffrer en dollars ou en notes claires, et de le ramener à la ligne qu'ils ont tracée.",
      "Cette leçon couvre la façon dont les risques sont évalués et traités, ce que produit une analyse d'impact sur l'activité, et comment la planification de la continuité garde l'organisation en vie quand les contrôles échouent."
    ]
  },
  "cy-governance": {
    "cheatSheet": [
      [
        "HIPAA",
        "PHI ; notification de compromission sous 60 jours"
      ],
      [
        "SOX 404",
        "Informatique contrôlée pour l'information financière"
      ],
      [
        "CCPA/CPRA",
        "Savoir, supprimer, refuser la vente"
      ],
      [
        "PCI DSS",
        "12 familles ; le volume fixe SAQ contre ROC"
      ],
      [
        "Droits RGPD",
        "Accès, rectification, effacement, portabilité, opposition"
      ],
      [
        "RMF du NIST",
        "Préparer→Catégoriser→Sélectionner→Mettre en œuvre→Évaluer→Autoriser→Surveiller"
      ],
      [
        "27001 contre 27002",
        "SMSI certifiable contre code de pratique"
      ],
      [
        "CIS IG1/2/3",
        "Hygiène de base → mature"
      ],
      [
        "Critères SOC 2",
        "Sécurité + D, IT, C, VP"
      ],
      [
        "Gouverner CSF 2.0",
        "Contexte, stratégie de risque, chaîne d'approvisionnement"
      ],
      [
        "Mots de passe 800-63B",
        "Longs, pas de rotation forcée, vérification des listes compromises"
      ],
      [
        "Audit interne contre externe",
        "Direction/continu contre régulateurs/ponctuel"
      ],
      [
        "Minimisation / limitation des finalités",
        "Seulement ce qu'il faut / seulement pourquoi collecté"
      ],
      [
        "Responsable contre sous-traitant",
        "Décide pourquoi contre agit sur instructions"
      ],
      [
        "Risque de quatrième partie",
        "Les fournisseurs de vos fournisseurs"
      ],
      [
        "Exigences d'un SLA",
        "Niveaux, mesure, remèdes"
      ]
    ],
    "examples": [
      {
        "code": "Politique        « Tout accès distant doit utiliser MFA. »        (obligatoire, haut niveau)\nNorme            « MFA doit être FIDO2 ou application d'authentification. »  (obligatoire, précis)\nProcédure        « 1. Ouvrir le portail  2. Enrôler la clé  3. Tester ... »  (étapes obligatoires)\nLigne directrice « Gardez une clé de secours en lieu sûr. »        (recommandé)",
        "explanation": "Les politiques énoncent l'intention et sont approuvées par la direction ; les normes et procédures les rendent mesurables ; les lignes directrices sont des conseils.",
        "title": "Politique, norme, procédure, ligne directrice"
      }
    ],
    "further_reading": [
      {
        "title": "Texte intégral du RGPD",
        "url": "https://gdpr-info.eu/"
      },
      {
        "title": "NIST SP 800-53 Rev. 5 : contrôles de sécurité et de vie privée",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
      },
      {
        "title": "Normes PCI DSS",
        "url": "https://www.pcisecuritystandards.org/standards/pci-dss/"
      }
    ],
    "learn": [
      {
        "body": [
          "HIPAA protège les informations de santé détenues par les entités couvertes et leurs associés d'affaires, avec notification de compromission sous 60 jours. Sarbanes-Oxley exige une information financière fiable, ce qui force des systèmes informatiques contrôlés au titre de la section 404. La règle de sauvegarde GLBA exige des programmes de sécurité écrits dans les institutions financières — définies assez largement pour inclure les concessionnaires automobiles offrant du financement.",
          "La CCPA/CPRA de Californie accorde aux consommateurs les droits de savoir, de supprimer et de refuser la vente ou le partage de leurs données personnelles. FERPA protège les dossiers scolaires des étudiants. FISMA fait catégoriser, contrôler, évaluer, autoriser et surveiller en continu les systèmes fédéraux via le référentiel de gestion des risques du NIST.",
          "PCI DSS est une norme de l'industrie, pas une loi — mais ses douze familles d'exigences lient quiconque manipule des données de cartes, et le volume de transactions décide si vous vous auto-évaluez ou faites face à un rapport de conformité sur site. Le RGPD ajoute les droits des personnes concernées — accès, rectification, effacement, portabilité, opposition — et la directive ePrivacy superpose le consentement aux cookies."
        ],
        "heading": "Le paysage de la conformité"
      },
      {
        "body": [
          "Le référentiel de gestion des risques du NIST se déroule en sept étapes, l'autorisation étant une décision de risque explicite.",
          {
            "stack": {
              "items": [
                {
                  "badge": "1",
                  "does": "Fixer le contexte, les rôles et la stratégie de risque avant tout travail sur le système.",
                  "name": "Préparer"
                },
                {
                  "badge": "2",
                  "does": "Noter le système selon l'impact d'une perte de confidentialité, d'intégrité ou de disponibilité.",
                  "name": "Catégoriser"
                },
                {
                  "badge": "3",
                  "does": "Choisir une référence de contrôles et l'adapter.",
                  "name": "Sélectionner"
                },
                {
                  "badge": "4",
                  "does": "Mettre les contrôles en place et les documenter.",
                  "name": "Mettre en œuvre"
                },
                {
                  "badge": "5",
                  "does": "Tester que les contrôles fonctionnent comme prévu.",
                  "name": "Évaluer"
                },
                {
                  "badge": "6",
                  "does": "Un haut responsable accepte explicitement le risque résiduel.",
                  "name": "Autoriser"
                },
                {
                  "badge": "7",
                  "does": "Surveiller les contrôles et le risque en continu, et réévaluer en cas de changement.",
                  "name": "Surveiller"
                }
              ],
              "title": "Référentiel de gestion des risques du NIST (SP 800-37)"
            }
          },
          "ISO 27001 énonce les exigences certifiables d'un système de management de la sécurité de l'information ; ISO 27002 est le code de pratique compagnon, et ISO 27701 étend les deux à la vie privée.",
          "Les contrôles CIS v8 organisent dix-huit contrôles en groupes de mise en œuvre : IG1 est l'hygiène cyber de base que toute organisation devrait atteindre, IG2 et IG3 ajoutent de la profondeur pour les matures. SOC 2 rapporte sur cinq critères de services de confiance — Sécurité plus Disponibilité, Intégrité du traitement, Confidentialité et Vie privée au besoin — sous la norme d'audit SSAE 18.",
          "Le CSF 2.0 du NIST a ajouté Gouverner comme sixième fonction de haut niveau, plaçant le contexte organisationnel, la stratégie de risque et la surveillance de la chaîne d'approvisionnement au-dessus des cinq originales.",
          {
            "stack": {
              "items": [
                {
                  "badge": "GV",
                  "does": "Contexte organisationnel, stratégie de risque, politique et surveillance de la chaîne d'approvisionnement ; se situe au-dessus des cinq autres.",
                  "name": "Gouverner",
                  "tag": "Nouveau en 2.0"
                },
                {
                  "badge": "ID",
                  "does": "Comprendre les actifs, les risques et le contexte d'affaires.",
                  "name": "Identifier"
                },
                {
                  "badge": "PR",
                  "does": "Mesures qui limitent ou contiennent un incident.",
                  "name": "Protéger"
                },
                {
                  "badge": "DE",
                  "does": "Trouver rapidement les événements de cybersécurité.",
                  "name": "Détecter"
                },
                {
                  "badge": "RS",
                  "does": "Agir sur un incident détecté.",
                  "name": "Répondre"
                },
                {
                  "badge": "RC",
                  "does": "Restaurer les capacités et les services.",
                  "name": "Rétablir"
                }
              ],
              "title": "Fonctions du CSF 2.0 du NIST"
            }
          },
          "Pour le cloud, la matrice de contrôles cloud de la CSA cartographie les contrôles des fournisseurs vers ISO, SOC 2 et d'autres, et FedRAMP normalise l'autorisation pour l'usage cloud fédéral américain."
        ],
        "heading": "Les référentiels qui organisent la sécurité"
      },
      {
        "body": [
          "Ne collectez et ne conservez que ce dont vous avez besoin — la minimisation des données réduit à la fois le rayon d'impact d'une compromission et le fardeau de conformité — et ne l'utilisez qu'aux fins collectées, ce qui est la limitation des finalités. Connaissez vos régimes de données : les PII identifient une personne, les PHI sont des données de santé, les PCI sont des données de titulaires de cartes, chacune déclenchant des lois et des manipulations différentes.",
          "La souveraineté des données signifie que les données répondent aux lois du lieu où elles résident, pilotant les choix de résidence et de région cloud. Le droit à l'effacement est facile à promettre et difficile à livrer : chaque copie doit être trouvée dans les sauvegardes, journaux, analyses et systèmes des fournisseurs. La vraie anonymisation échappe au champ du RGPD ; la simple dé-identification, où la ré-identification reste possible, n'y échappe pas.",
          "Intégrez la vie privée dès le départ plutôt que de la greffer après. Le responsable du traitement décide des finalités et des moyens et porte la responsabilité première ; le sous-traitant n'agit que sur instructions. Déplacer des données personnelles au-delà des frontières exige une décision d'adéquation, des clauses contractuelles types ou des règles d'entreprise contraignantes — et un traitement à haut risque déclenche d'abord une analyse d'impact relative à la protection des données."
        ],
        "heading": "Principes de vie privée et droits sur les données"
      },
      {
        "body": [
          "Les politiques fixent l'intention : l'utilisation acceptable définit le comportement permis et les conséquences ; la rétention des données fixe combien de temps chaque type vit et comment il meurt ; le BYOD repose sur l'enrôlement MDM plus la conteneurisation ; et la politique IR autorise, le plan organise, le playbook exécute. NIST 800-63B a modernisé la pensée des mots de passe : phrases de passe longues, pas de rotation forcée sans cause, et vérifications contre les listes compromises.",
          "Les audits internes servent la direction et peuvent tourner en continu ; les audits externes servent les régulateurs ou les clients et sont ponctuels. Un bon périmètre énonce objectifs, systèmes, période et critères avant le travail de terrain. Les constatations signifient qu'un contrôle a échoué et exigent des réponses datées ; l'audit continu remplace l'échantillonnage annuel par des tests automatisés toujours actifs.",
          "Examinez les fournisseurs avant de signer — posture de sécurité, santé financière, preuves de conformité, historique d'incidents — parce que le levier s'évapore après la signature du contrat. Exigez des clauses de droit d'audit, définissez des SLA avec mesure et remèdes (pas des souhaits), et rappelez-vous le risque de quatrième partie : les fournisseurs de vos fournisseurs, que vous n'avez jamais examinés. Débarquez complètement — les comptes VPN orphelins de fournisseurs sont une voie de compromission classique."
        ],
        "heading": "Politiques, audits et risque tiers"
      }
    ],
    "overview": [
      "Quelqu'un doit décider ce que « suffisamment sûr » signifie, le prouver aux externes et garder les fournisseurs honnêtes. C'est la gouvernance : les lois qui vous contraignent, les référentiels qui vous organisent, les audits qui vous vérifient et les contrats qui lient vos tiers.",
      "Cette leçon cartographie le paysage de conformité que Security+ teste — HIPAA, SOX, PCI DSS, RGPD et compagnie — plus les référentiels, les principes de vie privée et les pratiques de risque fournisseur qui transforment la politique en preuve."
    ]
  },
  "secplus-soc-scenarios": {
    "cheatSheet": [
      [
        "Ordre de triage",
        "Contenir → enquêter → rétablir"
      ],
      [
        "Voyage impossible",
        "Deux endroits à la fois = compromission jusqu'à preuve du contraire"
      ],
      [
        "Bombardement push",
        "Beaucoup d'invites puis une approbation ; tuer la session"
      ],
      [
        "Corrélation",
        "Des signaux faibles se composent en indicateurs forts"
      ],
      [
        "Réglage des alertes",
        "Resserrer le périmètre, mesurer, jamais simplement supprimer"
      ],
      [
        "Chute silencieuse d'EPS",
        "Trou d'ingestion — une panne de détection"
      ],
      [
        "Niveaux de rétention",
        "Chaud 90 j / tiède mois / froid archive de conformité"
      ],
      [
        "Méthode de chasse",
        "Hypothèse + référence + enquête sur les écarts"
      ],
      [
        "Graduation SOAR",
        "Alerte seulement → humain dans la boucle → autonome"
      ],
      [
        "Bonne relève",
        "Chronologie, IoC, questions ouvertes, prochaines étapes"
      ],
      [
        "MTTD / MTTR",
        "Mesurer jusqu'à reprise complète, pas au confinement"
      ],
      [
        "NTP",
        "La synchronisation d'horloge est un contrôle de sécurité pour la corrélation"
      ]
    ],
    "examples": [
      {
        "code": "Scénario : des utilisateurs signalent des pop-ups ; l'EDR montre de nombreux hôtes\n           contactant un nouveau domaine toutes les 5 minutes.\n\nÉtape 1  Que se passe-t-il ?   Balisage -> C2 probable\nÉtape 2  Que demande-t-on ?    « MEILLEURE première action »\nÉtape 3  Éliminer :            tout réimager (trop tôt), ignorer (faux)\nÉtape 4  Réponse :             bloquer le domaine et isoler les hôtes touchés",
        "explanation": "Identifiez l'attaque, puis lisez exactement ce que la question demande : premier, meilleur ou plus probable. Le confinement vient habituellement avant l'éradication.",
        "title": "Travailler une question de scénario"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "Sigma — format de signature générique pour systèmes SIEM",
        "url": "https://github.com/SigmaHQ/sigma"
      },
      {
        "title": "SANS Internet Storm Center",
        "url": "https://isc.sans.edu/"
      }
    ],
    "learn": [
      {
        "body": [
          "Le triage répond à une question : est-ce malveillant, et est-ce encore actif ? Jusqu'à le savoir, la posture défendable est le confinement — désactiver le compte, isoler l'hôte, révoquer les sessions. L'enquête se poursuit ensuite sans que l'attaquant observe ou se propage. Chaque minute d'accès authentifié de l'attaquant est une perte de données potentielle.",
          "Le voyage impossible est de la physique, pas de la politique : un compte à deux endroits à la fois est compromis jusqu'à preuve du contraire, et aucune assurance d'un gestionnaire ne l'emporte. Le bombardement de notifications push, le mouvement latéral vers un contrôleur de domaine et le balisage partagent le même indice — un comportement de machine qu'aucune explication humaine ne justifie. Vérifiez après le confinement, jamais avant.",
          "La corrélation est la raison d'être des SIEM : un échec de connexion depuis un nouveau pays signifie peu seul, mais un échec suivi d'un succès depuis ce pays suivi d'un gros téléchargement est un motif. Entraînez-vous à lire des combinaisons, pas des alertes."
        ],
        "heading": "Triage : contenir d'abord, enquêter ensuite"
      },
      {
        "body": [
          "La fatigue des alertes est un échec de processus avec une correction technique : les règles bruyantes ont besoin de précision, pas de suppression. Resserrez le périmètre de la règle — exigez une connexion admin, excluez les sources connues bonnes, ajoutez de la corrélation — puis mesurez pendant deux semaines. Fermer en masse est un problème de culture que le réglage seul ne corrigera pas.",
          "Le pipeline de journaux est invisible jusqu'à ce qu'il casse : collecteurs et transmetteurs, analyse, normalisation, rétention chaude/tiède/froide. Une chute silencieuse d'EPS ou un flux non analysé après une mise à niveau de micrologiciel est une panne de détection — traitez-la comme telle, corrigez l'analyseur et réinjectez depuis les journaux bruts pour que le trou reste cherchable.",
          "Mesurez les résultats, pas le bruit : taux de vrais positifs, délai moyen de détection et de réponse jusqu'à reprise complète, et causes répétées. Le volume d'alertes mesure à quel point le SOC est bruyant ; MTTD/MTTR mesure à quel point il est bon."
        ],
        "heading": "Réglage, pipelines et métriques honnêtes"
      },
      {
        "body": [
          "La chasse aux menaces part d'une hypothèse et d'une référence : énumérez un mécanisme sur tout le parc et enquêtez sur les valeurs aberrantes. Compter en pile les tâches planifiées ou les abonnements WMI fonctionne parce que l'activité légitime se répète des milliers de fois — les attaquants se cachent dans les écarts rares.",
          "Les relèves de quart sont là où les enquêtes meurent. Une bonne relève documente la chronologie, les IoC, ce qui a été bloqué et, crucialement, ce qui n'a pas encore été vérifié — persistance, mouvement latéral — avec des prochaines étapes explicites. Les hypothèses non dites deviennent des suivis manqués.",
          "SOAR gagne sa place sur le travail à haut volume et faible jugement : triage d'hameçonnage, enrichissement, billetterie, blocage d'IoC. Les nouvelles automatisations passent d'alerte seulement à humain dans la boucle puis autonome selon le rayon d'impact — un faux positif dans un playbook d'isolation automatique est une panne que vous avez causée vous-même."
        ],
        "heading": "Chasse, relèves et couche humaine"
      }
    ],
    "overview": [
      "Les opérations de sécurité sont la discipline qui transforme des signaux en décisions sous pression. Chaque scénario de cette leçon est un jugement qu'un analyste affronte réellement : une alerte qui pourrait n'être rien ou tout, une règle bruyante que tout le monde a appris à ignorer, un utilisateur qui jure qu'il « naviguait juste ». Le bon geste est rarement le geste technique d'abord — c'est le geste opérationnel : contenir, vérifier, escalader, communiquer.",
      "Cette leçon couvre le triage et la corrélation SIEM, le réglage des alertes, les playbooks SOAR, les pipelines de journaux et la rétention, les hypothèses de chasse aux menaces, ainsi que les relèves et métriques qui gardent un SOC honnête. Si les decks de fondamentaux vous ont appris le vocabulaire, ces scénarios vous apprennent les réflexes."
    ]
  }
};
