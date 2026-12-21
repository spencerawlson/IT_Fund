// Traduction fr-FR (français de France) des leçons de routage
// (10/10 : rt-fundamentals … rt-routing-troubleshooting, parcours
// complet depuis le 2026-12-20) —
// source d'auteur uniquement, lue par scripts/export-content.mjs. Ne
// jamais importer depuis le code de l'application : les corps premium
// traduits passent par l'API de contenu avec droit d'accès, comme
// l'anglais. Structure strictement parallèle à ../routing.js — le test
// de parité src/i18n/lessonI18n.test.js le vérifie. Les commandes, le
// code et les acronymes restent en anglais.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'rt-routing-security': {
    overview: [
      "Les protocoles de routage ont été conçus pour des environnements de confiance, si bien que leur posture par défaut est dangereusement ouverte. Un attaquant capable de s'appairer, d'injecter ou d'usurper peut créer un trou noir, détourner ou intercepter le trafic d'un réseau entier — et Internet l'a vu à répétition avec les détournements et les fuites BGP.",
      "Cette leçon relie le routage au programme de sécurité de Road to CISSP : les menaces (routeurs pirates, injection de routes, détournement de préfixes, fuites de routes) et les défenses (authentification, interfaces passives, filtrage de préfixes, RPKI, protection du plan de contrôle et supervision).",
    ],
    learn: [
      {
        heading: 'Les menaces',
        body: [
          "Un routeur pirate qui forme une adjacence peut injecter de fausses routes pour créer un trou noir ou capturer le trafic. En BGP, le détournement de préfixe (prefix hijacking) consiste à annoncer un espace d'adressage qui ne vous appartient pas (l'incident YouTube/Pakistan de 2008 est le cas classique), et une fuite de routes (route leak) consiste à annoncer des routes en violation de la politique, attirant du transit par un réseau qui ne devrait pas le porter. OSPF et RIP peuvent être attaqués par l'injection de LSA ou de mises à jour forgés lorsque les adjacences ne sont pas authentifiées.",
        ],
      },
      {
        heading: 'Les défenses',
        body: [
          "Authentifiez cryptographiquement chaque adjacence (trousseaux de clés HMAC-SHA pour OSPF/EIGRP/IS-IS, TCP-AO ou MD5 pour BGP) afin que les pairs non autorisés ou usurpés ne puissent pas se joindre. Rendez passives les interfaces orientées vers les hôtes, pour qu'un appareil branché sur un port d'accès ne puisse jamais s'appairer. Aux bordures BGP, filtrez les préfixes à l'entrée et à la sortie (listes de préfixes, filtres AS_PATH, limites max-prefix) et validez les origines avec les ROA RPKI afin que les annonces invalides soient rejetées.",
          "Protégez le routeur lui-même avec le contrôle du plan de contrôle (control-plane policing, CoPP) pour limiter le débit du trafic qui atteint le processus de routage et atténuer les dénis de service contre le plan de contrôle.",
        ],
      },
      {
        heading: 'Détection et SIEM',
        body: [
          "La prévention n'est jamais parfaite, alors supervisez. Journalisez les changements de routage et envoyez-les à un SIEM : alertez sur les voisins inattendus, les changements d'origine de préfixe, les remous soudains de la table et les échecs d'authentification. Les services de supervision BGP et les flux d'origine de routes détectent les détournements que vos propres routeurs ne peuvent pas voir. C'est la même discipline de détection et d'investigation que les laboratoires de tri de journaux et de SIEM de la plateforme, appliquée au plan de contrôle.",
        ],
      },
      {
        heading: 'Une liste de durcissement pour les routeurs',
        body: [
          "Protégez d'abord le plan de contrôle. Authentifiez chaque adjacence de routage (authentification OSPF et IS-IS, mots de passe TCP-AO ou MD5 pour BGP), rendez passives les interfaces orientées vers les utilisateurs afin qu'elles ne forment jamais d'adjacences, et utilisez le contrôle du plan de contrôle pour limiter le débit du trafic visant le routeur lui-même. Pour BGP, définissez aussi des limites max-prefix et le contrôle TTL GTSM (RFC 5082) afin qu'une session ne puisse pas être usurpée depuis loin.",
          "Protégez ensuite ce que le routeur accepte et annonce. Filtrez les routes entrantes avec des listes de préfixes, rejetez les bogons et vos propres préfixes arrivant de l'extérieur, validez les origines avec RPKI, et filtrez la sortie pour n'annoncer que votre propre espace ; cette dernière règle est celle qui vous empêche de provoquer une fuite de routes. Enfin, administrez l'appareil uniquement en SSH depuis un réseau d'administration, avec AAA et journalisation vers un SIEM.",
        ],
      },
    ],
    examples: [
      {
        title: "Vérifier la validité RPKI d'une route",
        code: 'ROA:  prefix 203.0.113.0/24, max length /24, origin AS64500\n\nAnnouncement                 Origin    Result\n---------------------------  --------  ---------\n203.0.113.0/24               AS64500   Valid\n203.0.113.0/24               AS64666   Invalid (wrong origin) -> drop\n203.0.113.128/25             AS64500   Invalid (longer than max length)\n198.51.100.0/24              AS64510   NotFound (no ROA)',
        explanation: "La validation d'origine de route (RFC 6811) rejette les détournements provenant du mauvais AS et les annonces plus spécifiques ; MANRS demande aux réseaux de filtrer les routes Invalid.",
      },
    ],
    cheatSheet: [
      ['Routeur pirate', 'Pair non autorisé qui injecte des routes — authentification + interfaces passives'],
      ['Détournement de préfixe', "Annoncer un espace d'adressage qui ne vous appartient pas"],
      ['Fuite de routes', 'Annoncer des routes en violation de la politique'],
      ['Authentification', 'Trousseaux HMAC-SHA (IGP), TCP-AO/MD5 (BGP)'],
      ['Filtrage de préfixes', 'listes de préfixes, filtres AS_PATH, max-prefix'],
      ['RPKI', "Valide qu'un AS est autorisé à originer un préfixe"],
      ['CoPP', 'Limite le débit du trafic vers le plan de contrôle'],
      ['Supervision', 'Journaliser les changements de routage vers un SIEM ; alerter sur les anomalies'],
    ],
    further_reading: [
      { title: 'RFC 7454: BGP Operations and Security', url: 'https://www.rfc-editor.org/info/rfc7454/' },
      { title: 'RFC 6480: An Infrastructure to Support Secure Internet Routing', url: 'https://www.rfc-editor.org/info/rfc6480/' },
      { title: 'MANRS — Mutually Agreed Norms for Routing Security', url: 'https://www.manrs.org/' },
    ],
  },
  "rt-fundamentals": {
    "cheatSheet": [
      [
        "Préfixe le plus long",
        "La route la plus spécifique (plus grand masque) gagne d'abord"
      ],
      [
        "Distance administrative",
        "Classement de confiance entre sources ; la plus basse gagne (Conn 0, Statique 1, EIGRP 90, OSPF 110, RIP 120)"
      ],
      [
        "Métrique",
        "Départage au sein d'un seul protocole"
      ],
      [
        "Prochain saut",
        "IP du routeur suivant ; peut exiger une recherche récursive vers une interface de sortie"
      ],
      [
        "Convergence",
        "Tous les routeurs s'accordent sur des chemins actuels, sans boucle"
      ],
      [
        "Plan de contrôle contre plan de données",
        "Les protocoles construisent la table (RIB) ; la FIB transfère les paquets"
      ],
      [
        "Agrégation",
        "Annoncer de nombreux préfixes comme un seul pour réduire les tables et contenir l'instabilité"
      ]
    ],
    "examples": [
      {
        "code": "Router# show ip route\nO   10.1.0.0/16 [110/20] via 10.0.0.2\nS   10.1.5.0/24 [1/0]    via 10.0.0.9\nS*  0.0.0.0/0  [1/0]     via 203.0.113.1\n\nPaquet vers 10.1.5.7  -> 10.1.5.0/24 (le plus spécifique) -> 10.0.0.9\nPaquet vers 10.1.9.7  -> 10.1.0.0/16                     -> 10.0.0.2\nPaquet vers 8.8.8.8   -> route par défaut",
        "explanation": "Le préfixe correspondant le plus spécifique gagne ; la distance administrative ne décide qu'entre le même préfixe appris de sources différentes.",
        "title": "Correspondance du préfixe le plus long"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 1812: Requirements for IP Version 4 Routers",
        "url": "https://www.rfc-editor.org/info/rfc1812/"
      },
      {
        "title": "Documentation FRRouting",
        "url": "https://docs.frrouting.org/en/latest/"
      },
      {
        "title": "Manuel Linux : ip-route(8)",
        "url": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Quand un paquet arrive, le routeur cherche l'adresse de destination et choisit la route dont le préfixe correspond le plus longuement — l'entrée la plus spécifique (le masque le plus grand). Une route d'hôte /32 bat un /24, qui bat un défaut /0, quel que soit le protocole ou la métrique qui les a produits. La spécificité se décide avant tout le reste.",
          "La route choisie donne une adresse IP de prochain saut et/ou une interface de sortie. Une route avec seulement un prochain saut (récursive) force une deuxième recherche pour trouver comment atteindre ce prochain saut ; une route avec une interface de sortie peut transférer directement."
        ],
        "heading": "La décision de transfert"
      },
      {
        "body": [
          "Les routes sont connectées (un sous-réseau sur une interface active), statiques (configurées à la main) ou dynamiques (apprises d'un protocole). Quand le même préfixe est appris de plusieurs sources, la distance administrative (AD) départage : la plus basse est la plus fiable. Connectée 0, statique 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120.",
          "Une métrique ne compare que des routes du même protocole — coût OSPF contre coût OSPF, nombre de sauts contre nombre de sauts. L'AD décide entre protocoles ; la métrique décide au sein d'un protocole."
        ],
        "heading": "D'où viennent les routes, et à qui faire confiance"
      },
      {
        "body": [
          "Le plan de contrôle exécute les protocoles de routage et construit la table de routage (la RIB) ; le plan de données transfère les paquets à l'aide de la table de transfert dérivée (la FIB). Les séparer permet au transfert de rester rapide pendant que les protocoles réfléchissent.",
          "Après tout changement de topologie, le réseau est en convergence jusqu'à ce que chaque routeur ait de nouveau une vue à jour et sans boucle. Une convergence rapide et une bonne agrégation (annoncer de nombreux préfixes comme un seul) sont ce qui garde les grands réseaux stables."
        ],
        "heading": "Plan de contrôle contre plan de données, et convergence"
      },
      {
        "body": [
          "Le routeur qui prend ces décisions est un appareil 1U : deux ports WAN face à Internet ou au réseau suivant, quatre ports LAN face à l'intérieur, et un port de gestion séparé pour que le trafic d'administration n'emprunte jamais le chemin des données. Un port console donne un accès CLI série pour le jour où le réseau lui-même est en panne. À l'intérieur, un processeur multicœur et de la RAM ECC conservent la table de routage et la table de transfert que décrit la leçon — le plan de contrôle et le plan de données sont des logiciels, mais ils s'exécutent sur ce matériel, et un routeur portant une table Internet complète a besoin de la mémoire pour la contenir."
        ],
        "heading": "L'appareil qui route"
      },
      {
        "body": [
          "Chaque protocole dynamique est une réponse à la même question — comment les routeurs s'accordent-ils sur les chemins sans qu'un humain dessine la carte — mais les réponses diffèrent par l'algorithme, la métrique et l'échelle. La couleur regroupe les familles : les IGP (Interior Gateway Protocols) s'exécutent au sein d'une organisation ; BGP, le seul EGP (Exterior Gateway Protocol), relie les organisations entre elles.",
          {
            "stack": {
              "items": [
                {
                  "badge": "RIP",
                  "does": "L'IGP classique qui route par rumeur : les voisins annoncent toute leur table, et le meilleur chemin est celui qui compte le moins de sauts. Le nombre de sauts est la métrique, et 15 sauts est le maximum — 16 signifie injoignable, ce qui limite RIP aux petits réseaux.",
                  "examples": "15 sauts max — 16 est injoignable ; AD 120",
                  "name": "RIP — Routing Information Protocol",
                  "tag": "vecteur de distance",
                  "tone": 3
                },
                {
                  "badge": "OSPF",
                  "does": "L'IGP à état de liens en standard ouvert. Chaque routeur apprend la topologie complète et exécute l'algorithme du plus court chemin de Dijkstra. La métrique est le coût, dérivé de la bande passante (bande passante de référence divisée par la bande passante de l'interface) ; le coût le plus bas gagne. Les grands réseaux sont divisés en zones pour contenir l'inondation.",
                  "examples": "Coût issu de la bande passante ; AD 110 ; les zones le font passer à l'échelle",
                  "name": "OSPF — Open Shortest Path First",
                  "tag": "état de liens",
                  "tone": 2
                },
                {
                  "badge": "EIGRP",
                  "does": "IGP d'origine Cisco qui se comporte comme un protocole à vecteur de distance avancé. Sa métrique composite pondère par défaut la bande passante et le délai. L'algorithme DUAL précalcule des successeurs faisables, donnant une convergence très rapide — et c'est l'IGP dynamique le plus fiable, avec une AD de 90.",
                  "examples": "AD 90 — IGP dynamique le plus fiable",
                  "name": "EIGRP — Enhanced Interior Gateway Routing Protocol",
                  "tag": "hybride",
                  "tone": 4
                },
                {
                  "badge": "IS-IS",
                  "does": "L'autre IGP à état de liens, né dans le monde OSI et favori des grands fournisseurs de services. Au lieu des zones de type OSPF, il utilise des niveaux : le niveau 1 route au sein d'une zone, le niveau 2 forme l'épine dorsale inter-zones, et les routeurs L1/L2 parlent les deux.",
                  "examples": "Des niveaux, pas des zones : L1 à l'intérieur, L2 entre zones",
                  "name": "IS-IS — Intermediate System to Intermediate System",
                  "tag": "état de liens",
                  "tone": 2
                },
                {
                  "badge": "BGP",
                  "does": "L'EGP qui fait fonctionner Internet lui-même. BGP ne mesure pas les liens — il échange des chemins comme des séquences de numéros de systèmes autonomes (l'AS-path) et applique une politique pour choisir. Il emprunte TCP 179, et sa confiance diffère selon le côté : eBGP a une AD de 20, iBGP de 200.",
                  "examples": "Métrique AS-path ; eBGP 20, iBGP 200 ; TCP 179",
                  "name": "BGP — Border Gateway Protocol",
                  "tag": "vecteur de chemin",
                  "tone": 7
                }
              ],
              "title": "Protocoles de routage comparés"
            }
          }
        ],
        "heading": "Les protocoles de routage en un coup d'œil"
      }
    ],
    "overview": [
      "Le routage, c'est la façon dont un routeur décide où envoyer un paquet qu'il n'a pas émis. Il compare l'adresse IP de destination du paquet à sa table de routage et le transfère par le meilleur chemin correspondant — saut par saut, chaque routeur prenant sa propre décision indépendante.",
      "Cette leçon couvre les éléments de base que tous les protocoles partagent : la table de routage, l'origine des routes (connectées, statiques, dynamiques), la correspondance du préfixe le plus long, la distance administrative, les métriques, la convergence et la séparation entre le plan de contrôle et le plan de données."
    ]
  },
  "rt-static": {
    "cheatSheet": [
      [
        "Route statique",
        "Configurée à la main ; prévisible, sans surcharge, sans auto-réparation"
      ],
      [
        "Route par défaut",
        "0.0.0.0/0 — correspond à tout ce qui n'est pas routé plus spécifiquement"
      ],
      [
        "Statique récursive",
        "IP de prochain saut seulement ; exige une deuxième recherche"
      ],
      [
        "Statique directement attachée",
        "Nomme l'interface de sortie ; pas de récursion"
      ],
      [
        "Statique flottante",
        "Sauvegarde avec AD plus élevée ; ne s'installe que si le principal tombe"
      ],
      [
        "Vérifier",
        "show ip route / show ipv6 route ; surveillez S*"
      ]
    ],
    "examples": [
      {
        "code": "! Statique directement attachée vers un LAN\nip route 192.168.20.0 255.255.255.0 GigabitEthernet0/1\n\n! Statique récursive via un prochain saut\nip route 10.2.0.0 255.255.0.0 10.0.0.2\n\n! Route par défaut (passerelle de dernier recours)\nip route 0.0.0.0 0.0.0.0 203.0.113.1\n\n! Sauvegarde statique flottante (AD 200) sur un lien secondaire\nip route 0.0.0.0 0.0.0.0 198.51.100.1 200",
        "title": "Statique, par défaut et statique flottante (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 1812: Requirements for IP Version 4 Routers",
        "url": "https://www.rfc-editor.org/info/rfc1812/"
      },
      {
        "title": "ip-route(8) — page de manuel Linux",
        "url": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "title": "Routes statiques — Documentation FRRouting",
        "url": "https://docs.frrouting.org/en/latest/static.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Une route statique épingle une destination à un prochain saut ou à une interface de sortie. Une route par défaut, `0.0.0.0/0` (ou `::/0` pour IPv6), est la passerelle de dernier recours : elle correspond à tout ce qu'aucune route plus spécifique ne couvre, et c'est ainsi que les sites en impasse (stub) atteignent Internet.",
          "Une statique récursive ne nomme qu'une IP de prochain saut, donc le routeur doit résoudre cette IP en une interface ; une statique directement attachée nomme l'interface de sortie et évite la deuxième recherche."
        ],
        "heading": "Routes statiques et par défaut"
      },
      {
        "body": [
          "Une statique flottante est une sauvegarde avec une distance administrative délibérément plus élevée que la route préférée. Tant que le chemin principal (AD plus basse) est actif, la route flottante reste hors de la table ; quand le principal disparaît, la sauvegarde s'installe automatiquement. Par exemple, pour sauvegarder une route OSPF (AD 110), configurez la statique avec une AD de 200 : tant qu'OSPF est actif, son AD 110 gagne et la statique reste hors de la table, et si OSPF perd la route, la statique AD 200 s'installe automatiquement. Une statique avec une AD plus basse que la route dynamique — disons AD 5 — gagnerait immédiatement et n'est pas du tout une sauvegarde."
        ],
        "heading": "Routes statiques flottantes"
      },
      {
        "body": [
          "Une seule route par défaut erronée peut créer un trou noir ou détourner chaque paquet sans correspondance du réseau, donc vérifiez `show ip route` après tout changement. Les statiques ne peuvent pas être usurpées par un voisin pirate, ce qui les rend attrayantes sur les petits liens de confiance à chemin unique — mais sur tout ce qui est plus grand, leur absence d'auto-réparation est un handicap."
        ],
        "heading": "Implications de sécurité"
      },
      {
        "body": [
          "Les routes statiques ne sont pas un raccourci de débutant ; elles sont la conception correcte à plusieurs endroits. Un réseau en impasse avec une seule sortie, comme une succursale avec un seul lien vers le siège, n'a besoin que d'une route par défaut : il n'existe aucun chemin alternatif qu'un protocole pourrait découvrir. Les routes statiques sont aussi prévisibles, ne consomment ni processeur ni bande passante pour des mises à jour de protocole, et ne peuvent pas être manipulées par un appareil pirate envoyant de fausses mises à jour de routage.",
          "Leur faiblesse est qu'elles ne réagissent pas. Si le prochain saut tombe en panne mais que l'interface reste active, le routeur continue d'envoyer le trafic dans un trou noir. Associez les routes statiques importantes à un mécanisme de suivi (une sonde IP SLA qui retire la route quand le prochain saut cesse de répondre) ou à une sauvegarde statique flottante, et documentez chaque route statique, parce que personne ne se souvient pourquoi une route vers 10.99.0.0/16 existe trois ans plus tard."
        ],
        "heading": "Quand le routage statique est le bon choix"
      }
    ],
    "overview": [
      "Les routes statiques sont des chemins que vous configurez à la main. Elles n'ajoutent aucune surcharge de protocole, sont complètement prévisibles et ne peuvent pas être manipulées par un voisin — mais elles ne s'adaptent pas quand la topologie change, donc elles ne passent pas à l'échelle.",
      "Cette leçon couvre les routes statiques et par défaut, les statiques récursives contre directement attachées, les statiques flottantes pour la sauvegarde, et les implications de sécurité d'une route par défaut erronée."
    ]
  },
  "rt-rip": {
    "cheatSheet": [
      [
        "Métrique",
        "Nombre de sauts (ignore la bande passante)"
      ],
      [
        "Sauts max",
        "15 utilisables ; 16 = injoignable"
      ],
      [
        "Horizon partagé",
        "Ne pas annoncer une route par son interface source"
      ],
      [
        "Empoisonnement de route",
        "Annoncer une route morte en métrique 16"
      ],
      [
        "Poison reverse",
        "Renvoyer la route empoisonnée vers la source"
      ],
      [
        "RIPv2 contre v1",
        "Classless, multicast 224.0.0.9, authentification"
      ],
      [
        "RIPng",
        "RIP pour IPv6 (UDP 521)"
      ]
    ],
    "examples": [
      {
        "code": "router rip\n version 2\n no auto-summary\n network 192.168.1.0\n network 10.0.0.0\n passive-interface GigabitEthernet0/0   ! face aux hôtes : annoncer, ne pas s'appairer",
        "title": "RIPv2 avec une interface passive (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 2453: RIP Version 2",
        "url": "https://www.rfc-editor.org/info/rfc2453/"
      },
      {
        "title": "RFC 2080: RIPng for IPv6",
        "url": "https://www.rfc-editor.org/info/rfc2080/"
      },
      {
        "title": "RFC 2091: Triggered Extensions to RIP to Support Demand Circuits",
        "url": "https://www.rfc-editor.org/info/rfc2091/"
      }
    ],
    "learn": [
      {
        "body": [
          "Un routeur à vecteur de distance ne construit pas de carte du réseau. Il croit simplement ce que ses voisins lui disent (« routage par rumeur ») et ajoute sa propre distance. La distance de RIP est le nombre de sauts, donc il ignore entièrement la bande passante — un chemin de 3 sauts sur des liens gigabit perd contre un chemin de 2 sauts sur un lien série lent.",
          "La métrique plafonne à 15 ; 16 signifie injoignable. Ce plafond bas limite la taille du réseau, mais borne aussi jusqu'où une boucle peut compter."
        ],
        "heading": "Vecteur de distance par rumeur"
      },
      {
        "body": [
          "L'horizon partagé (split horizon) interdit d'annoncer une route par l'interface où elle a été apprise, tuant la plus simple boucle à deux routeurs. L'empoisonnement de route annonce une route morte avec une métrique de 16, pour que les voisins la retirent immédiatement au lieu de la laisser expirer. Le poison reverse renvoie cette route empoisonnée vers la source comme un « pas par moi » explicite.",
          "Avec les mises à jour déclenchées (envoyer les changements tout de suite plutôt qu'attendre le temporisateur périodique), ces mécanismes apprivoisent le problème du comptage à l'infini qui afflige les conceptions naïves à vecteur de distance."
        ],
        "heading": "Arrêter les boucles"
      },
      {
        "body": [
          "RIPv1 est classful et diffuse ses mises à jour en broadcast. RIPv2 est classless (prend en charge VLSM/CIDR), envoie en multicast à 224.0.0.9 et prend en charge l'authentification. RIPng transporte IPv6 sur UDP 521. Sur toutes les versions, marquez les interfaces face aux hôtes comme passives pour annoncer leurs sous-réseaux sans y envoyer ni accepter de mises à jour, et activez l'authentification RIPv2 pour qu'un appareil pirate ne puisse pas injecter de routes."
        ],
        "heading": "Versions et durcissement"
      },
      {
        "body": [
          "Les limites de RIP sont sévères : un maximum de 15 sauts, une métrique en nombre de sauts qui ignore la bande passante et une convergence mesurée en minutes. Les réseaux d'entreprise modernes utilisent OSPF, EIGRP ou IS-IS à la place. RIP apparaît encore dans les petits réseaux hérités, dans certains appareils embarqués et industriels, et aux examens de certification, parce qu'il est l'exemple le plus clair de la façon dont le routage à vecteur de distance fonctionne et échoue.",
          "Si vous héritez d'un réseau RIP, durcissez-le avant de le remplacer : exécutez RIPv2 (RIPv1 n'a ni authentification ni masques de sous-réseau), activez l'authentification MD5 ou par clé sur chaque interface, et rendez passives les interfaces face aux hôtes pour que le routeur n'annonce pas aux segments utilisateurs ni n'accepte leurs mises à jour. Planifiez ensuite la migration vers un protocole à état de liens."
        ],
        "heading": "Pourquoi RIP survit, et où vous le rencontrerez"
      }
    ],
    "overview": [
      "RIP est le protocole classique à vecteur de distance : les routeurs annoncent toute leur table aux voisins directement connectés et choisissent les chemins par nombre de sauts. Il est simple et facile à configurer, et c'est exactement pourquoi il est utile pour apprendre comment le routage dynamique — et les boucles de routage — se comportent réellement.",
      "Cette leçon couvre la métrique en nombre de sauts et la limite de 15 sauts, les versions de RIP (v1, v2, RIPng), les temporisateurs et les mécanismes de prévention des boucles : horizon partagé (split horizon), empoisonnement de route, poison reverse et mises à jour déclenchées."
    ]
  },
  "rt-ospf": {
    "cheatSheet": [
      [
        "Type",
        "État de liens ; inonde des LSA, exécute SPF (Dijkstra)"
      ],
      [
        "Identifiant de routeur",
        "IP loopback la plus élevée, sinon IP active la plus élevée, sinon défini à la main"
      ],
      [
        "Métrique",
        "Coût = bande passante de référence ÷ bande passante de l'interface"
      ],
      [
        "État Full",
        "Adjacence complète et LSDB synchronisées"
      ],
      [
        "Zone 0",
        "L'épine dorsale ; chaque zone doit s'y connecter"
      ],
      [
        "ABR / ASBR",
        "Bordure zone↔épine dorsale / injecteur de routes externes"
      ],
      [
        "DR/BDR",
        "Réduit l'inondation sur les segments multi-accès en broadcast"
      ],
      [
        "IPv6",
        "OSPFv3"
      ]
    ],
    "examples": [
      {
        "code": "router ospf 1\n router-id 1.1.1.1\n auto-cost reference-bandwidth 10000   ! référence 10 Gbps\n network 10.0.12.0 0.0.0.3 area 0\n network 192.168.1.0 0.0.0.255 area 0\n passive-interface GigabitEthernet0/0  ! LAN : annoncer, ne pas s'appairer",
        "title": "OSPF en Zone 0 avec une interface passive (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 2328: OSPF Version 2",
        "url": "https://www.rfc-editor.org/info/rfc2328/"
      },
      {
        "title": "RFC 5340: OSPF for IPv6",
        "url": "https://www.rfc-editor.org/info/rfc5340/"
      },
      {
        "title": "RFC 5709: OSPFv2 HMAC-SHA Cryptographic Authentication",
        "url": "https://www.rfc-editor.org/info/rfc5709/"
      }
    ],
    "learn": [
      {
        "body": [
          "Les routeurs se trouvent avec des paquets Hello, qui doivent s'accorder sur la zone, le sous-réseau/masque, les temporisateurs et l'authentification avant qu'une adjacence puisse se former. L'adjacence parcourt des états — Down, Init, 2-Way, ExStart, Exchange, Loading, Full — et ce n'est qu'à Full que les deux routeurs ont synchronisé leurs bases de données d'état de liens.",
          "Chaque routeur émet des LSA (annonces d'état de liens) décrivant ses liens ; elles inondent la zone jusqu'à ce que chaque routeur détienne la même LSDB. Un blocage en ExStart/Exchange signifie presque toujours une incompatibilité de MTU."
        ],
        "heading": "Voisins, adjacences et base de données"
      },
      {
        "body": [
          "Contre la LSDB complète, chaque routeur exécute SPF (Dijkstra) pour construire son propre arbre des plus courts chemins, en utilisant le coût comme métrique. Le coût est dérivé de la bande passante de l'interface (bande passante de référence ÷ bande passante), donc vous devriez définir une bande passante de référence cohérente dans tout le réseau dès que les liens dépassent 100 Mbps.",
          "OSPF passe à l'échelle grâce aux zones. Chaque zone non dorsale doit toucher la Zone 0 (l'épine dorsale) ; un routeur de bordure de zone (ABR) relie une zone à l'épine dorsale et agrège entre elles, tandis qu'un ASBR injecte des routes externes (d'un autre protocole) dans OSPF."
        ],
        "heading": "SPF, coût et zones"
      },
      {
        "body": [
          "Sur un segment multi-accès en broadcast, si chaque routeur était en adjacence complète avec chaque autre, les LSA en double inonderaient le segment. OSPF élit un routeur désigné (et un suppléant) pour que tout le monde ne forme une adjacence complète qu'avec le DR/BDR, réduisant drastiquement l'inondation. Les liens point à point n'ont pas besoin de DR.",
          "Sécurisez OSPF avec une authentification cryptographique sur les adjacences et `passive-interface` sur les ports face aux hôtes, pour qu'un appareil pirate ne puisse pas s'appairer et injecter de faux LSA. OSPFv3 transporte IPv6 (et, via les familles d'adresses, IPv4 aussi)."
        ],
        "heading": "DR/BDR et durcissement"
      }
    ],
    "overview": [
      "OSPF est le protocole de passerelle intérieure le plus courant en entreprise. Il est à état de liens : chaque routeur inonde une description de ses propres liens, si bien que tous les routeurs d'une zone construisent une base de données identique et calculent indépendamment les plus courts chemins avec l'algorithme de Dijkstra. Le résultat converge vite et évite les boucles qui hantent les protocoles à vecteur de distance.",
      "Cette leçon couvre les identifiants de routeur, la découverte de voisins par Hello et les états d'adjacence, les LSA et la LSDB, SPF et le coût, la hiérarchie de zones avec l'épine dorsale Zone 0, les ABR/ASBR et l'élection DR/BDR sur les liens multi-accès."
    ]
  },
  "rt-eigrp": {
    "cheatSheet": [
      [
        "Algorithme",
        "DUAL — sauvegardes précalculées, sans boucle"
      ],
      [
        "Métrique",
        "Composite : bande passante + délai par défaut"
      ],
      [
        "Successeur",
        "Meilleure route, installée dans la table"
      ],
      [
        "Successeur faisable",
        "Sauvegarde préqualifiée sans boucle"
      ],
      [
        "Condition de faisabilité",
        "RD du voisin < FD actuelle"
      ],
      [
        "AD",
        "90 interne, 170 externe"
      ],
      [
        "Stub",
        "Limite les routes annoncées et la portée des requêtes"
      ]
    ],
    "examples": [
      {
        "code": "router eigrp 100\n network 10.0.0.0 0.0.0.255\n network 192.168.10.0 0.0.0.255\n passive-interface GigabitEthernet0/0\n eigrp stub connected summary        ! sur un routeur rayon",
        "title": "EIGRP avec mode nommé et un rayon stub (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 7868: Cisco's Enhanced Interior Gateway Routing Protocol (EIGRP)",
        "url": "https://www.rfc-editor.org/info/rfc7868/"
      },
      {
        "title": "RFC 7868 — IETF Datatracker",
        "url": "https://datatracker.ietf.org/doc/html/rfc7868"
      }
    ],
    "learn": [
      {
        "body": [
          "Les routeurs EIGRP découvrent leurs voisins avec des Hello (multicast 224.0.0.10) et doivent s'accorder sur le numéro d'AS et les valeurs K pour s'appairer. Sa métrique est composite — par défaut la bande passante et le délai (la charge, la fiabilité et la MTU sont disponibles mais désactivées, pour garder la métrique stable). Les routes EIGRP internes ont une AD de 90 ; les externes (redistribuées) de 170."
        ],
        "heading": "La métrique composite et les voisins"
      },
      {
        "body": [
          "Pour chaque destination, EIGRP suit une distance faisable (sa propre meilleure métrique) et la distance rapportée de chaque voisin (la métrique de ce voisin vers le préfixe). Le successeur est le meilleur prochain saut et entre dans la table de routage. Un successeur faisable est une sauvegarde préqualifiée.",
          "Une sauvegarde ne se qualifie que si elle satisfait la condition de faisabilité : la distance rapportée du voisin est inférieure à votre distance faisable actuelle. Cela prouve que le voisin est réellement plus proche de la destination, donc l'utiliser ne peut pas créer de boucle. Si le successeur tombe et qu'un successeur faisable existe, DUAL bascule instantanément sans recalcul."
        ],
        "heading": "DUAL : successeurs et successeurs faisables"
      },
      {
        "body": [
          "Dans les conceptions en étoile (hub-and-spoke), un rayon configuré comme stub EIGRP n'annonce que ses routes connectées/agrégées et dit au concentrateur de ne pas lui envoyer de requêtes. Cela réduit le domaine de requêtes, qui est la principale chose qui ralentit la convergence EIGRP à grande échelle. EIGRP prend aussi en charge IPv4 et IPv6 et, bien qu'historiquement propriétaire de Cisco, il est maintenant publié comme RFC 7868 à titre informatif."
        ],
        "heading": "Passer à l'échelle avec les stubs"
      },
      {
        "body": [
          "La table de topologie est d'où vient la vitesse d'EIGRP. `show ip eigrp topology` liste, pour chaque préfixe, le successeur et tout successeur faisable avec leur distance faisable (FD) et leur distance rapportée (RD). Une route n'est un successeur faisable que si sa RD est inférieure à la FD actuelle, ce qui garantit que le chemin est sans boucle. Quand le successeur tombe, un successeur faisable est installé immédiatement, sans envoyer de requêtes.",
          "Si aucun successeur faisable n'existe, la route passe active et le routeur interroge ses voisins. Dans un grand réseau, ces requêtes peuvent se répandre loin, et un routeur qui ne reçoit jamais de réponse laisse la route coincée en actif (stuck-in-active), réinitialisant le voisin qui n'a pas répondu. Agréger les routes et configurer des routeurs stub borne la portée des requêtes, et c'est pourquoi la section sur l'échelle insiste dessus."
        ],
        "heading": "Regarder DUAL travailler"
      }
    ],
    "overview": [
      "EIGRP est le protocole à vecteur de distance avancé de Cisco. Il garde la simplicité du vecteur de distance, mais ajoute DUAL, qui précalcule des chemins de sauvegarde sans boucle pour que le basculement soit presque instantané — souvent plus rapide que la reconvergence OSPF.",
      "Cette leçon couvre les voisins et la métrique composite, les concepts DUAL (distance faisable, distance rapportée, successeur, successeur faisable), la condition de faisabilité qui garantit l'absence de boucle, et le routage stub."
    ]
  },
  "rt-isis": {
    "cheatSheet": [
      [
        "Type",
        "État de liens sur la couche 2 (CLNS), pas IP"
      ],
      [
        "Niveaux",
        "L1 intra-zone, L2 épine dorsale, L1/L2 les deux"
      ],
      [
        "Épine dorsale",
        "Ensemble contigu de routeurs de niveau 2"
      ],
      [
        "NET/NSAP",
        "Identité du routeur encodant zone + identifiant de système"
      ],
      [
        "LSP",
        "PDU d'état de liens inondée pour construire la LSDB"
      ],
      [
        "DIS",
        "Routeur désigné sur un LAN (pas de suppléant)"
      ],
      [
        "IPv6",
        "Ajouté par TLV — aucune nouvelle version du protocole"
      ]
    ],
    "examples": [
      {
        "code": "router isis CORE\n net 49.0001.1921.6800.1001.00     ! zone 49.0001, identifiant de système 1921.6800.1001\n is-type level-2-only\n metric-style wide\n!\ninterface Gi0/0\n ip router isis CORE\n isis network point-to-point",
        "explanation": "Le NET encode la zone et un identifiant de système unique. IS-IS s'exécute directement sur la couche 2, pas sur IP, et c'est une raison pour laquelle les grands FAI le favorisent.",
        "title": "Une configuration IS-IS minimale"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 1195: Use of OSI IS-IS for Routing in TCP/IP and Dual Environments",
        "url": "https://www.rfc-editor.org/info/rfc1195/"
      },
      {
        "title": "RFC 5308: Routing IPv6 with IS-IS",
        "url": "https://www.rfc-editor.org/info/rfc5308/"
      },
      {
        "title": "RFC 5304: IS-IS Cryptographic Authentication",
        "url": "https://www.rfc-editor.org/info/rfc5304/"
      }
    ],
    "learn": [
      {
        "body": [
          "Les routeurs IS-IS sont de niveau 1 (intra-zone), de niveau 2 (épine dorsale inter-zones) ou L1/L2 (les deux — l'équivalent d'un ABR OSPF). L'épine dorsale est simplement la chaîne contiguë des routeurs de niveau 2 ; contrairement à la Zone 0 fixe d'OSPF, il n'y a pas de numéro de zone magique, l'ensemble L2 doit simplement rester connecté.",
          "Un routeur s'identifie avec un NET (Network Entity Title), une adresse NSAP qui encode l'identifiant de zone et un identifiant de système — notamment pas une adresse IP, ce qui garde le plan de contrôle hors du plan de données IP."
        ],
        "heading": "Niveaux et épine dorsale"
      },
      {
        "body": [
          "Chaque routeur émet des PDU d'état de liens (LSP) décrivant ses liens ; elles inondent le réseau pour que chaque routeur détienne une base de données identique et exécute SPF pour les plus courts chemins — la même idée d'état de liens qu'OSPF. Sur un LAN, IS-IS élit un DIS (Designated Intermediate System) pour réduire l'inondation, analogue au DR d'OSPF mais sans DIS suppléant et avec une préemption plus simple."
        ],
        "heading": "LSP, SPF et le DIS"
      },
      {
        "body": [
          "IS-IS passe à l'échelle proprement, et parce que les routes et les familles d'adresses sont transportées dans des TLV, ajouter IPv6 n'a demandé que de nouveaux TLV — aucune nouvelle version du protocole, contrairement à OSPFv2 → OSPFv3. Les métriques larges ont supprimé le petit plafond de métrique par lien d'origine. S'exécuter sur CLNS signifie aussi que le plan de contrôle du routage est plus difficile à atteindre et à attaquer depuis le plan de données IP."
        ],
        "heading": "Pourquoi les fournisseurs l'aiment"
      },
      {
        "body": [
          "Les commandes reflètent celles d'OSPF. `show isis neighbors` confirme les adjacences et leur niveau (L1, L2 ou L1L2) ; `show isis database` liste les PDU d'état de liens que chaque routeur détient, qui devraient être identiques entre routeurs du même niveau ; et `show ip route isis` montre ce qu'IS-IS a réellement installé. Une adjacence manquante est habituellement un niveau incompatible, une zone incompatible sur un lien L1, une MTU ou une authentification incompatible, ou une interface où IS-IS n'est pas activé.",
          "Parce qu'IS-IS transporte ses informations dans des TLV plutôt que dans des formats de paquets fixes, il a été étendu pour IPv6 sans nouvelle version du protocole et il est la base habituelle du routage par segments et de l'ingénierie de trafic dans les réseaux de fournisseurs. Activez l'authentification pour les Hello comme pour les LSP ; sans elle, un appareil sur le lien peut former une adjacence et injecter des routes."
        ],
        "heading": "Exploiter IS-IS au quotidien"
      }
    ],
    "overview": [
      "IS-IS est un protocole à état de liens, comme OSPF, mais il s'exécute directement sur la couche 2 (CLNS) plutôt que sur IP. Cette conception, plus son extensibilité par TLV, en fait un favori des grandes épines dorsales de fournisseurs de services.",
      "Cette leçon couvre la hiérarchie niveau 1 / niveau 2, l'adressage NET (NSAP), les LSP et la base de données d'état de liens, le DIS sur les segments LAN, et pourquoi IS-IS a ajouté IPv6 si facilement."
    ]
  },
  "rt-bgp": {
    "cheatSheet": [
      [
        "Rôle",
        "Routage inter-AS (Internet) à vecteur de chemin"
      ],
      [
        "Transport",
        "TCP 179 ; pairs configurés explicitement"
      ],
      [
        "eBGP contre iBGP",
        "Entre AS (AD 20) contre au sein d'un AS (AD 200)"
      ],
      [
        "AS_PATH",
        "AS traversés ; prévention des boucles + chemin le plus court"
      ],
      [
        "LOCAL_PREF",
        "Politique sortante au sein de l'AS (le plus élevé gagne)"
      ],
      [
        "MED",
        "Suggère le point d'entrée d'un voisin (le plus bas gagne)"
      ],
      [
        "Réflecteur de route",
        "Supprime le besoin de maillage complet iBGP"
      ],
      [
        "Filtrage",
        "Listes de préfixes, filtres AS_PATH, max-prefix, RPKI"
      ]
    ],
    "examples": [
      {
        "code": "router bgp 65001\n neighbor 203.0.113.1 remote-as 65002\n network 198.51.100.0 mask 255.255.255.0\n neighbor 203.0.113.1 prefix-list OUT out\n neighbor 203.0.113.1 maximum-prefix 1000\n!\nip prefix-list OUT permit 198.51.100.0/24   ! n'annoncer que ce qui nous appartient",
        "title": "Appairage eBGP avec un filtre par liste de préfixes (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 4271: A Border Gateway Protocol 4 (BGP-4)",
        "url": "https://www.rfc-editor.org/info/rfc4271/"
      },
      {
        "title": "RFC 7454: BGP Operations and Security",
        "url": "https://www.rfc-editor.org/info/rfc7454/"
      },
      {
        "title": "RFC 8212: Default External BGP (EBGP) Route Propagation Behavior without Policies",
        "url": "https://www.rfc-editor.org/info/rfc8212/"
      }
    ],
    "learn": [
      {
        "body": [
          "Un système autonome est un réseau sous une seule politique de routage, identifié par un ASN. Les pairs BGP sont configurés explicitement et dialoguent sur TCP 179 — ce transport fiable dispense BGP des inondations des IGP. eBGP fonctionne entre AS différents (AD 20) ; iBGP fonctionne au sein d'un même AS (AD 200) et, comme iBGP ne réannonce pas les routes apprises d'un pair iBGP à un autre, il exige un maillage complet ou des réflecteurs de route.",
          "Les pairs échangent des messages OPEN (établissement), UPDATE (annonce/retrait de NLRI avec attributs), KEEPALIVE (maintien de session) et NOTIFICATION (erreur/fermeture)."
        ],
        "heading": "Systèmes autonomes et sessions"
      },
      {
        "body": [
          "BGP n'utilise pas une métrique unique ; il parcourt une liste ordonnée d'attributs. Chez Cisco, l'ordre commence par : Weight le plus élevé (local au routeur), puis Local Preference la plus élevée (politique sortante à l'échelle de l'AS), routes d'origine locale, AS_PATH le plus court, Origin le plus bas, MED le plus bas, eBGP avant iBGP, et ainsi de suite.",
          "AS_PATH liste les AS traversés par une route — il sert à la fois à prévenir les boucles (rejeter les routes contenant votre propre ASN) et à préférer le chemin le plus court. LOCAL_PREF oriente le trafic qui quitte votre AS ; MED suggère à un voisin quel point d'entrée dans votre AS préférer ; les communautés étiquettent les routes pour que les pairs appliquent la politique convenue."
        ],
        "heading": "Attributs et sélection du meilleur chemin"
      },
      {
        "body": [
          "Les réflecteurs de route suppriment l'exigence de maillage complet iBGP en réannonçant les routes iBGP, ce qui évite n(n-1)/2 sessions. Comme BGP croit ce qu'un pair annonce, le filtrage est essentiel : listes de préfixes, filtres AS_PATH, limites max-prefix et validation d'origine RPKI vous protègent — ainsi que le reste d'Internet — des fuites et des détournements."
        ],
        "heading": "Échelle et sécurité"
      }
    ],
    "overview": [
      "BGP est le protocole de routage d'Internet. C'est un protocole à vecteur de chemin qui échange l'accessibilité entre systèmes autonomes et choisit les chemins selon la politique et les attributs, pas selon un coût interne. Si une organisation se connecte à plusieurs fournisseurs (multihoming), c'est BGP qui le permet.",
      "Cette leçon couvre les systèmes autonomes et les ASN, eBGP contre iBGP, les types de messages BGP, les principaux attributs de chemin, l'ordre de sélection du meilleur chemin et les outils d'échelle et de sécurité comme les réflecteurs de route et le filtrage de préfixes."
    ]
  },
  "rt-redistribution": {
    "cheatSheet": [
      [
        "Redistribution",
        "Injecter des routes d'un protocole dans un autre"
      ],
      [
        "Métrique initiale",
        "Métrique de départ requise (les métriques ne traversent pas les protocoles)"
      ],
      [
        "OSPF E2 contre E1",
        "E2 = coût initial seulement ; E1 ajoute le coût interne"
      ],
      [
        "Étiquette de route",
        "Marquer les routes pour les filtrer au retour"
      ],
      [
        "Ajustement de l'AD",
        "Garder les routes natives préférées aux copies redistribuées"
      ],
      [
        "Point unique",
        "Moins de frontières = moins de boucles"
      ],
      [
        "Vérifier",
        "show ip route + traceroute sur les deux domaines"
      ]
    ],
    "examples": [
      {
        "code": "router eigrp 100\n redistribute ospf 1 metric 1000000 100 255 1 1500 route-map FROM-OSPF\n!\nroute-map FROM-OSPF deny 10\n match tag 110            ! bloquer les routes étiquetées à la sortie\nroute-map FROM-OSPF permit 20\n set tag 100",
        "title": "Redistribuer OSPF dans EIGRP avec un filtre par étiquette (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "OSPF — FRRouting Documentation",
        "url": "https://docs.frrouting.org/en/latest/ospfd.html"
      },
      {
        "title": "Zebra — FRRouting Documentation",
        "url": "https://docs.frrouting.org/en/latest/zebra.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Chaque protocole mesure les chemins différemment — le coût OSPF ne signifie rien pour EIGRP, dont la métrique composite ne signifie rien pour RIP. Quand vous redistribuez, vous devez donc fournir une métrique initiale (par défaut) pour les routes injectées, afin de leur donner une valeur de départ sensée dans le protocole receveur. Lors d'une redistribution dans OSPF, les routes externes sont de type externe 2 (E2) par défaut, ne portant que le coût initial ; E1 ajoute le coût interne en chemin."
        ],
        "heading": "Pourquoi les métriques ne se traduisent pas"
      },
      {
        "body": [
          "Avec une redistribution bidirectionnelle entre deux protocoles, une route peut quitter le domaine A, entrer dans le domaine B et être redistribuée directement dans A — ayant alors l'air d'une route externe — ce qui cause des boucles et des chemins sous-optimaux. Les correctifs sont les étiquettes et les filtres : étiquetez les routes quand elles quittent un domaine et refusez aux routes étiquetées d'y rentrer, et augmentez la distance administrative des routes redistribuées pour que les routes natives restent préférées.",
          "Préférez un point de redistribution unique et bien contrôlé quand c'est possible ; chaque frontière supplémentaire multiplie le risque."
        ],
        "heading": "Le problème de boucle et comment le briser"
      },
      {
        "body": [
          "Après avoir configuré la redistribution, lisez `show ip route` sur les deux domaines et lancez `traceroute` pour confirmer que les chemins sont corrects et sans boucle. Attention à `redistribute connected` — sans route-map, il peut laisser fuiter des sous-réseaux de gestion ou de transit que vous n'avez jamais voulu annoncer."
        ],
        "heading": "Vérifier, toujours"
      },
      {
        "body": [
          "Considérez deux routeurs, R1 et R2, chacun connecté à un domaine OSPF et à un domaine EIGRP et redistribuant dans les deux sens. Sans contrôles, une route EIGRP entre dans OSPF chez R1, traverse OSPF jusqu'à R2 et est redistribuée dans EIGRP, parfois avec une meilleure métrique que l'originale. Le trafic boucle alors ou prend le chemin le plus long.",
          "Le correctif standard est l'étiquetage. Quand R1 et R2 redistribuent EIGRP dans OSPF, ils posent l'étiquette 100 ; quand ils redistribuent OSPF dans EIGRP, ils refusent tout ce qui porte l'étiquette 100, et l'inverse pour l'étiquette 200. Posez aussi une métrique initiale explicite pour chaque redistribution, filtrez avec des listes de préfixes pour que seuls les réseaux voulus traversent, et vérifiez sur les deux routeurs avec `show ip route` que chaque préfixe est appris de son protocole natif."
        ],
        "heading": "Un exemple de conception en redistribution mutuelle"
      }
    ],
    "overview": [
      "La redistribution injecte les routes apprises par un protocole de routage dans un autre — par exemple, annoncer des routes OSPF dans EIGRP pour que deux domaines puissent se joindre. Elle est puissante et souvent nécessaire lors de migrations ou à la frontière de domaines d'administration différents, mais c'est aussi l'un des moyens les plus faciles de créer des boucles de routage.",
      "Cette leçon couvre les métriques initiales, l'étiquetage et le filtrage des routes, l'ajustement de la distance administrative, les types de routes externes OSPF et la discipline qui rend la redistribution mutuelle sûre."
    ]
  },
  "rt-routing-troubleshooting": {
    "cheatSheet": [
      [
        "show ip route",
        "Y a-t-il une route correspondante, et comment a-t-elle été apprise ?"
      ],
      [
        "show ip protocols",
        "Protocoles, réseaux annoncés, voisins, AD"
      ],
      [
        "show ip ospf neighbor",
        "État d'adjacence (EXSTART = incompatibilité de MTU)"
      ],
      [
        "show ip eigrp topology",
        "Successeurs et successeurs faisables"
      ],
      [
        "show ip bgp summary",
        "État du pair (Idle/Active = problème de session)"
      ],
      [
        "ping",
        "Test d'accessibilité"
      ],
      [
        "traceroute",
        "Chemin saut par saut ; trouve boucles et trous noirs"
      ]
    ],
    "examples": [
      {
        "code": "show ip route 10.2.2.0          ! y a-t-il une route correspondante, et comment a-t-elle été apprise ?\nshow ip protocols               ! quels protocoles, quels réseaux annoncés ?\nshow ip ospf neighbor           ! l'adjacence a-t-elle atteint FULL ?\nshow ip bgp summary             ! la session BGP est-elle Established ?\ntraceroute 10.2.2.2             ! où le chemin casse-t-il vraiment ?",
        "title": "Une séquence de triage du routage (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "Linux manual: ip-route(8)",
        "url": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "title": "Wireshark documentation",
        "url": "https://www.wireshark.org/docs/"
      },
      {
        "title": "FRRouting documentation",
        "url": "https://docs.frrouting.org/en/latest/"
      }
    ],
    "learn": [
      {
        "body": [
          "Quand une destination est injoignable, la première question est toujours : existe-t-il une route correspondante ? `show ip route <dest>` (ou `show ipv6 route`) vous dit si le routeur transférerait le paquet, et le code de route (C, S, O, D, B) montre comment elle a été apprise. Aucune route signifie que le préfixe n'est pas annoncé ou est filtré ; une route surprenante signifie un problème de métrique, d'AD ou de redistribution.",
          "`show ip protocols` résume ensuite quels protocoles fonctionnent, quels réseaux ils annoncent, leurs voisins et leurs distances administratives — souvent le moyen le plus rapide de repérer une instruction `network` manquante."
        ],
        "heading": "Commencer par la table"
      },
      {
        "body": [
          "Si un protocole est actif mais que des routes manquent, vérifiez le voisin : `show ip ospf neighbor`, `show ip eigrp neighbors` ou `show ip bgp summary`. Un état bloqué est diagnostique — OSPF bloqué en EXSTART est presque toujours une incompatibilité de MTU ; un pair BGP en Idle/Active signifie que la session TCP, l'ASN ou l'authentification est fausse ; aucun voisin OSPF du tout signifie en général une aire, un sous-réseau/masque, des temporisateurs, une authentification ou un type de réseau incompatibles."
        ],
        "heading": "Vérifier l'adjacence"
      },
      {
        "body": [
          "Enfin, prouvez le chemin de données. `ping` teste l'accessibilité ; `traceroute` expose le chemin saut par saut et montre exactement où il casse — révélant boucles de routage, trous noirs et routage asymétrique qu'un ping seul cache. Parcourez les couches de haut en bas et ne changez qu'une variable à la fois."
        ],
        "heading": "Tester le chemin"
      },
      {
        "body": [
          "Les utilisateurs de 10.20.0.0/24 ne peuvent pas joindre un serveur en 10.50.0.0/24. Sur la passerelle des utilisateurs, `show ip route 10.50.0.5` ne renvoie rien : le problème est le plan de contrôle, pas le chemin de données. `show ip ospf neighbor` montre le voisin vers le serveur bloqué en EXSTART. Cet état signifie en général une incompatibilité de MTU : les deux côtés ne s'accordent pas sur la MTU d'interface, donc les paquets de description de base de données sont rejetés.",
          "`show interface` confirme un côté à 1500 et l'autre à 9000 après un changement récent. Aligner la MTU amène l'adjacence à FULL, et la route apparaît. La leçon est de suivre l'ordre : la table, puis l'adjacence, puis le chemin. Chaque étape resserre la panne, et l'état d'adjacence seul nomme souvent la cause."
        ],
        "heading": "Une panne travaillée : la route manquante"
      }
    ],
    "overview": [
      "Les problèmes de routage relèvent en général de quelques causes : aucune route correspondante, le mauvais meilleur chemin, ou une adjacence qui ne s'est jamais formée. Une approche méthodique — vérifier la table, vérifier le protocole, vérifier le voisin, tester le chemin — trouve la panne bien plus vite que les suppositions.",
      "Cette leçon couvre cette méthodologie et les commandes `show`, `ping` et `traceroute` qui appuient chaque étape, avec les motifs de sortie qui pointent directement vers la cause."
    ]
  },
};
