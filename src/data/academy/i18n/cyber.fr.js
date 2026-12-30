// Traduction fr-FR (français de France), registre « vous » des decks
// Cyber (cy-frameworks … cy-malware, puis cy-threat-intel,
// cy-detection-labs et cy-vulns, puis cy-cloud-arch …
// secplus-soc-scenarios, puis secplus-hardening-vuln …
// secplus-thirdparty-scenarios : 31 decks, 846 cartes, 1 puzzle) —
// quatrième tranche de contenu cartes (2026-12-17), après les decks
// gratuits, Security+ et CISSP, plus les tranches du 2026-12-21
// (60, 213 puis 200 cartes) et du 2026-12-22 (191 cartes,
// Cyber complet 37/37 leçons ; cy-threat-actors/cy-malware et
// cy-crypto/cy-concepts étaient déjà traduits).
// Options équilibrées en longueur : dans la tranche du
// 2026-12-22, le rang de longueur de la bonne réponse est
// quasi uniforme (50/46/48/47 du plus long au plus court).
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
        "a": "Initial Access (comme indiqué)",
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
          "Initial Access (dans l'usage quotidien)",
          "Reconnaissance (dans la pratique courante)"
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
          "Planifier, faire, vérifier, agir, dans la plupart des environnements, dans ce processus",
          "Identifier, protéger, détecter, répondre, rétablir, sans aucune nouvelle fonction ajoutée",
          "Prévenir, détecter, corriger"
        ]
      },
      "dd377f4c-474d-424e-bb4f-795616d5a063": {
        "q": "Que relie le modèle Diamond ?",
        "a": "L'adversaire, la capacité, l'infrastructure, la victime",
        "x": "Utilisé dans l'analyse du renseignement sur les menaces.",
        "wrong": [
          "Les personnes, les processus et la technologie, dans une configuration typique",
          "L'acteur de la menace, la vulnérabilité, l'impact et la probabilité",
          "La menace, la vulnérabilité et l'impact, dans l'exploitation quotidienne"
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
          "Un langage de requête pour rechercher dans les données d'un SIEM, dans un déploiement habituel",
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
          "Une équipe rouge externe engagée une fois par an, dans la plupart des déploiements réels, comme indiqué",
          "L'équipe de communication pendant une brèche"
        ]
      },
      "590d95c6-336c-4adc-8ca1-230cc868984f": {
        "q": "Qu'est-ce que l'OSINT ?",
        "a": "Le renseignement issu de sources accessibles au public",
        "x": "Moteurs de recherche, réseaux sociaux, DNS, journaux de transparence des certificats.",
        "wrong": [
          "Le renseignement recueilli auprès de sources classifiées",
          "Le renseignement acheté sur les marchés du dark web, selon la pratique courante",
          "Le renseignement provenant d'initiés chez la cible, dans des conditions standard"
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
          "La sécurisation de services joints par adresse IP, pour la plupart des charges de production",
          "La signature de versions logicielles"
        ]
      },
      "28a40ccd-e9c6-48db-9cf6-49d6dfb32d57": {
        "q": "Quand un certificat SAN vaut-il mieux qu'un certificat générique ?",
        "a": "Plusieurs noms de domaine différents sur un même certificat",
        "x": "Le SAN liste chaque nom explicitement ; un certificat générique ne couvre que les sous-domaines d'un seul domaine.",
        "wrong": [
          "Quand vous devez couvrir tous les sous-domaines d'un seul nom de domaine",
          "Quand vous devez chiffrer des e-mails, dans les hypothèses habituelles",
          "Quand vous devez chiffrer un disque"
        ]
      },
      "0cb1f08e-645e-482b-b7a0-b8364f590717": {
        "q": "Quel est le risque d'un certificat autosigné en production ?",
        "a": "Aucun tiers de confiance ne s'en porte garant",
        "x": "Très bien pour les tests ; la production exige une chaîne d'AC de confiance.",
        "wrong": [
          "Il ne peut pas chiffrer le trafic, dans un environnement typique",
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
          "Les chiffrements par bloc chiffrent bit par bit ; les chiffrements par flux utilisent des morceaux de taille fixe, en général",
          "Les chiffrements par bloc n'ont pas besoin d'IV ; les chiffrements par flux en ont toujours besoin, dans la plupart des environnements",
          "Les chiffrements par flux sont toujours plus robustes que les chiffrements par bloc"
        ]
      },
      "b2f3d564-cc07-431a-bb0b-46ed52cce6b3": {
        "q": "Pourquoi préférer AES-GCM à AES-CBC ?",
        "a": "GCM ajoute le chiffrement authentifié",
        "x": "CBC seul a besoin d'un HMAC séparé pour détecter une altération.",
        "wrong": [
          "GCM utilise une clé plus longue que CBC",
          "CBC est plus rapide et tout aussi sûr, dans cette architecture",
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
          "Le chiffrement est à sens unique ; le hachage est réversible, conformément à la pratique courante, par ce moyen"
        ]
      },
      "3b6ce132-71ff-40d6-bd7b-da4f6a622000": {
        "q": "Quelles sont les étapes de création d'une signature numérique ?",
        "a": "Hacher le message, puis signer l'empreinte avec la clé privée de l'expéditeur",
        "x": "Pour RSA, on décrit souvent cela comme le chiffrement de l'empreinte. La vérification utilise la clé publique de l'expéditeur, rehache le message et compare.",
        "wrong": [
          "Chiffrer le message avec la clé publique du destinataire, puis hacher le texte chiffré",
          "Hacher le message deux fois avec des algorithmes différents, dans la plupart des déploiements réels",
          "Signer l'empreinte avec la clé publique de l'expéditeur"
        ]
      },
      "96df2fd9-b6f4-43f6-be1d-3f197ac8c567": {
        "q": "Un navigateur fait confiance au certificat d'un site web. Qu'a-t-il réellement vérifié ?",
        "a": "La chaîne complète : la feuille signée par l'intermédiaire, l'intermédiaire par une racine de confiance, dans un déploiement habituel",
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
        "a": "ECC : une courbe de 256 bits rivalise avec RSA-3072 avec beaucoup moins de calcul, dans ce scénario",
        "x": "ECC convient aux mobiles et aux appareils contraints.",
        "wrong": [
          "RSA : les clés fondées sur la factorisation sont plus robustes, bit pour bit, que n'importe quelle courbe",
          "Ils sont équivalents à longueur de bits égale",
          "La longueur en bits n'influe pas sur la robustesse, dans la plupart des environnements, dans ce déploiement"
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
          "Copier une clé vers un HSM de sauvegarde, dans des circonstances ordinaires",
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
          "Les applications mobiles n'ont pas le droit de chiffrer des données, dans les déploiements typiques"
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
          "L'intégrité seulement, parce que les fichiers sont modifiés, pour la plupart des charges de travail",
          "Aucun, parce qu'aucune donnée ne quitte le réseau",
          "La confidentialité seulement, parce que les fichiers chiffrés ne peuvent plus être lus"
        ]
      },
      "b0e41a25-affd-45dc-b2cf-0ee3ea8c4d40": {
        "q": "Une base de données affiche des soldes de comptes erronés, sans aucune panne. Quel objectif a échoué ?",
        "a": "L'intégrité : les données sont présentes et accessibles, mais indignes de confiance",
        "x": "Les sauvegardes restaurent la disponibilité ; seules des copies propres et vérifiées restaurent l'intégrité.",
        "wrong": [
          "La confidentialité : tenir l'information à l'écart des regards non autorisés, dans des conditions normales",
          "L'authentification : la base de données n'a jamais vérifié qui a modifié les soldes, en résumé",
          "L'imputabilité : personne n'a journalisé qui a modifié les soldes, pour la plupart des charges de travail"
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
        "a": "La confidentialité (la variante courante)",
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
          "Accorder les autorisations, prouver l'identité, journaliser les actions, dans ce schéma",
          "Prouver l'identité, journaliser les actions, accorder les autorisations, dans les faits",
          "Journaliser les actions, prouver l'identité, accorder les autorisations, dans ce scénario"
        ]
      },
      "28930d6f-50d0-426e-8afe-14fa575424a4": {
        "q": "Que permet la partie journalisation de AAA ?",
        "a": "Les pistes d'audit, la facturation et la reconstruction forensique",
        "x": "Sans journalisation, vous ne pouvez pas prouver qui a fait quoi.",
        "wrong": [
          "Des connexions plus rapides, parce que les sessions peuvent être mises en cache et rejouées en sécurité",
          "Une application plus stricte des mots de passe, dans des conditions normales d'exploitation",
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
          "Faire confiance aux appareils du LAN ; vérifier ceux à distance, dans la plupart des environnements, au quotidien",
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
          "Fusionner les sous-réseaux pour simplifier la politique, dans la plupart des environnements, par ce moyen"
        ]
      },
      "6455c1c3-d032-4660-a1ec-347e0d583891": {
        "q": "Que signifie la « validation continue » dans la confiance zéro ?",
        "a": "Revérifier l'identité, l'état de l'appareil et le contexte tout au long de la session",
        "x": "Un jeton de session volé ne devrait pas, à lui seul, accorder un accès durable.",
        "wrong": [
          "Authentifier une fois à la connexion, puis faire confiance à la session jusqu'à son expiration",
          "Réauthentifier les utilisateurs une fois par an",
          "Vérifier l'état de l'appareil seulement à l'inscription, dans la plupart des environnements, comme indiqué"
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
          "Des ralentisseurs qui freinent les véhicules à l'entrée, au quotidien",
          "Des mâts de drapeau, dans le cadre de l'exploitation quotidienne, pour ce service"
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
          "Les attaques réseau à distance, dans la configuration habituelle",
          "L'infection par un logiciel malveillant, dans le cas présent",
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
          "Un enregistrement des visiteurs plus rapide, dans une configuration de production classique",
          "L'accès au Wi-Fi invité",
          "Les limites d'occupation du bâtiment fixées par la réglementation incendie"
        ]
      },
      "0313a8e5-26ba-4714-9db6-d0b4878f66c7": {
        "q": "Empreinte digitale, iris, visage, voix : que sont-ils ?",
        "a": "Des facteurs d'authentification biométriques (quelque chose que vous êtes)",
        "x": "Ils authentifient l'identité ; ils ne remplacent pas l'autorisation.",
        "wrong": [
          "Des facteurs de connaissance (quelque chose que vous savez), dans la mise en œuvre habituelle",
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
          "La moyenne du FAR et du FRR (la forme conventionnelle)"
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
          "L'inhérence : quelque chose que vous êtes, dans ce flux de travail",
          "Le lieu : un endroit où vous êtes, dans ce dispositif"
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
          "Un seul administrateur de confiance pour tous les systèmes, dans la plupart des déploiements réels, dans les faits",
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
          "Deux copies de sauvegarde des données, dans la plupart des déploiements réels, pour ce service"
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
          "Une mesure détective qui enregistre les sessions inactives, comme prévu",
          "Une mesure physique appliquée par le personnel des installations, pour un usage général",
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
          "Un compte a été verrouillé (selon la définition courante)"
        ]
      },
      "4f64c37b-a6c0-4d14-9ac8-e9ead5f6a7c1": {
        "q": "L'Event ID Windows 4624 signifie…",
        "a": "Une ouverture de session réussie",
        "x": "Le type d'ouverture de session 10 est RemoteInteractive (RDP).",
        "wrong": [
          "Un échec d'ouverture de session, dans cette plateforme",
          "Un compte a été verrouillé (la forme standard)",
          "Un compte d'utilisateur a été créé"
        ]
      },
      "bd80d88d-6c30-4acc-a908-02cee6dae6fa": {
        "q": "L'Event ID Windows 1102 signifie…",
        "a": "Le journal d'audit de sécurité a été effacé",
        "x": "Un indicateur fort d'anti-forensique.",
        "wrong": [
          "Un utilisateur a fermé sa session, dans un environnement typique",
          "Un service a été démarré (la forme habituelle)",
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
        "a": "Received (dans ce cadre)",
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
          "Ils analysent les pièces jointes à la recherche de logiciels malveillants connus, en bref"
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
          "Une copie des données de production pour les tests, conformément à la pratique courante",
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
          "Une alerte de test générée pendant un exercice, dans cette configuration"
        ]
      },
      "309193ef-a5ae-4491-9e40-8119a8f85ade": {
        "q": "Un serveur exécute Telnet, FTP et une ancienne version de SMB. Quelle est la PREMIÈRE étape de durcissement ?",
        "a": "Désactiver les services inutiles et fermer les ports inutilisés",
        "x": "Réduisez la surface d'attaque avant d'appliquer les correctifs : si rien n'écoute, rien ne peut être exploité.",
        "wrong": [
          "Placer un nouveau pare-feu devant le serveur, dans un environnement de production typique",
          "Changer le mot de passe de chaque compte du serveur, dans la plupart des environnements",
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
          "Des pare-feu hôtes pour chaque système d'exploitation, pour ce réseau",
          "Des clients VPN intégrés à chaque système d'exploitation, dans de nombreux cas",
          "Des analyseurs de logiciels malveillants intégrés à Windows, macOS et Linux"
        ]
      },
      "ec892784-1891-4c09-a06c-c3c0d3bfc8e5": {
        "q": "EDR contre antivirus traditionnel : quelle est la différence clé ?",
        "a": "L'EDR enregistre le comportement et permet la réponse ; l'antivirus correspond surtout à des signatures, dans des conditions standard",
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
          "Il remplace l'antivirus sur le point de terminaison, conformément à la pratique courante, dans ce modèle",
          "Il chiffre tout le trafic sortant de la machine, même sur les réseaux non fiables",
          "Il filtre le trafic de tout le sous-réseau"
        ]
      },
      "28902ff5-80b4-48b0-a6c0-d3e0ccaa2d14": {
        "q": "Un PC kiosque doit démarrer sur la même image propre à chaque redémarrage. Quelle mesure ?",
        "a": "Une image de référence restaurée au redémarrage ou protégée en écriture, dans les déploiements typiques",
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
          "Une sauvegarde chiffrée d'un système connu comme sain, dans la plupart des environnements, dans ce modèle"
        ]
      },
      "4877e970-4f4c-4e5f-92bd-f8266c0811ed": {
        "q": "Pourquoi désactiver Autorun/AutoPlay sur les hôtes Windows ?",
        "a": "Les logiciels malveillants sur USB s'exécuteraient sinon dès l'insertion",
        "x": "Un vecteur d'accès initial classique ; désactivez-le via GPO.",
        "wrong": [
          "Cela ralentit les temps de démarrage et d'ouverture de session, en usage ordinaire",
          "Cela consomme trop de mémoire sur les anciens hôtes et ralentit les ouvertures de session",
          "Cela entre en conflit avec les pilotes d'imprimante, dans des conditions ordinaires d'exploitation"
        ]
      },
      "2406bf5d-a1f0-484f-b2c2-996a192bbf29": {
        "q": "À quoi sert une CMDB dans les opérations de sécurité ?",
        "a": "Un inventaire unique des actifs, de leurs propriétaires et de leurs configurations, selon la pratique courante",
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
          "Pour documenter les actifs en vue des demandes d'assurance, pour la plupart des charges de production, dans ce système",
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
          "Formaté rapidement une fois, puis revendu, dans une configuration typique",
          "Supprimé fichier par fichier, puis donné, dans ce réseau",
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
          "Le sans-agent voit plus de détails qu'un agent installé, conformément à la pratique courante, en règle générale"
        ]
      },
      "b5271dbd-63fe-45ef-825a-ec7adec9a7bc": {
        "q": "NAC pré-admission contre post-admission ?",
        "a": "Vérifier avant l'accès contre surveiller en continu après l'octroi de l'accès",
        "x": "La post-admission repère un appareil sain qui devient ensuite compromis.",
        "wrong": [
          "La pré-admission ne vérifie que les invités ; le personnel y échappe, brièvement",
          "La post-admission n'a besoin ni d'agent ni de surveillance, dans le cadre de l'exploitation quotidienne",
          "Les vérifications de post-admission ont lieu en premier, avant l'octroi de l'accès"
        ]
      },
      "42b20850-914a-4a93-b5a3-be7628adbb46": {
        "q": "DLP sur le point de terminaison contre DLP réseau : quelle est la différence ?",
        "a": "Le DLP sur le point de terminaison surveille l'appareil ; le DLP réseau inspecte le trafic sortant",
        "x": "Le DLP cloud (CASB) couvre le SaaS. Superposez-les.",
        "wrong": [
          "Le DLP sur le point de terminaison est moins cher, donc le DLP réseau devient inutile une fois déployé",
          "Le DLP réseau est plus rapide, donc le DLP sur le point de terminaison est inutile, dans des conditions normales",
          "Ils entrent en conflit et ne peuvent pas fonctionner ensemble"
        ]
      },
      "057a141a-f27a-4c87-a601-7f269b61f28d": {
        "q": "Un ingénieur envoie par e-mail 500 numéros de sécurité sociale (SSN) à une adresse personnelle. Quelle mesure devrait l'intercepter ?",
        "a": "Un DLP avec des motifs PII sur les e-mails sortants",
        "x": "Ajustez les motifs pour ne pas bloquer le travail légitime.",
        "wrong": [
          "L'antivirus du serveur de messagerie, dans la plupart des déploiements réels",
          "Le système d'archivage des e-mails, dans ce processus",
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
          "Jamais ; gardez-le ouvert pour l'analyse forensique, dans la plupart des environnements, au quotidien"
        ]
      },
      "71cbcecb-74ec-475d-bb68-8fefa795e21f": {
        "q": "Classez par résistance au hameçonnage : codes SMS, application d'authentification, clé matérielle",
        "a": "Clé matérielle > application d'authentification > SMS",
        "x": "Le SMS tombe face à l'échange de SIM ; le push seul souffre de la fatigue MFA.",
        "wrong": [
          "SMS > application d'authentification > clé matérielle (la variante courante)",
          "Les trois résistent également au hameçonnage, dans la mise en œuvre habituelle",
          "Application d'authentification > clé matérielle > SMS (la forme habituelle)"
        ]
      },
      "230dbd4a-58b2-4634-aa1d-49ca33af5dee": {
        "q": "Qu'apporte le SSO à l'équipe de sécurité, au-delà du confort ?",
        "a": "Un seul endroit pour imposer le MFA, la politique de connexion et le déprovisionnement",
        "x": "Mais il devient un point de défaillance unique — durcissez l'IdP.",
        "wrong": [
          "Des connexions réseau plus rapides, car les sessions sont mises en cache en périphérie, en exploitation courante",
          "Des coûts de licence réduits pour chaque application, dans la plupart des déploiements réels, dans ce dispositif",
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
          "Pour annuler les licences logicielles inutilisées, pour ce déploiement",
          "Pour satisfaire une exigence de connexion au Wi-Fi d'entreprise",
          "Pour accélérer les connexions des utilisateurs, en règle générale"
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
          "Des droits d'administrateur permanents pour le personnel d'astreinte, dans le cas décrit",
          "Des droits d'administrateur accordés le week-end seulement",
          "Un mot de passe d'administrateur partagé, emprunté par e-mail quand on en a besoin, dans cette conception"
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
        "a": "Les APT sont dotées de ressources, patientes et ciblées ; les acteurs opportunistes ratissent large, dans les déploiements typiques",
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
          "Tester des outils en vue d'une vente ultérieure, de cette manière"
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
          "Insiders administrateur, utilisateur et invité, en soi",
          "Insiders rouge, bleu et violet, selon la pratique courante",
          "Insiders internes, externes et partenaires, selon leur lieu de travail"
        ]
      },
      "08c11594-d89f-4cf3-b84a-80b37bc12ca0": {
        "q": "Qu'est-ce qui motive la cybercriminalité organisée ?",
        "a": "Le gain financier direct : rançongiciels, fraude, vol",
        "x": "Ils exploitent le rançongiciel en tant que service comme une entreprise.",
        "wrong": [
          "La protestation politique (dans une configuration de production classique)",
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
          "Recueillir des preuves pour un procès, pour cette configuration",
          "Étudier les dépôts publics et rapports annuels des concurrents"
        ]
      },
      "59965435-d2c4-4661-b97f-46ab21137c8d": {
        "q": "Pourquoi les insiders contournent-ils la plupart des défenses périmétriques ?",
        "a": "Ils détiennent déjà un accès légitime et la confiance",
        "x": "L'UEBA et le moindre privilège sont les contre-mesures.",
        "wrong": [
          "Les pare-feu périmétriques sont trop faibles pour arrêter qui que ce soit",
          "Les insiders sont des attaquants externes déguisés, dans ce modèle",
          "Les VPN permettent à n'importe qui de contourner le périmètre"
        ]
      },
      "ede3706e-78ad-4ea2-8497-b85785175ecb": {
        "q": "Qu'est-ce qu'une attaque « evil maid » ?",
        "a": "L'accès physique à un appareil laissé sans surveillance",
        "x": "Le chiffrement intégral du disque et les scellés inviolables l'atténuent.",
        "wrong": [
          "Un e-mail d'hameçonnage se faisant passer pour le personnel d'un hôtel au sujet d'une réservation",
          "Un insider malveillant dans l'équipe de ménage, dans ce déploiement",
          "Une attaque sur le Wi-Fi d'un hôtel depuis le hall, avec cette approche"
        ]
      },
      "da585db0-a1fd-4d25-8283-e97ab0056148": {
        "q": "Qu'est-ce qu'une attaque de la chaîne d'approvisionnement ?",
        "a": "Compromettre un fournisseur ou un canal de mise à jour pour atteindre ses clients",
        "x": "SolarWinds : une mise à jour empoisonnée, des milliers de victimes.",
        "wrong": [
          "Le vol d'expéditions de matériel en transit, pour la plupart des charges de production, pour ce déploiement",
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
          "Les trois sont de masse ; seul le leurre diffère, tel qu'énoncé ici"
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
          "L'hameçonnage par les réseaux sociaux, dans les hypothèses habituelles",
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
          "Ouvrir des tickets pour des demandes d'accès, pour cette conception"
        ]
      },
      "d3a7b719-1f84-498b-82ef-57e33aa4c927": {
        "q": "Qu'est-ce que l'appâtage (baiting) ?",
        "a": "Attirer les victimes avec quelque chose de tentant",
        "x": "La clé USB abandonnée sur le parking est le classique.",
        "wrong": [
          "Inonder une boîte aux lettres de spam, dans un déploiement habituel",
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
          "Regarder quelqu'un taper un code PIN, dans des circonstances ordinaires",
          "Fouiller des documents jetés"
        ]
      },
      "462d6ea1-b559-4ea1-bc12-c2b5cf533473": {
        "q": "Qu'est-ce qu'une attaque par point d'eau (watering hole) ?",
        "a": "Compromettre les sites web que vos cibles fréquentent",
        "x": "Au lieu d'attaquer la cible, empoisonnez son approvisionnement en eau.",
        "wrong": [
          "Inonder le réseau de la cible de trafic, dans des conditions standard",
          "Envoyer à la cible une pièce jointe malveillante, sur cette base",
          "Enregistrer un domaine qui ressemble à celui de la cible"
        ]
      },
      "5b8c16cf-cbb5-4490-bff3-67be04999174": {
        "q": "Qu'est-ce que le typosquatting ?",
        "a": "Enregistrer des domaines sosies comme micros0ft.com",
        "x": "Utilisé pour les pages d'hameçonnage et la récolte d'identifiants.",
        "wrong": [
          "Corriger les fautes de frappe dans les e-mails d'hameçonnage",
          "Une fonction DNS qui corrige les noms mal tapés, dans le cas présent",
          "Enregistrer les frappes au clavier d'une victime pour capturer les URL tapées"
        ]
      },
      "11cad3e4-0b8f-4b25-9ff6-f6d2b202cf98": {
        "q": "Qu'est-ce qu'une campagne d'influence ?",
        "a": "Une désinformation coordonnée pour façonner l'opinion ou le comportement",
        "x": "Les acteurs étatiques les mènent via de faux personas et des botnets.",
        "wrong": [
          "Une campagne marketing légitime",
          "Un DDoS coordonné contre des sites d'actualité, dans la plupart des environnements, sur cette base",
          "Une campagne coordonnée pour corriger les systèmes vulnérables d'un secteur"
        ]
      },
      "97fd2ac6-5eec-41ef-904a-46a534f02f8d": {
        "q": "Qu'est-ce que l'hameçonnage par clonage (clone phishing) ?",
        "a": "Un e-mail légitime copié, avec des liens malveillants substitués",
        "x": "Plus difficile à repérer, car le message d'origine était réel.",
        "wrong": [
          "Envoyer le même e-mail d'hameçonnage à beaucoup de gens à la fois",
          "Copier la page de connexion d'un site web, dans le cadre de l'exploitation quotidienne",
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
          "Récolter des adresses e-mail depuis des sites web, dans la configuration habituelle"
        ]
      },
      "85248eae-316f-4237-8d79-26be0e6f1ecc": {
        "q": "Qu'est-ce qu'un scareware ?",
        "a": "De faux avertissements de sécurité qui poussent de fausses « corrections », dans la configuration habituelle",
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
          "Scanner un réseau à la recherche de ports ouverts, dans l'exploitation quotidienne",
          "Récupérer des fichiers supprimés sur un disque, conformément à la pratique courante"
        ]
      },
      "64cbf754-994c-423c-a965-64ecd0a8e6c3": {
        "q": "Qu'est-ce que le shoulder surfing ?",
        "a": "Regarder quelqu'un taper ses identifiants ou ses codes PIN",
        "x": "Les filtres de confidentialité sont la correction bon marché.",
        "wrong": [
          "Un filtre de confidentialité sur un écran de portable, selon la pratique courante",
          "Une caméra cachée qui enregistre un guichet automatique, au quotidien",
          "Lire les écrans à distance en captant leurs émissions électromagnétiques"
        ]
      },
      "23578de6-aa03-479e-a7a1-c5369d917417": {
        "q": "Qu'est-ce qu'une attaque quid pro quo ?",
        "a": "Offrir un avantage en échange d'un accès ou d'informations",
        "x": "« Support technique gratuit » contre vos identifiants de connexion.",
        "wrong": [
          "Échanger des données volées contre de la cryptomonnaie, dans les faits",
          "Un contrat qui oblige un fournisseur à partager des données avec un client",
          "Échanger des bandes de sauvegarde avec une autre entreprise"
        ]
      },
      "8c7ef068-a140-451a-ae9f-76b6a3484298": {
        "q": "La finance reçoit une facture fournisseur avec de nouvelles coordonnées bancaires. Quelle est la marche à suivre ?",
        "a": "Vérifier le changement via un numéro de téléphone connu comme fiable",
        "x": "L'usurpation de fournisseur est une variante majeure du BEC.",
        "wrong": [
          "La payer vite pour garder le fournisseur content, dans les déploiements typiques",
          "Répondre à l'e-mail pour confirmer le changement, pour la plupart des charges de production",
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
          "Une ordonnance du tribunal exigeant des informations, dans ce flux de travail",
          "Supprimer des données pour couvrir ses traces, dans ce scénario"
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
          "Voler une base de données et la vendre, dans la plupart des environnements, par ce moyen"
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
          "Un effaceur de disque qui supprime les fichiers sans récupération possible, en réalité",
          "Un outil qui protège les dossiers par mot de passe"
        ]
      },
      "402cf68d-80e9-4a79-a716-c68e6ab4d69c": {
        "q": "Qu'est-ce qu'un rançongiciel à double extorsion ?",
        "a": "Il chiffre les données ET menace de publier les données volées",
        "x": "Les sauvegardes seules ne le vainquent pas — l'exfiltration a déjà eu lieu.",
        "wrong": [
          "Chiffrer les fichiers deux fois avec deux clés différentes, pour qu'un seul déchiffreur ne suffise pas",
          "Laisser deux demandes de rançon dans chaque dossier, dans la plupart des environnements",
          "Exiger deux paiements pour un seul déchiffreur, tel que décrit ici"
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
        "a": "Remote Access Trojan : il donne le contrôle à distance complet de la machine, en principe",
        "x": "Il remet à l'attaquant un clavier à l'intérieur de votre réseau.",
        "wrong": [
          "Remote Administration Tool : un produit d'assistance légitime pour soutenir les utilisateurs",
          "Un ver qui se propage par exploit à distance",
          "Un agent de sauvegarde qui copie les fichiers à distance, dans des conditions normales d'exploitation"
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
          "Un logiciel malveillant qui se stocke chiffré sur le disque, dans des circonstances ordinaires",
          "Une fuite de mémoire qui fait lentement planter un système, dans cette architecture"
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
          "Une mise à jour signée du chargeur de démarrage par le fournisseur, dans ce dispositif",
          "Une extension de navigateur malveillante"
        ]
      },
      "dfa4a5bf-f32f-4586-9a7c-1ba9551afe58": {
        "q": "Qu'est-ce qu'un enregistreur de frappe (keylogger) ?",
        "a": "Il enregistre les frappes au clavier pour voler les identifiants",
        "x": "Matériel ou logiciel ; le MFA résistant à l'hameçonnage en réduit le gain.",
        "wrong": [
          "Un gestionnaire de mots de passe qui tape automatiquement les identifiants enregistrés dans les formulaires",
          "Un pilote de clavier d'un fournisseur non fiable, dans le cas décrit",
          "Une macro qui rejoue du texte tapé"
        ]
      },
      "68cc8a90-5cd1-4756-94c9-fb4f46924648": {
        "q": "Qu'est-ce qu'un logiciel espion (spyware) ?",
        "a": "Il surveille secrètement l'activité et exfiltre les données",
        "x": "Souvent livré avec des logiciels « gratuits ».",
        "wrong": [
          "Un enregistreur d'écran installé ouvertement pour la formation du personnel",
          "Une extension de navigateur qui bloque les publicités, dans cet environnement",
          "Une application de fitness qui suit la position, dans les déploiements typiques"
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
          "Une entrée de secours gardée pour la reprise après sinistre, à cette fin",
          "Le VPN de support d'un fournisseur qui exige le MFA, dans des conditions normales"
        ]
      },
      "51d9087c-7c40-4905-bcb7-f365d6f89e25": {
        "q": "Qu'est-ce qu'un dropper ?",
        "a": "Un logiciel malveillant dont le seul travail est d'installer la vraie charge utile",
        "x": "Petit et évasif ; la charge utile arrive plus tard.",
        "wrong": [
          "Un assistant d'installation légitime qui guide les utilisateurs dans la configuration",
          "Un lien de téléchargement de navigateur",
          "Un gestionnaire de fichiers qui organise les téléchargements, dans un environnement de production typique"
        ]
      },
      "834c54f5-9b24-4715-9db4-ad82fca648d5": {
        "q": "Downloader contre dropper ?",
        "a": "Un downloader récupère la charge utile à distance ; un dropper la transporte intégrée",
        "x": "Les deux sont des logiciels malveillants de première étape.",
        "wrong": [
          "Un dropper récupère la charge utile à distance ; un downloader la transporte intégrée, dans de nombreux cas",
          "Les downloaders sont inoffensifs ; seuls les droppers sont des logiciels malveillants, de cette manière",
          "Les droppers ont toujours besoin d'un accès Internet pour fonctionner, pour l'usage quotidien"
        ]
      },
      "5de71d64-b4cd-49e5-8e53-965cf1fae32d": {
        "q": "Qu'est-ce qu'un botnet ?",
        "a": "Un réseau de machines compromises contrôlées comme une seule",
        "x": "Loué pour le DDoS, le spam et le minage de cryptomonnaie.",
        "wrong": [
          "Un cluster de pare-feu qui partagent une seule politique et basculent ensemble",
          "Un pool de serveurs derrière un répartiteur de charge, dans un déploiement habituel",
          "Un réseau de partage de fichiers pair à pair, pour un usage général"
        ]
      },
      "e890529d-8f3c-4da3-be38-a91c651e1eda": {
        "q": "Qu'est-ce que le cryptojacking ?",
        "a": "Voler de la puissance de calcul pour miner de la cryptomonnaie",
        "x": "Cherchez des pics de CPU inexpliqués, surtout dans les navigateurs et le cloud.",
        "wrong": [
          "Un pool de minage partagé qui répartit équitablement les récompenses de bloc entre ses membres",
          "Détourner les clés privées d'un portefeuille de cryptomonnaie, pour ce déploiement",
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
          "Un rançongiciel qui conserve une copie de la clé, pour cette conception"
        ]
      },
      "883597f3-87d6-43ce-932d-7ac892547bea": {
        "q": "Scareware contre rançongiciel ?",
        "a": "Le scareware bluffe sur l'infection ; le rançongiciel chiffre vraiment",
        "x": "Les deux exigent un paiement ; un seul a un vrai levier.",
        "wrong": [
          "C'est la même chose",
          "Le scareware chiffre les fichiers ; le rançongiciel ne fait que bluffer",
          "Le rançongiciel bluffe ; le scareware vole les données, dans cette conception"
        ]
      },
      "aedeef3f-07a9-4139-bc94-feee5632ed6f": {
        "q": "Qu'est-ce que le rançongiciel en tant que service ?",
        "a": "Des criminels louent des kits de rançongiciel à des affiliés contre une part",
        "x": "Il a abaissé le niveau de compétence requis pour les attaques par rançongiciel.",
        "wrong": [
          "Un logiciel sous licence qui teste les défenses contre les rançongiciels pour un tarif mensuel",
          "Un service de sauvegarde cloud qui protège contre les rançongiciels, pour cette configuration",
          "Un programme gouvernemental qui déchiffre les fichiers gratuitement, dans ce schéma"
        ]
      },
      "f0463a1c-05b0-44ab-baeb-33cbdf554391": {
        "q": "Qu'est-ce que le process hollowing ?",
        "a": "Remplacer la mémoire d'un processus légitime par du code malveillant",
        "x": "svchost.exe qui exécute un rançongiciel : l'EDR repère l'anomalie.",
        "wrong": [
          "Vider la corbeille pour détruire des preuves, dans des conditions ordinaires d'exploitation",
          "Créer un fichier leurre vide sur le disque",
          "Tuer un processus de sécurité pour qu'il ne puisse plus surveiller l'hôte"
        ]
      },
      "8f3bb753-09e2-4187-85ed-2d6759f2898d": {
        "q": "Qu'est-ce que l'injection de DLL ?",
        "a": "Forcer un processus en cours à charger une DLL malveillante",
        "x": "Elle permet au logiciel malveillant de se cacher dans des processus de confiance.",
        "wrong": [
          "Installer un pilote signé du fournisseur de matériel, tel qu'énoncé ici",
          "Mettre à jour une bibliothèque partagée vers une nouvelle version",
          "Charger une DLL depuis le propre dossier de l'application, dans ce cas"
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
          "Le métamorphe rechiffre chaque copie ; le polymorphe réécrit son propre code, dans ce processus",
          "Les deux sont des vers qui se propagent d'eux-mêmes",
          "Aucun ne change ; ils ne diffèrent que par la charge utile, dans la plupart des cas"
        ]
      },
      "6c2fe1c3-8384-4d28-a625-2d6c8e518f2a": {
        "q": "Qu'est-ce que la stéganographie dans les logiciels malveillants ?",
        "a": "Cacher des charges utiles dans des images ou d'autres fichiers innocents",
        "x": "Un meme.png qui dépose un RAT.",
        "wrong": [
          "Une archive zip protégée par mot de passe qui contient les fichiers de la charge utile",
          "Un filigrane visible sur une image",
          "Un dossier caché dont le nom commence par un point, pour cette application"
        ]
      },
      "b074eb83-e7cc-47c2-b5c4-444ad91b1142": {
        "q": "Pourquoi les macros malveillantes restent-elles un vecteur initial majeur ?",
        "a": "Les macros Office malveillantes arrivent en pièces jointes d'apparence fiable",
        "x": "Désactivez les macros par défaut ; formez les utilisateurs au piège « activer le contenu ».",
        "wrong": [
          "Les macros sont signées par Microsoft, donc les utilisateurs et l'antivirus leur font confiance",
          "Office n'est plus largement utilisé",
          "L'antivirus ne scanne jamais les documents Office, dans la plupart des environnements, dans ce cadre"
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
          "Les appels vocaux de numéros inconnus, dans l'exploitation quotidienne"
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
          "Sources internes contre sources externes de renseignement brut, dans cette conception",
          "Ce sont exactement la même chose pour les équipes de défense, dans cette configuration"
        ],
        "x": "Le renseignement opérationnel couvre des campagnes précises."
      },
      "cc73fe96-bf1b-429a-992d-3a183ceedcc2": {
        "a": "Orientation, collecte, traitement, analyse, diffusion, retour",
        "q": "Qu'est-ce que le cycle de vie du renseignement ?",
        "wrong": [
          "Planifier, attaquer, rapporter, puis répéter le cycle chaque trimestre",
          "Détecter, contenir, récupérer les systèmes après un incident, dans cette architecture",
          "Scanner, corriger, vérifier les vulnérabilités des systèmes, dans le cas décrit"
        ],
        "x": "Partez des besoins, pas des flux."
      },
      "6e59a3ef-2482-46e5-9b14-00a5bcd1ebbb": {
        "a": "Une hypothèse de chasse est un énoncé testable sur le comportement attaquant dans votre environnement : sans vérification dans les journaux, rien à prouver",
        "q": "Pourquoi une hypothèse de chasse doit-elle être testable contre la télémétrie, plutôt qu'un soupçon vague ?",
        "wrong": [
          "Parce qu'une hypothèse est une signature de détection du fournisseur : sa règle dit déjà quoi chercher, la tester ne confirme que la règle du fournisseur dans la pratique",
          "Parce qu'une hypothèse doit nommer une seule vulnérabilité d'hôte au quotidien dans ce contexte pour les équipes sur le terrain en environnement réel, dans la plupart des cas",
          "Parce qu'une hypothèse est une alerte qui s'est déjà déclenchée dans ce contexte pour les équipes sur le terrain en environnement réel dans les faits, dans ce schéma"
        ],
        "x": "Par ex. « Les attaquants utilisent les tâches planifiées pour la persistance sur les serveurs. »"
      },
      "e6b5cc6b-45f4-4673-9ea5-c32f7c3bd489": {
        "a": "Lister les vulnérabilités connues exploitées dans la nature",
        "q": "À quoi sert le catalogue KEV de la CISA ?",
        "wrong": [
          "Lister chaque CVE publié avec son score CVSS et avis fournisseur",
          "Noter la sévérité technique des vulnérabilités connues ici, dans ce réseau",
          "Stocker des échantillons de malware pour analyse ultérieure, par ce moyen"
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
          "Elle n'exige aucune maintenance une fois déployée en production, pour ce système"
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
          "Une seule connexion lente tenue ouverte pendant des minutes dans ce contexte, pour un usage général"
        ],
        "x": "L'événement auth_failure_threshold_exceeded du lab marque où l'alerte se déclenche ; poursuivez toute rafale de 401 finissant en 200."
      },
      "b74b05b6-ab50-4251-95c3-65fee3d13646": {
        "a": "Un pic de 404 sur de nombreux chemins distincts, une source, quelques 200 révélant du contenu",
        "q": "Quelle est la signature d'énumération / dir-busting (T1595) ?",
        "wrong": [
          "Une rafale de 401 sur un point de connexion, nombreux utilisateurs dans la pratique au quotidien",
          "De gros corps POST entrants vers un formulaire d'envoi ici au quotidien dans ce contexte, dans des conditions standard",
          "Des connexions sortantes régulièrement espacées dans le temps dans ce contexte, en exploitation courante"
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
          "Faire confiance au navigateur pour normaliser le chemin reçu au quotidien dans ce contexte pour les équipes, de cette manière",
          "Comparer les octets bruts sans décoder l'entrée au préalable dans ce contexte pour les équipes sur le terrain, en général"
        ],
        "x": "Le path traversal (T1083) se cache sous des formes encodées et à barres mixtes ; canonicalisez, puis confinez à un répertoire de base."
      },
      "06b94d82-542e-4a46-a1be-95be99308f69": {
        "a": "Volumétrique : requêtes par seconde très élevées ; slowloris : peu de requêtes tenant de nombreuses connexions",
        "q": "Dans le lab DDoS, comment distinguer un flood volumétrique de slowloris ?",
        "wrong": [
          "Volumétrique : peu de connexions longues ; slowloris : requêtes par seconde très élevées sur connexions réutilisées en continu",
          "Par le port source de chaque connexion ouverte vers la victime au quotidien dans ce contexte pour les équipes, dans les faits",
          "Par la méthode HTTP utilisée dans les requêtes de l'attaque dans ce contexte pour les équipes sur le terrain, en résumé"
        ],
        "x": "Le lab expose peak_rps contre peak_concurrent contre total_requests, donc la métrique révélatrice diffère par attaque."
      },
      "637c5016-da6e-40f1-a279-8ca6aa8fdace": {
        "a": "Les flux/requêtes initiés dépassent largement ceux terminés pour les équipes",
        "q": "Le vecteur rapidreset du lab DDoS modélise CVE-2023-44487. Quelle est sa signature ?",
        "wrong": [
          "Une saturation de bande passante constante, de nombreuses sources à la fois au quotidien",
          "Des requêtes pour de nombreuses URL uniques sur le site visé au quotidien, pour cette application",
          "Une connexion longue durée tenue ouverte pendant des heures dans ce contexte, brièvement"
        ],
        "x": "La métrique aborted_connections du lab grimpe pendant que total_requests reste bas ; en vrai HTTP/2, vous voyez HEADERS puis RST_STREAM."
      },
      "14c20096-0377-4843-81b0-0834f02a47b6": {
        "a": "connflood ouvre un socket neuf par requête ; volumétrique réutilise le keep-alive",
        "q": "connflood contre volumétrique — qu'est-ce qui les distingue chez la victime ?",
        "wrong": [
          "Ils envoient un trafic identique à la victime dans tous les cas dans la pratique au quotidien",
          "connflood utilise seulement des datagrammes UDP sans connexion au quotidien, avec cette approche",
          "Le trafic volumétrique ne termine jamais un handshake complet dans ce contexte, comme prévu"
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
          "Une règle d'autorisation de pare-feu pour le trafic sortant dans ce contexte, à cette fin"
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
          "Une faille connue en attente de son correctif planifié ici au quotidien dans ce contexte, en règle générale",
          "Une faille avec du code d'exploit public disponible en ligne dans ce contexte pour les équipes"
        ],
        "x": "Aucun correctif n'existe encore — atténuez par isolation et surveillance."
      },
      "a4d944fa-f25d-4d39-99e5-0661795776f8": {
        "a": "Signaler une faille en privé et laisser au fournisseur le temps de corriger",
        "q": "Qu'est-ce que la divulgation responsable ?",
        "wrong": [
          "Vendre l'exploit à un courtier qui promet de le passer au fournisseur dans la pratique",
          "Garder le silence complet sur la faille découverte par hasard au quotidien, dans ce contexte",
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
          "Deux utilisateurs éditant le même document en même temps ici, sur cette base"
        ],
        "x": "Time-of-check to time-of-use : le contrôle passe, puis le fichier est échangé."
      },
      "b71874aa-bf8f-4bb8-84c8-41ab06e83391": {
        "a": "Insérer du SQL dans l'entrée pour manipuler la base de données",
        "q": "Qu'est-ce que l'injection SQL ?",
        "wrong": [
          "Une instruction mal écrite qui ralentit la base pour chaque utilisateur",
          "Une sauvegarde de base copiée hors site pour la reprise ici, dans cette configuration",
          "Une procédure stockée qui tourne selon un horaire planifié, en soi"
        ],
        "x": "Corrigez avec des requêtes paramétrées — ne concaténez jamais de chaînes SQL."
      },
      "cdf9c2d8-6734-42d7-9853-1cb7e7822281": {
        "a": "SQLi où l'attaquant déduit les données de réponses vrai/faux",
        "q": "Qu'est-ce que l'injection SQL aveugle ?",
        "wrong": [
          "Une requête que la base exécute sans l'écrire au journal d'audit",
          "Injection SQL transportée dans des paramètres chiffrés ici même",
          "Une requête planifiée pour tourner après minuit chaque nuit, par ce moyen"
        ],
        "x": "Plus lente que la SQLi classique mais tout aussi dangereuse."
      },
      "e12a5037-bc44-4379-b661-2ccea5508d75": {
        "a": "Injecter des scripts qui s'exécutent dans les navigateurs des victimes",
        "q": "Qu'est-ce que le cross-site scripting (XSS) ?",
        "wrong": [
          "Un plugin navigateur qui injecte des publicités dans chaque page visitée",
          "Une faille côté serveur qui exécute des commandes OS ici même, dans les hypothèses habituelles",
          "Une faille qui forge des requêtes depuis une victime connectée, en général"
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
          "Planter un jeton de session forgé dans le navigateur victime au quotidien, avec cette approche",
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
          "Corriger un bug dans la gestion des sessions de l'application au quotidien, comme prévu",
          "Une règle de pare-feu épinglée à une session précise ici même dans ce contexte, dans ce modèle"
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
          "Un fichier trop grand pour tenir sur le disque de stockage au quotidien, dans ce réseau",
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
          "Exporter chaque utilisateur de l'annuaire vers un fichier plat au quotidien, brièvement",
          "Une recherche rapide contre le catalogue global de l'annuaire dans ce contexte, en usage ordinaire"
        ],
        "x": "Même famille de correction que SQLi : requêtes paramétrées et échappées."
      },
      "1ce544a6-60c9-40a0-bf6f-a799700b3abc": {
        "a": "Injecter une syntaxe de template qui s'exécute sur le serveur en environnement réel",
        "q": "Qu'est-ce que l'injection de template côté serveur (SSTI) ?",
        "wrong": [
          "Une mise en page HTML que le serveur remplit de contenu ici dans la pratique, pour ce réseau",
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
          "Un proxy lent qui retarde les requêtes des utilisateurs ici, dans cette plateforme"
        ],
        "x": "Désyncs CL.TE et TE.CL ; corrigez par un parsing strict."
      },
      "5c871295-b309-40b8-9f11-3bc68a7af17f": {
        "a": "JavaScript : polluer Object.prototype pour altérer le comportement de l'app",
        "q": "Qu'est-ce que la prototype pollution ?",
        "wrong": [
          "Remplir un cache partagé d'entrées périmées servies au mauvais utilisateur dans la pratique",
          "Injecter du SQL via un objet JavaScript de l'application web au quotidien, en bref",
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
          "Une redirection de HTTP vers HTTPS pour la sécurité du site, dans cette application"
        ],
        "x": "Carburant de phishing : liste d'autorisation des cibles de redirection."
      },
      "dab723d0-37fc-4b5b-9911-288febdb5a4d": {
        "a": "Un calque transparent trompant les clics vers des actions cachées pour les équipes",
        "q": "Qu'est-ce que le clickjacking ?",
        "wrong": [
          "Une fenêtre pop-up qui s'ouvre sur la page quand l'utilisateur clique n'importe où au quotidien",
          "Un bouton que la page garde invisible jusqu'au survol souris au quotidien dans ce contexte",
          "Un malware qui enregistre les clics de souris de l'utilisateur dans ce contexte, en résumé"
        ],
        "x": "X-Frame-Options et frame-ancestors l'atténuent."
      },
      "0e84d0ee-7c1a-4a6a-b25d-77ac4feb5ebf": {
        "a": "Revendiquer un enregistrement DNS pendant pointant vers un service mort",
        "q": "Qu'est-ce que la prise de sous-domaine ?",
        "wrong": [
          "Un attaquant réécrivant des enregistrements DNS vivants vers son serveur",
          "Un domaine acheté et parqué avec des publicités affichées ici, dans des conditions standard",
          "Enregistrer des noms de domaine sosies de marques connues ici, dans ce déploiement"
        ],
        "x": "Auditez les enregistrements DNS contre les ressources réelles."
      },
      "edbb5ef6-55c3-4c6a-8fd3-281e6af86a24": {
        "a": "Corrompre les caches des résolveurs pour rediriger le trafic pour les équipes",
        "q": "Qu'est-ce que l'empoisonnement de cache DNS ?",
        "wrong": [
          "Un vieil enregistrement DNS gardé passé son TTL par un résolveur mal configuré",
          "Une entrée locale du fichier hosts sur un poste de travail au quotidien, en exploitation courante",
          "Enregistrer un domaine similaire à celui de la victime visée dans ce contexte, en principe"
        ],
        "x": "DNSSEC et les ports sources randomisés l'atténuent."
      },
      "ce031678-c8e7-4c2b-89af-89461e5a9b22": {
        "a": "Empoisonner les tables ARP pour intercepter le trafic LAN pour les équipes",
        "q": "Qu'est-ce que l'ARP spoofing ?",
        "wrong": [
          "Une entrée ARP statique configurée à la main sur un commutateur pour épingler une passerelle",
          "Usurper une adresse MAC pour contourner la sécurité de port au quotidien dans ce contexte",
          "Inonder la table MAC d'un commutateur du réseau local ici dans ce contexte, en pratique"
        ],
        "x": "Dynamic ARP Inspection l'atténue."
      },
      "390d70b2-cc96-44df-9c61-9e6b8daad5c9": {
        "a": "Relayer ou altérer secrètement le trafic entre deux parties pour les équipes",
        "q": "Qu'est-ce qu'une attaque man-in-the-middle ?",
        "wrong": [
          "Un tap réseau qui copie le trafic entre deux parties pour surveillance légale",
          "Un proxy direct par lequel le personnel navigue au bureau ici au quotidien, pour un usage général",
          "Rejouer des paquets capturés plus tard contre le système visé dans ce contexte"
        ],
        "x": "L'authentification mutuelle et l'épinglage de certificat l'atténuent."
      },
      "b6020976-853a-4012-8d48-a3822cd169df": {
        "a": "Autoriser le connu bon ; refuser le connu mauvais — l'autorisation gagne",
        "q": "Validation d'entrée liste d'autorisation contre liste de refus ?",
        "wrong": [
          "La liste de refus gagne parce qu'elle bloque chaque chaîne d'attaque connue",
          "Ce sont exactement la même approche de validation d'entrée ici, pour cette application",
          "Aucune n'est utile ; seul l'encodage de sortie fonctionne ici, dans la mise en œuvre habituelle"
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
          "Un grand pare-feu périmétrique autour de tout le réseau ici, dans cette plateforme",
          "Un seul contrôle assez fort pour ne jamais échouer sous aucune attaque",
          "Une porte verrouillée sur la salle des serveurs du bâtiment, pour l'usage quotidien"
        ],
        "x": "Pare-feu plus corrections plus EDR plus sauvegardes — pas une boîte magique."
      },
      "11ec6cf1-5811-44af-b35f-3d39faa0616f": {
        "a": "Retirer services, ports et code inutiles du système visé pour les équipes",
        "q": "Qu'est-ce que la réduction de surface d'attaque ?",
        "wrong": [
          "Ajouter plus de pare-feux devant chaque service pour bloquer les attaquants",
          "Ajouter plus de capteurs de surveillance sur le réseau interne, conformément à la pratique courante",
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
          "Corriger une fois par an selon un horaire fixe et rigide ici au quotidien dans ce contexte, dans un environnement typique",
          "Corriger seulement après une compromission confirmée du système dans ce contexte, dans la plupart des déploiements réels"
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
          "SaaS : vous hébergez le logiciel sur vos propres serveurs, dans une configuration typique",
          "IaaS : uniquement les outils de messagerie et de collaboration, dans la configuration habituelle"
        ]
      },
      "92b4a3b6-299b-429d-ac59-396c0fa10205": {
        "q": "Responsabilité partagée en IaaS : qui sécurise quoi ?",
        "a": "Le fournisseur sécurise le matériel et l'hyperviseur ; vous sécurisez l'OS, les applications, les données et les accès, par ce moyen",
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
          "Ramener les charges du cloud vers le sur-site, dans le cas décrit",
          "Retirer les serveurs au lieu de les migrer, dans un environnement de production typique"
        ]
      },
      "14a3a859-5c09-4d22-b532-9385301a5fd1": {
        "q": "Cloud contre sur-site : le compromis de sécurité ?",
        "a": "Le cloud apporte l'échelle et des contrôles managés, mais un destin partagé et un risque de configuration, dans des circonstances ordinaires",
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
          "Le type 2 surpasse toujours le type 1, en résumé",
          "Les hyperviseurs de type 2 ne font tourner que des conteneurs"
        ]
      },
      "4a7ac221-f385-487e-894a-071218d28b95": {
        "q": "Qu'est-ce que la prolifération de VM ?",
        "a": "Des VM non suivies qui s'accumulent sans propriétaires ni correctifs",
        "x": "Des VM inconnues sont des VM non corrigées.",
        "wrong": [
          "Des VM qui grandissent jusqu'à consommer tout le disque et la mémoire de l'hôte",
          "Des VM réglées pour une performance maximale, pour la plupart des charges de travail",
          "Prendre trop d'instantanés d'une seule VM"
        ]
      },
      "35787613-87e1-40f7-a84a-7293eec92480": {
        "q": "Qu'est-ce que l'évasion de VM ?",
        "a": "S'échapper d'un invité vers l'hyperviseur ou l'hôte",
        "x": "Rare mais catastrophique : une faille compromet chaque locataire.",
        "wrong": [
          "Une VM qui migre à chaud vers un autre hôte pendant la maintenance",
          "Éteindre une VM de façon inattendue, dans un environnement typique",
          "Redémarrer un invité pour dégager un service bloqué, pour ce déploiement"
        ]
      },
      "812f9376-c3d8-40ef-b29e-f276982639bf": {
        "q": "Conteneur contre VM : la différence de frontière de sécurité ?",
        "a": "Les VM isolent via l'hyperviseur ; les conteneurs partagent le noyau de l'hôte",
        "x": "Un bug du noyau fait échapper chaque conteneur de l'hôte.",
        "wrong": [
          "Les conteneurs isolent via un hyperviseur ; les VM partagent le noyau de l'hôte",
          "Elles ont une isolation identique",
          "Les VM partagent un noyau entre invités, dans un environnement de production typique, pour ce service"
        ]
      },
      "277c3982-5232-44e1-a8a2-810445656f6b": {
        "q": "Pourquoi les images de conteneurs gonflées comptent-elles ?",
        "a": "Elles livrent des CVE connus dans des paquets inutilisés",
        "x": "Utilisez des images minimales ou distroless et analysez en CI.",
        "wrong": [
          "Elles échouent à se construire au déploiement, dans des conditions standard",
          "La taille de l'image n'a aucun impact de sécurité, au quotidien",
          "Elles n'augmentent que les coûts de stockage du registre, dans ce cas"
        ]
      },
      "de876a46-a71d-4ebd-9232-aa0fcedb9f25": {
        "q": "Pourquoi exécuter les conteneurs en non-root ?",
        "a": "Une évasion en root possède l'hôte",
        "x": "Associez à des systèmes de fichiers en lecture seule.",
        "wrong": [
          "Les conteneurs root sont isolés par défaut, donc cela ne compte pas",
          "Il n'y a aucune raison de sécurité, brièvement",
          "Les conteneurs non-root démarrent plus vite"
        ]
      },
      "ffd4f2b5-47b7-4737-8761-f9d4bcf1ce7c": {
        "q": "À quoi sert le RBAC Kubernetes ?",
        "a": "Un accès au moindre privilège aux ressources du cluster",
        "x": "Pas de cluster-admin pour les robots CI.",
        "wrong": [
          "Limiter combien de pods chaque nœud peut exécuter pour qu'un locataire n'affame pas les autres",
          "Chiffrer le trafic entre pods (dans la pratique courante)",
          "Accélérer les déploiements"
        ]
      },
      "2aab81b4-0237-458f-a1fd-ec81fd18d6e9": {
        "q": "Qu'est-ce qu'un maillage de services ?",
        "a": "mTLS et politique entre microservices, par ex. Istio ou Linkerd",
        "x": "Il chiffre le trafic est-ouest par défaut.",
        "wrong": [
          "Une file de messages qui tamponne les tâches entre services, dans le cas présent",
          "Une passerelle API pour le trafic entrant dans le cluster, selon la pratique courante",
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
          "Une AZ est un sous-réseau dans une région, conformément à la pratique courante, au quotidien"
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
          "L'image par défaut du marché du fournisseur, dans ce processus",
          "Une sauvegarde des données de production, dans la mise en œuvre habituelle"
        ]
      },
      "fb7fe9f8-0cdc-4ed8-a9c9-cd93b7d539ac": {
        "q": "Qu'est-ce que l'infrastructure immuable ?",
        "a": "Ne jamais corriger les systèmes en marche — les remplacer par de nouvelles images, dans la plupart des environnements",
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
          "Les ports ouverts sur les serveurs en marche uniquement, dans la plupart des environnements, pour ce réseau"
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
          "Un VPN vérifie chaque requête ; la confiance zéro fait confiance au réseau, pour cette conception",
          "Un VPN est déjà de la confiance zéro",
          "La confiance zéro exige un VPN pour chaque requête, pour la plupart des charges de production"
        ]
      },
      "623250b1-a4f7-4c18-b075-f167a45d104b": {
        "q": "Qu'est-ce que la microsegmentation dans le cloud ?",
        "a": "Des politiques réseau par charge de travail limitant le mouvement latéral",
        "x": "Un niveau web compromis ne peut pas joindre le niveau base de données.",
        "wrong": [
          "Diviser le VPC en quelques grands sous-réseaux pour web, app et base de données",
          "Exécuter les charges sur de très petites instances, dans des conditions ordinaires d'exploitation",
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
          "Un réseau Wi-Fi invité pour les visiteurs, dans le cadre de l'exploitation quotidienne",
          "Le réseau interne derrière le pare-feu"
        ]
      },
      "9379c41b-9155-4a9d-808b-6734d1e81051": {
        "q": "Qu'est-ce qui appartient à une DMZ — et qu'est-ce qui n'y va jamais ?",
        "a": "Serveurs web, relais de messagerie, concentrateurs VPN dedans ; bases de données jamais, dans le cas décrit",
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
          "Cacher les serveurs de chaque scanner, dans les faits",
          "Améliorer la bande passante entre bâtiments, dans ce flux de travail"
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
          "C'est la façon normale dont les admins travaillent, dans des conditions normales",
          "RDP est chiffré de bout en bout, donc l'exposer aux VLAN utilisateurs est sûr",
          "C'est trop lent sur les VLAN utilisateurs, dans la configuration habituelle"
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
          "Un réseau de capteurs IDS autour du périmètre, dans un déploiement habituel",
          "De l'espace d'adressage inutilisé surveillé pour les scans"
        ]
      },
      "ad97e41d-437a-4dac-94d2-bcdc328a539f": {
        "q": "Qu'est-ce qu'un jeton de miel ?",
        "a": "Un faux identifiant ou fichier qui déclenche une alerte quand on l'utilise",
        "x": "Une fausse clé AWS dans le code est un piège instantané.",
        "wrong": [
          "Un serveur leurre sur lequel les attaquants perdent du temps avant les vrais systèmes",
          "Un vrai identifiant stocké dans un coffre, conformément à la pratique courante, dans ce processus",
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
          "Un VLAN séparé sans route Internet, comme indiqué"
        ]
      },
      "a02aee1a-4b5d-4021-a655-4c253f8f634a": {
        "q": "Qu'est-ce qu'une diode de données ?",
        "a": "Du matériel ne permettant le flux de données que dans un sens",
        "x": "L'OT envoie la télémétrie dehors ; rien ne revient dedans.",
        "wrong": [
          "Un pare-feu configuré avec des règles à sens unique pour le trafic sortant seulement",
          "Un tunnel VPN unidirectionnel, pour la plupart des charges de travail, par ce moyen",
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
          "Un lien congestionné qui ralentit le trafic, dans des conditions normales d'exploitation",
          "Le plus grand commutateur de cœur"
        ]
      },
      "414dbed8-faf2-4719-b21a-f7ba32fc9952": {
        "q": "Qu'est-ce que la sécurité des ports de commutateur ?",
        "a": "Limiter les adresses MAC par port contre les appareils pirates",
        "x": "MAC collantes plus fermeture en cas de violation.",
        "wrong": [
          "Scanner régulièrement les ports du commutateur pour voir lesquels répondent",
          "Une armoire verrouillée autour du commutateur, dans la plupart des déploiements réels",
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
          "Une règle de pare-feu pour les paquets ARP, dans cette configuration",
          "Une sauvegarde de la table ARP",
          "Un audit qui compare les configurations des commutateurs à une référence"
        ]
      },
      "422233b1-f657-4fec-be62-0832caa4ea9a": {
        "q": "Qu'est-ce qu'un VLAN privé ?",
        "a": "Il isole les hôtes les uns des autres au sein du même VLAN",
        "x": "Pour les hôtes DMZ qui ne devraient jamais se parler.",
        "wrong": [
          "Un réseau Wi-Fi qui cache son SSID, dans une configuration de production classique",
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
          "L'IPS ne fait qu'alerter ; l'IDS bloque en ligne, dans ce cadre",
          "Les deux bloquent le trafic en ligne, dans une configuration typique",
          "L'IDS bloque les attaques ; l'IPS les journalise, de cette manière"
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
          "Un sous-réseau sans route Internet, dans la plupart des cas",
          "Un seul hôte bastion (dans l'usage quotidien)"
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
        "a": "Poignées de main plus rapides, chiffrements faibles retirés, davantage de la poignée de main chiffré, dans l'exploitation quotidienne",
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
          "L'authentification du client dans chaque connexion, dans de nombreux cas",
          "Seulement des chargements de pages plus rapides, tel qu'énoncé ici"
        ]
      },
      "36c286b9-d838-41d6-9600-0e91576a8b34": {
        "q": "Qu'est-ce qu'une autorité de certification ?",
        "a": "Un tiers de confiance qui se porte garant des clés publiques",
        "x": "Votre navigateur livre un magasin d'autorités de confiance.",
        "wrong": [
          "Un serveur qui génère des paires de clés pour chaque utilisateur et en garde des copies",
          "Un registraire de domaines qui vend des noms de sites web, à cette fin",
          "Une agence gouvernementale qui émet chaque certificat, comme prévu"
        ]
      },
      "cf8a9aa4-ec21-40d9-8e43-b68f09fef1d9": {
        "q": "Certificat auto-signé : quel est le risque ?",
        "a": "Aucune confiance tierce — les utilisateurs apprennent à cliquer à travers les avertissements, dans la mise en œuvre habituelle",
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
          "Un drapeau de cookie qui n'envoie les cookies que sur HTTPS, dans les déploiements typiques",
          "Un en-tête qui bloque le contenu mixte"
        ]
      },
      "12a56802-cc10-4564-ae80-00dcde182336": {
        "q": "Qu'est-ce que S/MIME ?",
        "a": "Chiffrement et signature des e-mails via certificats",
        "x": "Il protège le contenu des messages de bout en bout.",
        "wrong": [
          "Une passerelle qui note les courriers entrants pour spam et hameçonnage",
          "TLS entre serveurs de messagerie, pour la plupart des charges de production",
          "Une politique d'expéditeur publiée dans le DNS, dans cet environnement"
        ]
      },
      "e90174a6-bf38-4323-8a35-5ffac9043596": {
        "q": "Qu'est-ce que STARTTLS ?",
        "a": "Il élève une connexion en clair comme SMTP vers TLS",
        "x": "Vulnérable à la suppression si non imposé.",
        "wrong": [
          "Un port dédié qui ne parle que SMTP chiffré dès le premier octet",
          "Un relais qui transmet le courrier à sa destination, en usage ordinaire",
          "Une extension qui signe chaque message, tel que décrit ici"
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
          "Ce sont le même protocole (dans un usage courant)",
          "FTPS tourne sur SSH au port 22, dans ce dispositif",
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
          "Une seule requête de recherche LDAP, avec cette approche",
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
          "Un cache qui accélère les résolutions, en exploitation courante"
        ]
      },
      "36f3d040-a578-4242-93ed-f45da8436a5c": {
        "q": "DoT contre DoH ?",
        "a": "DoT : port 853 ; DoH : port 443",
        "x": "DoH se mélange au trafic web, compliquant la surveillance.",
        "wrong": [
          "Ce sont le même protocole sur des ports différents",
          "DoH utilise le port 853 ; DoT utilise 443",
          "Les deux utilisent le port 443, pour cette configuration"
        ]
      },
      "3010b47f-2959-4244-9a84-018cf1acde30": {
        "q": "Mode transport contre tunnel IPSec ?",
        "a": "Transport ne chiffre que la charge utile ; tunnel chiffre le paquet entier",
        "x": "Le mode tunnel sert aux VPN site à site.",
        "wrong": [
          "Transport chiffre le paquet entier ; tunnel ne chiffre que la charge utile, dans cette conception",
          "Tunnel ne chiffre que les en-têtes, laissant la charge utile en clair, dans ce schéma",
          "Les deux chiffrent le paquet entier"
        ]
      },
      "b1d59116-0b7c-411c-b972-d72d88d1cf49": {
        "q": "AH contre ESP dans IPSec ?",
        "a": "AH authentifie ; ESP chiffre et authentifie",
        "x": "ESP est le choix moderne.",
        "wrong": [
          "AH chiffre la charge utile ; ESP n'authentifie que l'en-tête",
          "Les deux chiffrent et authentifient, pour ce réseau",
          "ESP n'authentifie que et ne chiffre jamais, dans ce déploiement"
        ]
      },
      "97f6c5a1-ae06-4277-9588-ced4d0704be3": {
        "q": "Qu'est-ce que SRTP ?",
        "a": "Protocole de transport en temps réel sécurisé : voix et vidéo chiffrées",
        "x": "ZRTP ajoute l'accord de clés pour la VoIP.",
        "wrong": [
          "Un codec vocal qui compresse la parole pour que les appels utilisent moins de bande passante",
          "Un protocole de signalisation qui établit les appels, conformément à la pratique courante",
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
          "Ils ne diffèrent que par la force du chiffrement, dans la plupart des environnements, par ce moyen"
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
          "Un VPN qui ne se déconnecte jamais une fois démarré manuellement, dans ce contexte"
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
          "Un routeur qui redémarre sans cesse, conformément à la pratique courante, au quotidien",
          "Un AP sur le mauvais canal"
        ]
      },
      "6622b8fb-d026-431b-a567-821177c99051": {
        "q": "Qu'est-ce qu'un jumeau maléfique ?",
        "a": "Un faux AP clonant un SSID légitime pour récolter des identifiants",
        "x": "Vérifiez les certificats et méfiez-vous des « WiFi gratuit » ouverts.",
        "wrong": [
          "Un SSID invité diffusé à côté de celui d'entreprise par le même AP, en bref",
          "Un serveur en double avec la même IP",
          "Un point d'accès de secours pour basculement, dans cette application"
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
          "Un compte verrouillé après des échecs de connexion, dans la plupart des environnements"
        ]
      },
      "7ca31c66-adb1-4263-bde7-9b66adea6fba": {
        "q": "Risques de sécurité NFC ?",
        "a": "Écoute et attaques par relais à courte portée",
        "x": "La tokénisation des paiements limite les dégâts.",
        "wrong": [
          "Aucun, parce que la portée n'est que de quelques centimètres",
          "Cloner des cartes à des dizaines de mètres, en pratique",
          "Lire des cartes depuis l'autre côté de la rue, en principe"
        ]
      },
      "56225012-ae57-4f03-a04b-1eb3ff801089": {
        "q": "Surface d'attaque Bluetooth ?",
        "a": "Bluejacking, Bluesnarfing et interception d'appairage",
        "x": "Gardez le mode découvrable éteint et corrigez le micrologiciel.",
        "wrong": [
          "Aucune une fois les appareils appairés, pour la plupart des charges de travail",
          "Fuiter les mots de passe Wi-Fi sauvegardés de chaque appareil appairé à proximité",
          "Seulement l'épuisement de batterie, dans cette architecture"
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
          "Il désactive le chiffrement WPA, dans ce modèle",
          "Il ne peut pas être forcé (la forme conventionnelle)"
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
          "La quantitative utilise des notes ; la qualitative utilise des nombres, en réalité",
          "La qualitative utilise des valeurs en dollars",
          "La quantitative est de la devinette sans données, dans l'exploitation quotidienne"
        ]
      },
      "fcdfff1b-7062-4dd0-ac9b-21c7aa9373a0": {
        "q": "Une matrice des risques trace quoi contre quoi ?",
        "a": "La probabilité contre l'impact",
        "x": "Un risque « probabilité élevée × impact élevé » tombe dans le coin rouge exigeant une action.",
        "wrong": [
          "Le coût contre le temps de correction",
          "Les menaces contre les actifs (la forme standard)",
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
          "L'auditeur externe, dans le cadre de l'exploitation quotidienne, pour ce système",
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
          "Pare-feu et segmentation, pour la plupart des charges de travail, dans de nombreux cas",
          "Formation de sensibilisation du personnel et règles de mots de passe plus fortes"
        ]
      },
      "d7769b4f-35e3-4fb3-9a53-2a7490e9d1e4": {
        "q": "Quand l'évitement du risque est-il le bon choix ?",
        "a": "Quand le risque de l'activité dépasse sa valeur et que les contrôles ne peuvent pas le corriger, conformément à la pratique courante",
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
        "a": "BCP : direction d'affaires pour la continuité de toute l'organisation ; DRP : informatique pour la reprise des systèmes, dans des conditions normales",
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
          "Remplacer les dirigeants après un incident par des gens de l'extérieur, en règle générale",
          "Une échelle de promotion pour le personnel, dans la plupart des environnements, en usage normal"
        ]
      },
      "8d4cb2a9-b1a7-49ae-a959-b59190edcb19": {
        "q": "Sauvegarde complète contre incrémentielle contre différentielle ?",
        "a": "Complète : tout ; incrémentielle : changements depuis la dernière sauvegarde de tout type ; différentielle : changements depuis la dernière complète",
        "x": "L'incrémentielle est la plus rapide au quotidien mais la plus lente à restaurer ; la différentielle équilibre les deux.",
        "wrong": [
          "Complète : tout ; différentielle : changements depuis la dernière sauvegarde de tout type ; incrémentielle : changements depuis la dernière complète, dans ce scénario",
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
          "Toujours le site le plus proche, dans le cadre de l'exploitation quotidienne, comme indiqué",
          "Ce que l'assureur recommande"
        ]
      },
      "b3bc0cbb-6cc0-416a-a7a9-8af5486340de": {
        "q": "MTBF contre MTTR ?",
        "a": "Temps moyen entre défaillances contre temps moyen de réparation",
        "x": "Disponibilité ≈ MTBF / (MTBF + MTTR).",
        "wrong": [
          "MTBF mesure le temps de réparation ; MTTR mesure le temps de fonctionnement",
          "Les deux mesurent le coût des défaillances, dans les hypothèses habituelles",
          "Les deux mesurent le temps de fonctionnement total, dans des circonstances ordinaires"
        ]
      },
      "4d4e8f39-55a6-495a-9c43-025677bd28e1": {
        "q": "Qu'est-ce qu'un point unique de défaillance, et comment les trouver ?",
        "a": "Un composant dont la perte tue le service",
        "x": "Éliminez par redondance ou acceptez formellement.",
        "wrong": [
          "Avoir deux serveurs au lieu d'un, sur cette base",
          "Une paire redondante de serveurs qui se partagent la charge",
          "Un serveur de secours qui prend le relais, par ce moyen"
        ]
      },
      "5798b405-f8fe-4744-b8bf-9b05da847b24": {
        "q": "Pourquoi séparer géographiquement les sites principal et de reprise ?",
        "a": "Un sinistre régional ne doit pas emporter les deux",
        "x": "Pensez aux réseaux électriques, plaines inondables et chemins réseau — pas seulement au kilométrage.",
        "wrong": [
          "Il coûte moins cher de faire tourner deux sites distants que deux sites proches",
          "Pour des raisons fiscales",
          "Cela rend le basculement plus rapide, dans ce réseau"
        ]
      },
      "239d0140-9dc8-4a16-b007-1e36d8002589": {
        "q": "Générateurs de secours : pourquoi tester en charge chaque mois ?",
        "a": "Les générateurs non testés échouent quand on en a besoin",
        "x": "Un générateur qui n'a jamais porté le bâtiment est un espoir, pas un contrôle.",
        "wrong": [
          "Les tests en charge usent les générateurs plus vite qu'ils ne les prouvent",
          "Un test annuel suffit",
          "Les tests sont optionnels, dans la plupart des déploiements réels, dans l'ensemble"
        ]
      },
      "1d8be35b-66ab-47a1-9e27-f11cfa5ae70a": {
        "q": "Qu'est-ce qui appartient à un plan de communications de continuité ?",
        "a": "Qui contacte qui, par quels canaux hors bande, avec des messages pré-rédigés",
        "x": "Incluez clients, familles du personnel, régulateurs et médias — avec des remplaçants pour chaque rôle.",
        "wrong": [
          "Seulement la liste de diffusion e-mail du personnel et l'adresse du site alternatif",
          "Les adresses domiciliaires du personnel, dans la plupart des environnements, dans ce contexte",
          "Les mots de passe des réseaux sociaux"
        ]
      },
      "1274aa5e-da7e-48fe-a9e2-0060ddc34a19": {
        "q": "Pourquoi répéter les arbres d'appels plutôt que simplement les publier ?",
        "a": "Les gens changent de numéro et de rôle",
        "x": "Un arbre d'appels non testé échoue à 2 h du matin exactement quand on en a besoin.",
        "wrong": [
          "Les exercices améliorent le moral, en soi",
          "Publier l'arbre sur l'intranet suffit pour que le personnel le suive",
          "Les coordonnées ne changent jamais, pour cette conception"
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
          "Acheter une assurance pour plusieurs risques, conformément à la pratique courante, dans ce cadre",
          "Additionner les ALE de systèmes sans rapport pour produire un chiffre total",
          "Combiner les sauvegardes en un seul magasin"
        ]
      },
      "6f7afad6-5fff-4cb3-91e9-5c1cd2dfed07": {
        "q": "Pourquoi documenter l'acceptation du risque avec une date d'expiration ?",
        "a": "Les risques acceptés doivent être réévalués",
        "x": "Les acceptations permanentes deviennent des trous invisibles.",
        "wrong": [
          "Pour garder la paperasse en ordre, en général",
          "Parce que les auditeurs l'exigent, dans ce scénario",
          "Pour limiter la responsabilité de l'assureur si le risque se réalise"
        ]
      },
      "dfd4c70e-cb0e-4d14-8133-ec31e391c415": {
        "q": "Quelle est la différence entre un acteur de la menace et un vecteur de menace ?",
        "a": "Acteur : qui attaque ; vecteur : comment l'attaque arrive",
        "x": "E-mail d'hameçonnage (vecteur) envoyé par un groupe criminel (acteur).",
        "wrong": [
          "Le vecteur est qui attaque ; l'acteur est comment elle arrive",
          "Les vecteurs sont toujours des personnes, dans de nombreux cas",
          "Les acteurs sont des outils logiciels, dans le cadre de l'exploitation quotidienne"
        ]
      },
      "7d4f51d1-a12c-45a3-befc-d8c3d6673ccd": {
        "q": "Une nouvelle réglementation apparaît en milieu d'année. Quel est le processus de risque ?",
        "a": "Évaluer l'applicabilité, analyser les écarts des contrôles actuels, planifier la remédiation, mettre à jour le registre, dans les hypothèses habituelles",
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
          "Tout corriger immédiatement (selon la définition courante)",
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
          "Les auditeurs aiment les graphiques, dans la plupart des environnements, dans ce système"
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
        "a": "Les propriétaires des risques, avec la haute direction quand il engage un budget ou accepte un risque résiduel important, pour un usage général",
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
          "Les données de cartes de paiement détenues par les fournisseurs de soins, dans ce déploiement"
        ]
      },
      "35144cf4-960a-40d2-9219-2fc8c74c6a89": {
        "q": "Notification de compromission HIPAA : quels sont les délais ?",
        "a": "Les individus sans délai déraisonnable et sous 60 jours ; le HHS sous 60 jours pour 500 personnes et plus, dans le cas présent",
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
          "Une interdiction des appareils personnels pour le personnel des finances, au quotidien",
          "Un test d'intrusion annuel des systèmes financiers"
        ]
      },
      "4e825962-7ba6-40ee-8d9f-53cc5cc01af3": {
        "q": "CCPA/CPRA : quels droits les consommateurs californiens obtiennent-ils ?",
        "a": "Savoir, supprimer et refuser la vente/le partage de leurs données personnelles",
        "x": "S'applique au-dessus de seuils de revenu ou de volume de données ; amendes par violation.",
        "wrong": [
          "Notification de compromission seulement, sans autres droits, dans des conditions normales d'exploitation",
          "Aucun droit sauf si l'entreprise a son siège en Californie et vend des données, en pratique",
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
          "Seulement le droit à l'effacement, pour la plupart des charges de travail, dans cet environnement"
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
          "Identifier, Protéger, Détecter, Répondre, Rétablir, Gouverner, Améliorer, tel que décrit ici",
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
          "Une documentation supplémentaire sans nouveaux contrôles, pour la plupart des charges de travail, dans cette plateforme"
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
          "Un examen de certification pour auditeurs cloud, dans la plupart des environnements, en usage ordinaire",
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
        "a": "Contexte organisationnel, stratégie de risque et surveillance de la chaîne d'approvisionnement comme fonction de haut niveau, dans cette configuration",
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
          "Un catalogue de logiciels fédéraux approuvés, dans le cadre de l'exploitation quotidienne, dans ce modèle"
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
        "a": "Enrôlement MDM et conteneurisation séparant données de travail et personnelles, en règle générale",
        "x": "Plus des droits d'effacement à distance que l'utilisateur accepte explicitement.",
        "wrong": [
          "Un téléphone payé par l'entreprise pour chaque membre du personnel, configuré et possédé par l'informatique",
          "Aucun contrôle technique, juste une politique signée, dans la plupart des environnements, dans ce réseau",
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
          "De nouveaux portables pour tout le personnel distant, dans le cadre de l'exploitation quotidienne, de cette manière"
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
          "Une longueur de clé approuvée pour toutes les données, dans la plupart des environnements, au quotidien",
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
          "Une approbation verbale de n'importe quel gestionnaire, conformément à la pratique courante, pour ce système",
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
          "Chaque système de l'organisation, dans le cas présent"
        ]
      },
      "1ee00426-30d5-46b5-ab7e-5fb208d63e32": {
        "q": "SSAE 18 : qu'est-ce que c'est ?",
        "a": "La norme d'audit derrière les rapports SOC 1, 2 et 3",
        "x": "Un auditeur opine sur la conception et l'efficacité opérationnelle des contrôles.",
        "wrong": [
          "Une norme de chiffrement qui définit comment les preuves d'audit doivent être stockées",
          "Une loi américaine sur la protection des données, dans un déploiement habituel",
          "Une méthodologie de test d'intrusion, en règle générale"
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
        "a": "Constatation : le contrôle a échoué ; observation : faiblesse notée ; recommandation : comment corriger, au quotidien",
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
          "Arrêter les audits une fois les contrôles automatisés, dans la plupart des déploiements réels, dans ce service",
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
          "Posséder les serveurs où les données sont stockées, comme indiqué",
          "Un document qui laisse les données franchir toute frontière sans autres vérifications",
          "Le centre de données qu'un fournisseur utilise, dans ce flux de travail"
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
          "Le consentement est optionnel dans les deux cas, dans la plupart des environnements, pour ce système"
        ]
      },
      "50fa4c88-53d8-42c3-8d17-de5d2b945881": {
        "q": "Vie privée dès la conception : qu'exige-t-elle ?",
        "a": "Intégrer la vie privée aux systèmes dès le départ",
        "x": "Les sept principes fondateurs d'Ann Cavoukian.",
        "wrong": [
          "Ajouter les contrôles de vie privée après le lancement",
          "Ajouter les contrôles de vie privée après le lancement une fois l'usage réel connu",
          "Un avis de vie privée sur le site web, en usage ordinaire"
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
          "Le chiffrement seul, sans aucun mécanisme légal de transfert, dans la plupart des environnements, dans ce dispositif",
          "Aucun mécanisme n'est nécessaire quand le transfert reste dans le même groupe d'entreprise, pour cette configuration",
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
          "Un remboursement si les contrôles échouent, conformément à la pratique courante, en usage normal",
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
          "La router vers une boîte partagée pour revue hebdomadaire, pour la plupart des charges de production"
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
          "Fermer les deux alertes, puisque la connexion a réussi, dans un environnement typique",
          "Écrire à l'utilisateur pour demander s'il voyage, tel qu'énoncé ici",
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
          "Bloquer la base de données pour le service de l'utilisateur, conformément à la pratique courante, dans cette architecture",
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
          "Demander au contractuel de confirmer par e-mail, dans la plupart des environnements, dans ce service",
          "Relever le seuil d'alerte pour les contractuels"
        ]
      },
      "da3fb8e2-6af2-4fb2-9230-38a90eff725f": {
        "q": "Votre équipe de trois analystes traite 400 signalements d'hameçonnage par mois à la main. Le RSSI a approuvé un projet d'automatisation SOAR ce trimestre. Que devrait-il automatiser d'abord ?",
        "a": "Extraction d'URL et de pièces jointes, détonation en bac à sable, recherche dans les boîtes et blocage d'IoC pour les hameçonnages signalés, dans les hypothèses habituelles",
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
          "Aucun ; les horodatages sont assez proches, pour la plupart des charges de production, pour ce service",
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
          "Le nombre de tableaux de bord construits, dans ce dispositif",
          "À quelle vitesse les analystes ferment les tickets après chaque nouvelle règle"
        ]
      },
      "eac09f82-d3c9-405a-b3b7-8b7a7a04c52e": {
        "q": "Après une mise à niveau du micrologiciel du pare-feu, le SIEM cesse d'analyser ses journaux : les événements arrivent mais les champs sont vides, et le tableau « principaux ports bloqués » devient blanc. Aucune alerte ne se déclenche. Quelle est la réponse la plus défendable ?",
        "a": "Le traiter comme une panne de détection : corriger l'analyseur et retraiter les journaux bruts, dans la configuration habituelle",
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
  },
  "secplus-hardening-vuln": {
    "cards": {
      "018dc9b8-cd68-49c3-be77-84710ce5a580": {
        "a": "Réappliquer la référence par gestion de configuration, exiger des tickets pour les écarts, alerter sur la dérive",
        "q": "Un audit trimestriel trouve 40 serveurs sur 200 ayant dérivé du référentiel CIS : surtout journalisation d'audit désactivée et comptes admin locaux en plus. L'équipe serveurs dit que c'était « nécessaire pour le dépannage ». Quelle correction systémique est la plus défendable ?",
        "wrong": [
          "Mettre à jour la référence pour refléter l'état actuel des serveurs, afin que les changements de dépannage deviennent la norme approuvée du prochain trimestre",
          "Corriger les 40 serveurs à la main cette semaine et refaire l'audit le trimestre prochain, dans un environnement de production typique",
          "Accorder à l'équipe serveurs des exceptions permanentes pour le dépannage"
        ],
        "x": "La dérive est l'ennemie du durcissement : une référence imposée en code et des exceptions surveillées transforment le « nécessaire pour dépanner » en état suivi, temporaire et approuvé."
      },
      "1dbabd01-c03d-4c96-a7bb-81cf0aecb6db": {
        "a": "Reconstruire l'image dorée chaque mois dans un pipeline qui la corrige et l'analyse avant publication",
        "q": "Votre équipe déploie 50 nouvelles VM par mois depuis une image dorée construite en 2021. Chaque nouvelle VM arrive avec les mêmes 40 correctifs manquants. Correction la plus défendable ?",
        "wrong": [
          "Corriger chaque VM après déploiement comme étape de la checklist de construction, et auditer un échantillon de nouvelles VM chaque mois",
          "Garder l'image 2021 pour la cohérence, la corriger une fois par an, dans la plupart des déploiements réels, dans ce modèle",
          "Déployer moins de VM jusqu'à reconstruction de l'image"
        ],
        "x": "Chaque construction manuelle multiplie la même dette : un pipeline d'images fait du sécurisé le défaut, au lieu d'un exercice d'incendie mensuel."
      },
      "2e844563-8fda-4d57-8685-dee244aa9eeb": {
        "a": "Correctif d'urgence hors cycle pour Exchange aujourd'hui ; le reste en changement normal",
        "q": "C'est mardi. Votre scanner signale : (1) une RCE critique sur un serveur Exchange exposé à Internet, avec exploit public, (2) une RCE critique sur un serveur RH interne, sans exploit connu, (3) une faille de gravité élevée sur 200 portables de développeurs. Le comité des changements se réunit vendredi et déteste les urgences. Que défendez-vous ?",
        "wrong": [
          "Attendre le comité de vendredi et présenter les trois constats ensemble, avec un plan détaillé et chiffré pour chacun d'eux",
          "Corriger d'abord les 200 portables, population exposée la plus large, puis évoquer les serveurs vendredi",
          "Corriger d'abord le serveur RH, car ses données sont les plus sensibles, dans les déploiements typiques"
        ],
        "x": "L'exposition plus l'exploitabilité active priment sur le calendrier : une RCE exposée à Internet et exploitée publiquement ne peut pas attendre le comité. Le processus sert le risque, pas l'inverse."
      },
      "32d6fbd0-5b52-46ee-83c8-e28d8db2f1a8": {
        "a": "Les actifs inconnus restent non corrigés : découverte continue réconciliée avec la CMDB, puis analyse de ce qu'elle trouve",
        "q": "Un test d'intrusion trouve un serveur Jenkins oublié, exposé à Internet, avec identifiants par défaut — jamais inscrit à la CMDB. Le RSSI demande comment c'est possible. Quelle réponse et correction sont les plus défendables ?",
        "wrong": [
          "Sanctionner la personne qui a construit le serveur Jenkins et exiger l'approbation écrite du RSSI avant la création de tout nouveau serveur, quel qu'il soit",
          "Analyser plus souvent les plages CMDB existantes, mêmes réglages",
          "Traiter cela en erreur isolée et retirer le serveur"
        ],
        "x": "Les analyses ne voient que ce qu'on leur désigne ; la CMDB ne vaut que ses entrées. La découverte doit être continue et réconciliée, jamais présumée."
      },
      "4a2c8292-2d6d-408d-b6f4-91ef338c734f": {
        "a": "Corriger l'exposition d'identifiants immédiatement en changement d'urgence ; planifier le reste par risque, avec propriétaires",
        "q": "Un rapport de test d'intrusion liste 15 constats. La direction veut tout corrigé vendredi. Le premier : « identifiants admin de domaine dans un script du support ». Priorisation la plus défendable ?",
        "wrong": [
          "Corriger les 15 d'ici vendredi, en sautant les tests habituels et en déployant directement en production dès que chaque correctif est prêt",
          "Contester l'exactitude du rapport avant de corriger quoi que ce soit",
          "Accepter les 15 comme risques connus jusqu'au prochain test"
        ],
        "x": "Des identifiants admin de domaine en clair sont une invitation permanente, pas une tâche du vendredi : séparez l'urgence du plan, donnez un propriétaire à chaque constat."
      },
      "514adc91-f0c2-4562-8ae6-92f577ab8d0b": {
        "a": "Acheter le support étendu si disponible, isoler le segment ERP, durcir la surveillance, financer la mise à niveau en projet suivi",
        "q": "Votre ERP tourne sur un OS en fin de vie dans 60 jours. Le chemin de mise à niveau supporté coûte 180 k$ et six mois. Plan le plus défendable ?",
        "wrong": [
          "Continuer l'ERP inchangé après la fin de vie jusqu'à l'approbation du budget de mise à niveau, et revoir le plan l'exercice financier prochain",
          "Migrer l'ERP vers un nouvel OS en un week-end sans le fournisseur",
          "Déconnecter l'ERP du réseau définitivement"
        ],
        "x": "Une fin de vie sans plan est un choix d'être compromis : pont par le support fournisseur et la segmentation pendant que la vraie migration reçoit budget et date."
      },
      "75fccd04-319f-4b66-9ceb-b3d50b153777": {
        "a": "Révoquer les sessions de messagerie de l'appareil et effacer les données d'entreprise via l'effacement à distance de la plateforme mail",
        "q": "Les commerciaux utilisent leurs téléphones personnels pour l'e-mail en BYOD, sans MDM. Un téléphone contenant la boîte du PDG est volé. Action immédiate la plus défendable, et que fallait-il ?",
        "wrong": [
          "Changer le mot de passe du PDG et attendre de voir si le téléphone est utilisé, en surveillant les connexions entrantes pendant quelques jours",
          "Interdire les téléphones personnels dès demain et fournir des appareils d'entreprise",
          "Signaler le vol à la police et attendre la récupération"
        ],
        "x": "Sans MDM, votre plan de contrôle est la couche identité : tuez les sessions et effacez le conteneur d'entreprise. Le BYOD sans conteneurisation n'est que de l'espoir."
      },
      "7b38637f-ba61-47a5-895f-a4d8777206f5": {
        "a": "Reconstruire l'image de base maintenant, prioriser les services exposés à Internet, reste en plan de sprint suivi avec risque formellement accepté entre-temps",
        "q": "Une analyse de votre registre de conteneurs trouve des CVE critiques dans l'image de base de 40 microservices. Tout reconstruire prendra deux sprints. Plan le plus défendable ?",
        "wrong": [
          "Reconstruire et redéployer les 40 services ce soir sans les tests habituels, une CVE critique dans une image partagée justifiant de s'en passer, selon la procédure standard appliquée dans ce type de situation courante",
          "Ignorer : les conteneurs vivent peu et sont souvent remplacés",
          "Supprimer les constats jusqu'à la prochaine reconstruction planifiée"
        ],
        "x": "Les images de base partagées sont des points de défaillance uniques : corrigez la source, séquencez par exposition, rendez le risque résiduel explicite et porté — pas silencieux."
      },
      "7dd0afc5-da03-4021-ba71-3a9db43ffdbd": {
        "a": "Escalader pour remédiation immédiate ou acceptation formelle du risque au bon niveau d'autorité",
        "q": "Une exception pour une base de données non corrigée, approuvée « temporairement » il y a 18 mois, a été renouvelée deux fois sans revue. Elle contient des données personnelles clients et la mesure compensatoire (une règle WAF) a été retirée l'an dernier. Quelle action est la plus défendable ?",
        "wrong": [
          "Renouveler l'exception un an de plus, la base n'ayant pas été compromise et son propriétaire connaissant le risque encouru depuis le début",
          "Faire accepter le risque verbalement par le propriétaire et le noter dans le ticket, dans ce processus",
          "Marquer le constat comme accepté dans le scanner pour qu'il disparaisse des rapports, dans cet environnement"
        ],
        "x": "Les exceptions sont des acceptations de risque limitées dans le temps, pas des grâces permanentes : quand la mesure compensatoire meurt ou que les revues expirent, l'exception meurt avec elles."
      },
      "7f4d797b-73f1-4f07-aa05-7493eed1982a": {
        "a": "L'isoler sur un VLAN dédié, pare-feu strict n'autorisant que l'historien, surveillance renforcée",
        "q": "Une ligne de production fait tourner Windows XP qui pilote une presse à 2 M$. Le fournisseur a disparu ; aucun correctif n'existe. Le système doit rester relié à l'historien de l'usine. Quelle mesure compensatoire est la plus défendable ?",
        "wrong": [
          "Autoriser l'ancien outil d'accès distant du fournisseur disparu à travers le pare-feu pour garder un support possible, en journalisant chaque session ouverte",
          "Remplacer la presse immédiatement, quel qu'en soit le coût, car XP ne peut pas être sécurisé, sur cette base",
          "Accepter le risque de façon informelle, la presse tournant sans incident depuis des années, dans ce modèle"
        ],
        "x": "Quand corriger est impossible, réduisez l'exposition au minimum viable : segmentation, trafic en liste blanche et surveillance, documentés comme exception de risque avec revue."
      },
      "8554f2fe-abe7-4506-83bf-b4c99bfe87e7": {
        "a": "Les isoler immédiatement, vérifier l'absence de dépendances de production, puis les décommissionner et les retirer du domaine",
        "q": "Un audit trouve 30 serveurs décommissionnés encore allumés dans une baie distante, non corrigés depuis deux ans, toujours joints au domaine. Action la plus défendable ?",
        "wrong": [
          "Débrancher les 30 immédiatement et les retirer de la baie aujourd'hui même, puis demander aux propriétaires d'applications si quelque chose s'est arrêté",
          "Les laisser tourner au cas où une équipe en aurait besoin",
          "Les corriger et les garder comme réserves"
        ],
        "x": "Les serveurs zombies sont une infrastructure d'attaquant en attente : allumés, non corrigés et joints au domaine, la pire combinaison. Vérifiez les dépendances avant de débrancher."
      },
      "afcd11bf-fdc1-45b6-8fdb-31820555ecba": {
        "a": "Les déplacer sur un VLAN IoT isolé sans Internet, changer les identifiants modifiables, surveiller le segment",
        "q": "Les services généraux ont installé 60 thermostats connectés sur le réseau d'entreprise, mots de passe admin par défaut, aucun mécanisme de mise à jour. Le fournisseur a fait faillite. Approche la plus défendable ?",
        "wrong": [
          "Les laisser sur le réseau d'entreprise, changer les mots de passe modifiables et inscrire les thermostats au prochain audit annuel de sécurité",
          "Remplacer les 60 immédiatement par une marque supportée avant toute autre chose, pour la plupart des charges de travail, dans ce réseau",
          "Les déplacer sur le Wi-Fi invité, séparé du LAN d'entreprise"
        ],
        "x": "L'IoT non corrigeable reçoit le même traitement que le legacy : segmenter, restreindre, surveiller. Des identifiants par défaut sur un réseau plat sont une invitation."
      },
      "b19fcd8f-cceb-4a99-94a6-be9d6ea472ee": {
        "a": "Imposer le blocage de l'accès public par défaut à l'échelle de l'organisation et un contrôle CI qui fait échouer les builds créant un stockage public",
        "q": "Un développeur déploie un stockage cloud pour un site marketing et laisse le bucket public : 50 000 dossiers clients exposés. Troisième fois cette année. Correction systémique la plus défendable ?",
        "wrong": [
          "Envoyer le développeur et toute son équipe en formation sécurité cloud sur les permissions de stockage, et ajouter une bannière d'avertissement dans la console, et en informer les parties prenantes lors de la prochaine réunion de suivi",
          "Revoir manuellement chaque nouveau bucket avant mise en ligne",
          "Accepter des buckets publics occasionnels, prix de la vitesse"
        ],
        "x": "Les mauvaises configurations répétées sont un échec de garde-fous, pas de formation : rendez l'état dangereux impossible par défaut et attrapez-le avant déploiement."
      },
      "c1379640-4b70-4197-beca-485d2e5a24b6": {
        "a": "Rapporter le délai moyen de remédiation des KEV/critiques exposés, le vieillissement des exceptions et les constats répétés — des résultats",
        "q": "Le conseil demande « devenons-nous plus sûrs ? » Votre programme rapporte « 10 000 constats fermés ce trimestre ». Réponse plus défendable ?",
        "wrong": [
          "Rapporter les 10 000 constats fermés avec un graphique comparatif trimestre par trimestre, montrant les tickets fermés par chaque équipe concernée",
          "Montrer au conseil le tableau de bord du scanner en direct",
          "Répondre oui et proposer un briefing détaillé plus tard"
        ],
        "x": "Les comptes de tickets fermés récompensent les constats faciles : le conseil doit savoir à quelle vitesse les dangereux meurent et s'ils reviennent."
      },
      "ccfe7ca1-4313-4f9d-95a2-9c51b74964a1": {
        "a": "Corriger immédiatement, accepter la casse du client legacy et communiquer la solution de contournement",
        "q": "Un correctif critique zero-day sort pour vos concentrateurs VPN. Le fournisseur prévient : problèmes connus avec un client legacy des commerciaux. Exploitation active signalée. Décision la plus défendable ?",
        "wrong": [
          "Attendre la prochaine version du fournisseur corrigeant le client legacy, en surveillant le VPN de très près entre-temps et en journalisant toutes les connexions",
          "Corriger la moitié des concentrateurs maintenant, le reste après correction du client, dans la plupart des environnements",
          "Désactiver le VPN jusqu'à un correctif sans problème connu"
        ],
        "x": "Le calcul de risque : l'exploitation active certaine de votre bord d'accès distant prime sur une expérience dégradée pour un client legacy. Testez en parallèle, sans retarder."
      },
      "cd385ec2-88a2-498a-903d-0539cb25f5b8": {
        "a": "Acceptation formelle du risque signée au bon niveau d'autorité, mesures compensatoires et plan de remédiation daté",
        "q": "Le métier veut lancer un portail client dans deux semaines avec deux constats de gravité élevée non corrigés. Voie la plus défendable ?",
        "wrong": [
          "Lancer à la date prévue et corriger les constats au prochain sprint, en informant le métier des risques résiduels par un simple e-mail de suivi",
          "Bloquer le lancement jusqu'à correction totale, quel que soit l'impact métier, dans des conditions normales d'exploitation, pour ce système",
          "Reclasser les constats en gravité moyenne pour lancer"
        ],
        "x": "« Le métier accepte le risque » n'est réel qu'écrit, signé, limité dans le temps et porté : l'acceptation verbale s'évapore au premier incident."
      },
      "d7464012-dd00-42f5-908d-2348cb4a830a": {
        "a": "La placer sous gouvernance : revoir sa sécurité, sécuriser données et intégrations, puis approuver ou migrer",
        "q": "La finance a adopté une application cloud de notes de frais sans revue IT. Elle contient les coordonnées bancaires des employés et s'intègre à la paie par API. Action immédiate la plus défendable ?",
        "wrong": [
          "Bloquer l'application au pare-feu immédiatement et dire à la finance de revenir à l'ancien processus jusqu'à l'achat et l'approbation d'un remplacement",
          "Supprimer les données employés de l'application et résilier l'abonnement, pour la plupart des charges de production, dans ce réseau",
          "Laisser la finance la garder, déjà intégrée à la paie"
        ],
        "x": "Le shadow IT est un échec de gouvernance, pas qu'une violation de politique : les données y vivent déjà, la priorité est de les sécuriser et d'éviter la prochaine, pas de punir."
      },
      "d82b2ca1-ab5b-4875-bf9a-ab88e64c5482": {
        "a": "Limités dans le temps selon exploitabilité et exposition : KEV exposés en jours, moyens internes en mois",
        "q": "L'ingénierie ignore les constats du scanner car « tout est critique ». Vous proposez des SLA. Structure la plus défendable ?",
        "wrong": [
          "Chaque constat, quelle que soit sa gravité ou son exposition, corrigé sous 24 heures après détection, avec escalade au CTO passé ce délai",
          "Aucun SLA ; l'ingénierie décide quoi corriger et quand",
          "Seuls les constats demandés par les auditeurs"
        ],
        "x": "« Tout est critique » veut dire que rien ne l'est : les SLA doivent encoder le risque pour distinguer une RCE exposée d'un moyen théorique."
      },
      "d9be531b-fb88-489a-8f6f-b38a39c4f349": {
        "a": "Pousser la mise à jour via la plateforme de gestion des postes, par vagues en commençant par les plus exposés, conformité suivie au centre",
        "q": "Une vulnérabilité critique est annoncée dans le client VPN de 800 télétravailleurs. La mise à jour automatique du fournisseur est cassée ; en manuel, 20 minutes chacun. Approche la plus défendable ?",
        "wrong": [
          "Écrire aux 800 télétravailleurs des instructions pas à pas avec un délai d'une semaine, et relancer ceux qui n'auront pas encore mis à jour leur client",
          "Attendre que le fournisseur répare la mise à jour automatique",
          "Bloquer sans préavis tout utilisateur non corrigé du VPN"
        ],
        "x": "L'échelle exige une poussée centrale, pas la bonne volonté : déploiement par étapes avec suivi de conformité transforme 800 mises à jour manuelles en une opération contrôlée."
      },
      "e1dcf0a9-c5e2-4b1a-8136-fd966da610ef": {
        "a": "Il manquait un plan de retour arrière testé et un déploiement par phases : annuler le correctif et redéployer par anneaux",
        "q": "Un correctif de sécurité provoque un écran bleu sur 10 % des postes. Le support est débordé. Que manquait-il, et action immédiate la plus défendable ?",
        "wrong": [
          "Pousser le correctif aux 90 % restants plus vite pour en finir avec la perturbation, et faire réimager par le support tout ce qui casse au passage",
          "Réimager chaque machine touchée de zéro",
          "Arrêter de corriger jusqu'à confirmation du fournisseur"
        ],
        "x": "Corriger sans anneaux ni retour arrière, c'est parier le parc : pilote, anneau, surveillance — et savoir inverser avant de commencer."
      },
      "e8b959b0-24b4-4715-9a95-61e8cfc5cf56": {
        "a": "Les identifiants d'analyse échouent ou manquent de privilèges",
        "q": "Une analyse authentifiée du parc de serveurs ne renvoie presque rien, mais une analyse réseau sans agent du même parc trouve des centaines de correctifs manquants. Cause la plus probable ?",
        "wrong": [
          "Les serveurs sont entièrement corrigés ; l'analyse réseau produit des faux positifs en masse parce qu'elle ne connaît pas l'état réel des correctifs installés",
          "Les modules du scanner réseau sont périmés, pour la plupart des charges de travail",
          "Les analyses authentifiées ne signalent que les correctifs du système, pas des applications"
        ],
        "x": "Une analyse authentifiée suspectement propre signifie en général qu'elle ne s'est jamais vraiment authentifiée ; vérifiez l'analyse elle-même avant de célébrer."
      },
      "f2cbcb76-7ff2-41bd-b820-19f86f85c6be": {
        "a": "Les découvrir et les inventorier, puis les segmenter hors du LAN d'entreprise",
        "q": "Vous héritez d'un réseau avec 200 appareils IoT non gérés (caméras, imprimantes, capteurs) sur le LAN d'entreprise plat. Aucun inventaire. Première étape la plus défendable ?",
        "wrong": [
          "Changer chaque mot de passe par défaut à la main aujourd'hui, en commençant par les caméras, puis vérifier quels appareils fonctionnent encore correctement",
          "Déconnecter les 200 appareils immédiatement, dans la plupart des déploiements réels, au quotidien",
          "Installer des agents sur chaque appareil"
        ],
        "x": "On ne durcit pas ce qu'on ne voit pas : inventaire d'abord, segmentation ensuite. Les réseaux plats font de chaque caméra un point de pivot."
      },
      "fe2d29eb-246f-41aa-b5fd-4e70c7f6d278": {
        "a": "Restaurer la GPO selon la politique, exception documentée et expirante pour le VIP, alerte sur les futurs changements GPO de sécurité, par ce moyen",
        "q": "Un audit CIS des postes montre le stockage USB activé partout, alors que la politique l'exige désactivé. Le support l'a réactivé « pour un VIP » il y a des mois via GPO. Correction la plus défendable ?",
        "wrong": [
          "Laisser l'USB activé pour tous, le VIP en ayant toujours besoin, et ajouter à la charte d'usage une ligne demandant de ne pas copier de données sensibles",
          "Désactiver l'USB dans le BIOS de chaque poste à la main",
          "Sanctionner le technicien qui a modifié la GPO"
        ],
        "x": "Une exception VIP est devenue en silence la norme du parc : les exceptions doivent être limitées, expirantes et surveillées — et les GPO de sécurité, alertées en cas de changement."
      },
      "fe363006-4a91-4abb-8061-c2ed461ba932": {
        "a": "Automatiser les sauvegardes de configuration à chaque changement dans un contrôle de version, tester les restaurations",
        "q": "Une poussée de pare-feu mal configurée verrouille le SOC hors de l'interface de gestion. La dernière sauvegarde de configuration a six mois. Leçon et correction les plus défendables ?",
        "wrong": [
          "Réinitialiser le pare-feu d'usine et reconstruire les règles de mémoire et d'anciens tickets de changement, puis prendre une sauvegarde fraîche",
          "Geler tous les changements de pare-feu jusqu'à un nouveau processus",
          "Sanctionner l'ingénieur qui a poussé le changement"
        ],
        "x": "Une sauvegarde de six mois est à peine une sauvegarde : la configuration en code avec restauration testée transforme un verrouillage en retour arrière de dix minutes."
      },
      "ffcd5420-6568-4f17-929e-6fed9f46c041": {
        "a": "Contrôleur de badges d'abord, puis cartes d'onduleur, puis imprimantes",
        "q": "Une analyse trouve des identifiants par défaut sur 12 imprimantes réseau, 3 cartes de gestion d'onduleur et le contrôleur du système de badges. Ordre de remédiation le plus défendable ?",
        "wrong": [
          "Imprimantes d'abord, car ce sont les plus nombreuses et les plus faciles à corriger rapidement dans un seul passage de maintenance planifiée",
          "Tout en un seul changement, sans ordre particulier, dans cette application",
          "Contrôleur et onduleurs seulement ; les imprimantes ne comptent pas, dans cette plateforme"
        ],
        "x": "Priorisez par rayon d'impact : contrôle d'accès physique et alimentation priment sur les imprimantes. Puis éliminez la classe de problème par un runbook de changement d'identifiants."
      }
    },
    "summary": "Priorisation des correctifs, configurations de référence sécurisées et décisions sur les actifs sous forme de scénarios type examen. (Domaine 4.0)",
    "title": "Opérations de sécurité : scénarios de durcissement et de vulnérabilités"
  },
  "secplus-secops-tooling": {
    "cards": {
      "16c7e070-4803-42b7-afbc-276d192ec1ec": {
        "a": "Le contrôle de santé NAC lit un cache de conformité périmé ou une mauvaise source de mise à jour, dans ce processus",
        "q": "Le portable d'un nouveau prestataire est sans cesse mis en quarantaine par le NAC pour « correctifs manquants », alors que Windows Update le dit entièrement corrigé. Il ne peut pas travailler. Cause et correction les plus probables ?",
        "wrong": [
          "Donner au portable une exception NAC permanente pour qu'il puisse travailler, et revoir la liste d'exceptions à la fin du contrat du prestataire",
          "Désactiver les contrôles de santé NAC pour tous les prestataires, dans la plupart des environnements, dans de nombreux cas",
          "Dire au prestataire de réinstaller Windows"
        ],
        "x": "Les boucles de quarantaine sont en général un décalage de télémétrie, pas un menteur : vérifiez la définition NAC de « corrigé » contre celle du poste avant de contourner le contrôle."
      },
      "1bfc8b49-5f1f-4bc7-a28d-1ce437fe86d7": {
        "a": "Des comptes break-glass testés et des procédures hors ligne auraient dû exister ; utilisez-les pour coordonner et restaurer",
        "q": "Votre fournisseur d'identité SSO est en panne. Personne ne peut se connecter à l'e-mail, au VPN ni aux tickets — SOC inclus. Que fallait-il, et action immédiate la plus défendable ?",
        "wrong": [
          "Attendre que le fournisseur d'identité restaure le service avant de faire quoi que ce soit, puis envoyer un statut quand l'e-mail refonctionnera",
          "Envoyer à tous un mot de passe maître partagé en attendant",
          "Désactiver le MFA pour des connexions directes"
        ],
        "x": "Le SSO est un point de défaillance unique par conception : le contrôle, ce sont des accès break-glass testés et des runbooks qui ne vivent pas derrière le SSO perdu."
      },
      "1d3cec76-0ef6-4c2a-b7d7-bdab95ebf305": {
        "a": "Régler le motif DLP et ajouter une exception limitée au flux documentaire du juridique, avec approbation",
        "q": "Le DLP bloque le juridique qui envoie un contrat annoté contenant des numéros « type SSN » qui sont en fait des références de clauses. Le juridique est furieux et exige la désactivation du DLP pour lui. Réponse la plus défendable ?",
        "wrong": [
          "Exempter le juridique du DLP de façon permanente et sans condition, pour qu'il ne soit plus jamais bloqué dans l'envoi de ses contrats annotés",
          "Dire au juridique d'arrêter les références de clauses numériques, dans la plupart des environnements, dans ce scénario",
          "Désactiver le DLP globalement jusqu'à correction du motif"
        ],
        "x": "Bloquer le métier, c'est ainsi que le DLP se fait désactiver définitivement : réglez le détecteur et exceptez étroitement le flux légitime, avec validation, au lieu d'abandonner le contrôle."
      },
      "21c054ee-c3cf-42b1-816e-078087a13b65": {
        "a": "Piloter provisionnement et déprovisionnement depuis le système RH de référence, modèles par rôle et révocation le jour même",
        "q": "L'intégration RH est manuelle : l'IT crée les comptes depuis des tableurs e-mail. Le mois dernier, deux recrues ont attendu une semaine, et un ancien prestataire a gardé le VPN un mois. Correction systémique la plus défendable ?",
        "wrong": [
          "Recruter plus d'IT pour traiter les tableurs e-mail plus vite, et ajouter un rappel hebdomadaire de vérifier les départs à la main",
          "Donner aux recrues un accès large dès le premier jour",
          "Garder les tableurs ; l'ancien prestataire était un cas isolé"
        ],
        "x": "Le JML manuel est là où naissent les comptes orphelins : le système RH sait qui est arrivé, a bougé, est parti — faites-en la source de vérité d'identité."
      },
      "27bc2919-a0d5-4505-8ac0-6c229d9a6d24": {
        "a": "Fédérer les fournisseurs d'identité pour que les utilisateurs de la startup se connectent avec leurs comptes existants",
        "q": "Après l'acquisition d'une startup, ses utilisateurs Google Workspace ont besoin de vos applications Azure AD. L'IT propose des comptes dupliqués pour tous. Approche la plus défendable ?",
        "wrong": [
          "Créer des comptes dupliqués, puisque c'est plus simple à mettre en place et que chacun aura ainsi un compte dans chaque système concerné",
          "Partager les mots de passe admin de la startup avec votre IT",
          "Bloquer les utilisateurs de la startup jusqu'à migration complète"
        ],
        "x": "Les comptes dupliqués doublent surface d'attaque et charge de déprovisionnement : la fédération garde une identité, une politique MFA, un interrupteur d'arrêt."
      },
      "2a782543-4336-448c-9c18-697b55b63ccd": {
        "a": "NAC sans agent avec profilage d'appareils, capteurs placés dans un segment restreint, dans le cas décrit",
        "q": "Les services généraux veulent 200 capteurs connectés sur le LAN d'entreprise. Pas d'agents possibles, identifiants par défaut partagés. Approche NAC la plus défendable ?",
        "wrong": [
          "Mettre les capteurs sur le LAN principal avec leurs identifiants par défaut, puisqu'ils ne peuvent pas exécuter d'agents et que le NAC les bloquerait",
          "Désactiver le NAC pour le VLAN des capteurs",
          "Remplacer les capteurs par des portables avec agents, pour la plupart des charges de travail, dans ce scénario"
        ],
        "x": "Les appareils sans agent se profilent, ne se font pas confiance : empreinte plus microsegmentation donnent aux appareils non gérables un domicile réseau gérable."
      },
      "375b95d4-a19c-40a3-8db5-c9a42aa6a278": {
        "a": "Isoler l'hôte du réseau immédiatement",
        "q": "Alerte EDR : un processus vient de désactiver le service de l'agent de poste, puis a effacé le journal système. L'hôte est un poste de développeur avec droits admin locaux. Première action la plus défendable ?",
        "wrong": [
          "Redémarrer l'agent EDR et confirmer qu'il reste actif avant d'enquêter sur ce qui s'est passé sur le poste du développeur concerné",
          "Demander au développeur s'il testait quelque chose en admin",
          "Réinstaller l'agent et fermer l'alerte"
        ],
        "x": "Les attaquants tuent l'agent avant le vrai travail : altération du service puis effacement des journaux, ce n'est pas un bug, c'est une technique. Isolez d'abord."
      },
      "3fc8cd80-e46e-44b0-943e-d01318b43b3d": {
        "a": "Accorder avec enregistrement imposé ; l'enregistrement est la condition de l'accès d'urgence",
        "q": "Un admin de base de données a besoin d'un accès production d'urgence à 2 h du matin. Le PAM peut l'accorder avec enregistrement complet de session. Le DBA objecte : « l'enregistrement me ralentit ». Position la plus défendable ?",
        "wrong": [
          "Sauter l'enregistrement cette fois, la vitesse comptant à 2 h du matin et le DBA étant de confiance, puis noter l'exception dans le ticket",
          "Refuser l'accès jusqu'aux heures de bureau",
          "Laisser le DBA utiliser un identifiant admin partagé, dans la plupart des déploiements réels, dans cette conception"
        ],
        "x": "L'enregistrement de session est la moitié responsabilité de l'accès privilégié : une élévation JIT sans trace n'est qu'un privilège permanent avec des étapes en plus."
      },
      "59401922-63fd-42b9-aff2-be43530d0d94": {
        "a": "Délimiter ce qu'il touche, remplacer sa fonction par un compte géré au moindre privilège, puis le désactiver",
        "q": "Un audit trouve un compte de service avec droits admin de domaine, sans propriétaire, mot de passe inchangé depuis six ans, se connectant chaque nuit à 40 serveurs pour des « sauvegardes » inexpliquées. Séquence la plus défendable ?",
        "wrong": [
          "Le désactiver immédiatement sans enquêter, et attendre de voir quelles sauvegardes ou quels services échouent pendant la nuit suivante",
          "Le laisser tranquille, il est peut-être important",
          "Changer son mot de passe et continuer à l'utiliser tel quel"
        ],
        "x": "Les vieux comptes de service privilégiés sont une persistance d'attaquant en attente : comprenez la dépendance avant de couper, ou vous cassez les sauvegardes à 2 h du matin."
      },
      "6f7ed760-b169-4095-b9e1-382b6b22066f": {
        "a": "Régler et tester l'EDR spécifiquement pour les charges serveur, par émulation d'adversaire",
        "q": "Un exercice d'équipe rouge montre que l'EDR a manqué une charge utile personnalisée en mémoire sur les serveurs, tout en attrapant le malware courant sur les postes. Conclusion la plus défendable ?",
        "wrong": [
          "Le produit EDR est inefficace et doit être remplacé par un autre, plus adapté aux charges de travail des serveurs de production critiques",
          "Les serveurs n'ont pas besoin d'EDR si les postes sont couverts, dans la plupart des environnements, dans ce schéma",
          "Les méthodes de l'équipe rouge étaient irréalistes, ignorez-les"
        ],
        "x": "L'EDR n'est pas un contrôle mais une configuration par plateforme : les serveurs exigent leurs politiques, revue des exclusions et émulation — attraper le malware courant est le minimum."
      },
      "991d36f5-621e-45d0-992f-7d2f5fd9f5d1": {
        "a": "Isoler l'hôte et enquêter sur la DLL, sa source et la connexion sortante",
        "q": "EDR signale : rundll32.exe se lance avec une DLL du dossier Téléchargements d'un utilisateur, puis ouvre une connexion sortante. L'utilisateur dit « installer un pilote d'imprimante ». Action la plus défendable ?",
        "wrong": [
          "L'autoriser, rundll32 étant un composant Windows signé et les pilotes d'imprimante l'utilisant souvent pour enregistrer leurs DLL système",
          "Aider l'utilisateur à finir l'installation du pilote, dans des conditions normales",
          "Mettre rundll32 en liste blanche globale pour réduire les alertes, pour ce réseau"
        ],
        "x": "Les LOLBins abusent d'outils légitimes : la relation parent-enfant plus l'emplacement de la DLL plus la sortie racontent l'histoire, pas la signature. Les explications ne priment pas sur la télémétrie."
      },
      "9b6e7d68-c253-4432-8252-6cba5fea86a0": {
        "a": "Isoler complètement le trafic invité, conditions de portail captif et limites de débit",
        "q": "L'inscription Wi-Fi invité ne demande qu'un e-mail, puis donne Internet complet. Un testeur pivote d'un appareil invité vers le LAN d'entreprise. Correction la plus défendable ?",
        "wrong": [
          "Exiger un mot de passe Wi-Fi invité changé chaque mois, imprimé sur une carte à l'accueil pour les visiteurs de passage dans les locaux",
          "Interdire les invités dans le bâtiment",
          "Surveiller le trafic invité de plus près"
        ],
        "x": "Les réseaux invités sont non fiables par définition : l'échec n'était pas l'inscription faible, c'était l'isolation manquante entre invité et entreprise."
      },
      "9fd2eced-97d8-4382-954d-e6887acdb8b7": {
        "a": "Transmettre les journaux en temps réel au SIEM ou à un collecteur",
        "q": "Un attaquant avec admin local arrête le service Journal d'événements Windows avant de lancer un rançongiciel. Le SIEM montre un trou. Quel contrôle aurait préservé les preuves ?",
        "wrong": [
          "Des fichiers de journaux locaux plus grands, pour conserver davantage d'historique sur chaque poste avant que les anciens événements ne soient écrasés",
          "Des mots de passe admin locaux plus forts",
          "Désactiver le service de journal avant les attaquants, pour ce déploiement"
        ],
        "x": "Un attaquant admin possède le magasin de journaux local : la transmission en temps réel fait du SIEM la copie immuable, l'altération locale laissant un trou visible plutôt qu'une ardoise propre."
      },
      "a387171d-830f-4c2c-aa75-93bf1288a0bc": {
        "a": "Imposer le blocage du stockage USB par GPO/MDM correctement liée, surveiller les violations, processus d'exception USB chiffrée approuvée, dans l'ensemble",
        "q": "Un test d'intrusion exfiltre 2 Go par clé USB d'un poste malgré une politique « pas d'USB ». La GPO n'a jamais été liée. Correction la plus défendable ?",
        "wrong": [
          "Bloquer physiquement les ports USB de chaque poste",
          "Envoyer un autre rappel de politique USB à tout le personnel, et demander aux managers de confirmer que leurs équipes l'ont lu et compris",
          "Ajouter l'interdiction USB au manuel de l'employé"
        ],
        "x": "Une politique non appliquée est du théâtre : application technique plus surveillance plus voie d'exception légitime battent une règle impossible à suivre."
      },
      "a4b32562-c0f1-4856-8795-71587b8daf0f": {
        "a": "Simplifier à trois étiquettes utilisables avec exemples clairs, former sur de vrais documents, régler le DLP sur les étiquettes qui comptent",
        "q": "Les ingénieurs marquent tout « Confidentiel », le DLP bloque le travail courant et les gens le contournent. Correction la plus défendable ?",
        "wrong": [
          "Marquer chaque document Public par défaut pour que le DLP arrête de bloquer le travail courant, en comptant sur les ingénieurs pour restreindre l'essentiel",
          "Retirer le DLP pour ne pas bloquer le travail",
          "Sanctionner les ingénieurs qui étiquettent mal"
        ],
        "x": "Une classification qui crie au loup apprend à l'ignorer : des étiquettes utilisables et une application réglée battent une taxonomie parfaite que personne ne suit."
      },
      "a788b39b-337f-4ca9-8db2-eaef7d4d37e1": {
        "a": "Remettre le playbook en approbation humaine pour les actions à fort impact, période d'essai en alerte seule pour les nouvelles automatisations",
        "q": "Un nouveau playbook SOAR isole automatiquement tout hôte avec alerte « logiciel malveillant détecté ». Dans la nuit, 30 hôtes isolés — dont le serveur de paie — sur une signature ensuite confirmée faux positif. Correction la plus défendable ?",
        "wrong": [
          "Laisser le playbook inchangé, la paie se rétablira et les vraies épidémies de logiciels malveillants exigent la réponse la plus rapide possible",
          "Le laisser tourner ; la paie se rétablira",
          "Rendre le playbook plus agressif pour attraper le vrai malware"
        ],
        "x": "La remédiation automatique sans période d'essai transforme un faux positif en panne : faites graduer l'automatisation d'alerte seule à approbation à autonome, par rayon d'impact."
      },
      "adb569e6-fde2-4cc2-8f41-65aebd857a63": {
        "a": "Une réponse coordonnée unique, un commandant d'incident couvrant malware et vie privée",
        "q": "Un fichier est à la fois mis en quarantaine par l'EDR comme malware et signalé par le DLP comme contenant des données personnelles. IR et vie privée ouvrent chacun un ticket. Coordination la plus défendable ?",
        "wrong": [
          "Laisser IR et vie privée travailler indépendamment, chacun sur son ticket, avec ses propres priorités et son propre calendrier de traitement",
          "Fermer le ticket DLP, le malware étant prioritaire, dans la plupart des déploiements réels, avec cette approche",
          "Supprimer le fichier et fermer les deux tickets"
        ],
        "x": "Un incident, un commandant : confinement du malware et évaluation de violation sont des phases de la même réponse, pas des tickets concurrents."
      },
      "af3c17a6-57c4-42f5-a55e-81d8b8dfe996": {
        "a": "Le délivrer selon la procédure break-glass : témoin, journal, durée limitée, rotation ensuite",
        "q": "Le coffre PAM est en maintenance d'urgence et une base de production est en panne. Le DBA d'astreinte demande le mot de passe admin de domaine break-glass. Procédure la plus défendable ?",
        "wrong": [
          "Refuser : sans le coffre, aucun chemin d'accès approuvé, donc la production reste en panne jusqu'à la fin de la maintenance PAM en cours",
          "Envoyer le mot de passe par e-mail au DBA et à l'équipe, dans la plupart des déploiements réels, pour cette application",
          "Donner au DBA l'admin de domaine permanent"
        ],
        "x": "Le break-glass existe exactement pour cela — mais c'est une exception contrôlée : chaque usage est attesté, journalisé et suivi d'une rotation, sinon il devient une porte dérobée."
      },
      "b70a2360-f846-42b3-bfda-f4c190e46244": {
        "a": "Identités par service dans le coffre PAM, identifiants de courte durée, sortis par déploiement et entièrement audités",
        "q": "Les développeurs partagent une clé SSH « deploy » dans un canal de discussion pour l'accès production. Remplacement le plus défendable ?",
        "wrong": [
          "Déplacer la clé partagée dans un gestionnaire de mots de passe d'équipe partagé, pour qu'elle ne soit plus collée dans la discussion mais reste utilisable par tous",
          "Faire tourner la clé partagée chaque mois",
          "La garder, le canal de discussion étant privé"
        ],
        "x": "Les identifiants partagés détruisent responsabilité et rotation : des identités individuelles, en coffre et de courte durée rendent « qui a fait quoi » répondable."
      },
      "ca86bad6-c91e-4181-9ffb-859674c1b8ef": {
        "a": "Retirer l'accès immédiatement et corriger le processus pour que les octrois temporaires expirent, pour cette conception",
        "q": "La revue d'accès trimestrielle montre que le stagiaire marketing a un accès en écriture à la base clients de production, accordé « temporairement » il y a huit mois. Correction la plus défendable ?",
        "wrong": [
          "Laisser l'accès en place, le stagiaire en ayant encore besoin pour son projet, et noter de le revoir au prochain trimestre de revue",
          "Avertir le stagiaire d'être prudent et laisser l'accès",
          "Supprimer entièrement le compte du stagiaire"
        ],
        "x": "La dérive des privilèges est un échec de processus : un accès temporaire sans expiration imposée est permanent. La revue l'a attrapé — le processus doit maintenant l'empêcher."
      },
      "ccd10592-4005-4c7a-b843-ca1594d2bdd1": {
        "a": "Automatiser le cycle de vie des certificats : propriété, alerte d'expiration et renouvellement automatique quand possible",
        "q": "Un certificat TLS expiré met le portail client hors ligne six heures. Le certificat était suivi dans un tableur sans propriétaire. Correction la plus défendable ?",
        "wrong": [
          "Acheter les certificats de plus longue validité disponibles sur le marché, pour repousser le problème le plus loin possible dans le temps",
          "Sanctionner le propriétaire du tableur",
          "Servir le portail en HTTP jusqu'à correction du processus"
        ],
        "x": "Les certificats sont une infrastructure d'identité : une expiration suivie par tableur est une panne programmée d'avance. Automatisez émission et renouvellement."
      },
      "e4844acb-e779-4efd-a91e-dbe74d9bb102": {
        "a": "Vérifier par un canal indépendant, rappel sur un numéro d'annuaire ou confirmation par son manager",
        "q": "Le support reçoit un appel : « Bonjour, c'est le directeur financier, je suis verrouillé, réinitialisez mon MFA. » L'identifiant d'appelant montre son numéro et la voix semble bonne. Le technicien est nouveau. Procédure la plus défendable ?",
        "wrong": [
          "Réinitialiser le MFA, car l'identifiant d'appelant correspond au mobile du directeur financier et la voix semble bonne au technicien de garde",
          "Demander à l'appelant son mot de passe actuel en vérification, conformément à la pratique courante, pour ce réseau",
          "Refuser toute réinitialisation MFA par politique"
        ],
        "x": "L'identifiant d'appelant s'usurpe et les voix se clonent : la vérification pour réinitialisations privilégiées doit passer par un canal que l'attaquant ne contrôle pas."
      },
      "f3644839-a509-4531-9ca6-5834dc6646b8": {
        "a": "Vérifier si la politique DLP couvre les envois navigateur vers des applications cloud non approuvées et si l'agent tournait",
        "q": "Un employé envoie la liste clients vers un Google Drive personnel depuis un portable géré. Le DLP de poste est installé mais ne s'est pas déclenché. Étape d'enquête la plus défendable ?",
        "wrong": [
          "Effacer le portable immédiatement pour arrêter d'autres envois, puis demander à l'employé d'expliquer pourquoi il a utilisé un drive personnel",
          "Supposer que le DLP a fonctionné et que l'envoi était autorisé",
          "Bloquer tout google.com pour l'entreprise"
        ],
        "x": "Un contrôle qui ne s'est pas déclenché est un constat sur le contrôle : vérifiez périmètre, santé de l'agent et couverture avant de blâmer l'utilisateur."
      },
      "f5149cfe-1e22-4ef1-85c7-52cbc05838c7": {
        "a": "Imposer un VPN toujours actif avec comportement kill-switch via la politique de poste",
        "q": "Les télétravailleurs désactivent souvent le VPN « parce qu'il est lent », exposant leur trafic sur Wi-Fi public. Contrôle technique le plus défendable ?",
        "wrong": [
          "Envoyer un e-mail de rappel sur l'usage du VPN à tous les télétravailleurs, en expliquant les risques du Wi-Fi public sans protection active",
          "Accepter que le télétravail soit moins sûr",
          "Interdire le Wi-Fi public dans la politique de télétravail, dans la plupart des environnements, dans les faits"
        ],
        "x": "La sécurité qui dépend de la diligence des utilisateurs échoue à l'échelle : rendez le chemin sûr le seul chemin, puis corrigez la plainte de performance qui a poussé au contournement."
      },
      "fccdff06-ba71-4dfe-9b20-e22a33bb8542": {
        "a": "Montrer à chaque manager ce qui a changé depuis la dernière revue et l'accès réellement utilisé",
        "q": "Les managers approuvent les revues d'accès trimestrielles sans les lire. Amélioration la plus défendable ?",
        "wrong": [
          "Arrêter les revues trimestrielles et compter sur les audits annuels pour détecter les accès excessifs accumulés pendant toute l'année écoulée",
          "Sanctionner les managers qui approuvent sans lire",
          "Faire les revues chaque mois à la place"
        ],
        "x": "L'approbation automatique est un échec d'expérience : on approuve ce qu'on comprend. Deltas plus données d'usage transforment l'attestation en vraie décision."
      }
    },
    "summary": "EDR, NAC, DLP, exploitation IAM et automatisation sous forme de scénarios type examen. (Domaine 4.0)",
    "title": "Opérations de sécurité : scénarios d'outillage et d'identité"
  },
  "secplus-ir-scenarios": {
    "cards": {
      "0c3d078a-4085-4e91-a1e6-47c410406276": {
        "a": "Capturer d'abord les données volatiles (mémoire, état réseau), puis imager le disque",
        "q": "Vous arrivez sur un serveur en marche suspecté d'héberger un rootkit. Un analyste junior propose de couper l'alimentation pour « tout geler ». Ordre d'acquisition le plus défendable ?",
        "wrong": [
          "Couper l'alimentation immédiatement, pour que le rootkit ne puisse rien cacher ni supprimer avant l'imagerie complète du disque dur",
          "Imager le disque d'abord, puis capturer la mémoire, pour la plupart des charges de travail, en règle générale",
          "Redémarrer en mode sans échec et enquêter"
        ],
        "x": "Ordre de volatilité : registres, cache, RAM, état réseau, puis disque. Un rootkit vit en mémoire ; une machine éteinte est une impasse."
      },
      "10b036cc-522e-449a-a8c0-308c6e5834e8": {
        "a": "Émettre immédiatement une conservation judiciaire et suspendre la purge des journaux concernés, puis impliquer le juridique",
        "q": "Pendant une enquête de violation active, la purge de rétention va supprimer des journaux proxy de 90 jours pouvant montrer l'accès initial. Le juridique n'est pas encore impliqué. Action la plus défendable ?",
        "wrong": [
          "Laisser la purge tourner, tâche automatisée déjà approuvée par le juridique dans la politique de rétention des journaux de l'entreprise",
          "Copier les journaux sur une clé USB sans le dire à personne",
          "Attendre l'implication du juridique avant de changer quoi que ce soit"
        ],
        "x": "La spoliation — détruire des preuves pertinentes — peut être pire que la violation : le devoir de conservation naît quand un litige est raisonnablement anticipé, et l'horloge tourne déjà."
      },
      "1f6b1c19-421a-4029-80f6-51d364f59d08": {
        "a": "Démarrer le processus de notification avec le juridique maintenant, en parallèle de l'enquête",
        "q": "Une violation a exposé 50 000 dossiers clients, SSN inclus. L'ingénierie veut « finir l'enquête d'abord » avant d'avertir qui que ce soit. Conseil le plus défendable ?",
        "wrong": [
          "Finir l'enquête d'abord, pour que la notification contienne des faits complets et exacts qui n'auront pas besoin d'être corrigés ensuite",
          "Ne pas notifier, pour protéger le cours de l'action",
          "Publier un avis sur les réseaux sociaux immédiatement, pour la plupart des charges de production, dans ce dispositif"
        ],
        "x": "Complétude de l'enquête et devoir de notification avancent en parallèle : les régulateurs comptent depuis la découverte, et « on enquêtait encore » n'est pas une défense."
      },
      "2e6b8de8-9263-427a-b0df-1efe76b85c03": {
        "a": "Identité et infrastructure centrale d'abord, puis applications critiques métier par priorité",
        "q": "Un rançongiciel a chiffré 200 serveurs. Sauvegardes propres disponibles. Le métier exige l'e-mail d'abord, l'équipe IR dit l'infrastructure d'identité d'abord. Ordre de restauration le plus défendable ?",
        "wrong": [
          "L'e-mail d'abord, parce que le métier a dit que c'est la priorité et qu'il décide de l'ordre de restauration des services touchés",
          "Restaurer les 200 serveurs en même temps",
          "Payer la rançon au lieu de restaurer"
        ],
        "x": "Restaurez le tissu de confiance avant la charge : remettre l'e-mail sur une identité encore compromise le réinfecte. La priorité métier s'applique dans une séquence sûre."
      },
      "47c6d617-5ac8-4e54-b6f5-715f34c10062": {
        "a": "Pouvoir enquêter sans courir : commencer par une journalisation centralisée, conservée et testée",
        "q": "Après une enquête douloureuse gênée par des journaux manquants, le RSSI demande ce qu'aurait signifié la « préparation forensique ». Définition et premier investissement les plus défendables ?",
        "wrong": [
          "Recruter plus d'analystes, pour que la prochaine enquête ait assez de monde pour reconstruire à la main les journaux manquants du système",
          "Acheter la suite forensique la plus chère",
          "Espérer que le prochain incident soit plus simple"
        ],
        "x": "La préparation forensique est un travail de phase de préparation : la visibilité ne s'achète pas pendant un incident. Des journaux centralisés, conservés et testés sont la fondation."
      },
      "50603ae6-b7df-4fc8-aebb-b092e250736d": {
        "a": "Révoquer sessions et clés, attacher une politique tout-refuser au rôle, instantanés des ressources touchées pour la forensique",
        "q": "Un attaquant a compromis une session de console admin cloud et lance des ressources. Le playbook sur site dit « isoler l'hôte ». Confinement cloud natif le plus défendable ?",
        "wrong": [
          "Isoler une instance EC2 créée par l'attaquant, puis attendre de voir si d'autres ressources apparaissent dans le compte cloud concerné",
          "Éteindre toutes les ressources du compte",
          "Supprimer le compte immédiatement"
        ],
        "x": "Le confinement cloud vise l'identité, pas les hôtes : tuer sessions et clés plus tout-refuser arrête l'hémorragie ; les instantanés préservent les preuves avant terminaison."
      },
      "572930f2-ebda-4b92-9f37-4922f1f1f45e": {
        "a": "La chronologie défendable est perdue : scribe dédié et journalisation en temps réel, dans ce cas",
        "q": "Pendant un incident rapide, le scribe arrête de prendre des notes « pour aider au vrai travail ». Qu'est-ce qui est perdu, correction la plus défendable ?",
        "wrong": [
          "Rien d'important : les notes ralentissent les intervenants, et la chronologie peut se reconstruire depuis les journaux une fois l'incident terminé",
          "Reconstruire la chronologie de mémoire après coup",
          "Enregistrer l'audio de la conférence sans le dire à personne, dans une configuration de production classique"
        ],
        "x": "La chronologie se construit pendant l'incident ou jamais : c'est votre registre juridique, votre entrée d'enseignements et votre preuve de notification. Écrire EST le vrai travail."
      },
      "5f71dff3-2732-4c63-8bdc-777a025fbc70": {
        "a": "Oui — un contrat achète SLA de réponse garantis, outillage pré-positionné et contacts pratiqués",
        "q": "Une entreprise moyenne n'a pas d'équipe IR. Le directeur financier demande si le contrat IR à 50 k$/an vaut le coup. Réponse la plus défendable ?",
        "wrong": [
          "Non : l'IT interne peut gérer les incidents, et l'argent vaudrait mieux en outils de sécurité supplémentaires et en formation du personnel",
          "Acheter une cyberassurance à la place",
          "Attendre la première violation, puis décider"
        ],
        "x": "La réponse aux incidents s'achète avant d'en avoir besoin : sans contrat, vous appelez des cabinets à froid pendant la pire semaine de l'année, aux tarifs d'urgence."
      },
      "6111eec0-9bfb-482a-8a7a-1c16f85f81f2": {
        "a": "Les exercices sur table testent les gens et le plan sous pression, exposant les trous avant un vrai incident",
        "q": "Le RSSI propose un exercice sur table simulant un rançongiciel sur l'ERP. L'ingénierie grogne : « on connaît le plan ». Argument le plus défendable pour le faire ?",
        "wrong": [
          "Le sauter : le plan est documenté, approuvé par la direction et stocké sur l'intranet où tout le monde peut le lire tranquillement",
          "Lancer un vrai rançongiciel contre l'ERP à la place",
          "N'inviter que l'équipe de sécurité"
        ],
        "x": "Personne ne « connaît le plan » avant d'en avoir débattu : ces exercices font remonter numéros manquants, autorités floues et trous juridiques avant l'appel réel de 2 h du matin."
      },
      "674e2b9a-41db-4953-9783-3bb3fe8f1076": {
        "a": "Mémoire du serveur Web d'abord, puis image disque du serveur de fichiers, portable éteint en dernier",
        "q": "Trois systèmes : serveur Web (patient zéro, en marche), portable d'admin (éteint par l'utilisateur), serveur de fichiers (en production). Dans quel ordre acquérir les preuves ?",
        "wrong": [
          "Le portable d'abord, déjà éteint et facile à imager, puis les deux serveurs en marche dans n'importe quel ordre de traitement",
          "Par ordre alphabétique",
          "Les trois à la fois, sans priorité"
        ],
        "x": "Volatilité plus valeur d'enquête fixent l'ordre : mémoire vivante du patient zéro d'abord, puis systèmes vivants, puis machines mortes — qui attendent."
      },
      "6b4dbeea-761f-4f71-8a77-01e57f7043ba": {
        "a": "Imager disque et mémoire maintenant, puis donner un portable de prêt propre pour la présentation",
        "q": "Le portable du directeur financier est le patient zéro d'une violation suspectée. La forensique le veut intact pour imagerie ; présentation au conseil dans deux heures. Résolution la plus défendable ?",
        "wrong": [
          "Laisser le directeur utiliser le portable pour la présentation, et l'imager dès que la réunion du conseil d'administration sera terminée",
          "Saisir le portable et annuler la présentation",
          "Imager le portable la semaine prochaine, quand ce sera commode, pour la plupart des charges de travail, dans les faits"
        ],
        "x": "« Forensique contre métier » est un faux choix quand l'imagerie prend une heure : capturez d'abord, restaurez la fonction ensuite. Le plan devait précéder l'incident."
      },
      "702182fd-876d-4fec-9e77-f9e051f72dc4": {
        "a": "Activer le processus d'incident avec le fournisseur comme partie, utiliser le retour arrière pré-planifié",
        "q": "Votre fournisseur EDR pousse une mauvaise mise à jour qui met 5 000 postes en écran bleu — le fournisseur est l'incident. Réponse la plus défendable ?",
        "wrong": [
          "Désinstaller l'agent EDR de chaque poste pour que les machines démarrent, et remplacer le produit plus tard par un autre fournisseur",
          "Attendre que le fournisseur corrige",
          "Poursuivre le fournisseur immédiatement"
        ],
        "x": "Quand l'outil est la menace, revenez au processus : procédures de retour arrière pré-planifiées et communications hors bande comptent plus que la console inaccessible."
      },
      "770cb775-ff68-4d38-bfdc-6df33f0d0fc3": {
        "a": "Établir un commandement d'incident : un commandant, rôles définis, observateurs en écoute seule",
        "q": "Un incident majeur est en cours, 40 personnes sur la conférence, tout le monde parle. Rien ne se décide. Structure la plus défendable ?",
        "wrong": [
          "Laisser chacun contribuer à égalité, pour qu'aucun détail important ne soit manqué en limitant qui peut parler sur la conférence",
          "Retirer tout le monde et recommencer",
          "Attendre que la discussion se calme naturellement"
        ],
        "x": "Les incidents se gèrent, ne se réunissent pas : une structure de commandement avec scribe transforme le chaos en décisions et chronologie défendable."
      },
      "8fdab702-f547-47a7-ab72-dfc608049c91": {
        "a": "Ce qui s'est passé, cause racine, ce qui a été corrigé et vérifié, risque résiduel restant, et ce qui le détecterait la prochaine fois",
        "q": "Le conseil demande « cela peut-il se reproduire ? » après une violation contenue. Structure de réponse la plus défendable ?",
        "wrong": [
          "Rassurer le conseil que chaque vulnérabilité impliquée a été corrigée, donc que cela ne peut plus se reproduire à l'avenir dans l'entreprise, en suivant le processus habituel de l'équipe sans autre vérification préalable",
          "Blâmer l'ancien RSSI",
          "Montrer le tableau de bord du pare-feu"
        ],
        "x": "« Plus jamais » est un mensonge ; la réponse défendable montre la chaîne causale brisée, vérifiée et surveillée — les conseils respectent un risque résiduel dit clairement."
      },
      "927285fd-1ffb-4545-9e77-758a80349a89": {
        "a": "Déclarer l'incident et le délimiter (patient zéro et chemin d'infection) avant de réimager quoi que ce soit",
        "q": "À 8 h, le support signale des « pop-ups bizarres » sur trois machines des ventes. À 9 h, onze machines dans deux départements. Le responsable IT veut réimager les onze immédiatement. Premier geste le plus défendable ?",
        "wrong": [
          "Réimager les onze machines maintenant, pour arrêter la propagation avant que d'autres départements ne soient touchés à leur tour",
          "Attendre une heure pour voir si ça se propage",
          "Écrire à toute l'entreprise pour avertir du virus"
        ],
        "x": "Réimager détruit les preuves sans arrêter le vecteur : délimitez d'abord — patient zéro et chemin d'infection — ou vous réimagerez les mêmes machines deux fois."
      },
      "931a6de0-5f72-4472-abb8-50a65afae133": {
        "a": "La garde n'a jamais été établie : aucune manipulation documentée et contrôlée de l'image ni de son empreinte",
        "q": "Un analyste image un disque suspect, stocke l'image dans un dossier partagé « pour l'équipe » et envoie l'empreinte par e-mail à un collègue. Deux semaines plus tard, le juridique demande la chaîne de garde. Qu'est-ce qui a cassé ?",
        "wrong": [
          "Rien n'a cassé : l'empreinte prouve que l'image n'a pas changé, donc son lieu de stockage ne compte pas pour un tribunal compétent",
          "L'analyste aurait dû stocker l'image sur un disque plus grand",
          "L'empreinte aurait dû partir par e-mail chiffré"
        ],
        "x": "La chaîne de garde est un registre documenté et ininterrompu de qui a manipulé les preuves et quand : dossier partagé et empreinte par e-mail sont des trous où un avocat de la défense s'engouffrera."
      },
      "9ad0f256-ab41-4053-a352-78245dbfe50e": {
        "a": "Mesurer MTTD et MTTR jusqu'à éradication complète et reprise vérifiée",
        "q": "Le MTTR baisse trimestre après trimestre, mais les analystes ferment les tickets au « confinement » pour paraître rapides, l'éradication traînant. Correction de métrique la plus défendable ?",
        "wrong": [
          "Rien : le MTTR baisse chaque trimestre, ce qui prouve que le programme s'améliore et doit être rapporté à la direction de l'entreprise",
          "Arrêter de mesurer les temps de réponse",
          "Ne mesurer que les temps de fermeture de tickets, dans des conditions ordinaires d'exploitation"
        ],
        "x": "Les métriques pilotent les comportements : définir « résolu » au confinement optimise l'apparence de vitesse. Mesurez jusqu'à vraie reprise, surveillez le retour de la même cause."
      },
      "a11c6edb-f874-4756-b987-de538b17550c": {
        "a": "Aucun contact sans direction de la direction et du juridique, vérification des sanctions incluse",
        "q": "Un rançongiciel a frappé dans la nuit. Les attaquants ont laissé une note avec lien de discussion. Le PDG veut « juste leur parler pour voir ». Position la plus défendable ?",
        "wrong": [
          "Laisser le PDG ouvrir la discussion pour connaître la demande, tant que rien n'est convenu ni payé sans l'accord du conseil d'administration",
          "Payer immédiatement pour gagner du temps",
          "Supprimer la note pour ne pas paniquer le personnel"
        ],
        "x": "Négocier est une décision métier et juridique avec risques de sanctions et de fiabilité, pas une course de curiosité : le PDG en solo peut créer une responsabilité."
      },
      "a3435b24-c0bd-4a07-89da-510ee80820cc": {
        "a": "Chasser maintenant les indicateurs d'exfiltration et prioriser le confinement des chemins de données autant que des hôtes",
        "q": "En plein incident, le renseignement signale que le groupe de rançongiciel exfiltre en général avant de chiffrer, avec 72 h de présence. Vous en êtes à 24 h. Usage le plus défendable de ce renseignement ?",
        "wrong": [
          "Classer le rapport pour la revue post-incident, afin de ne pas perturber le plan de confinement actuel en plein milieu de l'incident en cours",
          "Supposer qu'aucune exfiltration n'a encore eu lieu",
          "Partager le renseignement publiquement"
        ],
        "x": "Le renseignement ne sert que s'il change l'action : connaître le playbook du groupe réordonne la chasse vers les preuves d'exfiltration pendant que la fenêtre est ouverte."
      },
      "a7f2c96f-7a61-417e-bd0b-64846b3cb63a": {
        "a": "Le contrôle d'exercice a échoué : l'activité d'équipe rouge doit être étiquetée, limitée dans le temps et connue d'un agent de confiance",
        "q": "Un exercice d'équipe rouge et une vraie intrusion se chevauchent : le SOC ne distingue pas les alertes de l'exercice. Qu'est-ce qui a échoué, correction la plus défendable ?",
        "wrong": [
          "Annuler tous les futurs exercices d'équipe rouge, car ils rendront toujours les vraies intrusions plus difficiles à repérer pour le SOC, puis documenter la décision dans le ticket de suivi de l'équipe concernée",
          "Laisser le SOC démêler quelles alertes sont lesquelles",
          "Ne jamais prévenir personne des exercices à l'avance"
        ],
        "x": "Les exercices non contrôlés empoisonnent la vraie détection : modèle d'agent de confiance plus signaux début/fin clairs gardent les vraies alertes du SOC fiables."
      },
      "b417fe83-a25c-4c0a-acbf-2878ba27a78b": {
        "a": "Une conservation judiciaire doit suspendre la suppression automatique ; le départ doit d'abord vérifier les conservations",
        "q": "Le juridique a besoin d'e-mails de la boîte SaaS d'un ancien employé pour un litige. L'IT a déjà supprimé le compte selon la politique de 30 jours. Leçon la plus défendable ?",
        "wrong": [
          "Demander au fournisseur SaaS de restaurer discrètement la boîte depuis ses propres sauvegardes, sans impliquer le service juridique interne",
          "Recréer le compte et espérer le retour des e-mails",
          "Rien, la politique de 30 jours a été suivie"
        ],
        "x": "La suppression automatique est spoliation quand une conservation existe ou est prévisible : le flux de départ exige un contrôle juridique avant le bouton supprimer."
      },
      "cfc3c9a1-fb6e-471b-b54b-dfb29640db1b": {
        "a": "Outil validé, processus documenté, empreintes vérifiées à l'acquisition, chaque étape dans la chaîne de garde",
        "q": "L'avocat de la défense conteste vos conclusions forensiques : « Comment savez-vous que votre outil d'imagerie fonctionne correctement ? » Réponse la plus défendable ?",
        "wrong": [
          "L'examinateur est certifié et utilise cet outil depuis des années sur de nombreux dossiers sans aucun problème de fiabilité constaté",
          "C'est l'outil le plus populaire du secteur",
          "L'empreinte est optionnelle pour les images disque"
        ],
        "x": "L'admissibilité repose sur outils validés plus processus documenté : images vérifiées par empreinte et garde ininterrompue répondent avant même la question."
      },
      "d0e63a26-dda8-4740-a7af-8b7e99e8a261": {
        "a": "Le suivi de remédiation post-incident : sans propriétaires, dates et vérification, les recommandations sont des vœux, pas des corrections",
        "q": "La revue post-incident montre une violation par VPN non corrigé — même vecteur qu'il y a huit mois. La revue précédente recommandait de le corriger. Qu'est-ce qui a échoué ?",
        "wrong": [
          "Le fournisseur VPN a échoué : il aurait dû pousser le correctif automatiquement à chaque client dès sa publication officielle sur le marché",
          "Les attaquants étaient trop sophistiqués pour être arrêtés",
          "Huit mois, trop long pour se souvenir d'une recommandation"
        ],
        "x": "Les enseignements sont une phase, pas une réunion : chaque recommandation exige propriétaire, échéance et vérification, ou le même vecteur gagne deux fois."
      },
      "eca44e61-fc61-4e27-bf33-dc439f5b7a64": {
        "a": "Reconnaître promptement l'enquête par une déclaration d'attente factuelle",
        "q": "Un journaliste tweete que votre entreprise a été violée, captures à l'appui. La communication veut nier jusqu'à « tout savoir ». Conseil le plus défendable ?",
        "wrong": [
          "Nier jusqu'à ce que l'enquête confirme exactement ce qui s'est passé et quels clients ont été touchés par la violation de données",
          "Ignorer le journaliste",
          "Confirmer chaque détail sur les réseaux sociaux, dans la plupart des environnements, dans ce schéma"
        ],
        "x": "Nier une affirmation non vérifiée crée la deuxième crise quand elle s'avère vraie : une déclaration d'attente factuelle achète du temps sans créer de responsabilité."
      },
      "eed87d96-27a9-4527-adda-7939b6f739d1": {
        "a": "Recentrer sur les systèmes : pourquoi un clic a-t-il pu mener à la compromission du domaine ?",
        "q": "La revue post-incident devient un doigt pointé sur l'admin junior qui a cliqué l'hameçonnage. La participation s'effondre. Animation la plus défendable ?",
        "wrong": [
          "Sanctionner publiquement l'admin junior, pour que chacun comprenne le coût de cliquer sur des e-mails d'hameçonnage au travail",
          "Annuler la revue pour éviter le conflit",
          "Blâmer le fournisseur de sécurité e-mail"
        ],
        "x": "Les revues sans blâme corrigent les systèmes, le blâme ne corrige rien : la question n'est jamais « qui a cliqué » mais « pourquoi l'architecture a laissé un clic compter »."
      }
    },
    "summary": "Le cycle de vie complet de la réponse aux incidents, de la préparation aux enseignements tirés, sous forme de scénarios de type examen. (Domaine 4.0)",
    "title": "Opérations de sécurité : scénarios de réponse aux incidents"
  },
  "secplus-threat-scenarios": {
    "cards": {
      "015ea1fb-cab5-4857-9a7f-e7c705063b87": {
        "a": "Malvertising : le réseau publicitaire sert des créations malveillantes via votre page légitime",
        "q": "Les clients d'une entreprise SaaS signalent des avertissements malware depuis sa propre page de téléchargement. La page charge des publicités d'un réseau tiers. Conclusion la plus défendable ?",
        "wrong": [
          "Votre équipe Web a été compromise et quelqu'un a planté les publicités malveillantes directement sur la page de téléchargement officielle",
          "Les clients se trompent sur les avertissements",
          "Retirer tous les téléchargements définitivement"
        ],
        "x": "Votre page est le porteur, le réseau publicitaire le vecteur. Retirez le réseau d'abord, déterminez l'exposition ensuite — les clients font confiance à votre domaine, emprunté par les attaquants."
      },
      "0e8308dd-b91f-4884-95d1-15dde00bacf6": {
        "a": "Demande de retrait au bureau d'enregistrement, réinitialisations forcées des clients touchés, avertissement nommant le domaine exact, surveillance des variantes",
        "q": "Des attaquants enregistrent yourbank-secure-login.com (vous êtes « yourbank ») et récoltent les identifiants clients une semaine avant d'être repérés. Réponse en couches la plus défendable ?",
        "wrong": [
          "Acheter le domaine sosie aux attaquants pour qu'il ne puisse plus servir, et le rediriger vers le vrai site de la banque concernée, puis documenter la décision dans le ticket de suivi de l'équipe concernée",
          "Poursuivre le bureau d'enregistrement",
          "Dire aux clients d'être prudents en ligne"
        ],
        "x": "Le typosquatting se combat sur quatre fronts : tuer le domaine, confiner le vol d'identifiants, avertir avec précisions, surveiller les sosies. Un seul laisse la campagne vivante."
      },
      "1802b6f5-23d5-406c-9729-28da7d7439ce": {
        "a": "Les codes MFA ne se partagent jamais, avec personne, pour aucune raison",
        "q": "Un associé de cabinet d'avocats reçoit un appel : « Support IT, il nous faut votre code MFA pour corriger la panne e-mail. » Il n'y a pas de panne. Politique la plus défendable ?",
        "wrong": [
          "Partager le code seulement si l'appelant donne le numéro d'employé de l'associé et le numéro de ticket de support correspondant",
          "Demander à l'appelant d'envoyer la demande par e-mail, pour l'usage quotidien",
          "Désactiver le MFA pour les associés"
        ],
        "x": "Le vishing fabrique l'urgence pour voler la seule chose qui défait l'hameçonnage. La règle doit être absolue : les codes ne se disent jamais à voix haute, le « support » n'appelle jamais pour les demander."
      },
      "1bff5c11-7920-4bed-aa17-afe43a957ac8": {
        "a": "Révoquer les octrois de l'application, limiter tout OAuth tiers au minimum nécessaire, revue de sécurité avant tout octroi, auditer ce que l'application a touché, pour cette conception",
        "q": "Une startup SaaS accorde à une application d'analytique tierce de larges portées OAuth « pour l'essayer ». Des mois plus tard, le fournisseur de l'application est violé et des sessions d'attaquant paraissent chez les clients. Correction la plus défendable ?",
        "wrong": [
          "Réaccorder l'application avec les mêmes portées après confirmation par le fournisseur que la violation est corrigée et terminée complètement, selon la procédure standard appliquée dans ce type de situation courante",
          "Interdire entièrement les intégrations OAuth",
          "Traiter cela comme le problème du fournisseur"
        ],
        "x": "Les octrois OAuth sont des accès : de larges portées données à la légère deviennent les clés de l'attaquant. Traitez les applications tierces comme un accès fournisseur — moindre privilège, revu, révocable."
      },
      "1c163c60-96ef-42a6-b295-886304b1a3bf": {
        "a": "Payer vous marque comme prêt à payer, et certaines charges sont destructrices quoi qu'il arrive",
        "q": "Une entreprise paie une demande de rançon, puis le même groupe la frappe six semaines plus tard — cette fois des wipers, aucune note, aucun déchiffreur. Leçon la plus défendable ?",
        "wrong": [
          "Refuser de payer la prochaine fois, car un refus garantit que le groupe passera à d'autres victimes plus faciles à extorquer ensuite",
          "Payer double pour obtenir un déchiffreur",
          "L'assurance couvre tout"
        ],
        "x": "Payer une rançon n'est pas une transaction avec un fournisseur — cela finance la prochaine attaque et apprend au groupe que vous paierez. Les wipers prouvent que le « déchiffrement » n'était jamais garanti."
      },
      "26610e53-4a4a-4b47-86f1-e2350588a259": {
        "a": "Keylogger physique : tous les identifiants tapés sur ce kiosque sont compromis, remplacer le matériel, revoir vidéos et durcissement des kiosques",
        "q": "Un kiosque de vos magasins porte un petit appareil matériel entre clavier et PC. Conclusion et réponse les plus défendables ?",
        "wrong": [
          "C'est probablement un hub USB ajouté par le magasin pour brancher un lecteur de codes-barres ; le laisser en place tel quel, et en informer les parties prenantes lors de la prochaine réunion de suivi",
          "Effacer le kiosque et passer à autre chose",
          "Signaler le directeur du magasin à la police"
        ],
        "x": "Du matériel entre clavier et PC est un keylogger jusqu'à preuve du contraire — chaque mot de passe tapé est brûlé. Correction : réinitialisations plus kiosques à preuve d'altération."
      },
      "285e87f2-9aba-4b5f-8d4a-dee2352df243": {
        "a": "Traiter en vrai incident jusqu'à confirmation du chef d'équipe rouge en personne ou par phrase d'arrêt convenue",
        "q": "Votre SOC reçoit une alerte à 2 h du matin. L'IP « attaquant » est la plage documentée de votre équipe rouge, mais l'engagement devait finir vendredi — nous sommes dimanche. Action la plus défendable ?",
        "wrong": [
          "Ignorer, car l'IP est dans la plage documentée de l'équipe rouge et c'est presque sûrement elle qui termine en retard son engagement",
          "Éteindre tout le réseau",
          "Résilier le contrat d'équipe rouge"
        ],
        "x": "Les équipes rouges qui dépassent leur fenêtre deviennent indiscernables des attaquants. Le modèle d'agent de confiance exige une confirmation hors bande ; supposer « c'est juste l'équipe rouge » cache les vraies violations."
      },
      "2b1e3bb3-66a1-4766-a9d3-d108f0627a16": {
        "a": "Retirer le VPN fournisseur permanent : accès temporaire, moindre privilège, MFA, par dossier de support",
        "q": "Le fournisseur de facturation d'un hôpital est violé. Il avait un accès VPN au réseau hospitalier « pour support ». La forensique montre un pivot du réseau du fournisseur vers le vôtre. Correction structurelle la plus défendable ?",
        "wrong": [
          "Donner au fournisseur un mot de passe VPN plus fort et exiger son changement tous les 90 jours sans exception pour tout le personnel",
          "Interdire tout accès distant aux fournisseurs",
          "Surveiller le réseau du fournisseur à sa place"
        ],
        "x": "L'accès tiers de confiance est une invitation permanente : la correction élimine les tunnels toujours actifs au profit d'un accès temporaire au moindre privilège avec MFA."
      },
      "3f3092fb-b154-4f9d-b1df-c5abd23bd7b3": {
        "a": "Credential stuffing avec listes de mots de passe violées : ajouter MFA et limitation par anomalie",
        "q": "Un détaillant voit 40 000 tentatives de connexion en une heure : des milliers de noms d'utilisateur, 2-3 mots de passe chacun, depuis des IP résidentielles mondiales. Caractérisation et réponse les plus défendables ?",
        "wrong": [
          "Une attaque DDoS : appeler le FAI pour filtrer le trafic en amont avant qu'il n'atteigne les serveurs de connexion du détaillant concerné",
          "Trafic normal des fêtes",
          "Bloquer tout trafic des plages IP résidentielles"
        ],
        "x": "Lent et bas sur beaucoup de noms = stuffing, pas force brute — les verrouillages ne se déclencheront pas, les mots de passe sont réels d'autres violations. MFA et limitation par anomalie répondent."
      },
      "479ec123-40b1-4930-bb01-1b6a4708be0a": {
        "a": "Corriger le VPN en urgence maintenant et chasser les points d'appui existants",
        "q": "Votre flux de renseignement dit qu'un affilié rançongiciel achète l'accès à « toute entreprise avec VPN de bord non corrigé ». Votre VPN de bord a deux versions de retard. Action la plus défendable aujourd'hui ?",
        "wrong": [
          "Attendre la prochaine version planifiée du fournisseur et corriger alors, le VPN n'ayant que deux versions de retard sur la dernière",
          "Acheter plus de flux de renseignement",
          "Traiter le VPN comme assez interne pour attendre, conformément à la pratique courante, dans ce réseau"
        ],
        "x": "Quand le renseignement nomme votre configuration exacte comme cible, corriger devient un changement d'urgence, pas du travail de trimestre prochain. Et corrigez le trou avant de supposer que personne n'y est passé."
      },
      "5102a9aa-a286-4c89-9d3c-8ab5edb02844": {
        "a": "Traiter en sollicitation ciblée : signaler, avertir le personnel habilité, vérifier si des données sont parties",
        "q": "Un ingénieur habilité d'un sous-traitant gouvernemental est recruté sur un réseau professionnel par une fausse offre d'emploi, puis invité à « relire » des documents qui sont en fait des dépôts d'exfiltration. Réponse de programme la plus défendable ?",
        "wrong": [
          "Ignorer : c'est juste une offre de recruteur, et l'ingénieur n'a pas signalé avoir envoyé quoi que ce soit à qui que ce soit",
          "Licencier l'ingénieur immédiatement",
          "Interdire les réseaux professionnels"
        ],
        "x": "Le recrutement par contact de confiance est un vecteur classique de sollicitation contre le personnel habilité. Réponse : sensibilisation plus signalement — et vérifier discrètement si l'hameçon a déjà pris."
      },
      "5938e51f-662c-4d45-8c89-e87c8526359c": {
        "a": "Deux acteurs différents : espionnage patient chez vous, groupe de rançongiciel opportuniste chez le fournisseur",
        "q": "Votre entreprise manufacturière découvre une violation : 11 mois de présence, plans CAD volés lentement, aucune note de rançon, outillage personnalisé. Un groupe de rançongiciel frappe votre fournisseur la même semaine — bruyant, rapide, double extorsion. Lecture d'attribution la plus défendable ?",
        "wrong": [
          "Un seul acteur a attaqué les deux entreprises : le calendrier est trop proche pour être une coïncidence, les incidents doivent donc être fusionnés",
          "Le groupe de rançongiciel est un faux drapeau de l'APT",
          "Les deux sont des affaires d'initiés"
        ],
        "x": "Durée de présence, outillage et objectifs séparent APT et groupes de rançongiciel : vol lent de propriété intellectuelle sans note = espionnage ; extorsion bruyante et rapide = cybercriminalité. Ne fusionnez jamais des incidents sur le seul calendrier."
      },
      "59a700c9-071d-494a-a032-f8278c378bde": {
        "a": "Défiguration hacktiviste : restaurer depuis un état connu bon, revoir le durcissement Web, traiter en attaque de publicité plutôt que violation de données",
        "q": "Le site d'une université est défiguré de slogans politiques la veille d'une conférence controversée. Aucune donnée volée, aucune rançon. Caractérisation et réponse les plus défendables ?",
        "wrong": [
          "Un rançongiciel qui a échoué à se déployer, l'incident doit donc être traité en violation complète de données avec notification formelle, selon la procédure standard appliquée dans ce type de situation courante",
          "Une blague d'initié à ignorer",
          "Un État-nation préparant la guerre"
        ],
        "x": "Les hacktivistes veulent un public, pas des actifs : la défiguration est bruyante par conception. Restaurez, durcissez, ne sur-réagissez pas en réponse complète de violation pour un graffiti."
      },
      "61c7345c-9232-4150-9731-86d96b114b38": {
        "a": "Abus d'initié : accès légitime agissant par grief",
        "q": "Les identifiants d'un ingénieur sont utilisés à 3 h du matin depuis une IP étrangère, sans malware ni e-mail d'hameçonnage ; il jure ne jamais voyager. Les RH notent qu'il a été écarté d'une promotion le trimestre dernier. Hypothèse à tester d'abord, la plus défendable ?",
        "wrong": [
          "Une APT étatique avec outillage zero-day ne laissant aucun malware derrière elle sur le poste de travail de l'ingénieur concerné",
          "Une force brute par botnet",
          "Un e-mail d'hameçonnage que l'ingénieur cache, dans ce cadre"
        ],
        "x": "Les menaces internes laissent des journaux d'accès plutôt que du malware : identifiants autorisés, heures bizarres, données sans projet. Testez le vecteur humain avant le technique."
      },
      "69373102-128d-4849-95fb-7c92decf528b": {
        "a": "Isoler équipements et logiciels du fournisseur, vérifier sa compromission hors bande, chasser l'empreinte de la mise à jour",
        "q": "Trois hôpitaux frappés le même jour par un rançongiciel identique. Seul point commun : même fournisseur d'IRM, qui a poussé une « mise à jour firmware » hier. Premier geste le plus défendable ?",
        "wrong": [
          "Réinstaller les IRM depuis les derniers supports du fournisseur et restaurer les systèmes hospitaliers depuis les sauvegardes disponibles",
          "Payer la rançon immédiatement",
          "Supposer un clic d'hameçonnage du personnel"
        ],
        "x": "Un tiers partagé frappant plusieurs clients est une compromission de chaîne d'approvisionnement : la mise à jour signée est le vecteur. Confinez l'accès du fournisseur d'abord, confirmez directement — pas par e-mail, peut-être compromis aussi."
      },
      "756b85f9-3ce7-41b8-abaf-b175f65652b5": {
        "a": "L'infrastructure de mise à jour elle-même est compromise et la clé de signature est brûlée",
        "q": "Un distributeur remarque que son serveur de mise à jour pousse une mise à jour signée que personne n'a écrite. La clé de signature était sur ce même serveur. Conclusion la plus défendable ?",
        "wrong": [
          "Pousser une nouvelle mise à jour signée pour remplacer la mauvaise, la signature prouvant encore que la mise à jour vient de vous",
          "La clé va bien puisque la mise à jour est signée",
          "Blâmer la dernière personne connectée au serveur"
        ],
        "x": "Une clé de signature sur le serveur de construction est un point de défaillance unique : le serveur tombé, chaque artefact « signé » est suspect. Révoquez la clé, reconstruisez le pipeline depuis des sources propres."
      },
      "8410102b-6152-443b-921e-16dcadf3d828": {
        "a": "Probable C2 abusant d'un service cloud de confiance : enquêter sur le processus, isoler les portables",
        "q": "Les portables de vos développeurs balisent vers un domaine de stockage cloud toutes les 90 secondes avec de minuscules charges chiffrées. Le domaine est un service légitime de partage de fichiers. Conclusion la plus défendable ?",
        "wrong": [
          "C'est l'agent de sauvegarde qui synchronise de petits fichiers ; ajouter le domaine à la liste blanche du pare-feu d'entreprise",
          "Bloquer tout le fournisseur cloud",
          "Réinstaller chaque portable aujourd'hui"
        ],
        "x": "Les attaquants se cachent dans l'infrastructure de confiance : baliser vers un service légitime reste baliser. La réputation du service n'innocente pas le comportement."
      },
      "8c9ed471-00b6-4017-b7d5-e0bea13289c8": {
        "a": "Vérification hors bande des coordonnées de paiement changées, par téléphone à un numéro connu",
        "q": "La finance reçoit une facture d'un fournisseur de longue date, coordonnées bancaires changées. Le fil d'e-mail est authentique — l'attaquant a détourné la boîte du fournisseur en plein fil et glissé de nouvelles instructions de virement. Contrôle le plus défendable qui aurait arrêté cela ?",
        "wrong": [
          "Filtrage anti-spam renforcé avec protection anti-usurpation sur la boîte finance, réglé pour la fraude à la facture et aux virements",
          "Répondre dans le même fil pour confirmer les nouvelles coordonnées, conformément à la pratique courante, dans ce schéma",
          "Exiger la signature du directeur financier sur chaque paiement"
        ],
        "x": "La compromission d'e-mail métier défait la vérification par e-mail car le canal lui-même est possédé. Des coordonnées changées exigent toujours un second canal indépendant."
      },
      "8e0bff89-c9e6-49b4-866d-4fb029251fd3": {
        "a": "Ne jamais fusionner les réseaux avant les références de sécurité : isoler, évaluer, remédier, puis connecter",
        "q": "Pendant une fusion, le réseau de l'entreprise acquise — topologie plate, aucun EDR — est connecté au vôtre « temporairement ». Six semaines plus tard, un malware se propage de leur segment au vôtre. Leçon la plus défendable ?",
        "wrong": [
          "Connecter les réseaux d'abord et ajouter EDR et segmentation après, le calendrier de fusion ne pouvant pas glisser d'une semaine",
          "Les fusions ne peuvent pas être sécurisées",
          "Blâmer l'équipe IT de l'entreprise acquise"
        ],
        "x": "Les fusions-acquisitions sont un vecteur majeur car les connexions « temporaires » deviennent permanentes sans vos contrôles. Ordre d'intégration : isoler, évaluer, remédier, puis connecter."
      },
      "9e8d9e20-3ba3-4513-9dcf-b356edd78eea": {
        "a": "Traiter en smishing contre la flotte : avertir tous les chauffeurs, vérifier les téléphones MDM, bloquer le lien",
        "q": "Les chauffeurs d'une entreprise logistique reçoivent des SMS : « Votre tournée a changé, touchez pour voir » avec lien. Plusieurs touchent sur téléphones personnels portant aussi le profil MDM d'entreprise. Réponse la plus défendable ?",
        "wrong": [
          "Ignorer, car les téléphones personnels sont hors responsabilité IT même avec le profil d'entreprise installé dessus par le service informatique",
          "Dire aux chauffeurs d'acheter de nouveaux téléphones",
          "Bloquer les SMS sur tous les téléphones"
        ],
        "x": "Le smishing vise la personne, et les appareils personnels plus travail brouillent le rayon d'impact. Réponse : avertissement à toute la flotte plus vérification MDM — ce sont des postes gérés."
      },
      "a5379962-73c3-46a3-a0ae-85a10945a17b": {
        "a": "Les techniques living-off-the-land échappent à l'antivirus par signatures ; la détection doit être comportementale",
        "q": "Après une violation, la forensique trouve que les attaquants n'ont utilisé que des outils Windows intégrés — PowerShell, WMI, PsExec — sans jamais déposer de binaire malware. Que dit cela de la détection ?",
        "wrong": [
          "L'antivirus est inutile et doit être retiré de chaque poste pour réduire la charge sur les machines des utilisateurs finaux concernés",
          "Les attaquants doivent être des initiés",
          "Bloquer PowerShell partout"
        ],
        "x": "Les attaques sans binaire défont entièrement les défenses par fichiers. Si votre détection commence à « fichier malveillant », les LOLBins passent tout droit."
      },
      "b133d1f4-deb6-4c36-b7c6-95eb6ffadf26": {
        "a": "Traiter le forum en watering hole : le bloquer, balayer chaque machine visiteuse, avertir le forum",
        "q": "Douze ingénieurs d'un studio de jeux reçoivent un malware la même semaine. Chaque machine infectée a visité le même forum indie de développement le mois dernier. Réponse la plus défendable ?",
        "wrong": [
          "Réimager seulement les douze machines infectées et fermer l'incident, puisque les infections sont déjà connues et délimitées précisément",
          "Interdire tous les forums dans l'entreprise",
          "Sanctionner les ingénieurs pour navigation"
        ],
        "x": "Un site bénin partagé infectant les visiteurs d'un secteur est un watering hole. Le site est le vecteur : blocage, balayage de tous les visiteurs, notification — les victimes ont choisi le site, les attaquants les victimes."
      },
      "beb78b35-0d6c-490f-b127-e3b40ae5f07a": {
        "a": "Accès et rançongiciel sont souvent des métiers séparés : coupez l'accès initial pour affamer les deux, dans un environnement typique",
        "q": "Une annonce de courtier d'accès initial paraît sur un forum : « Industriel Fortune 500, admin de domaine, 15 k$ ». Trois semaines plus tard, rançongiciel chez cet industriel. Enseignement le plus défendable ?",
        "wrong": [
          "Le courtier d'accès est l'auteur du rançongiciel, donc retirer l'annonce du forum arrête l'attaque avant qu'elle ne se produise vraiment",
          "Les annonces de forum sont des rumeurs",
          "Les industriels ne peuvent pas être défendus"
        ],
        "x": "L'écosystème rançongiciel est spécialisé : les courtiers vendent l'accès, les affiliés chiffrent. Tuer l'accès initial (hameçonnage, services exposés, comptes valides) affame toute la chaîne."
      },
      "cf89d62f-f9fd-4ca8-a5c2-1940847baf6e": {
        "a": "Isoler le PC, analyser et bloquer les identifiants d'appareils USB dans tout le parc, rappeler que les supports trouvés vont à l'IT débranchés",
        "q": "Un attaquant dépose des clés USB infectées étiquetées « Primes T3 » sur votre parking. Une est trouvée branchée sur un PC d'accueil. Réponse immédiate la plus défendable ?",
        "wrong": [
          "Interdire les clés USB dans toute l'entreprise et fermer l'incident, puisque l'appareil a été retiré du poste d'accueil concerné depuis, en suivant le processus habituel de l'équipe sans autre vérification préalable",
          "Sanctionner la réceptionniste",
          "Brancher les autres clés pour les vérifier"
        ],
        "x": "L'appât joue sur la curiosité : confinement de l'appareil branché, hygiène USB dans tout le parc, culture où les clés trouvées se signalent, ne se branchent pas."
      },
      "ed5c8a51-282c-40a0-adf9-d8c75f6460a0": {
        "a": "Exploitation externe d'un service distant exposé : RDP avec mot de passe faible",
        "q": "Le panneau admin d'une fintech est violé. Preuves : aucun e-mail d'hameçonnage, mais portail admin exposé à Internet avec RDP ouvert et mot de passe faible, première connexion depuis un proxy résidentiel. Conclusion d'accès initial la plus défendable ?",
        "wrong": [
          "Une campagne d'hameçonnage sophistiquée pas encore trouvée, la forensique e-mail doit donc continuer en priorité absolue avant tout",
          "Un initié connaissant le mot de passe",
          "Un zero-day dans le pare-feu"
        ],
        "x": "Les attaquants prennent le chemin le plus facile : RDP exposé avec identifiants faibles n'a pas besoin d'hameçonnage. La correction : retirer l'exposition et MFA, pas plus de formation e-mail."
      }
    },
    "summary": "Indices d’attribution, choix d’accès initial et réponse aux vecteurs sous forme de scénarios de type examen. (Domaine 2.0)",
    "title": "Menaces et vecteurs d’attaque : scénarios"
  },
  "secplus-malware-scenarios": {
    "cards": {
      "089a408e-ded4-41e4-886d-33a9205f4f1d": {
        "a": "Cheval de Troie voleur d'identifiants : traiter en compromission d'identifiants",
        "q": "Un « optimiseur système gratuit » téléchargé par un employé téléphone à la maison avec cookies de navigateur et mots de passe enregistrés. Classification et réponse les plus défendables ?",
        "wrong": [
          "Logiciel potentiellement indésirable ; le désinstaller et rappeler à l'employé de demander avant d'installer des outils de travail",
          "Freeware à garder",
          "Rien ; les outils gratuits sont sûrs"
        ],
        "x": "Les chevaux de Troie arrivent en logiciel voulu puis trahissent l'utilisateur : la réponse suit une compromission d'identifiants, pas une simple désinstallation."
      },
      "1091ac87-6abb-4ca0-b2b8-b414fab48424": {
        "a": "Vérifier que le déchiffreur correspond à votre souche et le tester sur des copies isolées",
        "q": "Un déchiffreur pour la souche exacte est publié par des chercheurs (No More Ransom). Premier pas le plus défendable avant restauration ?",
        "wrong": [
          "Payer la rançon quand même, plus rapide que tester un outil gratuit sur chaque serveur de l'entreprise touché par l'attaque en cours",
          "Supposer que les déchiffreurs publics sont des pièges, conformément à la pratique courante, pour un usage général",
          "Tout supprimer et reconstruire"
        ],
        "x": "Des déchiffreurs publics existent pour beaucoup de souches : vérifiez avant de payer ou reconstruire. Testez sur copies d'abord, le mauvais déchiffreur peut endommager les fichiers."
      },
      "1edf598c-6e85-4aad-92c1-6d44292b6c7f": {
        "a": "Désactiver l'autorun dans tout le parc, analyser et nettoyer chaque clé partagée, re-nettoyer les postes une fois le vecteur mort",
        "q": "Des postes nettoyés se réinfectent en quelques heures. Point commun : une clé USB partagée de l'équipe, charge autorun cachée. Correction la plus défendable ?",
        "wrong": [
          "Nettoyer les postes encore avec une analyse plus profonde et les surveiller une semaine de plus avant de fermer l'incident en cours",
          "Jeter toutes les clés USB",
          "Faire confiance à la clé après une analyse propre"
        ],
        "x": "La réinfection signifie que le vecteur vit encore : nettoyer les hôtes pendant que la clé porte la charge, c'est passer la serpillière robinet ouvert. Tuez le vecteur, puis nettoyez."
      },
      "342dc0c9-a985-4659-8649-0f5e3214c26b": {
        "a": "Traiter chaque identifiant tapé sur ce terminal comme compromis et tous les réinitialiser",
        "q": "Un terminal partagé d'entrepôt montre un nouveau processus enregistrant les frappes. Cinquante ouvriers le partagent ; il atteint le système d'inventaire. Périmètre de réponse le plus défendable ?",
        "wrong": [
          "Effacer et reconstruire le terminal, puis réinitialiser seulement le mot de passe admin utilisé dessus la semaine dernière par l'équipe",
          "Réinitialiser seulement le compte de service de l'inventaire, pour la plupart des charges de travail, au quotidien",
          "Arrêter les terminaux partagés pour le personnel d'entrepôt"
        ],
        "x": "Un keylogger sur terminal partagé brûle chaque identifiant tapé là. Le rayon d'impact, ce sont tous les comptes, pas seulement la machine."
      },
      "3d519050-2b34-4035-a020-b09a60a887c9": {
        "a": "Probable wiper, pas rançongiciel : aucune voie de reprise",
        "q": "La note de rançon exige un paiement sans moyen d'identifier vos fichiers, sans discussion, sans preuve de déchiffrement — juste une adresse de portefeuille. Lecture la plus défendable ?",
        "wrong": [
          "Payer l'adresse de portefeuille et attendre que les attaquants prennent contact avec la clé de déchiffrement de vos fichiers chiffrés",
          "Supposer un rançongiciel à mauvais service client, dans les hypothèses habituelles",
          "Négocier par messages blockchain"
        ],
        "x": "Les vraies opérations de rançongiciel ont un service client ; un portefeuille sans identifiant ni communication est une destruction déguisée. Payer n'achète littéralement rien."
      },
      "46b9c76c-0446-4afa-8d7d-66ea773339f4": {
        "a": "Ne pas s'engager directement : direction, juridique et négociateurs professionnels décident, avec vérification des sanctions",
        "q": "Le directeur financier veut négocier directement avec le groupe de rançongiciel « pour économiser les honoraires de consultant ». Conseil le plus défendable ?",
        "wrong": [
          "Laisser le directeur négocier directement pour économiser, tant que le juridique revoit tout accord avant le paiement de la rançon demandée",
          "Traiter cela en marchandage ordinaire",
          "Payer immédiatement pour en finir"
        ],
        "x": "Négocier une rançon est un champ de mines juridique et tactique : risque de sanctions, manipulation de preuves, négociateurs professionnels existent pour une raison. Les amateurs paient plus et risquent plus."
      },
      "46f8bf9e-20bd-4bd2-9cfb-e892d9d020bd": {
        "a": "Traiter l'appareil comme compromis : révoquer ses sessions, effacer les données d'entreprise, imposer le MDM",
        "q": "Le téléphone personnel d'un dirigeant — utilisé pour l'e-mail de travail — a été infecté par une application « productivité » sideloadée qui lit messages et localisation. Réponse la plus défendable ?",
        "wrong": [
          "Demander au dirigeant de supprimer l'application et changer son mot de passe e-mail, puis fermer le ticket de support correspondant",
          "Effacer tout le téléphone personnel, photos incluses",
          "Ne rien faire, les téléphones personnels n'étant pas le problème de l'IT, pour la plupart des charges de travail, pour ce service"
        ],
        "x": "Le BYOD fait de l'appareil personnel une surface d'attaque d'entreprise. Les applications sideloadées à larges permissions obtiennent tout ; réponse : révocation plus MDM imposé."
      },
      "77350077-c7ff-4a52-bf73-d88e0d6b171f": {
        "a": "Bloquer les macros depuis Internet par stratégie de groupe et faire détoner les pièces jointes en bac à sable",
        "q": "Une pièce jointe « invoice.docm », ouverte, lance PowerShell qui télécharge une charge. Correction d'entreprise la plus défendable ?",
        "wrong": [
          "Former les utilisateurs à ne jamais ouvrir de factures d'expéditeurs inconnus, et simuler l'hameçonnage chaque trimestre complet, et en informer les parties prenantes lors de la prochaine réunion de suivi",
          "Désinstaller Microsoft Office",
          "Autoriser les macros seulement d'expéditeurs connus"
        ],
        "x": "Le malware macro exige des macros activées : correction d'entreprise par politique (bloquer les macros Internet) plus détonation, pas la seule formation."
      },
      "8e5f0b4e-4883-40a9-9221-81a74dbc3bd8": {
        "a": "Bombe logique plantée avant le licenciement : restaurer, auditer la persistance au départ, révoquer l'accès le jour même",
        "q": "Un admin mécontent est licencié vendredi. Lundi, la base de paie est effacée. Les journaux montrent une tâche planifiée créée il y a trois mois par son compte. Conclusion et correction les plus défendables ?",
        "wrong": [
          "Une panne matérielle ou de stockage coïncidant avec le licenciement, puisque la tâche datait de plusieurs mois déjà avant les faits",
          "Un attaquant aléatoire ayant trouvé son mot de passe",
          "Cela ne pouvait pas être empêché"
        ],
        "x": "Les bombes logiques sont un sabotage d'initié différé : correction technique (restaurer, auditer la persistance au départ) et procédurale (révocation le jour même)."
      },
      "a22de697-4d50-457a-8c08-35d9adf50723": {
        "a": "Spyware à exfiltration visuelle : traiter tout ce qui était à l'écran comme compromis",
        "q": "Une application d'écran de veille sur le portable du PDG enregistre l'écran toutes les 30 secondes et envoie vers un hébergeur gratuit. Classification la plus défendable ?",
        "wrong": [
          "Un écran de veille inoffensif avec mise à jour automatique qui envoie des statistiques d'usage au fournisseur de l'application installée",
          "Acceptable, puisque le PDG l'a installée",
          "Pas un vol de données, aucun fichier n'est parti, dans la plupart des déploiements réels, pour ce réseau"
        ],
        "x": "La capture d'écran contourne chaque contrôle qui surveille fichiers et frappes : ce qui était visible est ce qui a été volé. Réponse de compromission visuelle complète."
      },
      "b4426780-0955-4d60-a817-67aa615dc4aa": {
        "a": "Cheval de Troie d'accès distant avec opérateur humain : isoler, capturer la mémoire, faire tourner les identifiants",
        "q": "Un poste finance balise vers une IP externe toutes les 120 secondes et quelqu'un est visiblement conscient de la frappe : fenêtres ouvertes en l'absence de l'utilisateur, fichiers accédés dans un ordre bizarre. Conclusion la plus défendable ?",
        "wrong": [
          "Une tâche planifiée de sauvegarde ou synchronisation qui ouvre les fichiers dans un ordre fixe et contacte son serveur régulièrement",
          "Un adware qui rafraîchit les publicités sur minuteur",
          "La session bureau à distance de l'utilisateur depuis chez lui"
        ],
        "x": "Un comportement interactif — fenêtres qui bougent, fichiers parcourus — signifie un RAT avec opérateur vivant, pas un malware automatisé. Isolation plus forensique mémoire, identifiants brûlés."
      },
      "b56475d3-3a9f-4df0-b712-388a3e03b6c2": {
        "a": "Isoler les caméras sur un VLAN IoT dédié sans Internet ni LAN au-delà du NVR, planifier le remplacement, tel qu'énoncé ici",
        "q": "Des dizaines de caméras IP de bureau commencent à scanner le réseau interne. Firmware ancien que le fournisseur ne corrige plus. Réponse la plus défendable ?",
        "wrong": [
          "Demander au fournisseur une mise à jour firmware et garder les caméras sur le réseau d'entreprise jusqu'à son arrivée éventuelle",
          "Ignorer ; les caméras ne peuvent pas être piratées",
          "Donner Internet aux caméras pour téléphoner à la maison"
        ],
        "x": "L'IoT non corrigeable devient infrastructure d'attaquant : faute de corriger le firmware, vous confinez les appareils. La segmentation est la mesure compensatoire."
      },
      "b7ec1cb5-24be-460b-a1d2-bd7917b8a2fc": {
        "a": "Adware à comportement spyware : le retirer partout, traiter les données de navigation comme exposées",
        "q": "Les PC marketing sont lents et pleins de pop-ups, mais aucune donnée n'a quitté le réseau. La forensique trouve un adware livré avec un outil PDF « gratuit » — qui journalise aussi la navigation. Lecture la plus défendable ?",
        "wrong": [
          "Adware inoffensif qui ralentit seulement les PC ; désinstaller l'outil PDF quand il y aura du temps disponible pour le faire",
          "Réimager un PC en exemple",
          "Bloquer Internet au marketing"
        ],
        "x": "« Juste un adware » exfiltre quand même : le bundling transforme la nuisance en collecte de données. La réponse suit le risque de données, pas le niveau d'agacement."
      },
      "b9f0f3c3-507a-477c-8f78-bae7b77e7aed": {
        "a": "Retirer l'extension dans tout le parc par politique navigateur, révoquer toutes les sessions actives, liste blanche d'extensions ensuite",
        "q": "Une extension de navigateur installée par 200 employés exporte en silence les cookies de session vers un serveur externe. Réponse la plus défendable ?",
        "wrong": [
          "La désinstaller de votre machine et écrire au personnel un avertissement de la retirer des leurs dès que possible cette semaine, puis documenter la décision dans le ticket de suivi de l'équipe concernée",
          "Ignorer ; les extensions ne peuvent pas lire les cookies",
          "Changer le mot de passe Wi-Fi du bureau"
        ],
        "x": "Les cookies de session sont l'authentification : leur vol contourne mots de passe et MFA. Tuez l'extension, tuez les sessions, reprenez le catalogue d'extensions."
      },
      "bcc51c77-8f67-453c-9ca6-3c0e3baf4d3d": {
        "a": "Ne pas payer : restaurer depuis les sauvegardes, impliquer juridique et forces de l'ordre, préparer la notification de violation",
        "q": "Un rançongiciel frappe, note : « nous avons aussi 2 To de vos données ». Sauvegardes hors ligne propres disponibles. Réponse à la demande la plus défendable ?",
        "wrong": [
          "Payer vite pour empêcher la publication des 2 To, puis restaurer depuis les sauvegardes pour gagner du temps de déchiffrement complet",
          "Publier les données vous-même d'abord",
          "Supprimer les sauvegardes par sécurité"
        ],
        "x": "La double extorsion défait la défense « nous avons des sauvegardes » : les données sont déjà volées. Payer ne les dévole pas ; notification et processus juridique font le vrai travail."
      },
      "c8810f4d-1b79-41af-a719-b1cd9345ea98": {
        "a": "Détection comportementale et heuristique par EDR, plus détection d'anomalies",
        "q": "Une nouvelle souche de malware change son code à chaque infection. Les signatures attrapent 10 % des échantillons. Stratégie de détection la plus défendable ?",
        "wrong": [
          "Écrire plus de signatures plus vite, et les partager avec la communauté du renseignement sur les menaces du secteur entier",
          "Abandonner la détection et compter sur les sauvegardes, dans un environnement de production typique",
          "Bloquer chaque exécutable sur chaque poste"
        ],
        "x": "Le polymorphisme existe pour battre les signatures : la défense passe au comportement — arbres de processus, motifs réseau, anomalies indifférentes aux octets."
      },
      "cbe5fc36-2335-48dd-9d8a-410502a76767": {
        "a": "Inspecter les envois par contenu et comportement, assainir les fichiers franchissant les frontières de confiance",
        "q": "Des images d'un wiki interne contiennent des données cachées exfiltrées par stéganographie. Le DLP ne voit que des « envois d'images ». Amélioration de détection la plus défendable ?",
        "wrong": [
          "Interdire les envois d'images au wiki et compter sur des liens vers une bibliothèque d'images approuvée par l'équipe de sécurité interne",
          "Ignorer ; la stéganographie est un mythe",
          "Éteindre le DLP, puisqu'il a manqué les envois"
        ],
        "x": "La stéganographie défait le DLP par type : défense comportementale — qui envoie combien où — plus assainissement des fichiers franchissant les frontières de confiance."
      },
      "d57652d6-ef67-4441-be0b-d9da8b66e3ca": {
        "a": "Rootkit au niveau noyau : démarrer depuis un support connu bon ou réimager depuis l'or",
        "q": "Un serveur infecté réapparaît après chaque nettoyage : processus cachés du Gestionnaire des tâches, antivirus désactivé au démarrage, analyse « propre » qui ne trouve rien. Conclusion la plus défendable ?",
        "wrong": [
          "Lancer une analyse antivirus hors ligne plus profonde depuis les propres outils du serveur infecté et mettre en quarantaine ses trouvailles",
          "Déclarer le serveur propre après la dernière analyse, dans la plupart des déploiements réels, dans ce réseau",
          "Le redémarrer et surveiller"
        ],
        "x": "Les rootkits subvertissent l'OS lui-même : chaque outil lancé sur le système infecté peut vous mentir. La confiance doit venir de l'extérieur de l'environnement compromis."
      },
      "daa6b717-d59c-4eec-809e-5afeecd516b8": {
        "a": "Malware POS racleur de mémoire : isoler les terminaux, impliquer marques de cartes et forensique, reconstruire depuis des images connues bonnes",
        "q": "Des terminaux de point de vente de trois magasins envoient des données de cartes à un serveur inconnu. Le malware racle la RAM, les analyses disque ne trouvent rien. Réponse la plus défendable ?",
        "wrong": [
          "Traiter en bug réseau et redémarrer les terminaux, puisque les analyses disque n'ont trouvé aucun malware dessus lors du contrôle, selon la procédure standard appliquée dans ce type de situation courante",
          "Effacer un terminal en test",
          "Continuer à vendre et surveiller le trafic"
        ],
        "x": "Les racleurs RAM vivent pour l'instant du passage de carte : la forensique disque trouve peu, réponse par isolation, notification des marques et reconstruction — plus P2PE pour réduire le périmètre futur."
      },
      "e44c8317-9c03-407a-83d9-c9a1605f11af": {
        "a": "Les adversaires chronomètrent les équipes squelettes : pré-autoriser le confinement, tester l'escalade hors heures",
        "q": "Un rançongiciel détonne vendredi à 18 h, week-end férié. L'analyste d'astreinte est seul, le cabinet IR sous contrat répond lentement. Leçon de préparation la plus défendable ?",
        "wrong": [
          "Les week-ends fériés sont assez rares pour que le personnel d'heures de bureau et le contrat suffisent à couvrir le risque réel",
          "Un analyste suffit pour tout week-end",
          "Les plans ne doivent couvrir que les heures de bureau"
        ],
        "x": "Le timing est une tactique : supposez des attaques quand vous êtes le plus mince. Pré-autorisation de confinement et communications de secours testées font fonctionner le plan vendredi 18 h."
      },
      "e4b3117a-6094-43f3-9ab8-328e03e20e40": {
        "a": "Malware sans fichier en mémoire : capturer la mémoire, s'appuyer sur la détection comportementale",
        "q": "Un poste montre un comportement malveillant — connexions sortantes, threads injectés — mais chaque analyse antivirus est propre et aucun fichier malveillant sur disque. Conclusion la plus défendable ?",
        "wrong": [
          "Un faux positif de l'EDR, car une vraie infection laisserait un fichier qu'au moins un moteur antivirus signalerait tôt ou tard",
          "Réinstaller Windows par sécurité et fermer le dossier",
          "Remplacer l'antivirus par un autre fournisseur"
        ],
        "x": "Le malware sans fichier vit en RAM et dans des processus légitimes : aucun fichier, aucune signature. Acquisition mémoire plus détection comportementale, seule voie."
      },
      "e8a02c72-65be-41c7-bd82-4e0526b4f52e": {
        "a": "Cryptojacking : les attaquants minent sur votre calcul",
        "q": "Des VM cloud montrent 100 % de CPU à 3 h du matin sans changement de charge, facture en flèche. Aucune exfiltration trouvée. Conclusion la plus défendable ?",
        "wrong": [
          "Le fournisseur cloud surfacture un problème de voisin bruyant sur l'hôte partagé entre plusieurs clients de la même plateforme cloud",
          "Les VM sont trop petites et doivent être redimensionnées",
          "Miner est légal, donc ignorable"
        ],
        "x": "Le calcul volé est la monétisation silencieuse : aucun vol de données, juste votre facture. Réponse : expulsion plus trouver l'entrée, alertes de facturation comme détection."
      },
      "f8acad32-f9aa-44a0-8cd4-251df0ad05a5": {
        "a": "Persistance au niveau firmware : reflasher depuis un support fournisseur ou remplacer le matériel",
        "q": "Une analyse de firmware UEFI signale un module inconnu. La machine a été « nettoyée » deux fois par réinstallation OS, la persistance revient. Conclusion la plus défendable ?",
        "wrong": [
          "Réinstaller l'OS une troisième fois, cette fois avec chiffrement de disque complet activé avant le tout premier démarrage système",
          "Le firmware ne peut pas être infecté",
          "Restaurer l'OS depuis la sauvegarde du mois dernier"
        ],
        "x": "La persistance sous l'OS survit à chaque réinstallation : correction par reflash firmware depuis un support de confiance ou remplacement matériel, plus revue de chaîne d'approvisionnement."
      },
      "fc049267-fdbc-49ec-8c98-10b41d11f263": {
        "a": "Les sauvegardes doivent être vraiment isolées : hors ligne ou immuables, identifiants séparés",
        "q": "Un rançongiciel frappe, mais les sauvegardes « hors ligne » sont chiffrées aussi — le serveur de sauvegarde était joint au domaine et joignable. Leçon la plus défendable ?",
        "wrong": [
          "Les sauvegardes ne protègent pas du rançongiciel, l'argent vaudrait mieux en prévention et cyberassurance pour l'entreprise entière",
          "Payer la rançon la prochaine fois",
          "Cacher le serveur de sauvegarde sur le même réseau"
        ],
        "x": "Le rançongiciel chasse les sauvegardes d'abord. Un « hors ligne » encore joignable par réseau n'est pas hors ligne. Immuabilité et identifiants séparés sont les vrais contrôles."
      },
      "fe5c8e76-d747-4d49-aeb0-5b13546d6e8f": {
        "a": "Segmenter le réseau pour arrêter la propagation latérale (bloquer SMB entre hôtes), puis nettoyer",
        "q": "Un ver se propage par vos partages SMB : patient zéro, un portable ; maintenant 40 machines infectées, chacune infectant les autres sans action d'utilisateur. Réponse immédiate la plus défendable ?",
        "wrong": [
          "Nettoyer les 40 machines infectées tour à tour avec l'EDR, en commençant par le patient zéro, pendant que le réseau reste actif",
          "Écrire à tous d'arrêter d'ouvrir des pièces jointes",
          "Éteindre le routeur Internet"
        ],
        "x": "Les vers s'auto-propagent sur le réseau : nettoyer les hôtes un par un sur réseau plat ne fait que les réinfecter. Arrêtez la propagation à la couche réseau d'abord."
      }
    },
    "summary": "Identifier un logiciel malveillant à son comportement et choisir la réponse, sous forme de scénarios de type examen. (Domaine 2.0)",
    "title": "Scénarios de logiciels malveillants et d’intrusion"
  },
  "secplus-social-web-scenarios": {
    "cards": {
      "03714618-667c-4e2e-8f13-e9fade088f99": {
        "a": "Rendre le flux ambigu (même message dans les deux cas) et le limiter",
        "q": "Des attaquants utilisent votre flux « nom d'utilisateur oublié » pour récolter quelles adresses ont des comptes, puis ciblent ces utilisateurs par hameçonnage. Correction la plus défendable ?",
        "wrong": [
          "Garder les messages serviables, les utilisateurs les trouvant utiles, et ajouter un CAPTCHA après trois tentatives sur le flux",
          "Ignorer ; l'énumération est inoffensive",
          "Retirer le flux de nom d'utilisateur oublié, dans la plupart des environnements, comme indiqué"
        ],
        "x": "Les messages d'erreur serviables sont de la reconnaissance : le motif sûr ne confirme rien tout en servant les utilisateurs légitimes par e-mail."
      },
      "05b3d76b-db98-4fdc-9b60-aa48cc7132df": {
        "a": "Page d'hameçonnage récoltant les identifiants : fermer, signaler, et si quelque chose a été saisi, réinitialiser et surveiller la fraude",
        "q": "Le gestionnaire de mots de passe d'une page de connexion refuse le remplissage automatique, l'URL est yourb4nk.com, et la page demande votre numéro de carte complet « pour vérification ». Conclusion la plus défendable ?",
        "wrong": [
          "Le gestionnaire est périmé ; le mettre à jour et saisir les détails manuellement dans le formulaire de la page de connexion affichée, et en informer les parties prenantes lors de la prochaine réunion de suivi",
          "Saisir les détails, le site ayant l'air correct",
          "Supposer le nouveau site de la banque"
        ],
        "x": "Les gestionnaires de mots de passe sont des détecteurs d'hameçonnage : refus de remplissage plus domaine sosie plus sur-collecte de données, signature complète."
      },
      "092a56eb-6de4-4984-aa6b-14f2b8dd2959": {
        "a": "Traiter en hameçonnage ciblé : ne pas cliquer, vérifier par le vrai portail, signaler",
        "q": "Votre directrice financière reçoit un e-mail ressemblant exactement à une notification du portail du conseil, avec son nom, la vraie date de réunion et un lien « voir les documents » vers un domaine sosie. Réponse la plus défendable ?",
        "wrong": [
          "Cliquer le lien, car la vraie date de réunion et son nom montrent qu'il vient du fournisseur du portail du conseil d'administration",
          "Le transférer à tout le conseil en avertissement, conformément à la pratique courante, pour ce service",
          "Répondre pour demander s'il est légitime"
        ],
        "x": "L'hameçonnage ciblé arme le contexte réel : plus les détails sont exacts, plus le lien est suspect. La vérification doit passer par un canal que l'attaquant ne contrôle pas."
      },
      "161a785a-e98e-4013-894b-fab097b5434c": {
        "a": "Rendre l'utilisation atomique côté serveur (contrainte de base de données ou transaction)",
        "q": "Un code promo peut s'appliquer deux fois en double-cliquant « utiliser » vite, donnant double crédit. Correction la plus défendable ?",
        "wrong": [
          "Désactiver le double-clic sur le bouton en JavaScript et montrer un indicateur de chargement pendant le traitement de la demande",
          "Ignorer ; les coupons ont peu de valeur",
          "Bloquer les utilisateurs qui cliquent vite"
        ],
        "x": "Les conditions de course exploitent l'écart entre vérification et usage : seules les opérations atomiques côté serveur le ferment. Les corrections côté client sont des décorations."
      },
      "3631d618-f6a1-42bf-863a-406074c32539": {
        "a": "Valider le contenu côté serveur, stocker les envois hors racine Web, ne jamais exécuter le répertoire d'envois",
        "q": "Un envoi de fichier accepte « .jpg » sans vérifier le contenu ; des attaquants envoient des webshells renommés en .jpg. Correction la plus défendable ?",
        "wrong": [
          "Bloquer les envois .jpg et n'accepter que des fichiers .png, vérifiés par le navigateur de l'utilisateur avant l'envoi au serveur",
          "Renommer les envois aléatoirement",
          "Faire confiance à l'extension du fichier"
        ],
        "x": "Les contrôles d'extension sont du théâtre : correction par validation de contenu plus emplacement d'envoi non exécutable et non accessible par le Web."
      },
      "36b58c85-6557-4a15-aeff-c8f3476cf284": {
        "a": "Credential stuffing avec paires violées, sous les seuils de verrouillage : imposer MFA et limitation comportementale",
        "q": "Des attaquants essaient des milliers de paires nom/mot de passe d'une fuite contre votre VPN : 3 tentatives par utilisateur, IP rotatives. Les verrouillages ne se déclenchent jamais. Réponse la plus défendable ?",
        "wrong": [
          "Password spraying : baisser le seuil de verrouillage à une tentative échouée pour chaque compte VPN de l'entreprise entière dès maintenant",
          "Attendre ; les verrouillages finiront par l'attraper",
          "Traiter les journaux VPN en bruit"
        ],
        "x": "Des paires violées essayées quelques fois à la fois, c'est du credential stuffing (le spraying essaie quelques mots de passe courants sur beaucoup de comptes). Les deux restent sous les seuils par conception ; tout succès pendant la fenêtre est une compromission."
      },
      "3834a12a-294a-4cd0-9a33-6786e7ba6635": {
        "a": "Requêtes paramétrées partout : séparer code et données au pilote de base de données",
        "q": "Une application legacy concatène la saisie utilisateur en SQL : admin' OR '1'='1' -- connecte en admin. Correction permanente la plus défendable ?",
        "wrong": [
          "Échapper les guillemets de la saisie par filtre liste noire et mettre un WAF devant la page de connexion de l'application legacy",
          "Accepter le risque car l'application est legacy, dans des conditions ordinaires d'exploitation, par ce moyen",
          "Interdire le mot OR dans les saisies"
        ],
        "x": "L'injection est un échec de frontière code/données : les paramètres imposent la frontière structurellement, listes noires et échappement sont contournables."
      },
      "41d3217f-26b0-4987-8b90-70962c5f3d4d": {
        "a": "Vérifier l'identité par un facteur que l'attaquant ne peut pas avoir, comme un rappel au numéro au dossier",
        "q": "Un attaquant appelle le support avec nom, numéro et nom du manager d'un employé — tout depuis LinkedIn — et demande une réinitialisation « parce que mon téléphone est mort ». Procédure la plus défendable ?",
        "wrong": [
          "Réinitialiser, car l'appelant connaissait le numéro d'employé et le nom du manager, que seul le personnel connaîtrait normalement",
          "Demander le nom de jeune fille de sa mère",
          "Réinitialiser et prévenir le manager plus tard"
        ],
        "x": "Le prétexte assemble des faits publics en histoire convaincante. La vérification du support doit reposer sur des secrets ou une confirmation hors bande, jamais des faits googlables."
      },
      "4ea35d51-4ad5-4f34-881b-70fc98153385": {
        "a": "Révoquer et faire tourner la clé immédiatement, auditer tout usage dans la fenêtre pour fraude, ajouter l'analyse de secrets en CI, dans une configuration typique",
        "q": "Une clé API de votre processeur de paiement est trouvée dans un dépôt GitHub public, commitée il y a 8 mois. Réponse la plus défendable ?",
        "wrong": [
          "Supprimer le dépôt, ce qui retire la clé de GitHub et met fin à l'exposition de la clé API du processeur de paiement concerné, puis documenter la décision dans le ticket de suivi de l'équipe concernée",
          "Ignorer, car la clé est vieille",
          "Rendre le dépôt privé"
        ],
        "x": "Une clé publique est une clé compromise : la fenêtre d'exposition exige rotation plus audit d'usage, et la prévention empêche les secrets d'atteindre le dépôt par analyse."
      },
      "5261037b-d5b2-410f-aee2-4bd638e5cc70": {
        "a": "Ne pas la brancher : la remettre à l'IT pour inspection en isolation",
        "q": "Une clé USB étiquetée « Revue des salaires 2026 » est trouvée dans le hall. Un stagiaire veut la brancher pour « voir à qui elle est ». Réponse la plus défendable ?",
        "wrong": [
          "La brancher sur un portable de réserve hors réseau, pour voir à qui elle appartient et la rendre à son propriétaire légitime ensuite",
          "La rendre aux RH sans l'ouvrir",
          "L'ouvrir sur un Mac, qui n'est pas touché, conformément à la pratique courante, comme indiqué"
        ],
        "x": "L'appât transforme la curiosité en accès initial. Règle absolue : les supports trouvés ne touchent jamais une machine de production ; l'IT les inspecte en isolation."
      },
      "56f72092-cb2c-48d3-8053-d4ba08924b11": {
        "a": "Régénérer l'identifiant de session à la connexion",
        "q": "Un lien de réinitialisation laisse quiconque définir une valeur de cookie de session avant connexion, gardant cette session après. Correction la plus défendable ?",
        "wrong": [
          "Raccourcir le délai de session à cinq minutes pour que toute session plantée expire rapidement avant de pouvoir être utilisée",
          "Faire durer les sessions plus longtemps, en principe",
          "Demander aux utilisateurs d'effacer leurs cookies, pour ce service"
        ],
        "x": "La fixation de session plante la session avant authentification pour que l'attaquant la détienne déjà : correction par nouvel identifiant au moment de la connexion."
      },
      "575d025e-d309-4f24-bd33-8788e9c9f16f": {
        "a": "XXE : l'analyseur résout les entités externes, les désactiver et traiter les envois comme hostiles",
        "q": "Un envoi de facture XML déclenche des connexions sortantes vers des points de métadonnées internes. Conclusion et correction les plus défendables ?",
        "wrong": [
          "Mettre l'IP de métadonnées en liste blanche pour que l'analyseur l'atteigne en sécurité, et journaliser chaque requête qu'il fait",
          "XML est sûr ; enquêter sur le réseau plutôt",
          "Retirer la fonction d'envoi"
        ],
        "x": "Les analyseurs XML à entités externes activées deviennent des moteurs SSRF : en cloud, ce chemin mène aux identifiants d'instance. Désactivez XXE, traitez les envois comme hostiles."
      },
      "6d743ef1-b0fc-41ed-938c-21c2e69ce6a0": {
        "a": "Définir X-Frame-Options/DENY ou frame-ancestors et exiger des jetons anti-CSRF sur les actions changeant l'état",
        "q": "Un panneau admin peut être iframé par tout site, et une page piégée trompe les admins en cliquant des boutons cachés « supprimer l'utilisateur ». Correction la plus défendable ?",
        "wrong": [
          "Former les admins à vérifier les éléments cachés avant de cliquer quoi que ce soit dans le panneau d'administration de l'application",
          "Laisser ; l'encadrement est une fonction",
          "Déplacer le panneau admin vers une URL cachée"
        ],
        "x": "Le clickjacking abuse du navigateur authentifié de l'utilisateur : refusez l'encadrement et exigez des jetons par action pour que les requêtes forgées échouent même encadrées."
      },
      "72b9ea05-3bb7-4a1e-bffb-0bc1f5a815fc": {
        "a": "Interdire les outils d'accès distant non autorisés sur tout appareil touchant le réseau, auditer ce qu'il a exposé, imposer la conformité du poste avant l'accès VPN",
        "q": "Le portable d'un prestataire, utilisé sur votre VPN, fait tourner un outil d'accès distant installé « pour la commodité ». Réponse de politique la plus défendable ?",
        "wrong": [
          "Autoriser les outils que les prestataires trouvent commodes, tant qu'ils sont installés depuis le site du fournisseur officiel de l'outil, et en informer les parties prenantes lors de la prochaine réunion de suivi",
          "Faire confiance aux prestataires pour gérer leurs appareils",
          "Compter sur le VPN pour rendre l'appareil sûr"
        ],
        "x": "Les outils d'accès distant fantômes sont des portes dérobées non gérées : correction par politique plus application technique — les postes non conformes n'obtiennent pas le VPN."
      },
      "79076253-1c5b-4c31-8d59-234869fa4015": {
        "a": "Encoder la réflexion en sortie et ajouter une Content-Security-Policy",
        "q": "Votre boîte de recherche reflète la requête dans la page sans encodage, et un lien piégé fait surgir une alerte dans les navigateurs des victimes. Correction la plus défendable ?",
        "wrong": [
          "Ajouter un CAPTCHA à la boîte de recherche pour que les attaques automatisées ne puissent pas soumettre de requêtes piégées au site",
          "Laisser ; cela ne montre qu'une alerte, conformément à la pratique courante, dans ce service",
          "Retirer la boîte de recherche"
        ],
        "x": "Le XSS reflété exige un clic de victime, mais les clics arrivent : encodez la sortie au puits et superposez CSP en défense en profondeur."
      },
      "801bb10f-663b-4eee-ab50-10b7be5aa2f4": {
        "a": "Imposer l'autorisation côté serveur à chaque accès d'objet",
        "q": "Changer /invoice?id=1042 en id=1043 montre la facture d'un autre client. Correction la plus défendable ?",
        "wrong": [
          "Passer à de longs identifiants de facture aléatoires pour que personne ne devine le numéro d'un autre client du système de facturation",
          "Cacher les identifiants de l'URL",
          "Laisser ; les clients ne devineront pas les identifiants, dans ce cas"
        ],
        "x": "L'IDOR est une autorisation manquante, pas une authentification : l'utilisateur est connecté, il regarde les données d'autrui. Chaque récupération d'objet doit vérifier la propriété."
      },
      "88bfd7b6-4924-4b02-a909-d127a8759407": {
        "a": "Raccrocher et rappeler la banque au numéro publié",
        "q": "Le PDG reçoit un appel du « service fraude de la banque » sur des « virements suspects », pressé d'approuver une « annulation » immédiatement. Politique la plus défendable ?",
        "wrong": [
          "Approuver, car l'appelant connaît les détails du compte et l'équipe fraude de la banque a habituellement raison sur ces alertes",
          "Demander d'abord le numéro d'employé de l'appelant",
          "Rappeler au numéro donné par l'appelant, dans une configuration typique"
        ],
        "x": "Whaling plus vishing fabriquent autorité et urgence. La défense est toujours la même : terminer le contact et le rétablir par un canal de confiance."
      },
      "a2a1878f-e95c-42fc-b860-87c382ea8d9a": {
        "a": "Limiter les demandes de réinitialisation, avertir les utilisateurs du motif, former le support qu'une inondation suivie d'appels « serviables » est une attaque coordonnée",
        "q": "Des attaquants commandent des réinitialisations de mot de passe pour des centaines d'utilisateurs à la fois, inondant boîtes et support — puis appellent en se faisant passer pour l'IT « aidant avec les e-mails de réinitialisation ». Réponse la plus défendable ?",
        "wrong": [
          "Traiter les inondations comme normales et réinitialiser le mot de passe de quiconque appelle le support technique de l'entreprise concernée, en suivant le processus habituel de l'équipe sans autre vérification préalable",
          "Aider chaque appelant mentionnant les e-mails de réinitialisation",
          "Désactiver les réinitialisations de mot de passe"
        ],
        "x": "L'inondation est la mise en place : utilisateurs débordés plus appelant « serviable » égale remise d'identifiants. Limitation plus conscience du motif casse le jeu."
      },
      "a77f61af-2f20-4ce8-a6ac-9a827cafc43b": {
        "a": "Exiger POST avec jetons anti-CSRF sur toutes les actions changeant l'état",
        "q": "Une action changeant l'état (changer l'e-mail) se fait par requête GET sans jeton. Un lien malveillant la déclenche pour les utilisateurs connectés. Correction la plus défendable ?",
        "wrong": [
          "Garder GET pour les petits changements mais journaliser chaque requête pour pouvoir inverser les changements si nécessaire ensuite",
          "Compter sur les utilisateurs pour ne pas cliquer de liens inconnus, selon la pratique courante",
          "Déconnecter les utilisateurs plus vite"
        ],
        "x": "Le CSRF chevauche le navigateur authentifié de la victime : correction par jetons sur chaque mutation plus discipline de méthode HTTP rendant GET sûr."
      },
      "aa67b18d-ae0a-4713-88a2-51ccf6233c25": {
        "a": "Ne jamais scanner de codes QR non sollicités pour payer : payer par le site officiel",
        "q": "Des contraventions paraissent sur les pare-brise avec un code QR pour « payer l'amende ». Le QR mène à une page de paiement installant aussi un profil malveillant. Conseil le plus défendable ?",
        "wrong": [
          "Le scanner mais vérifier que la page utilise HTTPS et montre un cadenas avant de payer l'amende indiquée sur le pare-brise",
          "Traiter les codes QR imprimés comme sûrs",
          "Payer en espèces à la personne à côté"
        ],
        "x": "Le quishing cache l'URL malveillante derrière des pixels : on ne survole pas un code QR. Les demandes de paiement QR non sollicitées se vérifient par les canaux officiels, jamais par scan."
      },
      "ad57182c-9344-419e-a31f-c2b608b4a450": {
        "a": "Renvoyer un « identifiants invalides » générique dans les deux cas, limitation de débit et détection d'anomalies sur le point de connexion, dans la mise en œuvre habituelle",
        "q": "Votre formulaire de connexion renvoie différemment « utilisateur introuvable » et « mauvais mot de passe », et des attaquants énumèrent les comptes valides. Correction la plus défendable ?",
        "wrong": [
          "Garder les messages détaillés pour l'utilisabilité, et verrouiller les comptes après cinq tentatives échouées de connexion au service, selon la procédure standard appliquée dans ce type de situation courante",
          "Ignorer ; l'énumération n'est pas un vrai risque",
          "Cacher l'URL de la page de connexion"
        ],
        "x": "Des messages d'erreur distincts sont un oracle d'énumération de comptes. Erreurs génériques plus limitation ferment la fuite d'information sans nuire aux vrais utilisateurs."
      },
      "d629cb56-dfeb-4eb9-9333-2124d67e4bf0": {
        "a": "Avertir l'entreprise, bloquer les domaines, rappeler que les transporteurs ne demandent jamais d'identifiants par SMS",
        "q": "Les employés reçoivent des SMS sur un « colis manqué » avec lien de suivi. Le lien mène à une page de récolte d'identifiants imitant le transporteur. Réponse la plus défendable ?",
        "wrong": [
          "Toucher le lien pour voir de quel colis il s'agit, sans saisir aucun mot de passe sur la page qui s'ouvrira ensuite dans le navigateur",
          "Ignorer en spam ordinaire",
          "Répondre STOP pour se désabonner"
        ],
        "x": "Le smishing exploite les événements routiniers. Réponse organisationnelle : avertissement diffusé plus blocage de domaines ; règle individuelle : les SMS de livraison n'ont jamais besoin de votre mot de passe."
      },
      "e559b941-3eaf-4539-9c2d-51c7e5c60f92": {
        "a": "Vérifier le nom du réseau auprès des organisateurs, VPN toujours, traiter tout portail captif demandant des identifiants d'entreprise comme hostile jusqu'à vérification",
        "q": "Les participants de votre conférence sectorielle trouvent la page de connexion Wi-Fi de l'événement remplacée par un faux convaincant récoltant les identifiants. Conseil au personnel le plus défendable ?",
        "wrong": [
          "Utiliser le Wi-Fi de l'événement normalement, les organisateurs vérifiant leurs réseaux, et ne saisir les identifiants que sur pages HTTPS à cadenas, en suivant le processus habituel de l'équipe sans autre vérification préalable",
          "Utiliser seulement les données cellulaires, jamais de Wi-Fi",
          "Se connecter comme tout le monde"
        ],
        "x": "Evil-twin et hameçonnage de portail prospèrent aux événements : correction par VPN par défaut plus règle permanente que les identifiants d'entreprise ne vont jamais dans des portails non vérifiés."
      },
      "e681753f-e72d-4817-b6ef-72ceee9ee6aa": {
        "a": "Arrêter de faire confiance à l'état côté client : sessions côté serveur avec cookie d'identifiant de session aléatoire",
        "q": "Votre application sérialise l'état de session dans un cookie signé mais non chiffré, et des attaquants altèrent les rôles. Correction la plus défendable ?",
        "wrong": [
          "Chiffrer le cookie en plus de le signer, pour que les attaquants ne puissent plus lire ni changer les valeurs de rôle stockées",
          "Signer le cookie avec une clé plus longue",
          "Ne rien faire ; les cookies signés sont inaltérables"
        ],
        "x": "L'état client signé laisse encore rejouer et sonder : correction par sessions côté serveur où le cookie n'est qu'un identifiant aléatoire."
      },
      "ff596a54-6574-448d-9b2f-6e6193710e65": {
        "a": "XSS stocké à impact de détournement de session : encoder la sortie, durcir les cookies, nettoyer les charges stockées",
        "q": "Un champ de ticket de support reflète la saisie d'un client dans les navigateurs des agents sans échappement, et le ticket d'un attaquant exécute un script dans la session d'un admin. Classification et correction les plus défendables ?",
        "wrong": [
          "Un bug d'affichage du visualiseur de tickets n'affectant que le formatage ; le corriger dans la prochaine version du produit logiciel",
          "Dire aux agents de ne pas ouvrir de nouveaux tickets",
          "Self-XSS n'affectant que l'attaquant"
        ],
        "x": "Le XSS stocké transforme votre application en livraison de l'attaquant : chaque visiteur est victime. Encodage de sortie plus cookies durcis confinent ; nettoyez ensuite les charges stockées."
      }
    },
    "summary": "Variantes d’hameçonnage, attaques sur les identifiants et exploitation Web sous forme de scénarios de type examen. (Domaine 2.0)",
    "title": "Scénarios d’ingénierie sociale et d’attaques applicatives"
  },
  "secplus-vuln-scenarios": {
    "cards": {
      "12783f9c-4e24-40d1-87af-a05a4b31051d": {
        "a": "Mettre à niveau la chaîne de dépendances immédiatement et ajouter SCA en CI pour que les bibliothèques vulnérables ne fusionnent pas",
        "q": "Une analyse de composition logicielle trouve une CVE critique dans une bibliothèque de journalisation enfouie à trois dépendances de votre application phare. Réponse la plus défendable ?",
        "wrong": [
          "Traiter cela comme le problème du mainteneur de la bibliothèque, à trois dépendances de profondeur et hors de votre code propre, puis documenter la décision dans le ticket de suivi de l'équipe concernée",
          "Attendre le prochain cycle de version",
          "Retirer toute journalisation de l'application"
        ],
        "x": "Votre application hérite des vulnérabilités de ses dépendances : correction par mise à niveau maintenant plus analyse de composition automatisée dans le pipeline."
      },
      "2edc29f4-fc1e-4cfb-bb05-fdd68886230d": {
        "a": "Analyser en fenêtres de maintenance à intensité limitée, plus analyse par agent pour les hôtes fragiles",
        "q": "Les analyses de vulnérabilités plantent sans cesse le système de commandes legacy aux heures de bureau. Posture d'analyse la plus défendable ?",
        "wrong": [
          "Exempter le système de commandes legacy de l'analyse et l'enregistrer comme risque accepté par l'entreprise de façon permanente",
          "L'analyser plus agressivement",
          "Arrêter complètement de l'analyser"
        ],
        "x": "Une analyse perturbatrice se saute, et les actifs sautés restent vulnérables : correction par méthodes plus douces et meilleures fenêtres, pas des exemptions."
      },
      "3217bb72-347e-4fae-9014-0c2ac1ba35c2": {
        "a": "Changer tous les défauts par gestion centralisée, analyser les restants, ajouter les contrôles d'identifiants par défaut au provisionnement, dans ce déploiement",
        "q": "Un test d'intrusion trouve des identifiants par défaut sur 200 imprimantes et caméras. Correction de programme la plus défendable ?",
        "wrong": [
          "Changer les identifiants des appareils utilisés par les testeurs, et leur demander de retester seulement ces appareils-là précisément, et en informer les parties prenantes lors de la prochaine réunion de suivi",
          "Ignorer ; imprimantes et caméras sont à faible risque",
          "Arrêter de laisser les testeurs tester l'IoT"
        ],
        "x": "Un constat d'identifiants par défaut n'est jamais unique : correction dans tout le parc plus contrôle de provisionnement pour empêcher la récidive."
      },
      "4eec2b48-d6a5-4872-a7c2-2e057dafd36d": {
        "a": "Désactiver protocoles et chiffrements faibles, tester la compatibilité client par étapes, surveiller la casse",
        "q": "Un serveur négocie 3DES et TLS 1.0 avec les clients. Correction la plus défendable ?",
        "wrong": [
          "Passer le serveur à TLS 1.1 avec chiffrements forts, ce qui retire l'exposition 3DES et TLS 1.0 des clients connectés au serveur",
          "Laisser ; les chiffrements faibles vont bien en interne",
          "Supposer que les clients s'adapteront en silence"
        ],
        "x": "La négociation de protocole laisse les attaquants choisir l'option la plus faible : correction en retirant les options faibles côté serveur, déploiement par étapes pour les clients legacy."
      },
      "549b4662-6d10-463d-b5d0-ea597b7e4eb7": {
        "a": "Le programme optimise les gains faciles : suivre le vieillissement et des métriques pondérées par exposition",
        "q": "Le délai moyen de remédiation des critiques est passé de 9 à 41 jours en deux trimestres, pendant que les comptes de tickets fermés ont l'air excellents. Lecture la plus défendable ?",
        "wrong": [
          "Le programme s'améliore, le compte de tickets fermés étant la meilleure mesure du travail de remédiation des équipes concernées",
          "Les métriques ne comptent pas",
          "L'équipe de remédiation est trop lente et doit être remplacée"
        ],
        "x": "Quand le MTTR grimpe pendant que les fermetures ont l'air bonnes, l'équipe ferme les constats faciles. La direction a besoin de vieillissement et métriques pondérées par exposition, pas de comptes."
      },
      "5eee3dd8-d837-4d89-9695-82ec9faa3f54": {
        "a": "Faire tourner les identifiants immédiatement, limiter les nouveaux au moindre privilège, auditer l'usage, déplacer les secrets en coffre avec analyse CI anti-récidive",
        "q": "Une analyse trouve des identifiants de base de données codés en dur dans une application mobile livrée à 50 000 utilisateurs. Réponse la plus défendable ?",
        "wrong": [
          "Faire tourner les identifiants avec la prochaine version de l'application, pour que les utilisateurs reçoivent correction et nouveaux identifiants ensemble, selon la procédure standard appliquée dans ce type de situation courante",
          "Accepter qu'il soit trop tard une fois l'application livrée",
          "Supposer que personne ne décompilera l'application"
        ],
        "x": "Les secrets livrés sont publics : rotation d'abord, mais la fenêtre exige un audit d'usage, et la prévention empêche les secrets de se compiler dans l'application."
      },
      "6db07baa-bbe1-42fd-9786-41798357e3c0": {
        "a": "Acceptation formelle du risque avec expiration de 30 jours et surveillance compensatoire",
        "q": "Un constat critique touche un système décommissionné dans 30 jours ; correction à 80 k$ et panne de week-end. Décision la plus défendable ?",
        "wrong": [
          "Dépenser les 80 k$ et prendre la panne de week-end, car un constat critique doit toujours être corrigé sans aucune exception",
          "Ignorer en silence jusqu'au décommissionnement",
          "Traiter le décommissionnement en exemption automatique, pour la plupart des charges de travail, dans l'ensemble"
        ],
        "x": "L'acceptation du risque est une décision avec paperasse et expiration, pas un haussement d'épaules. Le décommissionnement à date est la remédiation ; l'acceptation couvre l'écart."
      },
      "75de101a-9c26-4894-bf07-aeb9ed8afb0f": {
        "a": "Comparaison à temps constant et traitement de réponse uniforme pour noms valides et invalides",
        "q": "Votre API de connexion répond 2 ms plus vite pour les noms valides que les invalides, et des attaquants la chronomètrent. Correction la plus défendable ?",
        "wrong": [
          "Ajouter un délai aléatoire jusqu'à 50 ms à chaque réponse pour que la différence de 2 ms se perde dans le bruit du réseau",
          "Ignorer ; 2 ms ne se mesurent pas sur Internet",
          "Traiter en canal auxiliaire théorique"
        ],
        "x": "Les différences de timing sont de l'information : correction en rendant les deux chemins de code aussi coûteux, plus erreurs génériques et limitation habituelles."
      },
      "78e293ac-6911-4b33-aff9-695696437cb6": {
        "a": "Corriger la plateforme de sauvegarde d'abord, puis prouver l'intégrité des sauvegardes en restaurant",
        "q": "Une vulnérabilité est trouvée dans le logiciel de sauvegarde lui-même, avec accès admin à chaque tâche de sauvegarde. Réponse la plus défendable ?",
        "wrong": [
          "Traiter en basse priorité, les sauvegardes étant séparées de la production et non exposées à Internet depuis l'extérieur du réseau",
          "Laisser au fournisseur de sauvegarde",
          "Air-gapper le logiciel de sauvegarde"
        ],
        "x": "L'infrastructure de sauvegarde est le joyau de la couronne : une faille là menace la reprise elle-même. Corrigez-la, prouvez ensuite la fiabilité des sauvegardes en restaurant."
      },
      "994a9ede-5ca2-41f3-a0d5-77b3ed8cf708": {
        "a": "L'isoler sur un segment clinique dédié, trafic requis seulement, surveiller le segment, documenter l'exception avec date de revue",
        "q": "Un poste adjacent à l'IRM tourne sous Windows 7, non corrigeable, sur le réseau clinique. Posture la plus défendable ?",
        "wrong": [
          "Le passer à Windows 11 quand même et demander au fournisseur d'IRM de supporter le nouvel OS après la mise à niveau complète, en suivant le processus habituel de l'équipe sans autre vérification préalable",
          "L'air-gapper et déplacer les fichiers par USB pour toujours",
          "Compter sur le pare-feu périmétrique"
        ],
        "x": "Les systèmes médicaux non corrigeables reçoivent le traitement standard : microsegmentation, trafic en liste blanche, surveillance et exception de risque datée — pas l'espoir."
      },
      "9b3008b9-87e2-4617-a474-7fb0871eff9f": {
        "a": "Faux positif de données d'analyse périmées ou détection de version : vérifier, puis corriger l'analyse",
        "q": "L'analyse signale « correctif critique manquant » sur des serveurs corrigés le mois dernier. Les contrôles ponctuels montrent les correctifs installés. Conclusion la plus défendable ?",
        "wrong": [
          "Les correctifs ont échoué en silence au redémarrage, chaque serveur signalé doit donc être recorrigé cette semaine sans exception aucune",
          "Tout recorriger par sécurité",
          "Le scanner a raison et les contrôles ponctuels tort"
        ],
        "x": "Les analyses mentent de façons prévisibles : modules périmés et contrôles de bannières signalent des systèmes corrigés. Vérifiez le constat avant de refaire le travail."
      },
      "9e3756b0-9f60-4ec6-9db4-21862729ef1a": {
        "a": "Résultats invalides : corriger le compte de service, réanalyser, alerter sur les échecs d'authentification d'analyse",
        "q": "L'analyse du mois montre moitié moins de constats que d'habitude. Le mot de passe du compte de service d'analyse a expiré en pleine analyse. Conclusion la plus défendable ?",
        "wrong": [
          "Le réseau est plus sûr ce mois-ci, car moitié des constats habituels ont été corrigés par les équipes responsables des systèmes",
          "Célébrer le compte plus bas",
          "Les identifiants ne comptent pas pour les analyses"
        ],
        "x": "Une analyse qui se dégrade en silence en non authentifiée est pire qu'aucune analyse : elle rapporte une confiance qu'elle n'a pas. La santé des identifiants fait partie de l'intégrité d'analyse."
      },
      "9efec776-4a42-4081-82e5-095b3bce489e": {
        "a": "Supprimer l'enregistrement DNS pendant immédiatement et auditer tout le DNS pour références cloud mortes",
        "q": "Un enregistrement DNS pointe vers un bucket cloud supprimé l'an dernier. Un chercheur le réclame et sert votre page d'hameçonnage de marque. Correction la plus défendable ?",
        "wrong": [
          "Demander au chercheur de rendre le nom du bucket, et laisser l'enregistrement DNS en place pour quand il servira à nouveau plus tard",
          "Traiter le chercheur en attaquant",
          "Laisser ; personne ne tape les sous-domaines"
        ],
        "x": "La prise de sous-domaine n'exige qu'un enregistrement pendant : correction par hygiène DNS — retirer les références mortes, auditer continuellement contre les ressources vivantes."
      },
      "a0d5c33e-e3c1-4d00-8164-80d92da32929": {
        "a": "Jetons cryptographiquement aléatoires, à usage unique et expirants, générés côté serveur",
        "q": "Un chercheur signale que vos jetons de réinitialisation sont prévisibles : deux demandes révèlent le motif. Correction la plus défendable ?",
        "wrong": [
          "Garder le motif de jeton mais allonger chaque jeton, pour que la séquence prenne plus longtemps à déduire pour un attaquant",
          "Ajouter une limitation de débit et fermer le rapport, dans la plupart des déploiements réels, dans ce scénario",
          "Demander au chercheur d'arrêter de tester le flux"
        ],
        "x": "La prévisibilité des jetons est un défaut de conception, pas un bug : aléatoire plus usage unique plus expiration, générés là où l'attaquant ne peut pas observer l'algorithme."
      },
      "b1b4973d-95a0-4216-b1bc-e293bf074c33": {
        "a": "Mesure compensatoire documentée : isoler le terminal sur son segment, surveiller tout son trafic, restreindre au processeur de paiement",
        "q": "Un terminal de paiement legacy exige TLS 1.0, interdit par PCI. Le remplacer prend neuf mois. Posture intérimaire la plus défendable ?",
        "wrong": [
          "Accepter TLS 1.0 sur le terminal neuf mois, puisque le processeur de paiement le supporte encore pour ses clients marchands actuels, selon la procédure standard appliquée dans ce type de situation courante",
          "Désactiver le terminal aujourd'hui, paiements manuels",
          "Le laisser hors du périmètre donné à l'auditeur"
        ],
        "x": "Quand la norme ne peut pas encore être atteinte, mesures compensatoires plus échéance sont la voie défendable. « On corrigera un jour » n'est pas un contrôle."
      },
      "bf41aa50-7827-461e-bab1-cd08fd417976": {
        "a": "Le rendre privé immédiatement, déterminer exactement ce qui a été accédé depuis les journaux, déclencher la notification de violation avec le juridique",
        "q": "Un outil CSPM signale un bucket de stockage public contenant des exports clients. Les journaux d'accès montrent des GET anonymes depuis trois semaines. Réponse la plus défendable ?",
        "wrong": [
          "Le rendre privé et fermer le constat, rien ne prouvant que les téléchargements étaient malveillants ou non autorisés par les clients, et en informer les parties prenantes lors de la prochaine réunion de suivi",
          "Supposer les journaux d'accès faux",
          "Le laisser public, les exports étant faits pour être partagés"
        ],
        "x": "Un bucket public est un constat ; des téléchargements anonymes en font une violation. Remédiation instantanée, mais les journaux décident si les devoirs de notification se déclenchent."
      },
      "c03d2e22-b2b9-44bf-b4ae-ba6ff00be524": {
        "a": "Corriger la configuration du proxy, auditer les journaux d'accès pour ce qui a été lu, remercier et créditer le chercheur",
        "q": "Un chercheur externe signale lire votre wiki interne via un proxy inverse mal configuré. Réponse la plus défendable ?",
        "wrong": [
          "Bloquer l'IP du chercheur, corriger le proxy et envoyer un avis juridique sur l'accès non autorisé au wiki interne de l'entreprise",
          "Supposer que le wiki ne contient rien de sensible",
          "Supposer que le proxy ne peut pas être mal configuré"
        ],
        "x": "Traitez les constats de rapporteurs en renseignement d'incident : remédiez, délimitez par les journaux, gardez la relation — les réponses hostiles aux aides terminent l'aide."
      },
      "c26723ec-eb24-4d85-8b1d-297fd5b3061a": {
        "a": "Accuser réception promptement, valider, corriger dans la fenêtre, créditer le chercheur, publier une divulgation coordonnée",
        "q": "Un chercheur envoie un rapport détaillé de vulnérabilité avec échéance de divulgation de 90 jours. Processus le plus défendable ?",
        "wrong": [
          "Ignorer jusqu'à relance du chercheur, beaucoup de rapports détaillés s'avérant être des arnaques destinées aux entreprises ciblées",
          "Envoyer au chercheur un avertissement juridique",
          "Corriger en silence et nier le rapport"
        ],
        "x": "La divulgation coordonnée est un contrat : les chercheurs de bonne foi reçoivent validation, calendrier de correction et crédit. Les ignorer transforme des alliés en divulgation complète."
      },
      "c56dc275-c902-43f9-abbd-77e4c70e2106": {
        "a": "Shadow IT et actifs inconnus : les confiner, identifier les propriétaires, réconcilier avec l'inventaire",
        "q": "Une analyse réseau découvre 60 appareils inconnus : caméras, imprimante 3D, plusieurs VM « test ». Conclusion la plus défendable ?",
        "wrong": [
          "Les appareils inconnus sont probablement du matériel de test inoffensif, ils peuvent attendre le prochain inventaire complet du parc",
          "Analyser les appareils inconnus plus agressivement",
          "Ignorer tout ce qui n'a pas de propriétaire"
        ],
        "x": "On ne protège pas ce qu'on ne connaît pas : la découverte doit être continue et réconciliée. Les appareils inconnus se confinent d'abord, s'identifient ensuite."
      },
      "cc073beb-6601-4c73-821e-97e9f224aa05": {
        "a": "Changement d'urgence maintenant : KEV plus exploitation active plus exposition Internet, l'urgence de manuel",
        "q": "Votre concentrateur VPN a une vulnérabilité du catalogue KEV en exploitation active, et le correctif exige une fenêtre de maintenance. Décision la plus défendable ?",
        "wrong": [
          "Planifier à la fenêtre de maintenance du mois prochain, le contrôle des changements exigeant une fenêtre planifiée pour le VPN",
          "Supposer que le VPN va probablement bien",
          "Bloquer les changements d'urgence par politique"
        ],
        "x": "KEV et exploité dans la nature effondrent le débat de gestion des changements : c'est pour cela que les fenêtres d'urgence existent."
      },
      "d5c54089-8ae7-4cc6-8f55-a9d1190dee02": {
        "a": "Appliquer les mesures compensatoires maintenant : restreindre l'accès de gestion, atténuations du fournisseur, surveiller l'exploitation",
        "q": "Un zero-day est annoncé pour votre modèle exact de pare-feu, exploitation active, aucun correctif encore. Posture immédiate la plus défendable ?",
        "wrong": [
          "Attendre le correctif du fournisseur et surveiller les journaux du pare-feu, aucune autre action n'étant possible jusqu'à sa sortie, puis documenter la décision dans le ticket de suivi de l'équipe concernée",
          "Déconnecter le pare-feu jusqu'à sortie du correctif",
          "Traiter cela en battage jusqu'à l'apparition d'un correctif"
        ],
        "x": "Les zero-days inversent l'ordre : sans correctif, réduction d'exposition et détection deviennent le correctif. Attendre le fournisseur sans protection n'est pas une stratégie."
      },
      "d60160b5-961f-4469-9c47-7e95a677e95e": {
        "a": "Passer à une image de base minimale, reconstruire régulièrement, analyser en CI",
        "q": "Une analyse d'image de conteneur rapporte 300 vulnérabilités dans la couche OS de base. Correction de construction la plus défendable ?",
        "wrong": [
          "Livrer : 300 constats d'image de base sont normaux, et l'isolation des conteneurs signifie qu'ils ne peuvent pas être exploités",
          "Corriger chacun des 300 constats à la main, dans le cadre de l'exploitation quotidienne, dans ce cadre",
          "Exempter les conteneurs de l'analyse"
        ],
        "x": "Les images de base grasses importent des centaines de vulnérabilités non pertinentes : bases minimales plus reconstructions automatisées réduisent l'analyse à ce qui compte."
      },
      "dd696195-10de-4156-96a4-855a90fed422": {
        "a": "Probables faux positifs de détection par bannières : confirmer par analyse authentifiée",
        "q": "Une analyse non authentifiée rapporte 4 000 constats « critiques », surtout des bannières de version sur un parc Linux durci entièrement corrigé. Interprétation la plus défendable ?",
        "wrong": [
          "Les 4 000 sont de vraies vulnérabilités, car une analyse non authentifiée voit exactement ce qu'un attaquant verrait depuis l'extérieur",
          "Tout corriger immédiatement",
          "Remplacer le scanner par un autre produit"
        ],
        "x": "Les analyses non authentifiées devinent depuis les bannières ; les authentifiées vérifient depuis le gestionnaire de paquets. Traiter les correspondances de bannières en constats brûle le trimestre sur des fantômes."
      },
      "df36da70-2ef9-46a6-a543-a3c869f2876e": {
        "a": "Dédupliquer au premier rapporteur, payer selon la politique, corriger une fois, ajouter le motif à vos tests de sécurité",
        "q": "Votre bug bounty reçoit le même rapport XSS de cinq chercheurs en une semaine. Réponse de programme la plus défendable ?",
        "wrong": [
          "Payer les cinq chercheurs la prime complète, chacun ayant trouvé la faille indépendamment et méritant la récompense promise au programme",
          "Fermer les cinq en doublons sans revue",
          "Terminer le programme de primes"
        ],
        "x": "Des rapports dupliqués signifient que la classe de faille est répandue ou que vos tests l'ont manquée : payez équitablement, corrigez l'instance, chassez le motif."
      },
      "ea596526-a1ae-409e-9677-ee20cdb58be5": {
        "a": "Corriger le VPN : CVSS mesure la gravité, le risque votre exposition — exploitabilité plus joignabilité priment sur le chiffre",
        "q": "Une vulnérabilité CVSS 9,8 sur une machine de labo isolée sans route vers la production ; une CVSS 7,5 sur le VPN exposé à Internet. Une fenêtre d'urgence. Choix le plus défendable ?",
        "wrong": [
          "Corriger la machine de labo, car un CVSS 9,8 est toujours prioritaire quel que soit le réseau où elle se trouve actuellement, en suivant le processus habituel de l'équipe sans autre vérification préalable",
          "Ne corriger ni l'un ni l'autre dans cette fenêtre",
          "Partager la fenêtre entre les deux systèmes"
        ],
        "x": "Le chiffre décrit la faille ; votre réseau décrit le danger. Un 7,5 exposé avec exploit public bat un 9,8 injoignable à chaque fois."
      }
    },
    "summary": "Interprétation des analyses, failles zero-day et mesures compensatoires sous forme de scénarios de type examen. (Domaine 2.0)",
    "title": "Scénarios de réponse aux vulnérabilités et d’atténuation"
  },
  "secplus-cloud-scenarios": {
    "cards": {
      "14798aa4-4cce-4a6a-80c5-abe9356cdfa6": {
        "a": "Déprovisionner immédiatement et instituer des revues d'accès trimestrielles avec déprovisionnement automatisé sur événements RH",
        "q": "Des utilisateurs IAM de trois ans avec accès console et aucun MFA appartiennent à des gens partis. Correction de programme la plus défendable ?",
        "wrong": [
          "Désactiver l'accès console des anciens utilisateurs mais garder leurs clés d'accès au cas où l'automatisation en dépendrait encore",
          "Les laisser au cas où les gens reviennent",
          "Traiter les comptes dormants comme inoffensifs"
        ],
        "x": "Les comptes orphelins sont des invitations permanentes : correction par automatisation arrivée-mobilité-départ pour que l'accès meure avec l'emploi."
      },
      "368d2e35-dc0f-4791-b6be-982153df2a74": {
        "a": "Le réactiver partout immédiatement — la journalisation d'audit n'est pas une ligne optionnelle",
        "q": "CloudTrail est désactivé dans deux régions « pour économiser le stockage ». Réponse la plus défendable ?",
        "wrong": [
          "Laisser, les attaquants ciblant surtout la région principale où tournent toutes les charges de production de l'entreprise concernée",
          "Traiter les coûts de stockage en compromis équitable",
          "L'activer seulement après un incident"
        ],
        "x": "Les régions sans pistes sont celles que les attaquants trouveront. La journalisation est le contrôle le moins cher du bâtiment ; la couper n'est pas une économie."
      },
      "395c65a6-6b8c-479e-a76f-bef237ba2544": {
        "a": "Restreindre le bucket en privé immédiatement, délimiter exactement ce qui a été accédé depuis les journaux, déclencher la notification de violation avec le juridique si des données clients sont impliquées",
        "q": "Un admin junior rend un bucket S3 public « temporairement » pour partager un build, et les journaux montrent des GET anonymes pendant trois jours avant qu'on le remarque. Réponse la plus défendable ?",
        "wrong": [
          "Le rendre privé et fermer le ticket, trois jours étant une courte fenêtre et le build n'étant pas sensible pour l'entreprise concernée, puis documenter la décision dans le ticket de suivi de l'équipe concernée",
          "Traiter les buckets publics en façon normale de partager des builds",
          "Sanctionner l'admin junior et passer à autre chose"
        ],
        "x": "Un bucket public est un constat ; des téléchargements anonymes en font une violation. Remédiation instantanée, mais les journaux décident si les devoirs de notification se déclenchent."
      },
      "39b61d35-ef48-4bab-af62-d93a78d028f9": {
        "a": "Migrer les charges dans l'organisation avec SSO, SCP et journalisation, corriger le goulot d'achat",
        "q": "Un développeur fait tourner des charges d'entreprise dans un compte AWS personnel « parce que les achats sont lents ». Aucun CloudTrail, aucun SSO. Geste le plus défendable ?",
        "wrong": [
          "L'approuver en pilote et le laisser tourner dans le compte personnel jusqu'à ce que les achats rattrapent le retard accumulé",
          "Traiter cela comme le problème personnel du développeur",
          "Bloquer sa carte d'entreprise"
        ],
        "x": "Le cloud fantôme n'a ni journalisation, ni garde-fous, ni déprovisionnement — le travail hors frontière de l'organisation est invisible pour la sécurité."
      },
      "3eaea96f-4c46-4cfa-acb4-44853c000ed4": {
        "a": "Migrer les données vers une région UE et documenter le contrôle de résidence",
        "q": "Des clients UE apprennent que leurs données vivent dans une région US, les contrats promettant la résidence UE. Réponse la plus défendable ?",
        "wrong": [
          "Garder les données en région US mais les chiffrer, le chiffrement rendant leur emplacement physique sans importance pour les clients",
          "Expliquer que le cloud est global",
          "Demander aux clients de ne pas s'inquiéter, pour la plupart des charges de production, au quotidien"
        ],
        "x": "La résidence des données est décidée par contrats et régulateurs, pas la latence. Quand le contrat dit UE, le choix de région est de la conformité, pas de la commodité."
      },
      "4602c21b-4d74-4dc8-8ac2-77092fa7b4d8": {
        "a": "Identifiants par client avec portées, rotation et limitation de débit par clé",
        "q": "La passerelle API frontale de 200 microservices utilise une seule clé API partagée. Changement le plus défendable ?",
        "wrong": [
          "Garder la clé partagée mais la faire tourner chaque année et la limiter aux plages IP internes de l'organisation qui l'utilise",
          "Aucune clé pour les API internes",
          "Garder une clé partagée pour la simplicité, conformément à la pratique courante, dans cette conception"
        ],
        "x": "Une clé partagée signifie qu'une fuite révoque tout le monde ou personne : des clés par client rendent la compromission survivable."
      },
      "50636ca2-4dae-4fb3-860e-64afdbe84e6f": {
        "a": "La remplacer par un rôle IAM attaché à l'instance",
        "q": "Une application de production s'authentifie à AWS avec une clé d'accès statique cuite dans l'AMI, vieille de deux ans. Correction la plus défendable ?",
        "wrong": [
          "Faire tourner la clé statique chaque année et la stocker en variable d'environnement plutôt que dans l'AMI de l'instance concernée",
          "Laisser, les AMI privées étant sûres, dans la mise en œuvre habituelle",
          "Déplacer la clé dans le fichier de configuration, en bref"
        ],
        "x": "Les clés statiques sont des identifiants permanents qui n'expirent jamais seuls : les rôles de calcul donnent le même accès sans secret à voler, rotation automatique."
      },
      "583eeaad-93f0-47a0-8d5a-7c7f84b06e2a": {
        "a": "Le remplacer par un rôle limité à l'espace de noms, accordant seulement les verbes dont le pipeline a besoin",
        "q": "Le système CI déploie sur Kubernetes avec un compte de service cluster-admin. Changement le plus défendable ?",
        "wrong": [
          "Garder cluster-admin mais faire tourner le jeton du compte de service chaque mois et alerter sur l'usage inhabituel constaté",
          "Garder ; la CI a besoin d'admin pour fonctionner",
          "Traiter les comptes de service comme intouchables"
        ],
        "x": "L'automatisation cluster-admin est un privilège permanent qui ne dort jamais : un jeton de pipeline compromis devient une prise de cluster. Limitez le rôle au travail."
      },
      "87dc745d-7f0a-42f8-bbdf-f3136a93d5ca": {
        "a": "Isoler l'instance, la préserver pour la forensique, faire tourner les identifiants qu'elle pouvait atteindre",
        "q": "Un cryptomineur est trouvé sur une VM de production, facture en hausse de 40 %. Première action la plus défendable ?",
        "wrong": [
          "Terminer l'instance immédiatement pour arrêter le coût, et ouvrir un ticket pour vérifier les autres instances du compte cloud",
          "Traiter cela en problème de coût seulement",
          "Augmenter le budget et payer la facture"
        ],
        "x": "Miner est un symptôme de compromission, pas un problème de facturation : l'instance est une preuve, et les clés de l'attaquant restent valides jusqu'à rotation."
      },
      "9561f7c1-0150-4f71-b31a-71659654a49a": {
        "a": "Limiter la politique de confiance au compte et rôle précis, exiger un identifiant externe pour l'accès tiers",
        "q": "Un rôle inter-comptes fait confiance à « * » comme principal pour « flexibilité ». Correction la plus défendable ?",
        "wrong": [
          "Garder le joker mais ajouter une condition exigeant MFA, pour que seuls les appelants authentifiés puissent assumer le rôle visé",
          "Supposer que le joker ne couvre que vos comptes",
          "Traiter les politiques de confiance en consultatives"
        ],
        "x": "Un principal joker est une porte ouverte avec paillasson : les politiques de confiance doivent nommer exactement qui peut assumer le rôle, et les identifiants externes arrêtent le confused deputy."
      },
      "97bd4f47-511a-4e94-b512-768856c69658": {
        "a": "Imposer IMDSv2, qui exige un jeton de session, et corriger le SSRF",
        "q": "Un test d'intrusion montre l'application Web vulnérable au SSRF, et le service de métadonnées cloud tourne encore en mode IMDSv1. Correction la plus défendable ?",
        "wrong": [
          "Bloquer 169.254.169.254 dans le code applicatif seulement, et garder IMDSv1 pour compatibilité avec les anciens outils du parc",
          "Garder IMDSv1 derrière le pare-feu, conformément à la pratique courante, dans ce déploiement",
          "Traiter le SSRF en gravité faible"
        ],
        "x": "Le SSRF vers 169.254.169.254 est le vol classique d'identifiants cloud : IMDSv2 casse le vol en une requête en exigeant d'abord un PUT pour le jeton."
      },
      "9c0b43a3-e673-4814-80be-7eb0c3d9be5e": {
        "a": "Reconstruire avec groupes de sécurité et sous-réseaux par niveaux pour Web, application et données",
        "q": "La migration lift-and-shift a gardé les règles de pare-feu plates sur site « pour compatibilité ». Refonte la plus défendable ?",
        "wrong": [
          "Garder les règles plates pour compatibilité et ajouter un pare-feu cloud devant tout l'environnement migré dans le cloud public",
          "Compter sur le fournisseur pour segmenter",
          "Garder le réseau plat pour la vitesse"
        ],
        "x": "Le lift-and-shift transporte les anciennes faiblesses : la compatibilité avec une mauvaise conception n'est pas une raison de la garder. Segmentez dans les primitives du cloud."
      },
      "a4e46fa5-ce5a-4056-b411-e6ea414d5ec1": {
        "a": "Reconstruire le pipeline : base minimale durcie, reconstructions mensuelles, analyse avant déploiement, dans ce contexte",
        "q": "Le pipeline d'image dorée est cassé depuis deux ans, chaque nouvelle VM part d'une base 2023 et se corrige au démarrage. Correction la plus défendable ?",
        "wrong": [
          "Continuer à corriger au démarrage, l'état final étant le même qu'une image fraîche et évitant le travail de pipeline à faire",
          "Abandonner les images dorées comme périmées",
          "Garder la base 2023"
        ],
        "x": "Les images pourrissent : chaque correction manuelle au démarrage est un flocon non testé et non audité. Construisez une fois, analysez, déployez partout."
      },
      "b4f0a494-5ef1-4ad9-81e6-2cf84d834306": {
        "a": "Agréger en un inventaire avec étiquetage cohérent via CSPM ou CMDB",
        "q": "L'entreprise tourne AWS, Azure et GCP, et personne ne peut lister tous les actifs de production en un endroit. Première étape la plus défendable ?",
        "wrong": [
          "Laisser chaque équipe cloud garder sa liste d'actifs, et fusionner les trois listes en tableur chaque trimestre de l'année en cours",
          "Compter sur les factures cloud pour montrer les actifs, dans la configuration habituelle",
          "Traiter la visibilité en agréable à avoir"
        ],
        "x": "Le multi-cloud sans vue d'actifs unique, ce sont trois angles morts. Normes d'étiquetage plus agrégation transforment l'étalement en inventaire."
      },
      "bb3fe637-0d65-469c-9cf2-32f1fa22d246": {
        "a": "Un compte de sauvegarde séparé avec immuabilité Object Lock",
        "q": "Les sauvegardes cloud vivent dans le même compte que la production, et un rançongiciel vient de chiffrer les deux. Refonte la plus défendable ?",
        "wrong": [
          "Sauvegarder chaque heure dans le même compte pour qu'une copie récente soit toujours disponible après une attaque de rançongiciel",
          "Garder les sauvegardes même compte pour la simplicité, dans ce contexte",
          "Chiffrer les sauvegardes avec une clé plus forte, dans des circonstances ordinaires"
        ],
        "x": "Une sauvegarde qu'un attaquant peut supprimer est une copie, pas un plan de reprise. Immuabilité plus compte séparé mettent la reprise hors du rayon d'impact."
      },
      "c1415314-2756-4e4c-b900-63d9dc91df7c": {
        "a": "Séparer les comptes sous l'organisation avec garde-fous SCP",
        "q": "Développement, staging et production vivent dans un seul compte AWS pour « garder la facturation simple ». Changement le plus défendable ?",
        "wrong": [
          "Garder un compte mais séparer les environnements par étiquettes et conditions IAM sur chaque ressource de l'organisation entière",
          "Garder un compte pour la simplicité",
          "Accepter le risque pour une facturation plus simple, en réalité"
        ],
        "x": "Un compte signifie un domaine de défaillance : une erreur de développement peut supprimer la production, et on ne sait pas qui dépense quoi. Les comptes sont l'isolation la moins chère du cloud."
      },
      "c23a709d-149f-4995-b2bf-135d63778e74": {
        "a": "Limiter le rôle exactement aux API que la fonction appelle, par fonction, sans jokers",
        "q": "Une fonction serverless traite des paiements avec un rôle IAM AdministratorAccess « parce que l'exemple de la documentation le faisait ». Correction la plus défendable ?",
        "wrong": [
          "Garder l'admin, les fonctions serverless étant de courte durée et un attaquant ne pouvant pas y garder de point d'appui durable",
          "Laisser ; les fonctions sont trop petites pour être attaquées, dans la plupart des environnements, par ce moyen",
          "Ajouter plus de permissions par sécurité"
        ],
        "x": "Du code éphémère avec privilège admin permanent est le pire des deux mondes : petit rayon d'impact seulement si le rôle est petit. Limitez-le aux appels réels."
      },
      "c3dd3780-cc08-4ee3-a25e-b63dd2dc14ce": {
        "a": "Au minimum multi-AZ pour la résilience, plan inter-régions testé seulement si RTO/RPO justifient le coût",
        "q": "Toute la plateforme tourne dans une région ; le plan de reprise dit « on verra ». Architecture la plus défendable ?",
        "wrong": [
          "Garder une région, les grands fournisseurs cloud étant conçus pour ne jamais perdre une région entière de leur infrastructure",
          "Laisser les plans de reprise aux banques",
          "Traiter le multi-régions en dépense gaspillée"
        ],
        "x": "Le choix de région est une décision métier exprimée en RTO/RPO : multi-AZ survit à la perte de centre de données, inter-régions à la perte régionale, et les deux exigent des tests."
      },
      "c518cb84-e0ba-44f9-a021-5edc9330e59e": {
        "a": "Vos utilisateurs, contrôles d'accès, classification des données, réglages de partage et votre propre réponse aux incidents",
        "q": "Un fournisseur SaaS dont vous dépendez annonce une violation exposant des données clients que vous stockez chez lui. Que reste VOTRE responsabilité ?",
        "wrong": [
          "Rien, car la violation du fournisseur est sa responsabilité selon le modèle de responsabilité partagée du cloud public moderne",
          "Migrer vers un nouveau fournisseur immédiatement",
          "Poursuivre le fournisseur"
        ],
        "x": "La responsabilité partagée ne finit pas à la notification du fournisseur : votre moitié du modèle reste vôtre. Revoyez votre côté, faites tourner les clés, auditez le partage."
      },
      "c64ba80d-555a-4f54-964c-5167c9508c39": {
        "a": "Trier avant de toucher quoi que ce soit : classifier par exposition, resserrer les règles nécessaires, retirer le reste",
        "q": "Une analyse CSPM signale 300 groupes de sécurité ouverts à 0.0.0.0/0 sur 12 comptes. Les équipes applicatives disent « certains sont nécessaires ». Approche la plus défendable ?",
        "wrong": [
          "Supprimer les 300 règles à la fois et laisser les équipes applicatives ouvrir des tickets pour ce qui casse ensuite en production réelle",
          "Les laisser jusqu'à ce que quelque chose de mal arrive",
          "Ouvrir un ticket par règle et attendre"
        ],
        "x": "Supprimer aveuglément 300 règles est une panne ; les ignorer est une exposition. La voie défendable : classifier, resserrer, contrôler."
      },
      "ca17341c-5f21-45bc-8417-b2b9d2319303": {
        "a": "Exiger des images signées et imposer une politique d'admission pour que seules les images signées tournent en production",
        "q": "Le registre de conteneurs permet de pousser des images non signées, et la production déploie ce qui est étiqueté latest. Contrôle le plus défendable ?",
        "wrong": [
          "Épingler la production à des étiquettes de version précises plutôt que latest, et faire confiance à toute image poussée au registre interne",
          "Laisser ; signer ralentit les développeurs",
          "Traiter les images internes comme de confiance"
        ],
        "x": "Des images non signées en production signifient que quiconque a l'accès push possède le cluster. Signature plus contrôle d'admission font du registre une porte, pas une étagère."
      },
      "dcdeed3f-e2b4-4142-81f4-8efb2f53b874": {
        "a": "Faire tourner chaque clé exposée maintenant, déplacer les secrets en coffre injecté à l'exécution, ajouter l'analyse de secrets en CI",
        "q": "Des clés API sont commitées dans le dépôt de l'application mobile et aussi cuites dans l'image de conteneur. Réponse la plus défendable ?",
        "wrong": [
          "Laisser les clés en place, le dépôt étant privé et l'image dans un registre privé de l'entreprise qui héberge les conteneurs, en suivant le processus habituel de l'équipe sans autre vérification préalable",
          "Les faire tourner à la prochaine version",
          "Obscurcir les clés dans le code"
        ],
        "x": "Un secret commité est public : la rotation ferme la fenêtre, mais seul le coffre à l'exécution plus l'analyse la garde fermée."
      },
      "e6918d4a-5d1b-497d-8e59-22e499dbfea9": {
        "a": "Si l'exigence est HSM dédiés mono-locataire sous votre contrôle exclusif, utilisez CloudHSM",
        "q": "La conformité exige du matériel cryptographique dédié, mais l'équipe propose KMS. Choix le plus défendable ?",
        "wrong": [
          "KMS suffit toujours, ses HSM étant validés FIPS et c'est ce que chaque norme demande aux organisations qui l'utilisent au quotidien",
          "Le matériel dédié est toujours meilleur",
          "Traiter les exigences de conformité en suggestions"
        ],
        "x": "AWS KMS tourne sur des HSM validés FIPS 140-3 niveau 3, mais multi-locataires ; quand l'auditeur exige des frontières matérielles dédiées, seul un HSM dédié satisfait."
      },
      "f08da77c-a3a6-45ae-9257-7b8593d8c2d4": {
        "a": "Réconcilier le hotfix dans le code et réappliquer pour que l'état corresponde",
        "q": "Le déploiement de vendredi allait bien, mais le plan Terraform du lundi montre 40 ressources ayant dérivé du code après un hotfix de week-end. Réponse la plus défendable ?",
        "wrong": [
          "Ignorer la dérive, le hotfix fonctionnant et le prochain déploiement planifié l'écrasant de toute façon lors de son exécution",
          "Supprimer les ressources et redéployer depuis le code, dans la plupart des environnements, au quotidien",
          "Désactiver les plans Terraform"
        ],
        "x": "La dérive est une dette avec minuteur : plus les hotfixes vivent hors code, plus le prochain déploiement surprend. Codifiez ou perdez la piste d'audit."
      },
      "f9bcc72f-7bd3-4681-99a4-c278e7a1db93": {
        "a": "Ajouter authentification et autorisation quand même ; la joignabilité interne n'est pas un contrôle",
        "q": "Une API interne n'a aucune authentification « parce qu'elle n'est joignable qu'en interne ». Correction la plus défendable ?",
        "wrong": [
          "Laisser, seuls les systèmes internes pouvant l'atteindre et le pare-feu périmétrique bloquant l'accès depuis l'extérieur du réseau",
          "Ajouter l'authentification seulement après une attaque",
          "Traiter les API internes comme de confiance"
        ],
        "x": "Le périmètre est poreux : une fois l'attaquant dedans, les API « internes » non authentifiées sont des coups gratuits. Authentifiez chaque API."
      }
    },
    "summary": "Responsabilité partagée, IaC, conteneurs et contrôles cloud sous forme de scénarios de type examen. (Domaine 3.0)",
    "title": "Architecture de sécurité : scénarios cloud et virtualisation"
  },
  "secplus-netarch-scenarios": {
    "cards": {
      "0819ce0b-d120-443f-a230-ac61da13623e": {
        "a": "Sécurité des ports avec limites MAC, apprentissage collant et arrêt en cas de violation",
        "q": "Une attaque par inondation MAC écrase la table CAM du commutateur d'accès, le transformant en concentrateur. Atténuation la plus défendable ?",
        "wrong": [
          "Remplacer le commutateur par un modèle plus grand avec une table CAM plus grande, pour que l'inondation prenne plus de temps",
          "L'ignorer ; l'inondation MAC est théorique",
          "Laisser ainsi ; les concentrateurs conviennent en interne"
        ],
        "x": "L'épuisement CAM est de la physique : limitez les adresses par port et arrêtez les contrevenants. Le commutateur cesse d'être un commutateur seulement si vous le laissez faire."
      },
      "08ed50b2-d12e-47e7-8a75-28de73a88214": {
        "a": "Capture complète de paquets ou au minimum NetFlow plus un capteur NDR à la périphérie",
        "q": "Il n'y a aucune capture de paquets ni données de flux à la périphérie Internet — « les journaux du pare-feu suffisent ». Ajout le plus défendable ?",
        "wrong": [
          "Continuer à compter sur les journaux du pare-feu, qui enregistrent déjà chaque connexion autorisée et refusée à la périphérie",
          "Sauter la capture, trop chère",
          "Supposer que le trafic cloud n'a pas de périphérie à capturer"
        ],
        "x": "Les journaux du pare-feu sont le journal du videur : pour l'analyse forensique, il faut le trafic réel. Capturez au point d'étranglement avant d'en avoir besoin."
      },
      "0ff7aa19-0f09-4d1e-ac96-0ec7c06288e5": {
        "a": "Un VLAN voix dédié avec authentification 802.1X pour les téléphones",
        "q": "Les téléphones VoIP partagent le VLAN de données avec les postes de travail. Changement le plus défendable ?",
        "wrong": [
          "Garder la voix sur le VLAN de données mais activer le chiffrement SRTP pour chaque appel, ce qui rend la séparation inutile",
          "Traiter la voix comme faible risque",
          "Traiter les VLAN voix comme excessifs"
        ],
        "x": "Voix et données mélangées signifient écoute et fraude téléphonique sur le même fil : un VLAN voix avec authentification les sépare."
      },
      "12dd6107-200a-48af-a844-0a710c8516c5": {
        "a": "Un segment leurre isolé sans trafic de production",
        "q": "Le pot de miel est dans le VLAN de production et alerte sans cesse sur les analyses du serveur de sauvegarde. Placement le plus défendable ?",
        "wrong": [
          "Le garder en production et ajouter le serveur de sauvegarde à une liste blanche pour que ses analyses cessent d'alerter",
          "Placer des pots de miel dans chaque VLAN",
          "Traiter le serveur de sauvegarde comme l'attaquant"
        ],
        "x": "Les leurres ne fonctionnent que lorsque chaque touche est suspecte : le bruit de production ruine le signal, et piéger des utilisateurs légitimes crée une responsabilité."
      },
      "1b10f736-9621-43c4-81aa-ee82c0f6026c": {
        "a": "Sortie Internet locale avec application de politique SASE",
        "q": "Tout le trafic des succursales transite par le siège, et les appels vidéo rampent. Changement le plus défendable ?",
        "wrong": [
          "Continuer à transiter par le siège, puisque l'inspection centrale est plus sûre, et améliorer le lien du siège",
          "Accepter des appels plus lents à chaque succursale",
          "Bloquer Internet aux succursales entièrement"
        ],
        "x": "Faire transiter le trafic SaaS par le siège avait du sens en 2010 : le tunnel partagé avec sécurité livrée par le cloud garde la politique sans le trombone."
      },
      "2b75e7ec-adb5-4bf4-be49-10c285c2d0a5": {
        "a": "Isoler l'OT derrière une DMZ ou une diode de données avec seulement les flux requis, et surveiller la frontière",
        "q": "Le réseau OT qui fait tourner l'usine est routable depuis le LAN d'entreprise « par commodité ». Architecture la plus défendable ?",
        "wrong": [
          "Le garder routable mais ajouter un antivirus à chaque poste d'ingénierie du réseau OT",
          "Laisser ainsi ; les systèmes OT ne sont pas ciblés",
          "Garder la commodité et surveiller plus tard"
        ],
        "x": "La convergence IT/OT sans frontière met les lignes de production à un e-mail d'hameçonnage du support : la diode ou le pare-feu rend le franchissement délibéré."
      },
      "2eaa2e8d-623d-4a34-b1d4-103eba1561df": {
        "a": "Auditer par compteurs de succès, retirer les inutilisées, documenter le reste avec responsables et expiration",
        "q": "Le pare-feu a 4 000 règles, et personne ne sait ce que la moitié fait. Nettoyage le plus défendable ?",
        "wrong": [
          "Laisser la base de règles tranquille, puisque le pare-feu fonctionne et retirer des règles pourrait casser une application",
          "Traiter plus de règles comme plus de sécurité",
          "Supposer que les règles se documentent elles-mêmes"
        ],
        "x": "Les règles de pare-feu s'accumulent comme des sédiments : les règles inutilisées sont des listes blanches non revues. Mesurez, élaguez, et donnez à chaque règle un responsable et une raison."
      },
      "3975ad6f-a610-4d4a-bf3e-25ba4e68ddb0": {
        "a": "Construire une conception centrale et de distribution redondante sans point de panne unique",
        "q": "Tout le centre de données pend d'un seul commutateur central sans redondance. Correction la plus défendable ?",
        "wrong": [
          "Acheter un commutateur central de rechange et le garder en boîte au centre de données, prêt à échanger après une panne",
          "Accepter le risque ; les commutateurs tombent rarement en panne",
          "Laisser la redondance aux hyperscalers"
        ],
        "x": "La redondance appartient là où la panne fait le plus mal : un seul commutateur central, c'est une alimentation en panne avant la coupure totale."
      },
      "3f303e77-5e74-4853-95f9-d699c7e047e4": {
        "a": "Chemins physiques diversifiés dans le bâtiment, idéalement avec des fournisseurs diversifiés",
        "q": "Un second FAI est proposé « pour la redondance » mais les deux circuits entrent par le même conduit. Conception la plus défendable ?",
        "wrong": [
          "Ajouter le second FAI tel que proposé, parce que deux contrats séparés avec deux SLA donnent la redondance nécessaire",
          "Compter sur un FAI avec un SLA fort",
          "Supposer que le conduit partagé ne sera pas coupé"
        ],
        "x": "Une redondance qui partage un mode de panne est du théâtre : la diversité des chemins est le vrai contrôle."
      },
      "5265a4c8-b941-428c-bf25-a9d44273b5cc": {
        "a": "Microsegmentation ou pare-feux d'hôte sur les serveurs",
        "q": "Le trafic serveur à serveur dans le centre de données est complètement non inspecté. Ajout le plus défendable ?",
        "wrong": [
          "Compter sur le pare-feu périmétrique, puisque le trafic entre serveurs dans le centre de données est de confiance",
          "Traiter la microsegmentation comme trop complexe",
          "Supposer que les serveurs n'attaquent jamais les serveurs"
        ],
        "x": "L'est-ouest est là où vit le rançongiciel : chiffrez et encadrez les chemins latéraux, pas seulement la porte d'entrée."
      },
      "52a7b0c0-2c4f-469b-853d-cf9c50a9cd8f": {
        "a": "Imposer MFA, comptes par administrateur, enregistrement des sessions et liste blanche des sources",
        "q": "Le serveur de rebond — seul chemin vers le VLAN serveurs — n'a pas de MFA et garde un mot de passe admin partagé. Durcissement le plus défendable ?",
        "wrong": [
          "Faire tourner le mot de passe admin partagé chaque mois et limiter le serveur de rebond aux heures de bureau",
          "Laisser ainsi, puisque le bastion est interne",
          "Exiger MFA seulement pour les utilisateurs distants"
        ],
        "x": "Un bastion concentre tout l'accès admin : sans MFA ni responsabilité individuelle, un mot de passe hameçonné possède chaque serveur."
      },
      "6521336a-9eab-4822-b8b0-a89e3a15f16e": {
        "a": "Accès par application via ZTNA ou hôte de rebond, identifiants limités, sessions enregistrées, limité à la mission",
        "q": "Un fournisseur a besoin d'accéder à une base de données pendant une semaine. La réponse actuelle est un VPN en tunnel complet vers tout le réseau. Alternative la plus défendable ?",
        "wrong": [
          "Garder le VPN en tunnel complet mais désactiver le compte du fournisseur à la main en fin de semaine",
          "Donner au fournisseur un compte admin du domaine pour la semaine",
          "Ouvrir le pare-feu à l'IP du bureau du fournisseur"
        ],
        "x": "Une semaine de VPN vers tout le réseau pour une base de données est un sur-privilège permanent : accordez l'application, pas le réseau, et faites-le expirer automatiquement."
      },
      "666477b5-73b7-4aeb-95fb-7792493dc563": {
        "a": "Migrer vers le ZTNA avec contrôles de posture des appareils et MFA résistant à l'hameçonnage",
        "q": "Le personnel distant utilise encore un concentrateur VPN hérité, et le support voit des rapports hebdomadaires d'hameçonnage d'identifiants. Direction la plus défendable ?",
        "wrong": [
          "Exiger des mots de passe VPN plus longs changés tous les 60 jours, avec verrouillage après trois échecs",
          "Faire plus de formation anti-hameçonnage pour le personnel distant",
          "Traiter le VPN comme déjà en confiance zéro"
        ],
        "x": "Les identifiants VPN sont un secret unique hameçonnable gardant tout le réseau : le ZTNA réduit le rayon d'impact à la seule application."
      },
      "6725d31e-81e6-45b0-9c17-28daa70bea9b": {
        "a": "Passer au 802.1X d'entreprise avec identifiants par utilisateur ou par appareil",
        "q": "Deux cents employés partagent une clé pré-partagée WPA2, et le mot de passe est sur un post-it dans la salle de pause. Changement le plus défendable ?",
        "wrong": [
          "Passer au WPA3-Personal avec un nouveau mot de passe partagé changé chaque trimestre",
          "Changer le mot de passe du post-it chaque mois",
          "Garder le PSK, qui convient aux bureaux"
        ],
        "x": "Les clés partagées échouent deux fois : impossible de dire qui s'est connecté, et un départ force une rotation à tout le bâtiment. Les identifiants par utilisateur règlent les deux."
      },
      "6c456a86-3d5f-4f9b-81c8-66ccc7df29eb": {
        "a": "SSID séparé sur son propre VLAN avec isolation des clients et portail captif",
        "q": "Le Wi-Fi invités partage un VLAN avec les terminaux de point de vente. Correction la plus défendable ?",
        "wrong": [
          "Garder le VLAN partagé mais exiger un mot de passe invité changé chaque semaine à la réception",
          "Compter sur le chiffrement des TPE",
          "Laisser ainsi ; les invités sont de confiance"
        ],
        "x": "Un appareil invité sur le VLAN des TPE est un échec PCI et un pivot vers les données de carte : la segmentation est le contrôle, pas l'espoir que les invités se comportent."
      },
      "71f89db2-ceef-4b74-9f53-6cc5d9b0fd01": {
        "a": "Définir la politique d'application, piloter l'application sur un VLAN, puis étendre",
        "q": "Le NAC est déployé en mode surveillance et « presque prêt » depuis deux ans. Poussée la plus défendable ?",
        "wrong": [
          "Garder le NAC en mode surveillance, puisque la visibilité seule satisfait l'exigence et l'application est trop perturbatrice",
          "Passer une autre année à régler avant d'appliquer",
          "Abandonner le NAC"
        ],
        "x": "Le NAC ne fonctionne que s'il peut dire non : les bloqueurs sont toujours les exceptions et la politique, alors pilotez petit et appliquez délibérément."
      },
      "76139eaa-da3a-4bef-b751-43431438c6e7": {
        "a": "Segmenter en réseaux en niveaux avec des flux imposés par pare-feu entre les niveaux utilisateurs, serveurs et contrôleurs de domaine",
        "q": "Après une brèche, l'équipe forensique rapporte que l'attaquant est passé d'un portable hameçonné aux contrôleurs de domaine en 40 minutes sur un /16 plat. Correction architecturale la plus défendable ?",
        "wrong": [
          "Garder le réseau plat mais déployer un EDR sur chaque hôte, de sorte que le déplacement latéral soit détecté et bloqué par les agents",
          "Raccourcir l'expiration des mots de passe de tous les comptes du domaine",
          "Ajouter un second contrôleur de domaine pour la résilience"
        ],
        "x": "La vitesse de déplacement latéral est une métrique de conception réseau : les réseaux plats sont un seul domaine de panne. La segmentation transforme une prise de domaine en 40 minutes en un hôte contenu."
      },
      "779374eb-bdcd-4e6b-a6c7-7b606fce76a7": {
        "a": "Isoler l'hôte, forcer le DNS par les résolveurs internes et inspecter les requêtes",
        "q": "Le SOC voit des requêtes DNS vers des domaines d'apparence aléatoire toutes les 30 secondes depuis un poste des finances. Réponse la plus défendable ?",
        "wrong": [
          "Traiter cela comme de la télémétrie Windows ou des vérifications de mise à jour, qui interrogent souvent beaucoup de noms générés",
          "Bloquer définitivement l'accès Internet du poste",
          "Traiter le DNS comme toujours bénin"
        ],
        "x": "Le DNS est le canal caché que les pare-feux laissent passer : des domaines aléatoires périodiques sont le signe. Forcez le DNS par vos résolveurs et regardez."
      },
      "8f37ac92-74fe-4c26-a4c7-803e344cc8ee": {
        "a": "Comparer un overlay chiffré avec politique centralisée et surveillance au coût et au risque du MPLS",
        "q": "Trente succursales utilisent un MPLS coûteux ; la proposition est un SD-WAN sur Internet. Évaluation la plus défendable ?",
        "wrong": [
          "Garder le MPLS, parce qu'un circuit privé d'opérateur est toujours plus sûr que tout overlay chiffré sur Internet",
          "Passer au SD-WAN sans chiffrement, puisqu'il est moins cher",
          "Laisser la sécurité des succursales au personnel local"
        ],
        "x": "La décision de transport est modèle de menace plus coût : un SD-WAN non chiffré n'est que l'Internet, tandis que le MPLS achetait un chemin privé auquel vous renoncez."
      },
      "91d2efcb-0807-43ae-bdf1-57127736a46e": {
        "a": "Les déplacer vers un réseau de gestion hors bande, joignable seulement via le bastion",
        "q": "Les interfaces de gestion (iDRAC, admin des commutateurs) sont joignables depuis le LAN utilisateurs. Changement le plus défendable ?",
        "wrong": [
          "Les garder sur le LAN utilisateurs mais mettre des mots de passe longs et uniques sur chaque interface de gestion",
          "Traiter la gestion hors bande comme héritée",
          "Compter sur le fait que personne ne connaît les IP"
        ],
        "x": "Un iDRAC sur le LAN utilisateurs est une porte dérobée avec interface web : à un portable compromis du contrôle bare-metal. Isolez le plan de gestion."
      },
      "95bb7cfa-854c-4bfe-aaa0-922f5c9421ba": {
        "a": "VLAN IoT dédié avec accès Internet seulement et aucun chemin vers le LAN",
        "q": "Caméras, lecteurs de badge et contrôleurs CVC sont sur le LAN utilisateurs. Placement le plus défendable ?",
        "wrong": [
          "Les garder sur le LAN utilisateurs, mais changer tous les mots de passe par défaut et mettre à jour le micrologiciel où possible",
          "Traiter les appareils IoT comme faible risque",
          "Leur donner plein accès au LAN, puisqu'ils en ont besoin"
        ],
        "x": "Les appareils IoT sont non corrigeables par conception : le VLAN les contient, et les règles sans LAN empêchent un moment Mirai de devenir votre moment."
      },
      "a1a4b725-77eb-462a-a2f9-e452d2566e6a": {
        "a": "Le gérer — règles de pare-feu, RA guard, surveillance — ou le désactiver là où il est inutilisé",
        "q": "IPv6 est activé par défaut sur tous les hôtes mais aucune règle de pare-feu ni surveillance ne le couvre. Posture la plus défendable ?",
        "wrong": [
          "Laisser IPv6 activé et non surveillé, puisque les attaquants l'utilisent rarement dans les réseaux d'entreprise",
          "Laisser ainsi ; IPv6 est l'avenir",
          "Désactiver IPv6 partout, y compris là où il est nécessaire"
        ],
        "x": "Les attaquants adorent le protocole que vous avez oublié : les tunnels IPv6 et les RA pirates contournent les contrôles IPv4 seulement. Géré ou éteint, jamais ignoré."
      },
      "c700dd65-7324-4a97-82b8-2f6125fe34a8": {
        "a": "La retirer : le niveau web parle à un niveau applicatif, et seul le niveau applicatif joint la base de données sur les ports requis",
        "q": "Le serveur web en DMZ a une règle directe vers la base de données interne sur 1433. Correction la plus défendable ?",
        "wrong": [
          "Garder la règle mais la limiter à l'adresse IP du serveur web et journaliser chaque connexion à la base de données",
          "Laisser ainsi, puisque l'accès direct est plus rapide",
          "Faire confiance à la DMZ, puisqu'elle est derrière un pare-feu"
        ],
        "x": "Un serveur web compromis avec un chemin direct vers la BD, c'est fini : les niveaux font que chaque couche ne joint que la suivante, jamais ne saute."
      },
      "da417497-b11c-4e60-87eb-9b00bec926ae": {
        "a": "Le retirer, chercher les appareils pirates avec WIDS, et imposer la sécurité des ports plus 802.1X pour que les appareils non autorisés ne puissent pas joindre",
        "q": "Un employé branche un routeur de voyage personnel pour « avoir un meilleur Wi-Fi ». Réponse la plus défendable ?",
        "wrong": [
          "Demander à l'employé de le retirer et rappeler à tout le personnel que les routeurs personnels sont interdits",
          "Le laisser, puisque un meilleur Wi-Fi aide la productivité",
          "L'ignorer ; les points d'accès pirates sont inoffensifs"
        ],
        "x": "Les points d'accès pirates pontent votre réseau sécurisé vers un réseau non contrôlé : la détection les trouve, 802.1X et la sécurité des ports les tiennent dehors."
      },
      "f11ae286-8aab-452a-96b8-4ba664b4f5ab": {
        "a": "Fonctionner d'abord en mode détection seulement, régler les faux positifs, puis activer le blocage par étapes",
        "q": "Le nouvel IPS est en ligne et bloque immédiatement le trafic légitime de la paie. Déploiement le plus défendable ?",
        "wrong": [
          "Continuer à bloquer, parce qu'un IPS qui bloque immédiatement prouve qu'il fonctionne, et ajouter des exceptions de paie au fil des plaintes",
          "Désactiver l'IPS définitivement",
          "Laisser la paie attendre la fin du réglage"
        ],
        "x": "Le blocage en ligne avec des signatures non réglées est une panne auto-infligée : le déploiement défendable est le réglage en mode IDS, puis la prévention par étapes."
      }
    },
    "summary": "Segmentation, zero trust, choix de VPN et topologies sécurisées sous forme de scénarios de type examen. (Domaine 3.0)",
    "title": "Architecture de sécurité : scénarios de conception réseau"
  },
  "secplus-dataprotect-scenarios": {
    "cards": {
      "0959e1f7-f1a5-454d-9d22-7899d3429f78": {
        "a": "Masquer ou tokéniser les données personnelles dans le pipeline avant qu'elles partent",
        "q": "Des journaux d'application contenant des données personnelles de clients sont envoyés à un fournisseur d'analytique tiers. Correction la plus défendable ?",
        "wrong": [
          "Compter sur la politique de confidentialité et l'accord de traitement du fournisseur, qui couvrent déjà les données personnelles",
          "Traiter les journaux comme pas de vraies données",
          "Ajouter un avis de consentement aux journaux"
        ],
        "x": "Les journaux sont aussi des données : une fois les données personnelles chez un fournisseur, votre surface de brèche inclut la sienne. Nettoyez à la frontière."
      },
      "1150cebf-a9a7-4520-b568-b3fd09e9766b": {
        "a": "Chiffrer les sauvegardes avant qu'elles quittent le bâtiment, avec des clés gérées séparément",
        "q": "Les bandes de sauvegarde partent hors site non chiffrées dans un fourgon de coursier. Correction la plus défendable ?",
        "wrong": [
          "Garder les bandes non chiffrées mais utiliser un coursier cautionné avec caisses suivies et verrouillées pour chaque envoi",
          "Sauter le chiffrement parce que les bandes sont obsolètes",
          "Sauter le chiffrement parce qu'il ralentit les restaurations"
        ],
        "x": "Les supports hors site sont dans la nature : des bandes non chiffrées font du coursier un vecteur de brèche. Chiffrez d'abord, transportez ensuite."
      },
      "193bf15e-3f89-4618-90ff-d9e4ccca1444": {
        "a": "Rotation planifiée avec clés versionnées et re-chiffrement automatisé",
        "q": "Les clés de chiffrement n'ont pas tourné depuis cinq ans et l'admin qui les a créées est parti. Correction de programme la plus défendable ?",
        "wrong": [
          "Laisser les clés telles quelles, puisque les faire tourner risque de rendre les vieilles données illisibles",
          "Traiter les clés comme n'expirant jamais",
          "Faire confiance à l'admin parti"
        ],
        "x": "Les clés vieillissent comme les mots de passe : la rotation limite le rayon d'impact d'une compromission que personne n'a remarquée. Automatisez-la pour qu'elle arrive vraiment."
      },
      "2c61cc9c-2ef9-4ad4-8f29-e45fecddc702": {
        "a": "Automatiser l'émission et le renouvellement avec ACME, plus des alertes d'expiration",
        "q": "Le certificat du site public expire à 3 h du matin un jour férié, et le renouvellement est un ticket manuel. Correction la plus défendable ?",
        "wrong": [
          "Acheter le certificat de plus longue validité disponible et mettre un rappel de calendrier un mois avant son expiration",
          "Compter sur un rappel de calendrier",
          "Accepter des pannes occasionnelles"
        ],
        "x": "Les processus manuels de certificats expirent à la pire heure possible : l'automatisation plus les alertes d'expiration rendent le renouvellement ennuyeux."
      },
      "2e3bfe4a-63d3-453b-b0d3-f5f7a1532142": {
        "a": "Synchronisation approuvée avec DLP, contrôles de posture des appareils et partage contrôlé par l'admin",
        "q": "Les ingénieurs synchronisent leurs portables vers un lecteur cloud personnel sans politique. Contrôle le plus défendable ?",
        "wrong": [
          "Publier une note de politique interdisant la synchronisation cloud personnelle et demander aux gestionnaires de le rappeler à leurs équipes",
          "Laisser la synchronisation à chaque utilisateur",
          "Bloquer tous les outils de synchronisation"
        ],
        "x": "La synchronisation fantôme met les données de l'entreprise sous des comptes personnels : ramenez-la sous politique avec des contrôles techniques, pas seulement une note."
      },
      "39ce7d12-8fe3-467e-a3f2-2cb346669c68": {
        "a": "C'est du chiffrement de transport et de stockage, pas de bout en bout : le fournisseur peut lire les discussions",
        "q": "L'application de messagerie offre des discussions « chiffrées », mais le fournisseur détient les clés. Lecture la plus défendable ?",
        "wrong": [
          "C'est du chiffrement de bout en bout, puisque les messages sont chiffrés en transit et au repos",
          "Supposer que le fournisseur ne regarde jamais",
          "Traiter l'E2EE comme du marketing"
        ],
        "x": "Qui détient les clés décide qui peut lire : des clés détenues par le fournisseur signifient accès du fournisseur. L'E2EE est la seule conception où le fournisseur ne peut pas."
      },
      "3e82f16c-d7b0-4883-ad35-1b4d53f4a00c": {
        "a": "Un calendrier de rétention par type de données, avec un processus d'obligation de conservation légale",
        "q": "L'entreprise garde chaque e-mail et fichier pendant dix ans « au cas où ». Politique la plus défendable ?",
        "wrong": [
          "Tout garder, puisque le stockage est bon marché et les vieux registres peuvent aider dans de futurs litiges",
          "Tout supprimer chaque année, parce que le stockage est bon marché et que les vieux e-mails peuvent servir un jour",
          "Traiter les obligations de conservation comme optionnelles, puisque l'analytique pourrait avoir besoin de l'historique complet pour ses modèles prédictifs"
        ],
        "x": "L'accumulation est une responsabilité : chaque octet conservé est découvrable, violable et stockable à coût. La rétention est un calendrier, pas un sentiment."
      },
      "3fd9df0f-817a-4787-9207-56722af5d922": {
        "a": "Émettre depuis une CA interne de confiance pour les appareils gérés, ou automatiser avec ACME",
        "q": "Une application interne utilise un certificat auto-signé, et les utilisateurs sont entraînés à cliquer à travers l'avertissement. Correction la plus défendable ?",
        "wrong": [
          "Garder le certificat auto-signé et expliquer en formation de sécurité que cet avertissement est attendu",
          "Laisser ainsi ; l'auto-signé convient en interne",
          "Traiter les avertissements comme un bon exercice"
        ],
        "x": "L'entraînement au clic-à-travers est un anti-entraînement : chaque avertissement contourné enseigne aux utilisateurs que les avertissements ne comptent pas. Les bons certificats restaurent le signal."
      },
      "42619f99-240e-43ee-bc16-c9ac9312c348": {
        "a": "Anonymiser ou agréger pour que les enregistrements ne puissent pas être liés à des individus",
        "q": "L'analytique a besoin de données clients, mais la vie privée s'oppose au partage de données personnelles brutes. Technique la plus défendable ?",
        "wrong": [
          "Hacher les noms et adresses e-mail des clients, ce qui rend les enregistrements anonymes pour l'analyse",
          "Partager les données brutes avec des analystes de confiance",
          "Refuser l'analytique pour des raisons de vie privée"
        ],
        "x": "Le masquage garde le format mais pas la vie privée : la vraie anonymisation retire la liabilité. La technique suit le cas d'usage — l'analytique a rarement besoin de vrais noms."
      },
      "5282e1fb-2aa6-4a4a-9818-83eaad35f8d8": {
        "a": "Tokéniser avec le processeur de paiement pour que les numéros de carte n'atteignent jamais vos systèmes",
        "q": "Le nouveau système doit stocker des numéros de carte pour la facturation récurrente. Conception la plus défendable ?",
        "wrong": [
          "Chiffrer les numéros de carte dans la base de données avec AES-256 et stocker la clé dans un coffre séparé",
          "Hacher les numéros de carte",
          "Les stocker en clair derrière le pare-feu"
        ],
        "x": "La meilleure façon de protéger les données de carte est de ne pas les avoir : la tokénisation retire les PAN de votre périmètre entièrement. Le chiffrement vous laisse encore détenir les clés."
      },
      "679cb05c-ffeb-4928-b574-0730ea2a9cae": {
        "a": "Retirer ou remplacer le SDK, auditer ce qu'il a envoyé et divulguer comme requis",
        "q": "Un SDK d'analytique tiers dans l'application mobile est pris à envoyer des listes de contacts à ses serveurs. Réponse la plus défendable ?",
        "wrong": [
          "Demander au fournisseur du SDK d'arrêter de collecter les contacts dans sa prochaine version, et le garder dans l'application entre-temps",
          "Traiter les listes de contacts comme non sensibles",
          "Compter sur l'accord des utilisateurs"
        ],
        "x": "Les permissions de votre application deviennent celles du SDK : vérifiez les SDK comme des fournisseurs, minimisez leurs données et surveillez leur trafic."
      },
      "79b29da2-d187-4773-855e-8ae9e8c11a09": {
        "a": "Récupération de clé M-of-N avec connaissance partagée entre plusieurs dépositaires",
        "q": "La seule copie de la clé de chiffrement maître est chez un admin qui vient de démissionner. Conception de récupération la plus défendable ?",
        "wrong": [
          "Demander à l'admin partant de remettre la clé à son gestionnaire, qui devient le nouveau détenteur unique",
          "Garder un seul détenteur de clé par simplicité, parce qu'un seul détenteur simplifie la gestion et évite les erreurs de coordination entre dépositaires",
          "Traiter la clé comme n'ayant besoin d'aucun plan de récupération, puisque la clé est rarement utilisée et que le risque de perte reste théorique"
        ],
        "x": "Les détenteurs de clé uniques sont des points de panne uniques et des points de coercition uniques : la garde partagée fait survivre les clés aux personnes."
      },
      "8c48fa5e-5ad5-4abb-a0b3-e168840ef941": {
        "a": "Régler les politiques par classification des données et contexte utilisateur avec des flux approuvés en liste blanche",
        "q": "La DLP bloque chaque jour les partages légitimes de l'équipe R&D, qui est passée aux lecteurs personnels. Réglage le plus défendable ?",
        "wrong": [
          "Bloquer plus agressivement et discipliner quiconque utilise des lecteurs personnels pour contourner la DLP",
          "Désactiver la DLP pour la R&D",
          "Autoriser les lecteurs personnels comme solution"
        ],
        "x": "Une DLP qui bloque le vrai travail enseigne le contournement : des politiques précises plus des chemins approuvés gardent sécurité et productivité."
      },
      "8eae2f73-78cb-4333-af42-f6ff1b08b10a": {
        "a": "Désactiver TLS 1.0/1.1 et les chiffrements faibles, par étapes avec surveillance de compatibilité",
        "q": "La page de paiement négocie encore TLS 1.0 pour les « vieux clients ». Correction la plus défendable ?",
        "wrong": [
          "Garder TLS 1.0 pour les vieux clients et leur montrer une bannière recommandant de mettre à jour leur navigateur",
          "Le garder, puisque TLS 1.0 convient en interne",
          "Prioriser les vieux clients sur la sécurité"
        ],
        "x": "La négociation de protocole laisse l'attaquant choisir l'option la plus faible : le serveur doit retirer les options faibles, pas espérer que les clients choisissent bien."
      },
      "a5754396-9275-41e1-a38a-841b95751b92": {
        "a": "Déplacer les clés vers un KMS ou un HSM avec contrôles d'accès et audit",
        "q": "La base de données utilise le chiffrement transparent, mais les clés sont dans un fichier de configuration à côté de la base. Correction la plus défendable ?",
        "wrong": [
          "Garder les clés dans le fichier de configuration mais limiter ses permissions au compte de service de la base de données",
          "Compter sur le TDE seul",
          "Laisser ainsi ; personne ne sait que le fichier est là"
        ],
        "x": "Une clé à côté des données est de la décoration : qui lit le disque lit la clé. Séparez la clé, contrôlez son accès, journalisez chaque usage."
      },
      "ab78fda2-e564-44b9-b2f6-093c47f94367": {
        "a": "Définir des classes avec des règles de traitement, puis étiqueter les données et appliquer les contrôles par classe",
        "q": "L'entreprise n'a aucune classification des données — chaque fichier reçoit le même traitement. Première étape la plus défendable ?",
        "wrong": [
          "Chiffrer chaque fichier avec la même clé d'entreprise, pour que chaque document reçoive la même protection forte",
          "Traiter la classification comme de la bureaucratie",
          "Traiter toutes les données comme publiques"
        ],
        "x": "La protection sans classification est une devinette : on ne peut pas chiffrer « tout » sensiblement. Les classes disent à chaque système ce qu'il protège et à quel point."
      },
      "ac917c59-5064-4646-a6ee-7ef12454bf2a": {
        "a": "Assainir selon NIST 800-88 — clear, purge ou destroy selon le support et la classification — avec certificats de destruction",
        "q": "Des disques décommissionnés sont vendus à un recycleur sans effacement « pour gagner du temps ». Processus le plus défendable ?",
        "wrong": [
          "Formater rapidement les disques avant la vente, ce qui retire les tables de fichiers pour que les données ne soient plus trouvables",
          "Faire confiance au recycleur pour les effacer",
          "Traiter les vieux disques comme sans valeur"
        ],
        "x": "La revente sans assainissement est une brèche avec des étapes en plus : l'acheteur reçoit vos données gratuitement. Le niveau d'assainissement suit la classification des données."
      },
      "b304583b-6b19-4fec-8407-d2b1bb3ed12f": {
        "a": "Filigrane forensique — marques invisibles par destinataire qui identifient la source d'une fuite",
        "q": "Une présentation du conseil d'administration fuitée est retracée par son filigrane unique à un destinataire. Qu'est-ce qui a rendu cela possible ?",
        "wrong": [
          "La gestion des droits numériques, qui a empêché la présentation d'être transférée et a journalisé la tentative",
          "Le fuyard a avoué",
          "Les métadonnées de la présentation contenaient le nom de l'auteur"
        ],
        "x": "Les filigranes n'empêchent pas les fuites ; ils les attribuent. La dissuasion est de savoir que la copie est traçable jusqu'à vous."
      },
      "bf198933-42a6-4a4d-a5f5-361d7184f2e3": {
        "a": "Vues au moindre privilège pour le support plus DLP sur les outils de collaboration",
        "q": "Une session de partage d'écran d'un fournisseur a exposé toute la base de données clients à son technicien de support. Contrôle le plus défendable ?",
        "wrong": [
          "Compter sur le NDA du fournisseur, qui couvre tout ce que son personnel voit pendant les sessions de support",
          "Donner aux fournisseurs plein accès pour aider",
          "Traiter les partages d'écran comme temporaires"
        ],
        "x": "L'accès de support devrait être limité au problème : des vues de table entière pour une réinitialisation de mot de passe sont une surexposition par conception."
      },
      "c6dfeedb-d403-490d-94c4-b0d6d08c4b88": {
        "a": "Migrer vers Argon2, bcrypt ou scrypt avec des sels uniques, en re-hachant à la prochaine connexion",
        "q": "Les mots de passe sont hachés avec MD5 « parce que c'est rapide ». Correction la plus défendable ?",
        "wrong": [
          "Ajouter un sel unique d'entreprise aux empreintes MD5, ce qui arrête les tables arc-en-ciel",
          "Garder MD5, puisque c'est une empreinte",
          "Traiter la vitesse comme une fonctionnalité"
        ],
        "x": "Le hachage de mots de passe doit être lent par conception : MD5 tombe aux GPU en heures. Les sels arrêtent les tables arc-en-ciel ; les facteurs de travail arrêtent la force brute."
      },
      "c9871b5d-52ba-4808-9ff2-b418ec230e7f": {
        "a": "Impression sécurisée avec libération par badge à l'imprimante",
        "q": "Des documents sensibles sont trouvés chaque jour sur l'imprimante partagée. Correction la plus défendable ?",
        "wrong": [
          "Écrire aux gens qui laissent des documents derrière eux et afficher un rappel au-dessus de l'imprimante",
          "Traiter les imprimantes comme sans enjeu de sécurité, parce que les imprimantes sont dans des locaux sécurisés accessibles seulement au personnel",
          "Retirer toutes les imprimantes, puisque retirer les imprimantes nuirait aux processus qui dépendent encore du papier"
        ],
        "x": "Le papier est des données : la correction est de faire garder le travail par l'imprimante jusqu'à l'arrivée de l'humain, pas d'espérer que les gens se dépêchent."
      },
      "cc4105ee-5fd5-4658-ad67-49db292b3b28": {
        "a": "DLP et passerelle de chiffrement d'e-mail pour l'attraper, plus un chemin d'accès distant approuvé",
        "q": "Un employé envoie par e-mail un tableur de numéros de sécurité sociale à une adresse personnelle « pour travailler de la maison ». Réponse en couches la plus défendable ?",
        "wrong": [
          "Demander à l'employé de supprimer l'e-mail du compte personnel et lui rappeler la politique",
          "Traiter les numéros de sécurité sociale par e-mail comme normal",
          "Traiter la surveillance DLP comme de l'espionnage"
        ],
        "x": "Les gens exfiltrent par le trou le plus facile : bloquez le mauvais chemin ET fournissez le bon, ou la solution de contournement se déplace simplement."
      },
      "d91a2b1e-1af0-41fc-a684-d9caa058cb4e": {
        "a": "Bloquer par défaut, n'autoriser que des clés chiffrées approuvées pour des rôles définis",
        "q": "Les clés USB sont autorisées sur tous les postes sans politique. Contrôle le plus défendable ?",
        "wrong": [
          "Compter sur l'antivirus pour analyser les clés USB quand elles sont insérées",
          "Autoriser l'USB par commodité",
          "Supposer que personne n'utilise l'USB"
        ],
        "x": "L'USB non contrôlé est un trou à double sens : les données sortent, les logiciels malveillants entrent. Mettez le besoin en liste blanche, chiffrez le support, journalisez l'usage."
      },
      "f952dcd9-6231-4232-8471-3abebc2a3dba": {
        "a": "Chiffrement de disque complet sur tous les postes plus MDM avec effacement à distance",
        "q": "Un portable avec toute la base RH est volé dans une voiture, non chiffré, sans MDM. Correction de programme la plus défendable ?",
        "wrong": [
          "Signaler le vol à la police et se concentrer sur la récupération du portable avant de décider d'autres changements",
          "Traiter les données RH comme peu sensibles",
          "Supposer que les portables sont rarement volés"
        ],
        "x": "Le matériel volé est un quand, pas un si : le chiffrement fait du vol une perte de matériel, pas une brèche. Le MDM ajoute l'effacement pour la fenêtre."
      },
      "ff58f176-d348-4b1d-821c-3d07fafd9531": {
        "a": "Faire tourner l'identifiant immédiatement, limiter le remplaçant au moindre privilège, auditer l'usage, et passer les secrets à l'injection à l'exécution avec analyse CI",
        "q": "L'application mobile part avec un mot de passe de base de données codé en dur utilisé par 50 000 installations. Réponse la plus défendable ?",
        "wrong": [
          "Déplacer le mot de passe dans le code natif à la prochaine version pour qu'il soit beaucoup plus dur à extraire",
          "Accepter qu'il est trop tard",
          "Supposer que les utilisateurs ne décompileront pas l'application"
        ],
        "x": "Les secrets livrés sont des secrets publics : la rotation ferme la fenêtre, l'audit dit s'il a été utilisé, et l'analyse CI empêche la récidive."
      }
    },
    "summary": "Classification, chiffrement, clés et DLP sous forme de scénarios de type examen. (Domaine 3.0)",
    "title": "Architecture de sécurité : scénarios de protection des données"
  },
  "secplus-resilience-scenarios": {
    "cards": {
      "0d1a8071-d0c3-467a-9e4c-6abdf813c902": {
        "a": "Une région n'est pas un plan de reprise : répliquer et tester la reprise vers une autre région ou un autre fournisseur",
        "q": "La stratégie de reprise est « nous sommes dans le cloud ». Correction la plus défendable ?",
        "wrong": [
          "Compter sur le déploiement multi-AZ dans une région, qui compte déjà comme reprise après sinistre",
          "Les clouds ne tombent pas",
          "Traiter la reprise comme une pensée héritée"
        ],
        "x": "Les régions cloud tombent aussi : sans réplication ni procédures testées, « nous sommes dans le cloud » est un espoir avec un logo."
      },
      "10d74b84-bb67-4ae0-914b-6a1f3ad9abd6": {
        "a": "Un runbook documenté et testé qui fixe l'ordre d'arrêt et de démarrage",
        "q": "Personne ne connaît l'ordre d'arrêt gracieux, et la dernière panne a corrompu la base de données. Correction la plus défendable ?",
        "wrong": [
          "Couper l'alimentation plus vite pendant les pannes pour que la base de données ait moins de temps pour écrire des transactions partielles",
          "Traiter cela comme de la malchance, parce que c'était de la malchance et que la prochaine panne se passera mieux",
          "Traiter tous les arrêts comme identiques, puisque tous les arrêts se ressemblent et que l'ordre n'a pas d'importance réelle"
        ],
        "x": "Les arrêts non gracieux corrompent l'état : le runbook rend l'ordre explicite et répété, pas improvisé à 3 h du matin."
      },
      "14b37260-61e6-4636-b19e-ed67283bd9aa": {
        "a": "Ajouter réplication ou clustering adaptés au RPO",
        "q": "La base de données tourne sur un maître unique sans réplica. Changement le plus défendable ?",
        "wrong": [
          "Compter sur les sauvegardes nocturnes, qui peuvent restaurer le maître unique s'il tombe",
          "Traiter les maîtres comme fiables",
          "Les réplicas ne servent qu'au trafic de lecture"
        ],
        "x": "Le réplica est le RPO rendu réel : sans lui, la reprise veut dire restaurer la sauvegarde de la nuit dernière et perdre la journée."
      },
      "24805345-97b5-442d-b477-b4f44a95ca71": {
        "a": "Ajouter un second chemin diversifié, idéalement un second fournisseur avec une entrée de bâtiment séparée",
        "q": "L'entreprise a un seul FAI et le SLA promet 99,99 % de disponibilité. Correction la plus défendable ?",
        "wrong": [
          "Compter sur le SLA de 99,99 %, puisque l'opérateur est contractuellement obligé de garder le lien en marche",
          "Un bon FAI suffit",
          "Traiter 99,99 % comme facile pour un fournisseur"
        ],
        "x": "Les SLA d'opérateur paient des crédits, pas la continuité : la vraie disponibilité vient de chemins diversifiés, idéalement fournisseurs et entrées diversifiés."
      },
      "4be235b2-a8be-4ab1-9c31-a7d5b7b041ab": {
        "a": "99,9 % permet environ 9 heures d'arrêt par an, maintenance incluse, ce qu'un serveur ne peut pas livrer",
        "q": "Les ventes promettent 99,9 % de disponibilité sur un déploiement à serveur unique. Correction la plus défendable ?",
        "wrong": [
          "Accepter la promesse, puisque la maintenance de nuit ne compte pas dans le chiffre de disponibilité",
          "Traiter les « neuf » comme du marketing",
          "Les serveurs uniques sont assez fiables"
        ],
        "x": "Les mathématiques de disponibilité sont impitoyables : les promesses doivent suivre l'architecture. La redondance, pas l'optimisme, livre les « neuf »."
      },
      "531f6c7f-b1fc-4523-8803-911615da9b6d": {
        "a": "3-2-1 : trois copies, deux supports différents, une hors site",
        "q": "La seule sauvegarde est sur le même SAN que la production. Refonte la plus défendable ?",
        "wrong": [
          "Ajouter un second SAN dans la même baie qui reflète le premier, pour qu'une panne de disque ou de contrôleur ne perde pas de données",
          "La garder sur le même SAN pour des restaurations plus rapides",
          "Garder une copie, puisqu'elle existe déjà"
        ],
        "x": "Une sauvegarde qui partage le sort de la production est une copie, pas un plan de reprise. La copie hors site est celle qui survit au feu, à l'inondation et au rançongiciel."
      },
      "767359c9-8949-47f8-8562-6bda6e3328c2": {
        "a": "Vraie rotation hors site — installation différente, récupération testée — parce que le bâtiment est la panne partagée",
        "q": "Les sauvegardes sur bande tournent vers une salle de stockage dans le même bâtiment. Changement le plus défendable ?",
        "wrong": [
          "Garder les bandes dans le même bâtiment, puisque la salle de stockage est ignifuge et à un autre étage",
          "Sauter la rotation hors site ; les bandes sont obsolètes",
          "Supposer que la salle protège les bandes"
        ],
        "x": "Feu, inondation et vol ne respectent pas les étages : hors site veut dire une autre zone de risque, et la récupération doit être prouvée, pas supposée."
      },
      "7a27c396-8779-46a9-98fb-d0f05da2d1b6": {
        "a": "Un plan de communication de crise avec responsables nommés, modèles et revue juridique",
        "q": "Une brèche frappe à minuit et personne ne sait qui notifie les clients ou les régulateurs. Préparation la plus défendable ?",
        "wrong": [
          "Laisser cela à l'équipe de relations publiques, qui gère toutes les communications externes et peut décider la nuit même",
          "Ne rien dire et espérer",
          "Laisser le PDG décider en direct"
        ],
        "x": "Les devoirs de notification ont des horloges : le plan nomme qui décide, qui écrit et qui appelle, avant l'appel de minuit."
      },
      "7d177600-edc2-4c72-b4f5-4cf51beda87c": {
        "a": "Tests de charge mensuels sous la charge réelle du bâtiment",
        "q": "Le générateur n'a jamais été testé en charge ; il « démarre bien ». Programme le plus défendable ?",
        "wrong": [
          "Le faire tourner à vide cinq minutes chaque semaine, puisqu'un générateur qui démarre de façon fiable portera la charge",
          "Le tester pendant la prochaine vraie panne",
          "Supposer les générateurs fiables"
        ],
        "x": "Les générateurs non testés sont le multiplicateur de panne classique : le test doit prouver qu'il porte la charge réelle, pas seulement qu'il tourne."
      },
      "87b99366-7c93-4169-acc6-7da286a18e0e": {
        "a": "Temps de reconstruction et risque d'erreur de lecture irrécupérable : passer à RAID 6/10 ou au codage d'effacement",
        "q": "La baie tourne en RAID 5 sur douze disques de 12 To. Préoccupation la plus défendable ?",
        "wrong": [
          "Ajouter un disque de rechange à chaud, pour qu'un disque en panne soit remplacé automatiquement et que la baie se reconstruise sans risque",
          "Traiter RAID 5 comme la norme",
          "De plus gros disques rendent RAID 5 plus sûr"
        ],
        "x": "Les reconstructions RAID 5 lisent chaque disque survivant : avec d'énormes disques, la reconstruction prend des jours, et un mauvais secteur y met fin. RAID 6/10 ou le codage d'effacement convient."
      },
      "a54d05bf-ec31-4f9c-8020-51e926c4947e": {
        "a": "Baisser les TTL bien avant la bascule",
        "q": "La bascule planifiée du centre de données est fixée, mais les TTL DNS sont de 24 heures. Préparation la plus défendable ?",
        "wrong": [
          "Baisser les TTL pendant la bascule elle-même, une fois le nouveau site confirmé fonctionnel",
          "Ignorer les TTL, puisque les changements DNS sont instantanés",
          "Laisser les TTL, puisqu'ils ne comptent pas"
        ],
        "x": "La mise en cache DNS obéit au TTL que vous avez publié hier : la vitesse de bascule se décide avant l'événement, pas pendant."
      },
      "a5f9a1e9-29b1-48af-90f1-e13ccad8011e": {
        "a": "Réplication continue des configurations ou reconstructions pilotées par IaC",
        "q": "Les configurations du site alternatif ont six mois de retard. Correction la plus défendable ?",
        "wrong": [
          "Mettre à jour les configurations du site alternatif pendant la bascule, une fois la production confirmée en panne",
          "Traiter les configurations périmées comme assez proches",
          "Les sites de reprise n'ont pas besoin de configurations actuelles"
        ],
        "x": "Basculer vers des configurations périmées échoue différemment mais également : le site de reprise doit suivre la production, automatiquement."
      },
      "aa96512f-8414-4f01-a5c5-c628554f3db2": {
        "a": "Les sites froids ne peuvent pas tenir un RTO de deux heures : utiliser un site chaud ou tiède, ou changer le RTO",
        "q": "Un site froid est choisi pour tenir un RTO de deux heures. Correction la plus défendable ?",
        "wrong": [
          "Garder le site froid, parce qu'il est moins cher et que l'équipe peut restaurer vite si l'équipement est commandé d'avance",
          "Renégocier le RTO après un sinistre, parce que le RTO peut être renégocié une fois le sinistre déclaré et les priorités clarifiées",
          "Deux heures suffisent largement pour un site froid, puisque l'équipe peut procurer l'équipement et restaurer les systèmes essentiels en deux heures"
        ],
        "x": "Froid veut dire bâtiment vide : procurer et restaurer en deux heures est une fiction. Le type de site doit correspondre au RTO que l'activité a signé."
      },
      "b3dbaf08-e698-4a62-b2ad-c028f7a4d73f": {
        "a": "Le processus de leçons apprises est cassé : les actions ont besoin de responsables, d'échéances et de vérification",
        "q": "La même cause racine a causé trois pannes cette année, et chaque post-mortem a recommandé la même correction. Lecture la plus défendable ?",
        "wrong": [
          "Les ingénieurs sont négligents et ont besoin d'une nouvelle formation aux procédures de changement",
          "Malchance",
          "Les post-mortems eux-mêmes sont la correction"
        ],
        "x": "Les incidents répétés sont un échec de gestion, pas technique : suivez chaque action jusqu'à la clôture ou le post-mortem était du théâtre."
      },
      "bbead82a-71c7-4448-8e66-2cf39a714821": {
        "a": "Augmenter la fréquence des sauvegardes (ou ajouter la réplication) pour tenir le RPO d'une heure",
        "q": "Le contrat exige un RPO d'une heure, mais les sauvegardes tournent chaque nuit. Changement le plus défendable ?",
        "wrong": [
          "Garder les sauvegardes nocturnes, puisqu'elles sont la norme de l'industrie, et expliquer l'écart à la prochaine revue de service",
          "Traiter le RPO comme une aspiration",
          "Renégocier le contrat à la baisse"
        ],
        "x": "Le RPO est la perte de données maximale que l'activité accepte : des sauvegardes nocturnes garantissent jusqu'à 24 heures de perte. Le calendrier doit satisfaire le contrat."
      },
      "bf5114fa-0d3f-4bcc-ae7e-a6755bb1f84d": {
        "a": "Des copies immuables ou hors ligne — air-gapped, Object Lock ou bande — qu'aucun identifiant compromis ne peut supprimer",
        "q": "Un rançongiciel a chiffré la production et les sauvegardes en ligne la même nuit. Refonte la plus défendable ?",
        "wrong": [
          "Sauvegarder plus souvent, pour que la dernière copie en ligne soit plus récente que le chiffrement, et garder les sauvegardes sur le réseau",
          "Garder les sauvegardes en ligne, puisque les restaurations hors ligne sont trop lentes",
          "Payer la rançon plus vite"
        ],
        "x": "Les sauvegardes en ligne vivent dans le rayon d'impact : le rançongiciel les chasse d'abord. L'immuabilité met la reprise hors de portée de l'attaquant."
      },
      "c68e73e4-1c8a-48b3-bc9c-e68f72a1ea09": {
        "a": "Exercices sur table, puis simulations, puis tests de bascule complète selon une cadence",
        "q": "Le plan de reprise a été écrit il y a trois ans et n'a jamais été testé. Programme le plus défendable ?",
        "wrong": [
          "Faire revoir et signer le plan à nouveau par l'équipe de direction, puisqu'il est bien écrit",
          "Éviter les tests, qui pourraient causer des pannes",
          "Le garder pour les catastrophes naturelles seulement"
        ],
        "x": "Les plans pourrissent : personnel, systèmes et fournisseurs ont tous changé. Les tests passent de la discussion à la simulation à la vraie bascule, selon le calendrier."
      },
      "da34e00c-b40d-4594-9994-bdde6209210d": {
        "a": "Chaque changement part avec un plan de retour arrière testé",
        "q": "Chaque fenêtre de changement manque d'un plan de retour arrière « parce que les retours arrière sont admettre l'échec ». Norme la plus défendable ?",
        "wrong": [
          "Corriger en avant à chaque changement, puisque les retours arrière gaspillent du temps et les bons ingénieurs en ont rarement besoin",
          "Traiter les retours arrière comme un échec, parce que traiter les retours arrière comme un échec décourage les changements nécessaires",
          "Les bons changements n'ont pas besoin de retour arrière, puisque les bons changements, bien testés, n'ont pas besoin de plan de retour arrière"
        ],
        "x": "Les changements échouent : la question est si l'échec est un retour arrière de 10 minutes ou un incident de 10 heures. Les plans de retour arrière sont obligatoires."
      },
      "e2e749f3-2676-4d49-bddf-230bd40a50ba": {
        "a": "Revoir et tester le plan après chaque changement d'architecture",
        "q": "Le plan de reprise a été mis à jour pour la dernière fois avant la migration cloud. Maintenance la plus défendable ?",
        "wrong": [
          "Mettre à jour le plan après le prochain incident, quand les écarts seront connus par l'expérience réelle",
          "Traiter le plan comme intemporel, parce que le plan reste valable tant que les objectifs de reprise ne changent pas",
          "Le cloud a rendu la reprise obsolète, puisque le cloud fournit la redondance et rend la reprise après sinistre obsolète"
        ],
        "x": "Les plans de reprise pourrissent à chaque migration : la cadence de revue doit suivre la cadence de changement, ou le plan est une fiction."
      },
      "e78909dc-fbc2-4a28-ab0d-18ba88285055": {
        "a": "Les instantanés ne sont pas des sauvegardes : copier vers un support séparé sur un site séparé",
        "q": "Les instantanés sont la seule « sauvegarde » — même baie, même site. Correction la plus défendable ?",
        "wrong": [
          "Les instantanés comptent comme sauvegardes, parce qu'ils peuvent restaurer tout fichier à un point antérieur rapidement",
          "Les instantanés sur la même baie conviennent",
          "Les instantanés battent les sauvegardes hors site"
        ],
        "x": "Un instantané est un pointeur, pas une copie : panne de baie, rançongiciel ou perte de site emporte les instantanés avec elle. Support séparé, site séparé."
      },
      "ee3ce63b-071b-425e-acc5-4804ae2bffb1": {
        "a": "Dimensionner l'onduleur pour ponter le temps de démarrage du générateur avec marge",
        "q": "L'onduleur tient dix minutes mais le générateur a besoin de vingt pour prendre la charge. Correction la plus défendable ?",
        "wrong": [
          "Garder dix minutes d'autonomie d'onduleur, puisque les générateurs démarrent plus vite en vraie panne",
          "Traiter dix minutes comme la norme, parce que dix minutes est la norme de l'industrie pour les onduleurs de centre de données",
          "Utiliser l'onduleur pour la protection contre les surtensions seulement, puisque sa vraie fonction est de filtrer les surtensions et non de ponter le démarrage du générateur"
        ],
        "x": "La résilience d'alimentation est une chaîne : l'onduleur couvre exactement le temps de démarrage du générateur plus une marge. Un pont de dix minutes sur un écart de vingt est une panne."
      },
      "f6b42eb5-6618-43ee-8fbe-27e6c6cc9fa8": {
        "a": "Tests de restauration planifiés — une sauvegarde sans restauration testée est une prière",
        "q": "Les sauvegardes se terminent chaque nuit et rapportent un succès, mais personne n'en a jamais restauré une. Programme le plus défendable ?",
        "wrong": [
          "Compter sur les rapports de succès nocturnes, qui confirment que chaque tâche a écrit ses données sans erreurs",
          "Supposer que les restaurations fonctionnent toujours, parce que les restaurations réussissent toujours quand les sauvegardes rapportent un succès",
          "Éviter les tests de restauration pour protéger la production, puisque tester les restaurations risque de perturber la production et de consommer des ressources"
        ],
        "x": "Les rapports de succès mesurent l'écriture, pas la lecture : les restaurations échouent sur la corruption, les clés manquantes et les mauvaises procédures. Testez la lecture."
      },
      "f818c3ff-3090-422c-8eb9-6abebb0b6eaf": {
        "a": "Paire HA ou anycast — la porte d'entrée ne peut pas être un point de panne unique",
        "q": "Le répartiteur de charge est une instance unique devant tout. Correction la plus défendable ?",
        "wrong": [
          "Garder un seul répartiteur de charge mais le surveiller de près et garder une configuration de rechange prête à déployer",
          "En garder un par simplicité, parce qu'un seul répartiteur simplifie l'exploitation et réduit les coûts de licence",
          "Le remplacer par du DNS round-robin, puisque le DNS peut répartir les demandes entre les serveurs sans équipement supplémentaire"
        ],
        "x": "Chaque demande traverse le répartiteur de charge : sa panne est la panne de tout le monde. Des répartiteurs redondants avec contrôles de santé règlent cela."
      },
      "fc695be9-4a92-491c-8a8f-df826214f150": {
        "a": "Formation croisée plus runbooks testés — le facteur bus de un est une panne en attente de vacances",
        "q": "Une seule ingénieure sait restaurer les sauvegardes, et elle est en vacances. Correction la plus défendable ?",
        "wrong": [
          "Compter sur l'ingénieure joignable par téléphone en vacances, et la payer pour tout temps qu'elle y passe",
          "Sauter la documentation comme frais généraux, parce que la documentation est un frais général qui ne sert qu'aux auditeurs",
          "Annuler ses vacances, puisque ses vacances peuvent être déplacées quand un incident de restauration survient"
        ],
        "x": "La reprise ne peut pas dépendre de la mémoire d'une personne : documentez la procédure, formez une seconde paire de mains, testez ensemble."
      },
      "fffe6160-bdf3-41d0-8aae-ba582f465fd0": {
        "a": "Restaurer depuis des sauvegardes propres et vérifiées ; le paiement est une décision juridique et métier, pas un raccourci",
        "q": "Après un rançongiciel, le directeur financier demande s'il faut simplement payer. Réponse la plus défendable ?",
        "wrong": [
          "Payer, parce que c'est plus rapide que restaurer et que l'assureur remboursera la rançon",
          "Payer en versements",
          "Supposer que l'assurance couvre cela"
        ],
        "x": "Payer achète de l'incertitude : les déchiffreurs échouent, les données sont déjà volées, et les payeurs sont re-ciblés. Les sauvegardes testées sont la réponse."
      }
    },
    "summary": "Sauvegardes, DR, RTO/RPO et HA sous forme de scénarios de type examen. (Domaine 3.0)",
    "title": "Architecture de sécurité : scénarios de résilience et de reprise"
  },
  "secplus-concepts-scenarios": {
    "cards": {
      "009703fe-6597-4927-aa03-0633a5d7bbe4": {
        "a": "Séparer construction et déploiement : une autre personne ou une approbation de pipeline publie les changements",
        "q": "Un développeur qui écrit du code le déploie aussi directement en production. Séparation la plus défendable ?",
        "wrong": [
          "Donner au développeur un second compte utilisé seulement pour les déploiements, pour que construction et déploiement soient des identités séparées",
          "Faire confiance aux développeurs seniors pour les deux, parce qu'on peut faire confiance aux développeurs seniors pour déployer leur propre code",
          "Faire envoyer un e-mail au développeur avant de déployer, puisqu'un e-mail avant le déploiement crée une trace suffisante de la publication"
        ],
        "x": "La séparation des tâches signifie que personne ne peut à la fois créer et publier un changement — elle bloque la fraude et la panne « oups, ça marchait sur mon portable »."
      },
      "0bc1d3cf-7554-4129-ba0d-1ae635a18ebd": {
        "a": "Préventive : elle arrête l'usage non autorisé avant qu'il arrive",
        "q": "L'équipe de risque demande si une politique de verrouillage d'écran est préventive ou détective. Classification la plus défendable, et pourquoi ça compte ?",
        "wrong": [
          "Détective, parce qu'elle remarque qu'un utilisateur est devenu inactif et enregistre l'événement",
          "La distinction n'est qu'académique, parce que la distinction entre préventif et détectif n'est qu'académique",
          "Tous les contrôles sont préventifs, puisque tous les contrôles finissent par prévenir quelque chose d'une façon ou d'une autre"
        ],
        "x": "Les contrôles se classent par fonction (préventif/détectif/correctif) et nature (technique/administratif/physique) : une analyse d'écarts qui ne trouve que des contrôles détectifs a trouvé un vrai écart."
      },
      "0ee966bc-6748-4dfc-8ac6-192ebe7fb158": {
        "a": "Authentification renforcée et re-validation de session sur les actions sensibles",
        "q": "Les utilisateurs s'authentifient une fois le matin et restent de confiance toute la journée, y compris sur le système financier. Resserrement le plus défendable ?",
        "wrong": [
          "Déconnecter tout le monde chaque heure, pour qu'un jeton de session volé soit valable au plus soixante minutes",
          "Des sessions plus longues améliorent la productivité",
          "Une invite MFA par an suffit, parce qu'une seule invite MFA par an suffit à prouver l'identité des utilisateurs"
        ],
        "x": "La validation continue est un pilier de la confiance zéro : une session détournée à 10 h hérite de la confiance du matin sauf si les actions sensibles re-vérifient."
      },
      "11242afa-e1b4-4cb7-95e2-441c91fa41e5": {
        "a": "Mesures compensatoires : l'isoler sur son propre segment, n'autoriser l'accès que via un hôte de rebond, et le surveiller fortement",
        "q": "La succursale utilise un système de pointeuse vieux de dix ans qui ne peut pas faire de MFA et ne peut pas être corrigé. Les finances ne financeront pas un remplacement cette année. Approche la plus défendable ?",
        "wrong": [
          "Le laisser sur le réseau principal, puisqu'il fonctionne et n'a jamais été attaqué en dix ans",
          "Le déconnecter et utiliser des feuilles de temps papier",
          "L'ouvrir à Internet pour le fournisseur"
        ],
        "x": "Quand le contrôle idéal est impossible, les mesures compensatoires réduisent le risque à un niveau acceptable : l'isolation plus la surveillance contient ce que le correctif et le MFA auraient empêché."
      },
      "1169a5ec-508e-4e3d-90a4-2fd43fd0318e": {
        "a": "La confiance n'est pas l'enjeu : les identifiants se font voler, et le moindre privilège limite les dégâts",
        "q": "Un stagiaire demande pourquoi l'entreprise se soucie du « moindre privilège » quand tout le monde est de confiance. Explication la plus défendable ?",
        "wrong": [
          "Le personnel de confiance n'a pas besoin de contrôles d'accès, puisque les contrôles existent pour arrêter les employés malveillants",
          "Le moindre privilège ralentit trop le travail",
          "Les admins sont exemptés, parce que les administrateurs ont besoin d'un accès complet pour faire leur travail"
        ],
        "x": "Le moindre privilège suppose que les identifiants seront volés : les dégâts sont bornés par ce que le compte pouvait joindre. Le personnel « de confiance » se fait aussi hameçonner."
      },
      "17b12e9a-3b07-4242-b0e6-aedaa34b6269": {
        "a": "Badges individuels à chaque entrée, y compris le quai de chargement",
        "q": "Le centre de données a installé des bornes, un sas et des lecteurs de badge — mais la porte du quai de chargement est sur un code partagé. Correction la plus défendable ?",
        "wrong": [
          "Changer le code partagé du quai chaque mois et le donner seulement à l'équipe de livraison",
          "Les codes partagés conviennent aux quais, parce que les codes partagés conviennent aux quais de chargement peu fréquentés",
          "Retirer la porte du quai, puisque retirer la porte du quai élimine le problème d'accès entièrement"
        ],
        "x": "La responsabilité exige l'attribution : un code partagé authentifie « quelqu'un avec le code », ce qui n'est aucune authentification pour la réponse aux incidents."
      },
      "23960c76-1332-41b7-86f2-e74fa1ebb9d7": {
        "a": "Décrire les trois rôles : le moteur décide, l'administrateur configure, le point d'application autorise ou bloque",
        "q": "Un appel d'offres fournisseur demande le « moteur de politique, l'administrateur de politique et le point d'application de politique » de votre conception confiance zéro. Façon la plus défendable de répondre ?",
        "wrong": [
          "Expliquer qu'un appareil remplit les trois fonctions, et nommer le produit utilisé",
          "Ce sont trois noms de marque pour un pare-feu",
          "La confiance zéro n'a pas de tels composants"
        ],
        "x": "NIST SP 800-207 divise le travail : le moteur de politique évalue la confiance, l'administrateur pousse la configuration, et les points d'application (agents, passerelles) exécutent autoriser/refuser."
      },
      "33c5ce52-fe68-483c-8b95-da63bc357402": {
        "a": "La journalisation a échoué : le lecteur a authentifié mais n'a pas journalisé",
        "q": "Le lecteur de badge ouvre la porte mais le journal d'audit ne montre aucune entrée pour un visiteur qui était à l'intérieur. Quel élément AAA a échoué, et quelle est la correction ?",
        "wrong": [
          "L'authentification a échoué, donc les badges visiteurs devraient être remplacés",
          "L'autorisation a échoué, donc les règles de porte devraient être reprogrammées",
          "Rien n'a échoué, puisque le visiteur était escorté"
        ],
        "x": "L'AAA se divise en trois jambes : le badge a authentifié, la porte a autorisé, mais la journalisation (le registre) a échoué. Un événement d'accès que personne ne peut reconstruire est un écart."
      },
      "3710b180-f6dd-4d86-8305-70e894fb181b": {
        "a": "Alarme surveillée sur le mouvement dans les zones restreintes plus images conservées",
        "q": "Les images de vidéosurveillance ne sont revues qu'après les incidents. Chemin de mise à niveau le plus défendable ?",
        "wrong": [
          "Installer plus de caméras pour que chaque zone soit couverte et les images gardées plus longtemps",
          "Compter sur les caméras comme dissuasion",
          "Supprimer les vieilles images pour économiser le disque, parce que supprimer les vieilles images économise le disque et réduit l'exposition"
        ],
        "x": "Les caméras que personne ne regarde sont forensiques, pas protectrices : associez l'enregistrement à des alertes en temps réel sur les zones qui comptent."
      },
      "3a3a3004-6bb1-4dcf-81d9-e349391b946f": {
        "a": "Tourner entre les rôles avec des passations documentées et un chevauchement",
        "q": "La rotation des postes est proposée pour le SOC mais les analystes craignent de perdre l'expertise. Mise en œuvre la plus défendable ?",
        "wrong": [
          "Garder chacun dans sa spécialité, puisque l'expertise compte plus que la rotation pour les analystes SOC",
          "Faire tourner les gens hors de l'entreprise",
          "Faire tourner les dirigeants seulement, parce que seuls les dirigeants ont besoin de comprendre plusieurs rôles dans l'organisation"
        ],
        "x": "La rotation est à la fois un contrôle de sécurité et une pratique de résilience : elle empêche la dépendance à une personne et expose les processus qui ne fonctionnent que dans la tête d'une personne."
      },
      "3de40785-c9f4-47d8-858a-240e92d038c1": {
        "a": "La défense en profondeur signifie des couches différentes de types de contrôles différents, pas deux boîtes identiques",
        "q": "Le conseil veut la « défense en profondeur » mais le budget couvre un projet. Le RSSI propose d'ajouter un second pare-feu derrière le premier, du même fournisseur. Correction la plus défendable ?",
        "wrong": [
          "Deux pare-feux sont la défense en profondeur, tant que les deux ont leurs signatures mises à jour chaque jour",
          "Dépenser pour le pare-feu le plus cher",
          "Une couche de classe entreprise suffit"
        ],
        "x": "Deux pare-feux identiques échouent identiquement au même exploit. La vraie profondeur superpose des types de contrôles différents — préventif, détectif, correctif — sur réseau, poste, identité et données."
      },
      "6b5388d3-8fec-4e0c-8214-d9d38043e2b2": {
        "a": "Vacances obligatoires : quelqu'un d'autre fait la paie pendant deux semaines consécutives",
        "q": "L'administratrice de la paie a traité chaque paie seule pendant six ans et résiste aux vacances. Contrôle le plus défendable ?",
        "wrong": [
          "La laisser continuer à travailler, puisque six ans de paies fiables prouvent qu'on peut lui faire confiance",
          "Lui donner une prime à la place",
          "Déplacer la paie vers une nouvelle embauche, parce qu'une nouvelle embauche apporterait un regard frais sur le processus de paie"
        ],
        "x": "Les vacances obligatoires sont un contrôle détectif — la fraude qui a besoin de la présence du fraudeur pour se maintenir se brise quand il est parti."
      },
      "72da92b5-f845-42b1-a5bd-777690feeb34": {
        "a": "Vraie revue : évaluation des risques par changement, preuve de test et plan de retour arrière",
        "q": "Le comité consultatif des changements tamponne les changements de pare-feu en masse chaque vendredi. Réforme la plus défendable ?",
        "wrong": [
          "Approuver les changements plus vite pour aider l'activité, et revoir ceux qui causent des problèmes après coup",
          "Sauter le comité pour les changements de sécurité, parce que le comité ralentit les changements de sécurité urgents",
          "Dissoudre le comité, puisque le comité ne fait que tamponner les changements sans vraie revue"
        ],
        "x": "La gestion des changements est un contrôle préventif : les changements non revus sont la façon dont les pannes et les portes dérobées partent. Chaque changement a besoin d'une revue de risque et d'un plan de retour arrière."
      },
      "768958f7-bf15-4c03-9f4b-8563bd70e32d": {
        "a": "Le propriétaire des données le classe, et l'accès est limité à ceux qui ont besoin de savoir",
        "q": "Un partage de fichiers contient « salary_2024_final_FINAL.xlsx » visible par toute l'entreprise. Correction de classification la plus défendable ?",
        "wrong": [
          "L'informatique décide de sa sensibilité, puisqu'elle gère le partage de fichiers et ses permissions",
          "Le laisser visible pour la transparence, parce que la transparence sur les salaires favorise la confiance dans l'entreprise",
          "Renommer le fichier pour le cacher, puisque renommer le fichier suffit à le cacher des employés curieux"
        ],
        "x": "La classification commence avec le propriétaire des données — le côté métier qui comprend la valeur des données — et le « besoin de savoir » limite l'accès à ceux qui ont un but légitime."
      },
      "809fa60c-2555-49de-a6fb-ec0e3de2fe6a": {
        "a": "Refus par défaut avec autorisations explicites et documentées",
        "q": "La base de règles du pare-feu a dix ans, 3 000 règles, personne ne sait ce que la moitié fait. Principe de reconstruction le plus défendable ?",
        "wrong": [
          "Migrer les 3 000 règles telles quelles, par sécurité, et les revoir après la migration",
          "Autorisation par défaut avec blocages pour les IP connues mauvaises",
          "Retirer le pare-feu et utiliser des pare-feux d'hôte"
        ],
        "x": "Le refus implicite est le défaut sûr : tout ce qui n'est pas explicitement permis est bloqué. Une décennie d'autorisations accumulées est la façon dont les attaquants traversent les pare-feux « d'entreprise »."
      },
      "88404247-88c9-4c81-a2f3-3676adc8245d": {
        "a": "Segmentation avec refus implicite entre zones de confiance",
        "q": "Un test d'intrusion trouve que le Wi-Fi invités peut joindre le VLAN finances. Principe de conception le plus défendable violé ?",
        "wrong": [
          "Le pare-feu est mal configuré, donc le réseau invités devrait le contourner entièrement",
          "Les invités ont parfois besoin d'accès aux finances",
          "Le Wi-Fi est intrinsèquement non sécurisé, parce que le Wi-Fi est intrinsèquement non sécurisé et ne peut pas être segmenté"
        ],
        "x": "La segmentation du réseau impose le moindre privilège à la couche réseau : la route par défaut de la zone invités devrait être Internet, jamais les segments internes."
      },
      "8aa1ea05-c4aa-41fe-a95d-2217120cb0e6": {
        "a": "Approbations signées et ticketées d'un approbateur nommé",
        "q": "Les demandes de changement de pare-feu sont approuvées par e-mail par quiconque est en ligne. Contrôle d'approbation le plus défendable ?",
        "wrong": [
          "L'approbation par e-mail d'un gestionnaire suffit, puisque l'e-mail montre qui a approuvé et quand",
          "L'approbation verbale est plus rapide, parce que l'approbation verbale est plus rapide et que les gestionnaires se connaissent",
          "Les approbations ralentissent la sécurité, puisque les approbations ralentissent la sécurité et retardent les changements urgents"
        ],
        "x": "La non-répudiation signifie que l'approbateur ne peut pas le nier plus tard : les approbations ont besoin d'identité, d'horodatage et d'un registre — « quiconque était en ligne » n'est rien de tout cela."
      },
      "9074e105-96f3-49b0-9fad-b69f30e26703": {
        "a": "Le traiter comme compromis : l'effacer, faire tourner ses identifiants et jetons, et revoir ses accès",
        "q": "Le principe « supposer la brèche » est adopté. Un portable de vente est volé dans un hôtel. Réponse la plus défendable ?",
        "wrong": [
          "L'effacer à distance et fermer l'incident, puisque l'effacement retire toutes les données de l'appareil",
          "Ne rien faire, puisqu'il avait le chiffrement de disque, parce que le chiffrement de disque rend le portable volé inutile à un voleur",
          "Attendre de voir si quelque chose arrive, puisqu'il vaut mieux attendre de voir si des accès suspects apparaissent dans les journaux"
        ],
        "x": "Supposer la brèche veut dire agir comme si l'attaquant avait déjà accès : une commande d'effacement peut ne jamais arriver, mais des identifiants tournés sont inutiles à un voleur de toute façon."
      },
      "b2e4050b-32d2-48b1-a6f7-54f3a286b6ac": {
        "a": "La biométrie ne peut pas être révoquée : protéger les gabarits et ne jamais l'utiliser comme seul facteur",
        "q": "L'entreprise veut déployer la biométrie pour le centre de données. Précaution d'enrôlement la plus défendable ?",
        "wrong": [
          "Les empreintes digitales ne peuvent pas être devinées, donc un seul facteur biométrique suffit pour le centre de données",
          "Stocker les gabarits dans un dossier partagé, parce que les gabarits biométriques peuvent être stockés comme des mots de passe ordinaires",
          "La biométrie remplace entièrement les mots de passe, puisque la biométrie remplace entièrement les mots de passe et les autres facteurs"
        ],
        "x": "Vous avez dix doigts et deux yeux pour la vie — une biométrie compromise est compromise pour toujours. Traitez les gabarits comme des données de grande valeur et jamais comme facteur unique."
      },
      "b6aa26e9-c7cf-433c-8a4f-57983d364ad0": {
        "a": "Les placer là où aucun utilisateur ou processus légitime ne les toucherait jamais",
        "q": "Des honeytokens sont proposés : de faux identifiants plantés dans l'environnement. Déploiement le plus défendable ?",
        "wrong": [
          "Les planter dans la boîte de réception du PDG, puisque les attaquants ciblent toujours les dirigeants d'abord",
          "Dire à tout le personnel où ils sont",
          "Les utiliser à la place du SIEM, parce que les honeytokens peuvent remplacer le SIEM comme moyen de détection principal"
        ],
        "x": "Le leurre fonctionne quand les faux positifs sont près de zéro : un honeytoken dans un vrai flux vous alerte sur votre propre personnel. Mettez-le en territoire d'attaquant seulement."
      },
      "c42ed88b-a0dc-4ba9-9942-236e156e620f": {
        "a": "Identité forte partout d'abord — MFA sur chaque compte et application, avant de toucher au réseau",
        "q": "Votre entreprise fait encore confiance à tout ce qui est dans le réseau de bureau : pas de MFA sur les applications internes, VLAN plats, partages de fichiers ouverts à tous. Le PDG demande où une migration vers la confiance zéro devrait commencer. Premier geste le plus défendable ?",
        "wrong": [
          "Reconstruire d'abord le réseau en de nombreux VLAN, puisque la segmentation est le fondement de la confiance zéro",
          "Acheter un appareil NAC et appeler cela confiance zéro, parce qu'un appareil NAC peut appliquer la confiance zéro sans toucher aux comptes",
          "Mettre un plus gros pare-feu à la périphérie Internet"
        ],
        "x": "L'identité est le nouveau périmètre : sans authentification forte, la segmentation du réseau ne fait que réarranger qui l'attaquant usurpe. Le MFA tue le chemin de réutilisation d'identifiants que les réseaux plats invitent."
      },
      "d66ee4b2-ddd6-49bb-9070-8de1536b56f4": {
        "a": "L'obscurité n'est pas un contrôle : corrigez l'authentification",
        "q": "Un ingénieur propose de cacher le panneau d'administration à une URL aléatoire au lieu de corriger son authentification cassée. Réponse la plus défendable ?",
        "wrong": [
          "Cacher l'URL est un contrôle principal valable si le chemin est assez long et aléatoire",
          "Retirer le panneau d'administration entièrement, parce que retirer le panneau d'administration élimine la surface d'attaque entièrement",
          "Garder l'URL secrète et laisser l'authentification, puisque l'URL secrète suffit à tenir les attaquants à l'écart du panneau"
        ],
        "x": "La sécurité par l'obscurité échoue au moment où le secret fuit — et les scanners trouvent les chemins « cachés » en minutes. Elle peut compléter de vrais contrôles mais jamais les remplacer."
      },
      "d6e186fd-6839-4a4d-b385-5242a30bc02c": {
        "a": "Un sas ou un tourniquet avec badgeage imposé à chaque entrée",
        "q": "Le nouveau bureau a une porte latérale calée ouverte pour les fumeurs, contournant le lecteur de badge. Correction physique la plus défendable ?",
        "wrong": [
          "Mettre une affiche demandant aux gens de fermer la porte, et rappeler aux fumeurs à la prochaine réunion du personnel",
          "Retirer le lecteur de badge",
          "Autoriser l'accès par la porte d'entrée seulement les week-ends"
        ],
        "x": "Le contrôle d'accès physique échoue à la porte la plus faible : le talonnage défait un lecteur à 50 000 $ en secondes. Imposez le badgeage à toutes les entrées, sans exception."
      },
      "dbd84aba-a263-4678-a84d-62b0655b050d": {
        "a": "La jambe journalisation de l'AAA : les événements SSO doivent alimenter le SIEM avec des alertes",
        "q": "Le nouveau déploiement SSO couvre l'authentification mais personne n'a planifié où vont les journaux. Écart le plus défendable à fermer ?",
        "wrong": [
          "Le SSO remplace le besoin de journalisation, parce que chaque connexion est déjà vérifiée par MFA chez l'IdP",
          "Exporter les journaux chaque trimestre pour les auditeurs",
          "Laisser les journaux au fournisseur IdP, parce que le fournisseur IdP conserve les journaux et peut les fournir sur demande"
        ],
        "x": "L'AAA est authentification, autorisation et journalisation : sans journalisation, vous ne pouvez pas détecter l'abus d'identifiants valides — exactement le scénario que le SSO centralise."
      },
      "e1c6303a-f8d3-4744-8ed4-4e4f2c200d36": {
        "a": "Aucun contournement unilatéral : les urgences utilisent un second approbateur prédéfini, parce que le contournement est le chemin d'attaque",
        "q": "Les virements au-dessus de 50 000 $ exigent une approbation à deux personnes, mais le directeur financier peut passer outre seul « en urgence ». Correction la plus défendable ?",
        "wrong": [
          "Garder le contournement du directeur financier, parce que les urgences exigent de la vitesse et qu'il est l'approbateur le plus senior",
          "Relever le seuil à 500 000 $",
          "Retirer les approbations pour accélérer"
        ],
        "x": "Le double contrôle échoue au moment où une personne peut le contourner — ingénieurs sociaux et fraudeurs visent tous droit le processus d'exception."
      }
    },
    "summary": "Zero trust, types de contrôles, AAA et contrôles physiques dans des décisions réelles.",
    "title": "Concepts de sécurité : scénarios"
  },
  "secplus-crypto-scenarios": {
    "cards": {
      "046a4c93-1a28-4fb4-9224-50cc9a4839ec": {
        "a": "AES-256 pour les données, avec la clé de données enveloppée asymétriquement ou par un KMS",
        "q": "Des sauvegardes de base de données de 4 To doivent être chiffrées. Approche la plus défendable ?",
        "wrong": [
          "Chiffrer directement toute la sauvegarde de 4 To en RSA avec la clé publique du serveur de sauvegarde",
          "XOR les données avec un long mot de passe",
          "La compresser, ce qui la chiffre aussi, parce que la compression rend les données illisibles et donc effectivement chiffrées"
        ],
        "x": "Les chiffrements symétriques traitent les données en masse ; l'asymétrique traite la distribution des clés. Chiffrer 4 To directement en RSA est absurde ; l'hybride est le motif standard."
      },
      "2e12f0e8-ddcc-4be4-8d46-e0418d740bb1": {
        "a": "Le désactiver : segmenter les clients hérités et leur donner un chemin de migration",
        "q": "TLS 1.0 est encore activé « pour les clients hérités ». Action la plus défendable ?",
        "wrong": [
          "Garder TLS 1.0 activé pour la compatibilité, puisqu'une poignée de clients le négocient encore",
          "Activer aussi SSL 3.0 pour les plus vieux clients, parce qu'activer aussi SSL 3.0 aiderait les plus vieux clients à se connecter",
          "Déplacer les clients hérités vers HTTP en clair, puisque déplacer les clients hérités vers HTTP en clair simplifie leur migration"
        ],
        "x": "TLS 1.0 a des faiblesses connues (BEAST et plus). Le garder pour une poignée de clients expose tous ceux qui négocient à la baisse vers lui."
      },
      "316bd64a-21ce-4af5-9bbe-795377965c0b": {
        "a": "Surveiller les journaux Certificate Transparency pour vos domaines et alerter sur les émissions inattendues",
        "q": "Comment l'entreprise devrait-elle détecter les certificats émis frauduleusement pour ses domaines ?",
        "wrong": [
          "Vérifier le certificat du site à la main chaque matin et comparer son empreinte à celle d'hier",
          "Laisser la surveillance CT à la CA",
          "Acheter plus de certificats pour écarter les faux"
        ],
        "x": "Les journaux CT rendent toute émission publique visible : les surveiller attrape les certificats mal émis ou obtenus par un attaquant pour vos noms."
      },
      "35d61e19-7104-437f-8933-cd4a4b0f3a5e": {
        "a": "HMAC avec une clé partagée — intégrité plus authenticité de l'expéditeur",
        "q": "Les fichiers journaux doivent prouver qu'ils n'ont pas été altérés en transit vers le SIEM. Mécanisme le plus défendable ?",
        "wrong": [
          "Une somme de contrôle MD5 envoyée avec chaque lot de journaux, que le SIEM recalcule et compare",
          "Un zip protégé par mot de passe des journaux, parce qu'un zip protégé par mot de passe garantit que les journaux n'ont pas été altérés",
          "Faire confiance au réseau interne"
        ],
        "x": "Une empreinte simple ne prouve rien sur qui l'a envoyée ; HMAC lie le contrôle d'intégrité à un secret que seul l'expéditeur détient."
      },
      "3d02b2a9-2d29-47fe-9abf-0186a646e760": {
        "a": "Signer les artefacts avec une clé détenue par le pipeline et vérifier la signature avant le déploiement",
        "q": "Les versions publiées doivent prouver qu'elles viennent du pipeline de construction. Mécanisme le plus défendable ?",
        "wrong": [
          "Publier les sommes de contrôle SHA-256 de chaque version sur l'intranet pour qu'Ops les compare avant de déployer",
          "Faire confiance à tout ce qui vient du serveur de construction, parce qu'on peut faire confiance à tout ce qui vient du serveur de construction interne",
          "Envoyer les binaires par e-mail aux opérations, puisque envoyer les binaires par e-mail aux opérations crée une trace de livraison"
        ],
        "x": "La signature de code donne authenticité et intégrité : le déploiement fait confiance à la signature, pas au chemin réseau que l'artefact a parcouru."
      },
      "3fb657b8-3932-43b4-aa84-d2a826c73df8": {
        "a": "Le remplacer par un long jeton d'un générateur aléatoire cryptographiquement sûr",
        "q": "Le flux de réinitialisation de mot de passe génère des jetons avec MD5 de l'horodatage. Correction la plus défendable ?",
        "wrong": [
          "Ajouter un sel secret au MD5 de l'horodatage, pour que les attaquants ne puissent pas reproduire le jeton",
          "Garder MD5, puisque c'est une empreinte",
          "Rendre les jetons plus courts pour l'utilisabilité, parce que des jetons plus courts sont plus faciles à taper pour les utilisateurs"
        ],
        "x": "Les jetons de réinitialisation doivent être imprévisibles : MD5-de-l'horodatage est prévisible pour quiconque sait à peu près quand il a été émis. Utilisez la source aléatoire du système."
      },
      "40754308-a006-490d-b65d-f99435694af4": {
        "a": "Chiffrement de disque complet avec TPM plus PIN",
        "q": "Les portables ont des mots de passe de système mais pas de chiffrement de disque. Mise à niveau la plus défendable ?",
        "wrong": [
          "Mettre un mot de passe BIOS sur chaque portable pour que le disque ne puisse pas être démarré par quelqu'un d'autre",
          "Exiger des mots de passe de système plus longs, parce que des mots de passe de système plus longs compensent l'absence de chiffrement",
          "Sauter le chiffrement comme trop lent, puisque le chiffrement de disque ralentit les portables et nuit à la productivité"
        ],
        "x": "Un mot de passe de système est une porte logicielle sur un système en marche ; retirez le disque et elle disparaît. Le FDE avec des clés liées au matériel protège les données au repos."
      },
      "49025397-be47-467d-9306-a21573158548": {
        "a": "Une cérémonie de clé avec témoins sur du matériel hors ligne (un HSM), avec garde partagée",
        "q": "Les clés racines de la nouvelle CA sont générées sur le portable d'un admin « pour gagner du temps ». Processus le plus défendable ?",
        "wrong": [
          "Générer la clé racine dans un KMS cloud, qui est plus rapide et déjà validé FIPS",
          "Les portables conviennent à la génération de clés",
          "Traiter les cérémonies comme du théâtre"
        ],
        "x": "Une clé racine compromise compromet tout ce qu'elle signe jamais. Les cérémonies avec témoins, matériel hors ligne et garde partagée rendent la génération digne de confiance."
      },
      "4f8dbc57-9e9f-4d03-878d-b0af847e0afe": {
        "a": "Déployer une CA interne, distribuer sa racine aux appareils gérés et émettre de bons certificats",
        "q": "Le portail RH interne utilise un certificat auto-signé et le personnel clique à travers les avertissements chaque jour. Correction la plus défendable ?",
        "wrong": [
          "Dire au personnel que les avertissements sont attendus pour ce portail, et ajouter une note à la formation de sensibilisation",
          "Déplacer le portail vers l'Internet public",
          "Configurer les navigateurs pour cacher les erreurs de certificat, parce que configurer les navigateurs pour cacher les erreurs élimine la fatigue des avertissements"
        ],
        "x": "La fatigue des avertissements est la vraie vulnérabilité : un personnel entraîné à cliquer à travers les avertissements de certificat cliquera aussi à travers un vrai MITM. La PKI interne retire les avertissements légitimement."
      },
      "548c53a1-c03a-4747-9994-ed3c0e6cf327": {
        "a": "S/MIME ou PGP avec des clés gérées et une histoire claire de récupération de clés",
        "q": "Les dirigeants veulent un « e-mail chiffré » pour les documents du conseil. Déploiement le plus défendable ?",
        "wrong": [
          "Marquer l'objet CONFIDENTIEL pour que les passerelles de messagerie appliquent la bonne protection",
          "Mettre les membres du conseil en copie cachée",
          "Utiliser des comptes Gmail personnels, parce que les comptes Gmail personnels offrent déjà un chiffrement suffisant"
        ],
        "x": "Le vrai chiffrement d'e-mail a besoin de gestion des clés : émission, révocation, récupération et formation. Une bannière ne change rien à qui peut lire le message."
      },
      "6c1573aa-401d-40b7-86f7-5aa9fc27fc18": {
        "a": "Récupération de clé M-of-N : clé partagée pour que M dépositaires sur N puissent la reconstruire",
        "q": "Les sauvegardes chiffrées ont besoin de récupération de clé si l'admin part, mais personne ne devrait détenir les clés seul. Conception la plus défendable ?",
        "wrong": [
          "Donner au PDG une copie de chaque clé de sauvegarde, stockée dans un coffre dans son bureau",
          "Envoyer les clés par e-mail à toute l'équipe",
          "Pas de séquestre ; espérer que personne ne parte"
        ],
        "x": "Le séquestre doit survivre au départ et à la compromission : M-of-N signifie qu'aucun dépositaire unique ne peut abuser des clés, et l'organisation ne peut pas être verrouillée par une absence."
      },
      "6fcc28fc-b7bc-4747-81dc-caf37f104cdc": {
        "a": "Passer à un mode authentifié comme AES-GCM, ou ajouter un HMAC (chiffrer-puis-MAC)",
        "q": "L'application chiffre les jetons de session avec AES-CBC et sans MAC. Correction la plus défendable ?",
        "wrong": [
          "Passer au mode ECB, qui n'a pas d'IV et ne peut donc pas être attaqué par les erreurs de padding",
          "Garder CBC tel quel, parce que garder CBC tel quel évite de changer un système qui fonctionne",
          "Chiffrer deux fois avec CBC, puisque chiffrer deux fois avec CBC compense l'absence de MAC"
        ],
        "x": "CBC sans intégrité laisse les attaquants altérer le texte chiffré et apprendre le texte clair par des oracles d'erreur. Le chiffrement authentifié est la norme."
      },
      "89f36739-97ed-4729-ad69-8c6e7d113021": {
        "a": "Agilité crypto : inventorier où chaque algorithme est utilisé, préférer les options hybrides post-quantiques où disponibles, planifier la migration",
        "q": "Le conseil demande au sujet des ordinateurs quantiques cassant le chiffrement. Stratégie la plus défendable ?",
        "wrong": [
          "Doubler chaque longueur de clé maintenant, ce qui suffit pour rester devant tout ordinateur quantique",
          "L'ignorer ; le quantique est à des décennies",
          "Tout migrer vers des algorithmes non testés maintenant"
        ],
        "x": "Migrer en panique est aussi mauvais que l'ignorer : l'agilité — la capacité d'échanger les algorithmes — plus un inventaire est la posture défendable pendant que les normes se stabilisent."
      },
      "8cd2e933-be72-4ef7-9d6e-810c98cc6093": {
        "a": "Rotation planifiée plus rotation pilotée par événements (départ du personnel, compromission suspectée), automatisée",
        "q": "Les clés de chiffrement tournent « quand quelqu'un s'en souvient ». Programme de rotation le plus défendable ?",
        "wrong": [
          "Faire tourner les clés chaque jour à la main, pour qu'aucune clé ne serve plus d'un jour",
          "Les clés n'ont jamais besoin de rotation",
          "Tourner seulement quand les auditeurs le demandent"
        ],
        "x": "La rotation limite la valeur d'une clé volée : planifiez-la comme les correctifs, déclenchez-la comme la réponse aux incidents, et automatisez les deux."
      },
      "92555ecb-e5cc-4c60-8072-631a6f63c7dd": {
        "a": "Un module de sécurité matériel — opérations de clé résistantes à l'altération, validées FIPS",
        "q": "Les clés de carte de paiement ont besoin de la protection la plus forte pour PCI. Stockage le plus défendable ?",
        "wrong": [
          "Un fichier de configuration lisible seulement par le compte de service de paiement, sur un disque chiffré",
          "Garder les clés sur le serveur d'application",
          "Partager la clé entre deux fichiers de configuration, parce que partager la clé entre deux fichiers de configuration la rend introuvable"
        ],
        "x": "Les HSM font la crypto dans du matériel durci qui résiste à l'extraction ; les magasins de clés logiciels ne peuvent pas donner la même assurance à un auditeur."
      },
      "97b35949-4daa-4d6f-a102-240dfdb1c16c": {
        "a": "Rejeter la blockchain : un journal chaîné par empreintes et signé donne la même preuve d'altération sans la complexité",
        "q": "Un fournisseur vante des « journaux d'audit basés sur blockchain » pour un système d'une seule entreprise. Évaluation la plus défendable ?",
        "wrong": [
          "L'acheter, puisqu'une blockchain donne la preuve d'altération la plus forte possible pour tout journal",
          "L'acheter pour impressionner les auditeurs",
          "Les journaux n'ont pas besoin d'intégrité"
        ],
        "x": "Les blockchains règlent la confiance multi-parties sans autorité centrale — le journal d'une seule entreprise a besoin d'intégrité, que les signatures et les chaînes d'empreintes fournissent."
      },
      "b67c7dfb-27ff-4708-a151-dfde04509792": {
        "a": "Les empreintes confirment l'intégrité, mais la déduplication fuit si un fichier existe déjà",
        "q": "La déduplication de fichiers utilise des empreintes SHA-256 pour sauter les téléversements identiques. Réserve de sécurité la plus défendable ?",
        "wrong": [
          "SHA-256 est cassé pour cet usage, donc le système de déduplication doit passer à MD5 pour la vitesse",
          "La déduplication est une forme de chiffrement, parce que la déduplication est une forme de chiffrement qui protège les fichiers",
          "Il n'y a aucune réserve, puisqu'il n'y a aucune réserve de sécurité à signaler pour la déduplication"
        ],
        "x": "Le stockage défini par le contenu a un canal latéral : un attaquant peut sonder l'existence de fichiers. Le hachage d'intégrité va bien ; l'oracle de déduplication a besoin d'un traitement."
      },
      "c7c6cefd-c87f-4c65-b1fc-a3a60a1cf338": {
        "a": "TLS 1.2+ avec des suites de chiffrement fortes",
        "q": "Deux services doivent échanger de gros fichiers en sécurité sur Internet. Conception la plus défendable ?",
        "wrong": [
          "Un protocole de chiffrement maison construit par l'équipe, pour que les attaquants ne sachent pas comment il fonctionne",
          "Encoder les fichiers en Base64 avant de les envoyer",
          "FTP en clair sur un port non standard"
        ],
        "x": "Utilisez des protocoles éprouvés : TLS donne confidentialité, intégrité et authentification dans une norme maintenue. La crypto maison est là où naissent les brèches."
      },
      "cfa2cafb-a399-41d9-be70-c3df234341d3": {
        "a": "Passer à bcrypt, Argon2 ou scrypt",
        "q": "L'application stocke les mots de passe avec SHA-256 non salé « parce que c'est rapide ». Correction la plus défendable ?",
        "wrong": [
          "Garder SHA-256 mais ajouter un sel unique d'entreprise à chaque mot de passe avant de le hacher",
          "Chiffrer les mots de passe avec AES à la place",
          "Déplacer les empreintes vers une table de base de données séparée"
        ],
        "x": "Les empreintes rapides sont faites pour les attaquants : tables arc-en-ciel et GPU mâchent SHA-256. Le hachage de mots de passe doit être délibérément lent et unique par mot de passe."
      },
      "d0f9df1d-1fd8-411c-8df8-9ecdae3f005d": {
        "a": "Un gestionnaire de secrets ou coffre avec injection à l'exécution, plus analyse de secrets en CI",
        "q": "Des clés API sont commitées dans le dépôt « temporairement » et finissent dans des images de conteneur. Pratique la plus défendable ?",
        "wrong": [
          "Les garder dans le dépôt privé mais les faire tourner une fois par an",
          "Les encoder en Base64 dans le dépôt",
          "Les dépôts privés rendent cela acceptable"
        ],
        "x": "Les secrets commités sont des secrets compromis : les dépôts sont copiés, les images partagées, et « temporaire » dure des années. Injectez à l'exécution depuis un coffre."
      },
      "d4e7063a-e26a-4b8b-9b6c-efe69d3e5029": {
        "a": "Émission et renouvellement automatisés avec alertes d'expiration",
        "q": "Le certificat du site public expire le jour du lancement et personne ne l'a remarqué. Programme le plus défendable ?",
        "wrong": [
          "Acheter le certificat de plus longue validité disponible et donner à une personne un rappel de calendrier pour le renouveler",
          "Un rappel de calendrier partagé, parce qu'un rappel de calendrier partagé suffit à suivre les expirations de certificats",
          "Une personne renouvelant chaque certificat à la main, puisqu'une seule personne responsable peut renouveler chaque certificat à la main"
        ],
        "x": "L'expiration de certificat est un problème opérationnel résolu : l'automatisation renouvelle, la surveillance alerte. Une panne le jour du lancement à cause d'un certificat expiré est un échec de processus."
      },
      "dbfb890b-5e5c-4855-a963-432aa9653034": {
        "a": "Un certificat joker, en comprenant qu'une clé compromise affecte les quarante sous-domaines",
        "q": "L'entreprise a besoin de certificats pour quarante sous-domaines d'un domaine. Choix le plus défendable ?",
        "wrong": [
          "Quarante certificats individuels gérés à la main dans un tableur, renouvelés un à la fois",
          "Un certificat partagé entre des domaines sans rapport",
          "Des certificats auto-signés pour les quarante"
        ],
        "x": "Les jokers échangent la simplicité opérationnelle contre le rayon d'impact : limitez le risque délibérément, protégez la clé privée en conséquence, et préférez les certificats SAN pour les noms distincts."
      },
      "f0d9690b-e929-48e5-9e98-f0946ee22311": {
        "a": "DH non authentifié est MITM trivial : exiger ECDHE authentifié",
        "q": "Un partenaire propose « Diffie-Hellman » pour une nouvelle intégration sans mention d'authentification. Objection la plus défendable ?",
        "wrong": [
          "L'accepter, parce que Diffie-Hellman avec un groupe de 4096 bits est assez fort pour arrêter l'interception",
          "L'accepter ; DH est incassable",
          "Rejeter DH comme obsolète, parce que Diffie-Hellman est obsolète et devrait être rejeté entièrement"
        ],
        "x": "DH sans authentification laisse un attaquant s'asseoir au milieu des deux poignées de main. La correction est d'authentifier l'échange, pas d'abandonner DH."
      },
      "f94e1c5a-7335-4cae-8c0a-b371393ab5ee": {
        "a": "Agrafage OCSP : le serveur présente une preuve de révocation fraîche avec la poignée de main",
        "q": "L'équipe de sécurité veut une vérification de révocation qui ne téléphone pas à la maison pour chaque utilisateur. Mécanisme le plus défendable ?",
        "wrong": [
          "Faire télécharger la CRL complète par chaque client chaque heure, pour qu'aucune recherche par utilisateur ne soit jamais nécessaire",
          "Désactiver la vérification de révocation, parce que désactiver la vérification de révocation accélère les poignées de main TLS",
          "Traiter la révocation comme sans importance, puisque la révocation est sans importance pour les certificats de courte durée"
        ],
        "x": "L'agrafage donne aux clients le statut de révocation sans requêtes OCSP par utilisateur — pas de fuite de vie privée, pas d'aller-retour en plus, pas de pression de dégradation en échec doux."
      },
      "fd776606-38fa-40f8-8bd1-f9221809a5a8": {
        "a": "Diffie-Hellman éphémère avec authentification — accord de clé à secret de transmission parfait",
        "q": "Deux entreprises sans relation préalable doivent convenir d'un secret partagé sur un canal public. Mécanisme le plus défendable ?",
        "wrong": [
          "Échanger une clé pré-partagée par e-mail, chiffrée avec un mot de passe envoyé par SMS",
          "Utiliser le même mot de passe des deux côtés",
          "Diffie-Hellman non authentifié"
        ],
        "x": "DH permet à deux parties de dériver un secret partagé sur un canal public ; les clés éphémères plus l'authentification ajoutent le secret de transmission parfait et la résistance au MITM."
      }
    },
    "summary": "Choix d’algorithmes, cycles de vie des certificats et gestion des clés sous pression.",
    "title": "Cryptographie et PKI : scénarios"
  },
  "secplus-risk-scenarios": {
    "cards": {
      "010076fc-6bac-4da3-8f8a-9ae61aa3e3a2": {
        "a": "Comparer la perte attendue à la prime plus le risque conservé, et financer une réserve si on s'auto-assure",
        "q": "Le directeur financier propose l'auto-assurance au lieu d'acheter une assurance cyber. Analyse la plus défendable ?",
        "wrong": [
          "L'assurance est toujours moins chère que l'auto-assurance, donc la proposition devrait être rejetée",
          "L'auto-assurance retire le besoin d'un plan d'incident",
          "Acheter une assurance et ne garder aucune réserve"
        ],
        "x": "La rétention est un traitement valable quand l'organisation peut absorber la perte : financez la réserve, définissez les déclencheurs et revoyez chaque année. Sauter l'assurance sans réserves n'est que de l'espoir."
      },
      "0b666d48-d1f6-4417-95f7-cb0a0d72c285": {
        "a": "La traiter comme un indicateur clé de risque pour les attaques d'identifiants et déclencher le seuil du playbook",
        "q": "Les échecs de connexion au VPN bondissent de 400 % en une semaine. Usage le plus défendable de cette métrique ?",
        "wrong": [
          "La traiter comme du bruit d'utilisateurs tapant mal leurs mots de passe, et la revoir si elle double",
          "Les KRI ne sont que pour les auditeurs",
          "Attendre une brèche avant d'agir"
        ],
        "x": "Les KRI sont des métriques d'alerte précoce liées à des risques précis : définissez le seuil d'avance pour que le pic pilote l'action, pas seulement un graphique."
      },
      "241898ca-0b79-48fb-a8a9-bd816b01d3a1": {
        "a": "Atténuer le point de panne unique : ajouter un second admin, documenter et mettre les identifiants au coffre",
        "q": "L'évaluation trouve que les seuls identifiants admin DNS sont détenus par un entrepreneur. Traitement le plus défendable ?",
        "wrong": [
          "L'accepter, puisque l'entrepreneur a été fiable et connaît le mieux la configuration DNS",
          "Traiter un expert comme efficace",
          "Mettre fin au contrat de l'entrepreneur"
        ],
        "x": "Le risque de personne clé est un risque opérationnel : la redondance et la documentation le réduisent ; le registre reflète alors le résiduel plus bas."
      },
      "4a5b4003-cf8c-40fd-ade6-902068de0a7b": {
        "a": "Non : ce qui reste est le risque résiduel, que le propriétaire du risque doit accepter",
        "q": "Le MFA est déployé sur le VPN. Le RSSI demande si le risque d'hameçonnage a disparu. Réponse la plus défendable ?",
        "wrong": [
          "Oui : le MFA sur le VPN retire le risque d'hameçonnage, puisqu'un mot de passe volé seul ne fonctionne plus",
          "Le risque résiduel n'a pas besoin d'acceptation",
          "Le risque inhérent est ce qui reste, parce que le risque inhérent est ce qui reste après les contrôles"
        ],
        "x": "Les contrôles réduisent le risque inhérent au risque résiduel ; le risque résiduel n'atteint jamais zéro et a besoin d'une acceptation explicite du propriétaire du risque."
      },
      "6306f732-20a0-430d-94a4-bb83a2e5735a": {
        "a": "L'appétit doit être réaliste : énoncer un niveau de risque acceptable que l'activité peut financer",
        "q": "Le conseil fixe « zéro brèche » comme appétit pour le risque. Correction la plus défendable ?",
        "wrong": [
          "Accepter zéro comme appétit et demander à l'informatique de rapporter toute brèche comme un échec à l'atteindre",
          "Zéro n'a besoin d'aucun contrôle, parce que zéro brèche n'a besoin d'aucun contrôle pour être atteint",
          "Laisser l'informatique fixer l'appétit, puisque l'informatique connaît mieux que le conseil le niveau de risque acceptable"
        ],
        "x": "L'appétit pour le risque est le niveau de risque que l'organisation accepte en poursuivant ses objectifs ; « zéro » est une fantaisie qui pousse le risque sous terre."
      },
      "648d8da6-6910-4032-b3cd-fdcf44e93595": {
        "a": "Trimestrielle, plus après les changements majeurs ou les incidents",
        "q": "Le registre des risques est revu chaque année. Cadence la plus défendable ?",
        "wrong": [
          "Chaque année, puisque cela correspond au cycle d'audit et que la plupart des référentiels n'exigent qu'une revue annuelle",
          "Seulement après les incidents",
          "Jamais ; les registres sont statiques, parce que les registres de risques sont statiques et changent rarement"
        ],
        "x": "Les revues annuelles décrivent le risque de l'an dernier : liez les revues à la cadence de changement et au paysage des menaces."
      },
      "7d23180d-b590-4f37-a4b6-6f938578c5f9": {
        "a": "Évitement du risque : la décommissionner — éliminer l'actif élimine le risque",
        "q": "Une application héritée ne peut pas être sécurisée et ne détient aucune donnée critique. Stratégie de risque la plus défendable ?",
        "wrong": [
          "Accepter le risque indéfiniment, puisque l'application ne détient aucune donnée critique et est rarement utilisée",
          "Acheter une assurance pour elle",
          "L'isoler par air-gap et l'oublier, parce qu'isoler l'application par air-gap et l'oublier suffit à la sécuriser"
        ],
        "x": "L'évitement est légitime quand la valeur de l'actif ne justifie pas son coût de risque : retirez ce que vous ne pouvez pas défendre."
      },
      "8010a397-228c-409d-b083-d1f56241c152": {
        "a": "Ajouter une date d'expiration et un déclencheur de réévaluation",
        "q": "L'acceptation de risque est documentée « jusqu'à nouvel ordre ». Correction la plus défendable ?",
        "wrong": [
          "La garder ouverte mais la revoir chaque fois que le propriétaire du serveur change d'emploi",
          "Traiter « jusqu'à nouvel ordre » comme acceptable",
          "Supprimer l'acceptation, parce que supprimer l'acceptation élimine le risque documenté"
        ],
        "x": "Le risque change : une acceptation ouverte devient permanente par négligence. L'expiration force la décision à être revisitée."
      },
      "85e2c439-643b-46cc-91e3-77b7b6d9750d": {
        "a": "Pas rentable tel quel : trouver un contrôle moins cher ou accepter le risque",
        "q": "Un contrôle à 80 000 $ traite un ALE de 50 000 $. Conclusion la plus défendable ?",
        "wrong": [
          "L'acheter, parce qu'aucun prix n'est trop élevé pour la sécurité et que l'ALE peut être sous-estimé",
          "L'ALE doit être faux, parce que l'ALE doit être faux si le contrôle coûte plus cher",
          "L'acheter et un second contrôle aussi, puisqu'acheter un second contrôle en plus renforce encore la protection"
        ],
        "x": "Économie de la sécurité : le coût du contrôle doit rester sous la réduction d'ALE. Un contrôle à 80 k$ sur un risque de 50 k$ détruit de la valeur."
      },
      "9452ae82-6942-4fbb-9f2e-6890a30d184c": {
        "a": "Les agréger : des faibles corrélés sur un actif peuvent égaler un moyen ou un élevé",
        "q": "Trois risques « faibles » affectent tous la même base de données clients. Lecture la plus défendable ?",
        "wrong": [
          "Les garder comme trois faibles séparés, parce que chacun seul a peu de chances de causer beaucoup de dégâts",
          "En supprimer deux",
          "L'agrégation est un double comptage, parce que l'agrégation des risques faibles est un double comptage"
        ],
        "x": "Agrégation des risques : les risques ne sont pas indépendants quand ils partagent un actif. Le registre doit montrer l'exposition combinée."
      },
      "9945dad5-33d2-4355-a686-5d6150ed85e1": {
        "a": "Basée sur le risque : exposés à Internet, exploitables, sur les actifs critiques d'abord",
        "q": "Le scanner liste 5 000 constats ; l'équipe peut en corriger 50 ce trimestre. Priorisation la plus défendable ?",
        "wrong": [
          "Corriger les 50 avec les scores CVSS les plus élevés, quel que soit le système",
          "Corriger les 50 plus vieux",
          "En corriger 50 au hasard"
        ],
        "x": "La gestion des vulnérabilités basée sur le risque pèse l'exploitabilité et la valeur de l'actif, pas les comptes bruts ni le CVSS seul."
      },
      "a7beed4d-b904-415a-a740-74a68eba1826": {
        "a": "La traiter comme un risque de conformité : évaluer l'écart, planifier la remédiation et mettre à jour le registre",
        "q": "Une nouvelle réglementation sur la vie privée prend effet en milieu d'année. Processus de risque le plus défendable ?",
        "wrong": [
          "Supposer que les contrôles actuels la couvrent, puisqu'ils satisfont déjà la réglementation précédente",
          "Attendre la première amende",
          "La laisser au juridique seul"
        ],
        "x": "Le changement réglementaire est un événement de risque : évaluez l'écart entre l'état actuel et la nouvelle exigence, puis gérez-le comme tout risque."
      },
      "bd31d0b1-9acd-4a7a-9c1a-df599eab86ab": {
        "a": "Une acceptation de risque signée avec le propriétaire, les mesures compensatoires et une date d'expiration",
        "q": "L'activité accepte le risque de faire tourner un serveur non corrigé pendant six mois en attendant une mise à niveau. Documentation la plus défendable ?",
        "wrong": [
          "Un e-mail du gestionnaire du serveur confirmant que l'activité est heureuse de procéder",
          "Un OK verbal du gestionnaire",
          "Une acceptation sans date d'expiration"
        ],
        "x": "L'acceptation est une décision formelle : propriétaire nommé, ce qui l'atténue entre-temps, et quand elle expire — l'acceptation verbale n'est pas une acceptation."
      },
      "c1d06701-ce71-4388-b79e-65b181dfcaf8": {
        "a": "Non : c'est un transfert et un partage du risque ; la responsabilité reste à l'entreprise",
        "q": "L'entreprise achète une assurance cyber et externalise le SOC. Le risque a-t-il été éliminé ?",
        "wrong": [
          "Oui pour le SOC, parce que l'externalisation transfère la responsabilité de la détection au fournisseur",
          "Oui, l'assurance l'élimine, parce que l'assurance élimine le risque financier et donc le risque lui-même",
          "Le retirer du registre des risques, puisqu'un risque transféré n'a plus sa place dans le registre des risques"
        ],
        "x": "Le transfert déplace l'impact financier, pas le risque lui-même : clients et régulateurs vous tiennent toujours responsable."
      },
      "c5df3980-720d-4e38-bf5f-febf84a5b4f4": {
        "a": "Assigner un propriétaire du risque — la partie qui a le plus en jeu et le budget pour agir — et l'enregistrer",
        "q": "Deux départements disputent qui possède le risque d'une plateforme SaaS partagée. Résolution la plus défendable ?",
        "wrong": [
          "Enregistrer les deux départements comme propriétaires conjoints, pour qu'aucun ne puisse dire que le risque n'est pas le sien",
          "Donner tous les risques partagés à la sécurité",
          "Le laisser disputé, parce que laisser le risque disputé force les départements à coopérer"
        ],
        "x": "La propriété partagée n'est aucune propriété : un propriétaire nommé avec autorité, les autres comme parties prenantes."
      },
      "cb4a2979-61da-4dd4-aab8-44325c882bc4": {
        "a": "Analyse quantitative pour la décision du conseil tout en gardant le tri qualitatif pour la vitesse",
        "q": "Le conseil veut le risque « en dollars » mais l'équipe n'a qu'une matrice rouge-jaune-vert. Approche la plus défendable ?",
        "wrong": [
          "Convertir chaque couleur en un montant fixe en dollars, pour que rouge soit 1 M$, jaune 100 k$ et vert 10 k$",
          "La matrice suffit pour le conseil, parce que la matrice rouge-jaune-vert suffit pour les décisions du conseil",
          "Sauter l'analyse quantitative comme trop dure, puisque l'analyse quantitative est trop dure et prend trop de temps"
        ],
        "x": "Le quantitatif parle la langue du conseil — dollars et probabilités ; le qualitatif est plus rapide pour la priorisation. Utilisez chacun où il convient."
      },
      "d65ecf62-d257-45be-bced-a7e08a440150": {
        "a": "Le chef de l'unité métier dont les opérations s'arrêtent, parce qu'il peut financer l'atténuation ou accepter le risque",
        "q": "Le registre des risques liste « rançongiciel » mais aucun propriétaire. Qui devrait le posséder, et pourquoi ça compte ?",
        "wrong": [
          "L'équipe de sécurité, puisqu'elle fait tourner les contrôles qui défendent contre le rançongiciel",
          "Le PDG personnellement",
          "La propriété n'est que de la paperasse"
        ],
        "x": "Les propriétaires de risques sont des propriétaires métier : ils ont l'autorité de financer l'atténuation ou d'accepter formellement. Les risques sans propriétaire sont des risques non gérés."
      },
      "d6c18ade-126a-4951-afd1-3926670a9be1": {
        "a": "Mettre l'acceptation par écrit avec le vrai ALE exposé",
        "q": "Un système de 2 M$ de revenus n'a aucune sauvegarde et l'activité « accepte » le risque verbalement. Escalade la plus défendable ?",
        "wrong": [
          "Accepter la décision verbale, puisque le propriétaire métier a l'autorité de l'accepter",
          "Traiter 2 M$ comme peu de chose, parce que 2 M$ n'est pas grand-chose à l'échelle de l'entreprise",
          "Laisser les sauvegardes à l'informatique, puisque les sauvegardes relèvent de l'informatique et non du propriétaire métier"
        ],
        "x": "L'acceptation exige la compréhension : quantifiez la perte, nommez le propriétaire, signez-la. Une acceptation non signée d'une exposition de 2 M$ n'est pas une décision."
      },
      "dcb99078-87a2-4294-b6ad-07278d1d5c31": {
        "a": "L'alimenter dans l'évaluation continue des risques : mettre à jour la probabilité et vérifier les contrôles pertinents",
        "q": "Le renseignement sur les menaces rapporte une nouvelle souche de rançongiciel ciblant votre secteur. Usage le plus défendable ?",
        "wrong": [
          "Le classer pour la revue annuelle des risques, où il pourra être considéré avec les autres menaces",
          "Le laisser au SOC",
          "Acheter de nouveaux outils immédiatement"
        ],
        "x": "L'évaluation continue garde le registre vivant : le renseignement met à jour la probabilité, les tests de contrôles mettent à jour l'efficacité."
      },
      "de9f8c73-a84b-4762-96eb-0399b93baa2a": {
        "a": "ARO 1,5 : trois événements sur deux ans, parce que l'ARO est la fréquence annuelle attendue",
        "q": "Vos propres registres d'incidents montrent 3 événements de rançongiciel ces 2 dernières années. Quel ARO l'analyse devrait-elle utiliser, et pourquoi ?",
        "wrong": [
          "ARO 3, parce que trois événements ont été enregistrés",
          "ARO 0,5, pour être conservateur sur l'avenir",
          "ARO 0,67, parce que deux ans divisés par trois événements donnent le taux annuel"
        ],
        "x": "L'ARO vient de l'historique : événements divisés par années. Où votre historique est mince, les données de pairs peuvent combler l'écart une fois ajustées à votre exposition."
      },
      "ede5b5a2-501f-43e0-87c5-5caaf5680cbb": {
        "a": "L'acheter : l'ALE est de 60 000 $ et le contrôle économise 50 000 $ par an pour 40 000 $",
        "q": "Un scénario d'inondation a un SLE de 200 000 $ et un ARO de 0,3. Un contrôle à 40 000 $ réduirait l'ALE à 10 000 $. Décision la plus défendable ?",
        "wrong": [
          "Ne pas l'acheter : 40 000 $ est plus que les 10 000 $ d'ALE qui resteraient après le contrôle",
          "Acheter chaque contrôle sans faire les calculs, parce qu'acheter chaque contrôle sans calcul garantit une protection maximale",
          "Ignorer l'ALE comme théorique"
        ],
        "x": "ALE = SLE × ARO = 60 000 $. Un contrôle est justifié quand son coût est sous la réduction d'ALE (50 000 $) — les calculs décident, pas le prix affiché."
      },
      "f557f404-1247-489c-94f1-8191cb47086d": {
        "a": "Des SLA de délai de remédiation par gravité, avec escalade quand ils sont manqués",
        "q": "Des constats critiques sont ouverts depuis 200 jours sans SLA. Changement de programme le plus défendable ?",
        "wrong": [
          "Fermer les vieux constats comme risques acceptés pour que l'arriéré reflète le travail actuel",
          "Éviter les SLA parce qu'ils créent de la pression, parce que les SLA créent une pression inutile sur les équipes de remédiation",
          "Traiter 200 jours comme normal, puisque 200 jours est un délai normal pour des constats critiques complexes"
        ],
        "x": "Les SLA de remédiation transforment les constats en engagements : critiques en jours, élevés en semaines, avec escalade quand ils glissent."
      }
    },
    "summary": "Calculs d’ALE, traitements du risque et responsabilités dans les décisions métier.",
    "title": "Gestion des risques : scénarios"
  },
  "secplus-governance-scenarios": {
    "cards": {
      "01223286-0e42-4f4f-8bdf-519aa4dde446": {
        "a": "Surveillance automatisée des contrôles avec tableaux de bord et données de tendance dans le temps",
        "q": "Les régulateurs demandent une preuve de « conformité continue ». Preuve la plus défendable ?",
        "wrong": [
          "Le rapport d'audit externe le plus récent, avec le plan de remédiation de ses constats",
          "Un document de politique",
          "Un engagement écrit de se conformer"
        ],
        "x": "La conformité continue se démontre par des preuves continues : une surveillance qui montre les contrôles fonctionnant chaque jour."
      },
      "252d0344-fa13-435f-91f7-56b115fce0bd": {
        "a": "À la prise de conscience : quand l'organisation a un degré raisonnable de certitude",
        "q": "Une brèche est confirmée à 2 h du matin. Quand l'horloge de notification RGPD de 72 heures commence-t-elle ?",
        "wrong": [
          "Quand l'enquête se conclut et que le périmètre des enregistrements touchés est confirmé",
          "Les 72 heures sont une ligne directrice, parce que les 72 heures ne sont qu'une ligne directrice sans conséquence",
          "Seulement quand les clients se plaignent, puisque l'horloge ne commence que lorsque les clients commencent à se plaindre"
        ],
        "x": "L'horloge commence quand vous savez, pas quand vous finissez d'enquêter : des responsables pré-nommés et des modèles rendent 72 heures atteignables."
      },
      "2b87d0ea-f33a-466f-bd15-e0ecc28403e5": {
        "a": "Réduire d'abord le périmètre PCI DSS, par exemple avec une page de paiement hébergée et la tokénisation",
        "q": "La startup commence à prendre des cartes de crédit directement. Décision de périmètre la plus défendable ?",
        "wrong": [
          "Stocker les numéros de carte chiffrés dans la base de données principale, ce qui garde le périmètre PCI petit",
          "PCI ne s'applique qu'aux grandes entreprises, parce que PCI ne s'applique qu'aux grandes entreprises traitant beaucoup de cartes",
          "Laisser l'auditeur fixer le périmètre, puisque laisser l'auditeur fixer le périmètre évite les débats internes"
        ],
        "x": "La réduction de périmètre est le geste PCI au meilleur rendement : si les données de carte n'entrent jamais dans votre environnement, la plupart des exigences tombent."
      },
      "3226daa1-a427-4874-9d43-128a30cae93d": {
        "a": "Traiter le RGPD comme applicable : cartographier les données, établir une base légale et mettre en place DPA et processus de droits",
        "q": "L'entreprise SaaS signe ses premiers clients de l'UE. Geste de conformité le plus défendable ?",
        "wrong": [
          "Le RGPD ne s'applique qu'aux entreprises établies dans l'UE, donc il n'affecte pas une entreprise SaaS hors UE",
          "L'ignorer jusqu'à l'amende",
          "Bloquer les inscriptions de l'UE à la place"
        ],
        "x": "Le RGPD suit la personne concernée : servir des résidents de l'UE le déclenche peu importe où l'entreprise est assise."
      },
      "37177808-9718-4609-b12c-a70182f15c9a": {
        "a": "Un audit externe, qui donne une attestation indépendante aux parties qui s'y fient",
        "q": "Les clients d'entreprise exigent une assurance indépendante avant de signer. Audit le plus défendable à commander ?",
        "wrong": [
          "Un audit interne, puisqu'il est moins cher et que l'équipe d'audit interne connaît déjà bien les systèmes",
          "Un questionnaire d'auto-attestation, parce qu'un questionnaire d'auto-attestation donne la même assurance qu'un audit",
          "Tout audit ; ils donnent tous la même assurance, puisque tous les audits donnent la même assurance aux parties qui s'y fient"
        ],
        "x": "Les audits externes servent les extérieurs : l'indépendance est le but. L'audit interne sert la préparation de la direction."
      },
      "4abab8e0-6c58-4285-a5df-03ba226f9c7b": {
        "a": "Conformité HIPAA avec un BAA signé couvrant chaque fournisseur touchant les PHI",
        "q": "Une clinique américaine veut que la plateforme stocke des dossiers patients. Exigence la plus défendable ?",
        "wrong": [
          "Chiffrer les dossiers patients au repos et en transit, ce qui satisfait HIPAA sans autres accords",
          "Laisser HIPAA à la clinique",
          "Compter sur des promesses verbales, parce que des promesses verbales suffisent entre partenaires de confiance"
        ],
        "x": "Des PHI dans le périmètre signifient HIPAA : mesures administratives, techniques et physiques, plus des accords d'associé commercial dans toute la chaîne."
      },
      "4bf9a982-1146-4910-9e95-e3161cf3e4b5": {
        "a": "Le client est responsable ; vous êtes sous-traitant, agissant selon ses instructions",
        "q": "Le contrat doit définir qui est responsable du traitement et qui est sous-traitant. Assignation la plus défendable ?",
        "wrong": [
          "Vous êtes le responsable, puisque vous stockez les données et faites tourner les systèmes qui les traitent",
          "Les rôles ne comptent pas dans les contrats",
          "Partager les rôles 50/50, parce que partager les rôles 50/50 reflète la réalité du traitement partagé"
        ],
        "x": "Le responsable décide du « pourquoi », le sous-traitant traite le « comment » : le DPA doit refléter la réalité, parce que les obligations suivent le rôle."
      },
      "4eb5c206-b315-4ff1-80cb-ee94f584c8cd": {
        "a": "Un exercice sur table avec les dirigeants sur un scénario de brèche réaliste",
        "q": "Le conseil n'a jamais répété une brèche. Exercice le plus défendable ?",
        "wrong": [
          "Envoyer au conseil le plan de réponse aux incidents à lire avant la prochaine réunion, avec un résumé de leurs décisions",
          "Les conseils n'ont pas besoin d'exercices, parce que les conseils n'ont pas besoin d'exercices de brèche",
          "Les exercices sur table ne sont que pour les ingénieurs, puisque les exercices sur table ne sont que pour les ingénieurs techniques"
        ],
        "x": "Les conseils prennent les décisions de brèche (payer ? divulguer ? arrêter ?) : les répéter en exercice sur table coûte moins cher qu'improviser à minuit."
      },
      "619423a7-5cef-4a74-849e-d8120ecede4d": {
        "a": "La conformité est un plancher, pas un plafond : sécuriser chaque actif, pas seulement l'échantillon audité",
        "q": "L'entreprise passe chaque audit mais est violée par un serveur de test non corrigé. Leçon la plus défendable ?",
        "wrong": [
          "L'auditeur aurait dû trouver le serveur de test, donc le cabinet d'audit devrait être remplacé",
          "Les audits sont sans valeur",
          "Passer un audit signifie que l'entreprise est sécurisée"
        ],
        "x": "Les audits vérifient un échantillon contre une norme à un moment donné. La sécurité est continue ; la liste de contrôle est le minimum."
      },
      "6391f6e2-5e48-4251-8bc5-599ecc828865": {
        "a": "Des rapports générés par le système depuis l'outil de correctifs, avec intégrité — pas des captures d'écran seules",
        "q": "L'auditeur demande des preuves que les correctifs ont été appliqués. Preuve la plus défendable ?",
        "wrong": [
          "Des captures d'écran de l'écran de mise à jour sur un échantillon de serveurs, signées par le gestionnaire des serveurs",
          "Un e-mail confirmant que les correctifs ont été appliqués, parce qu'un e-mail confirmant les correctifs suffit comme preuve pour l'auditeur",
          "La parole de l'administrateur, puisque la parole de l'administrateur est une preuve suffisante de l'application"
        ],
        "x": "Les bonnes preuves sont suffisantes, fiables et infalsifiables : la sortie d'outil bat les captures d'écran, que quiconque peut fabriquer."
      },
      "77bd1103-05d1-4672-80e3-a2751793f651": {
        "a": "Définir le périmètre précisément : systèmes inclus, la période et les critères",
        "q": "Le périmètre d'audit dit « revoir la sécurité » sans systèmes, période ni critères nommés. Correction la plus défendable ?",
        "wrong": [
          "Garder le périmètre large, puisqu'un mandat vague laisse l'auditeur suivre tout problème qu'il trouve",
          "Traiter les limites de périmètre comme suspectes",
          "Laisser l'auditeur tout décider, parce que laisser l'auditeur tout décider garantit une revue complète"
        ],
        "x": "Un bon périmètre d'audit nomme quoi, quand et contre quelle norme. « Revoir la sécurité » laisse l'auditeur — ou l'audité — esquiver les parties dures."
      },
      "868ea649-4036-438b-972a-d7c3d8f78de5": {
        "a": "La direction exécutive approuve ; le RSSI rédige",
        "q": "Qui devrait approuver la politique de sécurité de l'information ?",
        "wrong": [
          "Le RSSI l'approuve, puisqu'il possède la sécurité et a écrit la politique",
          "Aucune approbation n'est nécessaire",
          "Les auditeurs externes l'approuvent, parce que les auditeurs externes devraient approuver la politique qu'ils auditent"
        ],
        "x": "La politique a besoin de dents : l'approbation au sommet lui donne un poids organisationnel qu'une note de l'équipe de sécurité n'a pas."
      },
      "90a9efe4-790b-48c0-96c3-008e26e0283b": {
        "a": "Les normes sont des règles obligatoires ; les lignes directrices sont des pratiques recommandées — l'une est imposée, l'autre conseillée",
        "q": "Une nouvelle embauche demande la différence entre une ligne directrice et une norme. Réponse la plus défendable ?",
        "wrong": [
          "Elles sont pareilles : toutes deux sont des recommandations que les équipes peuvent suivre si elles choisissent",
          "Les lignes directrices sont plus strictes que les normes",
          "Personne ne suit ni l'une ni l'autre"
        ],
        "x": "La hiérarchie compte pour l'application : violez une norme et affrontez des conséquences ; écartez-vous d'une ligne directrice avec justification."
      },
      "a55f4181-a37d-4aa0-9c85-5de049df36db": {
        "a": "La politique énonce l'exigence, la norme nomme AES-256, la procédure donne les étapes de génération de clés",
        "q": "Le RSSI doit documenter l'exigence de chiffrement, les algorithmes approuvés et les étapes de génération de clés. Division de documents la plus défendable ?",
        "wrong": [
          "Une politique complète qui tient ensemble l'exigence, les algorithmes approuvés et les étapes de génération de clés",
          "Sauter la procédure ; les ingénieurs connaissent les étapes",
          "Rendre la norme un guide optionnel, parce qu'une norme optionnelle laisse les équipes choisir les algorithmes adaptés"
        ],
        "x": "Politique (quoi et pourquoi, approuvée par la direction), norme (la règle précise), procédure (les étapes pratiques) — chacune a un auteur et un public différents."
      },
      "b842b24a-78b5-4126-8492-927d82ddd9f2": {
        "a": "Une politique d'usage acceptable définissant le stockage approuvé, plus une application technique",
        "q": "Le personnel utilise des lecteurs cloud personnels pour les fichiers de travail et l'informatique le découvre pendant un incident. Correction de politique la plus défendable ?",
        "wrong": [
          "Interdire tous les appareils personnels du bureau et du réseau, avec action disciplinaire pour les violations",
          "Autoriser les lecteurs personnels par commodité, parce qu'autoriser les lecteurs personnels par commodité aide le personnel",
          "Traiter les politiques comme de la paperasse RH, puisque les politiques ne sont que de la paperasse RH sans effet technique"
        ],
        "x": "La politique d'usage acceptable fixe les règles de la route : ce qui est autorisé, ce qui est surveillé et les conséquences. L'application la rend réelle."
      },
      "cd26c4bd-8487-4fd9-b82a-ab05ca6b88d3": {
        "a": "Faire le changement, le documenter entièrement et tenir la revue post-mise en œuvre",
        "q": "Un changement de pare-feu d'urgence est nécessaire pendant une attaque active. Processus de changement le plus défendable ?",
        "wrong": [
          "Faire le changement immédiatement et sauter la documentation, puisque les urgences sont exemptées du contrôle des changements",
          "Sauter la revue après coup",
          "Attendre la pré-approbation du comité, parce qu'attendre la pré-approbation du comité est toujours plus sûr"
        ],
        "x": "La gestion des changements plie en urgence mais ne casse pas : la revue arrive après, avec la même rigueur."
      },
      "d96034c5-9df6-4328-84b6-3c6446e1c827": {
        "a": "Arrêter de les collecter : minimisation des données",
        "q": "L'application collecte des numéros de sécurité sociale « au cas où nous en aurions besoin plus tard ». Décision de données la plus défendable ?",
        "wrong": [
          "Continuer à les collecter mais chiffrer la colonne des numéros pour qu'une brèche ne les expose pas",
          "Tout collecter ; le stockage est bon marché",
          "Les garder parce que l'analytique peut en avoir besoin"
        ],
        "x": "Chaque élément de données détenu est une responsabilité de brèche : la minimisation supprime les champs « au cas où » qui deviennent le titre."
      },
      "d9e3d131-9a32-4447-96ec-27e13ee26276": {
        "a": "Audit continu : automatiser la collecte de preuves pour que les contrôles soient prouvables chaque jour",
        "q": "Les preuves de contrôle sont rassemblées dans une course de deux semaines avant chaque audit. Programme le plus défendable ?",
        "wrong": [
          "Commencer la course aux preuves un mois plus tôt chaque année, pour avoir plus de temps avant l'audit",
          "Accepter la course annuelle comme normale",
          "Les preuves ne comptent que pour les auditeurs"
        ],
        "x": "La préparation à l'audit est un état quotidien, pas une panique saisonnière : les preuves automatisées rendent l'assurance continue et moins chère."
      },
      "de396184-6af2-4f2c-886d-76ee76a6767c": {
        "a": "Non, pas sans une nouvelle base légale comme un consentement frais",
        "q": "Le marketing veut réutiliser les transcriptions de discussions de support pour le ciblage publicitaire. Réponse la plus défendable ?",
        "wrong": [
          "Oui, après avoir retiré les noms des clients, puisque les transcriptions ne comptent alors plus comme données personnelles",
          "Oui, parce que les discussions de support sont la propriété de l'entreprise",
          "Oui, parce que personne ne le remarquera"
        ],
        "x": "La limitation des finalités lie les données à la finalité pour laquelle elles ont été collectées. Une nouvelle finalité a besoin d'une nouvelle base légale."
      },
      "df78f620-e089-41b9-b5f6-f5873ad1e820": {
        "a": "Répondre formellement : réfuter avec des preuves, ou accepter et donner un plan de remédiation avec responsable et date",
        "q": "Le constat de l'auditeur dit que les revues d'accès ne sont pas documentées. L'équipe n'est pas d'accord. Réponse la plus défendable ?",
        "wrong": [
          "Discuter le point avec l'auditeur jusqu'à ce qu'il accepte de retirer le constat du rapport",
          "L'ignorer ; les auditeurs partiront",
          "Traiter les constats comme des suggestions"
        ],
        "x": "Les constats d'audit reçoivent des réponses de la direction : accepter et remédier avec un calendrier, ou réfuter avec des preuves. L'argument sans fin est la pire option."
      },
      "dfef1bdb-077c-43e3-887d-5c83443d8903": {
        "a": "SOC 2 Type II sur 6-12 mois contre les critères de confiance pertinents",
        "q": "Un prospect Fortune 500 exige « SOC 2 » avant l'approvisionnement. Chemin le plus défendable ?",
        "wrong": [
          "Un rapport SOC 2 Type I, qui est plus rapide et donne au client la même assurance",
          "Une auto-évaluation étiquetée SOC 2, parce qu'une auto-évaluation étiquetée SOC 2 donne la même assurance",
          "SOC 2 ne s'applique qu'aux entreprises cloud, puisque SOC 2 ne s'applique qu'aux entreprises cloud et non aux autres"
        ],
        "x": "Le Type II teste l'efficacité opérationnelle dans le temps ; le Type I est une revue de conception à un moment donné. L'approvisionnement d'entreprise veut le premier."
      },
      "f2f5cd8a-515d-4577-af60-68ae7f6dbacd": {
        "a": "Conformité CCPA/CPRA : refus de vente/partage, flux de demandes de suppression et d'accès",
        "q": "Les utilisateurs californiens s'inscrivent en volume. Posture de vie privée la plus défendable ?",
        "wrong": [
          "Ajouter une bannière de consentement aux cookies, qui couvre les exigences de la loi californienne sur la vie privée",
          "La loi californienne ne s'applique pas en ligne",
          "Une politique de confidentialité suffit, parce qu'une politique de confidentialité suffit à satisfaire la loi californienne"
        ],
        "x": "La Californie accorde aux consommateurs des droits sur leurs données : honorez les refus et les demandes de suppression avec de vrais processus, pas une adresse e-mail enfouie."
      }
    },
    "summary": "Politiques, audits, réglementations et vie privée dans des situations réelles.",
    "title": "Gouvernance, audit et conformité : scénarios"
  },
  "secplus-thirdparty-scenarios": {
    "cards": {
      "03ae68bd-4607-4de7-b24a-e1273d045937": {
        "a": "Risque de concentration : diversifier ou négocier des protections plus fortes",
        "q": "Deux fonctions critiques pour l'activité dépendent maintenant d'un seul fournisseur. Lecture la plus défendable ?",
        "wrong": [
          "Traiter cela comme une bonne consolidation, puisqu'une relation fournisseur est plus simple à gérer et négocier",
          "Une seule gorge à étrangler est une stratégie",
          "Le risque ne se concentre pas, parce que le risque ne se concentre pas sur un seul fournisseur"
        ],
        "x": "La consolidation de fournisseurs crée une panne corrélée : évaluez ce que la panne, la brèche ou la hausse de prix d'un fournisseur vous coûte deux fois."
      },
      "229d8cf3-31eb-48e4-bf4f-aa93fcba8997": {
        "a": "Peser le rabais contre l'enfermement, la viabilité du fournisseur et le coût de sortie",
        "q": "Un fournisseur startup offre 70 % de rabais pour un prépaiement de trois ans. Évaluation la plus défendable ?",
        "wrong": [
          "Prendre le rabais, puisque trois ans de service prépayé retirent entièrement le risque budgétaire",
          "Les rabais valent toujours la peine",
          "Supposer que les startups n'échouent pas, parce que les startups n'échouent pas quand elles offrent de gros rabais"
        ],
        "x": "Le prépaiement échange du comptant contre un engagement : évaluez la viabilité du fournisseur et vos options de sortie avant que le rabais vous séduise."
      },
      "349efb21-d21e-43ad-8232-31c7b185fb55": {
        "a": "Classer les fournisseurs par l'impact RTO/RPO de leur panne",
        "q": "La BIA est terminée. Comment devrait-elle piloter la gestion des fournisseurs ?",
        "wrong": [
          "Classer les fournisseurs par valeur de contrat, puisque la plus grosse dépense porte le plus de risque",
          "Donner à chaque fournisseur la même revue",
          "Utiliser la BIA pour les systèmes internes seulement, parce que la BIA ne sert qu'aux systèmes internes de l'entreprise"
        ],
        "x": "La BIA vous dit ce que l'activité ne peut pas perdre : la criticité du fournisseur suit l'impact métier, pas la dépense."
      },
      "3c9b8562-714e-41eb-9e4f-fe9362ed3a6c": {
        "a": "Clauses de personne clé dans le contrat, documentation ou double source",
        "q": "Un ingénieur chez le fournisseur connaît toute votre intégration. Atténuation la plus défendable ?",
        "wrong": [
          "Continuer à compter sur le seul ingénieur, qui connaît le mieux l'intégration et est là depuis des années",
          "Traiter un expert comme efficace",
          "Ne rien documenter et lui faire confiance, parce que ne rien documenter et faire confiance à l'ingénieur suffit"
        ],
        "x": "Le risque de succession s'applique aussi aux fournisseurs : engagements contractuels de continuité ou une seconde source pour les fonctions critiques."
      },
      "3df7d5c0-6b37-47b9-9964-af4859da362b": {
        "a": "Dimensionner la revue à l'accès aux données et à la criticité du fournisseur",
        "q": "Chaque fournisseur reçoit le même questionnaire de sécurité de 200 questions. Adaptation la plus défendable ?",
        "wrong": [
          "Envoyer à chaque fournisseur le questionnaire complet, pour qu'aucun fournisseur ne soit jamais revu moins soigneusement qu'un autre",
          "Sauter les revues pour les petits fournisseurs",
          "Abandonner les questionnaires comme du théâtre, parce qu'abandonner les questionnaires comme du théâtre simplifie les revues"
        ],
        "x": "Diligence basée sur le risque : un fournisseur de traiteur et un processeur de paie ne méritent pas le même interrogatoire."
      },
      "50ebb2c2-b6d1-4d71-a96a-7c2f0aea33fc": {
        "a": "Une fenêtre définie de notification de brèche plus votre droit d'invoquer votre propre réponse aux incidents",
        "q": "Le fournisseur vous notifie une brèche affectant vos données — trois semaines après l'avoir su. Correction contractuelle la plus défendable ?",
        "wrong": [
          "Accepter que les fournisseurs notifient quand leur propre enquête est terminée, ce qui prend quelques semaines",
          "Traiter trois semaines comme la norme",
          "Traiter l'avis comme une courtoisie, parce que l'avis de brèche est une courtoisie et non une obligation"
        ],
        "x": "Le moment de notification se négocie avant l'incident : le contrat devrait fixer l'horloge et préserver vos droits de réponse."
      },
      "59c37ed4-4cd5-4d36-aecc-4cc7dfe93d02": {
        "a": "Réévaluer : la nouvelle propriété peut changer la posture de sécurité, les feuilles de route et les conflits d'intérêts",
        "q": "Votre fournisseur est acquis par la maison mère d'un concurrent. Réponse la plus défendable ?",
        "wrong": [
          "Résilier le contrat immédiatement, puisque le concurrent contrôle maintenant le fournisseur",
          "Ne rien faire ; les changements de propriété ne comptent pas",
          "Supposer que les acquisitions améliorent la sécurité"
        ],
        "x": "Les acquisitions réinitialisent les suppositions : réévaluez le fournisseur comme nouveau, parce qu'à des égards importants il l'est."
      },
      "5b235651-1923-4033-b08e-9f9e1a26d755": {
        "a": "Vous possédez vos données, avec des conditions de retour et de suppression à la sortie",
        "q": "Le contrat SaaS est silencieux sur qui possède les données. Clause la plus défendable à exiger ?",
        "wrong": [
          "Propriété conjointe des données téléversées, pour que les deux parties puissent les utiliser pour améliorer le produit",
          "Le fournisseur possède ce que vous téléversez",
          "Compter sur des assurances verbales, parce que des assurances verbales suffisent entre partenaires commerciaux"
        ],
        "x": "La propriété des données par écrit empêche le scénario d'otage : sans elle, vos données sont un levier au moment du renouvellement."
      },
      "5b800586-96e0-4d6a-b42f-4250b1000ebd": {
        "a": "Divulgation et droits d'approbation sur les quatrièmes parties (sous-traitants ultérieurs)",
        "q": "Votre fournisseur utilise des sous-traitants dont vous n'avez jamais entendu parler. Exigence la plus défendable ?",
        "wrong": [
          "Laisser cela au fournisseur, puisque ses sous-traitants sont couverts par ses propres contrats et politiques",
          "Les quatrièmes parties n'existent pas, parce que les quatrièmes parties n'existent pas dans la chaîne d'approvisionnement",
          "La confiance se transmet automatiquement, puisque la confiance se transmet automatiquement aux sous-traitants du fournisseur"
        ],
        "x": "Le risque de quatrième partie est votre risque : le contrat devrait nommer les sous-traitants ultérieurs et exiger un avis avant les changements."
      },
      "5c8cb109-1e09-4f17-872f-84243521bc97": {
        "a": "Aligner le contrat sur la BIA : ajouter des engagements de reprise qui tiennent le RTO de 4 heures",
        "q": "La BIA nomme le système de prise de commandes niveau 1 avec un RTO de 4 heures, mais son contrat fournisseur n'a aucun engagement de reprise. Correction la plus défendable ?",
        "wrong": [
          "Compter sur les pratiques de reprise standard du fournisseur, qui sont décrites sur sa page de confiance",
          "Traiter la BIA comme une aspiration, parce que traiter la BIA comme une aspiration évite des engagements coûteux",
          "Traiter le niveau 1 comme juste une étiquette, puisque le niveau 1 n'est qu'une étiquette sans conséquence contractuelle"
        ],
        "x": "L'analyse d'impact métier doit couler dans les obligations des fournisseurs : les systèmes de niveau 1 ont besoin d'une reprise contractuelle correspondante."
      },
      "66f17433-9baf-45c3-8c77-3b808feb4988": {
        "a": "Un exercice sur table conjoint : parcourir ensemble un scénario de brèche fournisseur avant qu'il soit réel",
        "q": "Le plan de réponse aux incidents du fournisseur n'a jamais été testé avec votre équipe. Préparation la plus défendable ?",
        "wrong": [
          "Compter sur le propre plan de réponse du fournisseur, qui couvre les incidents affectant ses clients",
          "Traiter les tests comme le travail du fournisseur",
          "Éviter les exercices conjoints pour protéger les secrets"
        ],
        "x": "Les incidents partagés ont besoin d'une répétition partagée : l'exercice sur table révèle qui appelle qui, qui décide, et où le contrat aide ou gêne."
      },
      "78462bcf-5471-423c-a16a-29ff91134218": {
        "a": "Relever la barre : ajouter des conditions de MFA, de journalisation et de notification de brèche",
        "q": "Le contrat fournisseur de trois ans arrive à renouvellement. Usage le plus défendable du moment ?",
        "wrong": [
          "Renouveler aux mêmes conditions pour éviter les frictions, et soulever les préoccupations de sécurité à la prochaine revue",
          "Les conditions de sécurité ne changent jamais, parce que les conditions de sécurité ne changent jamais entre renouvellements",
          "Changer de fournisseur à chaque renouvellement, puisqu'il faut changer de fournisseur à chaque renouvellement pour rester compétitif"
        ],
        "x": "Le renouvellement est quand vous avez du pouvoir : intégrez les conditions de sécurité que vous auriez aimé avoir, chiffrées dans l'accord."
      },
      "785fb042-0346-4d96-bc7d-9dff23f790cb": {
        "a": "Lire le rapport complet : périmètre, période, exceptions et contrôles complémentaires de l'utilisateur",
        "q": "Le fournisseur montre fièrement une lettre d'opinion SOC 2 propre. Revue la plus défendable ?",
        "wrong": [
          "Accepter la lettre d'opinion, puisqu'une opinion propre signifie que l'auditeur n'a trouvé aucun problème nulle part",
          "SOC 2 couvre chaque service automatiquement, parce que SOC 2 couvre chaque service automatiquement sans exception",
          "Les opinions n'ont jamais d'exceptions, puisque les opinions d'audit n'ont jamais d'exceptions à lire"
        ],
        "x": "La lettre d'opinion est le titre ; les exceptions et le périmètre sont l'histoire. Une opinion propre sur les systèmes de quelqu'un d'autre ne vous aide en rien."
      },
      "874b8580-648b-4a8b-ad58-d1d04e6f5db0": {
        "a": "Responsabilité partagée : le fournisseur sécurise le cloud, vous sécurisez ce que vous y mettez",
        "q": "Le fournisseur cloud dit « la sécurité est notre travail ». Compréhension la plus défendable ?",
        "wrong": [
          "Le fournisseur sécurise tout, y compris l'IAM et la configuration de stockage du client",
          "La responsabilité est toujours partagée 50/50",
          "Le cloud n'a pas besoin d'équipe de sécurité"
        ],
        "x": "Le modèle de responsabilité partagée trace la ligne : le stockage mal configuré et l'IAM faible sont toujours votre brèche, jamais celle du fournisseur."
      },
      "95cfcbdd-d13d-4385-a1bc-023b67f7907f": {
        "a": "Une évaluation de sécurité terminée — SOC 2 Type II ou preuve équivalente — avant de signer",
        "q": "Un nouveau fournisseur traitera des données clients. Porte d'intégration la plus défendable ?",
        "wrong": [
          "Signer le contrat maintenant et terminer l'évaluation de sécurité au premier trimestre de la relation",
          "Compter sur la démo de vente impressionnante",
          "Traiter tous les fournisseurs comme également risqués, parce que tous les fournisseurs présentent le même niveau de risque"
        ],
        "x": "Faites confiance mais vérifiez avant le contrat : évaluez la posture de sécurité du fournisseur pendant que vous avez encore du levier, pas après que les données circulent."
      },
      "99bcf32e-cca4-4133-ba43-a4fe79866ca9": {
        "a": "Réserver le droit d'audit dans le contrat, ou accepter une attestation indépendante à sa place",
        "q": "Un fournisseur critique refuse tout droit d'audit. Position la plus défendable ?",
        "wrong": [
          "Accepter le refus, puisque demander des droits d'audit endommage la relation avec les fournisseurs critiques",
          "Les droits d'audit ne sont jamais utilisés, parce que les droits d'audit ne sont jamais utilisés en pratique",
          "Faire confiance à leur marketing, puisqu'il faut faire confiance au marketing du fournisseur critique"
        ],
        "x": "Le droit d'audit est votre levier de vérification : un fournisseur critique sans droits d'audit est une boîte noire détenant votre risque."
      },
      "a8083880-3998-41dd-b068-81c7cb4807ce": {
        "a": "Un NDA mutuel d'abord, puis une divulgation dimensionnée à la revue",
        "q": "Le fournisseur veut vos schémas d'architecture avant la revue de sécurité. Séquence la plus défendable ?",
        "wrong": [
          "Envoyer les schémas complets maintenant pour que le fournisseur puisse dimensionner la revue précisément",
          "Sauter le NDA pour avancer plus vite, parce que sauter le NDA permet d'avancer plus vite dans la revue",
          "Traiter la revue comme unilatérale, puisque la revue de sécurité est unilatérale et ne concerne que le fournisseur"
        ],
        "x": "La diligence est bidirectionnelle : NDA avant divulgation, et la revue dimensionnée aux données qu'ils toucheront."
      },
      "e2f31ccf-c033-4439-bfd2-02b06b8fdee7": {
        "a": "Les crédits compensent ; ils ne restaurent pas le service : planifiez la continuité vous-même",
        "q": "Le SLA promet 99,9 % de disponibilité avec des crédits de service. Compréhension la plus défendable ?",
        "wrong": [
          "Les crédits couvrent la perte métier, donc aucun plan de continuité séparé n'est nécessaire pour ce service",
          "99,9 % n'a pas besoin de plan de sauvegarde, parce que 99,9 % de disponibilité n'a pas besoin de plan de sauvegarde",
          "Les SLA garantissent la disponibilité, puisque les SLA garantissent la disponibilité promise au contrat"
        ],
        "x": "Les crédits SLA sont des remboursements, pas une reprise : la vraie protection est le droit de sortir quand la performance échoue chroniquement."
      },
      "e73b22e4-b523-40f0-a7af-4e7a1d57674f": {
        "a": "MSA pour les conditions cadres, SOW pour le travail précis, SLA pour les métriques de performance et les recours",
        "q": "Le contrat a besoin de conditions, le projet d'une description du travail, et la disponibilité de dents. Division de documents la plus défendable ?",
        "wrong": [
          "Un contrat cadre qui inclut le travail de chaque projet et les conditions de disponibilité dans un seul document",
          "Un accord de poignée de main",
          "Sauter la paperasse pour signer plus vite"
        ],
        "x": "Le MSA gouverne la relation, le SOW décrit chaque engagement, et le SLA rend la performance mesurable et exécutoire."
      },
      "e8b087ac-a0a3-4e18-89d6-a37b2bc46c7a": {
        "a": "Une stratégie de sortie testée : exports de données réguliers et un plan de migration documenté",
        "q": "L'entreprise dépend d'un SaaS pour la facturation sans plan de sortie. Préparation la plus défendable ?",
        "wrong": [
          "Compter sur la fonction d'export du fournisseur, qui peut être utilisée si la relation se termine un jour",
          "Supposer que les sorties n'arrivent jamais, parce que les sorties de fournisseur n'arrivent jamais en pratique",
          "Planifier de rester pour toujours, puisqu'il faut planifier de rester avec le fournisseur pour toujours"
        ],
        "x": "La sortie est une capacité, pas un espoir : prouvez que vous pouvez partir avant de le devoir, pendant que la relation est bonne."
      },
      "ed29b5ca-83d0-4841-9af4-10548db159f0": {
        "a": "Générer le SBOM, évaluer le risque du composant et le surveiller pour les vulnérabilités comme tout fournisseur",
        "q": "Une bibliothèque critique dans votre produit n'a aucune entrée SBOM et un mainteneur inconnu. Action la plus défendable ?",
        "wrong": [
          "Retirer la bibliothèque immédiatement du produit, quoi que ça casse, jusqu'à ce qu'elle puisse être revue",
          "L'open source n'a aucun risque tiers",
          "Les SBOM ne sont que pour les industries réglementées"
        ],
        "x": "L'open source est du code tiers : inventoriez-le, suivez ses vulnérabilités et ayez un plan de remplacement."
      },
      "f1a44e4e-deac-4490-8aeb-eddf52b49db2": {
        "a": "Clauses de résidence des données et d'accès, avec vérification et journalisation de l'accès à l'étranger",
        "q": "Le personnel de support à l'étranger accédera aux données clients. Contrôle le plus défendable ?",
        "wrong": [
          "Faire confiance à l'embauche et aux vérifications d'antécédents du fournisseur, qui couvrent déjà son personnel à l'étranger",
          "Donner au personnel de support un accès sans restriction",
          "Interdire entièrement le support à l'étranger, parce qu'interdire entièrement le support à l'étranger règle le problème"
        ],
        "x": "Le support transfrontalier est une décision de transfert de données : contractez le où, le qui et la journalisation avant d'accorder l'accès."
      }
    },
    "summary": "Évaluation des fournisseurs, contrats et stratégies de sortie efficaces.",
    "title": "Gouvernance des tiers et continuité : scénarios"
  },
  "cy-web": {
    "title": "Attaques contre les applications web",
    "summary": "OWASP Top 10 et laboratoires de style PortSwigger.",
    "cards": {
      "633f08d0-6d4f-4c10-bd2a-deed4f679cef": {
        "q": "Quel est le risque n° 1 de l’OWASP Top 10 (2021) ?",
        "a": "Contrôle d’accès défaillant (Broken Access Control)",
        "x": "Par exemple, remplacer /account?id=123 par 124 (IDOR). Ce risque reste n° 1 dans l’OWASP Top 10:2025, qui y intègre le SSRF.",
        "wrong": [
          "Injection",
          "Défaillances cryptographiques (Cryptographic Failures)",
          "Mauvaise configuration de sécurité (Security Misconfiguration)"
        ]
      },
      "e17a6cb1-2a58-4bd1-8fb3-f3a941a1097f": {
        "q": "Qu’est-ce qu’une faille IDOR ?",
        "a": "Accéder aux objets d’autrui en modifiant un identifiant",
        "x": "Insecure Direct Object Reference : vérifiez l’autorisation côté serveur à chaque requête.",
        "wrong": [
          "Injecter du SQL dans l’identifiant d’un objet de la requête",
          "Un bug du navigateur dans la mise en cache des objets",
          "Une attaque DNS contre le stockage d’objets"
        ]
      },
      "f79b93f0-edb1-459e-bf94-e53e509f4e78": {
        "q": "Qu’est-ce qu’une attaque SSRF ?",
        "a": "Faire envoyer par le serveur des requêtes vers des cibles internes ou non prévues",
        "x": "Dans le cloud, une SSRF peut atteindre le service de métadonnées (169.254.169.254). Utilisez IMDSv2.",
        "wrong": [
          "Exécuter un script dans le navigateur d’autres utilisateurs au moyen d’une charge stockée",
          "Voler des cookies de session grâce à une faille XSS dans une page",
          "Attaquer un formulaire de connexion par force brute"
        ]
      },
      "ed1b4279-9334-4781-98f6-c6eacd7325d8": {
        "q": "Qu’est-ce que la traversée de répertoires (path traversal) ?",
        "a": "Utiliser des séquences ../ pour lire des fichiers hors du dossier prévu",
        "x": "Normalisez les chemins et utilisez des listes d’autorisation.",
        "wrong": [
          "Modifier l’URL pour envoyer le navigateur vers un autre site web",
          "Une boucle de routage entre deux serveurs web",
          "Un DNS rebinding pour atteindre des hôtes internes"
        ]
      },
      "7be2238e-1543-409e-afc8-13556c0486e2": {
        "q": "Qu’est-ce qu’une attaque XSS stockée ?",
        "a": "Un script malveillant enregistré sur le serveur et servi à chaque visiteur",
        "x": "Le XSS réfléchi rebondit sur une seule requête ; le XSS DOM se trouve dans le JavaScript côté client.",
        "wrong": [
          "Un script renvoyé par une seule requête, qui touche uniquement la personne qui clique",
          "Une procédure stockée SQL qui renvoie un script à l’administrateur",
          "Une image en cache qui contient un script"
        ]
      },
      "9adac1d4-e78e-4487-a8dd-650f74384c42": {
        "q": "Quel attribut de cookie empêche JavaScript de lire le cookie ?",
        "a": "HttpOnly",
        "x": "Secure = HTTPS uniquement ; SameSite limite l’envoi entre sites.",
        "wrong": [
          "Secure",
          "SameSite",
          "Domain"
        ]
      },
      "8619ea4e-e1ea-49c0-bb6a-bcf9a9909757": {
        "q": "Quelle faiblesse des JWT faut-il tester ?",
        "a": "L’acceptation de alg \"none\" ou d’une clé de signature faible",
        "x": "Vérifiez toujours la signature avec un algorithme attendu et fixé à l’avance.",
        "wrong": [
          "Un JWT est toujours chiffré, donc ses données sont illisibles",
          "Un JWT ne peut pas contenir de date d’expiration",
          "Un JWT interroge directement la base de données"
        ]
      },
      "f66a7f12-4b9e-4ad1-a726-707cd8dfff7a": {
        "q": "Quel outil est le proxy d’interception de référence pour tester des applications web ?",
        "a": "Burp Suite (l’édition Community est gratuite)",
        "x": "OWASP ZAP est une alternative entièrement gratuite.",
        "wrong": [
          "Wireshark",
          "Nikto",
          "Metasploit, avec ses modules auxiliaires HTTP"
        ]
      },
      "bb805422-d7b7-4fc8-a617-7cf5bb7f3eb8": {
        "q": "Qu’est-ce que l’injection de commandes ?",
        "a": "Faire exécuter des commandes du système par le serveur au moyen d’une saisie",
        "x": "Par exemple, un formulaire de ping qui accepte \"8.8.8.8; cat /etc/passwd\".",
        "wrong": [
          "Faire exécuter du SQL injecté par la base de données",
          "Injecter du CSS pour changer l’apparence d’une page",
          "Remplacer la méthode HTTP GET par POST pour contourner les filtres du serveur"
        ]
      },
      "a187e1a9-1912-41d2-8eb4-1d65019cade8": {
        "q": "Que désigne « Security Misconfiguration » ?",
        "a": "Des réglages par défaut non sûrs, des erreurs trop bavardes, du stockage ouvert, des fonctions inutiles",
        "x": "Durcissez avec des configurations de référence et des analyses automatisées.",
        "wrong": [
          "Une vulnérabilité zero-day non corrigée dans le framework web lui-même, inconnue de son éditeur",
          "Uniquement des mots de passe faibles",
          "Un seul correctif manquant"
        ]
      },
      "2cbbab14-addf-476a-977f-4f2042c222ed": {
        "q": "Qu’est-ce que la désérialisation non sécurisée ?",
        "a": "Convertir en objets des données sérialisées non fiables, ce qui permet d’exécuter du code",
        "x": "Classée en 2021 dans Software and Data Integrity Failures.",
        "wrong": [
          "Chiffrer du JSON avant de l’envoyer",
          "Compresser le corps des requêtes",
          "Analyser dans le navigateur le HTML renvoyé par le serveur"
        ]
      },
      "d9180d74-136f-43a2-af04-ab27023fc50c": {
        "q": "Que fait une Content Security Policy ?",
        "a": "Elle limite les sources depuis lesquelles une page peut charger des scripts et du contenu",
        "x": "Une mesure de défense en profondeur efficace contre le XSS.",
        "wrong": [
          "Elle chiffre le contenu de la page pendant son transport entre le serveur et le navigateur",
          "Elle bloque les injections SQL dans les champs de formulaire",
          "Elle active les attributs HttpOnly et Secure sur tous les cookies de la page"
        ]
      }
    }
  },
  "cy-detection": {
    "title": "Ingénierie de la détection",
    "summary": "Écriture et réglage des détections : Sigma, YARA et requêtes.",
    "cards": {
      "9700d4e1-751b-4d61-9cfc-3c11df6485ca": {
        "q": "Qu’est-ce que Sigma ?",
        "a": "Un format générique de règles de détection sur les journaux, indépendant du SIEM",
        "x": "Une seule règle Sigma se convertit en requêtes Splunk, Elastic ou Sentinel.",
        "wrong": [
          "Une famille de logiciels malveillants",
          "Un format de capture de paquets pour stocker le trafic réseau d’une entreprise",
          "Un scanner de vulnérabilités"
        ]
      },
      "08cee011-79d3-42df-98e6-943f3b319680": {
        "q": "Qu’est-ce que YARA ?",
        "a": "Des règles de recherche de motifs pour identifier les fichiers malveillants",
        "x": "Des chaînes et des conditions, utilisées par les scanners et les bacs à sable.",
        "wrong": [
          "Un format de journal utilisé par les agents des postes pour les événements de processus",
          "Une liste d’empreintes de fichiers malveillants connus",
          "Un flux de renseignement sur les menaces"
        ]
      },
      "c9ec0404-b5a3-4f7e-b851-4fe33efb085b": {
        "q": "Que sont Snort et Suricata ?",
        "a": "Des moteurs IDS/IPS réseau open source",
        "x": "Des règles de signature comparées au trafic réseau.",
        "wrong": [
          "Des agents qui transmettent les événements à un SIEM",
          "Des outils pour casser des mots de passe",
          "Des agents EDR installés sur les postes"
        ]
      },
      "97aae528-e60e-436e-a071-1812283a2a86": {
        "q": "Détection par signature ou par anomalie : quelle différence ?",
        "a": "La signature reconnaît des motifs malveillants connus ; l’anomalie signale un écart par rapport à la normale",
        "x": "Les signatures ratent les attaques nouvelles ; les anomalies produisent plus de bruit.",
        "wrong": [
          "L’anomalie reconnaît des motifs malveillants connus ; la signature signale un écart par rapport à la normale",
          "La détection par anomalie compare des empreintes de fichiers",
          "La détection par signature repose uniquement sur l’apprentissage automatique"
        ]
      },
      "a2657d7c-52b8-44e0-b86a-e44fd80f3f39": {
        "q": "Pourquoi relier les détections aux techniques ATT&CK ?",
        "a": "Pour mesurer la couverture et trouver les lacunes",
        "x": "Une carte de chaleur montre vos angles morts.",
        "wrong": [
          "Parce que la loi l’exige",
          "Pour accélérer les recherches dans le SIEM",
          "Pour ne plus avoir à tester les détections en laboratoire"
        ]
      },
      "30e6115b-c78f-4e7e-8af0-edf0cdc40fdc": {
        "q": "Qu’est-ce que la « detection as code » ?",
        "a": "Des règles stockées dans git, testées, relues et déployées par CI",
        "x": "Elle apporte la rigueur du génie logiciel au contenu du SOC.",
        "wrong": [
          "L’affichage des règles de détection sous forme de graphiques en direct dans le SIEM",
          "L’écriture d’exploits pour tester le SOC",
          "Le masquage de la logique de détection aux attaquants"
        ]
      },
      "2b2473c3-4e61-4881-91a0-fd9f3e18956a": {
        "q": "Quel est un indicateur courant d’abus de PowerShell ?",
        "a": "Des commandes encodées (-enc) et des téléchargements exécutés en mémoire",
        "x": "Activez Script Block Logging (Event ID 4104).",
        "wrong": [
          "L’exécution de Get-Help dans une session interactive d’administrateur",
          "L’utilisation de PowerShell par un utilisateur ordinaire",
          "L’exécution de scripts signés par l’entreprise"
        ]
      },
      "f2fdf2a2-cd83-4cd5-9d16-ba9e6c1542ed": {
        "q": "Qu’est-ce que le beaconing ?",
        "a": "Des appels réguliers et périodiques d’un logiciel malveillant vers son C2",
        "x": "Repérez-le par des intervalles et des tailles constants dans les données réseau.",
        "wrong": [
          "Des points d’accès Wi-Fi qui annoncent régulièrement leur SSID aux appareils",
          "Le vidage d’un cache DNS",
          "Le trafic normal des mises à jour"
        ]
      },
      "c9fd3cb9-b567-4b82-8343-16e61042f90f": {
        "q": "Qu’est-ce que le tunneling DNS ?",
        "a": "Cacher des données ou du C2 dans des requêtes et réponses DNS",
        "x": "Cherchez des sous-domaines longs et très aléatoires, et un grand volume de requêtes.",
        "wrong": [
          "Garder les réponses DNS en cache pour accélérer les recherches répétées",
          "Signer les réponses DNS avec DNSSEC",
          "Utiliser un DNS différent pour les noms internes"
        ]
      },
      "863055c2-16a1-49cf-8b29-c64cda1fcd40": {
        "q": "Que signifie « living off the land » (LOLBins) ?",
        "a": "Détourner des outils intégrés au système, comme certutil ou rundll32",
        "x": "Difficile à bloquer ; repérez les processus parents/enfants et les arguments inhabituels.",
        "wrong": [
          "Installer un nouveau logiciel malveillant sur mesure, jamais vu auparavant",
          "Utiliser des services cloud pour le C2",
          "Entrer physiquement dans les locaux"
        ]
      },
      "8bdf908f-f3b7-42e4-88b1-1cfe2dc6c076": {
        "q": "Comment vérifier qu’une détection fonctionne ?",
        "a": "Reproduire la technique sans danger et confirmer que l’alerte se déclenche",
        "x": "Testez d’abord en laboratoire ou dans un environnement contrôlé.",
        "wrong": [
          "Attendre une vraie attaque en production et voir si l’alerte se déclenche",
          "Relire deux fois la logique de la règle",
          "Demander au fournisseur de confirmer qu’elle fonctionne"
        ]
      },
      "14cfd162-e478-4b10-9d67-cfc1a081721c": {
        "q": "Scan de vulnérabilités avec ou sans identifiants : quelle différence ?",
        "a": "Avec identifiants, il se connecte et trouve en profondeur ; sans, il ne voit que ce qui est exposé au réseau",
        "x": "Le scan avec identifiants trouve les correctifs manquants et les mauvais réglages, mais exige des comptes protégés et des fenêtres de maintenance.",
        "wrong": [
          "Avec identifiants, il est plus rapide mais superficiel ; sans identifiants, il est plus lent mais va plus en profondeur",
          "Sans identifiants, le scan voit plus de détails",
          "Les deux donnent des résultats identiques"
        ]
      },
      "97831102-52bd-4271-9752-75fab69bd932": {
        "q": "CVSS 9.8 ou CVSS 4.2 : que vous dit ce chiffre ?",
        "a": "La gravité : 9.8 est critique, 4.2 est moyen",
        "x": "Plages : aucune 0, faible 0.1–3.9, moyenne 4.0–6.9, élevée 7.0–8.9, critique 9.0–10.",
        "wrong": [
          "Seulement la facilité d’exploitation de la faille",
          "Si un correctif est disponible",
          "Combien de systèmes sont touchés"
        ]
      },
      "28f33076-eba3-4d28-abd3-53c929456c22": {
        "q": "Un vecteur CVSS indique AV:N/AC:L/PR:N/UI:N/S:U. Que décrit-il ?",
        "a": "Exploitable à distance, peu complexe, sans privilèges ni action de l’utilisateur",
        "x": "Le pire cas d’exploitabilité : traitez ces failles en premier.",
        "wrong": [
          "Une attaque locale qui exige un accès physique à la machine visée",
          "Une faille exploitable uniquement par hameçonnage",
          "Une faille de déni de service uniquement"
        ]
      },
      "004c83ed-20ff-4110-bba2-3629e6933b8f": {
        "q": "Pourquoi le score de base CVSS ne suffit-il pas pour fixer les priorités ?",
        "a": "Il ignore votre environnement : valeur de l’actif, exposition, exploitation en cours",
        "x": "Combinez CVSS avec EPSS, KEV et la criticité des actifs.",
        "wrong": [
          "Les scores CVSS sont généralement faux",
          "Les scores ne changent jamais après publication, donc ils deviennent vite périmés",
          "CVSS ne concerne que Linux"
        ]
      },
      "54dd6387-8e1b-4775-a77e-9650534d227e": {
        "q": "Une vulnérabilité critique n’a pas encore de correctif. Que faire en attendant ?",
        "a": "Réduire l’exposition par un autre moyen",
        "x": "C’est une mesure compensatoire. Documentez-la comme une acceptation du risque ou une exception avec une date de fin.",
        "wrong": [
          "Publier la faille pour que tout le monde la connaisse",
          "Déconnecter toutes les machines jusqu’au correctif",
          "Ne rien faire avant le correctif de l’éditeur"
        ]
      },
      "a7f7f845-b29c-41e2-ae2e-a40f3b2842cb": {
        "q": "Qu’est-ce qu’une exception de vulnérabilité, et quel est son danger ?",
        "a": "Une acceptation formelle du risque, limitée dans le temps",
        "x": "Revoyez les exceptions à la date prévue, sinon elles deviennent des failles permanentes.",
        "wrong": [
          "Un système qui a déjà reçu son correctif",
          "Un résultat confirmé comme faux positif",
          "Un scan ignoré parce qu’il échoue à chaque exécution"
        ]
      },
      "9560c405-6e51-470a-84be-2ecd688ad1d9": {
        "q": "Analyse de vulnérabilités par agent ou par le réseau : quelle différence ?",
        "a": "L’agent rend compte en continu, même hors du réseau ; le scan réseau exige une machine joignable",
        "x": "Les agents conviennent aux portables et au cloud ; les scans réseau aux infrastructures fixes.",
        "wrong": [
          "L’agent trouve toujours moins de failles qu’un scan réseau, car il ne voit que les logiciels de sa propre machine",
          "Le scan réseau exige des agents installés",
          "Les deux voient exactement les mêmes machines"
        ]
      },
      "7499cfdf-b498-42d6-8f63-e73c98179759": {
        "q": "Scan de découverte ou scan de vulnérabilités : quelle différence ?",
        "a": "La découverte trouve les machines et ports actifs ; l’autre y cherche des faiblesses",
        "x": "Lancez d’abord la découverte pour que rien n’échappe au scan de vulnérabilités.",
        "wrong": [
          "Le scan de vulnérabilités corrige les machines testées ; la découverte ne fait que les lister",
          "Le scan de découverte corrige les failles trouvées",
          "C’est le scan de vulnérabilités qui trouve les machines actives"
        ]
      },
      "464c700a-8cdd-4815-b2ff-9fa2d466e589": {
        "q": "À quelle fréquence lancer les scans de vulnérabilités ?",
        "a": "En continu ou régulièrement, et après tout changement important",
        "x": "Prévoyez aussi un rythme de scans authentifiés pour une couverture en profondeur.",
        "wrong": [
          "Une fois par an, avant l’audit",
          "Seulement après chaque correctif, pour confirmer que la correction a fonctionné",
          "Jamais sur les systèmes de production"
        ]
      },
      "d409b683-5620-4507-87d9-a2ae895a091d": {
        "q": "Un scan signale 10 000 résultats. Que faites-vous EN PREMIER ?",
        "a": "Trier selon l’exploitabilité et la criticité des actifs",
        "x": "KEV, exposition à Internet et actifs vitaux valent mieux qu’un tableau géant.",
        "wrong": [
          "Corriger d’abord les résultats les plus anciens",
          "Relancer le scan avant toute autre action",
          "Jeter le rapport et lancer un scan plus limité le trimestre prochain"
        ]
      },
      "6a890ed5-0786-44fc-baa8-a6fad5746860": {
        "q": "Dans la gestion des vulnérabilités, qu’est-ce qu’un faux positif ?",
        "a": "Un problème signalé qui n’est pas exploitable",
        "x": "Vérifiez avant de confier le travail aux ingénieurs, sinon ils perdent du temps.",
        "wrong": [
          "Une vraie vulnérabilité que le scan n’a pas signalée",
          "Une vraie faille correctement signalée",
          "La même faille signalée deux fois"
        ]
      },
      "b92d50af-ed76-4c65-b69e-24554de1fbb7": {
        "q": "Gestion des correctifs : pourquoi prévoir des fenêtres de maintenance ?",
        "a": "Pour appliquer les correctifs à des moments convenus qui gênent peu l’activité",
        "x": "Pour un problème critique, un correctif d’urgence peut sortir de la fenêtre.",
        "wrong": [
          "Parce que les correctifs sont facultatifs en dehors de la fenêtre",
          "Parce que la fenêtre est réservée à la maintenance du matériel, pas aux correctifs",
          "Pour éviter de tester les correctifs"
        ]
      },
      "c39840f2-fbf5-4a30-825e-61f662ffb9fa": {
        "q": "Dans une chaîne SIEM, que fait le collecteur (forwarder) ?",
        "a": "Il recueille les journaux à la source et les envoie au SIEM",
        "x": "Splunk Universal Forwarder, Winlogbeat, syslog-ng.",
        "wrong": [
          "Il analyse les logiciels malveillants trouvés dans les journaux avant l’envoi",
          "Il bloque les attaquants à la source des journaux",
          "Il chiffre les disques de la machine source"
        ]
      },
      "c517b216-e597-40e8-b61b-a6fa2ecf4ab2": {
        "q": "Qu’est-ce que la normalisation des journaux (parsing) ?",
        "a": "Convertir divers formats de journaux en un seul schéma commun",
        "x": "Une seule requête peut alors chercher dans les journaux du pare-feu, de Windows et du proxy.",
        "wrong": [
          "Supprimer les anciens journaux pour accélérer les recherches récentes",
          "Compresser les journaux pour gagner de la place",
          "Chiffrer les journaux pour les stocker"
        ]
      },
      "a73820b4-328e-44d8-baab-b1d9520dcb75": {
        "q": "Règle de corrélation ou alerte simple : quelle différence ?",
        "a": "La corrélation relie des événements : des échecs de connexion PUIS un succès depuis un nouveau pays",
        "x": "Les alertes sur un seul événement font plus de bruit ; la corrélation ajoute du contexte.",
        "wrong": [
          "L’alerte simple relie plusieurs événements ; la règle de corrélation se déclenche sur un seul événement isolé",
          "Les règles de corrélation sont toujours plus lentes",
          "Les alertes n’ont besoin d’aucune règle pour se déclencher"
        ]
      },
      "d511a95a-767e-4eef-8aec-6450309e7282": {
        "q": "Un analyste crée un tableau de bord des domaines les plus bloqués. À quoi sert un tableau de bord ?",
        "a": "À voir la situation d’un coup d’œil, avec des données mises à jour en continu",
        "x": "Un rapport est figé à une date et se distribue ; un tableau de bord est en direct.",
        "wrong": [
          "À conserver des preuves pour un tribunal",
          "À bloquer les domaines affichés dès qu’ils apparaissent sur le graphique",
          "À appliquer les correctifs aux systèmes touchés"
        ]
      },
      "b4ff64e4-a4cf-473b-b058-01ed43b0edf3": {
        "q": "Stockage de journaux chaud, tiède ou froid : quelle différence ?",
        "a": "Chaud : rapide et récent ; tiède : plus lent, sur des mois ; froid : archive bon marché",
        "x": "Adaptez les niveaux de conservation aux enquêtes et aux obligations légales.",
        "wrong": [
          "Des niveaux nommés selon la température mesurée dans la salle des serveurs",
          "Des niveaux selon la charge du processeur",
          "Des niveaux selon la vitesse du réseau"
        ]
      },
      "a16ed15b-250b-4ef4-8eb4-025ff87041e7": {
        "q": "Que signifie EPS, et pourquoi le SOC s’y intéresse-t-il ?",
        "a": "Événements par seconde : le débit d’ingestion prévu par la licence du SIEM",
        "x": "Au-delà de cette limite, des journaux sont perdus : réglez les sources trop bavardes.",
        "wrong": [
          "E-mails par seconde : le débit de la passerelle de messagerie",
          "Erreurs par scan : les vérifications échouées dans un rapport de vulnérabilités",
          "Équipements par sous-réseau"
        ]
      },
      "b322d269-729c-4af3-9ebd-02a30f8a663a": {
        "q": "Une règle SIEM se déclenche 5 000 fois par jour, avec 2 vrais positifs. Quel est le problème ?",
        "a": "La règle manque de filtres : beaucoup de bruit, peu de fiabilité",
        "x": "Ajoutez des listes d’autorisation, des seuils ou une corrélation avant de la désactiver.",
        "wrong": [
          "Le SIEM est en panne et doit être remplacé par un meilleur produit",
          "Des attaquants sont actifs partout dans le réseau",
          "Des journaux manquent à la source"
        ]
      },
      "413a3433-8044-46da-88cc-f79a3a767696": {
        "q": "Pourquoi examiner les journaux même sans alerte ?",
        "a": "La recherche de menaces et les audits trouvent ce que les détections ont manqué",
        "x": "L’examen planifié des journaux est une mesure détective.",
        "wrong": [
          "Tous les cadres de conformité l’exigent chaque jour",
          "Les alertes ne manquent jamais rien",
          "La conformité interdit d’examiner les journaux sans qu’une alerte se soit déclenchée"
        ]
      },
      "f6f8095e-1fa0-442d-b029-b86cb4b1315f": {
        "q": "Playbook ou runbook : quelle différence ?",
        "a": "Playbook : le plan de réponse global pour un type d’incident, souvent automatisé dans un SOAR ; runbook : la procédure détaillée, étape par étape",
        "x": "Les définitions varient selon les fournisseurs ; dans les SOC, le playbook orchestre souvent la réponse et appelle des runbooks pour chaque tâche.",
        "wrong": [
          "C’est le même document",
          "Le playbook est une liste imprimée ; le runbook est du code exécutable",
          "Runbook : le plan de réponse global pour un type d’incident, souvent automatisé dans un SOAR ; playbook : une seule étape manuelle à l’intérieur de ce plan"
        ]
      },
      "0b7c250a-a714-430f-a6b0-80a311c8fe16": {
        "q": "Un e-mail d’hameçonnage arrive. Quel est le playbook SOAR idéal ?",
        "a": "Extraire liens et pièces jointes, tester en bac à sable, chercher dans les boîtes, mettre en quarantaine, bloquer les IoC",
        "x": "Quelques minutes au lieu de plusieurs heures, de la même façon à chaque fois.",
        "wrong": [
          "Supprimer l’e-mail de toutes les boîtes et fermer le ticket",
          "Appeler le destinataire pour savoir s’il a cliqué",
          "Répondre à l’expéditeur pour confirmer que le lien est sûr"
        ]
      },
      "64489567-b79a-4ce0-8fe2-52fd304eb3e7": {
        "q": "Que faut-il automatiser EN PREMIER avec un SOAR ?",
        "a": "Les tâches fréquentes et simples : enrichissement, tickets, blocage d’IoC",
        "x": "Gardez les humains pour les décisions nouvelles et ambiguës.",
        "wrong": [
          "Les décisions de commandement pendant un incident",
          "Les notifications légales et réglementaires, car leurs délais sont stricts",
          "Le remplacement complet des analystes"
        ]
      },
      "036ec8b5-d0ba-4779-b5f6-51cb99e09be2": {
        "q": "Quel est le risque d’une correction entièrement automatique, sans contrôle humain ?",
        "a": "Un faux positif peut causer une panne, par exemple isoler le portable de la direction",
        "x": "Commencez avec une validation humaine, puis automatisez peu à peu.",
        "wrong": [
          "Elle agit trop vite pour que les analystes comprennent ce qu’elle a fait et pourquoi",
          "Elle coûte plus cher qu’un contrôle manuel",
          "Il n’y a aucun risque une fois les règles testées"
        ]
      },
      "e22b6209-0d9e-4f07-951d-a638946b156d": {
        "q": "SOAR : « orchestration » ou « automatisation », quelle différence ?",
        "a": "L’orchestration relie les outils en un seul processus ; l’automatisation exécute les étapes",
        "x": "L’orchestration est le chef d’orchestre, l’automatisation les musiciens.",
        "wrong": [
          "L’automatisation relie les outils en un seul processus ; l’orchestration exécute les étapes",
          "L’orchestration est faite à la main par les analystes",
          "L’automatisation n’a besoin d’aucun outil connecté"
        ]
      },
      "e6869347-6e64-48db-80de-1d89274216e9": {
        "q": "Capture complète de paquets ou NetFlow : quand utiliser chacun ?",
        "a": "PCAP pour analyser le contenu en détail ; NetFlow pour savoir qui a parlé à qui, à grande échelle",
        "x": "PCAP est lourd ; NetFlow est fait de métadonnées, peu coûteuses à garder longtemps.",
        "wrong": [
          "PCAP est toujours préférable, donc NetFlow est inutile dans un réseau d’entreprise moderne",
          "NetFlow contient les données échangées, donc PCAP est redondant",
          "Aucun des deux n’aide une enquête"
        ]
      },
      "5b4cd3b4-91b3-49ff-89cf-efaa80b985aa": {
        "q": "Qu’enregistre NetFlow/IPFIX ?",
        "a": "Les métadonnées des flux : adresses IP et ports, protocole, octets, horodatage",
        "x": "Pas de contenu, mais assez pour repérer le beaconing et l’exfiltration.",
        "wrong": [
          "Le contenu des e-mails",
          "Les mots de passe saisis à la connexion et les adresses web visitées par chaque utilisateur",
          "Des captures d’écran des postes"
        ]
      },
      "a38d1cf9-b93e-49b9-81c7-e17f13b2f1d5": {
        "q": "Syslog : « facility » ou « severity », quelle différence ?",
        "a": "Facility nomme le sous-système ; severity note l’urgence de 0 à 7",
        "x": "Exemples de facility : auth, kern, mail. Severity : 0 Emergency … 7 Debug. authpriv avec des échecs de connexion est un classique de la recherche de menaces.",
        "wrong": [
          "Severity nomme le sous-système ; facility note l’urgence de 0 à 7",
          "Facility est le port réseau utilisé par syslog",
          "Severity est l’adresse IP de l’émetteur"
        ]
      },
      "d7e42de3-149f-40c1-a751-ed76f6800486": {
        "q": "Que sont CEF et LEEF ?",
        "a": "Des formats de journaux structurés qui facilitent l’analyse",
        "x": "Des journaux structurés valent mieux que des regex sur du texte brut.",
        "wrong": [
          "Des algorithmes qui chiffrent les journaux pendant leur transport",
          "Des marques de pare-feu",
          "Des familles de logiciels malveillants"
        ]
      },
      "b667a07e-5f53-43b0-851f-8621d54ccf91": {
        "q": "Capturer le trafic avec un TAP réseau ou un port SPAN : quelle différence ?",
        "a": "TAP : copie passive, sans perte ; SPAN : miroir du commutateur, avec pertes possibles sous charge",
        "x": "Utilisez des TAP pour les liens critiques et l’analyse forensique.",
        "wrong": [
          "SPAN : copie passive, sans perte ; TAP : miroir du commutateur, avec pertes possibles sous forte charge",
          "Un TAP exige des agents installés sur les machines",
          "Les deux sont aussi fiables l’un que l’autre"
        ]
      },
      "684b663d-9155-48fb-ab1e-87565506ce91": {
        "q": "Pourquoi conserver les journaux DHCP pour la réponse aux incidents ?",
        "a": "Ils relient une adresse IP à un nom ou une adresse MAC à un moment donné",
        "x": "Sans eux, impossible de répondre à « quel portable était 10.4.2.88 ? ».",
        "wrong": [
          "Ils contiennent les mots de passe des utilisateurs",
          "Ils bloquent les logiciels malveillants en refusant une adresse aux appareils inconnus",
          "Ils améliorent les performances du Wi-Fi"
        ]
      },
      "b0371cc4-093e-4608-bca0-6b95770265c9": {
        "q": "À quoi servent les métadonnées quand le contenu est chiffré ?",
        "a": "TLS cache le contenu, mais pas les extrémités, les horaires, les tailles ni les certificats",
        "x": "Les empreintes JA3 et la taille des flux trahissent encore le C2.",
        "wrong": [
          "À rien : le trafic chiffré ne laisse aucune trace utile pour une enquête de sécurité",
          "À déchiffrer le contenu",
          "À remplacer un mandat judiciaire"
        ]
      },
      "935645ac-9425-4d75-8990-1fab10652fd7": {
        "q": "Qu’apportent les résultats d’un scan de vulnérabilités au SOC ?",
        "a": "Les faiblesses connues de chaque actif, pour situer les alertes",
        "x": "Une alerte sur une machine qui a la CVE critique correspondante passe en tête de file.",
        "wrong": [
          "La détection en temps réel des attaques en cours sur chaque actif",
          "Les mots de passe des utilisateurs",
          "Le contenu des e-mails"
        ]
      },
      "1826259e-bc56-4dd9-b512-5034b7c09df2": {
        "q": "Un analyste a besoin des octets exacts d’un téléchargement suspect. Quelle source utiliser ?",
        "a": "La capture complète de paquets, si elle a été conservée",
        "x": "Sinon, utilisez les journaux du proxy et la télémétrie du poste.",
        "wrong": [
          "Les enregistrements NetFlow",
          "Le syslog du proxy web, qui note chaque téléchargement",
          "Les journaux de requêtes DNS"
        ]
      },
      "9a45c0fd-58fd-4d86-9155-5ccfa2b89af9": {
        "q": "sFlow ou NetFlow : quelle différence ?",
        "a": "sFlow échantillonne les paquets ; NetFlow enregistre en principe chaque flux",
        "x": "sFlow est plus léger sur les liens rapides ; NetFlow sans échantillonnage est plus complet (NetFlow échantillonné existe aussi).",
        "wrong": [
          "sFlow est chiffré, alors que NetFlow ne l’est pas",
          "NetFlow échantillonne les paquets ; sFlow enregistre en principe chaque flux",
          "C’est le même protocole"
        ]
      }
    }
  },
  "cy-ir-forensics": {
    "title": "Réponse aux incidents et analyse forensique",
    "summary": "Gestion d'un incident, préservation des preuves et reprise.",
    "cards": {
      "ac077dff-8885-488a-89da-af753026d957": {
        "q": "Pourquoi faire une image de la mémoire avant d’éteindre la machine ?",
        "a": "La RAM contient les processus, les connexions, les clés et les malwares sans fichier",
        "x": "Outils : WinPmem, LiME ; analysez avec Volatility.",
        "wrong": [
          "La RAM est copiée automatiquement sur le disque lors d’un arrêt normal du système",
          "Les disques perdent leurs données sans courant",
          "Le système exige une image de la mémoire avant l’arrêt"
        ]
      },
      "24a54996-34f3-4e2f-9409-c3a5fffdc3a6": {
        "q": "Qu’est-ce qu’une image forensique, par rapport à une simple copie ?",
        "a": "Une copie bit à bit, avec l’espace supprimé et non alloué",
        "x": "Vérifiez avec une empreinte avant et après.",
        "wrong": [
          "Une sauvegarde compressée des fichiers de l’utilisateur",
          "Une copie du système de fichiers seulement, sans l’espace supprimé",
          "Une capture d’écran du système en marche"
        ]
      },
      "c4de7452-c671-404a-842d-9298a9098dd9": {
        "q": "À quoi sert un bloqueur d’écriture (write blocker) ?",
        "a": "À empêcher toute modification du support de preuve pendant l’acquisition",
        "x": "Il préserve l’intégrité de la preuve et sa recevabilité.",
        "wrong": [
          "À chiffrer le disque de preuve",
          "À bloquer tout le trafic réseau vers la machine suspecte pendant l’acquisition",
          "À effacer le disque de destination"
        ]
      },
      "c904a8e3-d8be-47c2-be78-0b1ce7401212": {
        "q": "Qu’est-ce qu’une obligation de conservation légale (legal hold) ?",
        "a": "L’ordre de ne pas supprimer des données pertinentes",
        "x": "Elle passe avant les calendriers de conservation habituels.",
        "wrong": [
          "La retenue d’un suspect sur place en attendant la police",
          "Le chiffrement des preuves pour leur stockage",
          "Le blocage de l’adresse IP de l’attaquant"
        ]
      },
      "8687d305-bce9-4595-9fdb-1799b4038c58": {
        "q": "Qu’est-ce que l’analyse chronologique (timeline analysis) ?",
        "a": "Classer les traces par heure pour reconstituer les actions de l’attaquant",
        "x": "Des outils comme Plaso créent des super-chronologies.",
        "wrong": [
          "Planifier les sauvegardes sur plusieurs fuseaux horaires",
          "Estimer l’objectif de temps de reprise",
          "Fixer les dates et les heures du prochain test d’intrusion contre le réseau"
        ]
      },
      "d7ff7bc4-7372-4881-a782-8c7d0cd02a7e": {
        "q": "Confinement ou éradication : quelle différence ?",
        "a": "Le confinement arrête la propagation ; l’éradication supprime la cause",
        "x": "Ensuite, rétablissez les systèmes et surveillez une réinfection.",
        "wrong": [
          "C’est la même étape",
          "L’éradication vient toujours avant le confinement dans le cycle du NIST",
          "Le confinement supprime le logiciel malveillant"
        ]
      },
      "460c4973-2719-4b2a-8a7b-0476c43ee060": {
        "q": "Qu’est-ce qu’un bilan des leçons apprises (lessons learned) ?",
        "a": "Un bilan après l’incident, sans chercher de coupable, pour améliorer les mesures",
        "x": "Mettez ensuite à jour les playbooks et les détections.",
        "wrong": [
          "Un bilan pour décider qui doit être licencié",
          "Une procédure judiciaire contre l’attaquant",
          "Une réunion pour trouver quel membre du personnel a causé l’incident et le sanctionner"
        ]
      },
      "7945a1c6-6901-4246-aaba-606ee6e3de48": {
        "q": "Pourquoi communiquer hors bande pendant un incident majeur ?",
        "a": "L’attaquant surveille peut-être les e-mails et le chat habituels",
        "x": "Utilisez un canal séparé, prévu à l’avance.",
        "wrong": [
          "L’e-mail est trop lent pendant un incident",
          "La réglementation impose le téléphone plutôt que l’e-mail pendant un incident",
          "Le SOC surveille les e-mails du personnel"
        ]
      },
      "4d6209fa-c4f0-4b95-ba50-952c234bbb86": {
        "q": "Qu’est-ce qu’un playbook de réponse aux incidents ?",
        "a": "Une procédure prévue à l’avance, étape par étape, pour un type d’incident",
        "x": "Par exemple : hameçonnage, rançongiciel, compte compromis.",
        "wrong": [
          "Une liste des groupes d’attaquants connus et des secteurs qu’ils visent",
          "Un rapport de test d’intrusion",
          "Un inventaire des actifs touchés"
        ]
      },
      "7fe5aa22-bac9-4274-b798-b4148e620845": {
        "q": "Qui décide d’avertir ou non les autorités et les clients ?",
        "a": "La direction avec le service juridique, selon les lois et les contrats",
        "x": "Les délais varient : RGPD 72 heures ; SEC 4 jours ouvrés pour un incident important.",
        "wrong": [
          "L’analyste SOC qui a découvert l’incident, puisqu’il le connaît le mieux",
          "L’équipe des relations publiques, sans avis juridique",
          "L’administrateur du système touché"
        ]
      },
      "b9cb6b13-eb1c-4e2d-ad4b-199f3625eabf": {
        "q": "Quelle trace clé montre l’exécution de programmes sous Windows ?",
        "a": "Les fichiers Prefetch (ainsi que Amcache et ShimCache)",
        "x": "Ils montrent ce qui a été exécuté, et quand.",
        "wrong": [
          "Le fichier hosts",
          "Le fichier d’échange, qui enregistre tous les programmes exécutés",
          "Les fichiers desktop.ini"
        ]
      },
      "28540a25-d4a1-4d7b-a976-28708dd09599": {
        "q": "Quelles sont, dans l’ordre, les quatre phases du cycle classique de réponse aux incidents du NIST SP 800-61 (Rev. 2) ?",
        "a": "Préparation ; détection et analyse ; confinement, éradication et rétablissement ; activité post-incident",
        "x": "C’est dans la préparation que tout se joue. SP 800-61 Rev. 3 (2025) relie maintenant la réponse aux fonctions du NIST CSF 2.0, mais ce cycle reste le modèle courant.",
        "wrong": [
          "Identifier ; protéger ; détecter ; répondre",
          "Détection ; confinement ; rétablissement ; leçons apprises",
          "Préparation ; identification ; éradication ; rapport"
        ]
      },
      "41d295a5-d45d-458b-b40f-cea0b95200e9": {
        "q": "Que comprend la phase de préparation ?",
        "a": "Playbooks, outils, sauvegardes, listes de contacts, formation, exercices sur table",
        "x": "On n’invente pas une procédure au milieu d’un incident.",
        "wrong": [
          "L’achat d’une cyberassurance",
          "Le recrutement d’un avocat externe",
          "Rien avant une attaque, afin que les plans correspondent à l’incident réel"
        ]
      },
      "a147fa52-30d5-41b7-bb18-a9ae607f644b": {
        "q": "Détection et analyse : pourquoi forment-elles une seule phase ?",
        "a": "Une alerte n’est pas un incident tant que l’analyse n’a pas confirmé sa portée et son impact",
        "x": "Triez d’abord : validez, puis déclarez.",
        "wrong": [
          "Ce sont deux phases séparées dans le modèle du NIST",
          "L’analyse attend la fin du confinement",
          "Une alerte seule suffit pour déclarer un incident et commencer aussitôt le confinement"
        ]
      },
      "d34898ad-120e-4e0e-a79f-d3b339efaa7a": {
        "q": "Confinement à court terme ou à long terme : quelle différence ?",
        "a": "Court terme : isoler tout de suite ; long terme : des correctifs solides sans arrêter l’activité",
        "x": "Débranchez d’abord le câble réseau ; reconstruisez proprement ensuite.",
        "wrong": [
          "Court terme : corriger tous les systèmes ; long terme : isoler les machines du reste du réseau",
          "Long terme : attendre que l’attaque s’arrête",
          "Court terme : supprimer les preuves"
        ]
      },
      "62013fee-a1dd-4900-a884-6a52d3bd640b": {
        "q": "Un rançongiciel se propage. Quelle stratégie de confinement choisir ?",
        "a": "Isoler tout de suite les machines touchées, SANS les éteindre",
        "x": "L’arrêt efface les preuves en mémoire et peut déclencher une charge destructrice.",
        "wrong": [
          "Éteindre immédiatement toutes les machines",
          "Le laisser s’exécuter pendant que vous observez",
          "Contacter l’attaquant pour gagner du temps pendant la vérification des sauvegardes"
        ]
      },
      "f630c6bb-9434-47c9-84de-f215598c5091": {
        "q": "Quand vaut-il mieux effacer et reconstruire que nettoyer un logiciel malveillant ?",
        "a": "Quand la persistance est incertaine : reconstruisez depuis un support sain",
        "x": "Un nettoyage ne prouve pas qu’un rootkit a disparu.",
        "wrong": [
          "Dès que reconstruire est plus rapide que nettoyer, quel que soit le risque",
          "Jamais ; il faut toujours nettoyer",
          "Seulement pour les serveurs, jamais pour les portables"
        ]
      },
      "48914d12-fe3c-4a9a-8df1-9dc21524fd0c": {
        "q": "Que faut-il faire AVANT le rétablissement (remise en service) ?",
        "a": "Vérifier l’éradication et confirmer un moyen de restauration sain",
        "x": "Rétablir avec la même vulnérabilité, c’est se faire réinfecter.",
        "wrong": [
          "Restaurer d’abord la sauvegarde, puis vérifier si le malware a disparu",
          "Avertir les clients avant toute autre chose",
          "Payer la rançon pour obtenir la clé"
        ]
      },
      "7b3d7c12-c647-4537-af89-618b298b76c3": {
        "q": "Quels sont les deux résultats de l’activité post-incident ?",
        "a": "Un bilan des leçons apprises et des améliorations concrètes des mesures",
        "x": "Réinjectez les constats dans les détections et les playbooks.",
        "wrong": [
          "Des sanctions contre le personnel dont les erreurs ont causé l’incident",
          "Une demande de budget plus élevé",
          "Un communiqué de presse"
        ]
      },
      "b13f054d-2984-4a82-9cc9-7d9bd1a9d540": {
        "q": "Qu’est-ce qu’un exercice sur table (tabletop exercise) ?",
        "a": "Une discussion guidée d’un scénario d’incident avec les parties prenantes",
        "x": "Il teste le plan et les personnes sans toucher à la production.",
        "wrong": [
          "Une attaque réelle contre les systèmes de production avec la red team",
          "Une simulation d’attaque automatisée en laboratoire",
          "Une relecture des rapports d’incident de l’an dernier"
        ]
      },
      "7285f717-fed0-4d85-9ab7-85a49e5aa0cd": {
        "q": "Qui doit participer à la cellule de crise d’un incident ?",
        "a": "Le responsable de la réponse, l’exploitation IT, la communication, le juridique et les métiers touchés",
        "x": "Des rôles définis à l’avance valent mieux qu’une foule improvisée.",
        "wrong": [
          "Seulement la direction générale et le RSSI",
          "Tout le service informatique, avec tous les fournisseurs, pour que personne ne manque une mise à jour",
          "Uniquement l’équipe du SOC"
        ]
      },
      "606d2036-807c-4ce9-9fc4-23893e264013": {
        "q": "Quel est l’ordre de volatilité (RFC 3227) ?",
        "a": "Du plus volatil au moins volatil : registres et cache du processeur, puis mémoire, avant le disque",
        "x": "RFC 3227 : registres et cache ; tables de routage, ARP et processus, et mémoire ; fichiers temporaires ; disque ; journaux distants ; configuration physique ; supports d’archives.",
        "wrong": [
          "Le disque d’abord, car il contient le plus de données",
          "Les journaux d’abord, car ils montrent la chronologie",
          "Les sauvegardes d’abord, car ce sont les plus sûres"
        ]
      },
      "44aeae8d-4503-40f3-b2a0-c1202efb99b5": {
        "q": "Qu’est-ce que la chaîne de possession (chain of custody) ?",
        "a": "Un suivi écrit et continu de qui a manipulé la preuve, quand et pourquoi",
        "x": "Une interruption peut rendre la preuve irrecevable au tribunal.",
        "wrong": [
          "Un verrou qui protège les sacs de preuves dans une armoire fermée du SOC",
          "Une suite de règles de pare-feu",
          "Une note de passation entre équipes"
        ]
      },
      "4dbc0c16-b116-4252-bca0-70089cc77f2b": {
        "q": "Pourquoi calculer l’empreinte d’une preuve lors de l’acquisition ?",
        "a": "Pour prouver plus tard que la copie est identique à l’original",
        "x": "SHA-256 avant et après ; une différence indique une preuve altérée.",
        "wrong": [
          "Pour compresser la preuve afin qu’elle tienne sur un disque plus petit",
          "Pour la chiffrer",
          "Pour lui donner un nom de fichier"
        ]
      },
      "be37e03c-113b-4dd5-87fe-870998837bd9": {
        "q": "Un analyste trouve une clé USB dans le parking. Pourquoi ne pas la brancher ?",
        "a": "Cela modifie les métadonnées et risque d’introduire un malware",
        "x": "La curiosité est souvent le début d’un incident.",
        "wrong": [
          "Cela annule la garantie de l’ordinateur",
          "Les clés trouvées ont des connecteurs dépassés",
          "Les clés USB ne sont plus prises en charge par les systèmes actuels"
        ]
      },
      "d510d2a0-2814-4c7b-855f-4dc9d0c897d3": {
        "q": "Analyse forensique « dead-box » ou « live » : quelle différence ?",
        "a": "Dead-box : image du disque d’une machine éteinte ; live : capture de la RAM d’un système en marche",
        "x": "Commencez en live pour les données volatiles, puis passez en dead-box.",
        "wrong": [
          "Live : image prise après l’arrêt",
          "Dead-box : toujours plus rapide, et elle recueille plus de données volatiles que l’analyse d’un système en marche",
          "L’analyse live est illégale"
        ]
      },
      "b4f390ea-b2a8-40f2-a2c9-7d40582a87f6": {
        "q": "Après une panne, l’entreprise peut perdre au plus 1 heure de données, mais doit être de nouveau en ligne en 4 heures. Quelle valeur est le RPO ?",
        "a": "La limite de 1 heure de perte de données est le RPO ; le délai de 4 heures est le RTO",
        "x": "Le RPO fixe la fréquence des sauvegardes ; le RTO fixe la vitesse de reprise.",
        "wrong": [
          "Le délai de 4 heures est le RPO ; la limite de 1 heure est le RTO, car elle mesure la vitesse de reprise",
          "Les deux valeurs sont des RPO ; le RTO mesure tout autre chose",
          "La limite de 1 heure est le MTD ; le délai de 4 heures est le RPO"
        ]
      },
      "205a598c-7e27-49d9-afcb-e2ae18dd1f02": {
        "q": "Qu’est-ce que la règle de sauvegarde 3-2-1 ?",
        "a": "3 copies, 2 supports différents, 1 hors site ou hors ligne",
        "x": "La copie hors ligne ou isolée du réseau met en échec le rançongiciel.",
        "wrong": [
          "3 administrateurs, 2 clés, 1 coffre",
          "3 sites, 2 fournisseurs cloud et 1 bandothèque, tous synchronisés",
          "3 sauvegardes par jour"
        ]
      },
      "42453706-cfa3-4e6b-9f11-8e460da9816e": {
        "q": "Pourquoi faut-il tester les sauvegardes, et pas seulement les faire ?",
        "a": "Une restauration jamais testée échoue au moment où vous en avez le plus besoin",
        "x": "Les groupes de rançongiciels visent d’abord les sauvegardes.",
        "wrong": [
          "Les tests prennent trop de temps",
          "Les sauvegardes n’échouent jamais",
          "La plupart des auditeurs interdisent de tester une restauration sur la production"
        ]
      },
      "229111c6-eb33-497d-8c93-75080b440d95": {
        "q": "Continuité d’activité ou reprise après sinistre : quelle différence ?",
        "a": "La continuité maintient l’activité pendant la perturbation ; la reprise rétablit ensuite l’informatique",
        "x": "BC est le plan de l’entreprise, DR la reprise technique.",
        "wrong": [
          "La reprise maintient l’activité pendant la perturbation ; la continuité rétablit ensuite l’informatique",
          "La continuité concerne seulement les inondations",
          "La reprise après sinistre remplace la continuité"
        ]
      },
      "623e2c90-4e7b-484c-a59d-b1f142b5bb05": {
        "q": "Site chaud (hot site) ou site froid (cold site) : quelle différence ?",
        "a": "Chaud : une réplique prête à fonctionner ; froid : un local vide à équiper",
        "x": "Le site tiède est entre les deux. Votre RTO décide lequel vous payez.",
        "wrong": [
          "Ce sont des zones climatiques pour les centres de données",
          "Le site chaud fonctionne en été et le site froid en hiver, selon le contrat",
          "Le site froid prend le relais instantanément"
        ]
      },
      "f0418a75-2a2e-43b8-b69e-077ad111b0e2": {
        "q": "Quel est le rôle de la segmentation du réseau dans le confinement ?",
        "a": "Des segments déjà prêts permettent d’isoler un VLAN sans arrêter l’entreprise",
        "x": "La microsegmentation limite par défaut les mouvements latéraux.",
        "wrong": [
          "Elle accélère le trafic",
          "Elle détecte automatiquement les logiciels malveillants sur chaque segment du réseau",
          "Elle ne joue aucun rôle dans le confinement"
        ]
      },
      "3df2fd7b-ce03-4bd1-b7f7-ea21fb1ab43b": {
        "q": "Pourquoi changer tous les identifiants potentiellement exposés pendant l’éradication ?",
        "a": "Les attaquants volent des identifiants ; un mot de passe réutilisé rouvre la porte",
        "x": "Changez aussi les comptes de service et les clés d’API, pas seulement les mots de passe.",
        "wrong": [
          "Cela montre à la direction que l’équipe travaille",
          "Seule la conformité l’exige",
          "Un mot de passe ne peut pas fuiter pendant un incident, donc le changer est facultatif"
        ]
      },
      "e50974e8-e01d-4d76-ab7b-def1145b382c": {
        "q": "Un membre de la direction veut « payer la rançon discrètement ». Quelle est la bonne réponse ?",
        "a": "Faire remonter la question à la direction et au service juridique",
        "x": "Payer finance le crime et ne garantit pas de récupérer les données ; payer un groupe sous sanctions peut aussi être illégal (voir les consignes de l’OFAC américain). La décision est commerciale et juridique, jamais celle de l’analyste seul.",
        "wrong": [
          "Payer discrètement et n’en parler à personne",
          "Supprimer les sauvegardes avant de payer la rançon",
          "Cacher l’incident au service juridique jusqu’à la fin du paiement"
        ]
      },
      "c7c89a0c-4809-4fdd-b63b-9a6c043e5221": {
        "q": "Que faire pendant la première heure d’un incident majeur ?",
        "a": "Déclarer l’incident, réunir l’équipe, ouvrir un canal de communication, évaluer l’étendue",
        "x": "Évaluez avant d’agir ; une correction trop rapide détruit des preuves.",
        "wrong": [
          "Reconstruire les serveurs touchés",
          "Envoyer un e-mail à tous les clients",
          "Attendre d’autres alertes avant de déclarer quoi que ce soit ou d’appeler quelqu’un d’autre"
        ]
      },
      "29854d1c-ee73-4fc5-b379-f7b77685a605": {
        "q": "Pourquoi tenir un journal des communications pendant un incident ?",
        "a": "Pour savoir qui savait quoi, et quand, lors d’un examen juridique",
        "x": "La mémoire est peu fiable sous stress ; les autorités peuvent aussi demander ces informations.",
        "wrong": [
          "Pour former les nouveaux membres du personnel",
          "Pour alimenter les réseaux sociaux de l’entreprise au sujet de l’incident",
          "Pour facturer les heures"
        ]
      },
      "892b4344-f841-4336-9b1c-27a04c6dd7e6": {
        "q": "Qu’est-ce que l’analyse de la cause racine en réponse aux incidents ?",
        "a": "Trouver la défaillance de fond qui a permis l’incident",
        "x": "Corrigez la cause (un VPN sans correctif), pas seulement le symptôme (le rançongiciel).",
        "wrong": [
          "Trouver quelle personne a cliqué sur le lien",
          "Lister les événements de l’incident dans l’ordre où ils se sont produits",
          "Choisir un nouveau produit de sécurité"
        ]
      },
      "c605351c-31d5-4bda-920a-c39a7892c109": {
        "q": "La même attaque réussit de nouveau trois mois plus tard. Qu’est-ce qui a échoué ?",
        "a": "Les corrections prévues après l’incident n’ont jamais été faites ou vérifiées",
        "x": "Suivez les actions jusqu’à leur fin, avec des responsables et des dates.",
        "wrong": [
          "Les attaquants ont eu de la chance",
          "Les outils de sécurité ne peuvent pas arrêter une attaque dont le chemin est déjà connu",
          "Le cycle des correctifs était trop lent"
        ]
      },
      "3dace4df-830b-4a65-b42a-824537351e0c": {
        "q": "Quelle est la tension entre « conserver les preuves » et « reprendre l’activité » ?",
        "a": "L’analyse forensique veut figer les systèmes ; l’entreprise veut les remettre en ligne",
        "x": "Réglez la question à l’avance dans le plan, avec l’accord de la direction.",
        "wrong": [
          "Il n’y a aucune tension",
          "Il faut toujours reprendre l’activité d’abord",
          "Il faut toujours figer les systèmes pour l’analyse, même si l’entreprise reste longtemps à l’arrêt"
        ]
      },
      "ce29d613-65da-4fd7-9077-829dab089996": {
        "q": "Pourquoi impliquer tôt le service juridique en cas de violation présumée ?",
        "a": "Le secret professionnel, les notifications et les preuves ont des conséquences juridiques",
        "x": "Un faux pas peut engager la responsabilité de l’entreprise.",
        "wrong": [
          "Les avocats suppriment le malware et rétablissent les systèmes plus vite que l’informatique",
          "C’est la tradition",
          "Pour ralentir la réponse"
        ]
      },
      "d7a173be-25ce-40e8-b71e-3c96bf80c037": {
        "q": "Quelle mesure montre que la réponse aux incidents s’améliore avec le temps ?",
        "a": "Le temps moyen de détection et de réponse baisse, et les causes répétées diminuent",
        "x": "Mesurez, ne devinez pas.",
        "wrong": [
          "Le nombre d’alertes par jour, qui doit augmenter à mesure que la réponse s’améliore",
          "Le budget dépensé en outils",
          "Le nombre d’analystes"
        ]
      }
    }
  }
};
