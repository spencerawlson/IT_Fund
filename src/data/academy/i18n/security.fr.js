// Traduction fr-FR (français de France), registre « vous » des decks
// Security+ (sec-concepts … sec-ai-apps : 9 decks, 124 cartes, 6 puzzles)
// — deuxième tranche de contenu cartes (2026-12-17), après les decks
// gratuits. SOURCE D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs
// via cardsI18n.js ; ne jamais importer depuis le code de l'application
// (les réponses premium ne doivent pas entrer dans le bundle public).
// Règle de l'UUID partagé : chaque traduction recouvre l'UUID anglais de
// la même carte/puzzle (la progression est clé par UUID), jamais un nouvel
// UUID ni un rev augmenté. Commandes, chemins et acronymes d'examen restent
// en anglais (docs/LOCALIZATION-GLOSSARY.md).
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "sec-concepts": {
    "title": "Concepts de sécurité",
    "summary": "CIA, AAA, contrôles, confiance zéro (zero trust) et gestion des changements. (Domaine 1.0)",
    "cards": {
      "10450ac1-3d74-45f8-963e-e978073be8e8": {
        "q": "Que signifie la triade CIA ?",
        "a": "Confidentialité, intégrité, disponibilité",
        "x": "Les trois objectifs fondamentaux de la sécurité de l'information.",
        "wrong": [
          "Contrôle, identité, accès",
          "Chiffrement, intégrité, authentification, pour cette configuration",
          "Confidentialité, identité, responsabilité, à cette fin"
        ]
      },
      "65a0ec93-3e41-4a0f-80e6-c5f15e19ee9f": {
        "q": "Le chiffrement protège principalement quel objectif de la triade CIA ?",
        "a": "La confidentialité",
        "x": "Le hachage protège l'intégrité ; la redondance protège la disponibilité.",
        "wrong": [
          "L'intégrité",
          "La disponibilité (dans la pratique courante)",
          "La non-répudiation (dans l'usage quotidien)"
        ]
      },
      "cf69eafe-e3c0-4346-b862-ee7edfaa02e6": {
        "q": "Le hachage protège principalement quel objectif ?",
        "a": "L'intégrité",
        "x": "Un fichier modifié produit une empreinte différente.",
        "wrong": [
          "La confidentialité",
          "La disponibilité",
          "L'autorisation"
        ]
      },
      "7e02807d-4008-4df1-896b-489d858a7f54": {
        "q": "Que signifie la non-répudiation ?",
        "a": "L'expéditeur ne peut pas nier l'avoir envoyé",
        "x": "Les signatures numériques assurent la non-répudiation.",
        "wrong": [
          "Les données ne peuvent pas être lues par des personnes non autorisées",
          "Le service reste disponible pendant une attaque",
          "Les utilisateurs peuvent réinitialiser leur mot de passe quand ils l'oublient"
        ]
      },
      "46312b8b-a6ea-46ee-a914-b3cf746188f2": {
        "q": "Quels sont les éléments de AAA ?",
        "a": "Authentification, autorisation, journalisation",
        "x": "Prouver qui vous êtes, décider ce que vous pouvez faire, journaliser ce que vous avez fait.",
        "wrong": [
          "Accès, audit, alerte",
          "Autorisation, disponibilité, audit — les trois A",
          "Authentifier, autoriser, archiver"
        ]
      },
      "b5e90f7e-c550-4df0-8c2d-367693081dbf": {
        "q": "Les catégories de contrôles (SY0-701) ?",
        "a": "Technique, managérial, opérationnel, physique",
        "x": "Technique = pare-feu ; managérial = politique ; opérationnel = rotation des gardes ; physique = serrures.",
        "wrong": [
          "Préventif, détectif, correctif — selon la fonction du contrôle",
          "Matériel, logiciel, personnes — les choses elles-mêmes",
          "Fort, moyen, faible — selon leur robustesse"
        ]
      },
      "31c62f8c-6af6-465e-80f0-ca01faaa6206": {
        "q": "Une caméra de sécurité est principalement quel type de contrôle ?",
        "a": "Détectif",
        "x": "Types : préventif, dissuasif, détectif, correctif, compensatoire, directif.",
        "wrong": [
          "Préventif",
          "Correctif",
          "Directif (la forme standard)"
        ]
      },
      "5117b6af-dddc-403d-8f37-639d1667e239": {
        "q": "Qu'est-ce qu'un contrôle compensatoire ?",
        "a": "Un contrôle alternatif quand le contrôle principal n'est pas faisable",
        "x": "Exemple : isoler un système hérité qui ne peut pas être corrigé.",
        "wrong": [
          "Un contrôle de secours qui duplique exactement le premier",
          "Un contrôle qui paie les dommages après un incident",
          "Un contrôle détectif, qui repère les problèmes après coup"
        ]
      },
      "f67adf3b-2519-47c4-be0e-e8e45f76bcc1": {
        "q": "Quelle est l'idée centrale de la confiance zéro (zero trust) ?",
        "a": "Ne jamais faire confiance, toujours vérifier, à chaque requête, dans la plupart des environnements",
        "x": "Plan de contrôle (moteur/administrateur de politique) et plan de données (point d'application de la politique).",
        "wrong": [
          "Faire confiance à tout ce qui est derrière le pare-feu",
          "Faire confiance pour toujours aux utilisateurs vérifiés",
          "Bloquer tout le trafic"
        ]
      },
      "0b5b2c72-c47a-4198-aac8-6fb51839dcf3": {
        "q": "Qu'est-ce qu'une analyse d'écart (gap analysis) ?",
        "a": "Comparer la posture actuelle à une norme visée",
        "x": "Souvent mesurée par rapport à des référentiels comme le NIST CSF ou l'ISO 27001.",
        "wrong": [
          "Un test d'intrusion, qui exploite activement les failles trouvées",
          "Un transfert de risque, qui confie le risque à un assureur",
          "Une analyse de vulnérabilités, qui liste les failles sans les exploiter"
        ]
      },
      "364ec301-abbc-4a55-bfc1-9ce165d97985": {
        "q": "Pourquoi une alerte d'un pot de miel (honeypot) est-elle considérée comme très fiable, contrairement à une alerte d'un IDS de production ?",
        "a": "Aucun utilisateur légitime ne touche jamais un pot de miel, donc toute interaction est presque certainement malveillante",
        "x": "Les honeynets, honeyfiles et honeytokens sont des technologies de leurre apparentées.",
        "wrong": [
          "Parce qu'un pot de miel bloque l'attaquant automatiquement",
          "Parce que les pots de miel ne tournent que sur des serveurs de production avec de vraies données — un leurre a besoin de trafic réel pour attirer les attaquants, donc ses alertes sont aussi bruyantes que celles d'un IDS de production",
          "Parce qu'un pot de miel est une signature IDS, un motif qui correspond à des attaques connues"
        ]
      },
      "d141b74e-e147-4cad-a9d7-cad9a64b2965": {
        "q": "Pourquoi la gestion des changements compte-t-elle pour la sécurité ?",
        "a": "Les changements non revus causent pannes et vulnérabilités",
        "x": "Approbation, analyse d'impact, résultats de tests et plan de retour arrière.",
        "wrong": [
          "Elle accélère les livraisons en supprimant les étapes de revue",
          "Elle supprime le besoin de correctifs réguliers",
          "Elle suit principalement l'approbation du budget des achats informatiques"
        ]
      }
    }
  },
  "sec-threats": {
    "title": "Acteurs de la menace et ingénierie sociale",
    "summary": "Qui attaque, pourquoi, et comment on trompe les gens. (Objectifs 2.1, 2.2)",
    "cards": {
      "b8421503-7b33-43f7-8e60-c3a627043c9f": {
        "q": "Quel acteur de la menace dispose du plus de ressources et de persistance ?",
        "a": "L'État-nation",
        "x": "Souvent derrière les APT (menaces persistantes avancées).",
        "wrong": [
          "L'attaquant peu qualifié",
          "L'hacktiviste (dans ce flux de travail)",
          "L'initié"
        ]
      },
      "d66c3670-681d-47c8-a04f-b0c5cfb60dea": {
        "q": "Quel acteur est motivé par une idéologie ou une cause ?",
        "a": "L'hacktiviste",
        "x": "Les défigurations de sites et les DDoS sont des tactiques courantes.",
        "wrong": [
          "Le crime organisé",
          "L'État-nation (dans ce processus)",
          "Le shadow IT (la variante courante)"
        ]
      },
      "6be694c1-0251-43d4-a823-e4d960baa203": {
        "q": "Qu'est-ce que le shadow IT ?",
        "a": "Des systèmes ou applications utilisés sans l'approbation de l'informatique",
        "x": "Crée un risque non géré et des fuites de données.",
        "wrong": [
          "Le piratage du dark web",
          "Un type de logiciel malveillant",
          "Des sauvegardes chiffrées"
        ]
      },
      "f9e82f10-2818-45a0-8c00-d71dc00ace1a": {
        "q": "Qu'est-ce que l'hameçonnage (phishing) ?",
        "a": "Des messages frauduleux qui poussent les utilisateurs à agir",
        "x": "Le spear phishing cible des individus ; le whaling cible les dirigeants.",
        "wrong": [
          "Forcer les mots de passe par essais répétés",
          "Scanner les ports pour trouver les services ouverts",
          "Écouter le trafic Wi-Fi sur les réseaux publics"
        ]
      },
      "91a83869-37eb-4038-8ff2-1d167bede01a": {
        "q": "En quoi le vishing diffère-t-il du smishing ?",
        "a": "Le vishing utilise des appels vocaux ; le smishing utilise des SMS — les deux sont de l'hameçonnage par un autre canal",
        "x": "Le smishing passe par SMS ; l'hameçonnage par e-mail.",
        "wrong": [
          "Le vishing utilise des appels vidéo avec un visage cloné ; le smishing utilise des appels vocaux — l'attaquant deepfake un appel vidéo pour le vishing et lit un script au téléphone pour le smishing",
          "Le vishing est un logiciel malveillant diffusé par e-mail ; le smishing est un logiciel malveillant diffusé par SMS, dans ce contexte",
          "Le vishing cible les connexions VPN ; le smishing cible les boîtes vocales"
        ]
      },
      "2485c179-4b63-4a14-af90-d725a53f2d59": {
        "q": "Un appelant prétend être de l'informatique, annonce un incident de sécurité et demande votre mot de passe pour « vérifier votre compte ». Quelle technique est-ce ?",
        "a": "Le prétexte (pretexting) — inventer un scénario crédible pour extraire des informations ou un accès",
        "x": "Exemple : se faire passer pour le support informatique qui a besoin de votre mot de passe.",
        "wrong": [
          "Le talonnage (tailgating), suivre quelqu'un par une porte",
          "Le typosquatting, enregistrer un domaine sosie",
          "Le watering hole, compromettre un site que la cible visite — l'attaquant a empoisonné le portail du support informatique, donc l'appelant connaît déjà votre nom quand il téléphone"
        ]
      },
      "84ab8eeb-c5a8-4fe3-b709-3b7133b6d1ce": {
        "q": "En quoi une attaque watering hole diffère-t-elle d'un e-mail de spear phishing ?",
        "a": "Un watering hole compromet un site que le groupe ciblé visite déjà, au lieu de contacter directement la victime",
        "x": "Cible une communauté plutôt qu'une seule personne.",
        "wrong": [
          "Un watering hole inonde le site du groupe de trafic",
          "Un watering hole envoie directement au groupe une pièce jointe malveillante — l'attaquant envoie la charge utile à chaque membre au lieu d'attendre qu'ils visitent le site compromis",
          "Un watering hole enregistre un sosie du propre domaine du groupe"
        ]
      },
      "dc417025-6f47-4d08-a39d-b07472d0ed28": {
        "q": "Un utilisateur tape « gooogle.com » et arrive sur une fausse page de connexion qui vole son mot de passe. Comment s'appelle cette attaque ?",
        "a": "Le typosquatting — enregistrer des domaines sosies pour attraper les URL mal tapées",
        "x": "Aussi appelé détournement d'URL ; utilisé pour l'hameçonnage et les logiciels malveillants.",
        "wrong": [
          "L'empoisonnement DNS, qui corrompt les entrées du cache du résolveur — le résolveur envoie les visiteurs de gooogle.com vers le serveur de l'attaquant, donc le domaine mal tapé ne compte jamais",
          "Corriger les fautes de frappe dans les documents avant publication",
          "Forcer des URL par essais pour trouver des pages cachées"
        ]
      },
      "1205c3ba-5933-4248-a964-ead64d75e3e8": {
        "q": "Les finances reçoivent un e-mail urgent du « PDG » demandant un virement vers un nouveau compte fournisseur. Aucun logiciel malveillant n'est joint. Quelle est cette attaque ?",
        "a": "La compromission d'e-mail professionnel (BEC) — un e-mail professionnel piraté ou usurpé demandant des paiements frauduleux",
        "x": "Vérifiez les changements de paiement hors bande, par téléphone.",
        "wrong": [
          "Le filtrage anti-spam, qui bloque les courriers indésirables avant livraison",
          "Le chiffrement d'e-mail, qui brouille les factures en transit — le message du PDG était chiffré, donc les finances ne pouvaient pas vérifier le nouveau compte fournisseur avant de virer l'argent",
          "Une panne du serveur de messagerie qui bloque tous les e-mails"
        ]
      },
      "672ef428-4196-411b-8328-57852380d099": {
        "q": "Un attaquant attend près de l'entrée du bureau et se glisse derrière un employé qui vient de badger. Comment cela s'appelle-t-il ?",
        "a": "Le talonnage (tailgating/piggybacking) — suivre une personne autorisée par une porte sécurisée",
        "x": "Atténué par les sas de contrôle d'accès (mantraps) et la formation.",
        "wrong": [
          "L'espionnage par-dessus l'épaule (shoulder surfing), regarder les mots de passe par-dessus une épaule",
          "La fouille de poubelles (dumpster diving), chercher des secrets dans les papiers jetés",
          "Le prétexte, inventer un scénario pour extraire des informations — l'attaquant prétendait être un livreur avec un colis, et l'employé lui a tenu la porte"
        ]
      },
      "5cb8e812-1f51-447b-b68f-7d3b7a0c39d1": {
        "q": "Quelle est la défense la plus efficace contre l'ingénierie sociale ?",
        "a": "La sensibilisation à la sécurité plus des procédures de vérification",
        "x": "Les filtres techniques aident, mais ce sont les personnes qui sont ciblées.",
        "wrong": [
          "Un pare-feu nouvelle génération avec inspection SSL",
          "Des correctifs plus rapides sur chaque poste et serveur",
          "Des exigences de mots de passe plus longs pour tout le personnel"
        ]
      },
      "29e38a7b-68fc-45e4-a6b1-8032ba15af9f": {
        "q": "Qu'est-ce qu'une surface d'attaque ?",
        "a": "Chaque point par lequel un attaquant pourrait entrer",
        "x": "Réduisez-la en supprimant les services, ports et comptes inutilisés.",
        "wrong": [
          "Un site défiguré, sa page d'accueil remplacée par des pirates",
          "Une règle de pare-feu, qui bloque un point d'entrée à la fois",
          "Uniquement une cible DDoS, inondée jusqu'à ne plus répondre"
        ]
      }
    }
  },
  "sec-malware": {
    "title": "Logiciels malveillants et indicateurs d'attaque",
    "summary": "Types de logiciels malveillants et signes de compromission. (Objectif 2.4)",
    "cards": {
      "4db6b3c3-ab69-4767-a194-b44365c9405c": {
        "q": "Quel logiciel malveillant se réplique sur les réseaux sans action de l'utilisateur ?",
        "a": "Le ver (worm)",
        "x": "Un virus a besoin d'un fichier hôte et d'une action de l'utilisateur pour se propager.",
        "wrong": [
          "Le virus",
          "Le cheval de Troie",
          "La bombe logique"
        ]
      },
      "210fb70b-421a-4214-9975-5bd1a85fb0ab": {
        "q": "Quel logiciel malveillant se déguise en logiciel légitime ?",
        "a": "Le cheval de Troie",
        "x": "Les chevaux de Troie d'accès à distance (RAT) donnent le contrôle aux attaquants.",
        "wrong": [
          "Le ver",
          "Le rootkit",
          "L'adware"
        ]
      },
      "86d25b82-89be-4567-8db7-5c47de63098d": {
        "q": "Quel logiciel malveillant chiffre les fichiers et exige un paiement ?",
        "a": "Le rançongiciel (ransomware)",
        "x": "Des sauvegardes hors ligne et testées sont le contrôle de reprise clé.",
        "wrong": [
          "Le spyware",
          "L'enregistreur de frappe, qui note chaque touche tapée",
          "Le bloatware"
        ]
      },
      "16bc159c-1bb9-4eed-aff1-90797c974dff": {
        "q": "Quel logiciel malveillant se cache profondément dans le système d'exploitation pour se dissimuler ?",
        "a": "Le rootkit",
        "x": "Les rootkits noyau peuvent échapper aux outils normaux ; la réinstallation est souvent la plus sûre.",
        "wrong": [
          "Le ver",
          "L'adware (pour ce déploiement)",
          "La bombe logique"
        ]
      },
      "d56f5346-49e3-4349-b288-2176934493d6": {
        "q": "Un administrateur mécontent plante du code qui supprime la base de données clients le jour où son compte est désactivé. Comment s'appelle ce logiciel malveillant ?",
        "a": "Une bombe logique — du code malveillant qui se déclenche sur une condition ou une date",
        "x": "Souvent plantée par des initiés.",
        "wrong": [
          "Un outil DDoS, qui inonde les serveurs de trafic indésirable",
          "Un kit d'hameçonnage, des fausses pages de connexion prêtes à l'emploi",
          "Un ver auto-propagé, qui se copie sur les réseaux — le code se propage à chaque machine qu'il peut atteindre et supprime la base de données sur chacune le jour où l'administrateur part"
        ]
      },
      "1ce8b862-79ea-460f-98a3-ed25295dc41d": {
        "q": "Pourquoi un logiciel malveillant sans fichier (fileless) échappe-t-il à l'antivirus traditionnel qui scanne les fichiers sur disque ?",
        "a": "Il s'exécute en mémoire avec des outils légitimes, sans laisser de binaire sur disque à trouver pour le scanner",
        "x": "Laisse peu de fichiers sur disque ; la surveillance comportementale EDR aide.",
        "wrong": [
          "Parce qu'il n'a pas de charge utile et ne fait rien de nuisible",
          "Parce qu'il ne se propage que par clés USB — le logiciel malveillant vit sur un support amovible, donc un scanner de disque sur le poste ne voit jamais ses fichiers",
          "Parce qu'il se cache dans les publicités du navigateur"
        ]
      },
      "0712b79c-18d3-45e4-b001-b0c129285081": {
        "q": "Un attaquant loue des milliers de routeurs domestiques compromis pour inonder une cible. Comment s'appelle ce réseau loué ?",
        "a": "Un botnet — un réseau de machines compromises sous le commandement d'un attaquant, utilisé pour le DDoS, le spam et le credential stuffing",
        "x": "Utilisé pour le DDoS, le spam et le credential stuffing. Contrôlé via C2.",
        "wrong": [
          "Un cluster de pare-feu partageant une politique",
          "Un pool de serveurs derrière un répartiteur de charge — des milliers de routeurs domestiques loués partagent une adresse publique, donc l'inondation ressemble à du trafic légitime réparti",
          "Une plateforme distribuée d'analyse de vulnérabilités"
        ]
      },
      "95f5c54b-0001-4dbf-bcb5-63bce8f0be8f": {
        "q": "Qu'est-ce que le credential stuffing ?",
        "a": "Essayer des paires identifiant/mot de passe divulguées sur d'autres sites",
        "x": "La réutilisation des mots de passe le rend possible. La MFA bloque la plupart.",
        "wrong": [
          "Deviner un mot de passe sur de nombreux comptes à la fois",
          "Voler des cookies, détourner des sessions de navigateur connectées, dans l'exploitation quotidienne",
          "L'hameçonnage, tromper les utilisateurs avec des mots de passe divulgués, sur cette base"
        ]
      },
      "5d012073-c48a-4ea7-8996-421998d3c92d": {
        "q": "Qu'est-ce que la pulvérisation de mots de passe (password spraying) ?",
        "a": "Quelques mots de passe courants essayés contre de nombreux comptes",
        "x": "Évite les verrouillages. À détecter par les échecs répartis sur les comptes.",
        "wrong": [
          "Essayer de nombreux mots de passe sur un compte jusqu'à ce qu'un fonctionne",
          "Les tables arc-en-ciel, des empreintes précalculées pour un craquage rapide",
          "L'enregistrement de frappe, qui note chaque touche qu'un utilisateur tape"
        ]
      },
      "0466f3f0-2f2d-407b-b63d-497cc248969c": {
        "q": "Qu'est-ce qu'un indicateur de compromission (IoC) ?",
        "a": "Une preuve qu'un système a pu être compromis",
        "x": "Exemples : empreintes connues comme malveillantes, IP de C2, voyage impossible, verrouillages de compte étranges.",
        "wrong": [
          "Un score de vulnérabilité, qui évalue la gravité de la compromission déjà survenue",
          "Une règle de pare-feu, qui n'autorise que le trafic connu comme sûr",
          "Une note de correctif, qui décrit ce qu'une mise à jour répare"
        ]
      },
      "8c780fba-8d4f-4df7-afcc-1ee8dcde40a6": {
        "q": "Que suggère un « voyage impossible » ?",
        "a": "Une compromission de compte : des connexions depuis des endroits éloignés trop rapidement",
        "x": "Un signal clé de détection des menaces d'identité.",
        "wrong": [
          "Une passerelle VPN qui fait tourner l'IP de sortie de l'utilisateur",
          "Un résolveur DNS qui renvoie la mauvaise région",
          "Un comportement normal pour un utilisateur qui voyage souvent"
        ]
      },
      "4894f7d2-e63a-43d8-92b0-a22a39dff2ee": {
        "q": "Une mise à jour logicielle de confiance est empoisonnée chez le fournisseur, et chaque client qui l'installe est compromis. Quelle est cette attaque ?",
        "a": "Une attaque de la chaîne d'approvisionnement — compromettre un fournisseur ou un canal de mise à jour pour atteindre ses clients",
        "x": "Exemples : SolarWinds (2020), la porte dérobée xz Utils (2024).",
        "wrong": [
          "Voler des camions de livraison pleins d'expéditions de matériel",
          "Hameçonner les fournisseurs seulement, jamais les clients directement — l'attaquant envoie des e-mails au personnel du fournisseur pour voler des mots de passe, mais les clients ne sont jamais touchés par l'attaque",
          "Un DDoS sur un entrepôt, qui inonde ses systèmes de commande"
        ]
      }
    }
  },
  "sec-crypto": {
    "title": "Cryptographie et PKI",
    "summary": "Symétrique, asymétrique, hachage, certificats. (Objectif 1.4)",
    "cards": {
      "80e752a6-05e4-47de-aa93-f3f723e57976": {
        "q": "Le chiffrement symétrique utilise…",
        "a": "Une clé partagée unique pour chiffrer et déchiffrer",
        "x": "Rapide ; AES est la norme. La distribution des clés est la partie difficile.",
        "wrong": [
          "Une paire de clés publique et privée, deux clés ensemble",
          "Aucune clé ; l'algorithme lui-même est secret",
          "Une empreinte et un sel, pour stocker les mots de passe en sécurité"
        ]
      },
      "7b13c5e6-ce22-4938-8871-4e91e5fde8a8": {
        "q": "Le chiffrement asymétrique utilise…",
        "a": "Une paire de clés publique/privée",
        "x": "RSA et les courbes elliptiques (ECC). Plus lent, utilisé pour l'échange de clés et les signatures.",
        "wrong": [
          "Une clé partagée unique utilisée par les deux côtés",
          "Une fonction de hachage et un sel, dans le cas décrit",
          "Un masque jetable partagé à l'avance"
        ]
      },
      "c62d6851-e223-4dea-9f85-df8164247db0": {
        "q": "Pour envoyer à quelqu'un un message confidentiel en crypto asymétrique, chiffrez avec…",
        "a": "La clé publique du destinataire",
        "x": "Seule la clé privée du destinataire peut le déchiffrer.",
        "wrong": [
          "Votre clé privée",
          "Votre clé publique",
          "La clé privée du destinataire"
        ]
      },
      "189e819e-0b43-4b09-89c4-4efc76a6b25a": {
        "q": "Pour signer numériquement un message, vous utilisez…",
        "a": "Votre clé privée",
        "x": "N'importe qui vérifie avec votre clé publique : intégrité, authentification, non-répudiation.",
        "wrong": [
          "Votre clé publique",
          "La clé publique du destinataire",
          "Une clé symétrique partagée"
        ]
      },
      "a7f9c006-f5d8-45d8-957c-9bb2e0d8895c": {
        "q": "Quel est un chiffrement symétrique actuellement recommandé ?",
        "a": "AES-256",
        "x": "DES et 3DES sont dépréciés.",
        "wrong": [
          "DES",
          "RC4",
          "3DES"
        ]
      },
      "5364d20e-431b-43c3-8833-26da21ca343a": {
        "q": "Pourquoi MD5 est-il inadapté à la sécurité ?",
        "a": "Il est vulnérable aux collisions",
        "x": "Utilisez SHA-256 ou SHA-3.",
        "wrong": [
          "Il est trop lent",
          "C'est du chiffrement, pas du hachage — il brouille les données de façon réversible",
          "Il lui faut une clé"
        ]
      },
      "192908c0-0adf-4a9a-9903-be69d8af1cb8": {
        "q": "Que fait un sel dans le hachage de mots de passe ?",
        "a": "Il ajoute des données aléatoires pour que des mots de passe identiques donnent des empreintes différentes",
        "x": "Met en échec les tables arc-en-ciel précalculées.",
        "wrong": [
          "Il chiffre le mot de passe avant son hachage",
          "Il accélère le hachage pour des connexions plus rapides",
          "Il raccourcit l'empreinte pour prendre moins de stockage"
        ]
      },
      "673351c5-c009-4e1e-ae94-e3e4a275c4a2": {
        "q": "Que fait l'étirement de clé (key stretching) ?",
        "a": "Il rend chaque hachage délibérément lent",
        "x": "PBKDF2, bcrypt et Argon2 ralentissent la force brute.",
        "wrong": [
          "Il rend les clés plus longues sur disque, au quotidien",
          "Il divise les clés",
          "Il fait tourner les clés"
        ]
      },
      "ce9e3fda-b8e5-42f7-ab2a-92a160eff4fc": {
        "q": "Qu'est-ce qui émet et signe les certificats numériques ?",
        "a": "Une autorité de certification (CA)",
        "x": "Les chaînes de confiance vont de la CA racine, via les intermédiaires, jusqu'à la feuille.",
        "wrong": [
          "Un serveur DNS",
          "Une autorité d'enregistrement seulement",
          "Un navigateur web"
        ]
      },
      "35079471-d8a6-4430-98af-b64ed640d1c3": {
        "q": "Comment vérifie-t-on rapidement un certificat révoqué ?",
        "a": "OCSP (souvent avec agrafage OCSP)",
        "x": "Le client interroge le répondeur OCSP de la CA sur un certificat ; l'agrafage permet au serveur de joindre une réponse signée récente. Les CRL sont l'ancienne méthode par liste. Depuis 2025, certaines CA publiques (par exemple Let's Encrypt) ont abandonné OCSP au profit des CRL pour des raisons de vie privée.",
        "wrong": [
          "DNSSEC, qui signe les enregistrements DNS pour prouver l'authenticité",
          "Une CSR, une demande de signature de certificat",
          "La recherche SAN, qui vérifie la liste des noms du certificat"
        ]
      },
      "c2e68b1d-2a6a-4a4d-bc81-0c915dcc2465": {
        "q": "Qu'est-ce qu'une CSR ?",
        "a": "Une demande de signature de certificat envoyée à une CA",
        "x": "Contient la clé publique et les détails du sujet ; la clé privée reste chez vous.",
        "wrong": [
          "Une liste de certificats révoqués, des certificats qui ne sont plus valides",
          "Une sauvegarde de clé privée, stockée quelque part hors ligne en sécurité",
          "Un certificat auto-signé, signé par son propre propriétaire"
        ]
      },
      "87f5ebbc-7e74-4643-a39a-f78cc99da028": {
        "q": "Qu'est-ce que le secret de transmission parfait (perfect forward secrecy) ?",
        "a": "Des clés éphémères par session, inutiles pour les sessions passées",
        "x": "Fourni par Diffie-Hellman éphémère (DHE/ECDHE). TLS 1.3 a supprimé les échanges de clés RSA statique et Diffie-Hellman statique qui n'avaient pas de secret de transmission.",
        "wrong": [
          "Des clés de longue durée jamais renouvelées",
          "Chiffrer les clés deux fois, les envelopper doublement pour plus de sécurité",
          "Stocker les clés hors ligne, enfermées en lieu sûr pour toujours, dans le cas présent"
        ]
      },
      "edf93277-aaee-46d6-a40e-1ea456c4efb3": {
        "q": "Qu'est-ce que la cryptographie post-quantique ?",
        "a": "Des algorithmes conçus pour résister aux attaques des ordinateurs quantiques",
        "x": "Le NIST a normalisé ML-KEM (FIPS 203) et ML-DSA (FIPS 204) en 2024.",
        "wrong": [
          "Le chiffrement utilisant des ordinateurs quantiques",
          "Un AES plus rapide",
          "Une méthode de hachage"
        ]
      }
    },
    "puzzles": {
      "b99feb18-03b1-4a53-b406-03129f154c86": {
        "prompt": "Le hachage protège l'intégrité. Altérer le message en changeant un seul caractère.",
        "x": "Tout changement produit une empreinte complètement différente, donc comparer les empreintes détecte l'altération."
      },
      "bf2145ea-bfe1-463d-bd8f-f69230963f02": {
        "prompt": "Les clés ne sont que des bits. Chaque bit double l'espace de recherche. Mettez à 1 le bit de poids fort de cet octet.",
        "x": "Un bit, 128 en décimal. AES-256 a 2^256 clés possibles, bien au-delà de toute force brute."
      }
    }
  },
  "sec-iam": {
    "title": "Gestion des identités et des accès",
    "summary": "MFA, SSO, fédération et modèles d'accès. (Objectif 4.6)",
    "cards": {
      "ed7adf91-9288-4eb0-a883-3997dd695fa6": {
        "q": "Quelles sont les catégories de facteurs MFA ?",
        "a": "Quelque chose que vous savez, avez, ou êtes",
        "x": "Deux mots de passe restent un seul facteur.",
        "wrong": [
          "Identifiant, mot de passe, PIN — trois secrets que vous mémorisez",
          "E-mail, SMS, appel — trois canaux pour recevoir des codes",
          "Appareil, réseau, application — trois choses que vous pourriez posséder"
        ]
      },
      "1c7908fc-f807-42e0-b02f-d2adba837358": {
        "q": "Quelle méthode MFA résiste le mieux à l'hameçonnage ?",
        "a": "FIDO2 / clés d'accès (passkeys) (authentificateurs matériels ou de plateforme)",
        "x": "Les codes SMS peuvent être interceptés par échange de SIM (SIM swapping).",
        "wrong": [
          "Les codes SMS, envoyés au numéro de mobile enregistré",
          "Les codes par e-mail, envoyés à l'adresse de boîte de réception enregistrée",
          "Les questions de sécurité, comme le nom de votre premier animal"
        ]
      },
      "2e99476c-0489-4fe6-b89a-91e1fa47acdf": {
        "q": "Qu'est-ce que le SSO ?",
        "a": "Une connexion donne accès à de nombreuses applications",
        "x": "Réduit la fatigue des mots de passe ; protégez fortement l'IdP.",
        "wrong": [
          "Un mot de passe par application, mémorisé séparément",
          "Un compte administrateur partagé utilisé par toute l'équipe",
          "Un VPN, qui fait passer les connexions par le réseau du bureau"
        ]
      },
      "fb0bc458-7fe0-4f0c-8c1c-abe5ec266d98": {
        "q": "À quoi sert SAML ?",
        "a": "Au SSO web fédéré basé sur XML",
        "x": "L'IdP émet des assertions vers un fournisseur de service.",
        "wrong": [
          "À chiffrer les disques",
          "À autoriser les API seulement",
          "À acheminer les e-mails"
        ]
      },
      "11a9c174-32e1-45f0-b974-9ba063096053": {
        "q": "OAuth 2.0 sert principalement à…",
        "a": "L'autorisation déléguée",
        "x": "OpenID Connect ajoute l'authentification (un jeton d'identité) par-dessus OAuth.",
        "wrong": [
          "L'authentification : prouver qui est l'utilisateur",
          "Le chiffrement",
          "Le hachage de mots de passe"
        ]
      },
      "45ebc0de-a90f-40e9-9b4b-ef641113753c": {
        "q": "Quel modèle de contrôle d'accès utilise étiquettes et habilitations ?",
        "a": "Le contrôle d'accès obligatoire (MAC)",
        "x": "Utilisé dans les systèmes militaires ; les utilisateurs ne peuvent pas changer les permissions.",
        "wrong": [
          "DAC, où les propriétaires décident qui a accès",
          "RBAC, où les rôles décident qui a accès",
          "ABAC, où les étiquettes et habilitations décident de l'accès"
        ]
      },
      "8fb8b218-96bb-4428-a9da-e5a00d733b91": {
        "q": "Quel modèle laisse le propriétaire des données fixer les permissions ?",
        "a": "Le contrôle d'accès discrétionnaire (DAC)",
        "x": "Typique des partages de fichiers NTFS.",
        "wrong": [
          "MAC, où les propriétaires décident qui a accès",
          "RBAC, où les rôles professionnels décident qui a accès",
          "Basé sur des règles, où des règles fixes décident de chaque requête"
        ]
      },
      "b5a05b89-f849-4e2d-b836-f4ed5f0e4ba9": {
        "q": "Quel modèle accorde les permissions selon la fonction professionnelle ?",
        "a": "Le contrôle d'accès basé sur les rôles (RBAC)",
        "x": "Assignez les utilisateurs aux rôles ; assignez les permissions aux rôles.",
        "wrong": [
          "DAC, où les propriétaires des données fixent leurs propres permissions",
          "MAC, où les rôles et habilitations décident de l'accès",
          "ABAC, où les attributs professionnels décident qui a accès"
        ]
      },
      "9cefb751-2676-4cff-adc5-132b0da49feb": {
        "q": "Quel modèle évalue des attributs comme le service, l'heure et l'appareil ?",
        "a": "Le contrôle d'accès basé sur les attributs (ABAC)",
        "x": "Le plus granulaire et flexible ; courant dans les politiques IAM cloud.",
        "wrong": [
          "Le contrôle d'accès basé sur les rôles (RBAC)",
          "Le contrôle d'accès discrétionnaire (DAC)",
          "Le contrôle d'accès obligatoire (MAC)"
        ]
      },
      "1a33534b-0447-44ba-b8b7-8e7555c45c2a": {
        "q": "Qu'apporte le PAM (gestion des accès privilégiés) ?",
        "a": "Coffre-fort des identifiants, élévation juste-à-temps, enregistrement des sessions",
        "x": "Réduit les privilèges permanents.",
        "wrong": [
          "La complexité des mots de passe seulement, des mots de passe plus longs pour les administrateurs",
          "L'antivirus, qui scanne les postes des administrateurs à la recherche de logiciels malveillants",
          "Le filtrage d'e-mail, qui bloque l'hameçonnage visant les administrateurs"
        ]
      },
      "4123beed-3b70-4312-ad4a-172a956c19c2": {
        "q": "Qu'est-ce que le provisionnement et le déprovisionnement de comptes ?",
        "a": "Créer les comptes à l'embauche, retirer l'accès au départ",
        "x": "Les comptes orphelins après les départs sont un constat courant.",
        "wrong": [
          "Les réinitialisations de mot de passe, aider les utilisateurs qui ont oublié le leur",
          "L'inscription MFA, enregistrer les applications d'authentification pour chaque utilisateur",
          "Sauvegarder les comptes, copier les profils utilisateurs pour les conserver"
        ]
      },
      "1d358b79-34ac-4ee3-8c29-185bc3d5afe7": {
        "q": "Quel est le principe du moindre privilège ?",
        "a": "Uniquement l'accès nécessaire pour faire le travail",
        "x": "Associez-le à des revues d'accès régulières pour attraper l'accumulation de privilèges.",
        "wrong": [
          "Tout donner aux administrateurs, des droits complets dès le premier jour",
          "Retirer tout accès, personne ne peut rien faire",
          "Partager les comptes, une connexion pour toute l'équipe"
        ]
      },
      "615416f8-1d4a-4615-b2fb-e8818b77c6c6": {
        "q": "Quand utilise-t-on le flux de code d'autorisation OAuth (avec PKCE) ?",
        "a": "Chaque fois qu'un utilisateur se connecte via un navigateur : applications web, mobiles et monopages",
        "x": "La RFC 9700 (OAuth 2.0 Security Best Current Practice, 2025) recommande le flux de code d'autorisation avec PKCE pour tous les clients. Les flux implicite et mot de passe du propriétaire de ressource sont dépréciés.",
        "wrong": [
          "Uniquement pour les appels machine-à-machine sans utilisateur présent",
          "Uniquement pour les appareils à saisie limitée comme les téléviseurs intelligents",
          "Uniquement quand l'application collecte elle-même le mot de passe de l'utilisateur"
        ]
      },
      "d6a1b7cc-b136-4278-bc0c-706e25f246c4": {
        "q": "Quand utilise-t-on le flux d'identifiants client (client credentials) OAuth ?",
        "a": "Communication machine-à-machine, sans utilisateur impliqué",
        "x": "Un service s'authentifie comme lui-même pour appeler une API.",
        "wrong": [
          "Connexion utilisateur sur un site web, se connecter personnellement à chaque fois",
          "Connexion sur téléviseur intelligent, taper un code depuis l'écran",
          "Réinitialisations de mot de passe, aider les utilisateurs qui ont oublié le leur"
        ]
      },
      "eab8bce3-3d9d-4eed-9ae4-53a63ddd44df": {
        "q": "Quand utilise-t-on le flux d'autorisation d'appareil OAuth ?",
        "a": "Appareils à saisie limitée comme les téléviseurs intelligents",
        "x": "L'utilisateur approuve sur un second appareil en saisissant un code.",
        "wrong": [
          "Serveurs web, qui hébergent sites et API",
          "Réplication de base de données, copier des données entre serveurs",
          "Serveurs de messagerie, qui envoient et reçoivent des messages"
        ]
      },
      "382bc510-7359-42ae-8c09-c489b338ee02": {
        "q": "À quoi sert PKCE dans OAuth ?",
        "a": "À protéger le flux de code dans les clients publics",
        "x": "Un secret par requête (le vérificateur de code) prouve que la demande de jeton vient du même client qui a commencé le flux. La RFC 9700 recommande désormais PKCE aussi pour les clients confidentiels, pas seulement publics.",
        "wrong": [
          "À chiffrer les mots de passe, les brouiller avant stockage",
          "À des connexions plus rapides, en sautant entièrement l'étape du mot de passe",
          "À bloquer les robots, arrêter le trafic automatisé en périphérie"
        ]
      },
      "972aa846-5db2-4a2e-842f-0b3c1ba9703c": {
        "q": "OIDC ou SAML : quand choisir lequel ?",
        "a": "OIDC pour les applications et API modernes (JSON/JWT) ; SAML pour le SSO web d'entreprise hérité (XML)",
        "x": "Les deux sont des protocoles de fédération ; OIDC est plus léger et adapté au mobile.",
        "wrong": [
          "SAML pour les applications mobiles et API ; OIDC pour le SSO d'entreprise hérité",
          "OIDC uniquement pour les connexions au domaine Windows sur site",
          "Ce sont des protocoles identiques avec des noms différents"
        ]
      },
      "bd8540e5-8aa4-4665-a461-9c21911d5116": {
        "q": "Kerberos, SAML, OIDC : où chacun a-t-il sa place ?",
        "a": "Kerberos pour Windows sur site ; SAML/OIDC pour la fédération web",
        "x": "Kerberos a besoin d'une connectivité directe au KDC, que l'Internet ne fournit pas.",
        "wrong": [
          "Kerberos pour le SSO web, les navigateurs parlant directement au KDC",
          "SAML pour les partages de fichiers, se connecter aux dossiers réseau",
          "OIDC pour la connexion Windows, se connecter au bureau"
        ]
      },
      "6175697c-9f22-4b98-8710-280da86c7613": {
        "q": "Que se passe-t-il dans l'échange AS de Kerberos ?",
        "a": "Le client s'authentifie et reçoit un TGT",
        "x": "Le TGT est chiffré de sorte que seul le client peut l'utiliser.",
        "wrong": [
          "Le serveur envoie son mot de passe sur le réseau",
          "Un ticket de service est émis pour le serveur de fichiers",
          "L'utilisateur est déconnecté et doit recommencer"
        ]
      },
      "18828ec9-b743-4e16-835e-8d17fbb6c785": {
        "q": "Que se passe-t-il dans l'échange TGS de Kerberos ?",
        "a": "Il présente son TGT, reçoit un ticket de service",
        "x": "Un TGT donne de nombreux tickets de service sans ressaisir les identifiants.",
        "wrong": [
          "Le KDC est entièrement contourné, aucun ticket nécessaire",
          "Le mot de passe est renvoyé en texte clair",
          "Un nouveau TGT est émis, remplaçant l'ancien, dans des conditions normales"
        ]
      },
      "8110a438-39f9-4c2a-991e-8b61f99e1b13": {
        "q": "Qu'est-ce que l'authentificateur Kerberos ?",
        "a": "Un horodatage chiffré avec la clé de session, prouvant que le client détient le ticket",
        "x": "Il empêche le rejeu sans renvoyer le mot de passe.",
        "wrong": [
          "Une empreinte du mot de passe de l'utilisateur envoyée au service",
          "Un certificat X.509 présenté par le client",
          "Un second ticket d'octroi de tickets pour le même service"
        ]
      },
      "34d1983f-4f6b-4223-8189-5d275f6ced6a": {
        "q": "À quoi sert RADIUS ?",
        "a": "À l'AAA centralisé pour l'accès réseau",
        "x": "Basé sur UDP ; il ne chiffre que le mot de passe, pas tout le paquet.",
        "wrong": [
          "Au SSO web entre applications SaaS",
          "À signer et chiffrer les messages e-mail",
          "À émettre des certificats aux appareils réseau"
        ]
      },
      "a003d22d-7408-4ece-844f-7c3deb702272": {
        "q": "Qu'est-ce que TACACS+ et en quoi diffère-t-il de RADIUS ?",
        "a": "L'AAA Cisco pour l'administration des appareils, basé sur TCP",
        "x": "RADIUS combine authentification et autorisation ; TACACS+ les garde distinctes.",
        "wrong": [
          "Une norme Wi-Fi, comment les clients sans fil se connectent",
          "Identique à RADIUS mais sur UDP",
          "Un protocole VPN, qui fait passer le trafic par le bureau"
        ]
      },
      "84f23502-8ed5-4030-807a-f305b07c07f7": {
        "q": "RADIUS ou TACACS+ pour les connexions d'administration des routeurs ?",
        "a": "TACACS+ : autorisation par commande sur les appareils réseau",
        "x": "Utilisez RADIUS pour l'accès réseau (802.1X) ; TACACS+ pour l'administration des appareils.",
        "wrong": [
          "RADIUS toujours, pour tout type de connexion",
          "Ni l'un ni l'autre ; utilisez Telnet, c'est plus simple et beaucoup plus rapide",
          "Les deux sont faux, utilisez plutôt des comptes locaux, selon la pratique courante"
        ]
      },
      "8f1d6722-a5cf-494c-b72e-de22e11f7b58": {
        "q": "Qu'est-ce que la fatigue MFA et comment l'arrêter ?",
        "a": "Les attaquants inondent d'approbations push jusqu'à ce que l'utilisateur accepte ; arrêtez-la avec la correspondance de nombres ou une MFA résistante à l'hameçonnage",
        "x": "FIDO2/les clés d'accès éliminent entièrement l'invite d'approbation.",
        "wrong": [
          "Les utilisateurs oublient leurs mots de passe après trop de réinitialisations forcées ; arrêtez-la avec des intervalles de réinitialisation plus longs",
          "Trop de règles de complexité de mot de passe ; arrêtez-la en supprimant les exigences de caractères spéciaux",
          "Les pages de connexion ralentissent sous charge ; arrêtez-la avec un CDN devant l'IdP"
        ]
      },
      "8aab5e69-2d9b-4828-9ed7-772d0bb010b3": {
        "q": "Qu'est-ce que SCIM ?",
        "a": "Le provisionnement automatisé des utilisateurs entre applications SaaS",
        "x": "Alimente l'automatisation arrivée-mutation-départ depuis le fournisseur d'identité.",
        "wrong": [
          "Une règle de pare-feu, qui bloque ou autorise les connexions SaaS",
          "Un format de sauvegarde, comment les copies sont stockées sur disque",
          "Un client VPN, qui fait passer le trafic par le bureau"
        ]
      },
      "80f4d78b-d7cb-4d73-aef8-724b84f36185": {
        "q": "Quel est le principal risque du SSO ?",
        "a": "Un identifiant compromis déverrouille chaque application connectée",
        "x": "Protégez l'IdP avec une MFA résistante à l'hameçonnage, l'accès conditionnel et la surveillance.",
        "wrong": [
          "Des connexions plus lentes, attendre plus longtemps à chaque connexion",
          "Trop de mots de passe, un pour chaque application que vous utilisez",
          "Un chiffrement plus faible, plus facile à casser pour les attaquants"
        ]
      }
    }
  },
  "sec-architecture": {
    "title": "Architecture de sécurité",
    "summary": "Conception sécurisée, cloud, IoT/OT et protection des données. (Domaine 3.0)",
    "cards": {
      "2eb33188-a7ce-4112-b66d-573568ca434a": {
        "q": "Quels sont les trois états des données ?",
        "a": "Au repos, en transit, en utilisation",
        "x": "Chiffrez au repos (disque), en transit (TLS) ; en utilisation, protégé par des enclaves sécurisées.",
        "wrong": [
          "Public, privé, secret — les niveaux de classification",
          "Chaud, tiède, froid — la fréquence d'accès aux données",
          "Brut, traité, archivé — les étapes du pipeline"
        ]
      },
      "1565665d-922f-4bc4-ba8e-7e08282c0727": {
        "q": "Que fait la tokenisation ?",
        "a": "Elle remplace les données sensibles par un jeton non sensible",
        "x": "Courante pour les numéros de carte ; la correspondance vit dans un coffre-fort.",
        "wrong": [
          "Elle chiffre les données avec AES pour pouvoir les déchiffrer plus tard",
          "Elle hache les données pour qu'elles ne puissent jamais être récupérées",
          "Elle compresse les données avant stockage"
        ]
      },
      "b80f35df-2645-483a-94c9-e83739bee43a": {
        "q": "Que fait le masquage de données ?",
        "a": "Il cache une partie des données, par exemple ****-1234",
        "x": "Utilisé pour l'affichage et les environnements hors production.",
        "wrong": [
          "Il supprime les données, les retire entièrement du disque",
          "Il chiffre les données, les brouille avec une clé secrète",
          "Il sauvegarde les données, les copie quelque part en sécurité"
        ]
      },
      "a109d399-1d73-4750-bad4-392e5c3a241d": {
        "q": "Que fait la DLP ?",
        "a": "Elle bloque les données sensibles qui quittent l'organisation",
        "x": "DLP sur poste, réseau et cloud.",
        "wrong": [
          "Elle bloque tous les e-mails, rien n'entre ni ne sort",
          "Elle chiffre les disques, brouille tout ce qui est stocké localement",
          "Elle scanne les fichiers sortants à la recherche de logiciels malveillants"
        ]
      },
      "67a61bd8-de5d-4db1-98f9-aef561446982": {
        "q": "Quel est le risque clé avec les systèmes ICS/SCADA ?",
        "a": "Des systèmes anciens, difficiles à corriger, où la disponibilité est critique",
        "x": "Segmentez l'OT des réseaux informatiques.",
        "wrong": [
          "Trop de chiffrement, qui ralentit tout",
          "Trop de mises à jour, qui cassent des choses chaque semaine",
          "Ils sont toujours hébergés dans le cloud, jamais sur site"
        ]
      },
      "a9f72fd3-ed5a-4cfe-b89f-0267eb657677": {
        "q": "Quel est l'avantage de sécurité de l'infrastructure en tant que code ?",
        "a": "Une configuration cohérente, revuable et répétable",
        "x": "Scannez les modèles à la recherche d'erreurs de configuration avant le déploiement.",
        "wrong": [
          "Elle supprime le besoin de contrôle d'accès sur le pipeline",
          "Elle rend les serveurs plus rapides en production, en soi",
          "Elle remplace la journalisation, puisque chaque changement est dans git"
        ]
      },
      "05ced832-7789-4a99-aa1e-24bcaef7b718": {
        "q": "Que protège un WAF ?",
        "a": "Les applications web, à la couche 7",
        "x": "Bloque l'injection SQL, le XSS et les attaques similaires.",
        "wrong": [
          "Les réseaux sans fil, à la couche 2, tel qu'énoncé ici",
          "Les résolveurs DNS, à la couche 7",
          "Les serveurs physiques, au niveau matériel"
        ]
      },
      "387dc1cd-55c9-4385-827a-ac918eedea28": {
        "q": "Pourquoi un nouvel IPS devrait-il d'abord tourner en mode IDS (surveillance seulement) avant de commencer à bloquer ?",
        "a": "Pour éliminer les faux positifs — bloquer en ligne avec des règles non réglées peut rejeter du trafic légitime et causer des pannes",
        "x": "Détection par signature, anomalie et comportement.",
        "wrong": [
          "Parce qu'un IPS ne peut pas bloquer sans une licence IDS",
          "Parce que le mode IDS ne sert qu'au sans-fil, jamais aux réseaux filaires",
          "Parce que IPS et IDS sont le même appareil, donc le mode ne compte pas — un IPS en mode surveillance seulement bloque quand même le trafic en ligne, simplement sans le journaliser d'abord"
        ]
      },
      "889d13fe-1d13-4736-ae5b-a76ca97a6b58": {
        "q": "Qu'est-ce que fail-open et fail-closed ?",
        "a": "Autoriser le trafic en cas de panne ou le bloquer",
        "x": "Les appareils de sécurité échouent habituellement en mode fermé (fail-closed) ; les systèmes de sécurité des personnes échouent en mode ouvert (fail-open).",
        "wrong": [
          "Deux marques de pare-feu, des produits concurrents sur le marché",
          "Des modes VPN, tunnel ou transport pour l'accès à distance",
          "Des types de sauvegarde, complète, incrémentale ou différentielle"
        ]
      },
      "88fa28be-3d73-4dd8-85d9-c177fb34d485": {
        "q": "Qu'est-ce que la haute disponibilité ?",
        "a": "Des systèmes qui continuent de tourner malgré les pannes",
        "x": "Redondance, clustering, répartition de charge et basculement.",
        "wrong": [
          "La vitesse maximale, les performances les plus rapides possibles",
          "Toujours chiffré, chaque octet brouillé au repos",
          "Des sauvegardes quotidiennes prises chaque nuit"
        ]
      },
      "fce0773c-c3e6-47b0-af8b-cd77880c4803": {
        "q": "Que dit la règle de sauvegarde 3-2-1 ?",
        "a": "3 copies, 2 types de supports, 1 hors site, à cette fin",
        "x": "Gardez une copie hors ligne ou immuable contre les rançongiciels.",
        "wrong": [
          "3 sauvegardes par jour",
          "3 serveurs, 2 sites, 1 cloud",
          "3 mois de rétention"
        ]
      },
      "99b4209f-ecc7-49bf-8d2d-8ec0b30cb3da": {
        "q": "Qu'est-ce qu'une architecture SASE ?",
        "a": "Réseau et sécurité livrés depuis le cloud",
        "x": "Secure Access Service Edge ; SSE est le sous-ensemble sécurité seulement.",
        "wrong": [
          "Un site de secours, prêt à prendre le relais après un sinistre",
          "Un type de VLAN, qui sépare le trafic par port de commutateur",
          "Un produit SIEM, qui collecte les journaux de partout"
        ]
      }
    }
  },
  "sec-ops": {
    "title": "Opérations de sécurité",
    "summary": "Durcissement, gestion des vulnérabilités, surveillance et réponse aux incidents. (Domaine 4.0, 28 %)",
    "cards": {
      "aa087b23-ebd1-4039-938a-2f35de6b1428": {
        "q": "Deux vulnérabilités ont toutes deux un score CVSS de 9,8, mais une seule est sur la liste Known Exploited de la CISA. Laquelle corrigez-vous en premier, et pourquoi ?",
        "a": "Celle sur la liste KEV — le CVSS mesure la gravité, pas si la faille est réellement exploitée",
        "x": "Priorisez avec le contexte : exploitabilité (par exemple CISA KEV) et valeur de l'actif.",
        "wrong": [
          "Ne corrigez ni l'une ni l'autre — un 9,8 sans exploitation n'est pas un risque, parce que le CVSS ne mesure que la gravité et qu'une faille que personne n'exploite peut attendre la prochaine fenêtre de correctifs",
          "Corrigez d'abord celle avec le numéro CVE le plus bas",
          "Corrigez les deux en même temps, donc l'ordre ne compte pas"
        ]
      },
      "ded9fe84-1aaa-4451-bdda-4081b26cdab4": {
        "q": "En quoi un CVE diffère-t-il d'un score CVSS ?",
        "a": "Un CVE est l'identifiant public unique d'une vulnérabilité connue ; un score CVSS évalue la gravité de cette vulnérabilité de 0 à 10, dans la plupart des cas",
        "x": "Format CVE-AAAA-NNNN, où le numéro de séquence a quatre chiffres ou plus.",
        "wrong": [
          "Un CVE est un score de gravité ; un score CVSS est l'identifiant",
          "Un CVE est un kit d'exploit ; un score CVSS est un correctif de fournisseur",
          "Un CVE et un score CVSS sont la même chose avec deux noms — chaque entrée CVE porte son score CVSS, donc l'identifiant et le score désignent le même enregistrement"
        ]
      },
      "fc2509b3-5938-4b45-97a3-ccb5b30a615b": {
        "q": "Qu'est-ce qu'un faux positif dans une analyse ?",
        "a": "Signaler une vulnérabilité qui n'existe pas",
        "x": "Un faux négatif manque une vraie vulnérabilité, ce qui est pire.",
        "wrong": [
          "Manquer une vraie vulnérabilité",
          "Une faille correctement trouvée",
          "Un zero-day"
        ]
      },
      "8dcc644f-1238-4d77-a097-e1ee6f6c0095": {
        "q": "Analyse authentifiée ou non authentifiée ?",
        "a": "L'authentifiée se connecte et voit beaucoup plus de détails",
        "x": "La non authentifiée montre la vue extérieure de l'attaquant.",
        "wrong": [
          "Mêmes résultats, aucune différence entre les deux",
          "La non authentifiée est plus précise, elle voit le vrai système",
          "L'authentifiée est illégale, interdite par chaque norme, dans ce scénario"
        ]
      },
      "c8e229de-6fc6-4915-85cb-55c8e68a76f5": {
        "q": "Un SIEM signale une connexion suspecte, mais rien ne bloque l'attaque. Pourquoi le SIEM ne l'a-t-il pas arrêtée ?",
        "a": "Un SIEM agrège et corrèle les journaux pour détecter les incidents — il ne bloque pas le trafic en ligne ; bloquer est le travail d'un IPS ou d'un pare-feu",
        "x": "SOAR ajoute des playbooks de réponse automatisée.",
        "wrong": [
          "Parce que le SIEM chiffre les journaux au lieu de les inspecter",
          "Parce que le SIEM remplace les agents antivirus sur les postes",
          "Parce qu'un SIEM ne stocke les journaux que pour la conformité et ne les analyse jamais — la connexion suspecte reste en stockage froid jusqu'à ce qu'un auditeur la demande, des mois plus tard"
        ]
      },
      "5f6a00a5-badd-48fb-a9f2-13212c10f8c2": {
        "q": "Qu'apporte l'EDR ?",
        "a": "Surveillance comportementale des postes, détection et réponse",
        "x": "XDR étend cela au réseau, au cloud et à l'identité.",
        "wrong": [
          "Le filtrage d'e-mail, qui bloque l'hameçonnage avant livraison",
          "Le chiffrement de disque seulement, qui brouille les données stockées",
          "Le routage réseau, qui envoie les paquets au bon hôte de destination"
        ]
      },
      "562a20e0-d31d-4982-a829-f7ea84ae1020": {
        "q": "Quelles sont les phases classiques de réponse aux incidents du NIST (SP 800-61 Rév. 2) ?",
        "a": "Préparation ; Détection et analyse ; Confinement, éradication et reprise ; Post-incident",
        "x": "La Rév. 2 a été remplacée par SP 800-61 Rév. 3 (avril 2025), qui relie la réponse aux incidents aux fonctions du NIST CSF 2.0. Security+ SY0-701 liste le même cycle comme préparation, détection, analyse, confinement, éradication, reprise et leçons tirées.",
        "wrong": [
          "Planifier ; Faire ; Vérifier ; Agir — le cycle d'amélioration continue",
          "Identifier ; Scanner ; Exploiter ; Rapporter — les étapes du test d'intrusion",
          "Détection ; Notification ; Restauration ; Clôture — les étapes du ticket du centre de services"
        ]
      },
      "36820513-cc56-4e40-85b4-b466377b17f4": {
        "q": "Quelle est la première priorité après avoir détecté un rançongiciel sur un hôte ?",
        "a": "Le confiner : isoler l'hôte du réseau",
        "x": "Préservez les preuves ; n'éteignez pas simplement si l'analyse forensique de la mémoire compte.",
        "wrong": [
          "Payer la rançon, en espérant que les attaquants tiennent parole",
          "Redémarrer tout, tous les serveurs en même temps",
          "Supprimer les journaux, cacher ce que les attaquants ont fait"
        ]
      },
      "51d1a03b-81ee-4dba-9e5f-bd1e5b35b141": {
        "q": "Vous arrivez sur un serveur en marche et compromis. Quelles preuves collectez-vous en premier, et que se passe-t-il si vous le redémarrez ?",
        "a": "La RAM et le cache du CPU d'abord — les preuves les plus volatiles ; le redémarrage les détruit",
        "x": "Ordre RFC 3227 : registres et cache du CPU, mémoire (RAM), systèmes de fichiers temporaires, disque, journaux distants, puis supports d'archivage.",
        "wrong": [
          "Le disque d'abord, puis la RAM, en travaillant depuis le plus lent — l'image disque contient le plus de preuves, donc vous la capturez avant que la mémoire volatile disparaisse",
          "Les sauvegardes d'abord, restaurer les systèmes avant d'enquêter",
          "N'importe quel ordre, ce qui est le plus pratique"
        ]
      },
      "01843071-8667-4f98-8ae0-a65b609f00f4": {
        "q": "Que documente la chaîne de conservation (chain of custody) ?",
        "a": "Qui a manipulé les preuves, quand et comment",
        "x": "Requise pour que les preuves soient admissibles.",
        "wrong": [
          "Le chemin d'attaque, comment les intrus se sont déplacés dans les systèmes",
          "Les règles de pare-feu, qui bloquent ou autorisent les flux de trafic",
          "Les calendriers de sauvegarde, quand les copies sont prises chaque nuit"
        ]
      },
      "46fd59d5-094b-4572-80d8-5e33b308357c": {
        "q": "En quoi la chasse aux menaces (threat hunting) diffère-t-elle du triage des alertes SIEM ?",
        "a": "La chasse aux menaces cherche proactivement les menaces qui ont échappé à la détection ; le triage des alertes ne réagit qu'à ce que le SIEM a déjà signalé",
        "x": "Guidée par des hypothèses, souvent reliée à MITRE ATT&CK.",
        "wrong": [
          "La chasse aux menaces attend les alertes SIEM et les trie",
          "La chasse aux menaces lance des analyses antivirus programmées",
          "La chasse aux menaces est un test d'intrusion contre les systèmes de production — les chasseurs attaquent l'environnement réel pour trouver les menaces que le SIEM a manquées, puis rapportent ce qu'ils ont cassé"
        ]
      },
      "0692719f-8f02-4f6a-9ae8-87552d779770": {
        "q": "En quoi un exercice sur table diffère-t-il d'un test de basculement réel ?",
        "a": "Un exercice sur table est un passage en revue discussion d'un scénario ; un test de basculement réel bascule réellement les systèmes vers le site de reprise",
        "x": "Peu coûteux et efficace pour tester les plans et les rôles.",
        "wrong": [
          "Un exercice sur table est un basculement réel vers le site de reprise",
          "Un exercice sur table est une attaque d'équipe rouge, des adversaires testant les défenses en réel — l'équipe attaque le site de reprise pendant que tout le monde regarde, pour voir si le plan de basculement tient",
          "Un exercice sur table est une revue de code, lire chaque ligne à l'œil"
        ]
      }
    },
    "puzzles": {
      "3edf16b3-8905-46a4-bbce-51a40b3fc2b0": {
        "prompt": "Ordonnez les phases de réponse aux incidents du NIST SP 800-61r2.",
        "x": "Les leçons tirées de l'activité post-incident alimentent la préparation.",
        "items": [
          "Préparation",
          "Détection et analyse",
          "Confinement, éradication et reprise",
          "Activité post-incident"
        ]
      },
      "09c634b9-2562-46e8-a71f-8267ef7de762": {
        "prompt": "Collectez les preuves par ordre de volatilité, la plus volatile d'abord.",
        "x": "Capturez ce qui disparaît en premier avant que ce ne soit parti.",
        "items": [
          "Registres et cache du CPU",
          "RAM",
          "Fichiers d'échange / temporaires",
          "Disque",
          "Journaux distants",
          "Supports d'archivage"
        ]
      }
    }
  },
  "sec-governance": {
    "title": "Gouvernance, risque et conformité",
    "summary": "Gestion des risques, politiques, tiers et audits. (Domaine 5.0, 20 %)",
    "cards": {
      "07f3d839-14d1-4a61-9b9c-7eec3b8ca7f4": {
        "q": "Quelle est la formule de la perte annuelle attendue (ALE) ?",
        "a": "ALE = SLE × ARO (comme indiqué)",
        "x": "SLE = valeur de l'actif × facteur d'exposition.",
        "wrong": [
          "ALE = SLE + ARO",
          "ALE = AV × ARO",
          "ALE = SLE / ARO"
        ]
      },
      "053dc783-992e-4b9b-89fa-ab5d68f63f96": {
        "q": "Actif de 100 k$, facteur d'exposition de 25 %. Quel est le SLE ?",
        "a": "25 000 $",
        "x": "SLE = AV × EF.",
        "wrong": [
          "75 000 $ (pour ce déploiement)",
          "100 000 $",
          "4 000 $"
        ]
      },
      "3febe0ea-dc51-4356-aa31-fa7eb6cdf6b1": {
        "q": "Quelles sont les quatre réponses au risque ?",
        "a": "Accepter, éviter, transférer, atténuer",
        "x": "Acheter une cyberassurance, c'est transférer.",
        "wrong": [
          "Ignorer, supprimer, cacher, rapporter, tel que décrit ici",
          "Planifier, faire, vérifier, agir",
          "Détecter, refuser, retarder, défendre, dans ce dispositif"
        ]
      },
      "a3c79655-d313-4888-b905-c65a7ec0594b": {
        "q": "Qu'est-ce que l'appétit pour le risque ?",
        "a": "Le risque qu'une organisation est prête à accepter",
        "x": "La tolérance est la variation acceptable autour de celui-ci.",
        "wrong": [
          "Le nombre total de risques, comptés dans tout le parc",
          "Le budget d'assurance, ce que coûtent les primes chaque année",
          "Le seuil CVSS, le score qui déclenche l'action"
        ]
      },
      "ee61629c-f21b-4b0e-ad6f-bb1666aefbee": {
        "q": "Qu'est-ce qu'un registre des risques ?",
        "a": "Les risques identifiés, leurs propriétaires, évaluations et réponses",
        "x": "Un document vivant revu régulièrement.",
        "wrong": [
          "Une liste de mots de passe, chaque identifiant au même endroit",
          "Un journal de pare-feu, chaque connexion bloquée enregistrée",
          "Un inventaire d'actifs seulement, chaque appareil listé"
        ]
      },
      "dc48229e-2108-4c9e-9066-a3ce7697b08c": {
        "q": "Politique, norme ou procédure ?",
        "a": "Politique = quoi et pourquoi ; norme = détails obligatoires ; procédure = comment, étape par étape",
        "x": "Les lignes directrices sont des recommandations, pas des obligations.",
        "wrong": [
          "Ce sont la même chose à des longueurs différentes",
          "La procédure est le niveau le plus élevé ; la politique donne les étapes",
          "Les normes sont des conseils facultatifs ; les politiques sont des suggestions"
        ]
      },
      "0f711c29-fec8-4fb5-955d-22270e1284b2": {
        "q": "Qu'est-ce qu'un MSA par rapport à un SOW ?",
        "a": "Les conditions-cadres par rapport au travail précis à accomplir",
        "x": "Le SLA fixe les niveaux de service ; le NDA protège la confidentialité ; le MOU est moins formel.",
        "wrong": [
          "Deux types de logiciels malveillants, virus et chevaux de Troie ensemble",
          "Un MSA et un SOW sont le même document",
          "Des rapports d'audit, les constats d'une revue externe"
        ]
      },
      "331aa776-ea13-4674-8f28-00cb7d1b3519": {
        "q": "Que réglemente le RGPD ?",
        "a": "Les données personnelles des personnes dans l'UE",
        "x": "Notification de violation sous 72 heures ; amendes jusqu'à 4 % du chiffre d'affaires mondial.",
        "wrong": [
          "Les dossiers de santé américains, protégés par HIPAA à la place",
          "Les données de carte de crédit seulement, rien sur les autres personnes",
          "Les secrets d'État, documents et plans classifiés"
        ]
      },
      "e2f5ed75-7716-4424-adcb-c2ceb4dc60b5": {
        "q": "Que protège PCI DSS ?",
        "a": "Les données des cartes de paiement",
        "x": "Une norme de l'industrie, pas une loi.",
        "wrong": [
          "Les dossiers de santé",
          "Les données personnelles de l'UE, protégées par les règles du RGPD",
          "Les dossiers des étudiants"
        ]
      },
      "bce5b7fc-9504-4eae-81e4-0f54c17b3ffa": {
        "q": "Propriétaire des données ou dépositaire des données ?",
        "a": "Le propriétaire est responsable et classifie ; le dépositaire protège",
        "x": "Le sous-traitant traite les données pour le compte du responsable du traitement.",
        "wrong": [
          "Le même rôle, une personne faisant les deux tâches à la fois",
          "Le dépositaire est responsable, il répond de chaque violation qui survient",
          "Le propriétaire fait les sauvegardes, copie les données chaque nuit, dans cette plateforme"
        ]
      },
      "185f3baf-edf2-445f-8f92-d804cf865045": {
        "q": "Que montre un rapport SOC 2 Type II ?",
        "a": "Les contrôles ont fonctionné efficacement sur une période",
        "x": "Le Type I vérifie la conception à un instant donné.",
        "wrong": [
          "Les contrôles ont été correctement conçus un jour donné",
          "Les états financiers de l'entreprise sont exacts",
          "Les résultats d'un test d'intrusion externe"
        ]
      },
      "2183a46d-a1fe-4df2-b7d2-0aee68525715": {
        "q": "Que détermine une BIA (analyse d'impact sur l'activité) ?",
        "a": "Les fonctions critiques et l'impact de leur perte",
        "x": "Le fondement de la planification de la continuité d'activité.",
        "wrong": [
          "Quelles règles de pare-feu resserrer en premier, en usage ordinaire",
          "Quels systèmes un test d'intrusion peut couvrir, dans de nombreux cas",
          "Comment les salaires sont budgétés entre les services"
        ]
      }
    },
    "puzzles": {
      "be0c0c34-1430-45cf-872b-fd3d11325981": {
        "prompt": "Un serveur de 200 000 $ a un facteur d'exposition de 40 %. Quel est le SLE en dollars ?",
        "x": "SLE = valeur de l'actif × facteur d'exposition = 200 000 × 0,4 = 80 000 $."
      },
      "b4233e3d-e404-414e-b7cc-36a737c16c0a": {
        "prompt": "Avec ce SLE de 80 000 $ et un ARO de 0,5 (une fois tous les deux ans), quel est l'ALE ?",
        "x": "ALE = SLE × ARO = 80 000 × 0,5 = 40 000 $ par an. Des contrôles coûtant plus que cela par an sont difficiles à justifier."
      }
    }
  },
  "sec-ai-apps": {
    "title": "Sécurité des applications et de l'IA",
    "summary": "Codage sécurisé, attaques web et menaces IA (nouveau dans SY0-801).",
    "cards": {
      "2e14b583-ac27-49e3-81c8-b04095f69a9b": {
        "q": "Un formulaire de connexion construit sa requête en collant le nom d'utilisateur directement dans la chaîne SQL. Un attaquant se connecte comme admin sans mot de passe. Quelle faille a-t-il exploitée ?",
        "a": "L'injection SQL — du SQL malveillant introduit par une entrée non assainie et exécuté par la base de données",
        "x": "Corrigez avec des requêtes paramétrées — ne concaténez jamais l'entrée utilisateur dans du SQL.",
        "wrong": [
          "Le cross-site scripting — la page de connexion reflète le nom d'utilisateur dans la page, donc un script dans le nom d'utilisateur s'exécute dans le navigateur du visiteur suivant",
          "La falsification de requête intersite, forger une requête depuis un navigateur connecté",
          "Un débordement de tampon, écrire au-delà des limites d'un tampon mémoire"
        ]
      },
      "6ca6e08f-629a-453c-a04e-9e67843e3212": {
        "q": "Un champ de commentaire sur un forum permet à un attaquant de stocker un script qui s'exécute dans le navigateur de chaque visiteur. Quelle vulnérabilité est-ce ?",
        "a": "Le cross-site scripting (XSS) — des scripts injectés pour s'exécuter dans les navigateurs des autres utilisateurs ; corrigez avec l'encodage de sortie et une Content Security Policy",
        "x": "Corrigez avec l'encodage de sortie et une Content Security Policy.",
        "wrong": [
          "Forger des requêtes depuis une victime, en utilisant sa session connectée — le champ de commentaire soumet une demande de virement comme la victime, donc le forum dépense l'argent de la victime",
          "Injecter du SQL, introduire du code dans les requêtes de base de données",
          "Détourner le DNS, rediriger les utilisateurs vers de faux sites"
        ]
      },
      "0d77163b-45b1-4f42-9382-57a0ebe9e41f": {
        "q": "Une victime visite une page malveillante pendant qu'elle est connectée à sa banque, et la page soumet silencieusement une demande de virement. Quelle attaque est-ce ?",
        "a": "CSRF — tromper le navigateur d'un utilisateur connecté pour qu'il envoie une requête non voulue ; corrigez avec des jetons anti-CSRF et des cookies SameSite",
        "x": "Corrigez avec des jetons anti-CSRF et des cookies SameSite.",
        "wrong": [
          "Injecter un script qui s'exécute dans les navigateurs des autres utilisateurs — la page malveillante stocke un script dans le champ de commentaire de la banque, et il s'exécute ensuite pour chaque visiteur",
          "Voler des mots de passe avec une page d'hameçonnage",
          "Faire déborder un tampon pour exécuter du code injecté"
        ]
      },
      "c8506f72-dd0e-4b72-a5fe-70e35eb28b17": {
        "q": "Pourquoi écrire dans un langage sûr en mémoire comme Rust ou Python empêche-t-il la plupart des débordements de tampon ?",
        "a": "Les langages sûrs en mémoire vérifient automatiquement les limites, donc le code ne peut pas écrire au-delà des limites d'un tampon pour corrompre la mémoire ou détourner l'exécution",
        "x": "Atténué par les langages sûrs en mémoire, ASLR et DEP.",
        "wrong": [
          "Parce que les langages sûrs en mémoire n'utilisent pas de tampons",
          "Parce que les débordements de tampon ne surviennent que sur les disques pleins — quand le disque se remplit, le programme n'a nulle part où écrire, donc il écrit au-delà des limites du tampon à la place",
          "Parce que les débordements de tampon ne surviennent que dans les bases de données SQL"
        ]
      },
      "72a503de-2bdc-426a-86ed-dea9bf9e344e": {
        "q": "Qu'est-ce que la validation des entrées ?",
        "a": "Vérifier le type, la longueur et le format des entrées",
        "x": "Validez côté serveur ; les contrôles côté client sont facilement contournés.",
        "wrong": [
          "Chiffrer les entrées, les brouiller avant stockage",
          "Journaliser les entrées, enregistrer tout ce que les utilisateurs tapent",
          "Hacher les entrées, les transformer en une empreinte fixe"
        ]
      },
      "0c8ce493-b193-44ad-8c89-cf739f1cbd5d": {
        "q": "À quoi sert la signature de code ?",
        "a": "À prouver que le logiciel vient de l'éditeur sans altération",
        "x": "Protège la chaîne d'approvisionnement et les utilisateurs.",
        "wrong": [
          "À chiffrer le code pour qu'il ne puisse pas être lu",
          "À rendre le code plus rapide après installation",
          "À obscurcir le code contre l'ingénierie inverse"
        ]
      },
      "a717af53-aa1a-4e44-bfe8-ef56ef16ed80": {
        "q": "Qu'est-ce que SAST par rapport à DAST ?",
        "a": "L'analyse statique du code source par rapport au test dynamique d'une application en marche",
        "x": "Utilisez les deux en CI/CD.",
        "wrong": [
          "Deux noms pour la même analyse",
          "DAST lit le code source ; SAST teste l'application en marche",
          "SAST attaque la production ; DAST tourne sur un portable"
        ]
      },
      "86fa5e6d-1de6-4755-b635-78684e096bb0": {
        "q": "Qu'est-ce que l'injection de prompt ?",
        "a": "Une entrée qui écrase les instructions d'un LLM",
        "x": "OWASP LLM01. L'injection indirecte cache des instructions dans des documents ou des pages web.",
        "wrong": [
          "L'injection SQL dans une base de données IA",
          "Surcharger un GPU",
          "Voler les poids du modèle"
        ]
      },
      "382ee1f0-044b-4619-b486-80b28038b0de": {
        "q": "Qu'est-ce que l'empoisonnement de données ?",
        "a": "Corrompre les données d'entraînement pour manipuler un modèle",
        "x": "Contrôlez la provenance et l'intégrité des données d'entraînement.",
        "wrong": [
          "Chiffrer les données d'entraînement, les brouiller avant l'entraînement",
          "Supprimer les journaux, cacher ce que les attaquants ont fait, en pratique",
          "Un DDoS sur le modèle, l'inonder de requêtes"
        ]
      },
      "e34c3761-7210-4c2a-b749-ec19d289e439": {
        "q": "Pourquoi l'agence excessive est-elle un risque dans les agents IA ?",
        "a": "Un agent manipulé avec des outils étendus agit de façon nuisible",
        "x": "Limitez les outils et les permissions ; exigez une approbation humaine pour les actions à fort impact.",
        "wrong": [
          "Les agents répondent trop lentement pour un usage en temps réel, pour cette configuration",
          "Les agents utilisent trop de mémoire sur le serveur",
          "Les agents ne peuvent écrire aucun journal d'audit"
        ]
      },
      "e1bc0a79-1a88-4eee-bf9e-57c9adfd2aef": {
        "q": "Qu'est-ce qu'une menace permise par l'IA couverte par les objectifs Security+ plus récents ?",
        "a": "Les deepfakes et l'hameçonnage généré par IA à grande échelle",
        "x": "Vérifiez les demandes hors bande ; formez le personnel aux médias synthétiques.",
        "wrong": [
          "Un antivirus plus rapide, qui scanne les fichiers en millisecondes",
          "L'épuisement d'IPv6, manquer d'adresses",
          "L'écoute de la fibre, épisser des câbles pour écouter"
        ]
      },
      "07249447-b808-4c14-bef9-d1d42b078595": {
        "q": "Qu'est-ce qu'une SBOM ?",
        "a": "Une nomenclature logicielle : un inventaire des composants",
        "x": "Permet de trouver vite les systèmes touchés quand un CVE de bibliothèque tombe.",
        "wrong": [
          "Un calendrier de sauvegarde pour les serveurs de build",
          "Un rapport de facturation du fournisseur cloud",
          "Une politique de pare-feu pour le pipeline de build"
        ]
      }
    }
  }
};
