// Traduction fr-FR (français de France), registre « vous » des decks
// Cyber (cy-frameworks … cy-malware, puis cy-threat-intel,
// cy-detection-labs et cy-vulns : 9 decks, 242 cartes, 1 puzzle) —
// quatrième tranche de contenu cartes (2026-12-17), après les decks
// gratuits, Security+ et CISSP, plus la tranche du 2026-12-21
// (60 cartes ; cy-threat-actors/cy-malware étaient déjà traduits).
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
  }
};
