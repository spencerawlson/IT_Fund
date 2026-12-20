// Traduction fr-FR (français de France, registre « vous ») des decks
// de routage rt-fundamentals … rt-isis (6 decks, 61 cartes, aucun
// puzzle) — tranche cartes du 2026-12-20, qui accompagne les
// 6 leçons de routage traduites (rt-routing-security, leçon déjà
// traduite, garde ses cartes en anglais pour l'instant).
// SOURCE D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs via
// cardsI18n.js ; ne jamais importer depuis le code de l'application
// (les réponses premium ne doivent pas entrer dans le bundle public).
// Règle de l'UUID partagé : chaque traduction recouvre l'UUID anglais
// de la même carte (la progression est clé par UUID), jamais un
// nouvel UUID ni un rev augmenté. Commandes, code et acronymes
// restent en anglais ; les options sont équilibrées en longueur : la
// bonne réponse n'est jamais la plus longue et la plus courte fait au
// moins 80 % de la plus longue. Titres/résumés repris de la tranche
// catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "rt-fundamentals": {
    "title": "Fondamentaux du routage",
    "summary": "Décisions de transfert, table de routage, distance administrative et métriques.",
    "cards": {
      "5cdf22e4-66b4-4595-a83b-0648e7c30c0f": {
        "a": "Sa table de routage (la FIB de transfert)",
        "q": "Qu'utilise un routeur pour choisir où transférer un paquet ?",
        "wrong": [
          "Son cache ARP, qui mappe les IP aux adresses MAC",
          "La table MAC reliant les hôtes aux ports ici",
          "Le cache DNS, qui conserve les noms résolus"
        ],
        "x": "Le routeur compare l'IP de destination à sa table et transfère par le meilleur chemin."
      },
      "f66ae089-77e3-4fd5-8885-cb2ccae1e029": {
        "a": "La route au préfixe correspondant le plus long",
        "q": "Quand plusieurs routes correspondent à une destination, laquelle est utilisée ?",
        "wrong": [
          "La route à la métrique la plus basse du tout",
          "La route la plus ancienne, apprise en premier ici",
          "La route à la métrique la plus haute du tout"
        ],
        "x": "Le préfixe le plus spécifique (le plus grand masque) gagne, quel que soit le protocole ou la métrique."
      },
      "c6a8385d-a054-45a7-b28d-185205bc361c": {
        "a": "La fiabilité d'une source de route donnée",
        "q": "Que classe la distance administrative (AD) ?",
        "wrong": [
          "La vitesse d'un lien, en mégabits par seconde",
          "Le nombre de sauts jusqu'à la destination finale",
          "La bande passante d'une interface du routeur"
        ],
        "x": "L'AD la plus basse gagne quand le même préfixe vient de sources différentes. Connectée 0, statique 1, EIGRP 90, OSPF 110, RIP 120."
      },
      "6554216b-aa63-4d01-b90d-00fa9f44beb7": {
        "a": "0, la valeur la plus fiable de toutes ici",
        "q": "Quelle est la distance administrative d'une route directement connectée ?",
        "wrong": [
          "1, la valeur d'une route statique configurée",
          "90, la valeur des routes internes EIGRP apprises",
          "110, la valeur des routes apprises par OSPF"
        ],
        "x": "Les routes connectées sont les plus fiables ; une route statique vaut 1."
      },
      "b7617208-59ee-4455-a4ae-51fa85d9b282": {
        "a": "Le contrôle construit la table ; les données transfèrent",
        "q": "Qu'est-ce qui sépare le plan de contrôle du plan de données ?",
        "wrong": [
          "Ce sont exactement la même chose, sans aucune séparation réelle",
          "Le plan de données exécute les protocoles et construit la table",
          "Le plan de contrôle transfère le trafic des utilisateurs finaux"
        ],
        "x": "Des protocoles comme OSPF s'exécutent dans le plan de contrôle ; la FIB transfère le trafic dans le plan de données."
      },
      "04ece26f-fd45-4cfd-81c8-db1fb4ce83a2": {
        "a": "Du même protocole de routage, toujours ici",
        "q": "Une métrique sert à choisir entre des routes de quelle source ?",
        "wrong": [
          "De protocoles différents, comparés directement",
          "Des routes statiques uniquement, jamais dynamiques",
          "Des routes connectées uniquement, en local ici"
        ],
        "x": "La métrique départage au sein d'un protocole (par ex. le coût OSPF) ; l'AD départage entre protocoles."
      },
      "ed4b2736-1704-4bfb-83a0-c65afb7094ef": {
        "a": "Quand tous les routeurs s'accordent sur les meilleurs chemins",
        "q": "Qu'est-ce que la convergence ?",
        "wrong": [
          "Quand un lien tombe en panne et doit être contourné vite ici",
          "Quand deux routeurs s'appairent et échangent leurs premières routes",
          "Quand une route est agrégée en un préfixe plus grand ici là"
        ],
        "x": "Après un changement, la convergence est complète quand chaque routeur a une table à jour et sans boucle."
      },
      "21876620-0946-4b04-81a0-7b11559ced5c": {
        "a": "Elle annonce de nombreux préfixes comme un seul, plus grand",
        "q": "Que fait l'agrégation de routes (summarization) ?",
        "wrong": [
          "Elle divise un préfixe en préfixes plus petits, spécifiques",
          "Elle chiffre les mises à jour de routage entre voisins ici là",
          "Elle supprime la route par défaut de la table de routage ici"
        ],
        "x": "Elle réduit les tables de routage et limite jusqu'où l'instabilité se propage."
      },
      "41d6da4d-48b6-4fc1-99c1-88608012d811": {
        "a": "L'IP du routeur suivant vers la destination",
        "q": "Qu'est-ce qu'une adresse de prochain saut dans une route ?",
        "wrong": [
          "L'IP de l'hôte de destination finale du paquet",
          "L'adresse IP source du paquet en transit ici",
          "L'adresse loopback configurée sur le routeur"
        ],
        "x": "Le routeur résout le prochain saut en une interface de sortie (recherche récursive) pour transférer le paquet."
      },
      "0a12f9c6-f872-401a-9124-d6e0febaa222": {
        "a": "OSPF, le protocole à état de liens ouvert",
        "q": "Lequel est un protocole à état de liens ?",
        "wrong": [
          "RIP, le protocole classique à vecteur de distance",
          "BGP, le protocole à vecteur de chemin d'Internet",
          "EIGRP, le protocole à vecteur de distance avancé"
        ],
        "x": "OSPF et IS-IS sont à état de liens ; RIP et (classiquement) BGP sont à vecteur de distance/chemin ; EIGRP est à vecteur de distance avancé."
      }
    }
  },
  "rt-static": {
    "title": "Routage statique et par défaut",
    "summary": "Routes statiques, routes par défaut, routes statiques flottantes et récursives.",
    "cards": {
      "e54711f3-8e20-42c3-ad8e-4c861e1cdf25": {
        "a": "Une route configurée à la main par un administrateur",
        "q": "Qu'est-ce qu'une route statique ?",
        "wrong": [
          "Une route apprise d'un voisin par un protocole",
          "Une route vers un réseau directement connecté",
          "Une route choisie par l'algorithme DUAL d'EIGRP ici même"
        ],
        "x": "Elle ne s'adapte pas aux changements de topologie sauf si vous la modifiez, mais elle est prévisible et peu coûteuse."
      },
      "3aa760f7-df36-4acf-9262-69d8b24154e8": {
        "a": "0.0.0.0/0 — tout ce qu'aucune route plus spécifique ne couvre",
        "q": "À quelle destination correspond une route par défaut ?",
        "wrong": [
          "Uniquement 127.0.0.0/8, la plage loopback locale de l'hôte ici",
          "Uniquement les adresses privées RFC 1918 du réseau local",
          "Uniquement le sous-réseau local directement connecté au routeur ici"
        ],
        "x": "La « passerelle de dernier recours » envoie le trafic inconnu vers Internet ou un cœur de réseau."
      },
      "9984c629-2a04-4570-8f0d-1441e795abc4": {
        "a": "`ip route 0.0.0.0 0.0.0.0 <next-hop>` en IOS",
        "q": "Comment configurer une route par défaut sur Cisco IOS ?",
        "wrong": [
          "`ip default 0.0.0.0`, une commande inexistante",
          "`route add default`, la syntaxe Unix ancienne",
          "`ip route default <next-hop>`, sans masques"
        ],
        "x": "Pour IPv6, c'est `ipv6 route ::/0 <next-hop>`."
      },
      "a2dec3e8-74ef-48ef-9517-ce341f6f1ac9": {
        "a": "Une statique de sauvegarde avec une AD plus élevée",
        "q": "Qu'est-ce qu'une route statique flottante ?",
        "wrong": [
          "Une route statique qui répartit la charge réseau",
          "Une route statique pointant vers une interface loopback",
          "Une route qui flotte entre plusieurs zones OSPF"
        ],
        "x": "Elle ne s'installe que quand la route préférée (AD plus basse) disparaît, donnant un basculement automatique."
      },
      "8a0ca6a7-921c-4f97-a257-977f8d4189d7": {
        "a": "Seulement une IP de prochain saut, à résoudre en interface",
        "q": "Que spécifie une route statique récursive ?",
        "wrong": [
          "Seulement une interface de sortie, sans prochain saut",
          "Une AD de 0, pour s'installer comme route connectée",
          "Une métrique, comme le coût OSPF ou le nombre de sauts RIP ici"
        ],
        "x": "Le routeur fait une deuxième recherche pour trouver comment atteindre le prochain saut. Une statique directement attachée nomme l'interface de sortie."
      },
      "89e273b8-87b4-484e-b4e7-3a2012a813fe": {
        "a": "OSPF (AD 110) est préféré ; la statique si OSPF tombe",
        "q": "Pourquoi donner à une statique flottante une AD de 115, derrière OSPF ?",
        "wrong": [
          "Pour qu'elle soit toujours utilisée avant les autres routes",
          "Pour désactiver OSPF sur l'interface afin qu'aucune route n'entre",
          "Pour agréger les routes en un préfixe plus grand annoncé ici"
        ],
        "x": "L'AD la plus basse gagne, donc la statique de sauvegarde a besoin d'une AD plus haute que le protocole qu'elle sauvegarde (OSPF 110) ; une statique à son AD par défaut de 1 remplacerait OSPF."
      },
      "58ebc5b7-727e-439d-9dd9-e913567193ba": {
        "a": "`show ip route`, la commande IOS de la table",
        "q": "Quelle commande affiche la table de routage sur Cisco IOS ?",
        "wrong": [
          "`show route table`, une syntaxe inexistante",
          "`show ip static`, qui n'affiche pas la table",
          "`display routes`, la syntaxe d'autres marques"
        ],
        "x": "Utilisez `show ipv6 route` pour IPv6. Les codes (C, S, O, D, B) montrent comment chaque route a été apprise."
      },
      "234ea074-1509-4f0e-b281-5519bf6aef54": {
        "a": "Créer un trou noir ou détourner tout le trafic sans correspondance",
        "q": "Un risque de sécurité d'une route par défaut statique erronée est...",
        "wrong": [
          "Seulement une convergence plus lente après les changements de topologie",
          "Un processeur plus chargé sur les voisins à traiter les mises à jour",
          "Une LSDB plus grande, avec davantage d'annonces d'état de liens ici"
        ],
        "x": "Une seule faute de frappe dans 0.0.0.0/0 peut envoyer le trafic de tout le réseau au mauvais endroit."
      },
      "89b55603-6725-4dfa-9795-69dd66debd43": {
        "a": "Une route par défaut statique (candidate par défaut)",
        "q": "Que signifie le code « S* » dans show ip route ?",
        "wrong": [
          "Une route agrégée annoncée par une entrée statique ici",
          "Une route périmée, non rafraîchie depuis longtemps",
          "Une route sécurisée, protégée par authentification"
        ],
        "x": "S = statique, * la marque comme passerelle de dernier recours."
      },
      "3b91b950-3280-42a9-b56f-93ff544b91f0": {
        "a": "Petits réseaux en impasse et liens prévisibles à chemin unique",
        "q": "Quand les routes statiques sont-elles un meilleur choix que les dynamiques ?",
        "wrong": [
          "Grands réseaux maillés avec de nombreux chemins redondants partout",
          "Tout réseau avec plus de 100 routeurs en plusieurs zones",
          "Réseaux exigeant une reconvergence rapide après panne"
        ],
        "x": "Elles n'ajoutent aucune surcharge de protocole et ne peuvent pas être manipulées par un voisin, mais ne passent pas à l'échelle et ne se réparent pas seules."
      }
    }
  },
  "rt-rip": {
    "title": "RIP : routage à vecteur de distance",
    "summary": "Nombre de sauts, limite de 15 sauts, temporisateurs et mécanismes de prévention des boucles.",
    "cards": {
      "5865ea05-bffa-4752-93a4-f2fff7d2d47d": {
        "a": "Le nombre de sauts, sans la bande passante",
        "q": "Quelle métrique RIP utilise-t-il ?",
        "wrong": [
          "La bande passante et le délai, comme EIGRP ici",
          "Le coût OSPF, dérivé de la bande passante",
          "La latence mesurée du lien, en millisecondes"
        ],
        "x": "Chaque routeur compte pour un saut ; le plus petit nombre de sauts gagne, en ignorant la bande passante."
      },
      "edad7a2d-42c4-4f31-9721-5583910f921d": {
        "a": "15, et 16 signifie injoignable pour RIP",
        "q": "Quel est le nombre de sauts utilisable maximal de RIP ?",
        "wrong": [
          "255, la valeur maximale d'un octet de métrique",
          "100, une limite bien plus haute que celle de RIP",
          "16 est joignable, comme tout nombre de sauts"
        ],
        "x": "La limite basse empêche le comptage à l'infini, mais limite aussi la taille du réseau."
      },
      "c604408f-99e0-44f6-bb18-a3099fcc8ae3": {
        "a": "Des tables de ses voisins (« routage par rumeur »)",
        "q": "Comment un protocole à vecteur de distance apprend-il les routes ?",
        "wrong": [
          "En inondant des LSA à tous les routeurs du domaine entier",
          "En exécutant Dijkstra sur une carte complète ici",
          "D'un contrôleur central qui distribue les routes"
        ],
        "x": "Il fait confiance à ce que les voisins annoncent plutôt que de construire une carte complète de la topologie."
      },
      "e1cc0c94-0fbf-4054-9def-62686a4e60a6": {
        "a": "Annoncer une route par l'interface où elle a été apprise",
        "q": "Qu'est-ce que l'horizon partagé (split horizon) empêche ?",
        "wrong": [
          "Les routes à grand nombre de sauts, au-delà du maximum",
          "Les échecs d'authentification entre voisins RIP mal réglés",
          "L'agrégation des routes en préfixes plus grands annoncés ici"
        ],
        "x": "Cela empêche une simple boucle à deux routeurs de se former."
      },
      "187e8253-380b-4434-bc5c-d7c269ba8d85": {
        "a": "Annoncer une route morte avec une métrique de 16",
        "q": "Qu'est-ce que l'empoisonnement de route ?",
        "wrong": [
          "Chiffrer une route pour cacher métrique et saut suivant",
          "Filtrer une route pour ne jamais l'annoncer ici",
          "Agréger une route en un préfixe plus grand ici"
        ],
        "x": "Il dit aux voisins que la route est morte immédiatement, plutôt que d'attendre son expiration."
      },
      "b8f964a0-4893-4e01-8adb-5f0d6224b182": {
        "a": "Classless (VLSM/CIDR), multicast et authentification",
        "q": "Qu'ajoute RIPv2 par rapport à RIPv1 ?",
        "wrong": [
          "Une base d'état de liens contenant la carte complète du domaine",
          "L'algorithme DUAL, avec ses successeurs faisables précalculés",
          "Les attributs d'AS path, comme ceux échangés par BGP"
        ],
        "x": "RIPv1 est classful et diffuse en broadcast ; RIPv2 utilise 224.0.0.9 et prend en charge les masques de sous-réseau."
      },
      "bee73b5d-73d2-4775-a38b-0fab81f2762f": {
        "a": "RIPng, la version IPv6 du protocole RIP",
        "q": "Quelle version de RIP route IPv6 ?",
        "wrong": [
          "RIPv1, la version classful d'origine en IPv4",
          "RIPv2, la version classless en multicast IPv4",
          "RIP ne prend pas en charge IPv6 du tout ici"
        ],
        "x": "RIPng utilise UDP 521 et le multicast FF02::9."
      },
      "86b502ea-9124-4793-af4a-daf25bbc8158": {
        "a": "Elle cesse d'envoyer des mises à jour, mais annonce son sous-réseau",
        "q": "Que fait une interface passive dans RIP ?",
        "wrong": [
          "Elle éteint complètement l'interface pour bloquer tout trafic",
          "Elle bloque tout le trafic, y compris celui des utilisateurs légitimes",
          "Elle force l'agrégation de toutes les routes annoncées ici là"
        ],
        "x": "Utilisez-la sur les interfaces face aux hôtes, pour ne pas y divulguer ni accepter de mises à jour de routage."
      },
      "b90c4fc3-4729-46c8-981d-838263ab0e09": {
        "a": "Des mises à jour en clair ou faibles peuvent être usurpées",
        "q": "Pourquoi RIP est-il considéré comme faible en sécurité ?",
        "wrong": [
          "Il chiffre tout par défaut, sans aucune configuration requise",
          "Il ne peut pas être usurpé, même sans aucune authentification là",
          "Il exige des certificats pour chaque voisin qui s'appaire ici"
        ],
        "x": "Activez toujours l'authentification RIPv2 et les interfaces passives sur les ports de bordure."
      },
      "124d6f96-a353-4f75-9c09-c8c47619391c": {
        "a": "La boucle de comptage à l'infini du routage",
        "q": "Quel problème l'horizon partagé et le poison reverse traitent-ils ?",
        "wrong": [
          "Le routage asymétrique, aller et retour différents",
          "L'incompatibilité de MTU entre deux voisins directs",
          "Les identifiants de routeur en double du domaine"
        ],
        "x": "Les protocoles à vecteur de distance peuvent incrémenter lentement la métrique d'une route morte ; ces mécanismes y mettent fin."
      }
    }
  },
  "rt-ospf": {
    "title": "OSPF : routage à état de liens",
    "summary": "Voisins et adjacences, LSA et LSDB, SPF, zones et DR/BDR.",
    "cards": {
      "db564e39-a8ae-4e0e-ad0f-c297af4a24b8": {
        "a": "À état de liens, avec inondation de LSA",
        "q": "Quel type de protocole de routage est OSPF ?",
        "wrong": [
          "À vecteur de distance, comme RIP par rumeur",
          "À vecteur de chemin, comme BGP et l'AS-path",
          "Statique, configuré entièrement à la main ici"
        ],
        "x": "Chaque routeur construit une carte identique (la LSDB) et exécute SPF pour calculer son propre arbre des plus courts chemins."
      },
      "04b5baf1-53e7-4f02-a66c-2acf9a0a52df": {
        "a": "Le plus court chemin de Dijkstra (SPF) d'OSPF",
        "q": "Quel algorithme OSPF exécute-t-il pour choisir les meilleurs chemins ?",
        "wrong": [
          "Bellman-Ford, l'algorithme à vecteur de distance",
          "DUAL, l'algorithme d'EIGRP avec successeurs faisables",
          "L'arbre couvrant (spanning tree), anti-boucles"
        ],
        "x": "SPF s'exécute contre la base d'état de liens pour trouver le chemin de plus bas coût vers chaque préfixe."
      },
      "5757e3a6-fe3e-41b9-a60a-a9f1b7e6686f": {
        "a": "La bande passante (référence divisée par bande passante)",
        "q": "Sur quoi le coût OSPF est-il basé par défaut ?",
        "wrong": [
          "Le nombre de sauts, comptés routeur par routeur ici",
          "Le délai seulement, mesuré en microsecondes par lien",
          "La MTU de l'interface, la plus grande trame qu'elle transporte"
        ],
        "x": "Les liens à plus grande bande passante ont un coût plus bas. Définissez une bande passante de référence cohérente dans tout le réseau."
      },
      "58227227-dc5d-4ebb-9e5b-ae4aa049ca1e": {
        "a": "Son identifiant de routeur (RID), unique ici",
        "q": "Qu'est-ce qui identifie de façon unique un routeur OSPF ?",
        "wrong": [
          "Son adresse MAC, gravée dans le matériel réseau",
          "Son numéro de zone, partagé par toute la zone",
          "Son identifiant de processus, local au routeur"
        ],
        "x": "Le RID est l'IP loopback la plus élevée, sinon l'IP d'interface active la plus élevée, sauf s'il est défini à la main."
      },
      "db462b9b-ede1-4740-a6d0-2d6264ef52bc": {
        "a": "Découvrir les voisins et maintenir les adjacences",
        "q": "À quoi servent les paquets Hello d'OSPF ?",
        "wrong": [
          "Transporter les données des utilisateurs finaux",
          "Inonder toute la table de routage à chaque voisin du lien",
          "Élire l'ASBR qui injectera les routes externes"
        ],
        "x": "Les Hello doivent s'accorder sur la zone, les temporisateurs, le sous-réseau/masque et l'authentification pour former une adjacence."
      },
      "3c909a83-af20-4a3b-a6a5-87e2242dcb41": {
        "a": "Full, l'état d'adjacence complète synchronisée",
        "q": "Quel état OSPF signifie qu'une adjacence complète s'est formée ?",
        "wrong": [
          "2-Way, où les voisins se voient sans synchroniser",
          "Init, où un Hello arrive sans confirmation reçue",
          "ExStart, où les routeurs négocient qui mène l'échange"
        ],
        "x": "Les routeurs progressent Down → Init → 2-Way → ExStart → Exchange → Loading → Full."
      },
      "24a8a6d0-0546-4956-b271-2300b8a9ea4c": {
        "a": "À la Zone 0, l'épine dorsale du domaine",
        "q": "À quoi chaque zone OSPF non dorsale doit-elle se connecter ?",
        "wrong": [
          "À chaque autre zone directement, sans backbone",
          "À l'ASBR, qui injecte les routes externes",
          "À un pair BGP, vers le reste d'Internet"
        ],
        "x": "Le trafic inter-zones transite par l'épine dorsale ; un ABR relie une zone à la Zone 0."
      },
      "5647e2c5-c61d-4bc0-bf2c-f3ce7c6acd72": {
        "a": "Le nombre d'adjacences sur un segment multi-accès",
        "q": "Que réduit l'élection DR/BDR ?",
        "wrong": [
          "Le coût OSPF de chaque lien sur le segment partagé ici",
          "Le nombre de zones pour passer à l'échelle ici",
          "La plage d'identifiants de routeur du domaine"
        ],
        "x": "Les routeurs forment des adjacences complètes avec le DR/BDR plutôt qu'avec chaque voisin, réduisant l'inondation de LSA."
      },
      "f4022b43-5a8a-4127-b02d-e4eda3b078ee": {
        "a": "Un routeur de bordure reliant une zone à l'épine dorsale",
        "q": "Qu'est-ce qu'un ABR ?",
        "wrong": [
          "Un routeur désigné suppléant, relais si le DR tombe un jour",
          "Un routeur de bordure autonome, limite d'un AS ici",
          "Un relais de broadcast entre segments du réseau local"
        ],
        "x": "Un ASBR relie plutôt OSPF à un domaine de routage externe et injecte des routes externes."
      },
      "ab3d2281-2b46-49d2-ba92-5b1863d51f34": {
        "a": "OSPFv3, la version IPv6 du protocole OSPF",
        "q": "Quelle version d'OSPF route IPv6 ?",
        "wrong": [
          "OSPFv2, la version classique IPv4 seulement ici",
          "OSPFng, un nom inexistant pour ce protocole",
          "OSPFv1, la première version expérimentale ici"
        ],
        "x": "OSPFv3 s'exécute sur des adresses link-local IPv6 et peut transporter IPv4 et IPv6 (familles d'adresses)."
      },
      "94343d35-c50a-4398-9175-56b0315f05b9": {
        "a": "`passive-interface`, qui supprime les Hello OSPF",
        "q": "Comment garder OSPF hors d'une interface face aux hôtes tout en annonçant son sous-réseau ?",
        "wrong": [
          "Éteindre l'interface avec `shutdown` complètement",
          "Une statique flottante, simple sauvegarde ici",
          "L'agrégation de routes, qui réduit les préfixes"
        ],
        "x": "Elle supprime les Hello (aucun voisin ne s'y forme) pendant que le réseau reste annoncé."
      }
    }
  },
  "rt-eigrp": {
    "title": "EIGRP et DUAL",
    "summary": "Successeurs et successeurs faisables, métrique composite et reconvergence rapide.",
    "cards": {
      "e08402c3-0cde-4d29-97aa-959067b2a07d": {
        "a": "DUAL (Diffusing Update Algorithm) d'EIGRP ici",
        "q": "Quel algorithme donne à EIGRP une reconvergence rapide et sans boucle ?",
        "wrong": [
          "Dijkstra, l'algorithme du plus court chemin OSPF",
          "Bellman-Ford, l'algorithme à vecteur de distance",
          "L'arbre couvrant (spanning tree), anti-boucles"
        ],
        "x": "DUAL précalcule des chemins de sauvegarde pour que le basculement soit presque instantané."
      },
      "6e495f1a-d566-40cf-b7ae-5f99c588bf48": {
        "a": "La route principale vers une destination, dans la table",
        "q": "Qu'est-ce qu'un successeur dans EIGRP ?",
        "wrong": [
          "Une route de sauvegarde prête si le principal tombe",
          "Un routeur voisin avec lequel une adjacence s'est formée ici",
          "Une route externe redistribuée d'un autre protocole"
        ],
        "x": "Il a la distance faisable la plus basse vers le préfixe."
      },
      "50709cf3-c668-48cf-8e6a-b06111f0537f": {
        "a": "Une sauvegarde préqualifiée, garantie sans boucle ici",
        "q": "Qu'est-ce qu'un successeur faisable ?",
        "wrong": [
          "La route principale installée dans la table de routage",
          "N'importe quel voisin, sans condition de faisabilité",
          "Une route agrégée annonçant plusieurs préfixes"
        ],
        "x": "Si le successeur tombe, DUAL bascule vers le successeur faisable sans recalculer."
      },
      "3fa6ed8e-846d-419a-bde5-efd2ef8360d2": {
        "a": "La RD du voisin doit être inférieure à la FD actuelle",
        "q": "La condition de faisabilité compare quelles deux valeurs ?",
        "wrong": [
          "Le nombre de sauts contre le coût du chemin parcouru entier",
          "La bande passante contre le délai, sans autre valeur",
          "L'AD contre la métrique, deux classements différents"
        ],
        "x": "Cela garantit que la sauvegarde est réellement plus proche de la destination (sans boucle)."
      },
      "2425daf0-7e66-4752-b056-bf0b9748848c": {
        "a": "La bande passante et le délai, par défaut ici",
        "q": "Qu'utilise la métrique composite d'EIGRP par défaut ?",
        "wrong": [
          "Le nombre de sauts seulement, comme RIP ici",
          "Le coût OSPF, dérivé de la bande passante",
          "La longueur d'AS path, la plus courte liste d'AS"
        ],
        "x": "La charge, la fiabilité et la MTU sont disponibles mais désactivées par défaut pour garder la métrique stable."
      },
      "c817e795-d17a-4f38-9902-466a8679fca5": {
        "a": "90, pour les routes EIGRP internes apprises",
        "q": "Quelle distance administrative EIGRP interne utilise-t-il ?",
        "wrong": [
          "110, la valeur des routes apprises par OSPF",
          "120, la valeur des routes apprises par RIP",
          "1, la valeur par défaut d'une route statique"
        ],
        "x": "EIGRP externe (redistribué) vaut 170 ; cela rend les routes internes fortement préférées."
      },
      "c7dc0450-bbec-432d-be9f-ae65f6092738": {
        "a": "Paquets Hello en multicast 224.0.0.10 ici même",
        "q": "Comment EIGRP découvre-t-il ses voisins ?",
        "wrong": [
          "Des LSA, les annonces d'état de liens inondées par OSPF",
          "Des messages BGP OPEN, ouvrant les sessions pairs",
          "ARP, qui résout les adresses IP en adresses MAC locales"
        ],
        "x": "Les voisins doivent s'accorder sur le numéro d'AS et les valeurs K pour former une adjacence."
      },
      "07f936df-2aec-423b-ad88-c0f7434a695f": {
        "a": "Il limite ses routes annoncées et les requêtes reçues",
        "q": "Que fait un routeur stub EIGRP ?",
        "wrong": [
          "Il devient le DR, routeur désigné du segment partagé",
          "Il redistribue tout dans chaque domaine voisin",
          "Il exécute SPF, l'algorithme du plus court chemin d'OSPF"
        ],
        "x": "Le routage stub réduit la portée des requêtes, améliorant la stabilité en bordure (par ex. les sites rayons)."
      },
      "e03b651b-a12d-4356-a29a-ae548959e9c9": {
        "a": "`show ip eigrp neighbors`, la liste des voisins",
        "q": "Quelle commande show liste les voisins EIGRP ?",
        "wrong": [
          "`show ip ospf neighbor`, les adjacences OSPF",
          "`show bgp summary`, les sessions BGP du routeur ici",
          "`show ip route eigrp`, la table filtrée EIGRP"
        ],
        "x": "`show ip eigrp topology` montre les successeurs et les successeurs faisables."
      },
      "0d591b57-106b-4970-8d7f-2502a973c1c4": {
        "a": "Publié (RFC 7868), mais historiquement propriétaire de Cisco",
        "q": "EIGRP est-il un standard ouvert ?",
        "wrong": [
          "Il a toujours été un standard IETF ouvert, pour tous",
          "Il est propriétaire de Juniper, un autre fournisseur réseau",
          "Il fait partie de BGP, le protocole de routage d'Internet ici"
        ],
        "x": "Cet historique limite encore les déploiements multi-fournisseurs par rapport à OSPF/IS-IS."
      }
    }
  },
  "rt-isis": {
    "title": "IS-IS",
    "summary": "Niveaux, adressage NET, LSP et raisons de son adoption par les fournisseurs de services.",
    "cards": {
      "883018e2-23ce-4d1c-a96c-21ed91809e11": {
        "a": "À état de liens, comme OSPF, sur couche 2",
        "q": "Quel type de protocole est IS-IS ?",
        "wrong": [
          "À vecteur de distance, comme RIP par rumeur",
          "À vecteur de chemin, comme BGP et l'AS-path",
          "Statique, configuré entièrement à la main ici"
        ],
        "x": "Il inonde des PDU d'état de liens (LSP) et exécute SPF, mais s'exécute directement sur la couche 2 (CLNS), pas sur IP."
      },
      "02eabc5a-b46e-4cc6-a53c-b23fb5028f13": {
        "a": "Un routeur intra-zone, qui route dans sa propre zone",
        "q": "Qu'est-ce qu'un routeur IS-IS de niveau 1 ?",
        "wrong": [
          "Un routeur d'épine dorsale seulement, inter-zones",
          "Un routeur externe, hors du domaine IS-IS ici",
          "Un hôte stub, qui ne route aucun trafic pour les autres"
        ],
        "x": "Les routeurs de niveau 2 forment l'épine dorsale entre zones ; les L1/L2 font les deux (comme un ABR OSPF)."
      },
      "4271bdaf-43c5-4676-971e-f56fe19bec2c": {
        "a": "Un NET (Network Entity Title), adresse NSAP ici",
        "q": "Qu'est-ce qui adresse le routeur IS-IS lui-même ?",
        "wrong": [
          "Un identifiant de routeur IPv4 unique aux voisins",
          "Une loopback seulement, sans identifiant de zone",
          "Un numéro d'AS, le système autonome du routeur"
        ],
        "x": "Le NET encode l'identifiant de zone et un identifiant de système — pas une adresse IP."
      },
      "37302a4e-e72d-4e3f-a8ad-2a7246de2f96": {
        "a": "L'ensemble contigu des routeurs de niveau 2 ici",
        "q": "Qu'est-ce qui joue le rôle d'épine dorsale dans IS-IS ?",
        "wrong": [
          "La Zone 0, comme dans OSPF et ses zones fixes",
          "Le DIS, routeur désigné élu sur un segment LAN ici",
          "L'ASBR, qui injecte les routes externes ici"
        ],
        "x": "Contrairement à la Zone 0 fixe d'OSPF, l'épine dorsale L2 doit simplement rester contiguë."
      },
      "8d276028-ac31-4999-bb4d-b08a05d53796": {
        "a": "Le système intermédiaire désigné sur un LAN ici",
        "q": "Qu'est-ce que le DIS dans IS-IS ?",
        "wrong": [
          "La source de route par défaut annoncée à la zone",
          "Le vecteur de distance, métrique des voisins ici",
          "Un routeur stub, qui limite ses annonces ici"
        ],
        "x": "Comme le DR d'OSPF, il réduit l'inondation sur les liens multi-accès (mais il n'y a pas de DIS suppléant)."
      },
      "82b48eae-d203-4c3b-aad2-77699f8c8d4f": {
        "a": "Il passe à l'échelle, est extensible (TLV), indépendant d'IP",
        "q": "Pourquoi les grands FAI préfèrent-ils souvent IS-IS ?",
        "wrong": [
          "Il utilise le nombre de sauts, le moins de routeurs",
          "Il est plus simple que RIP, le plus ancien des protocoles ici",
          "Il n'a pas besoin de SPF, ni d'aucun calcul de chemin là-bas"
        ],
        "x": "Ajouter IPv6 n'a demandé qu'un simple TLV, et l'épine dorsale L2 est flexible."
      },
      "681a64ed-77f7-4704-ab82-440f34dbbe6e": {
        "a": "Avec des TLV supplémentaires, sans nouvelle version",
        "q": "Comment IS-IS prend-il en charge IPv6 ?",
        "wrong": [
          "Uniquement via RIPng, le protocole RIP adapté pour IPv6",
          "Il ne peut pas router IPv6, seulement l'IPv4 ancien",
          "Un processus IS-IS6 séparé, à côté d'IS-IS ici"
        ],
        "x": "Aucune nouvelle version du protocole n'est nécessaire — un atout sur OSPFv2 → OSPFv3."
      },
      "8a41fed6-06f5-4065-9877-adc476b30498": {
        "a": "Des PDU d'état de liens (LSP) inondées partout",
        "q": "Qu'est-ce qu'IS-IS inonde pour construire sa base de données ?",
        "wrong": [
          "Des LSA, annonces d'état de liens propres à OSPF",
          "Des messages UPDATE, échangés entre pairs BGP",
          "Des paquets Hello seulement, sans description"
        ],
        "x": "Chaque routeur émet des LSP décrivant ses liens ; tous les routeurs détiennent une LSDB identique."
      },
      "7e9c6cdb-fe7c-4e5e-877b-9c1fd7608372": {
        "a": "Coût configurable par interface ; métriques larges possibles",
        "q": "Comment les métriques IS-IS se comparent-elles au coût OSPF ?",
        "wrong": [
          "Basées sur le nombre de sauts, comptés par routeur ici",
          "Basées sur l'AS path, séquence de systèmes autonomes",
          "Fixes et impossibles à changer, quel que soit le lien réel ici"
        ],
        "x": "Les métriques étroites par défaut étaient petites (max 63 par lien) ; les métriques larges ont corrigé cela."
      },
      "4dfb8db4-aa74-4622-b2f2-151daa6534b4": {
        "a": "IS-IS s'exécute sur CLNS (couche 2), OSPF sur IP",
        "q": "IS-IS et OSPF sont tous deux à état de liens — une différence opérationnelle clé est...",
        "wrong": [
          "IS-IS compte les sauts, OSPF mesure la bande passante",
          "OSPF n'a pas de zones, contrairement à IS-IS ici",
          "IS-IS est à vecteur de distance, comme RIP ici"
        ],
        "x": "Cela rend le plan de contrôle IS-IS plus difficile à attaquer depuis le plan de données IP."
      }
    }
  }
};
