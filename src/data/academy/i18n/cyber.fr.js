// Traduction fr-FR (français de France), registre « vous » des decks
// Cyber (cy-frameworks … cy-malware, puis cy-threat-intel,
// cy-detection-labs et cy-vulns, puis cy-cloud-arch, cy-net-arch,
// cy-secure-proto, cy-risk, cy-governance et
// secplus-soc-scenarios : 15 decks, 455 cartes, 1 puzzle) —
// quatrième tranche de contenu cartes (2026-12-17), après les decks
// gratuits, Security+ et CISSP, plus les tranches du 2026-12-21
// (60 puis 213 cartes ; cy-threat-actors/cy-malware et
// cy-crypto/cy-concepts étaient déjà traduits).
// Options équilibrées en longueur : bonne réponse jamais la plus
// longue, plus courte au moins 80 % de la plus longue.
// cy-linux était déjà traduit (deck gratuit). SOURCE D'AUTEUR
// UNIQUEMENT : lue par scripts/export-content.mjs via cardsI18n.js ;
// ne jamais importer depuis le code de l'application (les réponses
// premium ne doivent pas entrer dans le bundle public). Règle de
// l'UUID partagé : chaque traduction recouvre l'UUID anglais de la
// même carte/puzzle (la progression est clé par UUID), jamais un
// nouvel UUID ni un rev augmenté. Commandes, chemins, acronymes et
// noms de tactiques d'examen restent en anglais
// (docs/LOCALIZATION-GLOSSARY.md).
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cy-frameworks": {
    "title": "Référentiels : ATT&CK, Kill Chain, CSF",
    "summary": "Les cartes communes que les défenseurs utilisent pour raisonner sur les attaques.",
    "cards": {
      "f2d7509b-c0ed-40d9-b5c7-380d73ed8092": {
        "q": "Un rapport d'incident indique que l'attaquant a utilisé T1059.001 (PowerShell). Quel référentiel vous permet de retrouver la signification de cette technique ?",
        "a": "MITRE ATT&CK — une base de connaissances des tactiques, techniques et procédures des adversaires, chacune dotée d'un identifiant",
        "x": "Les tactiques sont le « pourquoi » (l'objectif) ; les techniques sont le « comment ».",
        "wrong": [
          "Un système de notation qui évalue la gravité des vulnérabilités de 0 à 10 — chaque identifiant de technique correspond à un score de gravité, donc T1059.001 vous dit à quel point l'abus de PowerShell est grave",
          "Une liste des risques les plus critiques des applications web",
          "Un catalogue de contre-mesures défensives"
        ]
      },
      "7746e4f7-cb4d-4653-9324-2330945e7e19": {
        "q": "Quelle tactique ATT&CK couvre l'obtention d'un premier point d'appui ?",
        "a": "Initial Access",
        "x": "Par exemple l'hameçonnage (phishing), l'exploitation d'applications exposées sur Internet, des comptes valides.",
        "wrong": [
          "Execution",
          "Persistence",
          "Reconnaissance"
        ]
      },
      "6dfdb1ad-721e-46c8-b756-2ac2705448dc": {
        "q": "Quelle tactique ATT&CK couvre le maintien sur un système après un redémarrage ?",
        "a": "Persistence",
        "x": "Par exemple des tâches planifiées, des clés Run, de nouveaux comptes.",
        "wrong": [
          "Discovery",
          "Collection",
          "Impact"
        ]
      },
      "b59fea18-156c-48f1-a5a3-b784f52a63a8": {
        "q": "Quelle tactique ATT&CK couvre le déplacement vers d'autres hôtes ?",
        "a": "Lateral Movement",
        "x": "Par exemple RDP, SMB et ses partages d'administration, pass-the-hash.",
        "wrong": [
          "Privilege Escalation",
          "Initial Access",
          "Reconnaissance"
        ]
      },
      "3e53af6e-810e-431b-a447-0619929c6485": {
        "q": "Première phase de la Cyber Kill Chain de Lockheed Martin ?",
        "a": "Reconnaissance",
        "x": "Reconnaissance, armement, livraison, exploitation, installation, C2, actions sur les objectifs.",
        "wrong": [
          "Livraison",
          "Exploitation",
          "Armement"
        ]
      },
      "3c900bfe-bafa-41ba-98e4-1988efe17c62": {
        "q": "Quelles sont les fonctions du NIST CSF 2.0 ?",
        "a": "Gouverner, identifier, protéger, détecter, répondre, rétablir",
        "x": "Le CSF 2.0 (2024) a ajouté la fonction Gouverner.",
        "wrong": [
          "Planifier, faire, vérifier, agir",
          "Identifier, protéger, détecter, répondre, rétablir, sans aucune nouvelle fonction ajoutée",
          "Prévenir, détecter, corriger"
        ]
      },
      "dd377f4c-474d-424e-bb4f-795616d5a063": {
        "q": "Que relie le modèle Diamond ?",
        "a": "L'adversaire, la capacité, l'infrastructure, la victime",
        "x": "Utilisé dans l'analyse du renseignement sur les menaces.",
        "wrong": [
          "Les personnes, les processus et la technologie",
          "L'acteur de la menace, la vulnérabilité, l'impact et la probabilité",
          "La menace, la vulnérabilité et l'impact"
        ]
      },
      "4f17a3e6-d4ee-4c16-ab46-75e1031d6379": {
        "q": "Qu'est-ce que la Pyramid of Pain ?",
        "a": "Les types d'indicateurs de compromission (IoC) classés selon la douleur que leur blocage inflige à l'attaquant",
        "x": "Les empreintes et les adresses IP sont faciles à changer ; les TTP sont les plus difficiles.",
        "wrong": [
          "Un classement des familles de rançongiciels par impact",
          "Un graphique qui convertit les scores de base CVSS en niveaux de risque métier",
          "Un modèle de l'effort de l'attaquant par phase de la kill chain"
        ]
      },
      "255612bc-0124-46d8-bd25-c66b284190f6": {
        "q": "Que sont STIX et TAXII ?",
        "a": "Un format et un transport pour partager le renseignement sur les menaces",
        "x": "Ils permettent aux outils d'échanger des IoC automatiquement.",
        "wrong": [
          "Un langage de requête pour rechercher dans les données d'un SIEM",
          "Une paire de flux de menaces open source",
          "Un protocole pour pousser des règles de blocage d'un SIEM vers les pare-feu"
        ]
      },
      "8549766d-750e-4530-b04f-663b56330d5e": {
        "q": "Qu'est-ce qu'une équipe violette (purple team) ?",
        "a": "Les équipes rouge et bleue qui travaillent ensemble pour améliorer la détection",
        "x": "Attaquer, observer la détection, ajuster, recommencer.",
        "wrong": [
          "Une équipe interne qui audite les règles de détection au regard de la politique écrite",
          "Une équipe rouge externe engagée une fois par an",
          "L'équipe de communication pendant une brèche"
        ]
      },
      "590d95c6-336c-4adc-8ca1-230cc868984f": {
        "q": "Qu'est-ce que l'OSINT ?",
        "a": "Le renseignement issu de sources accessibles au public",
        "x": "Moteurs de recherche, réseaux sociaux, DNS, journaux de transparence des certificats.",
        "wrong": [
          "Le renseignement recueilli auprès de sources classifiées",
          "Le renseignement acheté sur les marchés du dark web",
          "Le renseignement provenant d'initiés chez la cible"
        ]
      }
    },
    "puzzles": {
      "097ec9df-7189-4090-ba04-b5f755b8d99b": {
        "prompt": "Remettez la Cyber Kill Chain de Lockheed Martin dans l'ordre.",
        "x": "Brisez n'importe quel maillon et l'intrusion échoue. Plus vous le brisez tôt, moins cela coûte cher.",
        "items": [
          "Reconnaissance",
          "Armement",
          "Livraison",
          "Exploitation",
          "Installation",
          "Commande et contrôle",
          "Actions sur les objectifs"
        ]
      }
    }
  },
  "cy-crypto": {
    "title": "La cryptographie en profondeur",
    "summary": "Échange de clés, certificats, PKI et types de chiffrement. (Domaine 1.4)",
    "cards": {
      "b0088e79-42a7-499b-adac-bbc90329c910": {
        "q": "Deux parties ont besoin d'un secret partagé sur un canal public. Quel algorithme ?",
        "a": "L'échange de clés Diffie-Hellman",
        "x": "Chaque partie combine sa valeur privée avec la valeur publique de l'autre pour dériver le même secret ; un écouteur ne le peut pas.",
        "wrong": [
          "Le chiffrement RSA",
          "SHA-256",
          "L'enveloppement de clé AES"
        ]
      },
      "0dd4bc87-da81-4761-9d7a-788f8186e47a": {
        "q": "Qu'est-ce qu'une enveloppe numérique ?",
        "a": "Un message chiffré avec une clé symétrique rapide, elle-même chiffrée de façon asymétrique",
        "x": "Approche hybride : la vitesse du symétrique, plus la distribution de clés de l'asymétrique.",
        "wrong": [
          "Un message signé avec la clé privée de l'expéditeur et envoyé dans une session TLS",
          "Un message haché avant d'être envoyé",
          "Un message envoyé dans un tunnel VPN chiffré"
        ]
      },
      "751f57b3-5d80-4d1e-99a4-9bcd5e1193ea": {
        "q": "Certificats DV, OV et EV : quelle différence ?",
        "a": "DV prouve le contrôle du domaine ; OV vérifie aussi l'organisation ; EV ajoute le contrôle le plus strict",
        "x": "DV est vérifié par un défi DNS, HTTP ou par e-mail. Une validation plus poussée signifie une meilleure assurance d'identité, mais les trois chiffrent de façon identique.",
        "wrong": [
          "Trois longueurs de clé : 2048, 3072 et 4096 bits",
          "Trois algorithmes de hachage utilisés pour signer le certificat",
          "Trois niveaux de service qui modifient la vitesse de TLS"
        ]
      },
      "fc516ac3-8a56-4db0-953b-5f1a2d6bbd5c": {
        "q": "Quand un certificat générique (wildcard) est-il le bon choix ?",
        "a": "De nombreux sous-domaines d'un même domaine, par exemple *.example.com",
        "x": "Une seule clé générique compromise touche tous les sous-domaines — délimitez le risque.",
        "wrong": [
          "Plusieurs noms de domaine sans rapport qui doivent partager un même certificat",
          "La sécurisation de services joints par adresse IP",
          "La signature de versions logicielles"
        ]
      },
      "28a40ccd-e9c6-48db-9cf6-49d6dfb32d57": {
        "q": "Quand un certificat SAN vaut-il mieux qu'un certificat générique ?",
        "a": "Plusieurs noms de domaine différents sur un même certificat",
        "x": "Le SAN liste chaque nom explicitement ; un certificat générique ne couvre que les sous-domaines d'un seul domaine.",
        "wrong": [
          "Quand vous devez couvrir tous les sous-domaines d'un seul nom de domaine",
          "Quand vous devez chiffrer des e-mails",
          "Quand vous devez chiffrer un disque"
        ]
      },
      "0cb1f08e-645e-482b-b7a0-b8364f590717": {
        "q": "Quel est le risque d'un certificat autosigné en production ?",
        "a": "Aucun tiers de confiance ne s'en porte garant",
        "x": "Très bien pour les tests ; la production exige une chaîne d'AC de confiance.",
        "wrong": [
          "Il ne peut pas chiffrer le trafic",
          "Il expire en 24 heures",
          "Il ne peut pas utiliser de clés de plus de 1024 bits"
        ]
      },
      "77f9ea16-d2da-4e36-87c4-18b36fbb147e": {
        "q": "Que signifie le séquestre de clés (key escrow) ?",
        "a": "Un tiers de confiance conserve une copie des clés de chiffrement pour la récupération",
        "x": "Il permet de récupérer les données, mais crée une cible de grande valeur.",
        "wrong": [
          "Détruire les anciennes clés selon un calendrier",
          "Partager une clé entre deux dépositaires pour qu'aucun ne puisse l'utiliser seul",
          "Envelopper une clé avec une deuxième clé"
        ]
      },
      "d7c7905d-3d57-4cf1-a899-006e06331bd5": {
        "q": "HSM et TPM, en une ligne chacun ?",
        "a": "HSM : un matériel dédié qui stocke les clés et effectue la cryptographie pour de nombreux systèmes ; TPM : une puce qui lie les clés à un seul appareil",
        "x": "Les HSM (boîtiers réseau ou cartes PCIe) servent de nombreux systèmes ; les TPM ancrent l'intégrité du démarrage et le chiffrement de disque d'une seule machine.",
        "wrong": [
          "HSM : une puce sur une seule carte mère ; TPM : un boîtier réseau partagé",
          "Ce sont tous deux des coffres de clés logiciels avec des API différentes",
          "Le HSM s'occupe du chiffrement de disque ; le TPM décharge TLS"
        ]
      },
      "742bc26a-600b-459b-8c27-58dae88ad3f2": {
        "q": "Chiffrement par bloc ou chiffrement par flux ?",
        "a": "Les chiffrements par bloc chiffrent des morceaux de taille fixe ; les chiffrements par flux chiffrent bit par bit",
        "x": "AES est un chiffrement par bloc ; RC4 (déprécié) était un chiffrement par flux.",
        "wrong": [
          "Les chiffrements par bloc chiffrent bit par bit ; les chiffrements par flux utilisent des morceaux de taille fixe",
          "Les chiffrements par bloc n'ont pas besoin d'IV ; les chiffrements par flux en ont toujours besoin",
          "Les chiffrements par flux sont toujours plus robustes que les chiffrements par bloc"
        ]
      },
      "b2f3d564-cc07-431a-bb0b-46ed52cce6b3": {
        "q": "Pourquoi préférer AES-GCM à AES-CBC ?",
        "a": "GCM ajoute le chiffrement authentifié",
        "x": "CBC seul a besoin d'un HMAC séparé pour détecter une altération.",
        "wrong": [
          "GCM utilise une clé plus longue que CBC",
          "CBC est plus rapide et tout aussi sûr",
          "CBC détecte déjà les altérations grâce à son remplissage"
        ]
      },
      "cfe079e5-a814-4e0a-9889-1930c64a6a44": {
        "q": "Hachage et chiffrement : quelle est la différence fondamentale ?",
        "a": "Le hachage est à sens unique et sans clé ; le chiffrement est réversible avec une clé",
        "x": "Vous ne pouvez pas « déchiffrer » une empreinte — vous pouvez seulement la recalculer et la comparer.",
        "wrong": [
          "Le hachage utilise une clé publique pour signer ; le chiffrement utilise une clé privée pour masquer",
          "Les deux sont réversibles avec la bonne clé",
          "Le chiffrement est à sens unique ; le hachage est réversible"
        ]
      },
      "3b6ce132-71ff-40d6-bd7b-da4f6a622000": {
        "q": "Quelles sont les étapes de création d'une signature numérique ?",
        "a": "Hacher le message, puis signer l'empreinte avec la clé privée de l'expéditeur",
        "x": "Pour RSA, on décrit souvent cela comme le chiffrement de l'empreinte. La vérification utilise la clé publique de l'expéditeur, rehache le message et compare.",
        "wrong": [
          "Chiffrer le message avec la clé publique du destinataire, puis hacher le texte chiffré",
          "Hacher le message deux fois avec des algorithmes différents",
          "Signer l'empreinte avec la clé publique de l'expéditeur"
        ]
      },
      "96df2fd9-b6f4-43f6-be1d-3f197ac8c567": {
        "q": "Un navigateur fait confiance au certificat d'un site web. Qu'a-t-il réellement vérifié ?",
        "a": "La chaîne complète : la feuille signée par l'intermédiaire, l'intermédiaire par une racine de confiance",
        "x": "Toute rupture — certificat expiré, nom incorrect, racine non fiable — déclenche un avertissement.",
        "wrong": [
          "Que le site utilise la dernière version de TLS",
          "Que l'adresse IP du serveur correspond au DNS",
          "Que le site n'a aucune vulnérabilité connue et utilise la dernière version de TLS"
        ]
      },
      "ffa480b8-ba2b-414b-979f-e2d00f625934": {
        "q": "Que se passe-t-il si une AC racine est compromise ?",
        "a": "Tous les certificats qui s'y rattachent deviennent indignes de confiance d'un coup",
        "x": "Les clés racines vivent hors ligne dans des HSM précisément parce que le rayon d'impact est total.",
        "wrong": [
          "Seuls les certificats émis après la date de la compromission sont touchés",
          "Seul le site web de la racine elle-même est touché",
          "Rien, tant que les intermédiaires restent valides"
        ]
      },
      "d472ce2a-4667-4b6c-8adf-f82843267d72": {
        "q": "Pourquoi les AC utilisent-elles des certificats intermédiaires ?",
        "a": "Pour garder la clé racine hors ligne : les intermédiaires signent les certificats du quotidien",
        "x": "Un intermédiaire compromis peut être révoqué sans remplacer la racine.",
        "wrong": [
          "Pour accélérer les poignées de main TLS",
          "Pour permettre des clés plus courtes pour les certificats feuilles que pour la racine",
          "Pour éviter de payer les frais du programme racine"
        ]
      },
      "d7401488-d192-477c-ba43-3d660487efc0": {
        "q": "Votre application épingle le certificat de son serveur d'API, puis le serveur renouvelle son certificat et l'application casse. Quel compromis l'épinglage a-t-il créé ?",
        "a": "L'épinglage déjoue les attaques d'AC malveillantes en n'acceptant qu'un certificat précis, mais l'application casse quand ce certificat est renouvelé",
        "x": "Il déjoue les attaques d'AC malveillantes, mais casse quand le certificat épinglé est renouvelé.",
        "wrong": [
          "L'épinglage fait confiance à tout certificat accepté par le magasin de confiance du système d'exploitation — l'application épingle tout le magasin plutôt qu'un seul certificat, donc un renouvellement ne la casse jamais",
          "L'épinglage désactive la validation des certificats pour les tests",
          "L'épinglage met le certificat en cache pour accélérer les poignées de main"
        ]
      },
      "efc14c96-aafe-4bb7-849e-671f0f107095": {
        "q": "À quelle fréquence faut-il renouveler les clés de chiffrement ?",
        "a": "Selon un calendrier défini, et immédiatement en cas de compromission soupçonnée ou de départ d'un employé",
        "x": "Le renouvellement limite la quantité de données qu'une seule clé protège.",
        "wrong": [
          "Seulement quand la clé expire",
          "Jamais, tant que la clé est assez longue et stockée dans un HSM",
          "Une fois tous les dix ans"
        ]
      },
      "98d424e5-5461-40ea-bdb2-b7326c7d7e92": {
        "q": "RSA-2048 contre ECC P-256 : lequel est le plus robuste par bit ?",
        "a": "ECC : une courbe de 256 bits rivalise avec RSA-3072 avec beaucoup moins de calcul",
        "x": "ECC convient aux mobiles et aux appareils contraints.",
        "wrong": [
          "RSA : les clés fondées sur la factorisation sont plus robustes, bit pour bit, que n'importe quelle courbe",
          "Ils sont équivalents à longueur de bits égale",
          "La longueur en bits n'influe pas sur la robustesse"
        ]
      },
      "9b9da1d8-e3ad-4eb7-8932-f060f711879d": {
        "q": "Qu'est-ce que la stéganographie ?",
        "a": "Cacher des données dans des fichiers d'apparence innocente, comme du texte dans une image",
        "x": "Contrairement au chiffrement, elle cache l'existence du message, pas seulement son contenu.",
        "wrong": [
          "Un mode de chiffrement par bloc qui masque les motifs dans des blocs de texte clair répétés",
          "Une fonction de hachage à sens unique",
          "Un format de compression de fichiers"
        ]
      },
      "0e2fd16d-0e6a-4be7-a276-3565f1bd629b": {
        "q": "Obscurcissement ou chiffrement ?",
        "a": "L'obscurcissement rend seulement les données difficiles à lire ; le chiffrement les rend illisibles sans la clé",
        "x": "La sécurité par l'obscurité n'est pas une mesure de sécurité.",
        "wrong": [
          "C'est la même chose",
          "L'obscurcissement est plus robuste parce que les attaquants ne peuvent pas voir l'algorithme",
          "Le chiffrement ne fait que cacher les données ; l'obscurcissement les supprime"
        ]
      },
      "69412b95-eee7-47d3-8309-5b901a5e1e10": {
        "q": "Quel problème une signature numérique ne résout-elle PAS ?",
        "a": "La confidentialité : un message signé reste lisible par tout le monde",
        "x": "Les signatures prouvent l'origine et l'intégrité, pas le secret — chiffrez aussi si nécessaire.",
        "wrong": [
          "L'intégrité : détecter si le message a changé après avoir été signé",
          "L'authenticité : prouver qui l'a envoyé",
          "La non-répudiation : l'expéditeur ne peut pas le nier"
        ]
      },
      "a9ef53f8-82a3-46f4-8262-2c3506f8daf7": {
        "q": "HMAC : qu'ajoute-t-il par rapport à une simple empreinte ?",
        "a": "Une clé secrète, si bien que seuls les détenteurs de la clé peuvent créer ou vérifier l'étiquette",
        "x": "Il prouve à la fois l'intégrité et l'authenticité d'un message.",
        "wrong": [
          "Un hachage plus rapide pour les gros messages",
          "Une empreinte plus longue qui résiste mieux aux collisions que l'empreinte simple",
          "Le chiffrement du contenu du message"
        ]
      },
      "c8953f4e-2390-495e-ad64-bcf74c19554b": {
        "q": "Qu'est-ce que la dérivation de clés (par exemple HKDF) ?",
        "a": "Générer plusieurs clés de travail à partir d'un seul secret maître",
        "x": "TLS dérive des clés de chiffrement et de MAC distinctes par sens, à partir du secret de la poignée de main.",
        "wrong": [
          "Copier une clé vers un HSM de sauvegarde",
          "Remplacer une clé compromise",
          "Publier une clé publique dans un annuaire pour que d'autres puissent la dériver"
        ]
      },
      "9063196f-69f7-48f4-a41e-6039ed8a2878": {
        "q": "Pourquoi utiliser des clés éphémères dans une poignée de main ?",
        "a": "Chaque session reçoit des clés fraîches",
        "x": "C'est le mécanisme derrière la confidentialité persistante parfaite (perfect forward secrecy).",
        "wrong": [
          "Elles coûtent moins cher à générer que les clés à long terme",
          "Elles n'expirent jamais pendant la session",
          "Elles n'ont besoin d'aucun aléa pour être créées"
        ]
      },
      "16a85533-9c9b-4d2d-b89a-73deb800d80a": {
        "q": "Un développeur code en dur une clé AES dans l'application mobile. Qu'est-ce qui ne va pas ?",
        "a": "Quiconque télécharge l'application peut extraire la clé et tout déchiffrer",
        "x": "Les clés ont leur place dans un coffre de clés, un HSM, ou dérivées par appareil — jamais dans le code livré.",
        "wrong": [
          "La clé est trop courte : les clés AES des applications mobiles doivent faire au moins 4096 bits",
          "AES est cassé et ne devrait pas être utilisé",
          "Les applications mobiles n'ont pas le droit de chiffrer des données"
        ]
      }
    }
  },
  "cy-concepts": {
    "title": "Concepts fondamentaux de sécurité",
    "summary": "CIA, AAA, confiance zéro (zero trust), sécurité physique et principes de conception. (Domaines 1.1 à 1.3)",
    "cards": {
      "30e792f4-5f74-449f-ae6b-c0a6cf866629": {
        "q": "Un rançongiciel chiffre le serveur de fichiers. Quels objectifs de la triade CIA sont attaqués ?",
        "a": "La disponibilité d'abord, puis la confidentialité si des données sont aussi volées",
        "x": "La double extorsion ajoute une atteinte à la confidentialité à la perte de disponibilité.",
        "wrong": [
          "L'intégrité seulement, parce que les fichiers sont modifiés",
          "Aucun, parce qu'aucune donnée ne quitte le réseau",
          "La confidentialité seulement, parce que les fichiers chiffrés ne peuvent plus être lus"
        ]
      },
      "b0e41a25-affd-45dc-b2cf-0ee3ea8c4d40": {
        "q": "Une base de données affiche des soldes de comptes erronés, sans aucune panne. Quel objectif a échoué ?",
        "a": "L'intégrité : les données sont présentes et accessibles, mais indignes de confiance",
        "x": "Les sauvegardes restaurent la disponibilité ; seules des copies propres et vérifiées restaurent l'intégrité.",
        "wrong": [
          "La confidentialité : tenir l'information à l'écart des regards non autorisés",
          "L'authentification : la base de données n'a jamais vérifié qui a modifié les soldes",
          "L'imputabilité : personne n'a journalisé qui a modifié les soldes"
        ]
      },
      "d11ec4d3-c93f-4484-9bb7-6655ae313291": {
        "q": "Un DDoS met la boutique en ligne hors service pendant des soldes. Quel objectif ?",
        "a": "La disponibilité",
        "x": "À atténuer par l'absorption CDN, le nettoyage du trafic et la limitation de débit.",
        "wrong": [
          "La confidentialité",
          "L'intégrité",
          "L'authentification"
        ]
      },
      "494ee832-35b7-4cd2-81b2-9ea55a4de8cb": {
        "q": "Un attaquant écoute des connexions HTTP non chiffrées dans un café. Quel objectif ?",
        "a": "La confidentialité",
        "x": "HTTPS partout est la solution ; HSTS l'impose.",
        "wrong": [
          "La disponibilité",
          "L'intégrité",
          "La journalisation"
        ]
      },
      "967819fa-0625-435e-bf7c-217719a0d6fb": {
        "q": "RAID, clusters et générateurs protègent quel objectif de la triade CIA ?",
        "a": "La disponibilité",
        "x": "La redondance à chaque niveau : alimentation, réseau, systèmes, sites.",
        "wrong": [
          "La confidentialité",
          "L'intégrité",
          "L'authentification"
        ]
      },
      "44ebe6e7-cc53-4836-bd6a-29cc1f82d562": {
        "q": "Les sommes de contrôle et le contrôle de version protègent quel objectif ?",
        "a": "L'intégrité",
        "x": "Ils détectent les modifications non autorisées, pas les écoutes.",
        "wrong": [
          "La confidentialité",
          "La disponibilité",
          "L'autorisation"
        ]
      },
      "350a8b3a-6704-4662-84a2-11c5ec1f7105": {
        "q": "Authentification, autorisation, journalisation : dans quel ordre ?",
        "a": "Prouver l'identité, accorder les autorisations, journaliser les actions",
        "x": "Vous vous authentifiez au VPN, vous êtes autorisé sur le partage finance, et la journalisation enregistre l'accès.",
        "wrong": [
          "Accorder les autorisations, prouver l'identité, journaliser les actions",
          "Prouver l'identité, journaliser les actions, accorder les autorisations",
          "Journaliser les actions, prouver l'identité, accorder les autorisations"
        ]
      },
      "28930d6f-50d0-426e-8afe-14fa575424a4": {
        "q": "Que permet la partie journalisation de AAA ?",
        "a": "Les pistes d'audit, la facturation et la reconstruction forensique",
        "x": "Sans journalisation, vous ne pouvez pas prouver qui a fait quoi.",
        "wrong": [
          "Des connexions plus rapides, parce que les sessions peuvent être mises en cache et rejouées en sécurité",
          "Une application plus stricte des mots de passe",
          "Le chiffrement du trafic entre utilisateurs"
        ]
      },
      "fd20b892-c146-4663-8bd5-71dc663ae4fd": {
        "q": "Un badge ouvre la porte, mais le journal ne montre aucune entrée. Quelle partie de AAA a échoué ?",
        "a": "La journalisation : l'authentification et l'autorisation ont fonctionné, pas l'enregistrement",
        "x": "Les trous dans la journalisation aveuglent la réponse aux incidents.",
        "wrong": [
          "L'authentification : le badge n'a jamais prouvé qui le détenait",
          "L'autorisation : le badge était valide, mais la porte n'aurait pas dû s'ouvrir",
          "L'intégrité : les entrées du journal ont été modifiées après coup"
        ]
      },
      "02cc1d69-bd4c-4872-8ecd-96b9ac8638d1": {
        "q": "La confiance zéro face à l'ancien modèle du château et de ses douves ?",
        "a": "Aucune confiance implicite selon l'emplacement sur le réseau ; vérifier chaque demande en continu",
        "x": "Un portable compromis à l'intérieur du LAN ne bénéficie d'aucun passe-droit.",
        "wrong": [
          "Faire confiance aux appareils du LAN ; vérifier ceux à distance",
          "La confiance repose sur le seul emplacement sur le réseau",
          "La confiance zéro conserve le périmètre, mais le déplace du centre de données vers la périphérie du cloud"
        ]
      },
      "ef774826-b400-4d8d-8434-007a8638212e": {
        "q": "Qu'est-ce que la microsegmentation dans la confiance zéro ?",
        "a": "Diviser le réseau en minuscules zones isolées, chacune avec sa propre politique",
        "x": "Elle limite les déplacements latéraux : percer un segment n'ouvre pas les autres.",
        "wrong": [
          "Placer les invités sur un VLAN séparé",
          "Faire transiter le trafic plus vite par le cœur en supprimant les pare-feu internes",
          "Fusionner les sous-réseaux pour simplifier la politique"
        ]
      },
      "6455c1c3-d032-4660-a1ec-347e0d583891": {
        "q": "Que signifie la « validation continue » dans la confiance zéro ?",
        "a": "Revérifier l'identité, l'état de l'appareil et le contexte tout au long de la session",
        "x": "Un jeton de session volé ne devrait pas, à lui seul, accorder un accès durable.",
        "wrong": [
          "Authentifier une fois à la connexion, puis faire confiance à la session jusqu'à son expiration",
          "Réauthentifier les utilisateurs une fois par an",
          "Vérifier l'état de l'appareil seulement à l'inscription"
        ]
      },
      "ab3bf7a0-bcc2-408e-9993-90d20709ad64": {
        "q": "Moteur de politique, administrateur de politique, point d'application : qui fait quoi ?",
        "a": "Le moteur décide ; l'administrateur agit selon la décision ; le point d'application autorise ou bloque la connexion",
        "x": "Ce sont les composants logiques du NIST SP 800-207 : l'administrateur de politique configure le point d'application selon la décision du moteur de politique.",
        "wrong": [
          "C'est un seul composant aux trois noms",
          "Le point d'application décide ; le moteur applique la décision",
          "L'administrateur décide ; le moteur journalise la décision"
        ]
      },
      "295e7c82-d1ed-41c4-ab44-794b32a4dfd8": {
        "q": "Que change le principe « supposer la brèche » dans la conception ?",
        "a": "Vous construisez la détection, la segmentation et le moindre privilège comme si les attaquants étaient déjà à l'intérieur",
        "x": "Sauvegardes, surveillance et limites du rayon d'impact deviennent des mesures principales.",
        "wrong": [
          "La surveillance n'est plus nécessaire",
          "Le pare-feu périmétrique est supprimé",
          "Des mots de passe robustes et des pare-feu périmétriques deviennent les mesures principales"
        ]
      },
      "40f7b559-5219-48be-82ba-2e586d736339": {
        "q": "Pourquoi la confiance zéro exige-t-elle toujours une identité forte ?",
        "a": "L'identité devient le périmètre",
        "x": "Une identité faible fait s'effondrer tout le modèle.",
        "wrong": [
          "L'identité est facultative une fois les appareils approuvés",
          "L'emplacement sur le réseau accorde encore la confiance",
          "Les mots de passe seuls valent identité forte"
        ]
      },
      "22eb5460-491b-432d-8ea9-236b61bb032d": {
        "q": "Une rangée de poteaux en béton bloque l'entrée du hall. Que sont-ils ?",
        "a": "Des bornes anti-bélier contre les attaques de véhicules",
        "x": "Classées selon des normes d'impact ; elles font partie de la sécurité physique du périmètre.",
        "wrong": [
          "Des jardinières",
          "Des ralentisseurs qui freinent les véhicules à l'entrée",
          "Des mâts de drapeau"
        ]
      },
      "5eeabf9a-94ab-47e2-82a0-a7f48ecd3384": {
        "q": "Qu'est-ce qu'un sas de contrôle d'accès (mantrap) ?",
        "a": "Deux portes verrouillées l'une par rapport à l'autre : la seconde ne s'ouvre qu'après la fermeture de la première et votre authentification",
        "x": "Il déjoue le talonnage et l'entrée dans le sillage d'un autre.",
        "wrong": [
          "Une porte tournante qui admet une personne à la fois après le passage d'un badge",
          "Un tourniquet qui compte les entrées et les sorties du personnel",
          "Un bureau d'accueil gardé"
        ]
      },
      "a73e4b28-8585-4b5e-8e0e-4174c5998099": {
        "q": "Pourquoi une installation installerait-elle une pièce en cage de Faraday ?",
        "a": "Pour bloquer tous les signaux radio",
        "x": "Elle protège contre l'exfiltration sans fil et les écoutes.",
        "wrong": [
          "Pour amplifier la puissance du signal Wi-Fi",
          "Pour protéger l'équipement des surtensions",
          "Pour garder la pièce à température stable"
        ]
      },
      "a6cad03a-a8e4-4d9c-811f-7cbbec81a8ae": {
        "q": "Quelle attaque un câble antivol sur un portable empêche-t-il ?",
        "a": "Le vol opportuniste de l'appareil lui-même",
        "x": "Il n'arrête pas un voleur déterminé muni d'une pince coupante — combinez-le avec le chiffrement.",
        "wrong": [
          "Les attaques réseau à distance",
          "L'infection par un logiciel malveillant",
          "Le talonnage par quelqu'un qui suit le personnel dans le bureau"
        ]
      },
      "4e3744e9-aba9-4556-b0eb-ca1663a170d5": {
        "q": "Où placer les caméras de vidéosurveillance en premier ?",
        "a": "Aux entrées, aux sorties, dans les salles de serveurs et aux autres points de passage obligés",
        "x": "Couvrir les zones de grande valeur vaut mieux que couvrir uniformément les couloirs.",
        "wrong": [
          "Dans les parkings seulement",
          "Dans chaque couloir et chaque cage d'escalier, à intervalles réguliers dans tout le bâtiment",
          "Dans les salles de pause et les cuisines"
        ]
      },
      "767b6680-5823-443e-a8ab-dc6eaa30feda": {
        "q": "Les registres de visiteurs et les politiques d'accompagnement imposent quoi ?",
        "a": "L'imputabilité des non-employés présents dans les zones sécurisées",
        "x": "Savoir qui était où, et quand — et ne jamais laisser un visiteur sans accompagnement près des zones sensibles.",
        "wrong": [
          "Un enregistrement des visiteurs plus rapide",
          "L'accès au Wi-Fi invité",
          "Les limites d'occupation du bâtiment fixées par la réglementation incendie"
        ]
      },
      "0313a8e5-26ba-4714-9db6-d0b4878f66c7": {
        "q": "Empreinte digitale, iris, visage, voix : que sont-ils ?",
        "a": "Des facteurs d'authentification biométriques (quelque chose que vous êtes)",
        "x": "Ils authentifient l'identité ; ils ne remplacent pas l'autorisation.",
        "wrong": [
          "Des facteurs de connaissance (quelque chose que vous savez)",
          "Des facteurs de possession (quelque chose que vous avez), stockés sur l'appareil",
          "Des facteurs de lieu (un endroit où vous êtes)"
        ]
      },
      "e82043b7-bdc8-499e-92d7-aab6a33e6928": {
        "q": "FAR et FRR en biométrie ?",
        "a": "Le taux de fausse acceptation (False Acceptance Rate) et le taux de faux rejet (False Rejection Rate)",
        "x": "Abaisser l'un fait monter l'autre ; réglez selon le risque.",
        "wrong": [
          "Le FAR compte les rejets ; le FRR compte les acceptations",
          "Deux mesures de la vitesse de la correspondance",
          "Deux mesures du coût par inscription"
        ]
      },
      "90a6b657-15c1-4da9-8121-d7a8e7240af5": {
        "q": "Qu'est-ce que le CER (taux d'erreur croisé) ?",
        "a": "Le point où le FAR égale le FRR",
        "x": "Servez-vous-en pour comparer objectivement les systèmes biométriques.",
        "wrong": [
          "Le point où le FAR est le plus bas",
          "Le taux auquel l'inscription échoue",
          "La moyenne du FAR et du FRR"
        ]
      },
      "756e94fa-9f4b-4de8-a461-121a3897e41e": {
        "q": "Pourquoi ne pouvez-vous pas révoquer une empreinte digitale compromise ?",
        "a": "La biométrie est permanente : vous ne pouvez pas émettre une nouvelle empreinte digitale",
        "x": "Utilisez la biométrie pour le confort, et associez-lui un facteur révocable pour la haute sécurité.",
        "wrong": [
          "Vous le pouvez : un nouveau gabarit d'empreinte est émis, comme un nouveau mot de passe",
          "Les empreintes digitales changent tous les quelques années",
          "Vous pouvez la révoquer en réinscrivant le même doigt"
        ]
      },
      "b4351fec-2e29-4619-9d93-fc894a565d74": {
        "q": "Carte à puce ou jeton matériel : que prouvent-ils ?",
        "a": "La possession : quelque chose que vous avez",
        "x": "Combinez-les avec un code PIN (connaissance) pour un vrai multifacteur.",
        "wrong": [
          "La connaissance : quelque chose que vous savez",
          "L'inhérence : quelque chose que vous êtes",
          "Le lieu : un endroit où vous êtes"
        ]
      },
      "139970a6-8180-4c57-aa9b-e2ce7e83a722": {
        "q": "Qu'est-ce que la défense en profondeur ?",
        "a": "Des mesures en couches, si bien qu'une seule défaillance ne signifie pas une brèche",
        "x": "Si l'hameçonnage déjoue la formation, le MFA et l'EDR se dressent encore en travers du chemin.",
        "wrong": [
          "Un seul pare-feu périmétrique robuste",
          "Des règles de mot de passe plus complexes",
          "Appliquer les correctifs plus vite que les attaquants ne peuvent exploiter les nouvelles vulnérabilités"
        ]
      },
      "71ae54f5-b68d-47f3-be06-c0c06c944080": {
        "q": "Qu'est-ce que la séparation des tâches ?",
        "a": "Répartir les tâches critiques pour qu'aucune personne seule ne puisse accomplir une fraude",
        "x": "La personne qui approuve les paiements ne peut pas aussi les émettre.",
        "wrong": [
          "Faire tourner le personnel sur les tâches critiques",
          "Un seul administrateur de confiance pour tous les systèmes",
          "Partager un compte administrateur entre deux personnes pour qu'elles se surveillent mutuellement"
        ]
      },
      "1284077a-60fa-4e87-87a8-bd6acfdd400c": {
        "q": "Qu'est-ce que le refus implicite dans le contrôle d'accès ?",
        "a": "La position par défaut : refuser tout ce qui n'est pas explicitement autorisé",
        "x": "Le réglage sûr par défaut derrière les listes d'autorisation et les règles de pare-feu.",
        "wrong": [
          "Tout autoriser sauf ce qui est explicitement refusé",
          "Refuser chaque demande, y compris celles qu'une règle explicite autorise",
          "Demander à l'utilisateur de décider à chaque fois"
        ]
      },
      "f71356a2-4347-43fb-ad99-12fb5e04583d": {
        "q": "Pourquoi imposer la rotation des postes ?",
        "a": "Elle expose la fraude et supprime les points uniques de connaissance",
        "x": "Quelqu'un qui couvre un rôle peut repérer ce que le titulaire habituel cachait.",
        "wrong": [
          "Pour couvrir les congés du personnel",
          "Pour réduire les coûts de formation",
          "Pour garder les employés motivés en leur donnant un travail varié"
        ]
      },
      "90a0aab3-c77e-4748-8f7d-8f3950c85297": {
        "q": "Pourquoi exiger des congés obligatoires ?",
        "a": "Une fraude qui exige une couverture constante s'effondre quand la personne est absente",
        "x": "Une mesure antifraude classique dans les rôles financiers.",
        "wrong": [
          "Pour empêcher le personnel d'accumuler de gros soldes de congés que l'entreprise doit payer",
          "Pour améliorer le moral du personnel",
          "Parce que le droit du travail l'exige"
        ]
      },
      "b97f95b8-858b-42c0-9cdf-502a03ea2c56": {
        "q": "Qu'est-ce que le double contrôle (règle des deux personnes) ?",
        "a": "Deux personnes autorisées requises pour accomplir une action sensible",
        "x": "Utilisé pour les cérémonies de clés, les combinaisons de coffres et les gros transferts.",
        "wrong": [
          "Deux mots de passe requis pour un seul compte, tapés par la même personne",
          "Deux pare-feu en série",
          "Deux copies de sauvegarde des données"
        ]
      },
      "2025e4d5-295f-40dd-91eb-f63589e64ab8": {
        "q": "Le « besoin d'en connaître » limite quoi ?",
        "a": "L'accès à l'information : seulement ceux qui en ont besoin pour leur rôle",
        "x": "Classification plus besoin d'en connaître égale moindre privilège pour les données.",
        "wrong": [
          "La bande passante réseau par utilisateur",
          "Les heures de la journée auxquelles chaque rôle peut se connecter",
          "Les réunions auxquelles le personnel peut participer"
        ]
      },
      "4bde62c9-78d8-4805-aff3-42d09e42802d": {
        "q": "Une politique dit que les écrans se verrouillent après 5 minutes d'inactivité. De quel type de mesure s'agit-il ?",
        "a": "Une mesure technique préventive contre l'accès sans surveillance",
        "x": "Elle empêche quelqu'un d'utiliser une session laissée sans surveillance ; badges, règles du bureau propre et chiffrement de disque ajoutent d'autres couches.",
        "wrong": [
          "Une mesure détective qui enregistre les sessions inactives",
          "Une mesure physique appliquée par le personnel des installations",
          "Une mesure corrective qui restaure les sessions après leur verrouillage"
        ]
      }
    }
  },
  "cy-soc": {
    "title": "Fondamentaux de l'analyste SOC",
    "summary": "Triage, journaux, alertes et analyse du hameçonnage (phishing).",
    "cards": {
      "6bed075b-f47a-4585-b2e4-8ea9b898fd6c": {
        "q": "Que fait généralement le SOC Tier 1 ?",
        "a": "Le triage des alertes : valider, enrichir, escalader",
        "x": "Le Tier 2 enquête plus en profondeur ; le Tier 3 chasse les menaces et gère les incidents majeurs.",
        "wrong": [
          "Écrire et ajuster les règles de corrélation du SIEM pour les nouvelles menaces",
          "Faire de la rétro-ingénierie sur des échantillons de logiciels malveillants",
          "Mener les chasses aux menaces et les incidents majeurs"
        ]
      },
      "8a7071b3-ce78-422f-9325-268aa92640b8": {
        "q": "L'Event ID Windows 4625 signifie…",
        "a": "Un échec d'ouverture de session",
        "x": "4624 = ouverture de session réussie ; 4672 = privilèges spéciaux attribués.",
        "wrong": [
          "Une ouverture de session réussie",
          "Un nouveau service a été installé",
          "Un compte a été verrouillé"
        ]
      },
      "4f64c37b-a6c0-4d14-9ac8-e9ead5f6a7c1": {
        "q": "L'Event ID Windows 4624 signifie…",
        "a": "Une ouverture de session réussie",
        "x": "Le type d'ouverture de session 10 est RemoteInteractive (RDP).",
        "wrong": [
          "Un échec d'ouverture de session",
          "Un compte a été verrouillé",
          "Un compte d'utilisateur a été créé"
        ]
      },
      "bd80d88d-6c30-4acc-a908-02cee6dae6fa": {
        "q": "L'Event ID Windows 1102 signifie…",
        "a": "Le journal d'audit de sécurité a été effacé",
        "x": "Un indicateur fort d'anti-forensique.",
        "wrong": [
          "Un utilisateur a fermé sa session",
          "Un service a été démarré",
          "La stratégie d'audit a été modifiée pour ne plus journaliser les échecs"
        ]
      },
      "0e6c572e-b27d-4313-b5e5-9c50c35f9201": {
        "q": "L'Event ID Windows 4720 signifie…",
        "a": "Un compte d'utilisateur a été créé",
        "x": "Les comptes inattendus sont un indicateur de persistance.",
        "wrong": [
          "Le mot de passe d'un utilisateur a été réinitialisé",
          "Un membre a été ajouté à un groupe de sécurité",
          "Un compte d'utilisateur a été désactivé"
        ]
      },
      "f0418122-e8a2-4ea1-9c4e-7195b61b3abd": {
        "q": "Quel champ d'en-tête d'e-mail montre le chemin parcouru par un message ?",
        "a": "Received",
        "x": "Lisez les en-têtes Received de bas en haut.",
        "wrong": [
          "Subject",
          "Reply-To",
          "X-Mailer"
        ]
      },
      "0432b9aa-0786-4fa6-bc7f-9578ca3f3aea": {
        "q": "Que font SPF, DKIM et DMARC ?",
        "a": "Ils authentifient les expéditeurs d'e-mails et définissent une politique en cas d'échec",
        "x": "SPF = serveurs autorisés ; DKIM = signature ; DMARC = alignement et politique.",
        "wrong": [
          "Ils chiffrent les e-mails entre serveurs de messagerie pour qu'ils ne puissent pas être lus en transit",
          "Ils filtrent le spam en notant les mots-clés",
          "Ils analysent les pièces jointes à la recherche de logiciels malveillants connus"
        ]
      },
      "246c5edc-3c10-43a2-9dd7-7fd7be703eef": {
        "q": "Votre SOC reçoit 10 000 alertes par jour et les analystes commencent à les ignorer. Comment appelle-t-on cela, et quelle est la solution ?",
        "a": "La fatigue des alertes — submergés par des alertes bruyantes, les analystes manquent les vraies ; la solution : ajuster les détections, supprimer le connu-bon et automatiser l'enrichissement",
        "x": "Ajustez les détections, supprimez le connu-bon, automatisez l'enrichissement.",
        "wrong": [
          "Le SIEM qui abandonne silencieusement des événements une fois sa limite de licence dépassée — quand la file se remplit, les alertes les plus anciennes disparaissent avant qu'un analyste les voie",
          "Des analystes qui enchaînent trop de gardes de nuit",
          "Le stockage des journaux qui se remplit et perd les anciennes alertes"
        ]
      },
      "877dbfe8-037a-4413-912b-8d1ffdd788d4": {
        "q": "Qu'est-ce que Sysmon ?",
        "a": "Un outil Microsoft gratuit qui journalise en détail les événements de processus, de réseau et de fichiers",
        "x": "Event ID 1 = création de processus avec la ligne de commande complète.",
        "wrong": [
          "Un expéditeur de journaux qui envoie les événements Windows tels quels à un SIEM",
          "Un gestionnaire de tâches intégré pour les processus en cours",
          "Un outil de capture de paquets pour les hôtes Windows"
        ]
      },
      "c7e47ad2-efb6-4772-aa80-0117f98db43c": {
        "q": "Qu'est-ce qu'un bac à sable (sandbox) en analyse de logiciels malveillants ?",
        "a": "Un environnement isolé pour exécuter en sécurité des fichiers suspects",
        "x": "Observez le comportement : fichiers déposés, clés de registre, appels réseau.",
        "wrong": [
          "Un partage réseau où les analystes conservent des copies d'échantillons pour les examiner plus tard",
          "Une copie des données de production pour les tests",
          "Un système leurre qui attire les attaquants"
        ]
      },
      "9d9d7c50-7cf0-4e53-a244-88a260a1a2e8": {
        "q": "Que vous apprend une recherche d'empreinte de fichier (par ex. VirusTotal) ?",
        "a": "Si ce fichier exact est connu comme malveillant",
        "x": "Un seul octet modifié change l'empreinte, donc son absence prouve peu de chose.",
        "wrong": [
          "Qui a écrit le fichier et quand il a été compilé",
          "Si une variante quelconque de la famille de logiciels malveillants est présente",
          "Que le fichier est sûr si aucun moteur ne le signale"
        ]
      },
      "55df50f5-609a-41ef-9840-4deea50168fd": {
        "q": "Que signifie « vrai positif » pour une alerte ?",
        "a": "L'alerte s'est déclenchée et l'activité était malveillante",
        "x": "Suivez les taux TP/FP pour mesurer la qualité des détections.",
        "wrong": [
          "L'alerte s'est déclenchée, mais l'enquête a montré que l'activité était bénigne",
          "Une vraie attaque a eu lieu et aucune alerte ne s'est déclenchée",
          "Une alerte de test générée pendant un exercice"
        ]
      },
      "309193ef-a5ae-4491-9e40-8119a8f85ade": {
        "q": "Un serveur exécute Telnet, FTP et une ancienne version de SMB. Quelle est la PREMIÈRE étape de durcissement ?",
        "a": "Désactiver les services inutiles et fermer les ports inutilisés",
        "x": "Réduisez la surface d'attaque avant d'appliquer les correctifs : si rien n'écoute, rien ne peut être exploité.",
        "wrong": [
          "Placer un nouveau pare-feu devant le serveur",
          "Changer le mot de passe de chaque compte du serveur",
          "Activer la journalisation détaillée sur le serveur et laisser les services tourner"
        ]
      },
      "8484c817-c151-4b08-9b5b-5be560cfdf62": {
        "q": "Qu'est-ce que le durcissement d'un OS ?",
        "a": "Sécuriser un OS en supprimant les valeurs par défaut, en fermant les ports et en appliquant des références de base",
        "x": "Utilisez les CIS Benchmarks ou les STIG comme modèle de départ.",
        "wrong": [
          "Installer un antivirus sur l'hôte",
          "Chiffrer le disque système",
          "Sauvegarder régulièrement l'hôte pour pouvoir le reconstruire après une attaque"
        ]
      },
      "0ed8b84d-c488-4f05-a414-8680d34c3787": {
        "q": "BitLocker, FileVault, LUKS — qu'ont-ils en commun ?",
        "a": "Le chiffrement intégral du disque pour Windows, macOS et Linux",
        "x": "Protège les données au repos si l'appareil est perdu ou volé.",
        "wrong": [
          "Des pare-feu hôtes pour chaque système d'exploitation",
          "Des clients VPN intégrés à chaque système d'exploitation",
          "Des analyseurs de logiciels malveillants intégrés à Windows, macOS et Linux"
        ]
      },
      "ec892784-1891-4c09-a06c-c3c0d3bfc8e5": {
        "q": "EDR contre antivirus traditionnel : quelle est la différence clé ?",
        "a": "L'EDR enregistre le comportement et permet la réponse ; l'antivirus correspond surtout à des signatures",
        "x": "L'antivirus demande « est-ce connu comme mauvais ? » ; l'EDR demande « que vient de faire ce processus ? »",
        "wrong": [
          "L'antivirus enregistre le comportement et répond ; l'EDR correspond à des signatures",
          "L'EDR fonctionne sans aucun agent sur le point de terminaison",
          "Ils ne diffèrent que par le coût de licence"
        ]
      },
      "f76f6aaf-baaf-4e23-b3a1-3578ed1713d7": {
        "q": "Pourquoi Security+ préfère-t-il les listes d'autorisation d'applications aux listes de blocage ?",
        "a": "Refus par défaut : seul le logiciel approuvé s'exécute, ce qui bloque les logiciels malveillants inconnus",
        "x": "La liste de blocage court après une liste infinie de nuisances.",
        "wrong": [
          "C'est moins cher à acheter et à exploiter que tout produit de liste de blocage ou antivirus",
          "Les utilisateurs le trouvent moins restrictif",
          "Il n'a jamais besoin de mise à jour une fois déployé"
        ]
      },
      "a337d96b-f423-47b6-b641-6eade497f34c": {
        "q": "Quel est le rôle d'un pare-feu hôte par rapport à un pare-feu réseau ?",
        "a": "Il contrôle le trafic sur cette seule machine, même hors du réseau d'entreprise",
        "x": "Windows Defender Firewall with Advanced Security est l'exemple courant.",
        "wrong": [
          "Il remplace l'antivirus sur le point de terminaison",
          "Il chiffre tout le trafic sortant de la machine, même sur les réseaux non fiables",
          "Il filtre le trafic de tout le sous-réseau"
        ]
      },
      "28902ff5-80b4-48b0-a6c0-d3e0ccaa2d14": {
        "q": "Un PC kiosque doit démarrer sur la même image propre à chaque redémarrage. Quelle mesure ?",
        "a": "Une image de référence restaurée au redémarrage ou protégée en écriture",
        "x": "Empêche la persistance de tout changement, malveillant ou accidentel.",
        "wrong": [
          "Des mots de passe d'administrateur local plus forts sur le kiosque",
          "Le chiffrement intégral du disque du kiosque",
          "La liste d'autorisation d'applications à elle seule"
        ]
      },
      "8ad49f06-8ac2-45b4-8745-543116066571": {
        "q": "Le Patch Tuesday est mensuel, mais une RCE critique activement exploitée est publiée deux jours plus tard. Que faire ?",
        "a": "Appliquer un correctif d'urgence hors cycle, selon la politique de gestion des correctifs",
        "x": "Le Patch Tuesday de Microsoft tombe le deuxième mardi de chaque mois. La criticité et l'exploitation active priment sur le rythme normal.",
        "wrong": [
          "Attendre le Patch Tuesday du mois prochain et appliquer le correctif à ce moment-là",
          "Déconnecter les serveurs touchés d'Internet jusqu'au cycle du mois prochain",
          "Réinstaller le système d'exploitation sur les hôtes touchés"
        ]
      },
      "21c5a4dd-f02e-46af-8867-65e5a373e700": {
        "q": "Que signifie « référence de sécurité » (secure baseline) en durcissement ?",
        "a": "Une configuration approuvée et verrouillée à laquelle chaque système est comparé",
        "x": "Tout écart par rapport à la référence déclenche une remédiation.",
        "wrong": [
          "La configuration d'usine par défaut du fournisseur",
          "La version la plus récente du système d'exploitation avec les paramètres par défaut",
          "Une sauvegarde chiffrée d'un système connu comme sain"
        ]
      },
      "4877e970-4f4c-4e5f-92bd-f8266c0811ed": {
        "q": "Pourquoi désactiver Autorun/AutoPlay sur les hôtes Windows ?",
        "a": "Les logiciels malveillants sur USB s'exécuteraient sinon dès l'insertion",
        "x": "Un vecteur d'accès initial classique ; désactivez-le via GPO.",
        "wrong": [
          "Cela ralentit les temps de démarrage et d'ouverture de session",
          "Cela consomme trop de mémoire sur les anciens hôtes et ralentit les ouvertures de session",
          "Cela entre en conflit avec les pilotes d'imprimante"
        ]
      },
      "2406bf5d-a1f0-484f-b2c2-996a192bbf29": {
        "q": "À quoi sert une CMDB dans les opérations de sécurité ?",
        "a": "Un inventaire unique des actifs, de leurs propriétaires et de leurs configurations",
        "x": "Vous ne pouvez ni protéger ni corriger ce dont vous ignorez l'existence.",
        "wrong": [
          "Un coffre pour stocker et faire tourner les mots de passe des comptes de service",
          "Un outil qui bloque les logiciels malveillants sur les points de terminaison",
          "Un système qui chiffre les sauvegardes"
        ]
      },
      "9898206f-4478-4390-9502-83fdd771e9da": {
        "q": "Pourquoi étiqueter les actifs (par ex. « crown-jewel », « pci-scope ») ?",
        "a": "Pour que les mesures, la surveillance et la priorité des incidents suivent la valeur de l'actif",
        "x": "L'étiquetage pilote la classification des données et les règles de manipulation.",
        "wrong": [
          "Pour suivre des biens physiques comme les bureaux et les chaises pour l'équipe des installations",
          "Pour documenter les actifs en vue des demandes d'assurance",
          "Pour ralentir les attaquants qui scannent le réseau"
        ]
      },
      "5c8d0c18-08d1-4ea9-bab6-caa5b0a04300": {
        "q": "Des données sont étiquetées Public, Internal, Confidential. De quoi s'agit-il ?",
        "a": "D'une classification des données qui pilote les exigences de manipulation et de protection",
        "x": "La classification décide des règles de chiffrement, de partage et de rétention.",
        "wrong": [
          "D'un schéma de niveaux de sauvegarde",
          "D'une politique de nommage des zones du pare-feu",
          "D'un calendrier de rétention indiquant combien de temps chaque type de document est conservé"
        ]
      },
      "0a944bab-7d78-4504-bef7-59193e3432ed": {
        "q": "Un disque mis hors service contenait des PII de clients. Comment doit-il être éliminé ?",
        "a": "Assaini (purgé ou détruit) selon NIST SP 800-88",
        "x": "Clear, Purge ou Destroy selon le support et sa sensibilité ; une suppression ou un formatage rapide ne suffit pas pour des PII.",
        "wrong": [
          "Formaté rapidement une fois, puis revendu",
          "Supprimé fichier par fichier, puis donné",
          "Conservé indéfiniment dans une armoire verrouillée au cas où on en aurait besoin"
        ]
      },
      "a8609052-5cfb-482d-8a71-d6548dcef040": {
        "q": "Quelle est la différence entre l'effacement et la démagnétisation ?",
        "a": "L'effacement écrase les données ; la démagnétisation brouille les supports magnétiques avec des aimants",
        "x": "La démagnétisation ruine les HDD et les bandes, mais ne fait rien aux SSD ni à la mémoire flash.",
        "wrong": [
          "C'est le même processus sous des noms différents",
          "L'effacement est physique ; la démagnétisation est logicielle",
          "La démagnétisation chiffre les données pour qu'elles puissent être récupérées plus tard"
        ]
      },
      "a4726dbf-3488-4973-94b0-5f0b040ed296": {
        "q": "Pourquoi l'inventaire des actifs compte-t-il pour la gestion des vulnérabilités ?",
        "a": "Vous ne pouvez scanner et corriger que les actifs dont vous connaissez l'existence",
        "x": "Les actifs inconnus sont des actifs non corrigés.",
        "wrong": [
          "Il sert surtout à réussir les audits, pas à trouver les vulnérabilités",
          "Il libère de l'espace disque sur le scanner",
          "Il accélère les scans sur le Wi-Fi"
        ]
      },
      "59c3e434-d906-4a75-abc5-788c9b041720": {
        "q": "Que vérifie le NAC avant de laisser un appareil entrer sur le réseau ?",
        "a": "L'identité et l'état de santé : correctifs appliqués, antivirus à jour, configuration conforme",
        "x": "Les appareils non conformes sont mis en quarantaine ou remédiés.",
        "wrong": [
          "Le poste et le service de l'utilisateur, lus dans le système RH",
          "La date d'achat et la garantie de l'appareil",
          "L'heure à laquelle l'appareil se connecte"
        ]
      },
      "b25a15cd-90dd-42e8-bad9-755bf546c7c9": {
        "q": "802.1X en une phrase ?",
        "a": "Authentification basée sur le port : un appareil doit s'authentifier avant que le port du commutateur s'ouvre",
        "x": "Utilise EAP, généralement avec RADIUS, en filaire et en sans-fil WPA2/3-Enterprise.",
        "wrong": [
          "Un mot de passe Wi-Fi partagé pour tout le bureau",
          "Un serveur RADIUS qui stocke tous les mots de passe réseau",
          "Un algorithme de chiffrement pour les ports de commutateur"
        ]
      },
      "384a02b4-07e2-4d68-8173-8f8e5420710b": {
        "q": "NAC avec agent contre NAC sans agent ?",
        "a": "Un agent installé rapporte un état de santé détaillé ; le sans-agent sonde avec moins de détails",
        "x": "Le sans-agent convient au BYOD et à l'IoT qui ne peuvent pas exécuter d'agent.",
        "wrong": [
          "Les agents sont toujours meilleurs, car ils n'ont jamais besoin de mise à jour une fois installés",
          "Le sans-agent fonctionne sans aucune connexion réseau",
          "Le sans-agent voit plus de détails qu'un agent installé"
        ]
      },
      "b5271dbd-63fe-45ef-825a-ec7adec9a7bc": {
        "q": "NAC pré-admission contre post-admission ?",
        "a": "Vérifier avant l'accès contre surveiller en continu après l'octroi de l'accès",
        "x": "La post-admission repère un appareil sain qui devient ensuite compromis.",
        "wrong": [
          "La pré-admission ne vérifie que les invités ; le personnel y échappe",
          "La post-admission n'a besoin ni d'agent ni de surveillance",
          "Les vérifications de post-admission ont lieu en premier, avant l'octroi de l'accès"
        ]
      },
      "42b20850-914a-4a93-b5a3-be7628adbb46": {
        "q": "DLP sur le point de terminaison contre DLP réseau : quelle est la différence ?",
        "a": "Le DLP sur le point de terminaison surveille l'appareil ; le DLP réseau inspecte le trafic sortant",
        "x": "Le DLP cloud (CASB) couvre le SaaS. Superposez-les.",
        "wrong": [
          "Le DLP sur le point de terminaison est moins cher, donc le DLP réseau devient inutile une fois déployé",
          "Le DLP réseau est plus rapide, donc le DLP sur le point de terminaison est inutile",
          "Ils entrent en conflit et ne peuvent pas fonctionner ensemble"
        ]
      },
      "057a141a-f27a-4c87-a601-7f269b61f28d": {
        "q": "Un ingénieur envoie par e-mail 500 numéros de sécurité sociale (SSN) à une adresse personnelle. Quelle mesure devrait l'intercepter ?",
        "a": "Un DLP avec des motifs PII sur les e-mails sortants",
        "x": "Ajustez les motifs pour ne pas bloquer le travail légitime.",
        "wrong": [
          "L'antivirus du serveur de messagerie",
          "Le système d'archivage des e-mails",
          "Le chiffrement intégral du disque du portable de l'ingénieur"
        ]
      },
      "d23aabd4-e4b8-4455-9a44-c6fbfd8d2be3": {
        "q": "Que bloque le filtrage DNS ?",
        "a": "La résolution des domaines connus comme malveillants : hameçonnage, C2, livraison de logiciels malveillants",
        "x": "Il arrête la connexion avant qu'elle commence, pour n'importe quel protocole.",
        "wrong": [
          "Les spams et e-mails d'hameçonnage, avant leur livraison dans les boîtes de réception des utilisateurs",
          "Les sites web lents qui gaspillent la bande passante",
          "Les publicités pop-up dans les navigateurs"
        ]
      },
      "564d2b09-1f0b-4666-b3c1-215e966266a4": {
        "q": "Pourquoi filtrer le DNS plutôt que seulement les URL web ?",
        "a": "Le DNS couvre tous les protocoles et toutes les applications",
        "x": "Un logiciel malveillant utilisant son propre résolveur (DoH) est le contournement à surveiller.",
        "wrong": [
          "Le filtrage DNS est moins cher que le filtrage d'URL",
          "Les URL ne peuvent pas être filtrées en HTTPS",
          "Les navigateurs n'utilisent pas le DNS pour le trafic web"
        ]
      },
      "13d905f5-d32e-4501-828d-8f180f4f9855": {
        "q": "Un filtre web bloque les catégories « gambling » et « adult ». Sur quoi filtre-t-il ?",
        "a": "Sur la catégorie d'URL/contenu définie par la politique",
        "x": "Aussi utilisé pour contrôler la bande passante et la responsabilité.",
        "wrong": [
          "L'adresse IP de destination",
          "L'empreinte de chaque fichier téléchargé",
          "La taille de chaque paquet"
        ]
      },
      "4485a66d-9f44-47b6-87d9-a64009a0a066": {
        "q": "Que signifie JML dans le cycle de vie des identités ?",
        "a": "Joiner, Mover, Leaver : provisionner, ajuster et déprovisionner les accès au fil des changements de rôle",
        "x": "Automatisez-le depuis le système RH pour éliminer les comptes orphelins.",
        "wrong": [
          "Join, Manage, Lock : trois étapes de la sécurité des comptes",
          "Java Management Layer : un référentiel pour les services d'annuaire",
          "Joiner, Member, Leaver : provisionner, grouper, retirer"
        ]
      },
      "a5b819cc-bb6f-41f9-8818-733a7b416476": {
        "q": "Un employé est licencié le vendredi à 17 h. Quand l'accès doit-il être révoqué ?",
        "a": "Immédiatement au moment du licenciement, de façon automatisée depuis les RH",
        "x": "Les comptes orphelins sont un vecteur majeur de menace interne.",
        "wrong": [
          "Le lundi matin, quand l'informatique est de retour",
          "Après 30 jours, une fois la passation et le transfert de connaissances terminés",
          "Jamais ; gardez-le ouvert pour l'analyse forensique"
        ]
      },
      "71cbcecb-74ec-475d-bb68-8fefa795e21f": {
        "q": "Classez par résistance au hameçonnage : codes SMS, application d'authentification, clé matérielle",
        "a": "Clé matérielle > application d'authentification > SMS",
        "x": "Le SMS tombe face à l'échange de SIM ; le push seul souffre de la fatigue MFA.",
        "wrong": [
          "SMS > application d'authentification > clé matérielle",
          "Les trois résistent également au hameçonnage",
          "Application d'authentification > clé matérielle > SMS"
        ]
      },
      "230dbd4a-58b2-4634-aa1d-49ca33af5dee": {
        "q": "Qu'apporte le SSO à l'équipe de sécurité, au-delà du confort ?",
        "a": "Un seul endroit pour imposer le MFA, la politique de connexion et le déprovisionnement",
        "x": "Mais il devient un point de défaillance unique — durcissez l'IdP.",
        "wrong": [
          "Des connexions réseau plus rapides, car les sessions sont mises en cache en périphérie",
          "Des coûts de licence réduits pour chaque application",
          "Il supprime entièrement les mots de passe"
        ]
      },
      "c27f794b-ea9f-4b48-98d5-7a49cef6ced2": {
        "q": "SAML contre OIDC, en une ligne chacun ?",
        "a": "SAML : SSO basé sur XML pour les applications d'entreprise ; OIDC : SSO moderne JSON/REST sur OAuth2",
        "x": "Les deux permettent à un fournisseur d'identité de se porter garant pour vous auprès de nombreuses applications.",
        "wrong": [
          "SAML : SSO JSON/REST sur OAuth2 ; OIDC : SSO d'entreprise basé sur XML",
          "SAML sert aux connexions Wi-Fi ; OIDC aux VPN",
          "OIDC sert au chiffrement de disque ; SAML aux connexions web"
        ]
      },
      "a6344015-81e2-44c8-80d6-d7821ea8204f": {
        "q": "Qu'est-ce que la gestion des accès privilégiés (PAM) ?",
        "a": "Mettre en coffre, faire tourner et émettre juste-à-temps les identifiants d'administrateur",
        "x": "Pas de mots de passe d'administrateur de domaine permanents ; l'accès s'emprunte par session.",
        "wrong": [
          "Donner les droits d'administrateur à chaque employé informatique",
          "Un gestionnaire de mots de passe pour les connexions personnelles",
          "Désactiver définitivement tous les comptes d'administrateur"
        ]
      },
      "789dae1f-b77c-4c66-9bc9-f44fca4545ce": {
        "q": "Pourquoi mener des revues d'accès périodiques (recertification) ?",
        "a": "Pour retirer les permissions accumulées et inutiles",
        "x": "Les managers attestent que l'accès de leur équipe est toujours requis.",
        "wrong": [
          "Pour annuler les licences logicielles inutilisées",
          "Pour satisfaire une exigence de connexion au Wi-Fi d'entreprise",
          "Pour accélérer les connexions des utilisateurs"
        ]
      },
      "0a435910-95f1-4bdb-a73c-1eaefbf5e50f": {
        "q": "Le mot de passe d'un compte de service n'a pas changé depuis 4 ans. Quel est le risque ?",
        "a": "Des identifiants durables et rarement surveillés sont une persistance idéale pour un attaquant",
        "x": "Faites tourner, mettez en coffre et limitez les comptes de service au moindre privilège.",
        "wrong": [
          "Il expirera bientôt et cassera le service",
          "Son âge prouve que le mot de passe est fort",
          "Il n'y a aucun risque si personne ne se connecte avec"
        ]
      },
      "4c69a106-a8fd-4b5b-8a41-7bbfceddb46d": {
        "q": "Qu'est-ce que l'accès administrateur juste-à-temps (JIT) ?",
        "a": "Des droits élevés accordés pour une fenêtre limitée, puis révoqués automatiquement",
        "x": "Il supprime le privilège permanent sans ralentir le vrai travail.",
        "wrong": [
          "Des droits d'administrateur permanents pour le personnel d'astreinte",
          "Des droits d'administrateur accordés le week-end seulement",
          "Un mot de passe d'administrateur partagé, emprunté par e-mail quand on en a besoin"
        ]
      },
      "6440539b-5b45-40ff-9092-84561647dc37": {
        "q": "Un audit trouve 40 comptes activés d'anciens employés. Quelle est la PREMIÈRE correction ?",
        "a": "Les désactiver maintenant",
        "x": "Une défaillance de processus, pas seulement une tâche de nettoyage.",
        "wrong": [
          "Supprimer les journaux d'audit qui les listent",
          "Écrire aux anciens employés pour confirmer",
          "Les laisser jusqu'à la prochaine revue trimestrielle"
        ]
      }
    }
  },
  "cy-threat-actors": {
    "title": "Acteurs de la menace et vecteurs d'attaque",
    "summary": "Qui attaque, pourquoi, et l'ingénierie sociale qu'ils utilisent.",
    "cards": {
      "2f35a56f-597e-4207-a1a4-623e7904c6c3": {
        "q": "APT contre attaquant opportuniste : quelle est la différence ?",
        "a": "Les APT sont dotées de ressources, patientes et ciblées ; les acteurs opportunistes ratissent large",
        "x": "Les APT restent des mois à poursuivre des objectifs précis ; les acteurs opportunistes diffusent largement rançongiciels et hameçonnage.",
        "wrong": [
          "Les APT agissent le plus vite ; les acteurs opportunistes sont lents et patients",
          "Les acteurs opportunistes ne réussissent jamais",
          "Les acteurs opportunistes étudient chaque cible pendant des mois"
        ]
      },
      "5c9b5bd7-6036-43af-99ed-255ef6698915": {
        "q": "Qu'est-ce qui motive les acteurs étatiques ?",
        "a": "L'espionnage, le sabotage et l'avantage géopolitique",
        "x": "Ils disposent des ressources les plus profondes et des temps de présence les plus longs.",
        "wrong": [
          "Un profit financier rapide",
          "Se bâtir une réputation en ligne auprès des autres pirates",
          "Tester des outils en vue d'une vente ultérieure"
        ]
      },
      "9690ce0c-11b3-480c-8a77-3b69d7aa2465": {
        "q": "Qu'est-ce qui motive les hacktivistes ?",
        "a": "Des causes politiques ou sociales — la publicité plutôt que le profit",
        "x": "Les défigurations de sites et les DDoS sont leurs tactiques bruyantes typiques.",
        "wrong": [
          "Voler des données de cartes pour les revendre",
          "L'espionnage d'entreprise pour le compte d'un concurrent payant",
          "Des rançons en cryptomonnaie"
        ]
      },
      "84047835-ebf7-42ae-a32e-325d844e7562": {
        "q": "Nommez les trois types de menace interne.",
        "a": "Insiders malveillants, négligents et compromis",
        "x": "Les insiders négligents qui cliquent sur l'hameçonnage causent autant de dégâts que les malveillants.",
        "wrong": [
          "Insiders administrateur, utilisateur et invité",
          "Insiders rouge, bleu et violet",
          "Insiders internes, externes et partenaires, selon leur lieu de travail"
        ]
      },
      "08c11594-d89f-4cf3-b84a-80b37bc12ca0": {
        "q": "Qu'est-ce qui motive la cybercriminalité organisée ?",
        "a": "Le gain financier direct : rançongiciels, fraude, vol",
        "x": "Ils exploitent le rançongiciel en tant que service comme une entreprise.",
        "wrong": [
          "La protestation politique",
          "La curiosité de recherche et la découverte de nouvelles vulnérabilités",
          "La défense nationale"
        ]
      },
      "3f7f9e3d-80f7-48e7-9191-e8a51e0fb5cd": {
        "q": "Quel est le risque du shadow IT ?",
        "a": "Des applications et systèmes non autorisés, hors de la visibilité de la sécurité",
        "x": "Un SaaS marketing détenant des données clients est une brèche en attente.",
        "wrong": [
          "Des ordinateurs plus lents pour le personnel à cause de logiciels non gérés",
          "Des coûts de licence plus élevés",
          "Trop d'administrateurs"
        ]
      },
      "15f8eed0-4130-461f-b526-82c5b44759dd": {
        "q": "Que signifie TTP ?",
        "a": "Tactics, Techniques, and Procedures — le manuel de l'attaquant",
        "x": "ATT&CK catalogue les TTP pour que les défenseurs détectent des motifs, pas seulement des indicateurs.",
        "wrong": [
          "Tools, Targets and Payloads utilisés dans une campagne",
          "Threats, Tests and Patches",
          "Time, Type and Place"
        ]
      },
      "65a5d0df-0b09-413d-8377-c04c938cc9dc": {
        "q": "Pourquoi profiler les acteurs de la menace qui vous ciblent ?",
        "a": "Cela prédit leurs TTP probables, pour que les défenses correspondent au vrai adversaire",
        "x": "Une banque et un hôpital font face à des acteurs différents.",
        "wrong": [
          "C'est exigé par la loi dans la plupart des pays",
          "Cela nomme le pirate individuel derrière les attaques",
          "Cela dissuade les attaquants une fois qu'ils savent que l'organisation les surveille"
        ]
      },
      "afb7c764-cce7-4889-a90c-65af58705b63": {
        "q": "Hacktiviste contre acteur étatique : en quoi leurs opérations diffèrent-elles ?",
        "a": "Les hacktivistes veulent de la visibilité ; les acteurs étatiques veulent une persistance discrète",
        "x": "L'un défigure votre page d'accueil ; l'autre vit un an dans votre réseau.",
        "wrong": [
          "Il n'y a aucune différence pratique",
          "Les acteurs étatiques sont plus bruyants et cherchent la publicité",
          "Les hacktivistes sont plus discrets et restent plus longtemps"
        ]
      },
      "59e7c3bc-1f4a-4bf3-ad9b-cd5d8745888b": {
        "q": "Qu'est-ce qu'un « script kiddie » ?",
        "a": "Un attaquant sans compétences qui utilise les outils prêts à l'emploi des autres",
        "x": "Dangereux quand même : les outils automatisés n'exigent aucune compétence.",
        "wrong": [
          "Un enfant qui apprend le piratage",
          "Un membre junior de l'équipe de sécurité",
          "Un attaquant qui écrit des exploits originaux pour de nouvelles vulnérabilités"
        ]
      },
      "f1fa61fb-4495-42cb-a67e-47d8a2cf8c7f": {
        "q": "Qu'est-ce que l'espionnage d'entreprise en termes cyber ?",
        "a": "Voler des secrets commerciaux pour un avantage concurrentiel",
        "x": "Les insiders comme les APT font ce travail.",
        "wrong": [
          "Voler du matériel de bureau physique",
          "Recueillir des preuves pour un procès",
          "Étudier les dépôts publics et rapports annuels des concurrents"
        ]
      },
      "59965435-d2c4-4661-b97f-46ab21137c8d": {
        "q": "Pourquoi les insiders contournent-ils la plupart des défenses périmétriques ?",
        "a": "Ils détiennent déjà un accès légitime et la confiance",
        "x": "L'UEBA et le moindre privilège sont les contre-mesures.",
        "wrong": [
          "Les pare-feu périmétriques sont trop faibles pour arrêter qui que ce soit",
          "Les insiders sont des attaquants externes déguisés",
          "Les VPN permettent à n'importe qui de contourner le périmètre"
        ]
      },
      "ede3706e-78ad-4ea2-8497-b85785175ecb": {
        "q": "Qu'est-ce qu'une attaque « evil maid » ?",
        "a": "L'accès physique à un appareil laissé sans surveillance",
        "x": "Le chiffrement intégral du disque et les scellés inviolables l'atténuent.",
        "wrong": [
          "Un e-mail d'hameçonnage se faisant passer pour le personnel d'un hôtel au sujet d'une réservation",
          "Un insider malveillant dans l'équipe de ménage",
          "Une attaque sur le Wi-Fi d'un hôtel depuis le hall"
        ]
      },
      "da585db0-a1fd-4d25-8283-e97ab0056148": {
        "q": "Qu'est-ce qu'une attaque de la chaîne d'approvisionnement ?",
        "a": "Compromettre un fournisseur ou un canal de mise à jour pour atteindre ses clients",
        "x": "SolarWinds : une mise à jour empoisonnée, des milliers de victimes.",
        "wrong": [
          "Le vol d'expéditions de matériel en transit",
          "Un DDoS contre le site web d'un fournisseur",
          "Un e-mail d'hameçonnage envoyé au personnel d'un fournisseur pour voler leurs mots de passe"
        ]
      },
      "4973bd79-0673-4b01-b87b-9b93a0077e18": {
        "q": "Hameçonnage, spear phishing, whaling ?",
        "a": "Leurres de masse, individus ciblés, cadres dirigeants",
        "x": "Le whaling utilise des prétextes profondément recherchés contre la direction.",
        "wrong": [
          "Le whaling est de masse ; le spear phishing vise les dirigeants",
          "Le spear phishing est de masse ; le whaling vise les individus",
          "Les trois sont de masse ; seul le leurre diffère"
        ]
      },
      "4c04378f-4870-4fd0-8b90-d93b06e4388b": {
        "q": "Qu'est-ce que le vishing ?",
        "a": "L'hameçonnage vocal : de faux appels se faisant passer pour des parties de confiance",
        "x": "Le classique : le « support informatique » qui demande votre code MFA.",
        "wrong": [
          "L'hameçonnage vidéo",
          "Pénétrer dans la boîte vocale d'une victime pour écouter ses messages",
          "L'hameçonnage par virus"
        ]
      },
      "e4e01fc5-8e97-4617-b041-6ac4a8892216": {
        "q": "Qu'est-ce que le smishing ?",
        "a": "L'hameçonnage livré par SMS ou messages texte",
        "x": "Souvent de fausses alertes de livraison ou de banque avec des liens malveillants.",
        "wrong": [
          "L'hameçonnage par e-mail",
          "L'hameçonnage par les réseaux sociaux",
          "L'hameçonnage livré par des applications de messagerie instantanée comme Slack"
        ]
      },
      "7796b699-7356-4f2d-bbbc-99345e5db874": {
        "q": "Qu'est-ce que la compromission d'e-mail d'entreprise (BEC) ?",
        "a": "Un e-mail de dirigeant usurpé ou détourné qui ordonne une fraude, comme des virements",
        "x": "Le BEC transporte rarement un logiciel malveillant — il abuse de la confiance, alors formez spécifiquement le personnel financier.",
        "wrong": [
          "Une fonction de pare-feu qui filtre les e-mails d'entreprise",
          "L'e-mail d'entreprise chiffré",
          "Une famille de logiciels malveillants propagée par les factures"
        ]
      },
      "699f2226-234b-4cb9-9280-0ee167c23384": {
        "q": "Qu'est-ce que le prétexte (pretexting) ?",
        "a": "Inventer un scénario pour extraire des informations ou un accès",
        "x": "L'appel du « nouvel entrepreneur informatique qui a besoin de votre mot de passe ».",
        "wrong": [
          "Un script que le personnel du centre d'assistance suit à chaque appel",
          "Tester un logiciel avant sa sortie",
          "Ouvrir des tickets pour des demandes d'accès"
        ]
      },
      "d3a7b719-1f84-498b-82ef-57e33aa4c927": {
        "q": "Qu'est-ce que l'appâtage (baiting) ?",
        "a": "Attirer les victimes avec quelque chose de tentant",
        "x": "La clé USB abandonnée sur le parking est le classique.",
        "wrong": [
          "Inonder une boîte aux lettres de spam",
          "Suivre une personne autorisée à travers une porte sécurisée",
          "Appeler le personnel en se faisant passer pour l'informatique"
        ]
      },
      "cc7df6fe-d1c3-4719-a22a-844c272f36a7": {
        "q": "Qu'est-ce que le tailgating (piggybacking) ?",
        "a": "Suivre une personne autorisée à travers une porte sécurisée",
        "x": "Atténuez-le avec des sas, des tourniquets et une culture de l'interpellation.",
        "wrong": [
          "Inonder un réseau de paquets pour qu'un appareil échoue en s'ouvrant",
          "Regarder quelqu'un taper un code PIN",
          "Fouiller des documents jetés"
        ]
      },
      "462d6ea1-b559-4ea1-bc12-c2b5cf533473": {
        "q": "Qu'est-ce qu'une attaque par point d'eau (watering hole) ?",
        "a": "Compromettre les sites web que vos cibles fréquentent",
        "x": "Au lieu d'attaquer la cible, empoisonnez son approvisionnement en eau.",
        "wrong": [
          "Inonder le réseau de la cible de trafic",
          "Envoyer à la cible une pièce jointe malveillante",
          "Enregistrer un domaine qui ressemble à celui de la cible"
        ]
      },
      "5b8c16cf-cbb5-4490-bff3-67be04999174": {
        "q": "Qu'est-ce que le typosquatting ?",
        "a": "Enregistrer des domaines sosies comme micros0ft.com",
        "x": "Utilisé pour les pages d'hameçonnage et la récolte d'identifiants.",
        "wrong": [
          "Corriger les fautes de frappe dans les e-mails d'hameçonnage",
          "Une fonction DNS qui corrige les noms mal tapés",
          "Enregistrer les frappes au clavier d'une victime pour capturer les URL tapées"
        ]
      },
      "11cad3e4-0b8f-4b25-9ff6-f6d2b202cf98": {
        "q": "Qu'est-ce qu'une campagne d'influence ?",
        "a": "Une désinformation coordonnée pour façonner l'opinion ou le comportement",
        "x": "Les acteurs étatiques les mènent via de faux personas et des botnets.",
        "wrong": [
          "Une campagne marketing légitime",
          "Un DDoS coordonné contre des sites d'actualité",
          "Une campagne coordonnée pour corriger les systèmes vulnérables d'un secteur"
        ]
      },
      "97fd2ac6-5eec-41ef-904a-46a534f02f8d": {
        "q": "Qu'est-ce que l'hameçonnage par clonage (clone phishing) ?",
        "a": "Un e-mail légitime copié, avec des liens malveillants substitués",
        "x": "Plus difficile à repérer, car le message d'origine était réel.",
        "wrong": [
          "Envoyer le même e-mail d'hameçonnage à beaucoup de gens à la fois",
          "Copier la page de connexion d'un site web",
          "Cloner la carte SIM d'une victime"
        ]
      },
      "c268d721-991f-4645-8b27-e3e84710deba": {
        "q": "Qu'est-ce que le pharming ?",
        "a": "Rediriger les utilisateurs vers de faux sites par empoisonnement DNS",
        "x": "Même une URL tapée correctement aboutit sur la copie de l'attaquant.",
        "wrong": [
          "Miner de la cryptomonnaie sur les machines des victimes sans consentement",
          "L'hameçonnage par de faux sites de pharmacie",
          "Récolter des adresses e-mail depuis des sites web"
        ]
      },
      "85248eae-316f-4237-8d79-26be0e6f1ecc": {
        "q": "Qu'est-ce qu'un scareware ?",
        "a": "De faux avertissements de sécurité qui poussent de fausses « corrections »",
        "x": "Le classique : « Votre PC est infecté ! Appelez ce numéro. »",
        "wrong": [
          "Un antivirus légitime qui affiche des alertes de mise à niveau agressives",
          "Un bloqueur de pop-up pour navigateurs",
          "Un rançongiciel qui chiffre les fichiers"
        ]
      },
      "2f7297f2-7969-407e-937c-7646230d4339": {
        "q": "Pourquoi l'ingénierie sociale fonctionne-t-elle ?",
        "a": "Elle exploite la confiance, l'urgence et l'autorité",
        "x": "La défense, c'est le processus et la culture : vérifiez hors bande.",
        "wrong": [
          "Les pare-feu ne peuvent pas inspecter les appels téléphoniques",
          "Les utilisateurs sont négligents et impossibles à former",
          "Les mots de passe sont trop courts pour résister aux devinettes"
        ]
      },
      "ad72cf92-0102-40d4-9bc1-dfceb2f12e65": {
        "q": "Qu'est-ce que le dumpster diving (en sécurité) ?",
        "a": "Récupérer des informations sensibles dans les déchets jetés",
        "x": "Les politiques de déchiquetage existent à cause de cela.",
        "wrong": [
          "Retirer du matériel de la pile de ferraille d'un centre de données pour le revendre",
          "Scanner un réseau à la recherche de ports ouverts",
          "Récupérer des fichiers supprimés sur un disque"
        ]
      },
      "64cbf754-994c-423c-a965-64ecd0a8e6c3": {
        "q": "Qu'est-ce que le shoulder surfing ?",
        "a": "Regarder quelqu'un taper ses identifiants ou ses codes PIN",
        "x": "Les filtres de confidentialité sont la correction bon marché.",
        "wrong": [
          "Un filtre de confidentialité sur un écran de portable",
          "Une caméra cachée qui enregistre un guichet automatique",
          "Lire les écrans à distance en captant leurs émissions électromagnétiques"
        ]
      },
      "23578de6-aa03-479e-a7a1-c5369d917417": {
        "q": "Qu'est-ce qu'une attaque quid pro quo ?",
        "a": "Offrir un avantage en échange d'un accès ou d'informations",
        "x": "« Support technique gratuit » contre vos identifiants de connexion.",
        "wrong": [
          "Échanger des données volées contre de la cryptomonnaie",
          "Un contrat qui oblige un fournisseur à partager des données avec un client",
          "Échanger des bandes de sauvegarde avec une autre entreprise"
        ]
      },
      "8c7ef068-a140-451a-ae9f-76b6a3484298": {
        "q": "La finance reçoit une facture fournisseur avec de nouvelles coordonnées bancaires. Quelle est la marche à suivre ?",
        "a": "Vérifier le changement via un numéro de téléphone connu comme fiable",
        "x": "L'usurpation de fournisseur est une variante majeure du BEC.",
        "wrong": [
          "La payer vite pour garder le fournisseur content",
          "Répondre à l'e-mail pour confirmer le changement",
          "Mettre à jour les coordonnées bancaires maintenant, puis vérifier auprès du fournisseur le mois prochain"
        ]
      },
      "3bca4a9d-cac2-4258-9802-98d8226faeee": {
        "q": "Qu'est-ce qu'une attaque d'ingénierie sociale par deepfake ?",
        "a": "Une voix ou une vidéo générée par IA qui se fait passer pour une personne de confiance",
        "x": "Vérifiez les demandes à forts enjeux par un deuxième canal.",
        "wrong": [
          "Un jeu vidéo qui enseigne l'hameçonnage",
          "Une fonction de pare-feu qui détecte les médias synthétiques dans les appels vidéo",
          "Un changeur de voix utilisé dans des appels de farce"
        ]
      },
      "2d3665f2-ee3e-4e75-85dc-fc6948f6188e": {
        "q": "Qu'est-ce que l'élicitation ?",
        "a": "Faire sortir des informations par une conversation anodine",
        "x": "Les attaquants habiles ne demandent jamais directement les secrets.",
        "wrong": [
          "Un processus juridique formel pour obtenir des dossiers d'une entreprise",
          "Une ordonnance du tribunal exigeant des informations",
          "Supprimer des données pour couvrir ses traces"
        ]
      },
      "eb464c6e-6d4d-4497-a0ed-5b0acb34505e": {
        "q": "Qu'est-ce que le war-driving ?",
        "a": "Rouler en cartographiant les réseaux Wi-Fi",
        "x": "Il repère les points d'accès pirates et le chiffrement faible ; les défenseurs le font aussi.",
        "wrong": [
          "Composer des numéros de téléphone pour trouver des modems",
          "Envoyer des e-mails d'hameçonnage depuis une voiture",
          "Brouiller le Wi-Fi depuis un véhicule en mouvement"
        ]
      },
      "804a81c9-dc58-46ab-b8d7-3cf94d1276f1": {
        "q": "Qu'est-ce que le doxing ?",
        "a": "Publier des informations privées pour faire honte ou intimider",
        "x": "Protégez l'exposition des données personnelles des dirigeants.",
        "wrong": [
          "Documenter les systèmes pour un audit",
          "Une vérification d'antécédents légale sur l'historique d'un candidat",
          "Voler une base de données et la vendre"
        ]
      }
    }
  },
  "cy-malware": {
    "title": "Types de logiciels malveillants (malware)",
    "summary": "Du rançongiciel aux rootkits : ce que chacun fait et comment il se propage.",
    "cards": {
      "4dc22917-d9f9-4a36-be57-c8bdbd47e5b6": {
        "q": "Qu'est-ce qu'un rançongiciel (ransomware) ?",
        "a": "Un logiciel malveillant qui chiffre les données et exige un paiement pour la clé",
        "x": "Les souches modernes ajoutent la double extorsion : payez, ou nous divulguons.",
        "wrong": [
          "Un logiciel malveillant qui copie silencieusement les données et menace de les vendre plus tard",
          "Un effaceur de disque qui supprime les fichiers sans récupération possible",
          "Un outil qui protège les dossiers par mot de passe"
        ]
      },
      "402cf68d-80e9-4a79-a716-c68e6ab4d69c": {
        "q": "Qu'est-ce qu'un rançongiciel à double extorsion ?",
        "a": "Il chiffre les données ET menace de publier les données volées",
        "x": "Les sauvegardes seules ne le vainquent pas — l'exfiltration a déjà eu lieu.",
        "wrong": [
          "Chiffrer les fichiers deux fois avec deux clés différentes, pour qu'un seul déchiffreur ne suffise pas",
          "Laisser deux demandes de rançon dans chaque dossier",
          "Exiger deux paiements pour un seul déchiffreur"
        ]
      },
      "d350f196-9603-40b3-9939-34ae716d4501": {
        "q": "Qu'est-ce qu'un cheval de Troie (Trojan) ?",
        "a": "Un logiciel malveillant déguisé en logiciel légitime",
        "x": "Nommé d'après le cheval de Troie : l'utilisateur l'installe de son plein gré.",
        "wrong": [
          "Un ver qui se propage sur les réseaux sans aide",
          "Un virus qui s'attache aux exécutables",
          "Un rootkit qui se cache dans le noyau"
        ]
      },
      "372d4648-6671-4301-9e22-a881038680f6": {
        "q": "Qu'est-ce qu'un RAT ?",
        "a": "Remote Access Trojan : il donne le contrôle à distance complet de la machine",
        "x": "Il remet à l'attaquant un clavier à l'intérieur de votre réseau.",
        "wrong": [
          "Remote Administration Tool : un produit d'assistance légitime pour soutenir les utilisateurs",
          "Un ver qui se propage par exploit à distance",
          "Un agent de sauvegarde qui copie les fichiers à distance"
        ]
      },
      "da785c97-d5f7-41d5-87b1-74be323eafbc": {
        "q": "Ver contre virus : quelle est la différence ?",
        "a": "Les vers se propagent d'eux-mêmes ; les virus ont besoin d'un fichier hôte et d'une action de l'utilisateur",
        "x": "WannaCry s'est propagé en ver via EternalBlue ; les virus s'attachent aux exécutables.",
        "wrong": [
          "Les virus se propagent d'eux-mêmes sur les réseaux ; les vers ont besoin d'un fichier hôte et d'un utilisateur pour les lancer",
          "Les vers ne se propagent que par pièces jointes d'e-mail",
          "Les virus se propagent toujours plus vite que les vers"
        ]
      },
      "0ad4d464-3c70-405a-bfba-258c44b103ba": {
        "q": "Qu'est-ce qu'un logiciel malveillant sans fichier (fileless) ?",
        "a": "Il s'exécute en mémoire via des outils légitimes, sans binaire sur le disque",
        "x": "PowerShell plus WMI plus registre : difficile pour l'antivirus, visible pour l'EDR et Sysmon.",
        "wrong": [
          "Un logiciel malveillant qui supprime son propre installateur mais laisse un binaire sur le disque pour la persistance",
          "Un logiciel malveillant qui se stocke chiffré sur le disque",
          "Une fuite de mémoire qui fait lentement planter un système"
        ]
      },
      "3b6a9cca-5666-4fac-a442-29577d7bf7a5": {
        "q": "Qu'est-ce qu'un rootkit ?",
        "a": "Un logiciel malveillant qui se cache en subvertissant le système d'exploitation lui-même",
        "x": "Les rootkits en mode noyau déjouent la plupart des détections ; reconstruisez depuis un support connu comme sain.",
        "wrong": [
          "Un fichier caché dans le dossier de profil d'un utilisateur qui lance un logiciel malveillant à l'ouverture de session",
          "Un correctif de noyau officiel du fournisseur",
          "Un compte d'administrateur caché"
        ]
      },
      "3bf9996d-df19-4206-b8db-efff57c9aea9": {
        "q": "Qu'est-ce qu'un bootkit ?",
        "a": "Un rootkit qui infecte le processus de démarrage, avant le chargement de l'OS",
        "x": "Il survit aux réinstallations de l'OS ; Secure Boot l'atténue.",
        "wrong": [
          "Un programme dans le dossier Démarrage qui s'exécute à chaque ouverture de session",
          "Une mise à jour signée du chargeur de démarrage par le fournisseur",
          "Une extension de navigateur malveillante"
        ]
      },
      "dfa4a5bf-f32f-4586-9a7c-1ba9551afe58": {
        "q": "Qu'est-ce qu'un enregistreur de frappe (keylogger) ?",
        "a": "Il enregistre les frappes au clavier pour voler les identifiants",
        "x": "Matériel ou logiciel ; le MFA résistant à l'hameçonnage en réduit le gain.",
        "wrong": [
          "Un gestionnaire de mots de passe qui tape automatiquement les identifiants enregistrés dans les formulaires",
          "Un pilote de clavier d'un fournisseur non fiable",
          "Une macro qui rejoue du texte tapé"
        ]
      },
      "68cc8a90-5cd1-4756-94c9-fb4f46924648": {
        "q": "Qu'est-ce qu'un logiciel espion (spyware) ?",
        "a": "Il surveille secrètement l'activité et exfiltre les données",
        "x": "Souvent livré avec des logiciels « gratuits ».",
        "wrong": [
          "Un enregistreur d'écran installé ouvertement pour la formation du personnel",
          "Une extension de navigateur qui bloque les publicités",
          "Une application de fitness qui suit la position"
        ]
      },
      "5e469ce9-5911-43f0-b369-939bebd461fa": {
        "q": "Qu'est-ce qu'une bombe logique ?",
        "a": "Du code malveillant qui se déclenche sur une condition ou une date",
        "x": "La vengeance de l'administrateur mécontent : elle se déclenche quand son compte est supprimé.",
        "wrong": [
          "Une tâche planifiée qui lance la maintenance chaque nuit à minuit",
          "Une tâche de sauvegarde planifiée",
          "Un script de test laissé en production"
        ]
      },
      "a8c22dfd-4e8b-47a3-97b6-dac59e28954e": {
        "q": "Qu'est-ce qu'une porte dérobée (backdoor) ?",
        "a": "Une méthode d'accès cachée qui contourne l'authentification normale",
        "x": "Plantée par des attaquants — ou laissée par des fournisseurs.",
        "wrong": [
          "Un port de pare-feu ouvert délibérément pour l'administration à distance par l'informatique",
          "Une entrée de secours gardée pour la reprise après sinistre",
          "Le VPN de support d'un fournisseur qui exige le MFA"
        ]
      },
      "51d9087c-7c40-4905-bcb7-f365d6f89e25": {
        "q": "Qu'est-ce qu'un dropper ?",
        "a": "Un logiciel malveillant dont le seul travail est d'installer la vraie charge utile",
        "x": "Petit et évasif ; la charge utile arrive plus tard.",
        "wrong": [
          "Un assistant d'installation légitime qui guide les utilisateurs dans la configuration",
          "Un lien de téléchargement de navigateur",
          "Un gestionnaire de fichiers qui organise les téléchargements"
        ]
      },
      "834c54f5-9b24-4715-9db4-ad82fca648d5": {
        "q": "Downloader contre dropper ?",
        "a": "Un downloader récupère la charge utile à distance ; un dropper la transporte intégrée",
        "x": "Les deux sont des logiciels malveillants de première étape.",
        "wrong": [
          "Un dropper récupère la charge utile à distance ; un downloader la transporte intégrée",
          "Les downloaders sont inoffensifs ; seuls les droppers sont des logiciels malveillants",
          "Les droppers ont toujours besoin d'un accès Internet pour fonctionner"
        ]
      },
      "5de71d64-b4cd-49e5-8e53-965cf1fae32d": {
        "q": "Qu'est-ce qu'un botnet ?",
        "a": "Un réseau de machines compromises contrôlées comme une seule",
        "x": "Loué pour le DDoS, le spam et le minage de cryptomonnaie.",
        "wrong": [
          "Un cluster de pare-feu qui partagent une seule politique et basculent ensemble",
          "Un pool de serveurs derrière un répartiteur de charge",
          "Un réseau de partage de fichiers pair à pair"
        ]
      },
      "e890529d-8f3c-4da3-be38-a91c651e1eda": {
        "q": "Qu'est-ce que le cryptojacking ?",
        "a": "Voler de la puissance de calcul pour miner de la cryptomonnaie",
        "x": "Cherchez des pics de CPU inexpliqués, surtout dans les navigateurs et le cloud.",
        "wrong": [
          "Un pool de minage partagé qui répartit équitablement les récompenses de bloc entre ses membres",
          "Détourner les clés privées d'un portefeuille de cryptomonnaie",
          "Louer des machines infectées à l'heure"
        ]
      },
      "49b71e17-957c-4a5b-ba4b-344b860fae88": {
        "q": "Qu'est-ce qu'un wiper ?",
        "a": "Il détruit les données sans option de récupération",
        "x": "NotPetya se faisait passer pour un rançongiciel, mais c'était un wiper.",
        "wrong": [
          "Un formateur de disque qui prépare un lecteur à la réutilisation",
          "Un outil de nettoyage qui supprime les fichiers temporaires",
          "Un rançongiciel qui conserve une copie de la clé"
        ]
      },
      "883597f3-87d6-43ce-932d-7ac892547bea": {
        "q": "Scareware contre rançongiciel ?",
        "a": "Le scareware bluffe sur l'infection ; le rançongiciel chiffre vraiment",
        "x": "Les deux exigent un paiement ; un seul a un vrai levier.",
        "wrong": [
          "C'est la même chose",
          "Le scareware chiffre les fichiers ; le rançongiciel ne fait que bluffer",
          "Le rançongiciel bluffe ; le scareware vole les données"
        ]
      },
      "aedeef3f-07a9-4139-bc94-feee5632ed6f": {
        "q": "Qu'est-ce que le rançongiciel en tant que service ?",
        "a": "Des criminels louent des kits de rançongiciel à des affiliés contre une part",
        "x": "Il a abaissé le niveau de compétence requis pour les attaques par rançongiciel.",
        "wrong": [
          "Un logiciel sous licence qui teste les défenses contre les rançongiciels pour un tarif mensuel",
          "Un service de sauvegarde cloud qui protège contre les rançongiciels",
          "Un programme gouvernemental qui déchiffre les fichiers gratuitement"
        ]
      },
      "f0463a1c-05b0-44ab-baeb-33cbdf554391": {
        "q": "Qu'est-ce que le process hollowing ?",
        "a": "Remplacer la mémoire d'un processus légitime par du code malveillant",
        "x": "svchost.exe qui exécute un rançongiciel : l'EDR repère l'anomalie.",
        "wrong": [
          "Vider la corbeille pour détruire des preuves",
          "Créer un fichier leurre vide sur le disque",
          "Tuer un processus de sécurité pour qu'il ne puisse plus surveiller l'hôte"
        ]
      },
      "8f3bb753-09e2-4187-85ed-2d6759f2898d": {
        "q": "Qu'est-ce que l'injection de DLL ?",
        "a": "Forcer un processus en cours à charger une DLL malveillante",
        "x": "Elle permet au logiciel malveillant de se cacher dans des processus de confiance.",
        "wrong": [
          "Installer un pilote signé du fournisseur de matériel",
          "Mettre à jour une bibliothèque partagée vers une nouvelle version",
          "Charger une DLL depuis le propre dossier de l'application"
        ]
      },
      "fbb1e5c5-f9b8-4821-a315-2c76903afaf4": {
        "q": "Qu'est-ce qu'un packer (crypter) ?",
        "a": "Il compresse ou chiffre un logiciel malveillant pour échapper à la détection par signatures",
        "x": "Les binaires packés à haute entropie sont un signal d'alerte en analyse statique.",
        "wrong": [
          "Un outil de compression comme zip, utilisé pour réduire les installateurs à télécharger",
          "Une mise à jour de signatures pour antivirus",
          "Un outil de sauvegarde des binaires"
        ]
      },
      "cabeca1d-fa68-4550-8b1b-971b0561917d": {
        "q": "Logiciel malveillant polymorphe contre métamorphe ?",
        "a": "Le polymorphe rechiffre chaque copie ; le métamorphe réécrit son propre code",
        "x": "Les deux déjouent la détection basée sur les empreintes.",
        "wrong": [
          "Le métamorphe rechiffre chaque copie ; le polymorphe réécrit son propre code",
          "Les deux sont des vers qui se propagent d'eux-mêmes",
          "Aucun ne change ; ils ne diffèrent que par la charge utile"
        ]
      },
      "6c2fe1c3-8384-4d28-a625-2d6c8e518f2a": {
        "q": "Qu'est-ce que la stéganographie dans les logiciels malveillants ?",
        "a": "Cacher des charges utiles dans des images ou d'autres fichiers innocents",
        "x": "Un meme.png qui dépose un RAT.",
        "wrong": [
          "Une archive zip protégée par mot de passe qui contient les fichiers de la charge utile",
          "Un filigrane visible sur une image",
          "Un dossier caché dont le nom commence par un point"
        ]
      },
      "b074eb83-e7cc-47c2-b5c4-444ad91b1142": {
        "q": "Pourquoi les macros malveillantes restent-elles un vecteur initial majeur ?",
        "a": "Les macros Office malveillantes arrivent en pièces jointes d'apparence fiable",
        "x": "Désactivez les macros par défaut ; formez les utilisateurs au piège « activer le contenu ».",
        "wrong": [
          "Les macros sont signées par Microsoft, donc les utilisateurs et l'antivirus leur font confiance",
          "Office n'est plus largement utilisé",
          "L'antivirus ne scanne jamais les documents Office"
        ]
      },
      "6a3b5a8d-5f77-4ae9-96dc-1afb9b1d31ef": {
        "q": "Qu'est-ce que le malvertising ?",
        "a": "Des publicités malveillantes servies par des réseaux publicitaires légitimes",
        "x": "Même les sites réputés peuvent en servir — d'où les bloqueurs de publicité en entreprise.",
        "wrong": [
          "Une fenêtre pop-up qui vend un faux produit directement au visiteur",
          "Un spam qui fait la publicité de faux produits",
          "Des publicités télévisées pour de faux antivirus"
        ]
      },
      "68078e62-c180-47fd-bb8c-fc85ee907826": {
        "q": "Quel est le principal vecteur de logiciels malveillants mobiles ?",
        "a": "Les applications trojanisées et les liens de smishing",
        "x": "Restez sur les boutiques officielles et vérifiez les autorisations des applications.",
        "wrong": [
          "Les demandes d'appairage Bluetooth d'appareils à proximité",
          "Les terminaux de paiement NFC",
          "Les appels vocaux de numéros inconnus"
        ]
      },
      "0462d81d-1c7e-4c1f-9b24-b9cc023ef1d8": {
        "q": "Qu'est-ce qu'un logiciel malveillant de firmware/UEFI ?",
        "a": "Il infecte sous l'OS et survit aux effacements de disque",
        "x": "Le démarrage mesuré et les mises à jour de firmware l'atténuent.",
        "wrong": [
          "Une mise à jour BIOS du fournisseur qui corrige un bogue de carte mère",
          "Un logiciel malveillant ordinaire stocké dans le dossier Windows",
          "Un pilote de matériel défectueux"
        ]
      },
      "f85cf99e-b306-43bb-8f18-92ac7d66d2a3": {
        "q": "Adware : nuisance ou menace ?",
        "a": "Les deux : des publicités agressives, et souvent un logiciel espion livré avec",
        "x": "Traitez un adware inattendu comme un indicateur de compromission.",
        "wrong": [
          "Juste une nuisance, jamais un souci de sécurité",
          "Toujours inoffensif une fois que l'utilisateur a fermé les publicités",
          "Un bogue de navigateur, jamais un logiciel installé"
        ]
      }
    }
  },
  "cy-threat-intel": {
    "title": "Renseignement sur les menaces et chasse aux menaces",
    "summary": "Transformer le renseignement en chasses et les chasses en détections.",
    "cards": {
      "7f015e06-1e60-4f7e-8b36-8b079577e791": {
        "a": "Tendances long terme pour dirigeants contre TTP/IoC défenseurs",
        "q": "Renseignement stratégique contre tactique sur les menaces ?",
        "wrong": [
          "Flux commerciaux payants contre flux open source gratuits d'IoC",
          "Sources internes contre sources externes de renseignement brut",
          "Ce sont exactement la même chose pour les équipes de défense"
        ],
        "x": "Le renseignement opérationnel couvre des campagnes précises."
      },
      "cc73fe96-bf1b-429a-992d-3a183ceedcc2": {
        "a": "Orientation, collecte, traitement, analyse, diffusion, retour",
        "q": "Qu'est-ce que le cycle de vie du renseignement ?",
        "wrong": [
          "Planifier, attaquer, rapporter, puis répéter le cycle chaque trimestre",
          "Détecter, contenir, récupérer les systèmes après un incident",
          "Scanner, corriger, vérifier les vulnérabilités des systèmes"
        ],
        "x": "Partez des besoins, pas des flux."
      },
      "6e59a3ef-2482-46e5-9b14-00a5bcd1ebbb": {
        "a": "Une hypothèse de chasse est un énoncé testable sur le comportement attaquant dans votre environnement : sans vérification dans les journaux, rien à prouver",
        "q": "Pourquoi une hypothèse de chasse doit-elle être testable contre la télémétrie, plutôt qu'un soupçon vague ?",
        "wrong": [
          "Parce qu'une hypothèse est une signature de détection du fournisseur : sa règle dit déjà quoi chercher, la tester ne confirme que la règle du fournisseur dans la pratique",
          "Parce qu'une hypothèse doit nommer une seule vulnérabilité d'hôte au quotidien dans ce contexte pour les équipes sur le terrain en environnement réel",
          "Parce qu'une hypothèse est une alerte qui s'est déjà déclenchée dans ce contexte pour les équipes sur le terrain en environnement réel dans les faits"
        ],
        "x": "Par ex. « Les attaquants utilisent les tâches planifiées pour la persistance sur les serveurs. »"
      },
      "e6b5cc6b-45f4-4673-9ea5-c32f7c3bd489": {
        "a": "Lister les vulnérabilités connues exploitées dans la nature",
        "q": "À quoi sert le catalogue KEV de la CISA ?",
        "wrong": [
          "Lister chaque CVE publié avec son score CVSS et avis fournisseur",
          "Noter la sévérité technique des vulnérabilités connues ici",
          "Stocker des échantillons de malware pour analyse ultérieure"
        ],
        "x": "Corrigez les éléments KEV d'abord. Les agences fédérales américaines ont des délais."
      },
      "a0739ea3-e546-450d-adaf-ccb83c1401c1": {
        "a": "La probabilité qu'une vulnérabilité soit exploitée bientôt",
        "q": "Qu'estime EPSS ?",
        "wrong": [
          "La sévérité technique de la faille si elle était exploitée ici",
          "Si un correctif du fournisseur existe déjà pour cette faille",
          "Quel acteur de menace exploitera cette vulnérabilité précise"
        ],
        "x": "Combinez-le avec CVSS et le contexte des actifs pour prioriser."
      },
      "37445ac5-714e-4afc-9a2e-7efd7fdfa318": {
        "a": "Identifier qui est derrière une attaque précise ici même",
        "q": "Qu'est-ce que l'attribution en renseignement sur les menaces ?",
        "wrong": [
          "Noter le risque qu'une attaque pose pour l'entreprise visée",
          "Bloquer les adresses IP de l'attaquant sur le pare-feu ici",
          "Écrire le rapport d'incident après la compromission subie"
        ],
        "x": "Difficile et souvent moins utile que connaître les TTP."
      },
      "0b727ad0-afe8-40e4-8628-e3ec44bd816e": {
        "a": "Des étiquettes sur l'ampleur de partage du renseignement",
        "q": "Qu'est-ce que le TLP (Traffic Light Protocol) ?",
        "wrong": [
          "Une échelle de sévérité des échantillons, faible à critique",
          "Un ensemble de modèles de règles de pare-feu prêts à l'emploi",
          "Un réglage de qualité de service réseau pour les flux voix"
        ],
        "x": "TLP:RED (destinataires nommés) à TLP:CLEAR (public)."
      },
      "faf6588b-d25d-4547-9f66-e4c3fdf4f424": {
        "a": "Compter les occurrences d'une valeur pour trouver les rares",
        "q": "Qu'est-ce que le stack counting en chasse ?",
        "wrong": [
          "Compter les paquets par hôte pour trouver les machines chargées",
          "Mesurer l'usage mémoire par processus sur chaque serveur ici",
          "Compter les tickets de support par catégorie de problème reçu"
        ],
        "x": "Les autoruns ou processus rares dans un parc ressortent."
      },
      "fd3ee9b6-820c-430d-aee9-369b093aa16f": {
        "a": "Une détection automatisée nouvelle ou améliorée en place",
        "q": "Que devrait produire une chasse réussie ?",
        "wrong": [
          "Rien du tout, si aucun attaquant n'a été trouvé dans le parc",
          "Un test d'intrusion de la zone chassée par l'équipe sécurité",
          "Une nouvelle règle de pare-feu bloquant les adresses vues ici"
        ],
        "x": "Les chasses qui ne trouvent rien documentent quand même la couverture."
      },
      "791a5b12-9cb6-4a7d-9646-d2166d2fe0ae": {
        "a": "Alertes haute fidélité : les légitimes ne touchent pas les leurres",
        "q": "Quel est l'avantage clé de la technologie de déception ?",
        "wrong": [
          "Elle bloque chaque attaque avant les systèmes réels de prod dans la pratique",
          "Elle bloque chaque attaque avant les systèmes de production réels au quotidien",
          "Elle n'exige aucune maintenance une fois déployée en production"
        ],
        "x": "Les honeytokens comme de faux identifiants en mémoire attrapent le déplacement latéral."
      }
    }
  },
  "cy-detection-labs": {
    "title": "Exercices pratiques de détection",
    "summary": "Traquez les traces réelles des simulations CyberSecurity_Lab (exécutez-les, puis détectez-les).",
    "cards": {
      "4e9bc9e4-5f87-4738-b099-461bc3d7a16f": {
        "a": "Une rafale de 401 avec de nombreux utilisateurs distincts, une source, sur /login",
        "q": "Dans le lab d'attaques web, qu'est-ce qui trahit le credential stuffing (T1110) ?",
        "wrong": [
          "Un pic de 404 sur de nombreux chemins différents, une source, en peu de temps dans la pratique",
          "Une source touchant de nombreux ports en séquence rapide ici au quotidien dans ce contexte",
          "Une seule connexion lente tenue ouverte pendant des minutes dans ce contexte"
        ],
        "x": "L'événement auth_failure_threshold_exceeded du lab marque où l'alerte se déclenche ; poursuivez toute rafale de 401 finissant en 200."
      },
      "b74b05b6-ab50-4251-95c3-65fee3d13646": {
        "a": "Un pic de 404 sur de nombreux chemins distincts, une source, quelques 200 révélant du contenu",
        "q": "Quelle est la signature d'énumération / dir-busting (T1595) ?",
        "wrong": [
          "Une rafale de 401 sur un point de connexion, nombreux utilisateurs dans la pratique au quotidien",
          "De gros corps POST entrants vers un formulaire d'envoi ici au quotidien dans ce contexte",
          "Des connexions sortantes régulièrement espacées dans le temps dans ce contexte"
        ],
        "x": "Chassez le taux de 404 et le nombre d'URL distinctes par source ; les accès à /.git, /.env, /wp-admin sont un signal fort."
      },
      "3fa7b3f2-e272-47db-8be9-b841fd47e28a": {
        "a": "C'est le point de terminaison des métadonnées d'instance cloud",
        "q": "L'exercice SSRF vise un paramètre url= vers 169.254.169.254 — pourquoi est-ce le joyau de la couronne ?",
        "wrong": [
          "C'est un serveur racine DNS joignable depuis chaque instance dans la pratique",
          "C'est la passerelle par défaut du VPC de production concerné au quotidien",
          "C'est un nœud périphérique CDN public près des utilisateurs dans ce contexte"
        ],
        "x": "Un niveau web ne devrait jamais récupérer une URL fournie par l'utilisateur qui résout en link-local/loopback ; imposez IMDSv2 et bloquez la sortie link-local."
      },
      "432db3a9-6cb4-453b-a5a6-b7e1b0e96102": {
        "a": "Décoder une fois avant de comparer, et surveiller le double encodage qu'un décodage laisse en %2e pour les équipes",
        "q": "Un paramètre file= arrive en ..%2f..%2fetc/passwd. Quelle est la leçon de détection ?",
        "wrong": [
          "Bloquer seulement la chaîne littérale ../ et sa forme Windows à barre inverse, sans décoder l'entrée d'abord dans la règle",
          "Faire confiance au navigateur pour normaliser le chemin reçu au quotidien dans ce contexte pour les équipes",
          "Comparer les octets bruts sans décoder l'entrée au préalable dans ce contexte pour les équipes sur le terrain"
        ],
        "x": "Le path traversal (T1083) se cache sous des formes encodées et à barres mixtes ; canonicalisez, puis confinez à un répertoire de base."
      },
      "06b94d82-542e-4a46-a1be-95be99308f69": {
        "a": "Volumétrique : requêtes par seconde très élevées ; slowloris : peu de requêtes tenant de nombreuses connexions",
        "q": "Dans le lab DDoS, comment distinguer un flood volumétrique de slowloris ?",
        "wrong": [
          "Volumétrique : peu de connexions longues ; slowloris : requêtes par seconde très élevées sur connexions réutilisées en continu",
          "Par le port source de chaque connexion ouverte vers la victime au quotidien dans ce contexte pour les équipes",
          "Par la méthode HTTP utilisée dans les requêtes de l'attaque dans ce contexte pour les équipes sur le terrain"
        ],
        "x": "Le lab expose peak_rps contre peak_concurrent contre total_requests, donc la métrique révélatrice diffère par attaque."
      },
      "637c5016-da6e-40f1-a279-8ca6aa8fdace": {
        "a": "Les flux/requêtes initiés dépassent largement ceux terminés pour les équipes",
        "q": "Le vecteur rapidreset du lab DDoS modélise CVE-2023-44487. Quelle est sa signature ?",
        "wrong": [
          "Une saturation de bande passante constante, de nombreuses sources à la fois au quotidien",
          "Des requêtes pour de nombreuses URL uniques sur le site visé au quotidien",
          "Une connexion longue durée tenue ouverte pendant des heures dans ce contexte"
        ],
        "x": "La métrique aborted_connections du lab grimpe pendant que total_requests reste bas ; en vrai HTTP/2, vous voyez HEADERS puis RST_STREAM."
      },
      "14c20096-0377-4843-81b0-0834f02a47b6": {
        "a": "connflood ouvre un socket neuf par requête ; volumétrique réutilise le keep-alive",
        "q": "connflood contre volumétrique — qu'est-ce qui les distingue chez la victime ?",
        "wrong": [
          "Ils envoient un trafic identique à la victime dans tous les cas dans la pratique au quotidien",
          "connflood utilise seulement des datagrammes UDP sans connexion au quotidien",
          "Le trafic volumétrique ne termine jamais un handshake complet dans ce contexte"
        ],
        "x": "Comparez total_connections à total_requests ; le renouvellement de connexions épuise la file d'acceptation et les ports éphémères."
      },
      "79fef7a9-30d7-4805-ba2d-9973d5307c30": {
        "a": "Il ne falsifie aucune IP source dans ses requêtes envoyées",
        "q": "Pourquoi le lab d'amplification peut-il mesurer un facteur mais jamais attaquer personne ?",
        "wrong": [
          "Il utilise TCP, qui ne peut pas atteindre une victime forgée ici",
          "Ses réponses sont chiffrées de bout en bout pour la sécurité",
          "Il tourne avec des droits administrateur sur la machine hôte"
        ],
        "x": "La vraie réflexion forge l'IP de la victime comme source de la requête ; sans falsification, vous étudiez le facteur en sécurité."
      },
      "5313b218-44e7-41cf-abe0-01de4d0e7bfb": {
        "a": "memcached sur UDP 11211, à 10 000x ou plus en pratique",
        "q": "Quel vecteur de réflexion UDP a le plus haut facteur d'amplification publié ?",
        "wrong": [
          "NTP monlist sur UDP 123, à environ 556x en pratique courante",
          "SSDP sur UDP 1900, à environ 31x en pratique courante ici",
          "DNS sur UDP 53, à environ 54x en pratique courante ici même"
        ],
        "x": "Le tableau d'amplification de la CISA liste memcached à 10 000x–51 000x, NTP monlist (UDP 123) à ~556x, SSDP (UDP 1900) ~31x et DNS (UDP 53) ~28x–54x."
      },
      "b835cedd-81f8-4dd1-a01f-3c6fd42c5406": {
        "a": "Une extension double ou incohérente avec le type réel",
        "q": "Dans le lab carte-cadeau, quel trait sur disque signale le leurre déguisé (T1036) ?",
        "wrong": [
          "Une taille de fichier inhabituellement grande pour son type ici",
          "Une extension .docx sur le fichier téléchargé par l'utilisateur",
          "Un attribut lecture seule sur le fichier téléchargé reçu ici"
        ],
        "x": "Corréléz un fichier téléchargé (MOTW / Zone.Identifier) avec une création de processus ultérieure où il s'exécute."
      },
      "13b123d8-ea18-43eb-9426-5028b3534583": {
        "a": "Event ID Sysmon 12/13 sur ...\\CurrentVersion\\Run, ou un diff Autoruns",
        "q": "L'étape de persistance du lab écrit une clé Run. Quelle télémétrie l'attrape ?",
        "wrong": [
          "Event ID Sysmon 3 (connexion réseau) du processus ayant défini la clé dans la pratique",
          "Un 404 dans les journaux du serveur web de l'entreprise ici au quotidien",
          "Une erreur de certificat TLS sur la connexion sortante visée dans ce contexte"
        ],
        "x": "Alertez sur les nouvelles valeurs Run/RunOnce qui lancent un interpréteur ou un fichier dans un chemin inscriptible par l'utilisateur."
      },
      "4bf55836-4065-4423-afda-9c32bd6dbd3b": {
        "a": "Event ID Security 4698, ou schtasks.exe en télémétrie processus pour les équipes",
        "q": "L'étape de persistance simule aussi une tâche planifiée. Quel est le journal révélateur ?",
        "wrong": [
          "Event ID 4624 (connexion réussie) du compte ayant créé la tâche dans la pratique au quotidien",
          "Une requête DNS vers le domaine de la tâche planifiée créée au quotidien dans ce contexte",
          "Une règle d'autorisation de pare-feu pour le trafic sortant dans ce contexte"
        ],
        "x": "Une nouvelle tâche avec déclencheur de connexion/démarrage lançant un script est une persistance classique ; baselinez les tâches et différez."
      },
      "589a5e59-432e-482e-b766-d6ef18ff6422": {
        "a": "Cherchez la périodicité des check-ins, pas le volume",
        "q": "Comment chassez-vous le beacon C2 du lab (T1071) ?",
        "wrong": [
          "Cherchez un gros téléchargement unique depuis le poste visé ici",
          "Cherchez un nouveau port aléatoire à chaque connexion sortante",
          "Cherchez une rafale de trafic suivie d'un long silence radio"
        ],
        "x": "Graphiquez les horodatages c2_beacon_sent régulièrement espacés ; peu d'octets plus haute régularité est le signal, même avec jitter."
      },
      "41c04dc3-a0fd-42cd-9a0c-1b5665e0d72d": {
        "a": "C'est le corrigé de l'exercice de détection du lab",
        "q": "À quoi sert l'écriture d'un fichier events.jsonl par chaque lab ?",
        "wrong": [
          "Il envoie les données capturées à l'instructeur du cours suivi",
          "Il stocke les identifiants utilisés dans le lab de détection",
          "C'est la charge utile de l'attaque simulée par le lab ici même"
        ],
        "x": "Lancez l'exercice, capturez avec Sysmon/EDR/Wireshark, puis comparez vos détections au rapport et à la détection."
      }
    }
  },
  "cy-vulns": {
    "title": "Types de vulnérabilités et mesures d'atténuation",
    "summary": "Des failles zero-day aux conditions de course : les catégories de failles évaluées dans Security+.",
    "cards": {
      "1a1409be-81e1-4927-84e3-cd86612c6643": {
        "a": "Une faille exploitée avant que le fournisseur la connaisse ou la corrige pour les équipes",
        "q": "Qu'est-ce qu'une vulnérabilité zero-day ?",
        "wrong": [
          "Une faille corrigée par le fournisseur mais que beaucoup d'organisations n'ont pas encore installée",
          "Une faille connue en attente de son correctif planifié ici au quotidien dans ce contexte",
          "Une faille avec du code d'exploit public disponible en ligne dans ce contexte pour les équipes"
        ],
        "x": "Aucun correctif n'existe encore — atténuez par isolation et surveillance."
      },
      "a4d944fa-f25d-4d39-99e5-0661795776f8": {
        "a": "Signaler une faille en privé et laisser au fournisseur le temps de corriger",
        "q": "Qu'est-ce que la divulgation responsable ?",
        "wrong": [
          "Vendre l'exploit à un courtier qui promet de le passer au fournisseur dans la pratique",
          "Garder le silence complet sur la faille découverte par hasard au quotidien",
          "Publier la faille le jour même de sa découverte publique ici dans ce contexte"
        ],
        "x": "Contre la divulgation complète : publier immédiatement."
      },
      "009f8312-947a-4c7f-b1e5-e91263f76ca6": {
        "a": "Écrire au-delà des limites d'un tampon pour corrompre la mémoire ou détourner l'exécution",
        "q": "Qu'est-ce qu'un dépassement de tampon ?",
        "wrong": [
          "Un disque qui se remplit jusqu'à ce que le programme ne puisse plus écrire ses fichiers temporaires",
          "Trop de connexions simultanées vers un serveur web exposé ici au quotidien dans ce contexte",
          "Une fonction récursive épuisant la pile d'appels du programme dans ce contexte pour les équipes"
        ],
        "x": "Atténué par les langages sûrs, ASLR, DEP/NX et les canaris de pile."
      },
      "c7785ef2-439b-47ba-891e-2e221748760f": {
        "a": "Randomise la disposition mémoire pour que les exploits ne trouvent pas leurs cibles",
        "q": "Qu'est-ce qu'ASLR ?",
        "wrong": [
          "Une valeur secrète placée sur la pile qui détecte les écrasements avant le retour d'une fonction",
          "Effacer la mémoire à l'arrêt pour que rien ne fuie du système au quotidien dans ce contexte",
          "Un plafond sur la mémoire qu'un processus peut utiliser ici dans ce contexte pour les équipes"
        ],
        "x": "Address Space Layout Randomization ; contourné via les fuites d'information."
      },
      "2cd9854a-2990-4107-ae00-3ed01113b3b4": {
        "a": "Exploiter l'écart entre un contrôle de sécurité et son usage",
        "q": "Qu'est-ce qu'une condition de course (TOCTOU) ?",
        "wrong": [
          "Deux paquets réseau arrivant dans le désordre et corrompant une session",
          "Un CPU trop lent pour finir une tâche dans les délais impartis",
          "Deux utilisateurs éditant le même document en même temps ici"
        ],
        "x": "Time-of-check to time-of-use : le contrôle passe, puis le fichier est échangé."
      },
      "b71874aa-bf8f-4bb8-84c8-41ab06e83391": {
        "a": "Insérer du SQL dans l'entrée pour manipuler la base de données",
        "q": "Qu'est-ce que l'injection SQL ?",
        "wrong": [
          "Une instruction mal écrite qui ralentit la base pour chaque utilisateur",
          "Une sauvegarde de base copiée hors site pour la reprise ici",
          "Une procédure stockée qui tourne selon un horaire planifié"
        ],
        "x": "Corrigez avec des requêtes paramétrées — ne concaténez jamais de chaînes SQL."
      },
      "cdf9c2d8-6734-42d7-9853-1cb7e7822281": {
        "a": "SQLi où l'attaquant déduit les données de réponses vrai/faux",
        "q": "Qu'est-ce que l'injection SQL aveugle ?",
        "wrong": [
          "Une requête que la base exécute sans l'écrire au journal d'audit",
          "Injection SQL transportée dans des paramètres chiffrés ici même",
          "Une requête planifiée pour tourner après minuit chaque nuit"
        ],
        "x": "Plus lente que la SQLi classique mais tout aussi dangereuse."
      },
      "e12a5037-bc44-4379-b661-2ccea5508d75": {
        "a": "Injecter des scripts qui s'exécutent dans les navigateurs des victimes",
        "q": "Qu'est-ce que le cross-site scripting (XSS) ?",
        "wrong": [
          "Un plugin navigateur qui injecte des publicités dans chaque page visitée",
          "Une faille côté serveur qui exécute des commandes OS ici même",
          "Une faille qui forge des requêtes depuis une victime connectée"
        ],
        "x": "Vole des sessions ; corrigez par encodage de sortie et Content Security Policy."
      },
      "ade88310-520a-460b-a360-a39ddf7c5c05": {
        "a": "Stocké : sur serveur ; réfléchi : une requête ; DOM : JS côté client",
        "q": "XSS stocké contre réfléchi contre DOM ?",
        "wrong": [
          "Le stocké dure une requête ; le réfléchi persiste sur le serveur dans la pratique",
          "Le XSS DOM tourne sur le serveur, pas sur le client visé ici au quotidien",
          "Ce sont trois noms pour exactement la même attaque web ici dans ce contexte"
        ],
        "x": "Le stocké est le pire : chaque visiteur est touché."
      },
      "d07a61de-48c7-40fa-b994-26002d2c958d": {
        "a": "Tromper un navigateur connecté pour des actions non voulues pour les équipes",
        "q": "Qu'est-ce que le CSRF ?",
        "wrong": [
          "Voler un cookie de session via un script injecté et le réutiliser ailleurs au quotidien",
          "Planter un jeton de session forgé dans le navigateur victime au quotidien",
          "Phisher le mot de passe de l'utilisateur via un faux formulaire dans ce contexte"
        ],
        "x": "Les jetons anti-CSRF et les cookies SameSite l'atténuent."
      },
      "b623e7d1-1dd2-4139-9416-177fc4dcbe40": {
        "a": "Parseurs XML résolvant des entités externes pour lire des fichiers ou déclencher SSRF",
        "q": "Qu'est-ce que XXE ?",
        "wrong": [
          "Un schéma XML qui définit quelles balises un document peut contenir dans la pratique au quotidien",
          "Cacher du code malveillant dans des commentaires XML du fichier au quotidien dans ce contexte",
          "Un sitemap XML qui liste chaque page du site web concerné dans ce contexte pour les équipes"
        ],
        "x": "Désactivez la résolution d'entités externes ; préférez JSON."
      },
      "bbbbdf7c-518f-4a3e-b0d4-b978908c3148": {
        "a": "Capturer des données valides — comme un jeton d'auth — et les renvoyer",
        "q": "Qu'est-ce qu'une attaque par rejeu ?",
        "wrong": [
          "Restaurer une vieille sauvegarde sur les données actuelles, perdant les changements",
          "Renvoyer un e-mail de réinitialisation de mot de passe ici au quotidien",
          "Relancer une transaction échouée dans le système de paiement dans ce contexte"
        ],
        "x": "Atténuez avec nonces et horodatages."
      },
      "2d6ab43c-29c2-4b78-8d68-cfff236b9116": {
        "a": "Forcer une victime à utiliser un ID de session connu de l'attaquant pour les équipes",
        "q": "Qu'est-ce que la fixation de session ?",
        "wrong": [
          "Un délai de session qui déconnecte les utilisateurs après trente minutes d'inactivité",
          "Corriger un bug dans la gestion des sessions de l'application au quotidien",
          "Une règle de pare-feu épinglée à une session précise ici même dans ce contexte"
        ],
        "x": "Régénérez les ID de session à la connexion."
      },
      "8bb22b73-511a-48e5-a541-1e170a6f3c4a": {
        "a": "Forcer une crypto plus faible, par ex. dépouiller TLS en HTTP",
        "q": "Qu'est-ce qu'une attaque par rétrogradation ?",
        "wrong": [
          "Revenir à la version précédente de l'application après une mise à jour ratée",
          "Deviner un mot de passe faible par force brute automatisée au quotidien",
          "Désactiver les droits administrateur d'un utilisateur du système"
        ],
        "x": "HSTS et l'imposition de version de protocole l'atténuent."
      },
      "1b23d679-50d0-4360-a882-852abb1fe1f2": {
        "a": "Extraire des secrets du timing, de la puissance ou du cache",
        "q": "Qu'est-ce qu'une attaque par canal auxiliaire ?",
        "wrong": [
          "Une réponse lente causée par la congestion réseau entre deux sites",
          "Un canal caché utilisé pour faire sortir des données en douce",
          "Injecter du code via un port inutilisé du serveur exposé ici"
        ],
        "x": "Spectre et Meltdown abusaient de l'exécution spéculative CPU (atténué par microcode, isolation des tables de pages noyau et barrières compilateur) ; le code à temps constant défend la crypto contre le timing."
      },
      "462fa952-cc2f-4c7d-9434-f867c5620e29": {
        "a": "Arithmétique qui boucle, corrompant tailles et allocations pour les équipes",
        "q": "Qu'est-ce qu'un dépassement d'entier ?",
        "wrong": [
          "Une erreur d'arrondi qui perd une fraction de centime à chaque transaction au quotidien",
          "Un fichier trop grand pour tenir sur le disque de stockage au quotidien",
          "Un nombre trop grand pour s'afficher à l'écran de l'utilisateur dans ce contexte"
        ],
        "x": "Une primitive classique de corruption mémoire."
      },
      "47d212ae-faf4-44c8-8381-6a68e0b862d8": {
        "a": "Utiliser la mémoire après libération, laissant les attaquants la contrôler",
        "q": "Qu'est-ce que use-after-free ?",
        "wrong": [
          "Un programme qui ne rend jamais la mémoire inutile, utilisant lentement toute la RAM",
          "Un bloc libéré rendu au pool mémoire du système d'exploitation au quotidien",
          "Une liste libre de blocs en attente de réutilisation par l'app dans ce contexte"
        ],
        "x": "Une primitive courante d'exploit navigateur."
      },
      "ec98d851-b5ae-4ef1-b422-67fe191ff196": {
        "a": "Manipuler les requêtes d'annuaire via une entrée non assainie pour les équipes",
        "q": "Qu'est-ce que l'injection LDAP ?",
        "wrong": [
          "Un travail nocturne qui copie les utilisateurs RH dans l'annuaire sans validation",
          "Exporter chaque utilisateur de l'annuaire vers un fichier plat au quotidien",
          "Une recherche rapide contre le catalogue global de l'annuaire dans ce contexte"
        ],
        "x": "Même famille de correction que SQLi : requêtes paramétrées et échappées."
      },
      "1ce544a6-60c9-40a0-bf6f-a799700b3abc": {
        "a": "Injecter une syntaxe de template qui s'exécute sur le serveur en environnement réel",
        "q": "Qu'est-ce que l'injection de template côté serveur (SSTI) ?",
        "wrong": [
          "Une mise en page HTML que le serveur remplit de contenu ici dans la pratique",
          "Un publipostage rempli depuis un tableur de contacts clients pour les équipes pour les équipes",
          "Injecter un script dans un template e-mail qui tourne chez le destinataire sur le terrain"
        ],
        "x": "Peut escalader en exécution de code à distance ; sandboxez les templates."
      },
      "846654fc-fcdb-4e5d-8ac4-01ee2ac396b9": {
        "a": "Désynchroniser front-end et back-end pour empoisonner les requêtes",
        "q": "Qu'est-ce que le HTTP request smuggling ?",
        "wrong": [
          "Empoisonner un cache partagé pour servir une réponse malveillante stockée",
          "Tunneliser HTTP dans des requêtes DNS vers l'extérieur ici au quotidien",
          "Un proxy lent qui retarde les requêtes des utilisateurs ici"
        ],
        "x": "Désyncs CL.TE et TE.CL ; corrigez par un parsing strict."
      },
      "5c871295-b309-40b8-9f11-3bc68a7af17f": {
        "a": "JavaScript : polluer Object.prototype pour altérer le comportement de l'app",
        "q": "Qu'est-ce que la prototype pollution ?",
        "wrong": [
          "Remplir un cache partagé d'entrées périmées servies au mauvais utilisateur dans la pratique",
          "Injecter du SQL via un objet JavaScript de l'application web au quotidien",
          "Une fuite mémoire dans un moteur JavaScript du navigateur ici dans ce contexte"
        ],
        "x": "Gelez les prototypes et validez les clés de fusion."
      },
      "e44614ac-3a6b-41b1-96db-9cff60e5b26a": {
        "a": "Une app redirigeant vers une URL attaquant via un paramètre",
        "q": "Qu'est-ce qu'une redirection ouverte ?",
        "wrong": [
          "Un raccourcisseur d'URL qui transforme les liens longs en minuscules",
          "Renvoyer les utilisateurs à la page d'où ils venaient après connexion",
          "Une redirection de HTTP vers HTTPS pour la sécurité du site"
        ],
        "x": "Carburant de phishing : liste d'autorisation des cibles de redirection."
      },
      "dab723d0-37fc-4b5b-9911-288febdb5a4d": {
        "a": "Un calque transparent trompant les clics vers des actions cachées pour les équipes",
        "q": "Qu'est-ce que le clickjacking ?",
        "wrong": [
          "Une fenêtre pop-up qui s'ouvre sur la page quand l'utilisateur clique n'importe où au quotidien",
          "Un bouton que la page garde invisible jusqu'au survol souris au quotidien dans ce contexte",
          "Un malware qui enregistre les clics de souris de l'utilisateur dans ce contexte"
        ],
        "x": "X-Frame-Options et frame-ancestors l'atténuent."
      },
      "0e84d0ee-7c1a-4a6a-b25d-77ac4feb5ebf": {
        "a": "Revendiquer un enregistrement DNS pendant pointant vers un service mort",
        "q": "Qu'est-ce que la prise de sous-domaine ?",
        "wrong": [
          "Un attaquant réécrivant des enregistrements DNS vivants vers son serveur",
          "Un domaine acheté et parqué avec des publicités affichées ici",
          "Enregistrer des noms de domaine sosies de marques connues ici"
        ],
        "x": "Auditez les enregistrements DNS contre les ressources réelles."
      },
      "edbb5ef6-55c3-4c6a-8fd3-281e6af86a24": {
        "a": "Corrompre les caches des résolveurs pour rediriger le trafic pour les équipes",
        "q": "Qu'est-ce que l'empoisonnement de cache DNS ?",
        "wrong": [
          "Un vieil enregistrement DNS gardé passé son TTL par un résolveur mal configuré",
          "Une entrée locale du fichier hosts sur un poste de travail au quotidien",
          "Enregistrer un domaine similaire à celui de la victime visée dans ce contexte"
        ],
        "x": "DNSSEC et les ports sources randomisés l'atténuent."
      },
      "ce031678-c8e7-4c2b-89af-89461e5a9b22": {
        "a": "Empoisonner les tables ARP pour intercepter le trafic LAN pour les équipes",
        "q": "Qu'est-ce que l'ARP spoofing ?",
        "wrong": [
          "Une entrée ARP statique configurée à la main sur un commutateur pour épingler une passerelle",
          "Usurper une adresse MAC pour contourner la sécurité de port au quotidien dans ce contexte",
          "Inonder la table MAC d'un commutateur du réseau local ici dans ce contexte"
        ],
        "x": "Dynamic ARP Inspection l'atténue."
      },
      "390d70b2-cc96-44df-9c61-9e6b8daad5c9": {
        "a": "Relayer ou altérer secrètement le trafic entre deux parties pour les équipes",
        "q": "Qu'est-ce qu'une attaque man-in-the-middle ?",
        "wrong": [
          "Un tap réseau qui copie le trafic entre deux parties pour surveillance légale",
          "Un proxy direct par lequel le personnel navigue au bureau ici au quotidien",
          "Rejouer des paquets capturés plus tard contre le système visé dans ce contexte"
        ],
        "x": "L'authentification mutuelle et l'épinglage de certificat l'atténuent."
      },
      "b6020976-853a-4012-8d48-a3822cd169df": {
        "a": "Autoriser le connu bon ; refuser le connu mauvais — l'autorisation gagne",
        "q": "Validation d'entrée liste d'autorisation contre liste de refus ?",
        "wrong": [
          "La liste de refus gagne parce qu'elle bloque chaque chaîne d'attaque connue",
          "Ce sont exactement la même approche de validation d'entrée ici",
          "Aucune n'est utile ; seul l'encodage de sortie fonctionne ici"
        ],
        "x": "Les listes de refus manquent toujours le prochain contournement."
      },
      "3a478541-b04b-4363-b51b-975b4c32f9a2": {
        "a": "Échapper les données pour leur contexte afin qu'elles ne s'exécutent pas",
        "q": "Qu'est-ce que l'encodage de sortie ?",
        "wrong": [
          "Choisir le jeu de caractères qu'une page utilise pour afficher le texte dans la pratique",
          "Un filtre qui bloque les mots interdits dans les entrées ici au quotidien",
          "Chiffrer la sortie avant de l'envoyer au navigateur client dans ce contexte"
        ],
        "x": "La correction XSS : encodez pour HTML, JS ou URL selon le cas."
      },
      "9fca8864-ff15-423a-92ef-de1aa1fe6964": {
        "a": "Séparer le code SQL des données pour que l'entrée ne devienne jamais du code",
        "q": "Qu'est-ce que les requêtes paramétrées ?",
        "wrong": [
          "Mettre les résultats en cache pour que la base ne soit jamais touchée par l'entrée",
          "Échapper les apostrophes dans l'entrée utilisateur du formulaire au quotidien",
          "Une procédure stockée bâtie de chaînes concaténées à la main dans ce contexte"
        ],
        "x": "La correction définitive de l'injection SQL."
      },
      "6041a79c-28ea-4a37-b1d0-bc2f0a737adf": {
        "a": "N'accorder que l'accès nécessaire à la tâche précise",
        "q": "Qu'est-ce que le moindre privilège ?",
        "wrong": [
          "Accorder l'accès à tout le monde pour que personne ne soit bloqué",
          "N'accorder l'accès à personne dans tout le système concerné",
          "Un compte administrateur partagé par toute l'équipe projet ici"
        ],
        "x": "Il limite le rayon d'impact de toute compromission."
      },
      "92836d40-9c55-4b64-ab4e-41d15d6f8fbc": {
        "a": "Des contrôles en couches pour qu'un échec ne soit jamais fatal",
        "q": "Qu'est-ce que la défense en profondeur ?",
        "wrong": [
          "Un grand pare-feu périmétrique autour de tout le réseau ici",
          "Un seul contrôle assez fort pour ne jamais échouer sous aucune attaque",
          "Une porte verrouillée sur la salle des serveurs du bâtiment"
        ],
        "x": "Pare-feu plus corrections plus EDR plus sauvegardes — pas une boîte magique."
      },
      "11ec6cf1-5811-44af-b35f-3d39faa0616f": {
        "a": "Retirer services, ports et code inutiles du système visé pour les équipes",
        "q": "Qu'est-ce que la réduction de surface d'attaque ?",
        "wrong": [
          "Ajouter plus de pare-feux devant chaque service pour bloquer les attaquants",
          "Ajouter plus de capteurs de surveillance sur le réseau interne",
          "Ajouter plus de logiciels de sécurité sur les hôtes du parc dans ce contexte"
        ],
        "x": "Vous ne pouvez pas exploiter ce qui n'est pas là."
      },
      "7a6f05b4-79ba-44f1-8a98-d48c3fac62d9": {
        "a": "Cacher les détails échoue dès qu'ils sont découverts",
        "q": "Pourquoi la « sécurité par l'obscurité » ne suffit-elle pas ?",
        "wrong": [
          "Elle suffit si les détails sont bien cachés aux attaquants ici",
          "Elle arrête les attaquants de façon permanente et définitive",
          "Elle arrête les initiés qui ne peuvent pas voir les détails"
        ],
        "x": "Principe de Kerckhoffs : le système doit être sûr même entièrement connu."
      },
      "0cc89182-2ad4-4502-8364-549c4a0b37b1": {
        "a": "Horaire routinier pour les corrections normales ; hors bande pour les exploits critiques actifs",
        "q": "Cadence de correction contre correction d'urgence ?",
        "wrong": [
          "Tout corriger immédiatement à chaque sortie, sans aucun test préalable dans la pratique au quotidien",
          "Corriger une fois par an selon un horaire fixe et rigide ici au quotidien dans ce contexte",
          "Corriger seulement après une compromission confirmée du système dans ce contexte"
        ],
        "x": "La criticité et l'exploitation écrasent le calendrier."
      },
      "cf708257-4c14-46b1-8188-68f878e87fb3": {
        "a": "Règle WAF/IPS protégeant une faille jusqu'à sa correction",
        "q": "Qu'est-ce que la correction virtuelle ?",
        "wrong": [
          "Un hotfix fournisseur appliqué en production sans redémarrage",
          "Un faux correctif utilisé pour piéger les attaquants curieux",
          "Restaurer depuis une sauvegarde d'avant la faille découverte"
        ],
        "x": "Gagne du temps pour les systèmes hérités incorrigibles."
      }
    }
  },
  "cy-cloud-arch": {
    "title": "Modèles cloud et sécurité de la virtualisation",
    "summary": "Responsabilité partagée, hyperviseurs, conteneurs et confiance zéro.",
    "cards": {
      "1e9deb32-e6d7-425e-96ae-9e3171b1b92e": {
        "q": "IaaS contre PaaS contre SaaS, en une ligne chacun ?",
        "a": "IaaS : gérer l'OS et au-dessus ; PaaS : code+données ; SaaS : données+accès",
        "x": "Plus on monte dans la pile, moins on contrôle.",
        "wrong": [
          "IaaS : le fournisseur gère l'OS ; PaaS : vous gérez l'OS ; SaaS : vous gérez le code",
          "SaaS : vous hébergez le logiciel sur vos propres serveurs",
          "IaaS : uniquement les outils de messagerie et de collaboration"
        ]
      },
      "92b4a3b6-299b-429d-ac59-396c0fa10205": {
        "q": "Responsabilité partagée en IaaS : qui sécurise quoi ?",
        "a": "Le fournisseur sécurise le matériel et l'hyperviseur ; vous sécurisez l'OS, les applications, les données et les accès",
        "x": "Mal configurer votre moitié cause la plupart des compromissions cloud.",
        "wrong": [
          "Le fournisseur sécurise tout, y compris votre OS et vos données",
          "Le fournisseur sécurise l'OS ; vous ne sécurisez que les données",
          "La responsabilité est optionnelle et peut être laissée au fournisseur"
        ]
      },
      "8b5c98ae-206e-4df5-a37d-4eee64eaebdb": {
        "q": "Responsabilité partagée en SaaS : qu'est-ce qui reste VOTRE travail ?",
        "a": "Les utilisateurs, les accès, la classification des données et les réglages de partage",
        "x": "Le fournisseur sécurise presque tout le reste.",
        "wrong": [
          "Rien : le fournisseur SaaS gère les utilisateurs, les données et chaque réglage",
          "Le matériel physique",
          "L'hyperviseur"
        ]
      },
      "27356f73-b13e-49e7-8c81-b4a3ab404c22": {
        "q": "Cloud public contre privé contre hybride contre communautaire ?",
        "a": "Public : partagé multilocataire ; privé : dédié ; hybride : les deux ; communautaire : partagé par des pairs",
        "x": "L'hybride est la réalité courante des entreprises.",
        "wrong": [
          "Le cloud communautaire est ouvert à tous ; le cloud public est partagé par des pairs",
          "Le cloud privé est multilocataire ; le public est dédié",
          "L'hybride affaiblit toujours la sécurité"
        ]
      },
      "c8ef0c0f-db15-4343-9e19-61c91a41abd9": {
        "q": "Qu'est-ce que la migration « lift and shift » ?",
        "a": "Déplacer les charges de travail vers le cloud sans les modifier",
        "x": "Rapide — mais elle emporte les faiblesses du sur-site.",
        "wrong": [
          "Réécrire chaque charge pour utiliser des services managés natifs du cloud avant de la déplacer",
          "Ramener les charges du cloud vers le sur-site",
          "Retirer les serveurs au lieu de les migrer"
        ]
      },
      "14a3a859-5c09-4d22-b532-9385301a5fd1": {
        "q": "Cloud contre sur-site : le compromis de sécurité ?",
        "a": "Le cloud apporte l'échelle et des contrôles managés, mais un destin partagé et un risque de configuration",
        "x": "Vous échangez le contrôle physique contre l'agilité.",
        "wrong": [
          "Le cloud est toujours plus sûr par défaut, car le fournisseur gère la sécurité",
          "Le sur-site est toujours plus sûr",
          "Il n'y a aucun compromis de sécurité"
        ]
      },
      "a51ab2cc-3f1f-43f7-a000-83b197a20cb3": {
        "q": "Quelle est la cause n° 1 des compromissions cloud ?",
        "a": "La mauvaise configuration : buckets publics, groupes de sécurité ouverts, clés exposées",
        "x": "Automatisez les garde-fous pour que la voie sûre soit le défaut.",
        "wrong": [
          "Des exploits zero-day contre l'hyperviseur et le matériel partagé du fournisseur",
          "Des initiés malveillants chez le fournisseur cloud",
          "Des attaques DDoS contre le fournisseur"
        ]
      },
      "a61af466-ab9e-41f6-8c43-f62c6a66b3fd": {
        "q": "Qu'est-ce que le CSPM ?",
        "a": "Gestion de la posture de sécurité cloud : analyse continue des mauvaises configurations",
        "x": "Il signale le bucket public avant que les attaquants le trouvent.",
        "wrong": [
          "Un pare-feu devant les charges cloud qui bloque le trafic malveillant en ligne",
          "Une alerte de facturation pour des dépenses inattendues",
          "Un rapport de conformité trimestriel"
        ]
      },
      "c992a4d2-a5a6-4522-af35-77be754966b5": {
        "q": "Hyperviseur de type 1 contre type 2 ?",
        "a": "Type 1 : métal nu ; type 2 : sur un OS hôte",
        "x": "ESXi et Hyper-V contre VirtualBox et VMware Workstation.",
        "wrong": [
          "Le type 1 tourne sur un OS hôte ; le type 2 tourne sur le métal nu",
          "Le type 2 surpasse toujours le type 1",
          "Les hyperviseurs de type 2 ne font tourner que des conteneurs"
        ]
      },
      "4a7ac221-f385-487e-894a-071218d28b95": {
        "q": "Qu'est-ce que la prolifération de VM ?",
        "a": "Des VM non suivies qui s'accumulent sans propriétaires ni correctifs",
        "x": "Des VM inconnues sont des VM non corrigées.",
        "wrong": [
          "Des VM qui grandissent jusqu'à consommer tout le disque et la mémoire de l'hôte",
          "Des VM réglées pour une performance maximale",
          "Prendre trop d'instantanés d'une seule VM"
        ]
      },
      "35787613-87e1-40f7-a84a-7293eec92480": {
        "q": "Qu'est-ce que l'évasion de VM ?",
        "a": "S'échapper d'un invité vers l'hyperviseur ou l'hôte",
        "x": "Rare mais catastrophique : une faille compromet chaque locataire.",
        "wrong": [
          "Une VM qui migre à chaud vers un autre hôte pendant la maintenance",
          "Éteindre une VM de façon inattendue",
          "Redémarrer un invité pour dégager un service bloqué"
        ]
      },
      "812f9376-c3d8-40ef-b29e-f276982639bf": {
        "q": "Conteneur contre VM : la différence de frontière de sécurité ?",
        "a": "Les VM isolent via l'hyperviseur ; les conteneurs partagent le noyau de l'hôte",
        "x": "Un bug du noyau fait échapper chaque conteneur de l'hôte.",
        "wrong": [
          "Les conteneurs isolent via un hyperviseur ; les VM partagent le noyau de l'hôte",
          "Elles ont une isolation identique",
          "Les VM partagent un noyau entre invités"
        ]
      },
      "277c3982-5232-44e1-a8a2-810445656f6b": {
        "q": "Pourquoi les images de conteneurs gonflées comptent-elles ?",
        "a": "Elles livrent des CVE connus dans des paquets inutilisés",
        "x": "Utilisez des images minimales ou distroless et analysez en CI.",
        "wrong": [
          "Elles échouent à se construire au déploiement",
          "La taille de l'image n'a aucun impact de sécurité",
          "Elles n'augmentent que les coûts de stockage du registre"
        ]
      },
      "de876a46-a71d-4ebd-9232-aa0fcedb9f25": {
        "q": "Pourquoi exécuter les conteneurs en non-root ?",
        "a": "Une évasion en root possède l'hôte",
        "x": "Associez à des systèmes de fichiers en lecture seule.",
        "wrong": [
          "Les conteneurs root sont isolés par défaut, donc cela ne compte pas",
          "Il n'y a aucune raison de sécurité",
          "Les conteneurs non-root démarrent plus vite"
        ]
      },
      "ffd4f2b5-47b7-4737-8761-f9d4bcf1ce7c": {
        "q": "À quoi sert le RBAC Kubernetes ?",
        "a": "Un accès au moindre privilège aux ressources du cluster",
        "x": "Pas de cluster-admin pour les robots CI.",
        "wrong": [
          "Limiter combien de pods chaque nœud peut exécuter pour qu'un locataire n'affame pas les autres",
          "Chiffrer le trafic entre pods",
          "Accélérer les déploiements"
        ]
      },
      "2aab81b4-0237-458f-a1fd-ec81fd18d6e9": {
        "q": "Qu'est-ce qu'un maillage de services ?",
        "a": "mTLS et politique entre microservices, par ex. Istio ou Linkerd",
        "x": "Il chiffre le trafic est-ouest par défaut.",
        "wrong": [
          "Une file de messages qui tamponne les tâches entre services",
          "Une passerelle API pour le trafic entrant dans le cluster",
          "Un répartiteur de charge qui étale les requêtes également entre réplicas"
        ]
      },
      "b8b41002-3ed1-4f05-ad13-9e50145f9d16": {
        "q": "Serverless (FaaS) : quel est le piège de sécurité ?",
        "a": "Une énorme surface d'attaque par les dépendances ; éphémère ne veut pas dire invisible",
        "x": "Analysez les fonctions comme tout code ; limitez les rôles IAM par fonction.",
        "wrong": [
          "Les fonctions sont éphémères, donc elles n'exigent aucune revue de sécurité",
          "Il n'y a aucun code à analyser en serverless",
          "Les fonctions inactives fuient leur mémoire vers l'appelant suivant"
        ]
      },
      "b6167618-7ed7-4fc4-a3f5-b6e34e79e765": {
        "q": "Pourquoi le service de métadonnées cloud est-il dangereux ?",
        "a": "Une SSRF vers 169.254.169.254 peut fuiter des identifiants IAM",
        "x": "Imposez IMDSv2, qui exige un jeton.",
        "wrong": [
          "Il est joignable depuis Internet sans authentification",
          "Il stocke le mot de passe de chaque instance en clair",
          "Il est sûr, car seule l'instance peut le joindre"
        ]
      },
      "26c5619f-d516-4820-ac00-3381233daeaa": {
        "q": "Zone de disponibilité contre région ?",
        "a": "Une AZ est un centre de données isolé ; une région regroupe des AZ",
        "x": "Étalez les charges entre AZ pour la résilience.",
        "wrong": [
          "Ce sont la même chose",
          "Une région est un rack de serveurs dans un seul bâtiment de centre de données",
          "Une AZ est un sous-réseau dans une région"
        ]
      },
      "49d18b21-da95-49f4-b0d1-a80fed029a9e": {
        "q": "Qu'est-ce que la résidence des données ?",
        "a": "L'exigence légale que les données restent dans certaines géographies",
        "x": "Choisissez les régions pour satisfaire le RGPD et les contrats.",
        "wrong": [
          "L'adresse postale du centre de données hébergeant les serveurs",
          "Une seconde région détenant des copies de sauvegarde",
          "Là où le fournisseur cloud a son siège"
        ]
      },
      "04fd284d-298a-4361-bf43-5f94646851f6": {
        "q": "Qu'est-ce qu'une image dorée ?",
        "a": "Un modèle de VM ou de conteneur durci et pré-approuvé",
        "x": "Construisez une fois, analysez-la, déployez-la partout.",
        "wrong": [
          "Une VM en marche gelée en pleine tâche pour reprendre plus tard",
          "L'image par défaut du marché du fournisseur",
          "Une sauvegarde des données de production"
        ]
      },
      "fb7fe9f8-0cdc-4ed8-a9c9-cd93b7d539ac": {
        "q": "Qu'est-ce que l'infrastructure immuable ?",
        "a": "Ne jamais corriger les systèmes en marche — les remplacer par de nouvelles images",
        "x": "Elle tue la dérive de configuration et la persistance des attaquants.",
        "wrong": [
          "Monter chaque disque en lecture seule pour que rien ne puisse s'écrire",
          "Ne jamais mettre à jour les systèmes en marche",
          "Verrouiller les serveurs pour que personne ne puisse se connecter"
        ]
      },
      "1b8d03c5-345c-42b5-9da2-317be2484a3a": {
        "q": "Sécurité IaC : que recherchez-vous ?",
        "a": "Les mauvaises configurations dans Terraform ou CloudFormation avant le déploiement",
        "x": "Checkov et tfsec tournent en CI.",
        "wrong": [
          "Les variables inutilisées dans les modèles",
          "Les fautes d'orthographe dans les noms et étiquettes de ressources avant l'application du plan",
          "Les ports ouverts sur les serveurs en marche uniquement"
        ]
      },
      "6479c055-e610-4d68-91be-7dfaa931a359": {
        "q": "Secrets dans les images ou dépôts : quelle est la règle ?",
        "a": "Ne jamais les intégrer — les injecter à l'exécution depuis un coffre",
        "x": "Utilisez un gestionnaire de secrets, pas des fichiers d'environnement dans git.",
        "wrong": [
          "Les intégrer convient si le dépôt est privé",
          "Chiffrez le dépôt et gardez les secrets dedans",
          "Faites tourner les secrets intégrés une fois par an"
        ]
      },
      "e58015b8-5a1b-432a-b6ae-6b826c0f42b5": {
        "q": "Qu'est-ce qu'un CASB ?",
        "a": "Un courtier de sécurité d'accès cloud entre les utilisateurs et les services cloud",
        "x": "Il découvre l'informatique fantôme et impose la DLP.",
        "wrong": [
          "Un pare-feu cloud qui protège les charges IaaS",
          "Un service de stockage cloud pour fichiers synchronisés",
          "Une autorité de certification pour applications cloud"
        ]
      },
      "ced008b7-d1e8-4b61-999b-2ce5739f0e2d": {
        "q": "Qu'est-ce que SASE ?",
        "a": "Secure Access Service Edge (bord de service d'accès sécurisé)",
        "x": "SASE fait converger le réseau (SD-WAN) avec le bord de services de sécurité (ZTNA, passerelle web sécurisée, CASB, pare-feu en service), livré depuis le cloud.",
        "wrong": [
          "Une passerelle VPN pour le personnel distant",
          "Un lien SD-WAN entre succursales",
          "Un seul boîtier matériel dans chaque succursale"
        ]
      },
      "660f7d16-2293-40d9-bc15-f3f053b3415f": {
        "q": "Qu'est-ce que l'architecture confiance zéro ?",
        "a": "Ne jamais faire confiance, toujours vérifier",
        "x": "Supposer la compromission ; vérifier explicitement.",
        "wrong": [
          "Faire confiance à tout dans le réseau",
          "Un pare-feu de nouvelle génération",
          "Un périmètre plus fort"
        ]
      },
      "639b7c32-269e-4e77-bdf7-2dbc0efe4128": {
        "q": "Confiance zéro contre VPN traditionnel ?",
        "a": "Le VPN fait confiance au réseau ; la confiance zéro vérifie chaque requête",
        "x": "ZTNA remplace l'accès VPN plat.",
        "wrong": [
          "Un VPN vérifie chaque requête ; la confiance zéro fait confiance au réseau",
          "Un VPN est déjà de la confiance zéro",
          "La confiance zéro exige un VPN pour chaque requête"
        ]
      },
      "623250b1-a4f7-4c18-b075-f167a45d104b": {
        "q": "Qu'est-ce que la microsegmentation dans le cloud ?",
        "a": "Des politiques réseau par charge de travail limitant le mouvement latéral",
        "x": "Un niveau web compromis ne peut pas joindre le niveau base de données.",
        "wrong": [
          "Diviser le VPC en quelques grands sous-réseaux pour web, app et base de données",
          "Exécuter les charges sur de très petites instances",
          "Exécuter un processus par VM"
        ]
      },
      "fe267f7c-05a0-44ff-8130-4e0d0daeba0b": {
        "q": "Pourquoi limiter les rôles IAM par fonction en serverless ?",
        "a": "Une fonction compromise ne détient alors que des permissions minimales",
        "x": "Contrôle du rayon d'impact pour le code éphémère.",
        "wrong": [
          "Cela fait tourner les fonctions plus vite",
          "Cela baisse la facture cloud",
          "Cela rend chaque fonction impossible à compromettre d'emblée"
        ]
      }
    }
  },
  "cy-net-arch": {
    "title": "Architecture réseau et segmentation",
    "summary": "DMZ, VLAN, bastions, pots de miel et topologies sécurisées.",
    "cards": {
      "6c928094-44b7-4203-b7f5-631a96efa5bf": {
        "q": "Qu'est-ce qu'une DMZ ?",
        "a": "Un réseau tampon entre Internet non fiable et le LAN interne",
        "x": "Protégée par un pare-feu des deux côtés.",
        "wrong": [
          "Un tunnel chiffré qui laisse le personnel distant joindre le LAN",
          "Un réseau Wi-Fi invité pour les visiteurs",
          "Le réseau interne derrière le pare-feu"
        ]
      },
      "9379c41b-9155-4a9d-808b-6734d1e81051": {
        "q": "Qu'est-ce qui appartient à une DMZ — et qu'est-ce qui n'y va jamais ?",
        "a": "Serveurs web, relais de messagerie, concentrateurs VPN dedans ; bases de données jamais",
        "x": "Si l'hôte DMZ tombe, la base de données reste à l'intérieur.",
        "wrong": [
          "Tout ce qui fait face à Internet, y compris les serveurs de bases de données",
          "Rien ; les services restent à l'intérieur",
          "Seul le niveau base de données"
        ]
      },
      "33bad1ec-c40b-474d-8cec-e948f7d6e6d5": {
        "q": "VLAN contre sous-réseau ?",
        "a": "VLAN : séparation de diffusion couche 2 ; sous-réseau : adressage couche 3",
        "x": "Souvent appariés 1:1 ; le double étiquetage permet le saut de VLAN.",
        "wrong": [
          "Les VLAN routent le trafic entre réseaux ; les sous-réseaux non",
          "Un VLAN et un sous-réseau sont la même chose",
          "Les sous-réseaux séparent les diffusions à la couche 2"
        ]
      },
      "39089f23-3377-4fc3-a0a4-eec94e39ab70": {
        "q": "À quoi sert la segmentation du réseau ?",
        "a": "Limiter le mouvement latéral et le rayon d'impact",
        "x": "Un portable RH compromis ne devrait jamais joindre l'OT.",
        "wrong": [
          "Économiser les adresses IP pour que l'espace d'adressage dure plus longtemps",
          "Cacher les serveurs de chaque scanner",
          "Améliorer la bande passante entre bâtiments"
        ]
      },
      "a554d7c7-69a0-4395-bba0-b56af52a6558": {
        "q": "Qu'est-ce que la microsegmentation ?",
        "a": "Des politiques par charge de travail, jusqu'aux hôtes individuels",
        "x": "Réseau confiance zéro : chaque flux exige une règle explicite.",
        "wrong": [
          "Diviser le réseau en quelques grands VLAN",
          "Un pare-feu au bord du réseau",
          "Un pare-feu hôte sur chaque machine sans politique centrale"
        ]
      },
      "ef33ff2f-ded5-4ef9-845a-66c1fd248346": {
        "q": "Qu'est-ce qu'un serveur de rebond (hôte bastion) ?",
        "a": "Un point d'entrée unique et durci vers les réseaux d'administration",
        "x": "Protégez-le par MFA, journalisez tout, listez les sources autorisées.",
        "wrong": [
          "Un répartiteur de charge qui étale le trafic entre serveurs",
          "Un concentrateur VPN pour le personnel distant",
          "Un serveur de fichiers pour outils d'administration"
        ]
      },
      "f879b198-baf1-43af-801c-12a0815deb0c": {
        "q": "Pourquoi ne pas faire de RDP vers les serveurs directement depuis les VLAN utilisateurs ?",
        "a": "Cela expose le plan de gestion à chaque portable compromis",
        "x": "Faites passer tout accès admin par le bastion.",
        "wrong": [
          "C'est la façon normale dont les admins travaillent",
          "RDP est chiffré de bout en bout, donc l'exposer aux VLAN utilisateurs est sûr",
          "C'est trop lent sur les VLAN utilisateurs"
        ]
      },
      "5e73a41c-136d-44a6-9880-37e6ed114775": {
        "q": "Qu'est-ce qu'un pot de miel ?",
        "a": "Un système leurre qui alerte dès qu'on le touche",
        "x": "Aucun utilisateur légitime ne le touche jamais — les alertes sont donc de haute fidélité.",
        "wrong": [
          "Un bac à sable pour exécuter des fichiers suspects loin de la production",
          "Un faux fichier qui appelle la maison quand on l'ouvre",
          "Un serveur de production avec journalisation supplémentaire"
        ]
      },
      "c57c1fa1-b5d9-4c4b-ad2d-8603f2b09826": {
        "q": "Qu'est-ce qu'un réseau de miel ?",
        "a": "Un réseau de pots de miel simulant une entreprise",
        "x": "Il fait perdre du temps aux attaquants et révèle leurs TTP.",
        "wrong": [
          "Un réseau de labo pour tester des changements de configuration",
          "Un réseau de capteurs IDS autour du périmètre",
          "De l'espace d'adressage inutilisé surveillé pour les scans"
        ]
      },
      "ad97e41d-437a-4dac-94d2-bcdc328a539f": {
        "q": "Qu'est-ce qu'un jeton de miel ?",
        "a": "Un faux identifiant ou fichier qui déclenche une alerte quand on l'utilise",
        "x": "Une fausse clé AWS dans le code est un piège instantané.",
        "wrong": [
          "Un serveur leurre sur lequel les attaquants perdent du temps avant les vrais systèmes",
          "Un vrai identifiant stocké dans un coffre",
          "Un jeton de mot de passe à usage unique"
        ]
      },
      "0bb3c696-be97-4bcc-bd26-fa75adf6eab7": {
        "q": "Qu'est-ce qu'une coupure physique ?",
        "a": "Une isolation physique sans aucun chemin réseau",
        "x": "Forte — mais les clés USB et les initiés franchissent les coupures (Stuxnet).",
        "wrong": [
          "Une politique de pare-feu qui bloque tout trafic entrant depuis Internet",
          "Une cage de Faraday qui bloque les signaux radio",
          "Un VLAN séparé sans route Internet"
        ]
      },
      "a02aee1a-4b5d-4021-a655-4c253f8f634a": {
        "q": "Qu'est-ce qu'une diode de données ?",
        "a": "Du matériel ne permettant le flux de données que dans un sens",
        "x": "L'OT envoie la télémétrie dehors ; rien ne revient dedans.",
        "wrong": [
          "Un pare-feu configuré avec des règles à sens unique pour le trafic sortant seulement",
          "Un tunnel VPN unidirectionnel",
          "Une prise réseau (tap)"
        ]
      },
      "1a8201a6-a49d-4720-8b36-02e90097f8a8": {
        "q": "Trafic est-ouest contre nord-sud ?",
        "a": "Est-ouest : latéral interne ; nord-sud : entrée et sortie du réseau",
        "x": "Les pare-feu surveillaient le nord-sud ; la confiance zéro surveille les deux.",
        "wrong": [
          "Le nord-sud est interne ; l'est-ouest entre et sort du réseau",
          "L'est est entrant ; l'ouest est sortant",
          "Les deux décrivent le trafic Internet"
        ]
      },
      "61eb8e1d-4206-461f-948e-b58d930cf56d": {
        "q": "Qu'est-ce qu'un point d'étranglement réseau ?",
        "a": "Un passage unique et contrôlé que tout le trafic doit traverser",
        "x": "Placez-y l'inspection — IDS, proxy.",
        "wrong": [
          "Le chemin de plus grande bande passante que le trafic préfère dans le cœur",
          "Un lien congestionné qui ralentit le trafic",
          "Le plus grand commutateur de cœur"
        ]
      },
      "414dbed8-faf2-4719-b21a-f7ba32fc9952": {
        "q": "Qu'est-ce que la sécurité des ports de commutateur ?",
        "a": "Limiter les adresses MAC par port contre les appareils pirates",
        "x": "MAC collantes plus fermeture en cas de violation.",
        "wrong": [
          "Scanner régulièrement les ports du commutateur pour voir lesquels répondent",
          "Une armoire verrouillée autour du commutateur",
          "Désactiver les VLAN inutilisés"
        ]
      },
      "f8bc2df2-ccee-4147-99b1-ada8d8eab012": {
        "q": "Qu'est-ce que la surveillance DHCP (snooping) ?",
        "a": "Une fonction de commutateur ne faisant confiance qu'aux serveurs DHCP légitimes",
        "x": "Elle bloque les attaques DHCP pirates.",
        "wrong": [
          "Un agent relais transmettant les requêtes DHCP à un serveur sur un autre sous-réseau",
          "Écouter le trafic DHCP",
          "Prolonger les baux DHCP"
        ]
      },
      "07990756-45f1-47fd-897c-9c0042731406": {
        "q": "Qu'est-ce que l'inspection ARP dynamique ?",
        "a": "Elle valide ARP contre la table de surveillance DHCP",
        "x": "Elle arrête l'usurpation ARP et l'homme du milieu sur le LAN.",
        "wrong": [
          "Une règle de pare-feu pour les paquets ARP",
          "Une sauvegarde de la table ARP",
          "Un audit qui compare les configurations des commutateurs à une référence"
        ]
      },
      "422233b1-f657-4fec-be62-0832caa4ea9a": {
        "q": "Qu'est-ce qu'un VLAN privé ?",
        "a": "Il isole les hôtes les uns des autres au sein du même VLAN",
        "x": "Pour les hôtes DMZ qui ne devraient jamais se parler.",
        "wrong": [
          "Un réseau Wi-Fi qui cache son SSID",
          "Un VLAN sans route Internet",
          "Un VLAN invité dont les hôtes joignent Internet mais aucun système interne"
        ]
      },
      "ce960c89-5d9b-4775-9a55-c9ebd19e5479": {
        "q": "Qu'est-ce qu'un réseau de gestion hors bande ?",
        "a": "Un réseau séparé pour les interfaces d'administration comme iDRAC et la gestion des commutateurs",
        "x": "Il garde le trafic de gestion hors du LAN de production.",
        "wrong": [
          "Une ligne Internet de secours utilisée en cas de panne",
          "Un câble de console série",
          "Un VLAN pour téléphones VoIP"
        ]
      },
      "717476c1-c825-4c1e-8ae1-c5ddf2d17896": {
        "q": "Pare-feu à état contre sans état ?",
        "a": "À état suit les connexions ; sans état filtre chaque paquet seul",
        "x": "À état est le défaut moderne.",
        "wrong": [
          "Ce sont les mêmes",
          "À état filtre chaque paquet seul",
          "Sans état suit chaque session"
        ]
      },
      "c8c05002-960b-4e56-9d0b-053e4cc3ab46": {
        "q": "Qu'est-ce qu'un WAF ?",
        "a": "Pare-feu d'applications web : il filtre les attaques HTTP comme SQLi et XSS",
        "x": "Déployez-le devant les applications web et réglez-le pour ne pas les casser.",
        "wrong": [
          "Un serveur web qui sert des pages aux navigateurs",
          "Un répartiteur de charge pour trafic web",
          "Un pare-feu réseau qui filtre les ports"
        ]
      },
      "b9014636-134a-4c59-9f68-f7328c091870": {
        "q": "IDS contre IPS ?",
        "a": "L'IDS ne fait qu'alerter ; l'IPS bloque en ligne",
        "x": "L'IPS risque des pannes par faux positifs — réglez d'abord en mode IDS.",
        "wrong": [
          "L'IPS ne fait qu'alerter ; l'IDS bloque en ligne",
          "Les deux bloquent le trafic en ligne",
          "L'IDS bloque les attaques ; l'IPS les journalise"
        ]
      },
      "2c3508ee-1043-4b75-a785-22bdefa2a88c": {
        "q": "À quoi sert un proxy inverse pour la sécurité ?",
        "a": "Il termine les connexions des clients et cache les serveurs d'origine",
        "x": "Le WAF et la terminaison TLS vivent ici.",
        "wrong": [
          "Un appareil NAT réécrivant les adresses privées",
          "Un proxy direct par lequel le personnel navigue vers Internet",
          "Un miroir du site web"
        ]
      },
      "ff3cf35e-1754-4e25-917a-94d9576b894e": {
        "q": "Qu'est-ce qu'un sous-réseau filtré ?",
        "a": "Un autre nom pour l'architecture DMZ",
        "x": "CompTIA adore ce terme.",
        "wrong": [
          "Un VLAN où seules les adresses MAC approuvées peuvent se connecter",
          "Un sous-réseau sans route Internet",
          "Un seul hôte bastion"
        ]
      },
      "645e320e-0455-4783-a8a5-5d3990831643": {
        "q": "Pourquoi placer DNS ou NTP publics dans la DMZ ?",
        "a": "Ils doivent faire face à Internet, mais une compromission ne doit pas atteindre l'intérieur",
        "x": "Durcissez-les ; ce sont des cibles de grande valeur.",
        "wrong": [
          "Ils n'exigent aucun correctif une fois dans la DMZ",
          "Ils appartiennent au LAN interne",
          "Ils ne peuvent pas être attaqués"
        ]
      }
    }
  },
  "cy-secure-proto": {
    "title": "Protocoles sécurisés, VPN et sans-fil",
    "summary": "TLS, IPSec, architectures VPN et sécurisation du Wi-Fi.",
    "cards": {
      "3728a3ad-e3a7-422e-99cc-1231c84a9f99": {
        "q": "TLS 1.2 contre 1.3 : pourquoi préférer 1.3 ?",
        "a": "Poignées de main plus rapides, chiffrements faibles retirés, davantage de la poignée de main chiffré",
        "x": "Désactivez SSL et TLS 1.0/1.1 partout.",
        "wrong": [
          "TLS 1.3 garde les suites RC4 et CBC pour compatibilité mais ajoute une poignée de main plus rapide",
          "TLS 1.2 est la version plus récente",
          "TLS 1.3 double le temps de poignée de main pour plus de sécurité"
        ]
      },
      "2719de8e-d25c-4788-becd-63d0efa25140": {
        "q": "Que fournit réellement TLS ?",
        "a": "Confidentialité, intégrité et authentification du serveur",
        "x": "Les certificats clients ajoutent l'authentification mutuelle.",
        "wrong": [
          "L'anonymat : il cache quels sites un utilisateur visite à tous sur le chemin",
          "L'authentification du client dans chaque connexion",
          "Seulement des chargements de pages plus rapides"
        ]
      },
      "36c286b9-d838-41d6-9600-0e91576a8b34": {
        "q": "Qu'est-ce qu'une autorité de certification ?",
        "a": "Un tiers de confiance qui se porte garant des clés publiques",
        "x": "Votre navigateur livre un magasin d'autorités de confiance.",
        "wrong": [
          "Un serveur qui génère des paires de clés pour chaque utilisateur et en garde des copies",
          "Un registraire de domaines qui vend des noms de sites web",
          "Une agence gouvernementale qui émet chaque certificat"
        ]
      },
      "cf8a9aa4-ec21-40d9-8e43-b68f09fef1d9": {
        "q": "Certificat auto-signé : quel est le risque ?",
        "a": "Aucune confiance tierce — les utilisateurs apprennent à cliquer à travers les avertissements",
        "x": "Très bien pour les labos ; jamais pour la production.",
        "wrong": [
          "Il expire après quelques jours et ne peut pas être renouvelé automatiquement",
          "Il ne peut pas chiffrer le trafic",
          "Il coûte plus cher qu'un certificat émis par une autorité"
        ]
      },
      "e7f609a5-8b04-48eb-829d-60248175cf29": {
        "q": "Qu'est-ce que l'épinglage de certificat ?",
        "a": "Une application n'acceptant que des certificats précis, ignorant le magasin d'autorités",
        "x": "Il déjoue l'homme du milieu par autorité malveillante pour cette application.",
        "wrong": [
          "Une application récupérant un certificat frais de l'autorité à chaque lancement",
          "Mettre un certificat en cache pour accélérer les poignées de main",
          "Faire confiance à chaque certificat du magasin du système"
        ]
      },
      "ad376b90-bfef-48e9-98f6-ea3b8e8ea7c4": {
        "q": "Qu'est-ce que HSTS ?",
        "a": "Un en-tête forçant les navigateurs à utiliser HTTPS, bloquant les rétrogradations",
        "x": "Il atténue les attaques par suppression de SSL.",
        "wrong": [
          "Une redirection côté serveur qui envoie les visiteurs HTTP vers HTTPS à chaque requête",
          "Un drapeau de cookie qui n'envoie les cookies que sur HTTPS",
          "Un en-tête qui bloque le contenu mixte"
        ]
      },
      "12a56802-cc10-4564-ae80-00dcde182336": {
        "q": "Qu'est-ce que S/MIME ?",
        "a": "Chiffrement et signature des e-mails via certificats",
        "x": "Il protège le contenu des messages de bout en bout.",
        "wrong": [
          "Une passerelle qui note les courriers entrants pour spam et hameçonnage",
          "TLS entre serveurs de messagerie",
          "Une politique d'expéditeur publiée dans le DNS"
        ]
      },
      "e90174a6-bf38-4323-8a35-5ffac9043596": {
        "q": "Qu'est-ce que STARTTLS ?",
        "a": "Il élève une connexion en clair comme SMTP vers TLS",
        "x": "Vulnérable à la suppression si non imposé.",
        "wrong": [
          "Un port dédié qui ne parle que SMTP chiffré dès le premier octet",
          "Un relais qui transmet le courrier à sa destination",
          "Une extension qui signe chaque message"
        ]
      },
      "457b9b68-3c71-4501-b1e0-1fa95812cf2c": {
        "q": "SSH contre Telnet ?",
        "a": "SSH chiffre tout ; Telnet est en clair — n'utilisez jamais Telnet",
        "x": "SSH tunnelise aussi le trafic et transfère des fichiers via SCP/SFTP.",
        "wrong": [
          "SSH envoie les frappes en clair ; Telnet les chiffre",
          "Telnet est plus sûr parce qu'il n'a aucune clé à voler",
          "Les deux chiffrent le trafic de la même façon"
        ]
      },
      "e77f836e-93c2-4052-9728-6275cd177315": {
        "q": "SFTP contre FTPS ?",
        "a": "SFTP : sur SSH:22 ; FTPS : FTP sur TLS",
        "x": "Préférez SFTP ; les deux battent FTP en clair.",
        "wrong": [
          "Ce sont le même protocole",
          "FTPS tourne sur SSH au port 22",
          "SFTP est FTP simple avec un mot de passe ; FTPS ajoute TLS"
        ]
      },
      "0797917e-92c1-44f5-a26a-125c7f92c866": {
        "q": "SNMPv3 contre v1/v2c ?",
        "a": "v3 ajoute authentification et chiffrement ; v1/v2c utilisent des chaînes de communauté en clair",
        "x": "Les chaînes « public » et « private » ne sont pas de la sécurité.",
        "wrong": [
          "v3 retire l'authentification pour simplifier la gestion",
          "v1 est plus sûr parce qu'il est plus simple",
          "v1 chiffre ses chaînes de communauté"
        ]
      },
      "b8d427a7-9539-4147-a957-108d9c90957e": {
        "q": "Qu'est-ce que LDAPS ?",
        "a": "LDAP sur TLS, habituellement au port 636",
        "x": "Il chiffre les requêtes d'annuaire.",
        "wrong": [
          "Une copie de sauvegarde de l'arbre d'annuaire LDAP pour la reprise après sinistre",
          "Une seule requête de recherche LDAP",
          "LDAP avec signature seulement, au port 389"
        ]
      },
      "6a7d03f2-95f9-46ea-b3ab-84bc8f5aa149": {
        "q": "Qu'est-ce que DNSSEC ?",
        "a": "Des signatures cryptographiques validant les réponses DNS",
        "x": "Il arrête l'empoisonnement de cache — pas l'écoute (c'est DoT/DoH).",
        "wrong": [
          "Chiffrer les requêtes DNS pour que personne sur le chemin ne puisse les lire",
          "Un pare-feu pour le trafic DNS",
          "Un cache qui accélère les résolutions"
        ]
      },
      "36f3d040-a578-4242-93ed-f45da8436a5c": {
        "q": "DoT contre DoH ?",
        "a": "DoT : port 853 ; DoH : port 443",
        "x": "DoH se mélange au trafic web, compliquant la surveillance.",
        "wrong": [
          "Ce sont le même protocole sur des ports différents",
          "DoH utilise le port 853 ; DoT utilise 443",
          "Les deux utilisent le port 443"
        ]
      },
      "3010b47f-2959-4244-9a84-018cf1acde30": {
        "q": "Mode transport contre tunnel IPSec ?",
        "a": "Transport ne chiffre que la charge utile ; tunnel chiffre le paquet entier",
        "x": "Le mode tunnel sert aux VPN site à site.",
        "wrong": [
          "Transport chiffre le paquet entier ; tunnel ne chiffre que la charge utile",
          "Tunnel ne chiffre que les en-têtes, laissant la charge utile en clair",
          "Les deux chiffrent le paquet entier"
        ]
      },
      "b1d59116-0b7c-411c-b972-d72d88d1cf49": {
        "q": "AH contre ESP dans IPSec ?",
        "a": "AH authentifie ; ESP chiffre et authentifie",
        "x": "ESP est le choix moderne.",
        "wrong": [
          "AH chiffre la charge utile ; ESP n'authentifie que l'en-tête",
          "Les deux chiffrent et authentifient",
          "ESP n'authentifie que et ne chiffre jamais"
        ]
      },
      "97f6c5a1-ae06-4277-9588-ced4d0704be3": {
        "q": "Qu'est-ce que SRTP ?",
        "a": "Protocole de transport en temps réel sécurisé : voix et vidéo chiffrées",
        "x": "ZRTP ajoute l'accord de clés pour la VoIP.",
        "wrong": [
          "Un codec vocal qui compresse la parole pour que les appels utilisent moins de bande passante",
          "Un protocole de signalisation qui établit les appels",
          "Un protocole pour envoyer des e-mails"
        ]
      },
      "6f09caa2-a86e-411a-b704-a831dcc231c0": {
        "q": "VPN à tunnel divisé contre tunnel complet ?",
        "a": "Divisé n'envoie que le trafic d'entreprise via VPN ; complet envoie tout",
        "x": "Divisé est plus rapide ; complet donne inspection et contrôle.",
        "wrong": [
          "Divisé envoie tout le trafic dans le VPN ; complet n'envoie que le trafic d'entreprise",
          "Le tunnel divisé n'envoie rien dans le VPN",
          "Ils ne diffèrent que par la force du chiffrement"
        ]
      },
      "fcdb3b60-e8bc-4185-b7ea-bdac03ae12ed": {
        "q": "VPN site à site contre accès distant ?",
        "a": "Site à site relie des réseaux ; accès distant relie des utilisateurs individuels",
        "x": "IPSec habituellement site à site ; le VPN SSL convient aux utilisateurs nomades.",
        "wrong": [
          "Site à site connecte un portable nomade ; accès distant relie des succursales",
          "Site à site utilise des lignes commutées",
          "Accès distant relie des réseaux entiers"
        ]
      },
      "814752cc-ea87-4bd2-a825-4351f9b12e0f": {
        "q": "Qu'est-ce qu'un VPN toujours actif ?",
        "a": "Il se connecte automatiquement, même avant l'ouverture de session",
        "x": "Il garantit que la politique et les correctifs s'appliquent hors réseau.",
        "wrong": [
          "Un VPN qui ne démarre que quand une application précise a besoin du réseau d'entreprise",
          "Un VPN toujours plus lent",
          "Un VPN qui ne se déconnecte jamais une fois démarré manuellement"
        ]
      },
      "5414a9d5-29f1-45e8-a45e-6fd8e7618eee": {
        "q": "WPA2 contre WPA3 ?",
        "a": "WPA3 ajoute SAE contre les attaques par dictionnaire hors ligne plus un chiffrement plus fort",
        "x": "WPA2-PSK tombe face aux poignées de main capturées.",
        "wrong": [
          "WPA3 repose encore sur des clés WEP en dessous",
          "WPA2 est la norme plus récente",
          "Les réseaux WPA3 n'ont besoin d'aucun mot de passe"
        ]
      },
      "6e948424-5663-406a-9493-e1d5cb45b363": {
        "q": "WPA2-Enterprise contre Personal ?",
        "a": "Enterprise utilise l'authentification 802.1X par utilisateur via RADIUS ; Personal utilise une PSK partagée",
        "x": "Les PSK partagées ne peuvent pas être révoquées par utilisateur.",
        "wrong": [
          "Personal utilise RADIUS ; Enterprise utilise une clé partagée",
          "Personal est plus sûr parce qu'il n'y a aucun serveur à attaquer",
          "Enterprise donne à chaque utilisateur la même clé"
        ]
      },
      "f93d464b-ecfb-4a86-8414-7e0f88add9be": {
        "q": "Qu'est-ce que SAE dans WPA3 ?",
        "a": "Authentification simultanée d'égaux : un échange de clés par mot de passe qui résiste aux devinettes hors ligne",
        "x": "SAE (la poignée de main Dragonfly) remplace la poignée de main en quatre temps PSK de WPA2, donc le trafic capturé ne peut pas être cassé hors ligne.",
        "wrong": [
          "Un coffre central détenant chaque mot de passe Wi-Fi",
          "Un mot de passe partagé que chaque appareil utilise",
          "Un échange direct de mots de passe Wi-Fi entre appareils"
        ]
      },
      "ec670da7-3460-49ca-a03d-d69b0e46b73f": {
        "q": "Qu'est-ce qu'un point d'accès pirate ?",
        "a": "Un AP non autorisé, ou un jumeau maléfique usurpant le vôtre",
        "x": "L'IPS sans-fil et le NAC côté filaire les détectent.",
        "wrong": [
          "Un point d'accès légitime qui utilise encore un mot de passe par défaut faible",
          "Un routeur qui redémarre sans cesse",
          "Un AP sur le mauvais canal"
        ]
      },
      "6622b8fb-d026-431b-a567-821177c99051": {
        "q": "Qu'est-ce qu'un jumeau maléfique ?",
        "a": "Un faux AP clonant un SSID légitime pour récolter des identifiants",
        "x": "Vérifiez les certificats et méfiez-vous des « WiFi gratuit » ouverts.",
        "wrong": [
          "Un SSID invité diffusé à côté de celui d'entreprise par le même AP",
          "Un serveur en double avec la même IP",
          "Un point d'accès de secours pour basculement"
        ]
      },
      "ce18a9fa-856b-4965-a35f-475ceb35e54a": {
        "q": "Qu'est-ce que le brouillage sans-fil ?",
        "a": "Une interférence radio refusant la disponibilité Wi-Fi",
        "x": "Un déni de service de couche physique ; détectez par analyse de spectre.",
        "wrong": [
          "Trop de réseaux voisins partageant le même canal",
          "Un routeur étranglant les gros utilisateurs",
          "Un pare-feu bloquant le trafic Wi-Fi"
        ]
      },
      "5c864fc4-fad2-47b5-85d1-32a949cf3f1d": {
        "q": "Qu'est-ce qu'une attaque de désauthentification ?",
        "a": "Des trames de désauthentification usurpées éjectant les clients de l'AP",
        "x": "Elle capture des poignées de main à casser ; 802.11w (PMF) atténue.",
        "wrong": [
          "Beaucoup de devinettes de mot de passe tirées sur le point d'accès en peu de temps",
          "Un utilisateur fermant sa session du réseau",
          "Un compte verrouillé après des échecs de connexion"
        ]
      },
      "7ca31c66-adb1-4263-bde7-9b66adea6fba": {
        "q": "Risques de sécurité NFC ?",
        "a": "Écoute et attaques par relais à courte portée",
        "x": "La tokénisation des paiements limite les dégâts.",
        "wrong": [
          "Aucun, parce que la portée n'est que de quelques centimètres",
          "Cloner des cartes à des dizaines de mètres",
          "Lire des cartes depuis l'autre côté de la rue"
        ]
      },
      "56225012-ae57-4f03-a04b-1eb3ff801089": {
        "q": "Surface d'attaque Bluetooth ?",
        "a": "Bluejacking, Bluesnarfing et interception d'appairage",
        "x": "Gardez le mode découvrable éteint et corrigez le micrologiciel.",
        "wrong": [
          "Aucune une fois les appareils appairés",
          "Fuiter les mots de passe Wi-Fi sauvegardés de chaque appareil appairé à proximité",
          "Seulement l'épuisement de batterie"
        ]
      },
      "8c6551a0-2aa6-491a-9ae4-82e3feeaa7d2": {
        "q": "EAP-TLS contre PEAP ?",
        "a": "EAP-TLS utilise des certificats dans les deux sens ; PEAP tunnelise les identifiants dans TLS",
        "x": "EAP-TLS est la référence pour WPA3-Enterprise.",
        "wrong": [
          "EAP-TLS utilise des mots de passe ; PEAP utilise des certificats des deux côtés",
          "PEAP exige des certificats clients sur chaque appareil",
          "Ce sont la même méthode"
        ]
      },
      "bece4859-2d62-4ff9-ae74-af317e460204": {
        "q": "Portail captif : quel est le risque ?",
        "a": "C'est habituellement un réseau ouvert et non chiffré, donc le trafic peut être reniflé ou usurpé",
        "x": "Utilisez un VPN sur tout portail captif.",
        "wrong": [
          "Il déconnecte les utilisateurs toutes les quelques minutes",
          "La page de connexion chiffre toute la navigation",
          "Se connecter prouve que le réseau est digne de confiance"
        ]
      },
      "826f8838-7bd5-4c62-b1e0-67eade4f6ec0": {
        "q": "Pourquoi désactiver WPS ?",
        "a": "Son PIN est forçable en quelques heures",
        "x": "C'est une porte dérobée sur la plupart des routeurs grand public.",
        "wrong": [
          "Il ralentit le réseau sans-fil pour chaque client connecté",
          "Il désactive le chiffrement WPA",
          "Il ne peut pas être forcé"
        ]
      },
      "ca9545f8-60a1-4cc1-815c-0856fe8613f5": {
        "q": "Qu'est-ce que 802.11w (PMF) ?",
        "a": "Trames de gestion protégées : il authentifie les trames de désauthentification et de désassociation",
        "x": "Il émousse les attaques de désauthentification.",
        "wrong": [
          "Une norme Wi-Fi pour une itinérance plus rapide entre AP",
          "Un pare-feu pour clients sans-fil",
          "Un schéma de mot de passe Wi-Fi plus fort"
        ]
      },
      "bbae7f76-a6c7-4da8-8db0-8a3002cf7165": {
        "q": "Pourquoi préférer 5 GHz à 2,4 GHz pour un usage sensible à la sécurité ?",
        "a": "Moins d'encombrement et une portée plus courte réduisent l'empreinte d'écoute",
        "x": "Pas du chiffrement — juste la physique travaillant pour vous.",
        "wrong": [
          "Les signaux 5 GHz sont chiffrés par défaut, contrairement à 2,4 GHz",
          "5 GHz porte plus loin que 2,4 GHz",
          "Les radios 5 GHz coûtent moins cher"
        ]
      }
    }
  },
  "cy-risk": {
    "title": "Gestion des risques et continuité d'activité",
    "summary": "Analyse des risques, BIA et maintien de l'activité. (Domaine 5.1–5.2)",
    "cards": {
      "6aa9788e-ebe3-4d8e-9361-2fa0e9115ff7": {
        "q": "Évaluation des risques qualitative contre quantitative ?",
        "a": "La qualitative utilise des notes ; la quantitative utilise des nombres",
        "x": "La qualitative est rapide et peu coûteuse ; la quantitative exige des données mais justifie les budgets.",
        "wrong": [
          "La quantitative utilise des notes ; la qualitative utilise des nombres",
          "La qualitative utilise des valeurs en dollars",
          "La quantitative est de la devinette sans données"
        ]
      },
      "fcdfff1b-7062-4dd0-ac9b-21c7aa9373a0": {
        "q": "Une matrice des risques trace quoi contre quoi ?",
        "a": "La probabilité contre l'impact",
        "x": "Un risque « probabilité élevée × impact élevé » tombe dans le coin rouge exigeant une action.",
        "wrong": [
          "Le coût contre le temps de correction",
          "Les menaces contre les actifs",
          "Les contrôles contre les référentiels"
        ]
      },
      "c79937cc-0170-4ab0-8613-27bfa8c90c09": {
        "q": "Risque inhérent contre résiduel ?",
        "a": "Inhérent : risque avant les contrôles ; résiduel : risque restant après les contrôles",
        "x": "Vous gérez le risque résiduel jusqu'à la ligne d'appétit — le risque zéro n'est pas le but.",
        "wrong": [
          "Ce sont la même chose",
          "Le résiduel est le risque avant les contrôles ; l'inhérent est ce qui reste après",
          "Le risque inhérent est toujours zéro"
        ]
      },
      "1bebb2a6-a507-4c53-9698-087c51c74727": {
        "q": "Appétit pour le risque contre tolérance au risque ?",
        "a": "Appétit : combien de risque la direction acceptera ; tolérance : variation acceptable autour",
        "x": "L'appétit est stratégique (« nous acceptons un risque modéré ») ; la tolérance fixe les garde-fous.",
        "wrong": [
          "L'appétit est la variation ; la tolérance est le niveau global",
          "La tolérance est toujours plus élevée que l'appétit",
          "L'appétit n'est qu'une métrique technique"
        ]
      },
      "f80bea1f-7ac6-4119-b4b0-c461426157ce": {
        "q": "Qui possède un risque ?",
        "a": "Le propriétaire d'affaires responsable s'il se matérialise",
        "x": "La sécurité conseille et mesure ; l'activité décide et possède.",
        "wrong": [
          "Le RSSI",
          "L'auditeur externe",
          "Quiconque a trouvé le risque, parce qu'il le comprend le mieux"
        ]
      },
      "b7a7baa7-dad5-4f46-ae05-10b8732827c6": {
        "q": "Menace contre vulnérabilité contre risque, en une ligne chacun ?",
        "a": "Menace : ce qui pourrait vous nuire ; vulnérabilité : la faiblesse ; risque : probabilité × impact de leur rencontre",
        "x": "Pas de vulnérabilité, pas de risque — même avec des menaces actives.",
        "wrong": [
          "Menace : la faiblesse ; vulnérabilité : l'attaquant ; risque : le coût",
          "Le risque vient d'abord, puis les menaces et vulnérabilités",
          "Les menaces sont toujours internes"
        ]
      },
      "a4fcec0b-5903-40c4-8418-600dcd07d458": {
        "q": "Quand une évaluation des risques doit-elle être menée ?",
        "a": "Avant la mise en service de nouveaux systèmes, après de grands changements, et selon un calendrier récurrent",
        "x": "Aussi après des incidents et quand le paysage des menaces bouge.",
        "wrong": [
          "Une fois par an au moment du budget",
          "Une fois, quand le système est d'abord conçu, et plus jamais ensuite",
          "Jamais pour les systèmes cloud"
        ]
      },
      "1a8e3e9a-e1a1-482a-b3c7-cabd5168691b": {
        "q": "SLE de 50 000 $ avec un ARO de 0,5. Quelle est l'ALE, et que justifie-t-elle ?",
        "a": "ALE de 25 000 $ : un contrôle coûtant moins que cela par an est financièrement justifié",
        "x": "L'ALE transforme les dépenses de sécurité en décision d'affaires.",
        "wrong": [
          "ALE de 100 000 $ : le double de la perte unique, donc seuls les contrôles au-dessus sont justifiés",
          "50 000 $ : l'espérance de perte unique",
          "12 500 $ : un quart de la SLE"
        ]
      },
      "f57de392-42c1-4f29-8a93-b6e11ad18bd4": {
        "q": "Un contrôle de 40 k$ réduit une ALE de 100 k$ à 30 k$. Cela vaut-il le coup ?",
        "a": "Oui : une réduction de risque de 70 k$ bat un coût de 40 k$",
        "x": "Comparez le coût annuel du contrôle à la réduction annuelle du risque, pas au prix affiché.",
        "wrong": [
          "Non : 40 k$ dépasse l'ALE résiduelle de 30 k$",
          "Seulement si le contrôle est gratuit",
          "Non : on ne peut pas faire confiance aux chiffres d'ALE"
        ]
      },
      "43f6b9c3-d694-444b-ab4f-d1b9d4b9959b": {
        "q": "Qu'exige l'« acceptation du risque » ?",
        "a": "Une approbation formelle du propriétaire du risque avec documentation",
        "x": "L'acceptation est une décision, pas de la négligence — et elle expire.",
        "wrong": [
          "Ignorer le risque jusqu'à ce qu'il arrive, puis le signaler",
          "Acheter une assurance",
          "Un accord verbal d'un gestionnaire"
        ]
      },
      "5a8abac3-c6b5-48f7-b823-b52b71a6b107": {
        "q": "Transfert de risque : quelles sont deux méthodes courantes ?",
        "a": "L'assurance cyber et l'externalisation de la fonction risquée",
        "x": "Le transfert ne supprime jamais tout le risque : vous gardez la surveillance et la responsabilité résiduelle.",
        "wrong": [
          "Corriger et durcir",
          "Pare-feu et segmentation",
          "Formation de sensibilisation du personnel et règles de mots de passe plus fortes"
        ]
      },
      "d7769b4f-35e3-4fb3-9a53-2a7490e9d1e4": {
        "q": "Quand l'évitement du risque est-il le bon choix ?",
        "a": "Quand le risque de l'activité dépasse sa valeur et que les contrôles ne peuvent pas le corriger",
        "x": "Exemple : décommissionner un système hérité non corrigeable au lieu de le protéger.",
        "wrong": [
          "Toujours",
          "Seulement quand l'éviter ne coûte rien et que personne ne s'oppose au changement",
          "Seulement pour les petits risques"
        ]
      },
      "54e30336-1bde-4c2b-8503-fdc5177355b2": {
        "q": "Qu'est-ce qu'un indicateur clé de risque (KRI) ?",
        "a": "Une métrique qui avertit que le risque augmente avant que la perte n'arrive",
        "x": "Exemple : des critiques non corrigées en hausse prédisent la probabilité de compromission.",
        "wrong": [
          "Un énoncé de combien de risque le conseil est prêt à accepter",
          "Un score d'un scanner de vulnérabilités",
          "La date du prochain audit"
        ]
      },
      "3a11d95c-4538-44e0-b69c-3d65aff670c0": {
        "q": "À quelle fréquence le registre des risques devrait-il être revu ?",
        "a": "En continu, avec une revue formelle au moins trimestrielle ou après de grands changements",
        "x": "Un registre périmé est de la décoration.",
        "wrong": [
          "Une fois par décennie",
          "Seulement après qu'un audit externe a demandé une version à jour",
          "Seulement avant une introduction en bourse"
        ]
      },
      "d9dc8ac3-6ee9-4935-91ab-8c9381e71987": {
        "q": "Une BIA est terminée. Quels sont ses trois résultats clés ?",
        "a": "Fonctions critiques, RTO/RPO par fonction et dépendances de ressources",
        "x": "Ces résultats pilotent toute la stratégie et le budget de continuité.",
        "wrong": [
          "Un inventaire de serveurs",
          "Le périmètre du test d'intrusion et la liste des systèmes à exclure",
          "L'organigramme"
        ]
      },
      "14bad93f-9161-43b5-9293-9d02a937a929": {
        "q": "Qu'est-ce que la durée maximale d'interruption tolérée (MTD) ?",
        "a": "Le plus long qu'une panne peut durer avant que l'activité n'affronte un dommage existentiel",
        "x": "Le RTO doit tenir dans le MTD, sinon la reprise est du théâtre.",
        "wrong": [
          "La même chose que le RTO",
          "La fenêtre de sauvegarde nocturne",
          "Le temps que l'équipe de surveillance prend pour détecter une panne après son début"
        ]
      },
      "cb855287-0548-4a26-84ac-8ee3b5c06911": {
        "q": "BCP contre DRP : qui possède chacun ?",
        "a": "BCP : direction d'affaires pour la continuité de toute l'organisation ; DRP : informatique pour la reprise des systèmes",
        "x": "Le DRP est un sous-ensemble du BCP.",
        "wrong": [
          "L'informatique possède les deux",
          "Les deux appartiennent à l'informatique, puisque la reprise des systèmes est toute la planification de continuité",
          "Les auditeurs possèdent les deux"
        ]
      },
      "b7817c14-ae9e-43bd-911d-4499108a05db": {
        "q": "Qu'est-ce que la planification de la relève en continuité ?",
        "a": "Des remplaçants nommés pour chaque rôle critique, documentés et formés",
        "x": "Les incidents n'attendent pas que l'unique expert revienne de congé.",
        "wrong": [
          "Embaucher plus de personnel",
          "Remplacer les dirigeants après un incident par des gens de l'extérieur",
          "Une échelle de promotion pour le personnel"
        ]
      },
      "8d4cb2a9-b1a7-49ae-a959-b59190edcb19": {
        "q": "Sauvegarde complète contre incrémentielle contre différentielle ?",
        "a": "Complète : tout ; incrémentielle : changements depuis la dernière sauvegarde de tout type ; différentielle : changements depuis la dernière complète",
        "x": "L'incrémentielle est la plus rapide au quotidien mais la plus lente à restaurer ; la différentielle équilibre les deux.",
        "wrong": [
          "Complète : tout ; différentielle : changements depuis la dernière sauvegarde de tout type ; incrémentielle : changements depuis la dernière complète",
          "La complète est la plus rapide à exécuter chaque jour",
          "Les restaurations incrémentielles n'exigent aucune sauvegarde complète"
        ]
      },
      "65cd5261-1fc4-4d61-8604-4a7ca8ab4a70": {
        "q": "Tests de continuité sur table contre fonctionnels contre interruption complète ?",
        "a": "Sur table : en parler ; fonctionnel : basculer les systèmes ; interruption complète : faire tourner l'activité depuis le site alternatif",
        "x": "Montez le réalisme graduellement ; l'interruption complète risque une vraie perturbation.",
        "wrong": [
          "Sur table : basculer les systèmes ; fonctionnel : parler du plan ; interruption complète : une visite avec la haute direction",
          "Sur table est un basculement en direct",
          "L'interruption complète n'est qu'une discussion"
        ]
      },
      "19af4188-ab0c-4b48-a8c7-2bb7d53b8d42": {
        "q": "Comment choisir les sites alternatifs chaud, tiède ou froid ?",
        "a": "Apparier la préparation et le coût du site au RTO de chaque fonction",
        "x": "Un RTO de secondes à minutes achète du chaud ; des jours de RTO tolèrent du froid.",
        "wrong": [
          "Toujours le site le moins cher (froid), puisque la reprise est rarement nécessaire",
          "Toujours le site le plus proche",
          "Ce que l'assureur recommande"
        ]
      },
      "b3bc0cbb-6cc0-416a-a7a9-8af5486340de": {
        "q": "MTBF contre MTTR ?",
        "a": "Temps moyen entre défaillances contre temps moyen de réparation",
        "x": "Disponibilité ≈ MTBF / (MTBF + MTTR).",
        "wrong": [
          "MTBF mesure le temps de réparation ; MTTR mesure le temps de fonctionnement",
          "Les deux mesurent le coût des défaillances",
          "Les deux mesurent le temps de fonctionnement total"
        ]
      },
      "4d4e8f39-55a6-495a-9c43-025677bd28e1": {
        "q": "Qu'est-ce qu'un point unique de défaillance, et comment les trouver ?",
        "a": "Un composant dont la perte tue le service",
        "x": "Éliminez par redondance ou acceptez formellement.",
        "wrong": [
          "Avoir deux serveurs au lieu d'un",
          "Une paire redondante de serveurs qui se partagent la charge",
          "Un serveur de secours qui prend le relais"
        ]
      },
      "5798b405-f8fe-4744-b8bf-9b05da847b24": {
        "q": "Pourquoi séparer géographiquement les sites principal et de reprise ?",
        "a": "Un sinistre régional ne doit pas emporter les deux",
        "x": "Pensez aux réseaux électriques, plaines inondables et chemins réseau — pas seulement au kilométrage.",
        "wrong": [
          "Il coûte moins cher de faire tourner deux sites distants que deux sites proches",
          "Pour des raisons fiscales",
          "Cela rend le basculement plus rapide"
        ]
      },
      "239d0140-9dc8-4a16-b007-1e36d8002589": {
        "q": "Générateurs de secours : pourquoi tester en charge chaque mois ?",
        "a": "Les générateurs non testés échouent quand on en a besoin",
        "x": "Un générateur qui n'a jamais porté le bâtiment est un espoir, pas un contrôle.",
        "wrong": [
          "Les tests en charge usent les générateurs plus vite qu'ils ne les prouvent",
          "Un test annuel suffit",
          "Les tests sont optionnels"
        ]
      },
      "1d8be35b-66ab-47a1-9e27-f11cfa5ae70a": {
        "q": "Qu'est-ce qui appartient à un plan de communications de continuité ?",
        "a": "Qui contacte qui, par quels canaux hors bande, avec des messages pré-rédigés",
        "x": "Incluez clients, familles du personnel, régulateurs et médias — avec des remplaçants pour chaque rôle.",
        "wrong": [
          "Seulement la liste de diffusion e-mail du personnel et l'adresse du site alternatif",
          "Les adresses domiciliaires du personnel",
          "Les mots de passe des réseaux sociaux"
        ]
      },
      "1274aa5e-da7e-48fe-a9e2-0060ddc34a19": {
        "q": "Pourquoi répéter les arbres d'appels plutôt que simplement les publier ?",
        "a": "Les gens changent de numéro et de rôle",
        "x": "Un arbre d'appels non testé échoue à 2 h du matin exactement quand on en a besoin.",
        "wrong": [
          "Les exercices améliorent le moral",
          "Publier l'arbre sur l'intranet suffit pour que le personnel le suive",
          "Les coordonnées ne changent jamais"
        ]
      },
      "82c254c8-5332-4909-aee9-4c8effa616cc": {
        "q": "Quelle est la distinction entre site de « traitement alternatif » et d'« activité alternative » ?",
        "a": "Traitement : basculement des systèmes informatiques ; activité : les gens ont un endroit où travailler",
        "x": "Il faut les deux, sinon la reprise cale.",
        "wrong": [
          "Les sites de traitement hébergent le personnel ; les sites d'activité font tourner l'informatique",
          "Seuls les systèmes informatiques exigent un site alternatif",
          "Seules les personnes exigent un site alternatif"
        ]
      },
      "5b32195c-534d-433d-a2ab-89d68af2f06e": {
        "q": "Le RPO d'un service est de 4 heures, mais sa seule sauvegarde est une bande hebdomadaire. Qu'est-ce qui ne va pas ?",
        "a": "Jusqu'à une semaine de données pourrait être perdue, bien au-delà du RPO de 4 heures",
        "x": "Le RPO est la perte de données tolérable, donc il fixe la fréquence des sauvegardes ; le RTO est l'interruption tolérable, donc il fixe la vitesse de reprise.",
        "wrong": [
          "Le RTO est trop long pour l'activité",
          "La bande ne peut pas être restaurée en 4 heures",
          "Rien, tant que la bande hebdomadaire est stockée hors site dans un coffre sûr"
        ]
      },
      "edd8209b-5b25-486b-993f-aab9067464ee": {
        "q": "Pourquoi impliquer les RH dans la planification de la continuité d'activité ?",
        "a": "Relève, contacts d'urgence, continuité de la paie et bien-être du personnel pendant la perturbation",
        "x": "Les gens sont l'actif de continuité le plus critique.",
        "wrong": [
          "Les RH possèdent l'infrastructure informatique",
          "Les RH font tourner les sauvegardes",
          "Les RH organisent la restauration et le transport du personnel au site alternatif"
        ]
      },
      "8141d733-4a30-4eb0-a4a5-a80e6cce83e6": {
        "q": "Quel est le premier travail d'une équipe d'évaluation des dommages après un sinistre ?",
        "a": "Déterminer ce qui est blessé, ce qui fonctionne encore, et si le site est sûr à entrer",
        "x": "Aucune reprise ne commence avant que la sécurité soit confirmée.",
        "wrong": [
          "Restaurer les serveurs",
          "Informer la presse",
          "Déposer la réclamation d'assurance et commander immédiatement l'équipement de remplacement"
        ]
      },
      "96724325-fb6a-47bd-995c-809726926484": {
        "q": "Comment l'assurance cyber s'insère-t-elle dans la continuité/reprise ?",
        "a": "Elle transfère le risque financier ; elle ne restaure pas les systèmes",
        "x": "Elle finance la reprise — ce n'est pas un plan de reprise.",
        "wrong": [
          "Elle remplace les sauvegardes",
          "Elle arrête les attaques",
          "Elle est légalement exigée pour chaque entreprise"
        ]
      },
      "a76f3164-6f05-4f2e-867a-6fc357e03595": {
        "q": "Qu'est-ce qui rend une évaluation des risques « continue » plutôt que périodique ?",
        "a": "Alimenter les notes de risque en télémétrie en direct — scans de vulnérabilités, renseignement sur les menaces, état des contrôles",
        "x": "Les tableurs annuels manquent les risques qui émergent en mars.",
        "wrong": [
          "Tenir des réunions de risque plus fréquentes, mensuelles au lieu d'annuelles",
          "Écrire des rapports plus longs",
          "Dépenser un plus gros budget"
        ]
      },
      "149cf4d2-ed66-4784-912e-75999d713bd1": {
        "q": "Une compromission chez un fournisseur expose les données de vos clients. À qui appartient l'incident ?",
        "a": "À vous : vous possédez le risque envers vos clients, peu importe qui a été compromis",
        "x": "Les contrats devraient définir à l'avance les devoirs et délais de notification.",
        "wrong": [
          "Seulement au fournisseur, parce que la compromission a eu lieu dans ses systèmes",
          "À personne",
          "Aux clients"
        ]
      },
      "c05a148c-4917-4efd-abf3-62dbe4f6b106": {
        "q": "Qu'est-ce que l'agrégation des risques ?",
        "a": "De petits risques acceptés se combinant en une exposition inacceptable",
        "x": "Dix risques « faibles » sur le même système joyau de la couronne égalent un gros problème.",
        "wrong": [
          "Acheter une assurance pour plusieurs risques",
          "Additionner les ALE de systèmes sans rapport pour produire un chiffre total",
          "Combiner les sauvegardes en un seul magasin"
        ]
      },
      "6f7afad6-5fff-4cb3-91e9-5c1cd2dfed07": {
        "q": "Pourquoi documenter l'acceptation du risque avec une date d'expiration ?",
        "a": "Les risques acceptés doivent être réévalués",
        "x": "Les acceptations permanentes deviennent des trous invisibles.",
        "wrong": [
          "Pour garder la paperasse en ordre",
          "Parce que les auditeurs l'exigent",
          "Pour limiter la responsabilité de l'assureur si le risque se réalise"
        ]
      },
      "dfd4c70e-cb0e-4d14-8133-ec31e391c415": {
        "q": "Quelle est la différence entre un acteur de la menace et un vecteur de menace ?",
        "a": "Acteur : qui attaque ; vecteur : comment l'attaque arrive",
        "x": "E-mail d'hameçonnage (vecteur) envoyé par un groupe criminel (acteur).",
        "wrong": [
          "Le vecteur est qui attaque ; l'acteur est comment elle arrive",
          "Les vecteurs sont toujours des personnes",
          "Les acteurs sont des outils logiciels"
        ]
      },
      "7d4f51d1-a12c-45a3-befc-d8c3d6673ccd": {
        "q": "Une nouvelle réglementation apparaît en milieu d'année. Quel est le processus de risque ?",
        "a": "Évaluer l'applicabilité, analyser les écarts des contrôles actuels, planifier la remédiation, mettre à jour le registre",
        "x": "Le risque de conformité reste du risque.",
        "wrong": [
          "Demander au régulateur un délai d'un an pendant que l'équipe de sécurité étudie la règle",
          "Escalader immédiatement au conseil",
          "Attendre la première amende"
        ]
      },
      "522ff174-dbe6-401d-9ba5-23c783b09c59": {
        "q": "Que signifie la priorisation des vulnérabilités « fondée sur le risque » ?",
        "a": "Corriger selon l'exploitabilité et la valeur de l'actif",
        "x": "Un moyen sur un joyau de la couronne bat un critique sur une imprimante de labo.",
        "wrong": [
          "Tout corriger immédiatement",
          "Ignorer complètement CVSS",
          "Corriger d'abord les constats les plus anciens, quelle que soit leur gravité"
        ]
      },
      "055f189c-ed80-4ef7-8f14-1c13839e6f96": {
        "q": "Pourquoi suivre le « temps de remédiation » des constats critiques ?",
        "a": "Il mesure si le programme de vulnérabilités réduit l'exposition",
        "x": "Un critique ouvert depuis 200 jours est un risque accepté déguisé.",
        "wrong": [
          "Pour calculer les primes du personnel de l'équipe vulnérabilités",
          "C'est optionnel",
          "Les auditeurs aiment les graphiques"
        ]
      },
      "fb16cb82-8ddf-4b9d-9926-d7fd1f4f0161": {
        "q": "Qu'est-ce qu'un plan de traitement des risques ?",
        "a": "Pour chaque risque : la réponse choisie, les actions, les responsables, les délais et la note résiduelle",
        "x": "Le pont entre l'évaluation et l'action.",
        "wrong": [
          "Une police d'assurance",
          "Un registre des risques qui liste chaque risque et sa note, sans actions attachées",
          "Un ordre du jour de réunion"
        ]
      },
      "1baa4a60-e2d6-49af-9130-8173a7891ba1": {
        "q": "Qui approuve un plan de traitement des risques ?",
        "a": "Les propriétaires des risques, avec la haute direction quand il engage un budget ou accepte un risque résiduel important",
        "x": "ISO/IEC 27001 (clause 6.1.3) exige que les propriétaires des risques approuvent le plan de traitement et acceptent le risque résiduel. La sécurité propose ; l'activité décide.",
        "wrong": [
          "L'analyste de sécurité qui a identifié le risque, parce qu'il le comprend le mieux",
          "Le fournisseur qui livre le contrôle",
          "L'auditeur externe"
        ]
      },
      "5c914def-5676-47c7-a2f5-f09459917302": {
        "q": "Qu'est-ce que la « communication des risques » ?",
        "a": "Rapporter les risques en termes d'affaires sur lesquels la direction peut agir",
        "x": "« ALE de 2 M$ avec 30 % de probabilité » bat « CVE-2024-1234 est critique ».",
        "wrong": [
          "Effrayer les dirigeants pour les faire dépenser",
          "Des plongées techniques pleines de numéros CVE",
          "Sauter les rapports quand rien n'a changé depuis le dernier trimestre"
        ]
      }
    }
  },
  "cy-governance": {
    "title": "Conformité, référentiels et risque tiers",
    "summary": "Lois, référentiels, audits, vie privée et risque fournisseur. (Domaine 5.3–5.5)",
    "cards": {
      "bb4c9a68-153d-4b7f-8b09-eec406f842a0": {
        "q": "HIPAA : qui doit s'y conformer et qu'est-ce qui est protégé ?",
        "a": "Les entités couvertes et leurs associés d'affaires ; les informations de santé protégées",
        "x": "La règle de sécurité impose des mesures administratives, physiques et techniques.",
        "wrong": [
          "Toute entreprise américaine qui stocke les détails d'assurance santé des employés, y compris les données de paie sur les avantages",
          "Seulement les hôpitaux ; assureurs et cliniques sont exemptés",
          "Les données de cartes de paiement détenues par les fournisseurs de soins"
        ]
      },
      "35144cf4-960a-40d2-9219-2fc8c74c6a89": {
        "q": "Notification de compromission HIPAA : quels sont les délais ?",
        "a": "Les individus sans délai déraisonnable et sous 60 jours ; le HHS sous 60 jours pour 500 personnes et plus",
        "x": "Les compromissions touchant moins de 500 personnes sont rapportées au HHS chaque année ; les grandes exigent aussi un avis aux médias.",
        "wrong": [
          "Sous 72 heures au régulateur, et les individus seulement s'ils le demandent",
          "Sous un an après la découverte",
          "Aucun délai tant que la compromission est contenue"
        ]
      },
      "825d60bd-c317-48d2-8a55-581e1a706ba7": {
        "q": "SOX : qu'exige-t-elle de l'informatique ?",
        "a": "Une information financière fiable, qui exige des systèmes informatiques contrôlés",
        "x": "Gestion des changements, contrôles d'accès et pistes d'audit sur les systèmes financiers.",
        "wrong": [
          "Le chiffrement de chaque e-mail mentionnant des résultats ou prévisions financiers",
          "Une interdiction des appareils personnels pour le personnel des finances",
          "Un test d'intrusion annuel des systèmes financiers"
        ]
      },
      "4e825962-7ba6-40ee-8d9f-53cc5cc01af3": {
        "q": "CCPA/CPRA : quels droits les consommateurs californiens obtiennent-ils ?",
        "a": "Savoir, supprimer et refuser la vente/le partage de leurs données personnelles",
        "x": "S'applique au-dessus de seuils de revenu ou de volume de données ; amendes par violation.",
        "wrong": [
          "Notification de compromission seulement, sans autres droits",
          "Aucun droit sauf si l'entreprise a son siège en Californie et vend des données",
          "Exactement les mêmes droits que le RGPD"
        ]
      },
      "521ff040-6922-4466-afa5-6ea0a408d01a": {
        "q": "Règle de sauvegarde GLBA : qui frappe-t-elle ?",
        "a": "Les institutions financières : banques, prêteurs, même les concessionnaires automobiles offrant du financement",
        "x": "Elle exige un programme de sécurité écrit avec évaluation des risques.",
        "wrong": [
          "Les hôpitaux et fournisseurs de soins qui facturent les assureurs électroniquement",
          "Les écoles et universités",
          "Seulement les banques de plus d'un milliard de dollars d'actifs"
        ]
      },
      "e61786ab-2d68-4e31-b9bd-f96d758ac39e": {
        "q": "FERPA protège quoi ?",
        "a": "Les dossiers scolaires des étudiants : les écoles ont besoin de consentement pour les divulguer",
        "x": "Les parents (ou les étudiants adultes) peuvent inspecter et modifier les dossiers.",
        "wrong": [
          "Les dossiers médicaux détenus par les infirmières scolaires et traités sous HIPAA plutôt",
          "Les dossiers fiscaux des employés scolaires",
          "Les casiers judiciaires des étudiants"
        ]
      },
      "4e450833-2e8a-41eb-8c65-03f0b88e6553": {
        "q": "FISMA : qu'exige-t-elle des systèmes fédéraux américains ?",
        "a": "Catégoriser, sélectionner les contrôles NIST 800-53, évaluer, autoriser et surveiller en continu",
        "x": "Le RMF opérationnalise la conformité FISMA.",
        "wrong": [
          "Un seul rapport annuel d'évaluation des risques",
          "Un changement annuel de mot de passe pour chaque employé fédéral, plus un quiz de sécurité annuel",
          "Une interdiction des services cloud pour les agences"
        ]
      },
      "30d57509-a744-4a03-bee6-ee108ba0e3de": {
        "q": "PCI DSS : combien de familles d'exigences, et quel est le titre ?",
        "a": "Douze : construire des réseaux sûrs, protéger les données des titulaires, gérer les vulnérabilités, contrôler l'accès, surveiller, tester et maintenir la politique",
        "x": "S'applique à quiconque stocke, traite ou transmet des données de cartes.",
        "wrong": [
          "Six : les six objectifs de contrôle sont les exigences elles-mêmes",
          "Trois : réseau, données et accès",
          "Cinquante, une pour chaque type de canal de paiement"
        ]
      },
      "94158c00-0a86-4163-ace2-77e549b5466d": {
        "q": "Niveaux de marchands PCI DSS : qu'est-ce qui détermine SAQ contre ROC ?",
        "a": "Le volume de transactions et l'historique de compromissions décident de l'auto-évaluation contre l'audit sur site",
        "x": "Les marchands de niveau 1 exigent un rapport de conformité par un QSA.",
        "wrong": [
          "L'effectif du marchand et le nombre de magasins, quel que soit son volume de cartes",
          "La sélection aléatoire de la marque de paiement",
          "Le revenu annuel seul"
        ]
      },
      "6874be13-c312-4cac-9728-871e771df279": {
        "q": "Droits des personnes concernées RGPD au-delà de l'avis de compromission ?",
        "a": "Accès, rectification, effacement, portabilité et opposition au traitement",
        "x": "Le « droit à l'oubli » est le célèbre — avec des exceptions légales.",
        "wrong": [
          "Aucun au-delà de la notification de compromission, seul droit que le RGPD donne aux individus",
          "Seulement le droit d'accès",
          "Seulement le droit à l'effacement"
        ]
      },
      "2b1e2504-b8f3-4783-8cca-a0e441690ee9": {
        "q": "Qu'est-ce que la directive ePrivacy (« loi cookies ») ?",
        "a": "Des règles européennes exigeant le consentement avant de stocker des cookies non essentiels ou de suivre",
        "x": "Elle complète le RGPD pour les communications électroniques.",
        "wrong": [
          "Une loi fédérale américaine exigeant des bannières de consentement aux cookies sur chaque site utilisé par les Américains",
          "Une règle européenne sur le stockage des mots de passe",
          "Une directive abrogée partout"
        ]
      },
      "3beac139-d77f-4a34-846c-d74045121ace": {
        "q": "Les sept étapes du RMF du NIST dans l'ordre ?",
        "a": "Préparer, Catégoriser, Sélectionner, Mettre en œuvre, Évaluer, Autoriser, Surveiller",
        "x": "L'autorisation est une décision de risque du responsable autorisant.",
        "wrong": [
          "Identifier, Protéger, Détecter, Répondre, Rétablir, Gouverner, Améliorer",
          "Planifier, Faire, Vérifier, Agir, Revoir, Rapporter, Répéter",
          "Catégoriser, Sélectionner, Mettre en œuvre, Évaluer, Autoriser, Surveiller, puis Retirer le système"
        ]
      },
      "60347994-6e27-48eb-8c5c-2b535883ced6": {
        "q": "ISO 27001 contre 27002 ?",
        "a": "27001 : exigences certifiables pour un SMSI ; 27002 : le code de pratique avec guidance de contrôles",
        "x": "Faites-vous certifier contre 27001 en utilisant les contrôles de 27002.",
        "wrong": [
          "27001 n'est que guidance ; 27002 est la norme certifiable",
          "Les deux sont certifiables de la même façon",
          "Les deux sont des lois nationales"
        ]
      },
      "64fc3b7d-0a21-456d-9b14-bb1eb0aa387f": {
        "q": "ISO 27701 ajoute quoi à 27001 ?",
        "a": "La gestion des informations de vie privée : contrôles PIMS pour responsables et sous-traitants",
        "x": "Elle relie le management de sécurité ISO et les devoirs de vie privée type RGPD.",
        "wrong": [
          "Des contrôles de sécurité réseau pour pare-feu de périmètre, segmentation et prévention d'intrusion",
          "Un processus d'audit plus rapide pour 27001",
          "Une documentation supplémentaire sans nouveaux contrôles"
        ]
      },
      "e308d5fb-4570-43a3-ac5b-431e7e3d9f0e": {
        "q": "Contrôles CIS v8 : comment les 18 contrôles sont-ils étagés ?",
        "a": "Groupes de mise en œuvre IG1, IG2, IG3",
        "x": "Commencez à IG1 : inventaire, configurations sûres, correctifs, contrôle d'accès, sauvegardes.",
        "wrong": [
          "Par coût de mise en œuvre",
          "Par le fournisseur qui livre l'outil",
          "Par secteur d'industrie"
        ]
      },
      "59922058-ef39-4a90-810a-c041b5f48919": {
        "q": "SOC 2 : quels sont les cinq critères de services de confiance ?",
        "a": "Sécurité, Disponibilité, Intégrité du traitement, Confidentialité, Vie privée",
        "x": "La Sécurité est obligatoire ; les autres s'ajoutent selon la mission.",
        "wrong": [
          "Vitesse, Coût, Disponibilité, Support, Évolutivité",
          "Sécurité, Disponibilité et Vie privée seulement",
          "Confidentialité, Intégrité, Disponibilité, Authenticité, Responsabilité"
        ]
      },
      "a704af22-0b03-4631-ba1a-bf08606e8b11": {
        "q": "Qu'est-ce que la matrice de contrôles cloud (CCM) de la CSA ?",
        "a": "Un référentiel de contrôles propre au cloud cartographié vers ISO, SOC 2 et d'autres",
        "x": "Utilisez-la pour évaluer la sécurité des fournisseurs cloud de façon cohérente.",
        "wrong": [
          "Un modèle de contrat standard que les fournisseurs cloud doivent signer avec chaque client",
          "Un examen de certification pour auditeurs cloud",
          "Une liste de fournisseurs cloud approuvés"
        ]
      },
      "f5cdeb1e-f00f-41e0-816d-af1259b07bae": {
        "q": "COBIT en une ligne ?",
        "a": "Un référentiel de gouvernance reliant les buts de l'entreprise aux processus et contrôles informatiques",
        "x": "La réponse d'ISACA à « l'informatique livre-t-elle de la valeur d'affaires en sécurité ? »",
        "wrong": [
          "Une boîte à outils de test d'intrusion d'ISACA pour vérifier les contrôles généraux informatiques",
          "Une norme de chiffrement d'ISACA",
          "Une liste à cocher pour l'audit annuel"
        ]
      },
      "2c965484-562f-472a-9b2a-7112ea55e13c": {
        "q": "Qu'a ajouté la nouvelle fonction Gouverner du CSF 2.0 du NIST ?",
        "a": "Contexte organisationnel, stratégie de risque et surveillance de la chaîne d'approvisionnement comme fonction de haut niveau",
        "x": "La gouvernance se situe maintenant au-dessus d'Identifier, Protéger, Détecter, Répondre, Rétablir.",
        "wrong": [
          "Rien de nouveau : elle a renommé la fonction Identifier et gardé les mêmes catégories en dessous",
          "Elle a retiré la fonction Identifier",
          "Seulement de nouveaux noms pour les catégories existantes"
        ]
      },
      "818f8052-d616-4c49-9576-75e3257a5ce2": {
        "q": "FedRAMP : à quoi sert-il ?",
        "a": "Une autorisation de sécurité normalisée pour les services cloud fédéraux américains",
        "x": "Une autorisation FedRAMP épargne à chaque agence une revue séparée.",
        "wrong": [
          "Des règles européennes gouvernant quels services cloud les gouvernements des États membres peuvent acheter et utiliser",
          "Un service VPN pour le personnel fédéral",
          "Un catalogue de logiciels fédéraux approuvés"
        ]
      },
      "0a9a39d7-b249-4341-a096-39f72338df4c": {
        "q": "Que doit couvrir une politique d'utilisation acceptable ?",
        "a": "Usages permis et interdits des systèmes, manipulation des données et conséquences",
        "x": "Tout le monde la signe ; l'application doit être cohérente pour survivre aux contestations.",
        "wrong": [
          "Seulement à quelle fréquence les mots de passe doivent changer, et quels caractères ils doivent contenir",
          "Les heures de travail et de pause",
          "Le code vestimentaire du personnel"
        ]
      },
      "42298cd4-3dac-456c-9163-bf3b275f5d32": {
        "q": "Politique de mots de passe à l'ère NIST 800-63B ?",
        "a": "Phrases de passe longues, pas de rotation forcée sans cause, vérification contre les listes compromises",
        "x": "Le théâtre de la complexité est fini ; la longueur et l'unicité sont là.",
        "wrong": [
          "Changer les mots de passe chaque mois et exiger symboles, chiffres et majuscules dans chaque mot de passe",
          "Des mots de passe d'au plus huit caractères",
          "Les phrases de passe longues rendent MFA inutile"
        ]
      },
      "3b6e6946-be8e-4a5f-8646-6fb03151d5ee": {
        "q": "Que définit une politique de rétention des données ?",
        "a": "Combien de temps chaque type de données est conservé, et comment il est éliminé",
        "x": "Gardez pour le besoin légal, pas pour toujours : la rétention est aussi un multiplicateur de compromission.",
        "wrong": [
          "Le calendrier des sauvegardes nocturnes et hebdomadaires, et sur quels médias chacune est écrite",
          "La longueur minimale de mot de passe",
          "Quelles règles de pare-feu garder"
        ]
      },
      "626d2b0f-ac77-454e-a5dd-c57fc7e46a78": {
        "q": "Politique BYOD : quels sont les deux piliers techniques ?",
        "a": "Enrôlement MDM et conteneurisation séparant données de travail et personnelles",
        "x": "Plus des droits d'effacement à distance que l'utilisateur accepte explicitement.",
        "wrong": [
          "Un téléphone payé par l'entreprise pour chaque membre du personnel, configuré et possédé par l'informatique",
          "Aucun contrôle technique, juste une politique signée",
          "Un client VPN comme seul contrôle"
        ]
      },
      "8577277e-638f-4d2f-a044-f4042bcd5b40": {
        "q": "De quoi une politique de télétravail a-t-elle besoin au-delà de « utiliser un VPN » ?",
        "a": "Appareils approuvés, stockage chiffré, attentes de Wi-Fi sûr et signalement des incidents",
        "x": "Les réseaux domestiques sont un territoire hostile.",
        "wrong": [
          "Rien de plus : un VPN couvre chaque risque de télétravail, y compris l'appareil et le réseau domestique",
          "Un haut débit domestique plus rapide",
          "De nouveaux portables pour tout le personnel distant"
        ]
      },
      "993cb5f9-1426-43f4-a971-e290641aa5f8": {
        "q": "Pourquoi avoir une politique de réseaux sociaux ?",
        "a": "Pour empêcher le personnel de fuiter des informations sensibles ou d'endommager la marque en ligne",
        "x": "Couvrez comptes personnels contre officiels et revue avant publication pour les rôles sensibles.",
        "wrong": [
          "Pour encourager chaque membre du personnel à promouvoir la marque sur ses comptes personnels",
          "Pour encourager le personnel à promouvoir la marque",
          "Pour faire croître le nombre d'abonnés de l'entreprise"
        ]
      },
      "511ff6b8-02c7-4474-a34e-fda88be327e8": {
        "q": "Politique de classification des données : qu'assigne-t-elle ?",
        "a": "Des étiquettes (Public/Interne/Confidentiel/Restreint) plus des règles de manipulation par étiquette",
        "x": "La classification sans règles de manipulation est de la décoration.",
        "wrong": [
          "Des bandes salariales pour chaque rôle",
          "Des titres de poste et lignes hiérarchiques pour chaque service, pour que l'accès suive l'organigramme",
          "Des emplacements de bureau pour chaque équipe"
        ]
      },
      "a1d811b5-2a30-4632-a7f2-bd2984dad606": {
        "q": "Politique de chiffrement : que doit-elle préciser ?",
        "a": "Quelles données, quels algorithmes et longueurs de clés, et qui gère les clés",
        "x": "Imposez TLS 1.2+, AES-256 et des clés d'autorité soutenues par HSM quand le risque le justifie.",
        "wrong": [
          "Une longueur de clé approuvée pour toutes les données",
          "Le mot de passe Wi-Fi du bureau",
          "Quels fournisseurs peuvent vendre des produits de chiffrement à l'entreprise, et à quel prix"
        ]
      },
      "f112afaf-609b-42a6-a8d8-a2c3d3b39dcf": {
        "q": "Politique IR contre plan IR contre playbook ?",
        "a": "Politique : intention de la direction ; plan : approche à l'échelle de l'organisation ; playbook : pas à pas pour un scénario",
        "x": "La politique autorise, le plan organise, le playbook exécute.",
        "wrong": [
          "La politique donne les actions pas à pas ; le plan énonce l'intention de la direction ; le playbook couvre toute l'organisation",
          "Seuls les playbooks comptent en pratique",
          "La politique est écrite comme du code"
        ]
      },
      "6eb6e58d-5e93-4cf3-94a4-b3ee9066c706": {
        "q": "Politique de gestion des changements : qu'exige-t-elle ?",
        "a": "Approbation, analyse d'impact, tests, fenêtres planifiées et plans de retour arrière",
        "x": "Les changements d'urgence suivent une voie rapide — toujours documentée.",
        "wrong": [
          "Un gel de tous les changements de production",
          "Une approbation verbale de n'importe quel gestionnaire",
          "Les changements peuvent se faire à tout moment, tant que l'ingénieur les documente après"
        ]
      },
      "5c6e7999-3cfe-49f2-b906-fd99fb990bf1": {
        "q": "Audit interne contre externe : qui servent-ils ?",
        "a": "L'interne sert la direction et le conseil ; l'externe sert les régulateurs, les clients ou le public",
        "x": "L'interne peut être continu ; l'externe est ponctuel et indépendant.",
        "wrong": [
          "L'interne sert les régulateurs et le public ; l'externe sert la direction et le conseil, qui le commandent",
          "Les deux ne servent que le service informatique",
          "Aucun n'a d'audience définie"
        ]
      },
      "607f8a03-3cdf-4588-a80c-a253c95f09a2": {
        "q": "Qu'est-ce qui définit un bon périmètre d'audit ?",
        "a": "Objectifs, systèmes, période et critères clairs",
        "x": "La dérive de périmètre gaspille l'effort ; les trous de périmètre manquent le risque.",
        "wrong": [
          "Des buts larges laissés ouverts pour que les auditeurs suivent toute piste trouvée",
          "Aucune période, pour que tout l'historique soit dans le périmètre",
          "Chaque système de l'organisation"
        ]
      },
      "1ee00426-30d5-46b5-ab7e-5fb208d63e32": {
        "q": "SSAE 18 : qu'est-ce que c'est ?",
        "a": "La norme d'audit derrière les rapports SOC 1, 2 et 3",
        "x": "Un auditeur opine sur la conception et l'efficacité opérationnelle des contrôles.",
        "wrong": [
          "Une norme de chiffrement qui définit comment les preuves d'audit doivent être stockées",
          "Une loi américaine sur la protection des données",
          "Une méthodologie de test d'intrusion"
        ]
      },
      "f343f3d2-0cb9-4a4d-b178-0061e6d890e4": {
        "q": "Qu'est-ce qui compte comme preuve d'audit ?",
        "a": "Documents, journaux, configurations, entretiens et observation directe",
        "x": "Une preuve plus forte est indépendante et corroborée.",
        "wrong": [
          "Des rumeurs du personnel",
          "Les diapositives marketing du fournisseur, témoignages de clients et assurances de l'équipe de vente",
          "Les hypothèses de l'auditeur"
        ]
      },
      "755c7f8b-b3cf-4fb6-a8c9-1ed3563eb459": {
        "q": "Constatation d'audit contre observation contre recommandation ?",
        "a": "Constatation : le contrôle a échoué ; observation : faiblesse notée ; recommandation : comment corriger",
        "x": "Les constatations exigent une réponse de la direction et des dates.",
        "wrong": [
          "Les observations sont des constatations sous un autre nom",
          "Les constatations signifient qu'un contrôle a bien fonctionné",
          "Les recommandations prouvent que le contrôle a échoué"
        ]
      },
      "e8c6de31-c5a0-4b55-9e7c-19d218f35b8e": {
        "q": "Tests de conformité contre tests substantifs dans les audits ?",
        "a": "Conformité : les contrôles fonctionnent-ils comme conçus ; substantif : les nombres/données sont-ils justes",
        "x": "Testez la serrure et vérifiez aussi que la porte est restée fermée.",
        "wrong": [
          "Les tests substantifs vérifient les contrôles ; la conformité vérifie les nombres",
          "Un seul type est utilisé dans les audits",
          "Aucun n'est utilisé dans les audits modernes"
        ]
      },
      "832ab0c8-fde7-40cc-a072-01fd033d0376": {
        "q": "Qu'est-ce que l'audit continu ?",
        "a": "Des tests de contrôles automatisés et permanents au lieu d'un échantillonnage annuel",
        "x": "Des tableaux de bord plutôt que des tableurs.",
        "wrong": [
          "Des auditeurs testant chaque contrôle à la main toute l'année au lieu d'échantillonner",
          "Arrêter les audits une fois les contrôles automatisés",
          "Tester les contrôles une fois par an"
        ]
      },
      "074651eb-ac45-4efb-869b-d51209a60e12": {
        "q": "Qu'est-ce que la minimisation des données ?",
        "a": "Ne collecter et ne conserver que les données personnelles dont vous avez besoin",
        "x": "Moins de données signifie un rayon d'impact de compromission plus petit et une conformité plus facile.",
        "wrong": [
          "Tout collecter qui pourrait servir plus tard, mais le chiffrer",
          "Garder chaque enregistrement indéfiniment",
          "Chiffrer tout ce que vous collectez"
        ]
      },
      "9f489810-6061-4820-871b-43aae19800a4": {
        "q": "Qu'est-ce que la limitation des finalités ?",
        "a": "N'utiliser les données personnelles qu'aux fins pour lesquelles elles ont été collectées",
        "x": "La réutilisation marketing des données de tickets de support la viole.",
        "wrong": [
          "Utiliser les données personnelles à toute fin une fois collectées légalement",
          "Vendre les données à des partenaires",
          "Aucune limite pour l'usage interne"
        ]
      },
      "8be5ad90-05ce-4375-a19e-0c155a03cc15": {
        "q": "Données PII contre PHI contre PCI ?",
        "a": "PII : identifie une personne ; PHI : données de santé ; PCI : données de titulaires de cartes",
        "x": "Lois différentes, manipulations différentes : sachez quel régime chaque ensemble déclenche.",
        "wrong": [
          "PII : données de santé ; PHI : données de titulaires ; PCI : toute information sur une personne",
          "Seules les PII sont réglementées",
          "Les données PHI et PCI sont la même chose"
        ]
      },
      "ece3db6e-f9b8-4a3f-a027-ccf0e7780f04": {
        "q": "Qu'est-ce que la souveraineté des données ?",
        "a": "Des données soumises aux lois du pays où elles résident",
        "x": "Elle pilote les exigences de résidence et les choix de région cloud.",
        "wrong": [
          "Posséder les serveurs où les données sont stockées",
          "Un document qui laisse les données franchir toute frontière sans autres vérifications",
          "Le centre de données qu'un fournisseur utilise"
        ]
      },
      "4febccda-f55a-4cd8-a262-5f6ff7d2f1b3": {
        "q": "Droit à l'effacement : quelle est la partie difficile ?",
        "a": "Trouver chaque copie : sauvegardes, journaux, analyses, systèmes des fournisseurs",
        "x": "L'effacement doit être vérifiable sur tout le cycle de vie des données.",
        "wrong": [
          "Supprimer une ligne de base de données",
          "Rien ; l'effacement est facile",
          "Obtenir l'approbation écrite du régulateur avant chaque suppression"
        ]
      },
      "1aa6ff32-a581-4c89-97c3-0f17a9439f59": {
        "q": "Consentement opt-in contre opt-out ?",
        "a": "Opt-in : consentement avant la collecte ; opt-out : collecter jusqu'au refus",
        "x": "Le RGPD exige l'opt-in pour la plupart des traitements ; l'opt-out est plus faible.",
        "wrong": [
          "Opt-in : collecter d'abord et demander après ; opt-out : demander avant toute collecte",
          "L'opt-out protège mieux la vie privée",
          "Le consentement est optionnel dans les deux cas"
        ]
      },
      "50fa4c88-53d8-42c3-8d17-de5d2b945881": {
        "q": "Vie privée dès la conception : qu'exige-t-elle ?",
        "a": "Intégrer la vie privée aux systèmes dès le départ",
        "x": "Les sept principes fondateurs d'Ann Cavoukian.",
        "wrong": [
          "Ajouter les contrôles de vie privée après le lancement",
          "Ajouter les contrôles de vie privée après le lancement une fois l'usage réel connu",
          "Un avis de vie privée sur le site web"
        ]
      },
      "8cb138a1-90df-4feb-b58a-b59a63ffa992": {
        "q": "Responsable du traitement contre sous-traitant : qui décide le « pourquoi » ?",
        "a": "Le responsable décide des finalités et moyens ; le sous-traitant n'agit que sur instructions",
        "x": "Les deux ont des devoirs RGPD, mais le responsable porte la responsabilité première.",
        "wrong": [
          "Ce sont le même rôle",
          "Le sous-traitant décide des finalités et moyens ; le responsable ne suit que les instructions",
          "Aucun ; le régulateur décide"
        ]
      },
      "bae85109-24b2-4b16-bde4-a7e6968aee7b": {
        "q": "Transferts transfrontaliers sous le RGPD : quels mécanismes ?",
        "a": "Décisions d'adéquation, clauses contractuelles types ou règles d'entreprise contraignantes",
        "x": "Schrems II (2020) a invalidé Privacy Shield ; le cadre de protection des données UE-États-Unis (2023) donne maintenant l'adéquation pour les entreprises américaines certifiées. Les CCT exigent encore des analyses d'impact des transferts.",
        "wrong": [
          "Le chiffrement seul, sans aucun mécanisme légal de transfert",
          "Aucun mécanisme n'est nécessaire quand le transfert reste dans le même groupe d'entreprise",
          "Envoyer par e-mail avec le consentement du destinataire"
        ]
      },
      "45582ae4-f156-4158-92e9-d9ab1896a96a": {
        "q": "Dé-identification contre anonymisation ?",
        "a": "La dé-identification retire les identifiants directs mais la ré-identification peut rester possible ; l'anonymisation l'empêche irréversiblement",
        "x": "Seule la vraie anonymisation échappe au champ du RGPD.",
        "wrong": [
          "L'anonymisation retire les identifiants directs mais peut être inversée ; la dé-identification est permanente et sort les données du champ du RGPD",
          "Les deux sont entièrement réversibles",
          "Les deux retirent simplement les noms"
        ]
      },
      "1908c60b-9e87-4a36-96de-61bf026302c6": {
        "q": "Quand une AIPD est-elle exigée ?",
        "a": "Avant un traitement à haut risque : nouvelle technologie, profilage à grande échelle ou données sensibles",
        "x": "Article 35 du RGPD ; consultez le DPO et documentez les atténuations.",
        "wrong": [
          "Avant d'envoyer tout e-mail contenant des données personnelles à quelqu'un hors de l'entreprise",
          "Après le lancement, une fois les vraies données en circulation",
          "Seulement après une compromission"
        ]
      },
      "6f80ae55-5d90-41c9-834d-43f0b9b9d39a": {
        "q": "Diligence raisonnable fournisseur : que vérifiez-vous réellement ?",
        "a": "Posture de sécurité, santé financière, certificats de conformité et historique d'incidents",
        "x": "Questionnaires plus preuves : SOC 2, résumés de tests d'intrusion et références.",
        "wrong": [
          "Leur réputation de marque et logos de clients",
          "La taille de leurs bureaux",
          "À quelle vitesse leur équipe de vente répond aux demandes et à quel point leur proposition est soignée"
        ]
      },
      "07a84bce-06db-45fd-b447-9a5fb02e9659": {
        "q": "Que devrait vous donner une clause de droit d'audit ?",
        "a": "Le droit d'évaluer les contrôles du fournisseur vous-même ou via un tiers",
        "x": "Sans elle, vous dépendez entièrement de leur marketing.",
        "wrong": [
          "Un remboursement si les contrôles échouent",
          "Un rabais au renouvellement",
          "Des mises à niveau gratuites vers les nouvelles versions du produit pour la durée du contrat"
        ]
      },
      "1c69e30b-8127-4271-b06a-0c09320bfe58": {
        "q": "SolarWinds a enseigné quelle leçon de chaîne d'approvisionnement ?",
        "a": "Les mises à jour de fournisseurs de confiance peuvent porter un logiciel malveillant à des milliers à la fois",
        "x": "Examinez les pipelines de construction, exigez des SBOM et segmentez l'accès des fournisseurs.",
        "wrong": [
          "Les mises à jour des fournisseurs sont toujours sûres à installer immédiatement dès leur sortie",
          "Les fournisseurs de confiance ne font pas d'erreurs",
          "Coupez physiquement chaque système qui reçoit des mises à jour"
        ]
      },
      "d6fc404c-b569-46c4-b651-4c64fe3e3afa": {
        "q": "SLA : quelles trois choses doit-il définir ?",
        "a": "Niveaux de service, comment ils sont mesurés, et remèdes/crédits pour les manquements",
        "x": "Sans remèdes, c'est un souhait, pas un accord.",
        "wrong": [
          "Les prix seulement",
          "Les lignes directrices de marque et règles d'usage du logo du fournisseur",
          "Les calendriers de réunions"
        ]
      },
      "4d732312-b229-47f6-86c9-ef2d9e29e2e7": {
        "q": "SLA contre SLO contre SLI ?",
        "a": "SLA : promesse contractuelle ; SLO : cible interne ; SLI : la métrique mesurée",
        "x": "Les SLI alimentent les SLO ; les violations de SLO déclenchent les conséquences SLA.",
        "wrong": [
          "SLI : la promesse contractuelle ; SLA : la métrique mesurée",
          "Seuls les SLA existent en pratique",
          "Les SLO sont la promesse contractuelle"
        ]
      },
      "30169aca-806e-42c7-941c-3ec713fdb164": {
        "q": "Qu'est-ce que le risque de quatrième partie ?",
        "a": "Le risque des fournisseurs de vos fournisseurs, que vous n'avez jamais examinés",
        "x": "Cartographiez les chaînes d'approvisionnement critiques au moins une couche plus profonde.",
        "wrong": [
          "Le risque d'une quatrième couche de pare-feu que personne ne gère",
          "Il n'existe aucun tel risque",
          "Le risque des fournisseurs directs seulement"
        ]
      },
      "e4d407bd-26e1-448f-a841-572348366efd": {
        "q": "Débarquement d'un fournisseur : que doit-il se passer ?",
        "a": "Révoquer l'accès, récupérer les données, confirmer la suppression et fermer les comptes",
        "x": "Les comptes VPN orphelins de fournisseurs sont une voie de compromission classique.",
        "wrong": [
          "Laisser le fournisseur garder des copies des données",
          "Envoyer une lettre de clôture confirmant la date de fin",
          "Garder leur accès ouvert au cas où le fournisseur serait à nouveau nécessaire"
        ]
      },
      "00f936af-b80f-41c3-8410-62000d3f33db": {
        "q": "Pourquoi inclure les exigences de sécurité dans l'approvisionnement, pas après la signature ?",
        "a": "Le levier disparaît après la signature du contrat",
        "x": "Intégrez chiffrement, droits d'audit, avis de compromission et retour des données dès le départ.",
        "wrong": [
          "Les exigences de sécurité coûtent moins cher à négocier une fois le contrat signé",
          "Les fournisseurs préfèrent les demandes de sécurité tardives",
          "Les clauses de sécurité ne font que retarder la signature"
        ]
      }
    }
  },
  "secplus-soc-scenarios": {
    "title": "Opérations de sécurité : scénarios SOC",
    "summary": "Triage SIEM/SOAR, analyse de journaux et décisions sur les alertes sous forme de scénarios type examen. (Domaine 4.0)",
    "cards": {
      "e89233b9-f7c4-4889-bdda-64d169ff41bb": {
        "q": "Il est 23 h 47 un vendredi. Votre SIEM déclenche une alerte critique : le compte backup_svc vient de s'authentifier de façon interactive à un contrôleur de domaine depuis un poste du VLAN comptabilité, puis a exécuté whoami et net user. Ce compte ne s'authentifie normalement que depuis le serveur de sauvegarde à 2 h du matin. Vous êtes le seul analyste de quart. Quelle est la première action la plus défendable ?",
        "a": "Désactiver le compte et isoler le poste du réseau",
        "x": "Une source d'authentification anormale plus des commandes de reconnaissance est un motif de mouvement latéral ; le confinement vient avant l'enquête parce que chaque minute d'accès est une perte de données.",
        "wrong": [
          "Écrire à l'équipe de sauvegarde pour demander si elle mène un test hors heures",
          "Attendre une deuxième alerte pour confirmer le motif",
          "Redémarrer le poste pour dégager tout logiciel malveillant"
        ]
      },
      "175eded5-c28c-4f36-afe3-d722bc3b080b": {
        "q": "L'alerte principale de votre SOC se déclenche 2 400 fois par jour : « mouvement latéral possible » sur le port 445 entre postes et serveur d'impression. En six mois, elle a produit un vrai positif. Les analystes ont commencé à la fermer en masse sans la lire. Quel est le changement de réglage le plus défendable ?",
        "a": "Restreindre la règle aux sources non-serveurs et exiger une connexion admin",
        "x": "La correction des alertes bruyantes est la précision, pas le silence : resserrez le périmètre de la règle pour qu'elle se déclenche sur des conditions vraiment suspectes au lieu de la désactiver ou de laisser les analystes se noyer.",
        "wrong": [
          "Supprimer entièrement la règle pour arrêter le bruit",
          "Baisser sa gravité à informationnel et continuer à la fermer en masse pendant les périodes calmes",
          "La router vers une boîte partagée pour revue hebdomadaire"
        ]
      },
      "c4b60347-b127-4398-8988-3f57bc3ee79e": {
        "q": "Un commis aux finances signale un e-mail suspect avec une facture en pièce jointe à 9 h 05. À 9 h 20, trois autres employés signalent le même e-mail, et la passerelle de messagerie montre 60 copies livrées. L'empreinte de la pièce jointe est inconnue. Que devrait faire d'abord le playbook SOAR ?",
        "a": "Faire détoner la pièce jointe dans le bac à sable tout en cherchant le message dans toutes les boîtes et en le retenant pour quarantaine",
        "x": "Le triage passe à l'échelle en contenant d'abord le rayon d'impact : trouvez chaque copie, analysez la charge utile, puis retirez-la — un analyste ne peut pas courir après 60 boîtes à la main.",
        "wrong": [
          "Supprimer la copie signalée et rappeler au commis d'être prudent",
          "Bloquer le domaine de l'expéditeur et fermer l'incident",
          "Transférer la pièce jointe à l'équipe de sécurité pour avis"
        ]
      },
      "28f86d7d-4fab-44af-aa07-761677763c77": {
        "q": "Lundi matin, votre SIEM montre que l'EPS a chuté de 40 % pendant la nuit pour le flux du pare-feu. Aucune alerte ne s'est déclenchée sur le flux lui-même. Le gestionnaire du SOC demande si quelque chose a été manqué. Quelle est la première vérification la plus défendable ?",
        "a": "Vérifier le collecteur/transmetteur côté pare-feu et chercher un trou d'ingestion dans les journaux bruts",
        "x": "Une chute silencieuse d'ingestion est un échec de visibilité, pas une normalité calme — le SIEM ne peut pas alerter sur des journaux jamais reçus.",
        "wrong": [
          "Supposer que le week-end était simplement calme",
          "Redémarrer le SIEM et voir si le flux se rétablit",
          "Augmenter la licence EPS"
        ]
      },
      "bf7f25db-6032-4ecf-8ef9-909b3a17c6e2": {
        "q": "Deux alertes se déclenchent pour le même utilisateur en une heure : un échec de connexion VPN depuis un nouveau pays, puis une connexion réussie depuis ce pays suivie d'un gros téléchargement SharePoint. Individuellement, chaque alerte a un taux de faux positifs élevé. Quelle est l'action la plus défendable ?",
        "a": "Le traiter comme un compte probablement compromis et le contenir",
        "x": "La corrélation est tout l'intérêt du SIEM : des signaux individuellement bruyants se composent en indicateur fort. Agissez sur le motif, pas sur l'alerte seule.",
        "wrong": [
          "Fermer les deux alertes, puisque la connexion a réussi",
          "Écrire à l'utilisateur pour demander s'il voyage",
          "Désactiver l'accès VPN pour tous jusqu'à ce que l'utilisateur réponde pour confirmer le voyage"
        ]
      },
      "d44ef4bf-9594-4e28-b3ec-25d72fa45e51": {
        "q": "Le service juridique demande des journaux de pare-feu d'il y a 14 mois pour un procès. Votre politique de rétention garde les journaux chauds 90 jours, tièdes 12 mois et les archives froides 7 ans. Le chef du SOC dit que les bandes d'archives sont « quelque part ». Quelle est la réponse opérationnelle correcte ?",
        "a": "Restaurer l'archive froide pour cette période, documenter la chaîne de garde et remettre au juridique les journaux vérifiés",
        "x": "Les niveaux de rétention existent précisément pour cela : le stockage froid est l'archive de conformité. « Quelque part » signifie que le processus de récupération n'a jamais été testé — corrigez cela après cette demande.",
        "wrong": [
          "Dire au juridique que les journaux sont partis après 90 jours",
          "Envoyer les journaux tièdes des 12 derniers mois et dire au juridique que les deux mois supplémentaires n'ont jamais été collectés",
          "Demander au juridique de resserrer la demande à 90 jours"
        ]
      },
      "2ddab55d-8e52-4681-a9db-1812a74ac132": {
        "q": "NetFlow montre un poste ouvrant une connexion HTTPS vers la même IP externe toutes les 60 secondes, ±2 secondes, transférant environ 4 Ko chaque fois, pendant six heures. L'IP n'a aucun nom de domaine ni entrée de renseignement sur les menaces. L'utilisateur insiste qu'il « naviguait juste ». Quelle est la conclusion la plus défendable ?",
        "a": "Le traiter comme un balisage C2 probable : isoler l'hôte et capturer la mémoire avant remédiation",
        "x": "Des intervalles réguliers comme une machine avec de minuscules charges cohérentes sont la signature du balisage ; l'absence des flux de renseignement ne prouve rien sur un C2 frais ou privé.",
        "wrong": [
          "Accepter l'explication de l'utilisateur qu'il naviguait et fermer le ticket",
          "Bloquer l'IP et fermer le dossier",
          "Attendre que l'agent de poste le mette en quarantaine"
        ]
      },
      "87e957bf-afbc-41ee-8e08-5d3361987b7a": {
        "q": "Vous chassez les menaces dans un parc de 2 000 postes. Votre hypothèse : un attaquant utilise les tâches planifiées pour la persistance. Quelle chasse a le plus de chances de le révéler ?",
        "a": "Compter en pile les événements de création de tâches planifiées et enquêter sur les écarts rares",
        "x": "La chasse fonctionne par anomalie, pas par volume : les tâches planifiées légitimes se répètent des milliers de fois, donc les écarts rares sont là où les attaquants se cachent.",
        "wrong": [
          "Lire manuellement chaque tâche planifiée sur chaque poste",
          "Compter le nombre total de tâches planifiées du parc et le comparer au mois dernier",
          "Chercher le mot malware dans les noms de tâches"
        ]
      },
      "0a9adb7c-0e2f-4b82-af9d-0ce4e1b35a3e": {
        "q": "Les journaux de votre fournisseur d'identité montrent qu'un utilisateur a reçu 47 invites push MFA en 20 minutes à 3 h du matin, puis en a approuvé une. Dix minutes plus tard, le compte a accédé à la base de données clients qu'il ne touche jamais normalement. Quelle est la première action la plus défendable ?",
        "a": "Désactiver le compte, révoquer ses sessions et exiger un réenrôlement MFA résistant à l'hameçonnage",
        "x": "47 invites puis une approbation, c'est du bombardement push, et l'accès anormal à la base confirme la compromission de session. La session doit mourir, et SMS/push seuls ne doivent pas être la voie de rentrée.",
        "wrong": [
          "Demander à l'utilisateur s'il a approuvé l'invite",
          "Bloquer la base de données pour le service de l'utilisateur",
          "Réinitialiser le mot de passe de l'utilisateur mais laisser les sessions existantes actives pour qu'il continue à travailler"
        ]
      },
      "15e1433a-b0f9-4299-abf5-7638ba83b5eb": {
        "q": "La DLP signale un ingénieur téléversant 12 Go de code source vers un disque cloud personnel sur trois nuits. Les RH confirment que l'ingénieur a démissionné la semaine dernière et que son dernier jour est vendredi. Aucun logiciel malveillant n'est impliqué. Quelle est la réponse la plus défendable ?",
        "a": "Escalader immédiatement à la direction et au juridique comme vol de données interne soupçonné, en préservant les journaux DLP",
        "x": "Des employés partants exfiltrant des données est le motif interne classique ; c'est d'abord une affaire de personnel et juridique, technique ensuite. Préservez les preuves avant de confronter quiconque.",
        "wrong": [
          "Bloquer le disque cloud et envoyer un avertissement à l'ingénieur",
          "Supposer que c'est une sauvegarde personnelle et fermer l'alerte",
          "Effacer immédiatement le portable de l'ingénieur"
        ]
      },
      "086777e0-634b-4a65-b173-70d331708f27": {
        "q": "Le compte d'un contractuel se connecte de Chicago à 13 h et de Singapour à 13 h 40. Le gestionnaire du contractuel dit qu'il « voyage beaucoup ». Quelle est l'action la plus défendable ?",
        "a": "Désactiver le compte et révoquer les sessions en attendant la vérification",
        "x": "Le voyage impossible est de la physique, pas de la politique : aucune assurance d'un gestionnaire ne l'emporte sur un compte à deux endroits à la fois. Vérifiez après le confinement, jamais avant.",
        "wrong": [
          "Accepter l'explication du gestionnaire et mettre le contractuel sur liste d'autorisation",
          "Demander au contractuel de confirmer par e-mail",
          "Relever le seuil d'alerte pour les contractuels"
        ]
      },
      "da3fb8e2-6af2-4fb2-9230-38a90eff725f": {
        "q": "Votre équipe de trois analystes traite 400 signalements d'hameçonnage par mois à la main. Le RSSI a approuvé un projet d'automatisation SOAR ce trimestre. Que devrait-il automatiser d'abord ?",
        "a": "Extraction d'URL et de pièces jointes, détonation en bac à sable, recherche dans les boîtes et blocage d'IoC pour les hameçonnages signalés",
        "x": "Automatisez d'abord le flux à plus haut volume et plus faible jugement : le triage d'hameçonnage est répétitif, urgent et éprouvé. Le commandement d'incident reste humain.",
        "wrong": [
          "Fermeture automatique des signalements d'hameçonnage à l'arrivée, avec un e-mail résumé hebdomadaire au RSSI sur ce qui a été fermé",
          "Désactiver automatiquement les utilisateurs qui cliquent sur des liens",
          "Un robot conversationnel qui rappelle aux utilisateurs de ne pas cliquer"
        ]
      },
      "6e2740a3-b7c7-4290-b454-12e6596621ab": {
        "q": "Pendant une revue d'incident, vous découvrez que le nouveau système RH cloud n'envoie aucun journal au SIEM. Il détient numéros de sécurité sociale et coordonnées bancaires pour 4 000 employés. Quelle est l'action immédiate la plus défendable ?",
        "a": "Activer maintenant la transmission de journaux du système RH et ajouter une détection d'exportations massives anormales",
        "x": "Un système détenant des données joyaux de la couronne avec zéro visibilité SIEM est un angle mort, pas un élément d'arriéré — la couverture vient avant l'analyse parfaite.",
        "wrong": [
          "Ajouter le système RH au plan d'intégration SIEM de l'an prochain, avec les autres applications SaaS",
          "Compter sur la journalisation propre du fournisseur",
          "Bloquer le système RH d'Internet"
        ]
      },
      "69407531-0dc0-4593-a88d-de6ad807d50e": {
        "q": "L'analyse chronologique forensique montre que l'horloge d'un poste avait 47 minutes de retard sur le contrôleur de domaine pendant la fenêtre d'incident. Le SIEM a corrélé ses événements aux journaux du pare-feu par horodatage. Quel est l'impact sur votre enquête ?",
        "a": "L'ordre des événements entre sources est peu fiable jusqu'à correction de l'écart",
        "x": "La corrélation suppose des horloges synchronisées ; un écart de 47 minutes peut inverser cause et effet. NTP est un contrôle de sécurité, pas juste de l'hygiène.",
        "wrong": [
          "Aucun ; les horodatages sont assez proches",
          "Jeter entièrement les journaux du poste",
          "Décaler chaque horodatage de pare-feu de 47 minutes et traiter la corrélation comme correcte"
        ]
      },
      "4417807d-ff07-48e7-a855-c482360e1de2": {
        "q": "Un analyste de niveau 1 voit des extensions de fichiers type rançongiciel apparaître sur un partage de fichiers, plus des copies fantômes désactivées sur deux hôtes. Le manuel dit « escalader un rançongiciel soupçonné ». L'analyste hésite, ne voulant pas « crier au loup » un vendredi soir. Que devraient dicter la culture et le processus du SOC ?",
        "a": "Escalader immédiatement — un rançongiciel soupçonné atteint toujours la barre d'escalade, et personne n'est puni pour une escalade de bonne foi",
        "x": "Les critères d'escalade doivent être explicites et sans blâme : le coût d'un appel rançongiciel retardé écrase celui d'une fausse alerte. L'hésitation est un échec de processus.",
        "wrong": [
          "Attendre lundi pour que le personnel senior le revoie",
          "Restaurer discrètement les fichiers sans le dire à personne",
          "Lancer d'abord un scan antivirus et n'escalader que s'il trouve quelque chose"
        ]
      },
      "61f95335-9eb7-48db-ac5f-6e6229b944f7": {
        "q": "Le RSSI demande « un rapport sur les tendances d'hameçonnage ce trimestre » et le gestionnaire du SOC demande « un tableau de bord des campagnes d'hameçonnage actuelles ». Quelle est la distinction correcte dans ce que vous livrez ?",
        "a": "Le RSSI obtient un rapport ponctuel avec tendances ; le gestionnaire du SOC obtient un tableau de bord en direct",
        "x": "Les rapports répondent « que s'est-il passé et que devrions-nous faire » ; les tableaux de bord répondent « que se passe-t-il maintenant ». Les confondre donne aux dirigeants un écran clignotant et aux analystes un PDF périmé.",
        "wrong": [
          "Envoyer aux deux le même lien de tableau de bord",
          "Envoyer aux deux le même PDF trimestriel",
          "Le RSSI obtient un tableau de bord en direct ; le gestionnaire du SOC obtient le rapport trimestriel de tendances"
        ]
      },
      "dbb2c4f2-d1da-46d8-b5e8-d41a1a89c892": {
        "q": "Une alerte se déclenche sur une empreinte sans aucun résultat de réputation. La prochaine étape de l'analyste est l'enrichissement avant escalade. Quel enrichissement a le plus de valeur ?",
        "a": "Faire détoner le fichier dans un bac à sable et tirer processus parent, ligne de commande et connexions réseau de l'EDR",
        "x": "Les empreintes inconnues se décident par le comportement, pas la réputation : ce que le fichier a fait sur le poste l'emporte sur ce qu'aucune base ne sait de lui.",
        "wrong": [
          "Chercher le nom de fichier en ligne et faire confiance au premier résultat",
          "Envoyer le fichier par e-mail à l'équipe pour avis",
          "Vérifier si la taille du fichier est inhabituellement grande"
        ]
      },
      "c9fc58c9-cbdc-481f-a770-0dcaf8e33882": {
        "q": "Vos journaux DNS montrent un hôte interne générant 40 000 requêtes par heure vers des sous-domaines d'apparence aléatoire d'un seul domaine, chacun de plus de 60 caractères de texte à haute entropie. Les journaux du proxy web ne montrent rien d'inhabituel. Quelle est la conclusion et l'action les plus défendables ?",
        "a": "Tunnel DNS probable pour exfiltration ou C2 : bloquer le domaine et enquêter sur l'hôte",
        "x": "Un DNS à haut volume et haute entropie vers un domaine sans trafic web correspondant est la signature du tunnel ; le blocage au niveau DNS l'arrête pour chaque protocole.",
        "wrong": [
          "Une application mal configurée réessayant des résolutions ; l'ignorer sauf plaintes des utilisateurs",
          "Bloquer le port 80 sur l'hôte",
          "Attendre que l'EDR détecte quelque chose"
        ]
      },
      "c902aba9-80a6-4b8d-b205-35b5945c81f2": {
        "q": "Votre chef de SOC veut prouver que les nouvelles règles EDR fonctionnent. Elle propose de suivre le volume total d'alertes. Quelle métrique devrait-elle suivre plutôt, et pourquoi ?",
        "a": "Taux de vrais positifs et délai moyen de détection/réponse",
        "x": "Le volume d'alertes mesure le bruit, pas la sécurité : une règle se déclenchant 10 000 fois avec 3 vrais positifs est pire qu'une se déclenchant 10 fois avec 9. Mesurez les résultats.",
        "wrong": [
          "Le volume total d'alertes",
          "Le nombre de tableaux de bord construits",
          "À quelle vitesse les analystes ferment les tickets après chaque nouvelle règle"
        ]
      },
      "eac09f82-d3c9-405a-b3b7-8b7a7a04c52e": {
        "q": "Après une mise à niveau du micrologiciel du pare-feu, le SIEM cesse d'analyser ses journaux : les événements arrivent mais les champs sont vides, et le tableau « principaux ports bloqués » devient blanc. Aucune alerte ne se déclenche. Quelle est la réponse la plus défendable ?",
        "a": "Le traiter comme une panne de détection : corriger l'analyseur et retraiter les journaux bruts",
        "x": "Des journaux non analysés sont des journaux invisibles — tableaux et règles bâtis sur les champs deviennent silencieusement aveugles. La rétention brute rend la panne récupérable.",
        "wrong": [
          "Attendre que le fournisseur le corrige dans la prochaine version",
          "Réécrire l'analyseur de zéro avant de vérifier ce qui a changé dans le format de journal",
          "Rien n'est perdu, parce que le pare-feu bloque encore"
        ]
      },
      "e17ef1f6-1be6-4241-a28c-e7b211358d78": {
        "q": "Deux tickets arrivent : (1) un CVE critique sur la page de connexion protégée par WAF du site public, aucun exploit observé ; (2) une alerte de gravité moyenne de préparation de données (grosses archives) sur le serveur de fichiers des finances par un compte de service. Lequel est la priorité opérationnelle supérieure et pourquoi ?",
        "a": "L'alerte de préparation de données — un comportement d'adversaire observé sur des données joyaux de la couronne l'emporte sur un CVE non exploité, même critique",
        "x": "La classification de gravité doit peser l'activité malveillante observée au-dessus de la gravité théorique : la préparation est une étape tardive de la chaîne de frappe, tandis que le CVE est une possibilité derrière un WAF.",
        "wrong": [
          "Le CVE critique sur la page de connexion, parce qu'une gravité critique l'emporte toujours sur une alerte moyenne, quoi qu'on observe",
          "Les deux sont égaux ; travaillez-les dans l'ordre d'arrivée",
          "Le site web, parce qu'il fait face aux clients"
        ]
      },
      "0b9c0c84-f74a-4ad1-a3e6-762c031df9ce": {
        "q": "Il est 18 h et vous remettez un triage en direct à l'analyste de nuit : un berceau de téléchargement PowerShell suspect a été bloqué sur un poste, l'utilisatrice est l'adjointe de direction du directeur financier, et l'EDR ne montre aucune autre activité. Quelle est la relève la plus défendable ?",
        "a": "Une relève écrite avec chronologie, IoC, ce qui a été bloqué, ce qui n'a PAS encore été vérifié et prochaines étapes explicites",
        "x": "Les relèves de quart sont là où les enquêtes meurent : les hypothèses non dites deviennent des suivis manqués. Documentez les questions ouvertes, pas seulement les fermées.",
        "wrong": [
          "Leur dire que l'EDR s'en est occupé",
          "Un résumé verbal rapide que le téléchargement a été bloqué, avec promesse d'envoyer les IoC le matin",
          "Écrire au directeur financier au sujet de l'incident"
        ]
      },
      "b37b0b5c-57ae-4f78-bb52-4a0bd7ea76fe": {
        "q": "Votre équipe s'abonne à trois flux commerciaux de renseignement sur les menaces. Les analystes se plaignent que les flux produisent des milliers d'IoC par jour et que personne ne les utilise. Quelle est la correction la plus défendable ?",
        "a": "Définir d'abord les exigences de détection, puis filtrer et faire expirer les IoC des flux contre elles",
        "x": "Le renseignement sans exigences est du bruit : les flux doivent être filtrés vers ce sur quoi votre pile peut agir, et les IoC doivent expirer sinon ils deviennent des listes de blocage périmées qui cassent l'activité.",
        "wrong": [
          "Acheter un quatrième flux pour une meilleure couverture",
          "Bloquer immédiatement chaque IoC de chaque flux",
          "Annuler les flux et compter sur les blogues des fournisseurs et alertes de recherche web pour les nouvelles menaces"
        ]
      },
      "06767b06-3cfb-4781-897f-aea66e5ed8b1": {
        "q": "L'EDR signale un poste : un binaire signé a chargé latéralement une DLL malveillante, puis ouvert une connexion sortante. L'utilisateur est au milieu d'une présentation client sur cette machine. Quelle est l'action la plus défendable ?",
        "a": "Isoler immédiatement l'hôte du réseau et déplacer la présentation",
        "x": "Le chargement latéral de DLL plus C2 est une intrusion active, pas une alerte suspecte ; l'isolation réseau préserve l'hôte pour la forensique tout en arrêtant l'hémorragie. La présentation peut déménager.",
        "wrong": [
          "Laisser la présentation finir, puis enquêter",
          "Tuer le processus malveillant mais laisser le réseau actif pour que la présentation continue",
          "Demander à l'utilisateur de lancer l'antivirus quand cela lui convient"
        ]
      },
      "394077b9-2588-4806-b5b0-031316fada70": {
        "q": "Un rapport de renseignement sur les menaces dit qu'un affilié rançongiciel abuse des abonnements d'événements WMI pour la persistance dans les réseaux manufacturiers. Vous exploitez une usine avec 300 hôtes Windows. Quelle est la chasse la plus défendable ?",
        "a": "Interroger tous les hôtes pour consommateurs, filtres et liaisons d'événements WMI, comparer à une référence connue bonne et enquêter sur les écarts",
        "x": "La chasse part d'une hypothèse et d'une référence : énumérez le mécanisme partout, et les écarts — pas le volume — révèlent l'attaquant.",
        "wrong": [
          "Désactiver WMI sur les 300 hôtes immédiatement par stratégie de groupe, puis attendre de voir si l'activité de l'affilié s'arrête",
          "Chercher le mot rançongiciel dans les journaux d'événements",
          "Réimager chaque hôte avant de chasser"
        ]
      }
    }
  }
};
