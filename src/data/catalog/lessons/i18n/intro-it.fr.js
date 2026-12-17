// Traduction fr-FR (français de France) des leçons Introduction à
// l'informatique — source d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../intro-it.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes et le code
// restent en anglais ; les libellés illustratifs sont traduits.

const code = (...lines) => lines.join('\n');

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'it-what-is-it': {
    overview: [
      "L'informatique est la discipline qui met les ordinateurs, les réseaux et les logiciels au service des personnes. Elle couvre tout, de l'ordinateur portable sur votre bureau aux serveurs qui répondent à vos recherches — ainsi que les personnes qui font fonctionner l'ensemble.",
      "Ce cours est le socle du parcours Fondamentaux de l'informatique. Il répond aux questions que tout professionnel de l'informatique est censé maîtriser : ce qu'est un ordinateur, comment il compte et stocke l'information, à quoi servent les pièces qu'il contient et comment travailler avec les fichiers et la ligne de commande.",
    ],
    learn: [
      {
        heading: "Ce que « technologies de l'information » veut vraiment dire",
        body: [
          "L'informatique, c'est le versant technologique du traitement de l'information. Elle repose sur quatre éléments toujours présents ensemble : le matériel (les machines physiques), les logiciels (les instructions qui s'y exécutent), les réseaux (les connexions entre machines) et les données (l'information elle-même). Touchez-en un, les autres le ressentent.",
          "Le mot « technologie » est l'indice : l'informatique ne porte pas sur l'information elle-même — c'est le travail du métier — mais sur les systèmes qui la stockent, la déplacent, la protègent et la présentent aux personnes qui en ont besoin.",
        ],
      },
      {
        heading: 'Matériel, logiciels et le cycle qui les relie',
        body: [
          "Tout travail informatique suit le même cycle : entrée, traitement, sortie, stockage. Les données arrivent par un clavier, une souris, un fichier ou un capteur ; le processeur les traite ; un résultat sort sur un écran, une imprimante ou un haut-parleur ; et ce résultat est enregistré s'il vaut la peine d'être conservé. Le cycle est le même que vous écriviez un e-mail ou que vous entraîniez un modèle.",
          "Les logiciels se répartissent en deux couches. Les logiciels système — le système d'exploitation — font fonctionner la machine : ils gèrent le matériel, la mémoire, les fichiers et les programmes. Les logiciels applicatifs — navigateurs, éditeurs, jeux — accomplissent une tâche précise pour une personne précise, et ils s'exécutent toujours par-dessus le système d'exploitation.",
        ],
      },
      {
        heading: 'Clients, serveurs et les personnes qui font tout fonctionner',
        body: [
          "L'essentiel de l'informatique d'aujourd'hui est en client-serveur. Un client demande un service ; un serveur le fournit. Votre navigateur est un client quand il demande une page à un serveur web, et un seul serveur peut répondre à des milliers de clients à la fois. Les serveurs sont conçus pour cela : ils restent allumés, leurs pièces sont redondantes et ils font tourner des systèmes d'exploitation de serveur.",
          "Le technicien d'assistance informatique se situe entre les systèmes et les personnes. Son travail relève surtout du diagnostic et de la communication : comprendre ce qui ne va pas, trouver la cause, corriger, puis montrer à l'utilisateur comment l'éviter la prochaine fois. Tous les autres cours de ce parcours supposent que vous savez déjà raisonner ainsi.",
        ],
      },
    ],
    examples: [
      {
        title: 'Suivre une requête à travers l’informatique',
        code: "Vous ouvrez shop.example.com sur un ordinateur portable\n Matériel    processeur, RAM et carte Wi-Fi du portable\n Logiciel    navigateur sur le système d'exploitation\n Réseau      Wi-Fi -> routeur -> FAI -> internet (le DNS trouve le serveur)\n Serveur     application web et base de données, en centre de données ou dans le cloud\n Sécurité    HTTPS chiffre la page et votre mot de passe\n Assistance  le centre d'assistance réinitialise le mot de passe oublié",
        explanation: "Chaque métier de l'informatique veille sur un maillon de cette chaîne ; un problème n'importe où casse toute l'expérience.",
      },
    ],
    cheatSheet: [
      ['Matériel (hardware)', "Les pièces physiques d'un ordinateur — processeur, RAM, disque, écran, clavier."],
      ['Logiciel (software)', "Les instructions qui s'exécutent sur le matériel — systèmes d'exploitation et applications."],
      ['Logiciel système', "Le logiciel qui fait fonctionner la machine elle-même, avant tout le système d'exploitation."],
      ['Application', 'Un logiciel conçu pour une tâche précise, comme écrire ou naviguer.'],
      ['Données', 'Des faits, des nombres et du texte bruts, sans signification attachée.'],
      ['Information', 'Des données dotées de sens et de contexte, qui répondent à une question.'],
      ['Réseau', 'Des ordinateurs connectés pour partager des ressources et communiquer.'],
      ['Client-serveur', 'Un client demande un service ; un serveur le fournit à de nombreux clients.'],
    ],
    further_reading: [
      { title: 'CompTIA A+', url: 'https://www.comptia.org/certifications/a-plus' },
      { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
      { title: 'CISA — Cybersecurity Best Practices', url: 'https://www.cisa.gov/topics/cybersecurity-best-practices' },
    ],
  },
  'it-binary-basics': {
    overview: [
      "Un ordinateur est fait d'interrupteurs. Chaque interrupteur a deux états fiables — éteint et allumé — et toute la machine naît de la combinaison de milliards d'entre eux. Le binaire est simplement le système de numération qui correspond à ce matériel : deux chiffres, 0 et 1, au lieu des dix que nous utilisons.",
      "Le binaire paraît étrange au premier abord, mais ce n'est que compter dans une autre base. Une fois que vous savez lire un nombre binaire et le convertir en décimal et en hexadécimal, tous les nombres rencontrés en informatique — adresses, tailles, codes d'erreur — deviennent lisibles.",
    ],
    learn: [
      {
        heading: 'Bits, octets et pourquoi deux états suffisent',
        body: [
          "Un bit est un chiffre binaire, 0 ou 1 — l'état d'un seul interrupteur. Huit bits font un octet, l'unité que les ordinateurs utilisent pour un caractère, une valeur de pixel ou un pas de mesure. Un octet peut contenir 2^8 = 256 motifs différents, les valeurs de 0 à 255.",
          "Deux états suffisent parce qu'ils sont fiables. Un interrupteur nettement éteint ou nettement allumé peut être lu correctement des milliards de fois par seconde. Tout système à plus d'états serait plus lent, plus chaud et plus sujet aux erreurs — c'est pourquoi tous les ordinateurs jamais construits comptent en binaire.",
        ],
      },
      {
        heading: 'Lire le binaire comme une droite graduée',
        body: [
          "Les positions binaires doublent vers la gauche : 1, 2, 4, 8, 16, 32, et ainsi de suite. Pour lire 1101, additionnez les positions qui contiennent un 1 : 1 + 4 + 8 = 13. Pour écrire 10 en binaire, prenez les positions qui totalisent 10 : 8 + 2, donc 1010. La même méthode lit n'importe quel nombre binaire, quelle que soit sa longueur.",
          "Les tailles fonctionnent de la même façon, en puissances de deux : 1 Ko vaut 1 024 octets, 1 Mo vaut 1 024 Ko et 1 Go vaut 1 024 Mo. Les fabricants de disques annoncent en puissances de dix, c'est pourquoi un disque étiqueté « 1 To » affiche environ 931 Go dans Windows — les mêmes octets, mesurés avec une autre règle.",
        ],
      },
      {
        heading: "L'hexadécimal : la notation abrégée",
        body: [
          "Les longues suites binaires sont difficiles à lire, alors l'informatique utilise l'hexadécimal — base 16, chiffres 0 à 9 puis A à F. Un chiffre hexadécimal correspond exactement à quatre bits : la conversion est un simple regroupement, 1101 0010 devient D2, sans aucun calcul. Le préfixe 0x marque un nombre comme hexadécimal : 0x1F et 31 sont la même valeur écrite de deux façons.",
          "Vous verrez l'hexadécimal partout : adresses mémoire, codes couleur, codes d'erreur et adresses réseau. Savoir le lire n'est pas un tour de passe-passe — c'est ainsi que l'on lit la sortie des outils que vous utiliserez au quotidien.",
        ],
      },
      {
        heading: 'Les caractères : ASCII et UTF-8',
        body: [
          "Le texte, ce sont aussi des nombres. ASCII est la norme d'origine : chaque caractère reçoit un nombre de 0 à 127 — A vaut 65, a vaut 97 — et un octet contient un caractère. Elle couvre l'anglais et rien d'autre, ce qui suffisait jusqu'à ce qu'internet devienne mondial.",
          "UTF-8 est la norme qui l'a remplacée. Les caractères anglais ordinaires tiennent toujours sur un octet, donc un texte ASCII est un texte UTF-8 valide, mais les lettres accentuées, l'arabe, le chinois et les émojis prennent de deux à quatre octets. Chaque page web, chaque API et chaque format de fichier moderne parle UTF-8.",
        ],
      },
    ],
    architecture: {
      caption: 'Lire le binaire : chaque position double. Additionnez les positions qui contiennent un 1.',
      diagram: code(
        '  valeur de position :  8   4   2   1',
        '  chiffres binaires :   1   1   0   1   =  8 + 4 + 1  =  13',
        '',
        '  un chiffre hexadécimal = 4 bits :',
        '  1101 0010  ->  D    2   (0xD2 = 210)',
      ),
    },
    examples: [
      {
        title: 'Du binaire au décimal, pas à pas',
        code: code(
          '1101   ->  1×8 + 1×4 + 0×2 + 1×1  =  13',
          '1010   ->  1×8 + 0×4 + 1×2 + 0×1  =  10',
          '11111111  ->  128 + 64 + 32 + 16 + 8 + 4 + 2 + 1  =  255',
        ),
        explanation: 'Écrivez les valeurs de position au-dessus des chiffres, gardez les positions contenant un 1 et additionnez-les.',
      },
      {
        title: "Du décimal à l'hexadécimal, via le binaire",
        code: code(
          '255  ->  binaire 1111 1111  ->  groupes 1111 1111  ->  F F  =  0xFF',
          '210  ->  binaire 1101 0010  ->  groupes 1101 0010  ->  D 2  =  0xD2',
          '31   ->  binaire 0001 1111  ->  groupes 0001 1111  ->  1 F  =  0x1F',
        ),
        explanation: "Découpez le binaire en groupes de quatre bits depuis la droite ; chaque groupe est un chiffre hexadécimal.",
      },
    ],
    cheatSheet: [
      ['Bit', "Un chiffre binaire, 0 ou 1 — la plus petite unité de données."],
      ['Octet (byte)', 'Huit bits ; contient un caractère ou une valeur de 0 à 255.'],
      ['Quartet (nibble)', 'Quatre bits — exactement un chiffre hexadécimal.'],
      ['Binaire', 'Base 2 ; les positions doublent vers la gauche : 1, 2, 4, 8, 16…'],
      ['Hexadécimal', 'Base 16 ; chiffres 0–9, A–F. Un chiffre pour quatre bits.'],
      ['ASCII', "La norme de caractères d'origine : les nombres 0–127 pour les lettres et symboles."],
      ['UTF-8', "La norme du web pour le texte ; compatible ASCII, couvre toutes les écritures."],
      ['1 Ko', '1 024 octets. 1 Mo = 1 024 Ko ; 1 Go = 1 024 Mo.'],
    ],
    further_reading: [
      { title: 'Khan Academy — Bits, bytes and binary', url: 'https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015a7d:bits-bytes-and-binary' },
      { title: 'BBC Bitesize — Binary', url: 'https://www.bbc.co.uk/bitesize/guides/z6qqmsg/revision/1' },
      { title: 'Wikipedia — Byte', url: 'https://en.wikipedia.org/wiki/Byte' },
    ],
  },
  'it-hardware': {
    overview: [
      "Un ordinateur est une équipe de pièces, et chaque pièce a un rôle. Le processeur réfléchit, la mémoire contient ce sur quoi l'on travaille, le stockage garde ce qui doit survivre à un arrêt, et la carte mère relie le tout pour que les données circulent.",
      "Cette leçon nomme les pièces d'un ordinateur de bureau et explique ce que chacune fait réellement — le vocabulaire qu'il vous faut avant d'ouvrir un boîtier, de lire une fiche technique ou de choisir une machine pour un usage donné.",
    ],
    learn: [
      {
        heading: 'Le processeur : chercher, décoder, exécuter',
        body: [
          "Le processeur exécute les programmes en répétant un même cycle : chercher une instruction en mémoire, décoder sa signification, l'exécuter, puis passer à la suivante. Il le fait des milliards de fois par seconde — la fréquence d'horloge en gigahertz est le nombre de cycles par seconde.",
          "La fréquence n'est qu'une partie des performances. Une architecture de processeur récente fait plus de travail par cycle qu'une ancienne à la même fréquence, et un processeur avec plus de cœurs peut faire plusieurs choses véritablement à la fois. Quand vous comparez des processeurs, regardez la génération, le nombre de cœurs et le cache — pas seulement le chiffre en GHz.",
        ],
      },
      {
        heading: 'Cœurs, horloges et cache',
        body: [
          "Un cœur est une unité de traitement indépendante dans la puce. Un processeur à quatre cœurs, ce sont quatre processeurs dans un même boîtier, et le système d'exploitation répartit les programmes entre eux. Le multitraitement est un vrai parallélisme — deux cœurs, deux tâches à la fois — tandis que le multitâche est le système qui fait basculer rapidement un cœur d'une tâche à l'autre pour donner l'impression qu'elles tournent ensemble.",
          "Le cache est la mémoire rapide et petite, intégrée au processeur ou juste à côté, pour les données qu'il utilise sans cesse. L1 est le plus rapide et le plus petit, puis L2, puis L3 — chacun un compromis entre vitesse et taille. Le cache existe parce que la RAM est trop lente pour alimenter un processeur à 3 GHz ; sans lui, le processeur passerait l'essentiel de son temps à attendre.",
        ],
      },
      {
        heading: 'La carte mère et le chipset',
        body: [
          "La carte mère est la carte de circuit principale. Le processeur, la RAM, le stockage et les cartes d'extension s'y branchent tous, et elle transporte l'alimentation et les données entre eux. Ses sockets et ses emplacements décident de ce que vous pouvez installer : quels processeurs y entrent, combien de RAM elle accepte et quelles cartes d'extension elle admet.",
          "Le chipset est le régulateur de trafic et le règlement de la carte mère. Il détermine quels processeurs, quelles vitesses de mémoire et quelles cartes d'extension la carte prend en charge — deux cartes avec le même socket peuvent accepter des processeurs différents si leurs chipsets diffèrent. Quand une pièce « n'est pas prise en charge », le chipset en est généralement la raison.",
        ],
      },
      {
        heading: 'Mémoire, stockage et les ports entre les deux',
        body: [
          "La RAM est la mémoire de travail de l'ordinateur : rapide, temporaire, et effacée dès que l'alimentation se coupe. La ROM et ses formes modernes à base de flash contiennent le micrologiciel (firmware) qui survit sans alimentation — le code dont la machine a besoin pour démarrer. Le stockage — disques durs et SSD — contient tout le reste, de façon permanente.",
          "Tout se connecte par des bus. PCIe est le bus d'extension à haut débit : cartes graphiques, cartes réseau et disques NVMe se branchent sur des emplacements PCIe pour un chemin direct et rapide vers le processeur et la RAM. USB, HDMI et Ethernet sont les ports externes — plus lents, mais échangeables à chaud et universels.",
        ],
      },
      {
        heading: "Du bureau au rack : le matériel serveur",
        body: [
          "Les pièces ci-dessus sont les mêmes que dans un serveur — un serveur rack, c'est le même processeur, la même RAM, le même stockage et la même carte mère, reconditionnés dans un châssis plat de 19 pouces qui se visse dans une baie. L'espace en baie se mesure en unités de rack : 1U vaut 44,45 mm de haut, donc le serveur 2U du schéma ci-dessous fait 88 mm de haut, 482 mm de large et 710 mm de profondeur. Une baie standard fait 42U — environ deux mètres d'emplacements empilables.",
          "Le matériel serveur est conçu pour être entretenu sans interruption. La face avant compte huit baies de disques échangeables à chaud : un disque défaillant glisse dehors, son remplaçant glisse dedans pendant que la machine continue de tourner, et le RAID (vu dans la leçon sur le stockage) protège les données pendant qu'un disque est absent. Deux alimentations redondantes et des ventilateurs échangeables à chaud font le même travail pour l'alimentation et le refroidissement — si l'un tombe, l'autre prend la charge.",
          "La face arrière comporte un port d'administration dédié (iLO, iDRAC ou IPMI) : un administrateur peut allumer ou éteindre la machine et atteindre sa console par le réseau, même quand le système d'exploitation est à l'arrêt. C'est ce qui rend une salle pleine de serveurs gérable — personne ne se déplace jusqu'à la machine. Ce sont ces boîtiers qui font tourner la virtualisation (Proxmox, VMware, Hyper-V), les plateformes cloud, les services d'annuaire et les outils de sécurité, d'où une conception pensée d'abord pour la disponibilité.",
        ],
      },
    ],
    examples: [
      {
        title: 'Lire une fiche technique',
        code: 'Processeur :  8 cœurs / 16 threads, 3,8 GHz, x86-64\nRAM :         16 Go DDR5\nStockage :    SSD NVMe de 1 To\nGPU :         intégré\nRéseau :      Wi-Fi 6E, 2,5 GbE\nAlimentation : 650 W',
        explanation: "Les cœurs et threads décident de ce qui tourne en même temps, la RAM de ce qui tient en mémoire rapide, et le SSD de la vitesse de chargement des programmes.",
      },
    ],
    cheatSheet: [
      ['Processeur (CPU)', 'Il cherche, décode et exécute les instructions.'],
      ['Cœur', 'Une unité de traitement indépendante dans la puce du processeur.'],
      ["Fréquence d'horloge", "Les cycles par seconde, en GHz — une partie seulement des performances."],
      ['Cache', 'Mémoire très rapide et petite près du processeur (L1 le plus rapide, puis L2, L3).'],
      ['Carte mère', "La carte principale qui relie tous les composants de l'ordinateur."],
      ['Chipset', 'Détermine quels processeurs, vitesses de mémoire et cartes la carte prend en charge.'],
      ['RAM', 'Mémoire de travail volatile pour les programmes en cours.'],
      ['PCIe', "Le bus à haut débit pour les cartes d'extension et les disques NVMe."],
      ['Unité de rack (U)', '44,45 mm de hauteur en baie ; un serveur 2U fait 88 mm de haut.'],
      ['Échange à chaud (hot-swap)', 'Remplacer un disque, une alimentation ou un ventilateur sans éteindre la machine.'],
      ["Port d'administration", "iLO / iDRAC / IPMI : alimentation et console à distance, même système arrêté."],
    ],
    further_reading: [
      { title: 'CompTIA A+', url: 'https://www.comptia.org/certifications/a-plus' },
      { title: 'Computer Hope — Hardware', url: 'https://www.computerhope.com/jargon/h/hardware.htm' },
      { title: 'Computer Hope — CPU', url: 'https://www.computerhope.com/jargon/c/cpu.htm' },
    ],
  },
  'it-storage-memory': {
    overview: [
      "Les ordinateurs ont deux sortes de mémoire, et les confondre est l'erreur de débutant la plus fréquente. Le stockage conserve les données après l'arrêt — vos fichiers y vivent. La mémoire (la RAM) contient ce sur quoi l'on travaille à l'instant même, et l'oublie dès que la machine s'éteint.",
      "Cette leçon suit les données le long de la hiérarchie mémoire, des registres du processeur au disque dur, et explique comment les disques sont organisés en partitions et en systèmes de fichiers — le socle sur lequel repose chaque cours suivant.",
    ],
    learn: [
      {
        heading: 'La hiérarchie mémoire',
        body: [
          "Le stockage est une échelle. En haut, les registres et le cache sont les plus rapides mais minuscules — ils contiennent ce que le processeur touche à cet instant. La RAM est au milieu : assez grande pour tous les programmes en cours, assez rapide pour suivre. En bas, les SSD et les disques durs sont les plus lents mais immenses, et contiennent tout ce que possède la machine.",
          "Chaque niveau existe parce que celui du dessus est trop petit et celui du dessous trop lent. Les données montent l'échelle quand on en a besoin et redescendent quand ce n'est plus le cas. Tout l'art de la performance consiste à garder les données dont le processeur aura besoin ensuite aussi haut que possible sur l'échelle.",
        ],
      },
      {
        heading: 'Les disques durs : de la rouille qui tourne',
        body: [
          "Un disque dur stocke les données magnétiquement sur des plateaux en rotation. Une tête de lecture/écriture flotte à quelques nanomètres au-dessus du plateau et inverse des points magnétiques pour écrire un 1 ou un 0. La plus petite unité adressable par le disque est un secteur — traditionnellement 512 octets — et un fichier est une chaîne de secteurs.",
          "La vitesse d'un disque dur se mesure en tours par minute : la vitesse de rotation des plateaux, généralement 5 400 ou 7 200. Plus elle est élevée, plus la tête atteint vite les données. Mais tout disque rotatif est lent face à la flash, car la tête doit se déplacer physiquement — c'est aussi pourquoi un portable qui tombe peut tuer un disque dur et laisser un SSD intact.",
        ],
      },
      {
        heading: 'Les SSD : flash, usure et TRIM',
        body: [
          "Un SSD stocke les données dans des puces flash sans pièce mobile. Il est rapide, silencieux et résistant aux chocs — et ses cellules ne survivent qu'à un nombre limité d'écritures. Le contrôleur répartit les écritures uniformément entre les cellules (nivellement d'usure, wear levelling) et utilise TRIM — un message du système d'exploitation indiquant quels blocs sont libres — pour que le disque reste rapide et dure des années d'usage quotidien.",
          "Cette limite d'écriture impose une règle pratique : ne défragmentez jamais un SSD. La défragmentation existe pour les disques rotatifs, où lire un fichier éparpillé impose d'attendre le plateau. Sur la flash, toutes les adresses sont aussi rapides : la défragmentation ne gagne rien et brûle gratuitement le budget d'écriture du disque.",
        ],
      },
      {
        heading: 'Partitions et formatage',
        body: [
          "Le partitionnement divise un disque physique en volumes logiques séparés — un pour le système, un pour les données, ou un par système d'exploitation sur une machine en double démarrage. La table de partitions consigne où chaque volume commence et se termine ; MBR et GPT sont les deux formats, vus dans la leçon sur les systèmes d'exploitation.",
          "Le formatage écrit un système de fichiers sur un volume pour que le système d'exploitation puisse stocker et retrouver les fichiers — l'index vide des fichiers, dossiers et espace libre. Le formatage rapide écrit un index neuf ; le formatage complet vérifie aussi chaque secteur. Un nombre croissant de secteurs défectueux — des zones endommagées qui ne peuvent plus contenir de données — est un avertissement : sauvegardez le disque et remplacez-le.",
        ],
      },
      {
        heading: 'Stockage réseau et RAID',
        body: [
          "Un NAS — stockage attaché au réseau (network-attached storage) — est un ordinateur dont le seul travail est de servir des fichiers sur le réseau. L'appareil du schéma ci-dessous a huit baies de disques échangeables à chaud, des alimentations redondantes et quatre ports réseau 2,5/10 GbE ; il est sur le réseau local et chaque machine y monte des lecteurs. Usages typiques : stockage central de fichiers (SMB/NFS), sauvegarde et reprise après sinistre, stockage pour machines virtuelles (iSCSI/NFS) et conservation des journaux et captures de paquets dans un labo. Ses emplacements M.2 NVMe servent de cache et accélèrent les données les plus utilisées.",
          "Le RAID regroupe les disques pour que la mort d'un disque ne signifie pas la perte des données. RAID 0 répartit les données entre les disques pour la vitesse, sans redondance — perdez un disque, perdez tout. RAID 1 met deux disques en miroir : chacun contient à lui seul les données. RAID 5 répartit la parité entre les disques et survit à une panne (trois disques minimum). RAID 6 utilise une double parité et survit à deux pannes (quatre minimum). RAID 10 met en miroir des paires réparties, alliant performance et redondance (quatre minimum). L'examen attend de vous que vous associez chaque niveau à son nombre minimal de disques et à sa tolérance aux pannes.",
          "Comme les baies sont échangeables à chaud, un disque défaillant glisse dehors et son remplaçant se reconstruit depuis la parité ou le miroir pendant que le NAS continue de servir les fichiers. C'est tout l'objet de cette conception : le stockage reste en ligne pendant que ses pièces sont remplacées en dessous de lui.",
        ],
      },
    ],
    examples: [
      {
        title: 'Pourquoi un disque de 1 To affiche 931 Go',
        code: "Fabricant :    1 To = 1 000 000 000 000 octets (décimal)\nWindows affiche : 1 000 000 000 000 / 1 073 741 824 = 931,3 « Go »\n               (en réalité 931,3 Gio, unités binaires)",
        explanation: "Rien ne manque : les fabricants comptent en puissances de 10 et Windows en puissances de 2 tout en imprimant « Go ».",
      },
    ],
    cheatSheet: [
      ['Stockage', "Conserve les données après l'arrêt — SSD et disques durs."],
      ['Mémoire (RAM)', 'Mémoire de travail volatile pour les programmes en cours.'],
      ['Disque dur (HDD)', 'Plateaux magnétiques, bon marché au Go, plus lent, fragile.'],
      ['SSD', 'Puces flash, aucune pièce mobile, rapide, résistant aux chocs.'],
      ['Secteur', 'La plus petite unité adressable sur un disque, traditionnellement 512 octets.'],
      ['Partition', 'Une division logique d’un disque, qui se comporte comme un volume séparé.'],
      ['Formatage', "Écrire un système de fichiers sur un volume pour que le système stocke les fichiers."],
      ['TRIM', 'Le système indique au SSD quels blocs sont libres, ce qui le garde rapide.'],
      ['NAS', 'Stockage attaché au réseau : fichiers partagés en SMB/NFS.'],
      ['RAID 5', 'Parité ; survit à la panne d’un disque (3 disques min.).'],
      ['RAID 6', 'Double parité ; survit à deux pannes (4 disques min.).'],
      ['RAID 10', 'Répartitions en miroir ; vitesse + redondance (4 disques min.).'],
    ],
    further_reading: [
      { title: 'Crucial — About SSDs', url: 'https://www.crucial.com/articles/about-ssd' },
      { title: 'Computer Hope — SSD', url: 'https://www.computerhope.com/jargon/s/ssd.htm' },
      { title: 'Computer Hope — RAM', url: 'https://www.computerhope.com/jargon/r/ram.htm' },
    ],
  },
  'it-os-boot': {
    overview: [
      "Le système d'exploitation est l'intermédiaire entre les applications et le matériel. Il décide qui obtient du temps de processeur, garde les fichiers organisés et empêche un programme d'en casser un autre. Sans lui, chaque application devrait gérer le matériel elle-même.",
      "Cette leçon explique ce que fait le système d'exploitation, la frontière qu'il trace entre lui et vos programmes, et la course de relais qui se déroule chaque fois que vous appuyez sur le bouton d'alimentation — du premier auto-test au bureau.",
    ],
    learn: [
      {
        heading: "Ce que fait réellement le système d'exploitation",
        body: [
          "Le système d'exploitation a cinq tâches : gérer le processeur (qui tourne, et combien de temps), gérer la mémoire (qui reçoit de la RAM, et ce qui se passe quand elle s'épuise), gérer les fichiers (où ils vivent et qui peut y toucher), gérer les périphériques (imprimantes, disques, cartes réseau) et gérer les utilisateurs (qui est connecté et ce qu'ils peuvent faire).",
          "Chaque application s'appuie sur ces services au lieu de parler directement au matériel. C'est ce qui rend les logiciels portables : le même programme tourne sur des machines différentes parce que le système d'exploitation cache les différences entre elles.",
        ],
      },
      {
        heading: 'Espace noyau et espace utilisateur',
        body: [
          "Le noyau (kernel) est la partie du système d'exploitation qui a un accès complet au matériel. Les applications tournent en espace utilisateur — restreint — et doivent demander au noyau tout ce qui est sensible, par des appels système. Cette frontière est le filet de sécurité du système : une application qui plante peut être tuée, mais un noyau qui plante emporte toute la machine.",
          "Quand un programme lit un fichier, il ne touche pas le disque. Il demande au noyau, le noyau vérifie les autorisations, lit le disque et lui rend les données. Chaque erreur d'autorisation, chaque « accès refusé » et chaque frontière de sécurité du système vit sur cette séparation.",
        ],
      },
      {
        heading: 'Processus, threads et mémoire virtuelle',
        body: [
          "Un processus est un programme en cours d'exécution avec sa propre mémoire ; un thread est un fil de travail à l'intérieur d'un processus, qui partage cette mémoire. Un navigateur fait tourner un processus par onglet, et les threads de chaque onglet partagent la mémoire de l'onglet. Les threads démarrent à peu de frais, mais le plantage d'un thread peut emporter tout son processus.",
          "La mémoire virtuelle est la réponse du système au manque de RAM : il pagine les données les moins utilisées vers un fichier d'échange (swap) sur le disque, libérant la RAM pour ce qui est nécessaire maintenant. Ça fonctionne — mais lentement, car le disque est bien plus lent que la RAM. Une machine qui échange sans cesse paraît poussive pour exactement cette raison.",
        ],
      },
      {
        heading: "Du bouton d'alimentation au bureau",
        body: [
          "Le démarrage est une course de relais. Le micrologiciel exécute le POST — l'auto-test à la mise sous tension (Power-On Self-Test) — qui vérifie que le processeur, la mémoire et les périphériques clés répondent. Puis il trouve le périphérique de démarrage et lance le chargeur de démarrage (bootloader) : BOOTMGR sous Windows, GRUB sous Linux. Le chargeur charge le noyau, le noyau démarre les services, et l'écran de connexion apparaît.",
          "Le micrologiciel est le BIOS sur les vieilles machines et l'UEFI sur les modernes. L'UEFI est graphique, démarre plus vite, gère les grands disques GPT et prend en charge Secure Boot — un contrôle qui refuse d'exécuter un chargeur de démarrage non signé, bloquant les rootkits qui se chargent avant le système d'exploitation. La table de partitions compte aussi : MBR est limité aux disques de 2 To et à quatre partitions primaires, tandis que GPT prend en charge d'énormes disques, jusqu'à 128 partitions, et conserve des copies de sauvegarde avec contrôle d'erreurs.",
        ],
      },
    ],
    architecture: {
      caption: "La séquence de démarrage : chaque étape passe le relais à la suivante. Un échec à n'importe quelle étape arrête la machine là.",
      diagram: code(
        '  mise sous tension',
        '     |',
        '  POST — le micrologiciel vérifie processeur, RAM, périphériques',
        '     |',
        '  le micrologiciel trouve le périphérique de démarrage (UEFI / BIOS)',
        '     |',
        '  le chargeur de démarrage charge le noyau  (BOOTMGR / GRUB)',
        '     |',
        '  le noyau démarre services, pilotes, écran de connexion',
        '     |',
        '  bureau',
      ),
    },
    examples: [
      {
        title: 'La séquence de démarrage UEFI',
        code: "1. Mise sous tension -> le micrologiciel (UEFI) exécute les contrôles POST\n2. L'UEFI lit les entrées de démarrage en NVRAM, trouve la partition système EFI (disque GPT)\n3. Secure Boot vérifie la signature du chargeur de démarrage\n4. Le chargeur (Windows Boot Manager / GRUB) charge le noyau\n5. Le noyau démarre les pilotes et le premier processus (init / systemd, ou wininit)\n6. Les services démarrent -> écran de connexion",
        explanation: "Connaître l'ordre vous dit où est la panne : pas de bip POST, c'est le matériel ; « aucun périphérique de démarrage », c'est le micrologiciel ou le disque ; un plantage après le logo, c'est le système.",
      },
    ],
    cheatSheet: [
      ["Système d'exploitation", 'Gère le matériel, la mémoire, les fichiers, les processus et les utilisateurs.'],
      ['Noyau (kernel)', "Le cœur du système, avec accès complet au matériel ; les applications doivent le lui demander."],
      ['Processus', 'Un programme en cours d’exécution, avec sa mémoire isolée.'],
      ['Thread', 'Un fil de travail dans un processus, qui partage sa mémoire.'],
      ['Mémoire virtuelle', "Espace disque utilisé pour étendre la RAM quand la mémoire vient à manquer."],
      ['BIOS', "L'ancienne interface de micrologiciel ; remplacée par l'UEFI."],
      ['UEFI', 'Micrologiciel moderne : graphique, rapide, GPT, Secure Boot.'],
      ['Chargeur de démarrage', 'Charge le noyau en mémoire — BOOTMGR ou GRUB.'],
    ],
    further_reading: [
      { title: 'Microsoft — bcdedit command reference', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/bcdedit' },
      { title: 'Linux kernel — Administrator Guide', url: 'https://www.kernel.org/doc/html/latest/admin-guide/' },
      { title: 'boot(7) — Linux man page', url: 'https://man7.org/linux/man-pages/man7/boot.7.html' },
    ],
  },
  'it-files-cli': {
    overview: [
      "Les fichiers sont l'unité de travail en informatique. Tout ce que vous faites — écrire un rapport, réparer un serveur, livrer du code — consiste à créer, déplacer, lire ou supprimer des fichiers. Le système de fichiers est la carte qui les organise, et la ligne de commande est la façon la plus rapide de travailler avec eux.",
      "Cette leçon couvre les systèmes de fichiers que vous rencontrerez, le fonctionnement des chemins et des noms, le piège des extensions qui attrape les débutants, et la ligne de commande — l'interface texte que chaque serveur, et chaque cours suivant, suppose que vous savez utiliser.",
    ],
    learn: [
      {
        heading: 'Systèmes de fichiers : NTFS, ext4, FAT32, exFAT',
        body: [
          "Un système de fichiers est la structure écrite sur un volume pour que le système d'exploitation puisse stocker et retrouver les fichiers. NTFS est le choix par défaut de Windows : il suit qui peut lire ou modifier chaque fichier, journalise les changements pour qu'un plantage ne corrompe pas le volume, et prend en charge des fichiers bien plus gros que 4 Go. ext4 est le choix par défaut de Linux, avec la même journalisation et la même prise en charge des gros fichiers, conçu pour les autorisations Linux.",
          "FAT32 est universel — tous les systèmes d'exploitation peuvent le lire — mais un fichier ne peut pas dépasser 4 Go et il n'a aucune autorisation ; il survit donc sur les clés USB et les appareils photo. exFAT est le juste milieu pour les supports amovibles : multiplateforme comme FAT32, sans le plafond de 4 Go, mais sans journalisation ni autorisations non plus. Choisissez selon l'usage : NTFS ou ext4 pour les disques système, exFAT pour une clé qui doit fonctionner partout.",
        ],
      },
      {
        heading: 'Chemins, noms et le piège des extensions',
        body: [
          "Un chemin est une adresse. Un chemin absolu part de la racine — C:\\Users\\Sam\\report.pdf ou /home/sam/report.pdf — et fonctionne depuis n'importe où. Un chemin relatif part du répertoire courant : ../report.pdf signifie « un dossier au-dessus de là où je suis ». Savoir où l'on est, c'est la moitié du travail avec les fichiers.",
          "Les noms ont leurs pièges. Sous Linux, Report.txt et report.txt sont des fichiers différents — les noms sont sensibles à la casse — tandis que Windows et macOS les traitent généralement comme un seul. Et Windows masque par défaut les extensions connues : invoice.pdf.exe a l'air d'un PDF inoffensif alors que c'est en réalité un programme. Afficher les extensions est une habitude de sécurité de base.",
        ],
      },
      {
        heading: 'La ligne de commande',
        body: [
          "La ligne de commande (CLI) est une interface texte : vous tapez une commande, le shell l'exécute et répond. Il n'y a ni boutons ni fenêtres, mais il n'y a pas non plus d'ambiguïté — la même commande fait la même chose à chaque fois, ce qui la rend rapide pour le travail répétitif et facile à automatiser. C'est la langue natale des serveurs, et chaque cours suivant suppose que vous savez l'utiliser.",
          "Le shell est le programme qui lit vos commandes : Bash sous Linux, CMD et PowerShell sous Windows. Quelques commandes couvrent l'essentiel du travail quotidien : `cd` change de répertoire, `ls` liste les fichiers, `mkdir` crée un répertoire et `cat` affiche un fichier. Apprenez ces quatre-là et vous pourrez naviguer sur n'importe quel système ; le reste est du vocabulaire que l'on acquiert au fil de l'eau.",
        ],
      },
      {
        heading: 'Tampons et caches',
        body: [
          "Deux idées gardent les données en mouvement rapide, et on les confond facilement. Un tampon (buffer) retient les données pendant qu'un périphérique plus lent rattrape son retard — il lisse l'écart de vitesse entre un producteur et un consommateur, comme un réservoir entre deux tuyaux. Un cache garde les données récemment utilisées en mémoire rapide pour que la demande suivante soit servie instantanément — c'est une question de réutilisation, pas de rythme.",
          "Les deux sont partout : le système tamponne les écritures disque, le processeur met la mémoire en cache, le navigateur met les pages en cache. Quand quelque chose est lent, la première question est généralement lequel des deux manque ou est plein.",
        ],
      },
    ],
    examples: [
      {
        title: 'Se repérer',
        code: code(
          'pwd            # afficher le répertoire courant',
          'ls -la         # lister tous les fichiers, avec détails',
          'cd Documents   # entrer dans Documents',
          "cd ..          # remonter d'un niveau",
          'cd ~           # rentrer à la maison (répertoire personnel)',
        ),
        explanation: "Savoir où l'on est est la première étape — pwd vous le dit, ls vous montre ce qu'il y a, cd vous déplace.",
      },
      {
        title: 'Travailler avec les fichiers',
        code: code(
          'mkdir notes     # créer un nouveau répertoire',
          "cat todo.txt    # afficher un fichier à l'écran",
          'cp todo.txt backup.txt   # copier un fichier',
          'mv todo.txt done.txt     # renommer (déplacer) un fichier',
          'rm old.txt      # supprimer un fichier — pas de corbeille',
        ),
        explanation: "Ces cinq commandes couvrent l'essentiel du travail sur les fichiers. Notez que rm supprime immédiatement : il n'y a pas d'annulation.",
      },
    ],
    cheatSheet: [
      ['Système de fichiers', 'La structure sur un volume qui organise les fichiers — NTFS, ext4, FAT32, exFAT.'],
      ['NTFS', 'Choix par défaut de Windows : autorisations, journalisation, gros fichiers.'],
      ['ext4', 'Choix par défaut de Linux : journalisé, fiable, conçu pour les autorisations Linux.'],
      ['FAT32', 'Universel, mais limite de 4 Go par fichier et aucune autorisation.'],
      ['Chemin absolu', "Part de la racine — fonctionne depuis n'importe où."],
      ['Chemin relatif', "Part du répertoire courant — dépend d'où vous êtes."],
      ['Shell', 'Le programme qui lit les commandes CLI — Bash, CMD, PowerShell.'],
      ['CLI', 'Interface en ligne de commande : tapez des commandes, obtenez des réponses, automatisez tout.'],
    ],
    further_reading: [
      { title: 'Microsoft — Windows commands', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd' },
      { title: 'GNU Coreutils manual', url: 'https://www.gnu.org/software/coreutils/manual/html_node/index.html' },
      { title: 'ls(1) — Linux man page', url: 'https://man7.org/linux/man-pages/man1/ls.1.html' },
    ],
  },
};
