// Traduction fr-FR (français de France) des leçons Ingénierie réseau —
// source d'auteur uniquement, lue par scripts/export-content.mjs. Ne
// jamais importer depuis le code de l'application : les corps premium
// traduits passent par l'API de contenu avec droit d'accès, comme
// l'anglais (net-osi, leçon gratuite, est regroupée comme l'anglais).
// Structure strictement parallèle à ../network.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes et le code
// restent en anglais ; les libellés illustratifs sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'net-osi': {
    overview: [
      "Chaque conversation réseau, du chargement d'une page web à un commutateur qui transmet une trame, peut se décrire en couches. Les modèles vous donnent un vocabulaire commun (« c'est un problème de couche 2 ») et une façon systématique de diagnostiquer, du câble vers le haut.",
      "Cette leçon couvre les sept couches OSI et ce qui vit à chacune, le modèle TCP/IP en quatre couches utilisé en pratique, le nom de l'unité de données à chaque couche (la PDU) et l'encapsulation.",
    ],
    learn: [
      {
        heading: 'Les sept couches OSI',
        body: [
          "Chaque conversation réseau — une page qui se charge, un fichier qui traverse un océan — descend à travers sept couches, chacune avec un seul travail bien fait. Les trois supérieures servent directement les logiciels ; les quatre inférieures déplacent les données.",
          { stack: {
            title: 'Le modèle OSI, de haut en bas',
            items: [
              { badge: 'L7', name: 'Application', tag: 'Données', does: 'Là où vivent les utilisateurs : les protocoles que vos applications parlent chaque jour.', examples: 'HTTP, DNS, SMTP', word: 'Automatiquement' },
              { badge: 'L6', name: 'Présentation', tag: 'Données', does: "Traduit pour que les deux extrémités se comprennent : encodage, compression, chiffrement.", examples: 'TLS, JPEG, UTF-8', word: 'Passe' },
              { badge: 'L5', name: 'Session', tag: 'Données', does: 'Ouvre, entretient et ferme proprement les conversations entre applications.', examples: 'RPC, NetBIOS', word: 'Se' },
              { badge: 'L4', name: 'Transport', tag: 'Segment / Datagramme', does: "Livraison de bout en bout, aiguillée vers la bonne application par le numéro de port.", examples: 'TCP, UDP, ports', word: 'Tout' },
              { badge: 'L3', name: 'Réseau', tag: 'Paquet', does: 'Transporte les paquets entre réseaux, en choisissant les chemins à travers les routeurs.', examples: 'IP, ICMP, routeurs', word: 'Réseau' },
              { badge: 'L2', name: 'Liaison de données', tag: 'Trame', does: 'Organise les bits en trames adressées par adresse MAC.', examples: 'Ethernet, MAC, commutateurs', word: 'Le' },
              { badge: 'L1', name: 'Physique', tag: 'Bits', does: 'Déplace les bits bruts sous forme d’impulsions électriques, de lumière ou d’ondes radio.', examples: 'Câbles, connecteurs, concentrateurs', word: 'Pour' },
            ],
            mnemonic: { lead: 'Des générations d’ingénieurs ont mémorisé l’ordre, du câble vers le haut, avec une seule phrase :', fromBottom: true },
          } },
        ],
      },
      {
        heading: 'PDU et encapsulation',
        body: [
          "Chaque couche nomme différemment son unité de données — son unité de données de protocole (PDU) : bits à la couche 1, trames à la couche 2, paquets à la couche 3, et segments à la couche 4 quand TCP les livre de façon fiable, datagrammes quand UDP les envoie au mieux (best-effort).",
          "À mesure que les données descendent la pile, chaque couche enveloppe ce qu'elle a reçu dans son propre en-tête — la couche 2 ajoute aussi une fin de trame (trailer) — imbriquant des enveloppes dans des enveloppes. C'est l'encapsulation. À destination, le processus s'inverse : chaque couche retire son en-tête et passe la charge utile vers le haut jusqu'à ce que le message d'origine émerge intact. Un routeur le démontre en miniature : il jette la trame arrivante, lit l'IP de destination dans le paquet qu'elle contient, puis construit une trame neuve pour le porter sur le lien suivant.",
        ],
      },
      {
        heading: 'Le modèle TCP/IP',
        body: [
          "Internet lui-même fonctionne sur un plan plus léger : quatre couches, chacune absorbant une ou plusieurs couches OSI. Les couleurs correspondent aux couches OSI ci-dessus.",
          { stack: {
            title: 'Le modèle TCP/IP et ses équivalents OSI',
            items: [
              { badge: '4', name: 'Application', tag: 'OSI L5–L7', tone: 7, does: 'Replie les trois couches supérieures OSI en une seule.', examples: 'HTTP, DNS, SMTP, TLS' },
              { badge: '3', name: 'Transport', tag: 'OSI L4', tone: 4, does: "S'aligne directement sur la couche 4 OSI.", examples: 'TCP, UDP' },
              { badge: '2', name: 'Internet', tag: 'OSI L3', tone: 3, does: 'Correspond à la couche 3 OSI : adressage et routage.', examples: 'IP, ICMP' },
              { badge: '1', name: 'Liaison', tag: 'OSI L1–L2', tone: 1, does: "Parfois appelée accès réseau ; absorbe les deux couches basses OSI.", examples: 'Ethernet, Wi-Fi' },
            ],
          } },
          "Chaque protocole que vous configurerez jamais vit dans ce modèle — pourtant les ingénieurs parlent encore OSI au quotidien, parce que « c'est un problème de couche 2 » ou « ça échoue à la couche 7 » dit exactement à un collègue où regarder.",
        ],
      },
      {
        heading: 'Erreurs fréquentes : confondre les modèles',
        body: [
          "Le piège classique de l'examen est de nommer la mauvaise couche pour un équipement ou un protocole. Un commutateur transmet les trames par adresse MAC, il vit donc à la couche 2 ; un routeur transmet les paquets par adresse IP, il vit donc à la couche 3. Un « commutateur de couche 3 » est un commutateur auquel on a ajouté le routage — le nom décrit la fonction supplémentaire, pas une promotion.",
          "Les protocoles piègent de la même façon. Le DNS résout les noms pour les applications, c'est donc la couche 7, même s'il voyage généralement sur UDP à la couche 4. TLS chiffre la conversation, ce qui le place à la couche 6, la couche présentation — ni couche 7, ni couche 4, même s'il se situe entre les deux dans le modèle TCP/IP.",
          "Quand une question demande « quelle couche ? », répondez par le travail accompli, pas par la marque sur le boîtier : l'adressage par MAC est la couche 2, l'adressage par IP la couche 3, le choix de l'application par le port la couche 4. Le modèle est une carte de travaux, et le travail vous dit la couche.",
        ],
      },
    ],
    architecture: {
      caption: "L'encapsulation à mesure que les données descendent la pile. Chaque couche enveloppe celle du dessus avec son propre en-tête (Ethernet ajoute aussi une fin FCS) ; le destinataire les retire en sens inverse.",
      diagram: [
        'Couche 7-5  Données                              [ requête HTTP ]',
        'Couche 4    Segment                    [ en-tête TCP | requête HTTP ]',
        'Couche 3    Paquet            [ en-tête IP | en-tête TCP | requête HTTP ]',
        'Couche 2    Trame   [ en-tête Eth | en-tête IP | en-tête TCP | requête HTTP ] + FCS',
        'Couche 1    Bits    0101 1001 0111 0100 ... sur le câble, la fibre ou la radio',
      ].join('\n'),
    },
    examples: [
      {
        title: 'Diagnostiquer couche par couche',
        code: 'Couche 1  voyant de lien allumé ? câble/Wi-Fi connecté ?\nCouche 2  ip link / arp -a        adresses MAC visibles ?\nCouche 3  ping 192.168.1.1        la passerelle répond ? ping 1.1.1.1\nCouche 4  Test-NetConnection shop.example.com -Port 443\nCouche 7  nslookup shop.example.com ; curl -I https://shop.example.com',
        explanation: "Travaillez de bas en haut : si vous pouvez pinguer 1.1.1.1 mais pas un nom, le problème est le DNS, pas le câble.",
      },
    ],
    cheatSheet: [
      ['L1 Physique', 'Bits, câbles, signaux, concentrateurs'],
      ['L2 Liaison de données', 'Trames, adresses MAC, commutateurs'],
      ['L3 Réseau', 'Paquets, adresses IP, routeurs'],
      ['L4 Transport', 'Segments (TCP) / datagrammes (UDP), ports'],
      ['L5 Session', 'Ouvrir et fermer les sessions applicatives'],
      ['L6 Présentation', 'Encodage, compression, chiffrement (TLS)'],
      ['L7 Application', 'HTTP, DNS, SMTP'],
      ['Encapsulation', 'Chaque couche ajoute un en-tête en descendant'],
      ['Modèle TCP/IP', 'Liaison, Internet, Transport, Application'],
    ],
    further_reading: [
      { title: 'RFC 1122: Requirements for Internet Hosts — Communication Layers', url: 'https://www.rfc-editor.org/info/rfc1122/' },
      { title: 'CompTIA Network+ Certification', url: 'https://www.comptia.org/en-us/certifications/network/' },
      { title: 'Cloudflare Learning Center — What is the OSI model?', url: 'https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/' },
    ],
  },
  'net-ports': {
    overview: [
      "Un numéro de port dit à l'hôte destinataire à quel service un segment est destiné. Connaître les ports courants vous permet de lire les règles de pare-feu, de repérer le trafic suspect et de répondre à une grande part des questions Network+ et Security+.",
      "Cette leçon couvre TCP face à UDP, la poignée de main en trois temps et les ports bien connus regroupés par fonction — chacun avec son nom complet, pour que les acronymes cessent d'être une soupe de lettres — y compris quels protocoles en clair remplacer par des versions sécurisées.",
    ],
    learn: [
      {
        heading: 'TCP et UDP',
        body: [
          "TCP (Transmission Control Protocol) est orienté connexion. Il ouvre une connexion par une poignée de main en trois temps (SYN, SYN-ACK, ACK), numérote chaque octet, accuse réception, retransmet les pertes et livre les données dans l'ordre. Il ferme par des échanges FIN/ACK, ou brutalement par RST (reset).",
          "UDP (User Datagram Protocol) est sans connexion et au mieux (best-effort) : pas de poignée de main, pas d'accusés de réception, pas d'ordre. Il est donc plus léger et plus rapide, ce qui convient aux requêtes DNS, à la VoIP, à la vidéo et aux protocoles qui gèrent eux-mêmes la fiabilité, comme QUIC (HTTP/3 fonctionne sur UDP 443).",
        ],
      },
      {
        heading: 'Accès à distance',
        body: [
          "L'administration à distance est la cible la plus précieuse du réseau ; ses ports méritent donc le plus d'examen. L'administration chiffrée est non négociable ; tout ce qui est en clair ici est un constat.",
          { stack: {
            title: "Ports d'accès à distance",
            items: [
              { badge: '22', name: 'SSH — Secure Shell', tag: 'TCP', tone: 4, does: "Shell à distance chiffré et cheval de bataille sécurisé de l'administration. Il transporte aussi SFTP (SSH File Transfer Protocol) et SCP (Secure Copy Protocol) : un seul port couvre le shell et le transfert de fichiers.", examples: 'Remplace Telnet et FTP' },
              { badge: '23', name: 'Telnet — Teletype Network', tag: 'TCP', tone: 4, does: "Shell à distance non chiffré d'une autre époque. Noms d'utilisateur, mots de passe et chaque frappe traversent le câble en clair.", examples: 'Constat : remplacer par SSH' },
              { badge: '3389', name: 'RDP — Remote Desktop Protocol', tag: 'TCP', tone: 4, does: "Le bureau à distance graphique de Microsoft. Puissant pour l'administration, dangereux quand il est exposé.", examples: "Ne jamais exposer à internet ; utiliser un VPN" },
            ],
          } },
        ],
      },
      {
        heading: 'Transfert de fichiers',
        body: [
          "Déplacer des fichiers semble banal jusqu'à ce que l'on réalise que les plus vieux protocoles le font en clair — identifiants et données confondus. Sachez lesquels sont sûrs et lesquels sont hérités.",
          { stack: {
            title: 'Ports de transfert de fichiers',
            items: [
              { badge: '20/21', name: 'FTP — File Transfer Protocol', tag: 'TCP', tone: 3, does: "Le protocole classique de transfert de fichiers : le port 21 porte le canal de contrôle, le port 20 porte les données en mode actif. Tout — y compris la connexion — est en clair.", examples: 'Remplacer par SFTP sur 22' },
              { badge: '445', name: 'SMB — Server Message Block', tag: 'TCP', tone: 3, does: "Le partage de fichiers et d'imprimantes Windows, le protocole derrière les lecteurs réseau mappés. Une cible favorite des vers rançongiciels.", examples: "Bloquer à la frontière internet" },
              { badge: '69', name: 'TFTP — Trivial File Transfer Protocol', tag: 'UDP', tone: 3, does: "Un cousin épuré et non authentifié de FTP, utilisé pour pousser micrologiciels et configurations vers les équipements réseau. Simple, rapide et confiant — par conception, pas par accident.", examples: "UDP parce qu'il est léger" },
            ],
          } },
        ],
      },
      {
        heading: 'Trafic web',
        body: [
          "Le web, c'est deux ports, et la différence entre eux est celle entre une conversation privée et une carte postale.",
          { stack: {
            title: 'Ports web',
            items: [
              { badge: '80', name: 'HTTP — Hypertext Transfer Protocol', tag: 'TCP', tone: 7, does: "Trafic web non chiffré. Acceptable pour du contenu public et non sensible ; inacceptable pour les connexions ou quoi que ce soit de personnel.", examples: 'Rediriger vers 443' },
              { badge: '443', name: 'HTTPS — HTTP Secure', tag: 'TCP', tone: 7, does: "HTTP enveloppé dans TLS (Transport Layer Security) : chiffré, authentifié, et le défaut du web moderne. HTTP/3 (QUIC) utilise aussi 443, mais sur UDP.", examples: 'TLS = chiffrement + identité' },
            ],
          } },
        ],
      },
      {
        heading: 'Messagerie',
        body: [
          "La messagerie, c'est trois travaux — envoyer entre serveurs, soumettre depuis les clients et récupérer vers les clients — et chaque travail a son port. Les confondre est un piège classique d'examen.",
          { stack: {
            title: 'Ports de messagerie',
            items: [
              { badge: '25', name: 'SMTP — Simple Mail Transfer Protocol', tag: 'TCP', tone: 6, does: "Livraison de courrier de serveur à serveur sur internet. Les clients soumettent le nouveau courrier sur 587, et la variante chiffrée héritée SMTPS utilise 465.", examples: '25 relais, 587 soumission, 465 SMTPS' },
              { badge: '110', name: 'POP3 — Post Office Protocol v3', tag: 'TCP', tone: 6, does: "Récupère le courrier en le téléchargeant, historiquement en supprimant la copie serveur. Simple, mais un seul appareil finit par détenir la boîte. La variante chiffrée POP3S utilise 995.", examples: 'Modèle télécharger-et-supprimer' },
              { badge: '143', name: 'IMAP — Internet Message Access Protocol', tag: 'TCP', tone: 6, does: "Récupère le courrier en le laissant sur le serveur, pour que téléphone, portable et webmail restent synchronisés. Le défaut moderne des clients. La variante chiffrée IMAPS utilise 993.", examples: 'Modèle synchronisation ; 993 avec TLS' },
            ],
          } },
        ],
      },
      {
        heading: 'Services de nom, d’adresse et d’heure',
        body: [
          "Ces trois-là sont la plomberie invisible : sans eux, rien ne se résout, rien ne reçoit d'adresse et rien ne s'accorde sur l'heure — et l'authentification casse en silence.",
          { stack: {
            title: "Ports des services d'infrastructure",
            items: [
              { badge: '53', name: 'DNS — Domain Name System', tag: 'UDP/TCP', tone: 2, does: "Traduit les noms en adresses IP. La plupart des requêtes voyagent en UDP ; TCP gère les transferts de zone entre serveurs et les réponses trop grosses pour un datagramme.", examples: 'Requêtes UDP, transferts de zone TCP' },
              { badge: '67/68', name: 'DHCP — Dynamic Host Configuration Protocol', tag: 'UDP', tone: 2, does: "Distribue automatiquement les adresses IP. Le serveur écoute sur 67, le client sur 68 — la conversation est un échange DORA en quatre temps (Discover, Offer, Request, Acknowledge).", examples: 'Serveur 67, client 68' },
              { badge: '123', name: 'NTP — Network Time Protocol', tag: 'UDP', tone: 2, does: "Garde les horloges synchronisées sur le réseau. L'heure exacte n'est pas cosmétique : l'authentification Kerberos échoue quand les horloges dérivent, et la corrélation des journaux en analyse forensique en dépend.", examples: 'Kerberos exige des horloges synchronisées' },
            ],
          } },
        ],
      },
      {
        heading: 'Administration et annuaires',
        body: [
          "Les protocoles qui surveillent le réseau et les annuaires qui savent qui est chacun. Les deux transportent des données sensibles ; les deux ont donc des variantes chiffrées que l'on attend de vous que vous nommiez.",
          { stack: {
            title: "Ports d'administration et d'annuaires",
            items: [
              { badge: '161', name: 'SNMP — Simple Network Management Protocol', tag: 'UDP', tone: 1, does: "Surveille et administre les équipements réseau. Les gestionnaires interrogent les agents sur 161 ; les agents envoient des alertes non sollicitées (traps) sur 162. Les versions 1 et 2c utilisent des chaînes de communauté en clair — utilisez SNMPv3 pour le chiffrement et l'authentification.", examples: '161 interrogation, 162 traps, v3 chiffre' },
              { badge: '514', name: 'Syslog — System Logging Protocol', tag: 'UDP', tone: 1, does: "La façon standard pour les équipements d'envoyer leurs journaux à un collecteur central. Le syslog simple est en UDP et non chiffré ; enveloppé dans TLS, il passe couramment à 6514/TCP.", examples: '6514/TCP avec TLS' },
              { badge: '389', name: 'LDAP — Lightweight Directory Access Protocol', tag: 'TCP', tone: 1, does: "Interroge les services d'annuaire comme Active Directory : qui est cet utilisateur, à quels groupes appartient-il. La variante chiffrée LDAPS l'enveloppe dans TLS sur 636.", examples: '389 en clair, 636 avec TLS' },
            ],
          } },
        ],
      },
    ],
    examples: [
      {
        title: 'Voir ce qui écoute, et tester un port',
        code: [
          '# Windows : ports en écoute avec le PID du processus propriétaire',
          'netstat -ano | findstr LISTENING',
          '',
          '# Linux : sockets TCP/UDP en écoute et processus',
          'ss -tulpn',
          '',
          '# Tester si un port TCP distant répond (PowerShell)',
          'Test-NetConnection 10.0.0.5 -Port 3389',
        ].join('\n'),
        explanation: "Comparez ce qui écoute avec ce qui devrait écouter : un 23 ou un 3389 inattendu mérite une enquête.",
      },
    ],
    cheatSheet: [
      ['22 TCP', 'SSH — Secure Shell (aussi SFTP, SCP)'],
      ['23 TCP', 'Telnet — Teletype Network (en clair : remplacer par SSH)'],
      ['20/21 TCP', 'FTP — File Transfer Protocol, contrôle / données (en clair)'],
      ['69 UDP', 'TFTP — Trivial File Transfer Protocol'],
      ['445 TCP', 'SMB — Server Message Block (partage Windows)'],
      ['80 / 443', 'HTTP / HTTPS — Hypertext Transfer Protocol (Secure)'],
      ['25 / 587 / 465', 'SMTP — Simple Mail Transfer Protocol / soumission / SMTPS'],
      ['110 / 995', 'POP3 — Post Office Protocol v3 (995 chiffré)'],
      ['143 / 993', 'IMAP — Internet Message Access Protocol (993 chiffré)'],
      ['53 UDP+TCP', 'DNS — Domain Name System (TCP pour les transferts de zone)'],
      ['67/68 UDP', 'DHCP — Dynamic Host Configuration Protocol, serveur / client'],
      ['123 UDP', 'NTP — Network Time Protocol'],
      ['161/162 UDP', 'SNMP — Simple Network Management Protocol, interrogation / traps'],
      ['514 UDP', 'Syslog (6514/TCP avec TLS)'],
      ['389 / 636', 'LDAP — Lightweight Directory Access Protocol / LDAPS'],
      ['3389 TCP', 'RDP — Remote Desktop Protocol'],
      ['SYN, SYN-ACK, ACK', 'Poignée de main TCP en trois temps'],
      ['DORA', 'DHCP : Discover, Offer, Request, Acknowledge'],
    ],
    further_reading: [
      { title: 'IANA — Service Name and Transport Protocol Port Number Registry', url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml' },
      { title: 'RFC 6335: IANA Procedures for the Management of the Service Name and Port Number Registry', url: 'https://www.rfc-editor.org/info/rfc6335/' },
      { title: 'CompTIA Network+ Certification', url: 'https://www.comptia.org/en-us/certifications/network/' },
    ],
  },
  'net-devices-media': {
    overview: [
      "Avant que tout protocole compte, le trafic a besoin de quelque chose sur quoi voyager et d'équipements pour le déplacer. Choisir le bon câble, connaître ses limites et comprendre ce que chaque équipement fait du trafic sont les fondements de toute conception réseau et de bien des appels de diagnostic.",
      "Cette leçon couvre les concentrateurs, commutateurs, routeurs et répartiteurs de charge, les domaines de collision et de diffusion, les supports cuivre et fibre, les connecteurs, l'alimentation par Ethernet (PoE) et les topologies courantes.",
    ],
    learn: [
      {
        heading: 'Équipements et domaines',
        body: [
          "Un concentrateur (hub) est un équipement de couche 1 qui répète chaque signal sur tous les ports : tous les équipements attachés partagent donc un seul domaine de collision. Les concentrateurs sont obsolètes. Un commutateur est un équipement de couche 2 qui apprend quelle adresse MAC vit sur quel port et ne transmet chaque trame que là où elle doit aller : chaque port de commutateur est donc son propre domaine de collision.",
          "Un commutateur inonde quand même les diffusions (broadcasts) vers tous les ports du même VLAN : tout le commutateur (par VLAN) est donc un seul domaine de diffusion. Un routeur est un équipement de couche 3 qui transmet les paquets entre réseaux par adresse IP et ne transmet pas les diffusions : chaque interface de routeur sépare donc les domaines de diffusion.",
          "Un répartiteur de charge (load balancer) distribue le trafic entrant entre plusieurs serveurs, améliorant la disponibilité et la montée en charge, et termine souvent TLS.",
        ],
      },
      {
        heading: 'Cuivre et fibre',
        body: [
          "L'Ethernet en paires torsadées (Cat 5e, Cat 6, Cat 6a) se termine par des connecteurs RJ45 ; RJ11 est le connecteur téléphonique, plus petit. Les liaisons Ethernet cuivre sont limitées à 100 mètres. Le Cat 6 ne porte 10 Gbit/s que jusqu'à environ 55 mètres, tandis que le Cat 6a porte 10 Gbit/s sur les 100 mètres entiers.",
          "La fibre est insensible aux interférences électriques et va bien plus loin. La fibre monomode utilise un laser et un cœur étroit pour atteindre des kilomètres ; la fibre multimode utilise un cœur plus large pour des liaisons plus courtes dans les bâtiments et les centres de données. Les connecteurs fibre courants comprennent LC et SC.",
          "L'alimentation par Ethernet (Power over Ethernet, PoE) fournit l'alimentation par le câble de données aux téléphones, points d'accès sans fil et caméras : 802.3af (PoE), 802.3at (PoE+) et 802.3bt (PoE++), chacun fournissant plus de puissance que le précédent.",
        ],
      },
      {
        heading: 'Topologies',
        body: [
          "Dans une topologie en étoile, chaque nœud se connecte à un équipement central ; la plupart des réseaux locaux Ethernet sont une étoile, ou une hiérarchie d'étoiles, autour de commutateurs. Un maillage complet connecte chaque nœud à tous les autres, donnant le plus de redondance mais exigeant n(n-1)/2 liens ; il est donc généralement réservé au cœur du réseau ou au WAN.",
        ],
      },
      {
        heading: "L'infrastructure physique : baies, panneaux de brassage et alimentation",
        body: [
          "Chaque équipement de cette leçon vit dans une baie. L'espace en baie se mesure en unités de rack : 1U vaut 44,45 mm, et l'armoire du schéma ci-dessous fait 42U — 2 010 mm de haut, 600 mm de large (la norme 19 pouces) et 1 000 mm de profondeur, avec 1 867 mm de hauteur utile et une charge statique admissible jusqu'à 1 500 kg. Les équipements se vissent sur les rails avant ; des portes perforées et des plateaux de ventilateurs (deux à quatre ventilateurs de 120/140 mm) font circuler l'air d'avant en arrière, et des chemins de gestion de câbles gardent les liaisons propres.",
          "Un panneau de brassage est l'extrémité permanente de chaque liaison cuivre. Le câble venu du mur ou du plafond se termine sur les blocs de raccordement 110 à l'arrière — raccordé selon l'ordre de câblage T568A ou T568B (les deux ne diffèrent que par la paire verte et la paire orange ; choisissez une norme et utilisez-la partout) — et la face avant compte 48 ports RJ45 numérotés. De courts cordons de brassage relient ces ports au commutateur. Déplacer un équipement, c'est déplacer un cordon, jamais re-terminer un câble : c'est tout l'objet du câblage structuré.",
          "L'alimentation dans la baie vient d'une PDU (unité de distribution d'alimentation) : 8, 12 ou 24 prises dans une réglette 1U ou une barre verticale 0U, avec protection contre les surtensions et supervision à distance en option. Planifiez l'alimentation comme vous planifiez les ports — une baie pleine de commutateurs et de serveurs qui fait sauter son disjoncteur est à l'arrêt aussi sûrement qu'une baie au câble coupé.",
        ],
      },
    ],
    examples: [
      {
        title: 'Table MAC du commutateur contre table de routage du routeur',
        code: 'Switch# show mac address-table\nVlan  Mac Address       Type     Ports\n10    a4bb.6d12.3401    DYNAMIC  Gi0/3\n\nRouter# show ip route\nC   192.168.10.0/24 is directly connected, Gi0/0\nS*  0.0.0.0/0 [1/0] via 203.0.113.1',
        explanation: "Un commutateur transmet les trames par adresse MAC au sein d'un réseau ; un routeur transmet les paquets par adresse IP entre réseaux.",
      },
    ],
    cheatSheet: [
      ['Concentrateur (hub)', 'L1 : répète tout ; un seul domaine de collision'],
      ['Commutateur', 'L2 : transmet par MAC ; chaque port un domaine de collision'],
      ['Routeur', 'L3 : transmet par IP ; sépare les domaines de diffusion'],
      ['Répartiteur de charge', 'Répartit le trafic entre serveurs'],
      ['100 m', 'Longueur maximale d’une liaison Ethernet cuivre'],
      ['Cat 6a', '10 Gbit/s jusqu’à 100 m (Cat 6 : ~55 m)'],
      ['Fibre monomode', 'Laser, cœur étroit, des kilomètres'],
      ['Fibre multimode', 'Cœur plus large, liaisons plus courtes'],
      ['RJ45 / RJ11', 'Ethernet / téléphone'],
      ['PoE : af / at / bt', 'PoE / PoE+ / PoE++'],
      ['Liens en maillage complet', 'n(n-1)/2'],
      ['1U', '44,45 mm de hauteur en baie ; une armoire 42U fait environ 2 m.'],
      ['Panneau de brassage', 'Extrémité permanente des liaisons cuivre : raccordement arrière, RJ45 avant.'],
      ['T568A contre T568B', 'Deux ordres de câblage ; choisissez-en un et utilisez-le partout.'],
      ['PDU', 'Distribution d’alimentation en baie : 8, 12 ou 24 prises.'],
    ],
    further_reading: [
      { title: 'IEEE 802.3 Ethernet Working Group', url: 'https://www.ieee802.org/3/' },
      { title: 'RFC 826: An Ethernet Address Resolution Protocol', url: 'https://www.rfc-editor.org/info/rfc826/' },
      { title: 'CompTIA Network+ Certification', url: 'https://www.comptia.org/en-us/certifications/network/' },
    ],
  },
  'net-ip-subnet': {
    overview: [
      "Le découpage en sous-réseaux est le calcul derrière chaque plan IP, chaque règle de pare-feu et chaque table de routage. Il paraît intimidant jusqu'à ce que l'on voie que ce n'est que compter en puissances de deux ; il devient alors l'un des points les plus rapides à gagner à un examen.",
      "Cette leçon couvre les préfixes et masques CIDR, le comptage des hôtes, la recherche des adresses de réseau et de diffusion, les plages privées et spéciales, le NAT et les bases IPv6 que tout administrateur doit connaître.",
    ],
    learn: [
      {
        heading: 'CIDR, masques et nombre d’hôtes',
        body: [
          "Une adresse IPv4 fait 32 bits. Le préfixe CIDR dit combien de bits de tête forment la partie réseau : dans /24, les 24 premiers bits sont le réseau et les 8 restants l'hôte. Le masque de sous-réseau écrit la même chose en décimal pointé : /24 vaut 255.255.255.0, et /27 vaut 255.255.255.224, parce que le dernier octet est 11100000.",
          "Hôtes utilisables = 2^(bits d'hôte) − 2, puisque la première adresse est l'adresse de réseau et la dernière celle de diffusion. Un /24 a 8 bits d'hôte : 256 − 2 = 254. Un /26 en a 6 : 64 − 2 = 62. Un /30 en a 2 : 4 − 2 = 2, la taille classique des liens point à point (la RFC 3021 y autorise aussi /31).",
        ],
      },
      {
        heading: 'Adresses de réseau et de diffusion : la méthode de la taille de bloc',
        body: [
          "La taille de bloc est 256 moins l'octet intéressant du masque. Pour /26, le masque se termine par 192 : les blocs font donc 256 − 192 = 64 adresses : .0, .64, .128, .192.",
          "Pour placer 192.168.10.64/26, trouvez le bloc où elle tombe : de .64 à .127. L'adresse de réseau est donc 192.168.10.64, celle de diffusion 192.168.10.127, et les hôtes vont de .65 à .126.",
        ],
      },
      {
        heading: 'Adresses privées, spéciales et traduites',
        body: [
          "La RFC 1918 réserve trois plages privées qui ne sont pas routées sur internet : 10.0.0.0/8, 172.16.0.0/12 (de 172.16.0.0 à 172.31.255.255) et 192.168.0.0/16.",
          "127.0.0.1 est l'adresse de bouclage IPv4. Un hôte affichant 169.254.x.x s'est donné une adresse APIPA parce que DHCP a échoué : vérifiez le serveur DHCP, l'épuisement de l'étendue, le câblage ou le VLAN.",
          "Le NAT traduit les adresses privées en une adresse publique à la frontière ; le PAT (traduction d'adresses par port) permet à de nombreux hôtes de partager une seule IP publique en suivant les ports source. Le NAT cache les adresses mais n'est pas, à lui seul, une mesure de sécurité.",
        ],
      },
      {
        heading: 'L’essentiel d’IPv6',
        body: [
          "Les adresses IPv6 font 128 bits, écrites en huit groupes de quatre chiffres hexadécimaux. Les zéros de tête d'un groupe peuvent être omis, et une suite de groupes entièrement nuls peut être remplacée par `::`. Le bouclage est `::1`.",
          "Chaque interface IPv6 a automatiquement une adresse locale au lien (link-local) dans `fe80::/10`, qui n'est jamais routée. SLAAC (autoconfiguration d'adresse sans état) permet à un hôte de construire sa propre adresse globale à partir des annonces de routeur ; DHCPv6 est l'alternative avec état.",
        ],
      },
    ],
    examples: [
      {
        title: 'Exemple guidé : 192.168.10.64/26',
        code: [
          'Préfixe       /26  -> 26 bits de réseau, 6 bits d’hôte',
          'Masque        255.255.255.192',
          'Taille de bloc 256 - 192 = 64   -> blocs .0 .64 .128 .192',
          'Réseau        192.168.10.64',
          'Premier hôte  192.168.10.65',
          'Dernier hôte  192.168.10.126',
          'Diffusion     192.168.10.127',
          'Utilisables   2^6 - 2 = 62 hôtes',
        ].join('\n'),
        explanation: "Les mêmes quatre étapes fonctionnent pour tout préfixe : bits d'hôte, taille de bloc, trouver le bloc, puis premier, dernier et diffusion.",
      },
      {
        title: "Vérifier l'adressage d'un hôte",
        code: [
          'ipconfig /all          # Windows : adresse, masque, passerelle, DNS, serveur DHCP',
          'ip addr                # Linux : adresses par interface (IPv4 et IPv6)',
          'ip route               # Linux : table de routage et passerelle par défaut',
        ].join('\n'),
        explanation: "Une adresse 169.254 ou une passerelle par défaut absente ici signifie généralement que DHCP n'a jamais répondu.",
      },
    ],
    cheatSheet: [
      ['Hôtes utilisables', '2^(bits d’hôte) − 2'],
      ['/24 · /26 · /30', '254 · 62 · 2 hôtes'],
      ['Masque /27', '255.255.255.224'],
      ['Taille de bloc', '256 − octet intéressant du masque'],
      ['RFC 1918', '10/8, 172.16/12, 192.168/16'],
      ['169.254.x.x', 'APIPA : DHCP a échoué'],
      ['127.0.0.1 / ::1', 'Bouclage IPv4 / IPv6'],
      ['Longueur IPv6', '128 bits (IPv4 : 32)'],
      ['fe80::/10', 'Locale au lien IPv6'],
      ['SLAAC', 'Autoconfiguration IPv6 depuis les annonces de routeur'],
      ['PAT', 'De nombreux hôtes privés partagent une IP publique par les ports'],
    ],
    further_reading: [
      { title: 'RFC 4632: Classless Inter-domain Routing (CIDR)', url: 'https://www.rfc-editor.org/info/rfc4632/' },
      { title: 'RFC 8200: Internet Protocol, Version 6 (IPv6) Specification', url: 'https://www.rfc-editor.org/info/rfc8200/' },
      { title: 'IANA — IPv4 Address Space Registry', url: 'https://www.iana.org/assignments/ipv4-address-space/ipv4-address-space.xhtml' },
    ],
  },
  'net-services-wireless': {
    overview: [
      "Les utilisateurs ne voient jamais le DNS ni DHCP jusqu'à ce qu'ils cassent, et alors plus rien ne fonctionne. Le sans-fil est désormais la façon par défaut dont la plupart des appareils se connectent. Ensemble, ces services décident si les gens peuvent entrer sur le réseau et y trouver quoi que ce soit une fois dedans.",
      "Cette leçon couvre les types d'enregistrements DNS, la façon dont DHCP distribue les adresses (et les relaie entre sous-réseaux), les normes et canaux Wi-Fi, et la sécurisation du sans-fil avec WPA3 et 802.1X.",
    ],
    learn: [
      {
        heading: 'Enregistrements DNS',
        body: [
          "Le DNS traduit les noms en adresses, mais « traduit » couvre plusieurs travaux différents : résolutions directes, alias, routage du courrier, résolutions inverses et texte de politique. Chaque travail a son type d'enregistrement, et l'examen attend de vous que vous les associez sans hésiter.",
          { stack: {
            title: "Types d'enregistrements DNS",
            items: [
              { badge: 'A', name: 'A — Address', tag: 'direct', tone: 2, does: "Associe un nom d'hôte à son adresse IPv4. L'enregistrement de travail : quand vous tapez un nom dans un navigateur, c'est généralement ce qui revient.", examples: 'Le type le plus interrogé' },
              { badge: 'AAAA', name: 'AAAA — IPv6 Address', tag: 'direct', tone: 2, does: "Associe un nom d'hôte à son adresse IPv6. Quatre A parce qu'une adresse IPv6 fait 128 bits — quatre fois les 32 bits d'IPv4.", examples: 'Adresse 128 bits, quatre A' },
              { badge: 'CNAME', name: 'CNAME — Canonical Name', tag: 'alias', tone: 3, does: "Fait d'un nom un alias pointant vers un autre nom, qui se résout ensuite par son propre enregistrement A ou AAAA. Un CNAME ne peut pas siéger au sommet de la zone (example.com lui-même) — c'est pourquoi beaucoup de fournisseurs offrent un type ALIAS.", examples: 'Jamais au sommet' },
              { badge: 'MX', name: 'MX — Mail Exchange', tag: 'courrier', tone: 6, does: "Nomme les serveurs qui acceptent le courrier d'un domaine. Chaque enregistrement MX porte une valeur de préférence, et la plus basse est préférée : le courrier essaie d'abord la plus basse et descend la liste.", examples: 'La préférence la plus basse gagne' },
              { badge: 'PTR', name: 'PTR — Pointer', tag: 'inverse', tone: 1, does: "Résolution inverse : associe une adresse IP à un nom. Les enregistrements PTR vivent dans les zones spéciales in-addr.arpa (IPv4) et ip6.arpa, et les serveurs de courrier les vérifient pour lutter contre le spam.", examples: 'IP vers nom, in-addr.arpa' },
              { badge: 'TXT', name: 'TXT — Text', tag: 'politique', tone: 5, does: "Contient du texte libre. La sécurité du courrier vit ici : les politiques SPF, DKIM et DMARC sont toutes des enregistrements TXT, comme les chaînes de vérification de domaine que les services vous demandent de publier.", examples: 'SPF, DKIM, DMARC vivent ici' },
            ],
          } },
        ],
      },
      {
        heading: 'DHCP',
        body: [
          "Un client obtient son adresse par quatre messages, retenus sous le sigle DORA : Discover, Offer, Request, Acknowledge. Discover et Request sont des diffusions du client, parce qu'il n'a pas encore d'adresse.",
          "Les routeurs ne transmettent pas les diffusions : un serveur DHCP central servant de nombreux sous-réseaux a donc besoin d'un relais DHCP (appelé IP helper chez Cisco) sur l'interface de routeur de chaque sous-réseau. Le relais transmet les diffusions au serveur en unicast.",
        ],
      },
      {
        heading: 'Normes et canaux Wi-Fi',
        body: [
          "Les amendements 802.11 sont arrivés à peu près une époque à la fois, chacun échangeant bande, vitesse ou ingéniosité contre le saut suivant. La Wi-Fi Alliance les a ensuite numérotés rétroactivement : 802.11n est devenu Wi-Fi 4, et tout ce qui suit suit le même compte — c'est ce que l'examen utilise désormais.",
          { stack: {
            title: 'Normes Wi-Fi',
            items: [
              { badge: 'a', name: '802.11a', tag: '5 GHz · 54 Mbit/s', tone: 1, does: "La première norme 5 GHz (1999), en OFDM. Rapide pour son époque mais jamais largement adoptée — les radios 5 GHz précoces coûtaient cher, et 802.11b a gagné le marché à sa place.", examples: "« a » pour au-dessus : la bande au-dessus de 2,4 GHz" },
              { badge: 'b', name: '802.11b', tag: '2,4 GHz · 11 Mbit/s', tone: 2, does: "Le Wi-Fi grand public d'origine (1999) : 2,4 GHz, 11 Mbit/s, DSSS. La plus longue portée des normes héritées, mais elle partage le 2,4 GHz avec fours à micro-ondes, Bluetooth et téléphones sans fil : les interférences sont un mode de vie.", examples: 'b = basique : le plancher à 11 Mbit/s' },
              { badge: 'g', name: '802.11g', tag: '2,4 GHz · 54 Mbit/s', tone: 3, does: "A apporté les vitesses OFDM de 54 Mbit/s à la bande 2,4 GHz (2003). Rétrocompatible avec 802.11b — mais un client b sur le réseau force des mécanismes de protection qui ralentissent toute la cellule : les réseaux mixtes tournent bien en dessous des vitesses g seul.", examples: 'Vitesse g, bande b ; les clients b la plombent' },
              { badge: 'n', name: '802.11n — Wi-Fi 4', tag: '2,4/5 GHz · ~600 Mbit/s', tone: 4, does: "La première norme MIMO (2009) : antennes multiples et flux spatiaux, agrégation de canaux de 40 MHz et fonctionnement sur les deux bandes. L'agrégation de trames a réduit la surcharge. Plafond théorique autour de 600 Mbit/s avec quatre flux.", examples: 'n = nouvelles antennes : premier MIMO' },
              { badge: 'ac', name: '802.11ac — Wi-Fi 5', tag: '5 GHz · ~6,9 Gbit/s', tone: 5, does: "5 GHz uniquement (2013), avec des canaux plus larges de 80 et 160 MHz, une modulation 256-QAM plus dense, la formation de faisceau (beamforming) et le MU-MIMO descendant — un point d'accès parlant à plusieurs clients à la fois au lieu d'à tour de rôle.", examples: "5 GHz uniquement — l'examen adore ça" },
              { badge: 'ax', name: '802.11ax — Wi-Fi 6', tag: '2,4/5 GHz · ~9,6 Gbit/s', tone: 6, does: "L'efficacité plutôt que la vitesse brute (2019). OFDMA découpe un canal en unités de ressource pour que de nombreux clients partagent une transmission — du covoiturage plutôt qu'une voiture par voie. Ajoute le MU-MIMO montant, la coloration BSS pour ignorer les réseaux voisins, le 1024-QAM et le temps de réveil cible pour la batterie des objets connectés. Wi-Fi 6E est la même norme étendue à la bande propre des 6 GHz.", examples: '6E = bande 6 GHz' },
              { badge: 'be', name: '802.11be — Wi-Fi 7', tag: '2,4/5/6 GHz · ~46 Gbit/s', tone: 7, does: "Fonctionnement multi-lien (2024) : un client se connecte simultanément en 2,4, 5 et 6 GHz pour le débit et la résilience. Ajoute des canaux de 320 MHz et le 4096-QAM, poussant le plafond théorique près de 46 Gbit/s.", examples: 'MLO : trois bandes à la fois' },
            ],
          } },
          "Dans la bande 2,4 GHz, seuls les canaux 1, 6 et 11 ne se chevauchent pas (aux États-Unis) : planifiez donc les points d'accès sur ces trois canaux pour éviter les interférences co-canal et canal adjacent.",
          "Le SSID est simplement le nom du réseau. Le cacher n'est pas une mesure de sécurité : le nom apparaît toujours dans les sondes des clients.",
        ],
      },
      {
        heading: "Le point d'accès",
        body: [
          "Un point d'accès est une radio avec un port Ethernet : il relie les clients Wi-Fi au réseau local câblé. L'unité d'entreprise du schéma ci-dessous est un disque à montage au plafond, de 220 mm de diamètre, avec des modules radio séparés pour 2,4 GHz et 5/6 GHz et un réseau d'antennes MIMO 4×4 — quatre flux spatiaux sur chaque bande, rayonnant dans toutes les directions (360°). Un processeur fait tourner le contrôleur Wi-Fi, et un seul câble porte données et alimentation : 2,5 GbE avec PoE (802.3af/at).",
          "L'anneau lumineux LED est l'état en un coup d'œil : bleu fixe pendant le démarrage, vert fixe quand il est opérationnel, jaune clignotant pendant le provisionnement, rouge fixe en cas d'erreur ou de panne. L'emplacement fait la moitié du travail — monté haut et au centre d'un plafond, une unité couvre 200 à 350 m² et 256 utilisateurs simultanés ou plus ; une étude de couverture vaut mieux que deviner.",
          "En entreprise, les points d'accès sont administrés, pas configurés un par un : un contrôleur (ou une console cloud) pousse les SSID, les canaux et le micrologiciel vers chaque unité, et chaque unité applique WPA3 et 802.1X comme le décrit la leçon. C'est pourquoi le point d'accès est l'authentificateur en 802.1X — c'est la porte que chaque client sans fil doit franchir.",
        ],
      },
      {
        heading: 'Sécuriser le sans-fil',
        body: [
          "Utilisez WPA3 aujourd'hui. WPA3-Personal remplace la poignée de main à clé pré-partagée par SAE, qui résiste au devinage de mot de passe hors ligne ; WPA3-Enterprise authentifie chaque utilisateur avec 802.1X. WEP et le WPA d'origine sont cassés.",
          "802.1X est le contrôle d'accès réseau basé sur les ports, utilisé sur les ports de commutateur câblés comme sur le Wi-Fi. Il a trois rôles : le supplicant (le client), l'authentificateur (le commutateur ou le point d'accès) et le serveur d'authentification (généralement RADIUS). Aucun trafic ne passe tant que le serveur n'a pas approuvé le client.",
        ],
      },
    ],
    examples: [
      {
        title: 'Interroger les enregistrements directement',
        code: [
          'nslookup -type=MX example.com',
          'dig example.com AAAA +short',
          'dig -x 8.8.8.8 +short          # résolution inverse (PTR)',
          'dig example.com TXT +short     # enregistrements SPF / vérification',
        ].join('\n'),
        explanation: "Interroger un type d'enregistrement directement montre exactement ce que le DNS renvoie, en contournant les caches des applications.",
      },
      {
        title: 'Relais DHCP sur une interface de routeur (Cisco IOS)',
        code: ['interface Vlan20', ' ip address 10.20.0.1 255.255.255.0', ' ip helper-address 10.0.0.10'].join('\n'),
        explanation: "Les clients du VLAN 20 diffusent Discover ; le routeur le transmet au serveur DHCP en 10.0.0.10.",
      },
    ],
    cheatSheet: [
      ['A / AAAA', 'Nom → IPv4 / IPv6'],
      ['CNAME', 'Alias vers un autre nom (pas au sommet)'],
      ['MX', 'Serveurs de courrier ; la préférence la plus basse gagne'],
      ['PTR', 'Résolution inverse, IP → nom'],
      ['TXT', 'SPF, DKIM, DMARC, vérification'],
      ['DORA', 'Discover, Offer, Request, Acknowledge'],
      ['Relais DHCP / IP helper', 'Transmet les diffusions DHCP entre sous-réseaux'],
      ['802.11a / b / g', '5 GHz 54 Mbit/s / 2,4 GHz 11 Mbit/s / 2,4 GHz 54 Mbit/s'],
      ['802.11n (Wi-Fi 4)', 'Premier MIMO, double bande, ~600 Mbit/s'],
      ['802.11ac (Wi-Fi 5)', '5 GHz uniquement, MU-MIMO descendant, ~6,9 Gbit/s'],
      ['802.11ax / be', 'Wi-Fi 6 / Wi-Fi 7 (6E ajoute le 6 GHz)'],
      ['1, 6, 11', 'Canaux 2,4 GHz sans chevauchement (États-Unis)'],
      ['WPA3 (SAE)', 'Sécurité Wi-Fi actuelle ; WEP/WPA cassés'],
      ['802.1X', 'Supplicant, authentificateur, serveur RADIUS'],
      ["Point d'accès", 'Relie les clients Wi-Fi au réseau local câblé.'],
      ['MIMO 4×4', 'Quatre flux spatiaux sur chaque bande.'],
      ['PoE', 'Alimentation et données sur un seul câble Ethernet.'],
      ['Anneau LED', 'Bleu démarrage, vert en service, jaune provisionnement, rouge panne.'],
    ],
    further_reading: [
      { title: 'RFC 1035: Domain Names — Implementation and Specification', url: 'https://www.rfc-editor.org/info/rfc1035/' },
      { title: 'RFC 2131: Dynamic Host Configuration Protocol', url: 'https://www.rfc-editor.org/info/rfc2131/' },
      { title: 'IEEE 802.11 Wireless LAN Working Group', url: 'https://www.ieee802.org/11/' },
    ],
  },
  'net-troubleshoot': {
    overview: [
      "Le diagnostic est la compétence pour laquelle les employeurs paient réellement, et c'est un quart de l'examen Network+. Une méthode constante vous empêche de changer trois choses à la fois sans jamais apprendre laquelle a corrigé le problème.",
      "Cette leçon couvre la méthodologie CompTIA en sept étapes, les outils en ligne de commande pour chaque couche, et comment relire les symptômes classiques jusqu'à leurs causes probables.",
    ],
    learn: [
      {
        heading: 'La méthode en sept étapes',
        body: [
          "La méthodologie de diagnostic de CompTIA se déroule en sept étapes. Travaillez-les dans l'ordre : sauter directement à une correction est la façon dont les pannes s'allongent.",
          { stack: {
            title: 'La méthodologie de diagnostic CompTIA',
            items: [
              { badge: '1', name: 'Identifier le problème', does: "Recueillir l'information, questionner les utilisateurs, identifier les symptômes, déterminer ce qui a changé récemment et reproduire le problème si vous le pouvez." },
              { badge: '2', name: 'Établir une théorie', does: "Établir une théorie de cause probable, en questionnant l'évidence." },
              { badge: '3', name: 'Tester la théorie', does: "Déterminer la cause ; si la théorie échoue, en établir une nouvelle ou escalader." },
              { badge: '4', name: "Plan d'action", does: "Établir un plan pour résoudre le problème et identifier ses effets potentiels." },
              { badge: '5', name: 'Mettre en œuvre', does: 'Mettre en œuvre la solution, ou escalader.' },
              { badge: '6', name: 'Vérifier', does: "Vérifier le fonctionnement complet du système et, le cas échéant, mettre en œuvre des mesures préventives." },
              { badge: '7', name: 'Documenter', does: 'Documenter les constats, les actions, les résultats et les leçons apprises.' },
            ],
          } },
        ],
      },
      {
        heading: 'Les outils, couche par couche',
        body: [
          "`ipconfig /all` (Windows) ou `ip addr` (Linux) montre l'adressage d'un hôte, sa passerelle et ses serveurs DNS. `ping` teste l'accessibilité, et `traceroute` (`tracert` sous Windows) montre chaque saut de routeur en envoyant des paquets avec des valeurs TTL croissantes et en recueillant les réponses ICMP Time Exceeded.",
          "`nslookup` ou le plus riche `dig` interrogent le DNS directement. `netstat` (ou `ss` sous Linux) liste les connexions et les ports en écoute ; `netstat -ano` sous Windows ajoute le PID du processus propriétaire. `arp -a` montre la table locale IP-vers-MAC, utile pour repérer les IP en double ou l'usurpation ARP.",
          "Wireshark (ou `tcpdump` en ligne de commande) capture les paquets pour une analyse approfondie. Des filtres d'affichage comme `tcp.port == 443` ou `ip.addr == 10.0.0.5` réduisent une capture à ce qui compte.",
        ],
      },
      {
        heading: 'Lire les symptômes',
        body: [
          "Les utilisateurs peuvent joindre des adresses IP mais pas des noms : un problème DNS. Vérifiez les réglages du serveur DNS, puis testez avec `nslookup`. Un lien avec beaucoup d'erreurs CRC : un problème de couche physique comme un mauvais câble, des interférences ou une incompatibilité de duplex ; commencez donc à la couche 1.",
          "Deux hôtes avec la même IP donnent une connectivité intermittente et des avertissements de conflit IP : vérifiez les étendues DHCP et les attributions statiques, et comparez la sortie de `arp -a`.",
        ],
      },
      {
        heading: 'Documenter au fur et à mesure',
        body: [
          "La dernière étape de la méthode, documenter les constats, actions et résultats, est celle que l'on saute le plus souvent et celle qui rapporte le plus. Une bonne note de ticket consigne le symptôme dans les mots de l'utilisateur, ce que vous avez testé et ce que chaque test a montré, le changement que vous avez fait et comment vous avez confirmé la correction. Quand la même panne revient le mois prochain, cette note transforme une heure de redécouverte en cinq minutes.",
          "La documentation vous protège aussi pendant la correction. Avant de changer une configuration, sauvegardez l'actuelle (copiez la running-config, exportez la politique de pare-feu) pour pouvoir revenir en arrière. Changez une chose à la fois et retestez après chaque changement ; si vous changez trois réglages à la fois et que le problème disparaît, vous ne savez pas lequel l'a corrigé, ni si les deux autres ont cassé autre chose.",
        ],
      },
    ],
    examples: [
      {
        title: 'Un contrôle de bas en haut depuis un client Windows',
        code: [
          'ipconfig /all              # 1. adresse, masque, passerelle, DNS valides ?',
          'ping 10.0.0.1              # 2. puis-je joindre ma passerelle par défaut ?',
          'ping 8.8.8.8               # 3. puis-je joindre internet par IP ?',
          'nslookup example.com       # 4. la résolution de noms fonctionne-t-elle ?',
          "tracert example.com        # 5. où s'arrête-t-il le long du chemin ?",
        ].join('\n'),
        explanation: "Chaque étape élimine une couche. Si l'étape 3 fonctionne et que l'étape 4 échoue, vous avez trouvé un problème DNS en moins d'une minute.",
      },
      {
        title: 'Ne capturer que le trafic qui vous intéresse',
        code: [
          'tcpdump -i eth0 -n host 10.0.0.5 and port 443 -w web.pcap',
          '',
          '# puis dans Wireshark, des filtres d’affichage comme :',
          'ip.addr == 10.0.0.5 && tcp.flags.reset == 1',
        ].join('\n'),
        explanation: "Capturez étroitement, puis filtrez : une rafale de resets TCP pointe vers un pare-feu ou une application qui refuse les connexions.",
      },
    ],
    cheatSheet: [
      ['1. Identifier', 'Recueillir l’info, questionner les utilisateurs, qu’est-ce qui a changé ?'],
      ['2. Théoriser', "Cause probable ; questionner l'évidence"],
      ['3. Tester', 'Confirmer la cause, ou nouvelle théorie / escalader'],
      ['4–5. Planifier, mettre en œuvre', 'Envisager les effets ; corriger ou escalader'],
      ['6. Vérifier', 'Fonctionnement complet ; mesures préventives'],
      ['7. Documenter', 'Constats, actions, résultats, leçons'],
      ['traceroute / tracert', 'Sauts via expiration du TTL'],
      ['nslookup / dig', 'Interroger le DNS directement'],
      ['netstat -ano / ss', 'Connexions, ports, PID'],
      ['arp -a', 'Table IP → MAC : doublons, usurpation'],
      ['Erreurs CRC élevées', 'Couche 1 : câble, interférences, duplex'],
      ['Les IP marchent, pas les noms', 'DNS'],
    ],
    further_reading: [
      { title: 'CompTIA Network+ Certification', url: 'https://www.comptia.org/en-us/certifications/network/' },
      { title: 'Wireshark documentation', url: 'https://www.wireshark.org/docs/' },
      { title: 'RFC 792: Internet Control Message Protocol', url: 'https://www.rfc-editor.org/info/rfc792/' },
    ],
  },
  'net-ops': {
    overview: [
      "Un réseau qui fonctionne aujourd'hui doit quand même être surveillé, documenté, changé en sécurité et récupéré quand quelque chose tombe. L'exploitation est ce qui le garde ainsi, et c'est là que la plupart des pannes réelles sont soit évitées, soit causées.",
      "Cette leçon couvre la supervision (SNMPv3, NetFlow, références de base), la haute disponibilité, les objectifs et sites de reprise après sinistre, les métriques de fiabilité, l'alimentation, la gestion des changements, le SD-WAN et l'infrastructure as code.",
    ],
    learn: [
      {
        heading: 'Supervision',
        body: [
          "SNMP interroge les équipements pour des compteurs comme le trafic d'interface, les erreurs et le processeur. Les versions 1 et 2c s'authentifient avec des chaînes de communauté en clair ; SNMPv3 ajoute authentification et chiffrement, utilisez-le donc. NetFlow (et IPFIX ou sFlow) enregistre les métadonnées du trafic : qui a parlé à qui, sur quels ports, et combien. C'est idéal pour la planification de capacité et pour repérer l'exfiltration de données.",
          "Une référence de base (baseline) est un enregistrement des performances normales. Vous ne pouvez ni reconnaître une anomalie, ni prouver une amélioration, sans savoir à quoi ressemble la normale.",
        ],
      },
      {
        heading: 'Haute disponibilité et alimentation',
        body: [
          "Dans une paire actif-actif, les deux nœuds servent le trafic ; en actif-passif, l'un attend que l'autre tombe. L'actif-actif exige une planification de capacité, car un seul nœud survivant doit porter toute la charge. Le MTBF (temps moyen entre pannes) décrit la fiabilité d'un composant ; le MTTR (temps moyen de réparation) décrit la vitesse à laquelle vous récupérez.",
          "Un onduleur (UPS) fournit une alimentation batterie de courte durée et une alimentation propre, comblant l'écart jusqu'à ce qu'un générateur prenne le relais pour les longues pannes.",
        ],
      },
      {
        heading: "Alimentation : l'onduleur et le générateur",
        body: [
          "Un onduleur est une batterie avec un travail : il fournit une alimentation batterie de courte durée et une alimentation propre, comblant l'écart jusqu'à ce qu'un générateur prenne le relais pour les longues pannes. L'unité en rack du schéma ci-dessous est un appareil 2U de 1 500 à 3 000 VA avec huit prises IEC C13 et une autonomie de 10 à 120 minutes à 50 % de charge, selon le modèle — et cette autonomie sert à un arrêt propre, pas à travailler pendant la panne.",
          "« Alimentation propre » est la moitié que l'on oublie : l'onduleur conditionne le secteur, lissant les creux et les baisses de tension, et bascule instantanément sur batterie lors d'une coupure, pour que les serveurs ne voient jamais l'écart. Quand la batterie faiblit, il signale aux serveurs (SNMP, web ou SSH) de s'arrêter proprement — hôtes de virtualisation, machines virtuelles, contrôleurs de domaine — au lieu de planter en pleine écriture. C'est la différence entre une panne et une corruption de données.",
          "Les modules de batterie sont échangeables à chaud — plomb-acide scellé (VRLA) ou lithium-ion (LiFePO4), 12 V par module — pour qu'une batterie morte soit remplacée sans arrêter l'onduleur. L'écran LCD frontal montre l'état, la charge et la batterie en un coup d'œil (l'exemple lit 32 % de charge, 58 minutes d'autonomie), et le port EPO — arrêt d'urgence de l'alimentation — coupe tout en une action, pour un incendie ou une inondation. Le générateur est le jeu long : il tourne des heures, mais il lui faut du temps pour démarrer et se stabiliser, et les minutes qu'il lui faut sont exactement l'écart que l'onduleur couvre.",
        ],
      },
      {
        heading: 'Objectifs et sites de reprise après sinistre',
        body: [
          "Le RPO (objectif de point de reprise) est la perte de données maximale acceptable, mesurée en temps : un RPO d'une heure signifie sauvegarder ou répliquer au moins toutes les heures. Le RTO (objectif de temps de reprise) est le temps maximal acceptable pour restaurer le service.",
          "Le RTO pilote le site de reprise. Un site chaud (hot site) est entièrement équipé avec des données à jour et peut prendre le relais presque immédiatement. Un site tiède (warm site) a le matériel mais pas les données à jour. Un site froid (cold site) n'offre que l'espace et l'alimentation : c'est le moins cher et le plus lent.",
        ],
      },
      {
        heading: 'Changement, automatisation et SD-WAN',
        body: [
          "La plupart des pannes suivent un changement. La gestion de configuration et des changements contrôle et documente les changements : relire, planifier, tester, et toujours avoir un plan de retour arrière.",
          "L'infrastructure as code définit la configuration réseau dans des fichiers versionnés, déployés avec des outils comme Ansible ou Terraform via des pipelines, pour que chaque changement soit répétable et relisible. Le SD-WAN est un WAN défini par logiciel qui aiguille le trafic entre liens haut débit, LTE et MPLS selon la politique et la qualité des liens en temps réel, administré de façon centralisée.",
        ],
      },
    ],
    examples: [
      {
        title: "Trouver où le trafic s'arrête",
        code: '$ traceroute -n 8.8.8.8\n 1  192.168.1.1   1.1 ms\n 2  10.20.0.1     8.4 ms\n 3  * * *\n 4  * * *\n$ mtr -rwc 50 8.8.8.8      # perte par saut sur 50 sondes',
        explanation: "Des délais dépassés à un saut qui continuent ensuite ne sont souvent qu'une limitation de débit ICMP ; une perte qui persiste jusqu'à destination pointe vers un vrai problème à ce saut ou après.",
      },
    ],
    cheatSheet: [
      ['SNMPv3', 'Ajoute authentification et chiffrement (v1/v2c en clair)'],
      ['NetFlow', 'Métadonnées de flux : qui, où, combien'],
      ['Référence de base', 'Performances normales de comparaison'],
      ['RPO', 'Perte de données maximale, en temps'],
      ['RTO', 'Temps maximal pour restaurer le service'],
      ['Site chaud / tiède / froid', 'Prêt maintenant / matériel seul / espace et alimentation'],
      ['MTBF / MTTR', 'Temps entre pannes / temps de réparation'],
      ['Actif-actif contre passif', 'Les deux servent contre un en attente'],
      ['Onduleur contre générateur', "Combler l'écart contre longues pannes"],
      ["Autonomie d'onduleur", '10–120 min à 50 % de charge : le temps d’arrêter proprement.'],
      ['EPO', "Arrêt d'urgence : coupe tout en une action."],
      ['Gestion des changements', 'Relire, planifier, plan de retour arrière'],
      ['SD-WAN', 'Aiguillage par politique sur liens mixtes'],
    ],
    further_reading: [
      { title: 'NIST SP 800-34 Rev. 1: Contingency Planning Guide', url: 'https://csrc.nist.gov/pubs/sp/800/34/r1/final' },
      { title: 'RFC 3411: An Architecture for Describing SNMP Management Frameworks', url: 'https://www.rfc-editor.org/info/rfc3411/' },
      { title: 'Prometheus documentation', url: 'https://prometheus.io/docs/introduction/overview/' },
    ],
  },
  'net-security': {
    overview: [
      "Les attaquants qui entrent sur un réseau, même comme invités, commencent souvent à la couche 2, où beaucoup de commutateurs font confiance par défaut. Une bonne sécurité réseau retire cette confiance, segmente ce qui reste et n'autorise que le trafic nécessaire.",
      "Cette leçon couvre les attaques classiques de couche 2 et leurs défenses de commutateur, le saut de VLAN, les jumeaux maléfiques (evil twins), la segmentation avec un sous-réseau filtré, les ACL et le moindre privilège, les VPN, le DDoS et le contrôle d'accès réseau.",
    ],
    learn: [
      {
        heading: 'Attaques de couche 2 et défenses',
        body: [
          "L'usurpation ARP (empoisonnement) envoie de fausses réponses ARP pour que la MAC de l'attaquant soit associée, par exemple, à l'IP de la passerelle, faisant de lui l'homme du milieu. L'inspection ARP dynamique (DAI) la bloque en vérifiant les messages ARP contre les associations connues.",
          "Un serveur DHCP pirate distribue une passerelle ou un serveur DNS malveillant. La surveillance DHCP (DHCP snooping) l'arrête en marquant quels ports peuvent envoyer des offres DHCP (les liaisons montantes de confiance), et elle construit la table d'associations que le DAI utilise.",
          "L'inondation MAC remplit la table CAM d'un commutateur d'adresses fausses pour qu'il retombe en inondation des trames sur tous les ports, comme un concentrateur. La sécurité des ports limite le nombre d'adresses MAC par port.",
        ],
      },
      {
        heading: 'Saut de VLAN et attaques sans fil',
        body: [
          "Le saut de VLAN (VLAN hopping) atteint un autre VLAN soit par usurpation de commutateur (négocier un trunk avec DTP), soit par double étiquetage (abuser du VLAN natif). Défendez-vous en désactivant DTP, en figeant les ports d'accès et en réglant le VLAN natif sur un VLAN inutilisé aux deux extrémités de chaque trunk.",
          "Un jumeau maléfique (evil twin) est un point d'accès pirate qui usurpe un SSID légitime. WPA3-Enterprise avec validation de certificat sur les clients le défait, car le faux point d'accès ne peut pas prouver son identité.",
          "Désactivez les ports de commutateur inutilisés et assignez-les à un VLAN « trou noir » inutilisé pour que personne ne puisse simplement se brancher.",
        ],
      },
      {
        heading: 'Segmentation et filtrage',
        body: [
          "Un sous-réseau filtré (DMZ) héberge les services exposés au public, isolés du réseau local interne, avec des pare-feux contrôlant le trafic entre internet, la DMZ et l'intérieur. Un serveur web compromis ne devrait pas être à un saut de la base de données de tous les clients.",
          "Une liste de contrôle d'accès (ACL) autorise ou refuse le trafic par adresse, port et protocole. Les ACL sont évaluées de haut en bas, la première correspondance gagne, et la plupart se terminent par un refus implicite. Appliquez le moindre privilège : refus par défaut, puis n'autorisez explicitement que ce qui est requis.",
        ],
      },
      {
        heading: 'Le pare-feu de nouvelle génération',
        body: [
          "Un pare-feu est un point de filtrage entre zones ; un pare-feu de nouvelle génération (NGFW) inspecte bien au-delà des ports et des adresses. Il reconnaît les applications (contrôle applicatif), inspecte le trafic chiffré (inspection SSL) et fait tourner la détection et la prévention d'intrusion (IDS/IPS) nourries par le renseignement sur les menaces — il peut donc arrêter un téléchargement malveillant dans une session HTTPS autorisée, là où une règle par port le laisserait passer. L'unité du schéma ci-dessous est un boîtier 1U : deux ports WAN et huit ports LAN, deux ports SFP+ 10 GbE et un port console, piloté par un processeur de sécurité dédié avec accélération cryptographique matérielle (AES-NI), 32 à 128 Go de RAM ECC et deux SSD en RAID 1 hébergeant le système, les journaux et le renseignement sur les menaces.",
          "Il siège là où le trafic change de niveau de confiance : au périmètre entre internet, le sous-réseau filtré et le réseau local interne, et entre les segments à l'intérieur du réseau. La politique décide ce qui traverse, le NAT traduit les adresses, et chaque connexion refusée est journalisée — ces journaux sont ce que le SOC lit quand quelque chose tourne mal. Des alimentations redondantes le maintiennent en vie, car un pare-feu mort est soit une porte fermée, soit, pire, une porte ouverte.",
        ],
      },
      {
        heading: 'Accès à distance, DDoS et NAC',
        body: [
          "Un VPN site à site connecte des réseaux entiers, couramment avec IPsec ; un VPN client à site connecte des utilisateurs distants individuels, sur TLS ou IPsec.",
          "Une attaque DDoS submerge une cible de trafic venu de nombreuses sources. Atténuez-la en amont avec des services de nettoyage et des CDN, plus une limitation de débit, car un lien déjà plein ne peut pas être défendu à son extrémité lointaine.",
          "Le contrôle d'accès réseau (NAC) vérifie l'identité et la posture d'un appareil (corrigé, chiffré, EDR en marche) avant d'accorder l'accès ; les appareils non conformes atterrissent dans un VLAN de quarantaine.",
        ],
      },
    ],
    architecture: {
      caption: "Un sous-réseau filtré : les services publics siègent entre deux points de filtrage, pour qu'internet n'atteigne jamais directement le réseau local interne.",
      diagram: [
        'Internet',
        '   |',
        '[ Pare-feu ]--- autoriser 443 --->  DMZ : serveur web, proxy inverse, relais de courrier',
        '   |                                  |',
        "   |                 autoriser seulement app -> db:5432",
        '   |                                  v',
        'Réseau local interne : utilisateurs, bases de données, contrôleurs de domaine   (refus entrant par défaut)',
      ].join('\n'),
    },
    examples: [
      {
        title: "Durcir les ports d'accès (Cisco IOS)",
        code: [
          'interface range GigabitEthernet0/1 - 20',
          ' switchport mode access',
          ' switchport nonegotiate                 # pas de DTP',
          ' switchport port-security',
          ' switchport port-security maximum 2',
          ' switchport port-security violation restrict',
          '',
          'interface range GigabitEthernet0/21 - 24',
          ' switchport access vlan 999              # VLAN « trou noir » inutilisé',
          ' shutdown',
        ].join('\n'),
        explanation: "Les ports d'accès ne peuvent pas devenir des trunks, chacun autorise au plus deux MAC, et les ports inutilisés sont morts.",
      },
      {
        title: 'Surveillance DHCP et inspection ARP dynamique (Cisco IOS)',
        code: [
          'ip dhcp snooping',
          'ip dhcp snooping vlan 10',
          'ip arp inspection vlan 10',
          '',
          'interface GigabitEthernet0/48            # liaison montante vers le vrai serveur DHCP',
          ' ip dhcp snooping trust',
          ' ip arp inspection trust',
        ].join('\n'),
        explanation: "Seule la liaison montante de confiance peut envoyer des offres DHCP, et les réponses ARP doivent correspondre aux associations de la surveillance.",
      },
    ],
    cheatSheet: [
      ['Usurpation ARP', 'Faux ARP → homme du milieu ; arrêter avec DAI'],
      ['DHCP pirate', 'Arrêter avec la surveillance DHCP (ports de confiance)'],
      ['Inondation MAC', 'Débordement CAM ; arrêter avec la sécurité des ports'],
      ['Saut de VLAN', 'Désactiver DTP, VLAN natif inutilisé, mode accès'],
      ['Jumeau maléfique', 'Point d’accès pirate ; WPA3-Enterprise + validation de certificat'],
      ['Sous-réseau filtré (DMZ)', 'Services publics isolés du réseau local'],
      ['ACL', 'De haut en bas, première correspondance, refus implicite'],
      ['Moindre privilège', 'Refus par défaut, autorisation explicite'],
      ['VPN site à site contre client', 'Réseaux contre utilisateurs individuels'],
      ['NAC', 'Contrôle identité + posture, sinon VLAN de quarantaine'],
      ['Ports inutilisés', 'Éteints, VLAN trou noir'],
      ['NGFW', 'Pare-feu + contrôle applicatif + IDS/IPS + inspection SSL.'],
      ['Inspection SSL', 'Déchiffre, inspecte et re-chiffre le trafic TLS.'],
      ['IDS contre IPS', 'Détecte (alerte) contre prévient (bloque en ligne).'],
    ],
    further_reading: [
      { title: 'NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final' },
      { title: 'RFC 4301: Security Architecture for the Internet Protocol', url: 'https://www.rfc-editor.org/info/rfc4301/' },
      { title: 'NIST SP 800-97: Establishing Wireless Robust Security Networks', url: 'https://csrc.nist.gov/pubs/sp/800/97/final' },
    ],
  },
  'net-switch-route': {
    overview: [
      "Les commutateurs déplacent les trames à l'intérieur d'un réseau ; les routeurs déplacent les paquets entre réseaux. Presque chaque problème de connectivité que vous diagnostiquerez se ramène à l'une de ces deux décisions qui tourne mal.",
      "Cette leçon couvre comment un commutateur apprend où sont les appareils, comment les VLAN découpent un commutateur en plusieurs réseaux isolés, comment les trunks portent ces VLAN entre commutateurs, et comment les routeurs choisissent un chemin avec leur table de routage.",
    ],
    learn: [
      {
        heading: 'Comment un commutateur transmet les trames',
        body: [
          "Un commutateur lit l'adresse MAC source de chaque trame qu'il reçoit et consigne sur quel port elle est arrivée dans sa table d'adresses MAC (la table CAM).",
          "Pour transmettre, il cherche la MAC de destination. Adresse connue : envoyer sur ce seul port. Adresse inconnue ou diffusion (`ff:ff:ff:ff:ff:ff`) : inonder tous les ports du même VLAN sauf celui d'entrée.",
        ],
      },
      {
        heading: 'VLAN et trunks',
        body: [
          "Un VLAN est un domaine de diffusion séparé sur du matériel partagé. Les hôtes du VLAN 10 ne peuvent pas joindre ceux du VLAN 20 sans routeur ni commutateur de couche 3, ce qui fait des VLAN une mesure de segmentation.",
          "Un port d'accès appartient à un VLAN et porte des trames non étiquetées. Un port trunk porte de nombreux VLAN entre commutateurs, en ajoutant une étiquette 802.1Q à chaque trame pour que l'autre côté sache à quel VLAN elle appartient. Les trames du VLAN natif traversent le trunk sans étiquette.",
        ],
      },
      {
        heading: 'Protocole Spanning Tree',
        body: [
          "Les liens redondants entre commutateurs créent des boucles, et Ethernet n'a pas de TTL pour tuer une trame en boucle : une seule diffusion peut donc se multiplier jusqu'à ce que le réseau fonde (une tempête de diffusion).",
          "STP (802.1D ; RSTP est 802.1w) élit un pont racine et bloque juste assez de ports pour laisser un seul chemin sans boucle, en les débloquant automatiquement si le chemin actif tombe.",
        ],
      },
      {
        heading: 'Comment un routeur choisit un chemin',
        body: [
          "Un routeur compare la destination de chaque paquet à sa table de routage et utilise la correspondance de préfixe la plus longue : une route `/24` bat une `/16`, qui bat la route par défaut `0.0.0.0/0`.",
          "Les routes viennent des réseaux directement connectés, des routes statiques que vous configurez ou des protocoles de routage dynamiques. Quand plusieurs sources offrent le même préfixe, la distance administrative la plus basse gagne (connecté 0, statique 1, OSPF 110, RIP 120).",
          "OSPF est un protocole à état de liens : chaque routeur inonde ses liens, construit une carte complète de la zone et exécute l'algorithme du plus court chemin de Dijkstra, avec le coût (basé sur la bande passante) comme métrique. BGP est le protocole à vecteur de chemin qui route entre organisations sur internet.",
        ],
      },
      {
        heading: 'Lire le boîtier',
        body: [
          "La face avant vous dit l'état de l'appareil en un coup d'œil. Les ports RJ45 numérotés portent le trafic, avec des LED de lien et d'activité par port ; les ports montants SFP+ tournent à 10 GbE entre commutateurs. Un port console donne un accès CLI hors bande — la porte d'entrée quand le réseau lui-même est le problème — et un port USB héberge une sauvegarde de configuration. Les LED PWR, SYS et FAN sont vert fixe quand tout va bien ; l'ambre sur FAN signifie un ventilateur en panne ou une surchauffe. Derrière la face, un ASIC de commutation fait la transmission au débit de ligne pendant qu'un processeur d'administration fait tourner la CLI, l'interface web et SNMP, et la table MAC (32 000 entrées sur le commutateur ci-dessous) est la mémoire de chaque adresse apprise.",
          "Le routeur porte la même disposition avec d'autres étiquettes : deux ports WAN font face à internet ou au réseau suivant, quatre ports LAN font face à l'intérieur, et un port d'administration séparé garde le trafic d'administration hors du chemin de données. WAN contre LAN est une décision de câblage autant que de configuration — branchez internet dans un port LAN et les règles de filtrage, de NAT et de routage s'appliquent toutes du mauvais côté.",
        ],
      },
    ],
    architecture: {
      caption: "Deux VLAN sur deux commutateurs, reliés par un trunk 802.1Q, avec un routeur assurant le routage inter-VLAN.",
      diagram: [
        '                 [ Routeur R1 ]',
        '         Gi0/0.10 |       | Gi0/0.20      (sous-interfaces router-on-a-stick)',
        '                  +---+---+',
        '                      | trunk 802.1Q (VLAN 10, 20)',
        '                 [ Commutateur SW1 ] ======= trunk ======= [ Commutateur SW2 ]',
        '                   |        |                            |        |',
        '              VLAN 10   VLAN 20                     VLAN 10   VLAN 20',
        '              PC-A      PC-B                        PC-C      PC-D',
        '',
        '  PC-A <-> PC-C : même VLAN, commuté à travers le trunk (pas de routeur requis)',
        '  PC-A <-> PC-D : VLAN différents, doit être routé par R1',
      ].join('\n'),
    },
    examples: [
      {
        title: "Créer un VLAN et un port d'accès (Cisco IOS)",
        code: ['vlan 10', ' name USERS', 'interface GigabitEthernet0/5', ' switchport mode access', ' switchport access vlan 10'].join('\n'),
        explanation: "Le port porte désormais des trames non étiquetées pour le VLAN 10 uniquement.",
      },
      {
        title: 'Configurer un trunk (Cisco IOS)',
        code: ['interface GigabitEthernet0/1', ' switchport mode trunk', ' switchport trunk allowed vlan 10,20'].join('\n'),
        explanation: "Restreindre les VLAN autorisés garde le trafic de diffusion inutile (et la surface d'attaque) hors du lien.",
      },
      {
        title: 'Une route statique et une route par défaut (Cisco IOS)',
        code: ['ip route 10.20.0.0 255.255.0.0 192.168.1.2', 'ip route 0.0.0.0 0.0.0.0 203.0.113.1'].join('\n'),
        explanation: "Le trafic pour 10.20.0.0/16 va à 192.168.1.2 ; tout ce qui n'a pas de correspondance plus précise suit la route par défaut.",
      },
      {
        title: 'Vérifier ce que vous avez construit',
        code: ['show vlan brief', 'show interfaces trunk', 'show ip route', 'show ip ospf neighbor'].join('\n'),
        explanation: "Vérifiez l'appartenance aux VLAN, quels VLAN chaque trunk porte, la table de routage et les adjacences OSPF.",
      },
    ],
    cheatSheet: [
      ['Table CAM / MAC', 'Carte du commutateur adresse MAC → port, apprise des adresses sources'],
      ["Port d'accès", 'Un VLAN, trames non étiquetées'],
      ['Port trunk', 'De nombreux VLAN, trames étiquetées 802.1Q (VLAN natif non étiqueté)'],
      ['STP / RSTP', '802.1D / 802.1w : bloque les liens redondants pour éviter les boucles'],
      ['Préfixe le plus long', 'La route correspondante la plus précise gagne'],
      ['Distance administrative', 'Confiance en une source de route : connecté 0, statique 1, OSPF 110, RIP 120'],
      ['OSPF', 'IGP à état de liens, métrique de coût, SPF de Dijkstra, AD 110'],
      ['BGP', 'EGP à vecteur de chemin qui route entre systèmes autonomes'],
      ['Route par défaut', '0.0.0.0/0, utilisée quand rien de plus précis ne correspond'],
      ['Port console', 'Accès CLI hors bande quand le réseau est à l’arrêt.'],
      ['SFP+', 'Ports montants 10 GbE entre commutateurs.'],
    ],
    further_reading: [
      { title: 'IEEE 802.1 Working Group', url: 'https://www.ieee802.org/1/' },
      { title: 'RFC 1812: Requirements for IP Version 4 Routers', url: 'https://www.rfc-editor.org/info/rfc1812/' },
      { title: 'FRRouting documentation', url: 'https://docs.frrouting.org/en/latest/' },
    ],
  },
};
