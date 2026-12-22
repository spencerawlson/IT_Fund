// Traduction fr-FR (français de France), registre « vous » des decks gratuits
// (py-basics, net-osi, cy-linux, cl-concepts, lx-cli) — première tranche
// de contenu cartes (2026-12-17), sur le mécanisme du PR #263.
// SOURCE D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs via
// cardsI18n.js ; ne jamais importer depuis le code de l'application.
// Règle de l'UUID partagé : chaque traduction recouvre l'UUID anglais de
// la même carte/puzzle (la progression est clé par UUID), jamais un nouvel
// UUID ni un rev augmenté. Commandes, chemins et acronymes d'examen restent
// en anglais (docs/LOCALIZATION-GLOSSARY.md).
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.

export default {
  "py-basics": {
    "title": "Syntaxe et types de données",
    "summary": "Variables, types, opérateurs et affichage.",
    "cards": {
      "8e8346a1-95b5-4133-9b6f-f5465012b3ce": {
        "q": "Que renvoie `type(3.0)` ?",
        "a": "<class 'float'>",
        "x": "Tout littéral avec un point décimal est un float.",
        "wrong": [
          "<class 'int'>",
          "<class 'str'>",
          "<class 'decimal'>"
        ]
      },
      "7c7a2fa0-041b-46c4-b804-37defae1fa7d": {
        "q": "Quel est le résultat de `7 // 2` ?",
        "a": "3 (pour un usage général)",
        "x": "`//` est la division entière : elle divise et arrondit au nombre entier inférieur.",
        "wrong": [
          "3.5",
          "4",
          "1"
        ]
      },
      "f7689284-1b74-4bfc-b51b-40939686b6ca": {
        "q": "À quoi s'évalue `7 % 2` en Python ?",
        "a": "1 (dans un usage courant)",
        "x": "`%` est le modulo : le reste de la division.",
        "wrong": [
          "3",
          "3.5",
          "0"
        ]
      },
      "b3951a34-3b37-4c35-b991-7f5dfa7602ee": {
        "q": "Quel est le résultat de `2 ** 3` ?",
        "a": "8 (dans ce cadre)",
        "x": "`**` est l'exponentiation.",
        "wrong": [
          "6",
          "9",
          "5"
        ]
      },
      "ee0aaf1e-9410-42e3-8f03-a3702d67ee14": {
        "q": "Quelle fonction intégrée convertit la chaîne \"42\" en entier ?",
        "a": "int(\"42\")",
        "x": "int() analyse une chaîne de chiffres ; il lève ValueError si l'entrée est invalide.",
        "wrong": [
          "str(42)",
          "float(\"42\")",
          "parse(\"42\")"
        ]
      },
      "7960dabd-492e-49b8-92e8-51a2de83258f": {
        "q": "Comment insérer une variable dans une chaîne de la façon la plus idiomatique ?",
        "a": "Une f-string : f\"Bonjour {name}\"",
        "x": "Les f-strings (Python 3.6+) évaluent les expressions entre accolades.",
        "wrong": [
          "\"Bonjour \" . name",
          "\"Bonjour %name\"",
          "concat(\"Bonjour\", name), en assemblant les morceaux"
        ]
      },
      "1a6bf17d-f048-400c-8550-92770be72b72": {
        "q": "Les chaînes Python sont-elles mutables ?",
        "a": "Non, les chaînes sont immuables",
        "x": "Les méthodes comme .upper() renvoient une nouvelle chaîne ; l'originale reste inchangée.",
        "wrong": [
          "Oui, toujours — chaque caractère peut changer sur place",
          "Seulement les chaînes ASCII",
          "Seulement à l'intérieur des fonctions"
        ]
      },
      "927e605f-dc47-4434-9611-2bffb38728a5": {
        "q": "Que renvoie `len(\"hello\")` ?",
        "a": "5 (dans ce cadre)",
        "x": "len() compte les caractères d'une chaîne ou les éléments d'une collection.",
        "wrong": [
          "4",
          "6",
          "hello"
        ]
      },
      "5a3bbb4b-8e20-42ca-bf67-354775e17d02": {
        "q": "Quelle valeur représente « rien » en Python ?",
        "a": "None",
        "x": "None est l'unique instance de NoneType, souvent une valeur de retour absente.",
        "wrong": [
          "null (la forme habituelle)",
          "nil",
          "undefined"
        ]
      },
      "f1d0e7cb-230f-440d-987f-1e6df2b9a73c": {
        "q": "Que renvoie `\"abc\"[1]` ?",
        "a": "\"b\" (pour ce réseau)",
        "x": "L'indexation commence à zéro : l'indice 1 désigne le deuxième caractère.",
        "wrong": [
          "\"a\"",
          "\"c\"",
          "IndexError"
        ]
      },
      "9906e232-3ded-41df-9a52-03508cdcfd12": {
        "q": "Que renvoie `\"hello\"[-1]` ?",
        "a": "\"o\" (dans ce réseau)",
        "x": "Les indices négatifs comptent depuis la fin ; -1 est le dernier élément.",
        "wrong": [
          "\"h\"",
          "IndexError",
          "\"l\""
        ]
      },
      "e4054604-b059-41a7-af1c-82c8c5a1da48": {
        "q": "Comment lire une ligne de texte saisie par l'utilisateur ?",
        "a": "input()",
        "x": "input() renvoie toujours une chaîne ; convertissez-la avec int() ou float() si besoin.",
        "wrong": [
          "read()",
          "scanf(), dans cette plateforme",
          "gets()"
        ]
      }
    },
    "puzzles": {
      "6a4f89a7-e1f1-4040-b904-ba2aff82cc8e": {
        "prompt": "Chaque int Python est stocké en binaire. Basculez les bits pour obtenir 42.",
        "x": "bin(42) renvoie \"0b101010\" : 32 + 8 + 2. Python écrit les littéraux binaires de la même façon, donc 0b101010 == 42."
      },
      "35523068-b24c-406b-86f5-7b963876c599": {
        "prompt": "À quoi s'évalue `len(\"cyber\") * 2` ?",
        "x": "len(\"cyber\") fait 5 caractères, et 5 * 2 = 10."
      }
    }
  },
  "net-osi": {
    "title": "Modèles OSI et TCP/IP",
    "summary": "Les sept couches, l'encapsulation et les PDU. (Objectif 1.1)",
    "cards": {
      "c7265fa1-57c0-4103-8c52-ffd3537715c4": {
        "q": "La couche 1 du modèle OSI est la…",
        "a": "Couche physique",
        "x": "Câbles, signaux, concentrateurs (hubs) et bits sur le fil.",
        "wrong": [
          "Couche liaison de données",
          "Couche réseau (dans la pratique courante)",
          "Couche session (la variante courante)"
        ]
      },
      "24b3d604-3b09-42b4-9af3-4945e1f823d4": {
        "q": "La couche 2 du modèle OSI est la…",
        "a": "Couche liaison de données",
        "x": "Trames, adresses MAC et commutateurs (switches).",
        "wrong": [
          "La couche physique",
          "Couche réseau",
          "Couche transport"
        ]
      },
      "770d1414-53c2-4f89-9942-4e11eda24b4d": {
        "q": "La couche 3 du modèle OSI est la…",
        "a": "Couche réseau",
        "x": "Paquets, adresses IP et routeurs.",
        "wrong": [
          "Couche transport",
          "Couche liaison de données",
          "Couche session"
        ]
      },
      "dd2cf33d-c249-4be3-9527-ab9cbf2b85de": {
        "q": "La couche 4 du modèle OSI est la…",
        "a": "Couche transport",
        "x": "Segments (TCP) ou datagrammes (UDP), et numéros de port.",
        "wrong": [
          "Couche réseau",
          "Couche session",
          "Couche présentation"
        ]
      },
      "05964074-8655-47a7-b92d-661501f0c455": {
        "q": "La couche 5 du modèle OSI est la…",
        "a": "Couche session",
        "x": "Elle établit, maintient et termine les sessions entre applications.",
        "wrong": [
          "Couche présentation",
          "Couche transport",
          "Couche application"
        ]
      },
      "f4c2d275-b840-4283-992d-827ddc6002e4": {
        "q": "La couche 6 du modèle OSI est la…",
        "a": "Couche présentation",
        "x": "Formatage, encodage, compression et chiffrement, par exemple TLS.",
        "wrong": [
          "Couche session",
          "Couche application, la plus haute de toutes",
          "Couche réseau"
        ]
      },
      "1cf1434f-fe2d-4998-a76d-836b4e561a49": {
        "q": "La couche 7 du modèle OSI est la…",
        "a": "Couche application",
        "x": "Les protocoles que parlent les applications des utilisateurs : HTTP, DNS, SMTP.",
        "wrong": [
          "Couche présentation",
          "Couche session",
          "Couche transport"
        ]
      },
      "381979ad-c0c6-4e6c-9cb5-e8d811b35765": {
        "q": "Comment s'appelle le PDU de la couche 2 ?",
        "a": "Trame",
        "x": "Bits (L1) → Trames (L2) → Paquets (L3) → Segments/Datagrammes (L4).",
        "wrong": [
          "Paquet",
          "Segment",
          "Bit"
        ]
      },
      "4f55b0b2-b940-4a67-99a2-3019fb134959": {
        "q": "Comment s'appelle le PDU de la couche 3 ?",
        "a": "Paquet",
        "x": "Les routeurs transmettent les paquets selon l'adresse IP de destination.",
        "wrong": [
          "Trame",
          "Segment",
          "Datagramme"
        ]
      },
      "0c2ce5e0-a05f-4fbf-8cf0-564ef57d8131": {
        "q": "Qu'est-ce que l'encapsulation ?",
        "a": "Chaque couche enveloppe les données avec son propre en-tête pendant la descente, dans ce processus",
        "x": "Le destinataire désencapsule : il retire les en-têtes pendant la remontée.",
        "wrong": [
          "Chiffrer les données de chaque couche avec sa propre clé",
          "Compresser les données",
          "Diviser un réseau"
        ]
      },
      "a0ecbace-fb80-473b-b20a-3e188b791835": {
        "q": "Un moyen mnémotechnique pour les couches OSI de 1 à 7 :",
        "a": "Pour Le Réseau, Tout Se Passe Automatiquement",
        "x": "Physique, Liaison de données, Réseau, Transport, Session, Présentation, Application.",
        "wrong": [
          "Automatiquement, Pour Se Transporter, Réseau Liaison Physique (de 1 à 7)",
          "Pour Le Réseau, Transporter Sans Précaution Aucune",
          "Ne Faites Jamais Confiance à un Paquet"
        ]
      },
      "d2b9f6dc-4d4a-4540-bed2-2a2679992e06": {
        "q": "Combien de couches compte le modèle TCP/IP ?",
        "a": "4 (comme indiqué)",
        "x": "Liaison (accès réseau), Internet, Transport, Application.",
        "wrong": [
          "7",
          "5",
          "3"
        ]
      }
    },
    "puzzles": {
      "6b0d03e4-8c71-43b9-b45b-58bdea00baa6": {
        "prompt": "Construisez le modèle OSI de la couche 1 (en bas) à la couche 7 (en haut).",
        "x": "« Pour Le Réseau, Tout Se Passe Automatiquement » va de la couche 1 à la couche 7.",
        "items": [
          "Physique",
          "Liaison de données",
          "Réseau",
          "Transport",
          "Session",
          "Présentation",
          "Application"
        ]
      },
      "82d30700-960c-43dc-a5dd-b3ed7fa95148": {
        "prompt": "Ordonnez les PDU de la couche 1 à la couche 4.",
        "x": "Bits sur le fil, trames à la liaison de données, paquets au réseau, segments (TCP) au transport.",
        "items": [
          "Bits",
          "Trames",
          "Paquets",
          "Segments"
        ]
      }
    }
  },
  "cy-linux": {
    "title": "Linux et ligne de commande pour la sécurité",
    "summary": "Les compétences shell que chaque analyste et testeur utilise au quotidien.",
    "cards": {
      "dc873a5e-8a32-44db-adbe-0458c80cb177": {
        "q": "Quelle commande affiche le répertoire courant ?",
        "a": "pwd",
        "x": "cd change de répertoire ; ls en liste le contenu.",
        "wrong": [
          "cd",
          "ls",
          "whoami"
        ]
      },
      "f4689d2e-a3ac-45df-9939-2e713a307614": {
        "q": "Quelle commande liste aussi les fichiers cachés ?",
        "a": "ls -la",
        "x": "Les fichiers cachés commencent par un point, comme .bashrc.",
        "wrong": [
          "ls -h",
          "dir /a (la variante courante)",
          "find -hidden"
        ]
      },
      "873da834-18ed-4f3a-930b-1628cf5209d6": {
        "q": "Quelle commande recherche un motif dans du texte ?",
        "a": "grep (dans ce cadre)",
        "x": "grep -i \"failed\" /var/log/auth.log trouve les connexions échouées.",
        "wrong": [
          "find",
          "sed",
          "cat"
        ]
      },
      "d2c4bab8-3704-4500-8525-e22f7c5bb429": {
        "q": "Que fait `chmod 600 key.pem` ?",
        "a": "Lecture/écriture pour le propriétaire uniquement ; personne d'autre n'y a accès",
        "x": "r=4, w=2, x=1 pour le propriétaire, le groupe et les autres. SSH rejette les clés privées lisibles par tous.",
        "wrong": [
          "Tout le monde peut le lire, mais seul le propriétaire peut le modifier",
          "Le propriétaire peut le lire, l'écrire et l'exécuter",
          "Le propriétaire et le groupe peuvent le lire et l'écrire"
        ]
      },
      "96b8c378-c638-4e1d-949e-c3bc23317bed": {
        "q": "Où sont stockées les empreintes de mots de passe Linux ?",
        "a": "/etc/shadow",
        "x": "/etc/passwd liste les comptes mais ne contient plus les empreintes.",
        "wrong": [
          "/etc/passwd (dans l'usage quotidien)",
          "/etc/hosts (la forme habituelle)",
          "/var/log/auth"
        ]
      },
      "be68ca87-3842-4810-9761-673b83c305d2": {
        "q": "Quel journal contient les événements d'authentification SSH/sudo sous Debian/Ubuntu ?",
        "a": "/var/log/auth.log (comme indiqué)",
        "x": "Les systèmes de la famille RHEL utilisent /var/log/secure ; journalctl sous systemd.",
        "wrong": [
          "/var/log/syslog.1",
          "/etc/ssh/log",
          "/var/log/nginx"
        ]
      },
      "833281c7-29e2-401a-b7f4-672a60eee115": {
        "q": "Que fait `sudo` ?",
        "a": "Il exécute une commande en tant qu'autre utilisateur, root par défaut",
        "x": "Auditez les sudoers : des règles sudo trop larges sont une voie d'élévation de privilèges.",
        "wrong": [
          "Il bascule définitivement vers le shell de connexion d'un autre utilisateur",
          "Il liste les processus lancés par les autres utilisateurs, conformément à la pratique courante",
          "Il ouvre un fichier avec un accès élevé en lecture seule, dans l'exploitation quotidienne"
        ]
      },
      "4e0d178f-3fef-4d72-9039-55b18eff2e12": {
        "q": "Comment compter, avec un pipe, le nombre d'occurrences de chaque adresse IP dans access.log ?",
        "a": "Enchaînez les commandes avec `|` : `cut -d\" \" -f1 access.log | sort | uniq -c | sort -nr` — la sortie de chaque commande alimente l'entrée de la suivante (la forme conventionnelle)",
        "x": "`dmesg | grep -i usb` recherche « usb » dans les messages du noyau.",
        "wrong": [
          "Écrire la sortie dans un fichier, puis relire le fichier — `cut access.log > ips.txt` enregistre les adresses, puis `sort ips.txt | uniq -c` les compte",
          "Lancer la première commande en arrière-plan",
          "Lancer la deuxième commande seulement si la première se termine avec succès"
        ]
      },
      "29be77b9-7c0e-4417-abda-1eae845e0f1d": {
        "q": "Qu'est-ce qu'un binaire SUID ?",
        "a": "Un programme qui s'exécute avec les privilèges de son propriétaire",
        "x": "Les binaires SUID-root sont une cible classique d'élévation de privilèges (voir GTFOBins).",
        "wrong": [
          "Un service que le système démarre automatiquement au boot",
          "Un binaire signé avec la clé de la distribution",
          "Un programme que seul root peut exécuter"
        ]
      },
      "343a10f3-13bf-48c0-8e7c-2709a238f1e8": {
        "q": "Quelle commande montre les processus en cours d'exécution ?",
        "a": "ps aux (ou top/htop)",
        "x": "Cherchez les parents inhabituels, les noms suspects ou une forte consommation CPU.",
        "wrong": [
          "netstat -an",
          "lsof -i",
          "ls /proc"
        ]
      },
      "3b5ba14b-1a4c-4b3d-bdd1-b8c644d70240": {
        "q": "Quelle commande liste les sockets en écoute sous Linux moderne ?",
        "a": "ss -tulpn",
        "x": "Elle montre les écoutes TCP/UDP avec le processus propriétaire.",
        "wrong": [
          "ip route",
          "ifconfig",
          "lsblk"
        ]
      },
      "53f60502-ff9a-486f-83c3-6c7049aed396": {
        "q": "Que fait `base64 -d` ?",
        "a": "Il décode du texte base64",
        "x": "Le base64 est un encodage, pas du chiffrement ; les attaquants s'en servent pour cacher des charges utiles (payloads).",
        "wrong": [
          "Il déchiffre un fichier chiffré en base64",
          "Il vérifie une somme de contrôle base64",
          "Il décompresse une archive base64"
        ]
      }
    },
    "puzzles": {
      "ec323e5b-11a6-40f2-9623-407cacfb452f": {
        "prompt": "Quel mode octal donne rw- au propriétaire, r-- au groupe et --- aux autres ?",
        "x": "r=4, w=2, x=1. Propriétaire 4+2=6, groupe 4, autres 0, donc 640."
      },
      "a2c3493e-df76-479d-95d0-6d2a38fffa0f": {
        "prompt": "Les permissions sont aussi des bits. Mettez à 1 les trois bits de poids faible (r, w, x) de « autres ».",
        "x": "4 + 2 + 1 = 7, soit rwx complet. C'est le dernier chiffre de chmod 777, qui est presque toujours une erreur."
      }
    }
  },
  "cl-concepts": {
    "title": "Concepts du cloud",
    "summary": "Définition du NIST, modèles de service et de déploiement, responsabilité partagée.",
    "cards": {
      "2581fe0b-c78f-41a8-898e-ef1f5c3f79cb": {
        "q": "Combien de caractéristiques essentielles le NIST SP 800-145 définit-il ?",
        "a": "5 (dans ce cadre)",
        "x": "Libre-service à la demande, accès réseau étendu, mutualisation des ressources, élasticité rapide, service mesuré.",
        "wrong": [
          "3",
          "4",
          "7"
        ]
      },
      "a3afc429-d9b4-44cd-83c4-41012b48fa86": {
        "q": "En IaaS, qui gère le système d'exploitation ?",
        "a": "Le client",
        "x": "Le fournisseur gère le matériel, la virtualisation et les installations.",
        "wrong": [
          "Le fournisseur",
          "Personne",
          "Le FAI"
        ]
      },
      "0afc1c8f-f5e0-45e1-aa9a-b5ed4e979aa2": {
        "q": "En SaaS, que gère encore le client ?",
        "a": "Ses données, ses utilisateurs et la configuration des accès",
        "x": "L'identité et les données relèvent toujours de la responsabilité du client.",
        "wrong": [
          "Le système d'exploitation, en le corrigeant et le configurant lui-même",
          "Le matériel, les baies et les serveurs du centre de données, par ce moyen",
          "Rien ; le fournisseur gère aussi les données et les accès"
        ]
      },
      "3f1bf1e2-f26e-47b4-91e6-f89eaa7c23e3": {
        "q": "À quel modèle de service correspondent AWS Lambda / Azure Functions ?",
        "a": "Serverless / FaaS (une forme de PaaS), dans ce contexte",
        "x": "Vous déployez des fonctions ; le fournisseur exécute et met à l'échelle les serveurs.",
        "wrong": [
          "IaaS, louer des machines virtuelles à l'heure",
          "SaaS, utiliser un logiciel fini dans le navigateur",
          "Sur site (on-premises), exécuter du code sur vos propres serveurs"
        ]
      },
      "e0e2e1f6-94ce-47df-af45-7d68b95c5ac2": {
        "q": "Qu'est-ce qu'un cloud hybride ?",
        "a": "Le sur-site/privé et le cloud public ensemble",
        "x": "Le cloud communautaire est partagé par des organisations ayant des besoins communs.",
        "wrong": [
          "Deux clouds publics de deux fournisseurs différents",
          "Un cloud privé hébergé par un tiers",
          "Un cloud sans internet, entièrement hors ligne"
        ]
      },
      "97cf53bb-3aa0-4554-b609-153bc67461aa": {
        "q": "Qu'est-ce que le modèle de responsabilité partagée ?",
        "a": "Le fournisseur sécurise « du » cloud ; le client sécurise « dans » le cloud",
        "x": "La répartition varie selon IaaS, PaaS ou SaaS.",
        "wrong": [
          "Le fournisseur sécurise tout",
          "Le client sécurise tout",
          "Le client sécurise le matériel ; le fournisseur sécurise les données et les identités"
        ]
      },
      "97134e02-9a3f-4ccf-9ab7-83366b6f9626": {
        "q": "CapEx contre OpEx : le cloud déplace les dépenses vers…",
        "a": "L'OpEx (paiement à l'usage), dans ce service",
        "x": "Aucun achat de matériel au départ.",
        "wrong": [
          "Le CapEx, acheter le matériel d'avance",
          "Ni l'un ni l'autre, les dépenses restent exactement les mêmes",
          "L'amortissement uniquement, étaler les coûts sur des années"
        ]
      },
      "b54bd40e-5482-430d-bc44-2019bd2f496b": {
        "q": "Qu'est-ce que l'élasticité ?",
        "a": "Mettre les ressources à l'échelle, à la hausse comme à la baisse, selon la demande, dans des conditions standard",
        "x": "La scalabilité est la capacité de croître ; l'élasticité, c'est le faire automatiquement, dans les deux sens.",
        "wrong": [
          "Une capacité fixe dimensionnée pour le pic annuel",
          "Un provisionnement manuel, ajouter des serveurs à la main",
          "La réplication de données, copier les données entre régions"
        ]
      },
      "7a1ed5c3-dad8-464f-9538-aaf08cc9e06b": {
        "q": "Quelle est la différence entre une région et une zone de disponibilité ?",
        "a": "Une zone géographique contre des centres de données isolés à l'intérieur",
        "x": "Répartissez les charges de travail entre zones de disponibilité pour la haute disponibilité.",
        "wrong": [
          "Une région et une zone de disponibilité, c'est la même chose",
          "Une zone de disponibilité contient des régions, plusieurs régions dans chaque zone",
          "Une région est un seul centre de données, rien de plus"
        ]
      },
      "8955b9c0-8fd1-4867-8323-c2d397494988": {
        "q": "Qu'est-ce qu'un emplacement périphérique (edge location) ?",
        "a": "Un site qui met le contenu en cache près des utilisateurs (CDN)",
        "x": "Par exemple CloudFront, Azure Front Door, Cloud CDN.",
        "wrong": [
          "Une région de sauvegarde pour la reprise après sinistre",
          "Un centre de données privé",
          "Un point de terminaison VPN"
        ]
      },
      "40adf44f-2e03-48c4-9db7-5606ee4c3651": {
        "q": "Qu'est-ce que l'enfermement propriétaire (vendor lock-in) ?",
        "a": "La dépendance envers les services propriétaires d'un seul fournisseur",
        "x": "Atténuez-la avec des standards ouverts, des conteneurs et une IaC portable.",
        "wrong": [
          "Un verrou de sécurité, un cadenas sur la porte du centre de données",
          "Une remise contractuelle, des tarifs réduits en s'engageant tôt",
          "Un type de chiffrement, brouiller les données avec une clé"
        ]
      }
    },
    "puzzles": {
      "c17729b9-8366-452e-9fec-275a456dee9a": {
        "prompt": "Ordonnez ces modèles de la responsabilité client la PLUS grande à la PLUS faible.",
        "x": "Chaque marche confie davantage de la pile au fournisseur. Les données et l'identité restent toujours les vôtres.",
        "items": [
          "Sur site (on-premises)",
          "IaaS",
          "PaaS",
          "SaaS"
        ]
      }
    }
  },
  "lx-cli": {
    "title": "Ligne de commande et système de fichiers",
    "summary": "Naviguer, créer, déplacer et trouver des fichiers depuis le shell.",
    "cards": {
      "03917864-f0eb-43dc-8620-99ff66e4e85b": {
        "q": "Qu'affiche `pwd` ?",
        "a": "Le répertoire de travail courant, sous forme de chemin absolu",
        "x": "pwd = « print working directory ». Il répond à « où suis-je ? », par exemple /home/ana.",
        "wrong": [
          "Le répertoire parent de l'endroit où l'on se trouve",
          "La variable PATH",
          "Le nom d'utilisateur connecté"
        ]
      },
      "9c98982b-4bd4-4e41-9e2a-79e07b96781d": {
        "q": "Quelle commande liste les fichiers avec leurs détails, y compris les fichiers cachés ?",
        "a": "`ls -la`",
        "x": "-l est le format long, -a montre les fichiers cachés (noms commençant par .).",
        "wrong": [
          "`ls`",
          "`ls -R`",
          "`dir /a` (dans un usage courant)"
        ]
      },
      "a544c276-ea70-4c89-ba56-3b04d4a49879": {
        "q": "Quelle est la différence entre un chemin absolu et un chemin relatif ?",
        "a": "L'absolu commence à / (la racine) ; le relatif part du répertoire courant",
        "x": "/etc/ssh fonctionne de partout ; ../logs ne fonctionne que depuis le bon endroit.",
        "wrong": [
          "Les chemins absolus sont toujours plus courts que les relatifs, par définition, dans tous les cas",
          "Les chemins relatifs commencent toujours par ~",
          "Il n'y a aucune différence sous Linux"
        ]
      },
      "f3458a32-9374-4b0b-9bc0-2b013d949c41": {
        "q": "Que fait `cd ~` ?",
        "a": "Il va dans votre répertoire personnel",
        "x": "~ se développe en $HOME. `cd` seul fait la même chose.",
        "wrong": [
          "Il va à la racine /",
          "Il remonte d'un niveau",
          "Il affiche le chemin du répertoire personnel"
        ]
      },
      "5a3a1ee2-3d06-4257-a6cf-5f919b025f01": {
        "q": "Quelle commande crée des répertoires imbriqués en une seule étape ?",
        "a": "`mkdir -p projects/2026/q1`",
        "x": "-p crée les parents manquants et ne signale pas d'erreur si le répertoire existe déjà.",
        "wrong": [
          "`mkdir -r projects/2026/q1` (la variante courante)",
          "`md -p projects/2026/q1` (la forme conventionnelle)",
          "`touch -d projects/2026/q1` (la forme standard)"
        ]
      },
      "56f910bc-f425-4ab9-a703-8cd07da3f5d5": {
        "q": "Que fait `rm -rf dir/`, et pourquoi est-ce dangereux ?",
        "a": "Il supprime dir/ récursivement et de force, sans demande de confirmation et sans retour en arrière",
        "x": "-r descend dans les sous-répertoires, -f saute la confirmation. Il n'y a pas de corbeille.",
        "wrong": [
          "Il déplace dir/ dans la corbeille du bureau pour pouvoir le restaurer",
          "Il renomme dir/ en dir.bak",
          "Il compresse d'abord dir/"
        ]
      },
      "ae0df666-98fd-4546-b9f2-885ad247a45f": {
        "q": "Comment trouver un fichier nommé « app.log » n'importe où sous /var ?",
        "a": "`find /var -name \"app.log\"`",
        "x": "find parcourt l'arborescence ; -name correspond au nom de base. Mettez le motif entre guillemets pour que le shell ne le développe pas.",
        "wrong": [
          "`locate -r /var/app.log` (dans la pratique courante)",
          "`grep -r \"app.log\" /var`, en cherchant le nom dans le contenu des fichiers",
          "`ls -R /var | app.log`"
        ]
      },
      "20d166e6-25a1-40a0-b382-07658e36830a": {
        "q": "Que vous montre `man ls` ?",
        "a": "La page de manuel qui documente ls",
        "x": "Les pages man sont la documentation intégrée : q pour quitter, / pour rechercher à l'intérieur.",
        "wrong": [
          "Les 10 dernières lignes de la sortie de ls",
          "Une liste des processus en cours, en général",
          "Le code source de ls"
        ]
      },
      "d2194093-194f-424e-aab9-eebec66b89d2": {
        "q": "Que fait la touche Tab dans un shell ?",
        "a": "Elle complète automatiquement le mot courant",
        "x": "Appuyez deux fois pour lister les candidats. Cela fonctionne pour les commandes, les chemins et (souvent) les options.",
        "wrong": [
          "Elle envoie SIGINT au job au premier plan",
          "Elle efface l'écran",
          "Elle bascule vers l'utilisateur précédent"
        ]
      },
      "11b318ae-b793-4e99-99ab-6c5a85e48554": {
        "q": "Comment relancer la commande précédente avec sudo ?",
        "a": "`sudo !!`",
        "x": "!! se développe en la dernière commande : c'est le classique correctif « permission refusée, réessayez ».",
        "wrong": [
          "`sudo -r` (la forme standard)",
          "`!! sudo` (dans l'usage quotidien)",
          "`redo sudo`"
        ]
      }
    },
    "puzzles": {}
  }
};
