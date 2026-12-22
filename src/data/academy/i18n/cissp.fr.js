// Traduction fr-FR (français de France), registre « vous » des decks
// CISSP (cissp-mindset, cissp-d1 … cissp-d8, cissp-d3b/d4b/d5b/d6b,
// capstones cissp-cap-d1…d8 : 23 decks, 294 cartes, 5 puzzles) —
// troisième tranche de contenu cartes (2026-12-17), après les decks
// gratuits et Security+ ; les quatre decks en profondeur (80 cartes)
// ajoutés le 2026-12-19. SOURCE D'AUTEUR
// UNIQUEMENT : lue par scripts/export-content.mjs via cardsI18n.js ; ne
// jamais importer depuis le code de l'application (les réponses premium ne
// doivent pas entrer dans le bundle public). Règle de l'UUID partagé :
// chaque traduction recouvre l'UUID anglais de la même carte/puzzle (la
// progression est clé par UUID), jamais un nouvel UUID ni un rev augmenté.
// Commandes, chemins et acronymes d'examen restent en anglais
// (docs/LOCALIZATION-GLOSSARY.md).
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cissp-mindset": {
    "title": "Penser comme un manager",
    "summary": "Comment les questions CISSP veulent que vous raisonniez.",
    "cards": {
      "3678001d-d4f6-42c4-8816-cf904e04f429": {
        "q": "Quelle est toujours la première priorité dans une réponse CISSP ?",
        "a": "La sécurité des personnes",
        "x": "La sécurité des vies passe avant les données, les systèmes et l'argent, à chaque fois.",
        "wrong": [
          "Protéger les données",
          "Réduire les coûts",
          "Attraper l'attaquant"
        ]
      },
      "dceb716f-4da5-4226-ac94-079a54331087": {
        "q": "Qui est ultimement responsable (accountable) de la sécurité dans une organisation ?",
        "a": "La direction générale",
        "x": "La responsabilité opérationnelle peut se déléguer ; la redevabilité, non.",
        "wrong": [
          "Le RSSI (CISO) seul",
          "L'équipe informatique (pour un usage général)",
          "Chaque utilisateur à égalité"
        ]
      },
      "5231b8d0-57f6-4c37-aad8-54eaf2c42a78": {
        "q": "Les réponses CISSP adoptent le point de vue de quel rôle ?",
        "a": "Un conseiller en risques au service de l'entreprise",
        "x": "Choisissez les réponses qui alignent la sécurité sur les objectifs de l'entreprise.",
        "wrong": [
          "L'ingénieur de terrain qui répare directement les systèmes",
          "L'attaquant qui essaie de s'introduire",
          "L'auditeur seul, qui vérifie la conformité après coup"
        ]
      },
      "a49d1cd0-2736-4679-b76c-210ee70c71b9": {
        "q": "Que faut-il faire avant de choisir une mesure de sécurité ?",
        "a": "D'abord comprendre le risque et les exigences de l'entreprise, en principe",
        "x": "Évaluer, puis traiter. La technologie est rarement la première réponse.",
        "wrong": [
          "Acheter un outil avant d'évaluer le risque",
          "Écrire du code pour construire une correction sur mesure",
          "Bloquer tout le trafic jusqu'à ce que quelqu'un se plaigne, tel qu'énoncé ici"
        ]
      },
      "157d1736-b264-48c8-9eec-103f9a8668a5": {
        "q": "Quels sont les quatre canons du code d'éthique ISC2, dans l'ordre ?",
        "a": "Protéger la société ; agir honorablement ; servir les mandants avec compétence ; faire avancer la profession",
        "x": "Quand les canons entrent en conflit, appliquez-les dans cet ordre.",
        "wrong": [
          "Servir d'abord l'employeur ; protéger les données ; obéir à la loi ; enseigner aux autres",
          "Agir légalement ; servir l'employeur ; protéger les données ; signaler les violations",
          "Protéger les données ; protéger les systèmes ; protéger les utilisateurs ; se protéger d'abord — dans cet ordre exact"
        ]
      },
      "03700529-3e12-44fb-9783-0eba8ddc3761": {
        "q": "Quelle est la différence entre devoir de prudence (due care) et diligence raisonnable (due diligence) ?",
        "a": "Devoir de prudence : agir comme une personne raisonnable ; diligence raisonnable : les recherches et vérifications qui le sous-tendent",
        "x": "Aide-mémoire : la diligence raisonnable, c'est savoir (enquêter, planifier, vérifier) ; le devoir de prudence, c'est faire (agir de façon responsable pour protéger les actifs). Manquer au devoir de prudence, c'est de la négligence.",
        "wrong": [
          "Deux noms pour la même obligation légale",
          "Le devoir de prudence est l'enquête ; la diligence raisonnable est l'action entreprise",
          "La diligence raisonnable est l'amende payée après une violation"
        ]
      },
      "94f2cee4-e3cf-4c39-ab67-49de3c311c3b": {
        "q": "Quelle est la meilleure « première étape » dans la plupart des scénarios CISSP ?",
        "a": "Recueillir les faits et consulter la politique avant d'agir",
        "x": "Évitez les actions unilatérales drastiques.",
        "wrong": [
          "Arrêter immédiatement tous les systèmes, avant toute vérification",
          "Appeler la police avant de recueillir le moindre fait",
          "Licencier le suspect sur-le-champ, sans preuve"
        ]
      },
      "4d67fe9b-5b7d-4430-a005-796b548d2971": {
        "q": "Combien une mesure de sécurité doit-elle coûter au maximum ?",
        "a": "Pas plus que la valeur de l'actif",
        "x": "La règle habituelle à l'examen : ne dépensez jamais plus pour une mesure que la valeur de l'actif. Plus précisément, le coût annuel de la mesure devrait être inférieur à la réduction d'ALE qu'elle apporte.",
        "wrong": [
          "N'importe quel montant, quel que soit le coût pour l'entreprise",
          "Deux fois la valeur de l'actif, pour être doublement sûr",
          "Tout le budget informatique, dépensé pour cette seule mesure"
        ]
      },
      "de9e6435-a5d4-4563-a899-19577c8e1342": {
        "q": "Un attaquant passe le pare-feu par hameçonnage (phishing), mais l'EDR bloque la charge utile et les sauvegardes restaurent les données. Quel principe a sauvé l'organisation ?",
        "a": "La défense en profondeur — plusieurs mesures en couches, de sorte qu'une défaillance n'est jamais fatale",
        "x": "Couches administratives, techniques et physiques.",
        "wrong": [
          "Un seul pare-feu périmétrique robuste",
          "Chiffrer les données partout comme mesure principale — si les données sont chiffrées au repos et en transit, une seule mesure suffit à arrêter toute attaque",
          "Cacher les systèmes pour que les attaquants ne puissent pas les trouver"
        ]
      },
      "5a3abfa6-bdc1-4209-bbd2-1ba59b90ba63": {
        "q": "Quel format d'examen le CISSP en anglais utilise-t-il (2026) ?",
        "a": "CAT : 100 à 150 questions en 3 heures, réussite à 700/1000",
        "x": "CAT = test adaptatif informatisé (computerised adaptive testing).",
        "wrong": [
          "250 questions en 6 heures, l'ancien format linéaire",
          "90 questions en 90 minutes, comme un court test de sélection",
          "Uniquement des labos pratiques, sans questions à choix multiple"
        ]
      },
      "727f0229-8d1e-44ad-b16a-2b87e3187240": {
        "q": "Quelle expérience faut-il pour la certification CISSP complète ?",
        "a": "5 ans de travail rémunéré dans au moins 2 domaines",
        "x": "Un diplôme ou une certification approuvée peut dispenser d'1 an. Sinon, on réussit comme Associate of ISC2.",
        "wrong": [
          "1 an dans n'importe quel rôle informatique, sans domaine requis",
          "Aucune expérience, si l'on réussit l'examen",
          "10 ans dans les huit domaines"
        ]
      }
    },
    "puzzles": {
      "331f229f-ef15-428f-af96-d064955922c2": {
        "prompt": "Classez les canons du code d'éthique ISC2 par priorité.",
        "x": "Quand les canons entrent en conflit, le plus élevé l'emporte. La société passe avant votre employeur.",
        "items": [
          "Protéger la société, le bien commun et l'infrastructure",
          "Agir honorablement, honnêtement, justement, de façon responsable et légale",
          "Fournir un service diligent et compétent aux mandants",
          "Faire avancer et protéger la profession"
        ]
      }
    }
  },
  "cissp-d1": {
    "title": "Domaine 1 : Sécurité et gestion des risques (16 %)",
    "summary": "Gouvernance, risques, juridique, BCP et sécurité du personnel.",
    "cards": {
      "74bb6469-2052-4141-8ee4-e0de9ee46a12": {
        "q": "Avant de déplacer le traitement dans un autre pays, que faut-il trancher ?",
        "a": "Base de transfert, souveraineté et sous-traitants",
        "x": "Le flux transfrontalier exige base légale et contrôle.",
        "wrong": ["Loyer de bureau, personnel et jours fériés", "Bande passante, latence et heures de support", "Image de marque, langue et plans marketing"]
      },
      "4c80ca4c-85c2-454b-8662-338f4ff63027": {
        "q": "Quelles lois nomment les devoirs de vie privée dans le référentiel ISC2 ?",
        "a": "RGPD, CCPA, PIPL et POPIA ensemble",
        "x": "Le référentiel nomme ces quatre comme exemples.",
        "wrong": ["HIPAA, SOX, GLBA et FERPA ensemble", "PCI DSS, COBIT, SABSA et FedRAMP", "ISO, NIST, COBIT et SABSA ensemble"]
      },
      "3bcd67e8-e9f6-42b2-baf8-e05585e70cf5": {
        "q": "FedRAMP autorise les services cloud pour quels utilisateurs ?",
        "a": "Agences fédérales américaines et leurs fournisseurs",
        "x": "FedRAMP est le programme fédéral américain d’autorisation cloud.",
        "wrong": ["Banques européennes et processeurs de paiement", "Hôpitaux canadiens et réseaux de santé", "Détaillants mondiaux et places de marché en ligne, avec la décision consignée pour revue"]
      },
      "c888c87a-26a9-499a-8b84-aa46bf4dce9c": {
        "q": "Depuis quoi SABSA construit-il l’architecture de sécurité ?",
        "a": "Exigences métier et contexte de risque",
        "x": "SABSA est une architecture pilotée par le métier.",
        "wrong": ["Catalogues produits fournisseurs et leurs prix", "Diagrammes réseau et plans de câblage", "Listes d’audit et échantillons de preuves"]
      },
      "415ce75b-cbf8-4ec1-adb1-ea4d1ff630bb": {
        "q": "Analyse des risques quantitative ou qualitative ?",
        "a": "Valeurs monétaires (ALE) contre évaluations comme élevé, moyen ou faible",
        "x": "La plupart des organisations combinent les deux.",
        "wrong": [
          "La même chose, les deux décrivent le risque en mots",
          "La qualitative utilise des dollars et des chiffres exacts",
          "La quantitative n'utilise que des opinions, jamais de chiffres"
        ]
      },
      "54d29910-cd5e-4b03-a062-0a99bf2d0660": {
        "q": "Quelles sont les étapes du RMF du NIST (SP 800-37) ?",
        "a": "Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor",
        "x": "L'autorisation est la décision de la direction d'accepter le risque résiduel.",
        "wrong": [
          "Identify, Protect, Detect, Respond, Recover",
          "Plan, Do, Check, Act",
          "Scan, Patch, Verify"
        ]
      },
      "9299287f-0630-42a6-8575-9ca6d2721ac5": {
        "q": "Qu'est-ce que le risque résiduel ?",
        "a": "Le risque qui subsiste après l'application des mesures, en exploitation courante",
        "x": "Risque total − mesures = résiduel ; la direction doit l'accepter.",
        "wrong": [
          "Le risque avant toute application de mesures",
          "Le risque transféré, remis à un assureur",
          "Le risque entièrement évité, jamais accepté"
        ]
      },
      "6af821a8-3008-4c1f-a35b-8d187c63238f": {
        "q": "Quel est l'objectif d'un plan de continuité d'activité (Business Continuity Plan) ?",
        "a": "Maintenir les fonctions critiques de l'entreprise pendant une perturbation",
        "x": "Le DRP est le sous-ensemble centré sur l'informatique qui restaure les systèmes.",
        "wrong": [
          "Restaurer les systèmes informatiques après une panne",
          "Empêcher tous les incidents de se produire",
          "Punir les attaquants après un incident"
        ]
      },
      "7e2d0465-d806-44d5-905d-5831d557c7d9": {
        "q": "Qu'est-ce que le MTD (temps d'arrêt maximal tolérable) ?",
        "a": "La plus longue interruption tolérable avant un dommage inacceptable",
        "x": "Le RTO doit être inférieur ou égal au MTD.",
        "wrong": [
          "Le temps de réparation moyen sur tous les incidents",
          "La limite de perte de données, mesurée en heures",
          "La fenêtre de sauvegarde nocturne pour copier les données sur bande, tel que décrit ici"
        ]
      },
      "19aced01-6ba5-42e9-948e-efd97cef2c69": {
        "q": "Quel concept juridique protège un secret commercial ?",
        "a": "Le garder secret avec des protections raisonnables",
        "x": "Aucun enregistrement ; la protection dure tant qu'il reste secret.",
        "wrong": [
          "Le dépôt de brevet, qui publie l'idée aux yeux de tous",
          "L'enregistrement du droit d'auteur auprès de l'administration",
          "La marque — enregistrer le nom ou le logo pour le protéger"
        ]
      },
      "66fc53d8-6d46-4d4c-91f7-0c1b605d6253": {
        "q": "Combien de temps un brevet d'invention américain dure-t-il généralement ?",
        "a": "20 ans à compter du dépôt",
        "x": "Le droit d'auteur dure la vie de l'auteur + 70 ans ; les marques peuvent se renouveler indéfiniment.",
        "wrong": [
          "70 ans, comme le droit d'auteur après le décès",
          "Aussi longtemps que les taxes du brevet sont payées, indéfiniment",
          "10 ans à compter de la date de dépôt"
        ]
      },
      "4f4c3c5f-53c5-4a7c-b58a-a044fab26cff": {
        "q": "Dans une équipe finance, une personne approuve les paiements et une autre les émet. Quelle mesure est-ce ?",
        "a": "La séparation des tâches — diviser les tâches critiques pour qu'aucune personne seule ne puisse mener une fraude à son terme",
        "x": "La collusion devient alors nécessaire. La rotation des postes et les congés obligatoires aident à détecter la fraude.",
        "wrong": [
          "Donner les droits d'administrateur à tout le monde dès le premier jour",
          "Faire tourner les horaires seulement, sans diviser les tâches",
          "Le moindre privilège — donner à chaque utilisateur uniquement l'accès minimal nécessaire, ce qui empêche aussi une personne de mener seule une fraude à son terme"
        ]
      },
      "543bf690-7a2f-41b9-a4ae-d626ab0fb891": {
        "q": "Qu'est-ce qu'une mesure de gestion des risques de la chaîne d'approvisionnement (SCRM) ?",
        "a": "Évaluer et surveiller les fournisseurs, y compris leurs propres fournisseurs, en continu, dans cette architecture",
        "x": "Comprend les SBOM, les exigences contractuelles et les clauses de droit d'audit.",
        "wrong": [
          "Bloquer définitivement tout accès réseau des fournisseurs",
          "Payer les fournisseurs en retard pour garder la trésorerie plus longtemps",
          "Acheter l'option la moins chère sans vérifier le fournisseur"
        ]
      },
      "17bdafb0-527f-499a-a524-2b9eb02df19c": {
        "q": "Que spécifie la norme ISO/IEC 27001 ?",
        "a": "Les exigences relatives au système de management de la sécurité de l'information (ISMS) d'une organisation, dans cette plateforme",
        "x": "L'ISO 27002 fournit les recommandations sur les mesures.",
        "wrong": [
          "Les algorithmes de chiffrement et les mathématiques qui les sous-tendent",
          "La tarification du cloud et la façon dont les fournisseurs facturent les clients",
          "Le câblage réseau et la façon de câbler un bureau"
        ]
      },
      "37c37156-ed62-4ee7-bd09-0372f1ce218a": {
        "q": "Qu'est-ce que la modélisation des menaces avec STRIDE ?",
        "a": "Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation of privilege",
        "x": "Une méthode Microsoft d'analyse des menaces dès la conception.",
        "wrong": [
          "Une formule de risque qui multiplie probabilité par impact pour produire un montant en dollars",
          "Un schéma de sauvegarde pour restaurer les données après une défaillance",
          "Une loi de conformité qui fixe les amendes en cas de violation"
        ]
      },
      "0e70729f-f030-41ab-9281-c88371bcfbbd": {
        "q": "Qui doit intervenir lors de la révocation des accès d'un employé qui part ?",
        "a": "Les RH et l'informatique ensemble, en révoquant les accès au moment de la notification ou avant",
        "x": "Récupérez les actifs et désactivez les comptes rapidement.",
        "wrong": [
          "Uniquement le manager, sans intervention de l'informatique",
          "Uniquement l'employé, en lui faisant confiance pour se conformer",
          "Personne avant une semaine, après une passation"
        ]
      }
    },
    "puzzles": {
      "848ea0c8-1db9-4335-9680-f12098a8a63d": {
        "prompt": "Classez les étapes du cadre de gestion des risques (Risk Management Framework) du NIST.",
        "x": "« People Can See I Am Always Monitoring. » Authorize est la décision de la direction d'accepter le risque résiduel.",
        "items": [
          "Prepare",
          "Categorize",
          "Select",
          "Implement",
          "Assess",
          "Authorize",
          "Monitor"
        ]
      },
      "d3fa6912-2e71-42f5-b61e-c33687d737ca": {
        "prompt": "Un risque a un ALE de 50 000 $. Une mesure le ramène à 10 000 $ et coûte 15 000 $ par an. Quelle est la valeur annuelle de la mesure ?",
        "x": "(ALE avant − ALE après) − coût annuel de la mesure = (50 000 − 10 000) − 15 000 = 25 000 $. Elle est positive, donc la mesure vaut le coup."
      }
    }
  },
  "cissp-d1b": {
    "title": "Domaine 1 : GRC en profondeur (16 %)",
    "summary": "BCP/DRP, types de mesures, hiérarchie des politiques et sécurité du personnel.",
    "cards": {
      "26cc6283-e066-4449-959a-5da72e68b511": {
        "q": "Pourquoi les classements punitifs de cliqueurs se retournent-ils ?",
        "a": "Ils suppriment les signalements et enseignent la dissimulation",
        "x": "La peur empêche de signaler les vrais messages.",
        "wrong": ["Ils rendent les simulations trop faciles à réussir", "Ils coûtent plus cher que les programmes d’accompagnement", "Ils ralentissent la livraison des e-mails"]
      },
      "32544c17-2daf-4555-be8e-01fce1b59d86": {
        "q": "Qu’est-ce qui mesure le mieux l’efficacité du programme de sensibilisation ?",
        "a": "Taux, qualité et délai des signalements en pratique",
        "x": "Les mesures de comportement battent les présences.",
        "wrong": ["Feuilles de présence et badges de complétion", "Nombre d’affiches et taux d’ouverture des e-mails", "Budget dépensé et taille du contrat fournisseur"]
      },
      "ca0cdd7d-246a-44b5-95e6-4c2abc3082a0": {
        "q": "Quelle enquête exige une preuve hors de tout doute raisonnable ?",
        "a": "Enquête pénale par les forces de l’ordre en pratique",
        "x": "Le niveau pénal est le plus haut niveau de preuve.",
        "wrong": ["Enquête administrative par les ressources humaines", "Litige civil entre parties contractantes", "Revue sectorielle par un organisme de normalisation, avec la décision consignée pour revue"]
      },
      "8722425b-5406-4493-962a-bd06b57e77c3": {
        "q": "Une enquête RH sur des frais est quel type d’enquête ?",
        "a": "Administrative, sous politique d’emploi en pratique",
        "x": "La politique interne gouverne les enquêtes administratives.",
        "wrong": ["Pénale, sous pouvoirs des forces de l’ordre", "Civile, sous règles de litige contractuel", "Réglementaire, sous contrainte légale du régulateur"]
      },
      "54a13d68-73cc-4504-8ece-7e1bf5536e3c": {
        "q": "Un émetteur nie avoir approuvé un paiement. Quelle mesure répond le mieux ?",
        "a": "Signature numérique avec identité vérifiée en pratique",
        "x": "Signature plus identité établie donnent la non-répudiation.",
        "wrong": ["Copies de sauvegarde de l’enregistrement du paiement, avec la décision consignée pour revue", "Chiffrement du paiement pendant son transit", "Somme de contrôle stockée à côté de l’enregistrement"]
      },
      "c77a0f6f-9dc7-493a-bf70-a87346cb0344": {
        "q": "Quelle paire complète les cinq piliers à côté de CIA ?",
        "a": "Authenticité et non-répudiation ensemble",
        "x": "L’authenticité prouve l’origine ; la non-répudiation empêche le déni.",
        "wrong": ["Disponibilité et redevabilité ensemble", "Chiffrement et hachage utilisés ensemble", "Audit et surveillance utilisés ensemble"]
      },
      "4487b48f-c9b0-431f-86af-e2f90a99700e": {
        "q": "BCP ou DRP ?",
        "a": "Le BCP fait fonctionner l'entreprise ; le DRP restaure les systèmes informatiques",
        "x": "Le DRP est le sous-ensemble centré sur l'informatique de l'effort plus large de continuité d'activité.",
        "wrong": [
          "Le BCP et le DRP sont le même plan",
          "Le BCP restaure les serveurs ; le DRP fait fonctionner toute l'entreprise",
          "Le DRP est un document juridique déposé auprès des régulateurs"
        ]
      },
      "31f7ee97-0b55-4f45-9ad9-4dbad1203655": {
        "q": "Que contient un BCP ?",
        "a": "BIA, stratégies de reprise, déclenchement du plan, rôles, communications et maintenance",
        "x": "Il appartient à l'entreprise, pas seulement à l'informatique.",
        "wrong": [
          "Règles de pare-feu, listes de ports, adresses bloquées et journaux",
          "Code source, dépôts, scripts de build, tests et documentation",
          "Factures fournisseurs, contrats, conditions de paiement et reçus"
        ]
      },
      "eda94c5f-f1d6-4309-9680-93c34d6b8fc1": {
        "q": "Que contient un DRP ?",
        "a": "Procédures de reprise des systèmes, objectifs RTO/RPO, étapes de sauvegarde et de restauration, détails du site de secours",
        "x": "Un DRP par système ou site critique est courant.",
        "wrong": [
          "Plans marketing, campagnes, budgets publicitaires et image de marque",
          "Procédures de recrutement, entretiens, intégration et évaluations de probation",
          "Plans des bureaux, disposition des postes et réservations de salles de réunion"
        ]
      },
      "0d7244cd-62c1-41d4-afd0-9abdeb0fc6c6": {
        "q": "Qu'identifie une analyse d'impact sur l'activité (BIA) ?",
        "a": "Fonctions critiques, dépendances, MTD, RTO/RPO et impacts financiers et opérationnels, dans un environnement typique",
        "x": "La BIA pilote les priorités du BCP comme du DRP.",
        "wrong": [
          "Les fournisseurs de pare-feu et la marque à acheter",
          "Les salaires des employés, la paie que la BIA doit protéger en premier",
          "Les licences logicielles et le nombre de postes achetés"
        ]
      },
      "9e35c60a-5942-4234-9721-a5364bb2cce9": {
        "q": "Si les sauvegardes ont lieu toutes les 6 heures, quel est le RPO dans le pire des cas ?",
        "a": "6 heures — le RPO est la perte de données maximale tolérable, et il est fixé par la fréquence des sauvegardes",
        "x": "Raccourcissez l'intervalle de sauvegarde pour réduire le RPO ; le RTO concerne la vitesse de restauration, pas la perte de données.",
        "wrong": [
          "0 heure — les sauvegardes éliminent entièrement la perte de données",
          "6 heures, c'est le RTO, pas le RPO — l'intervalle de sauvegarde fixe la vitesse de restauration, tandis que le RPO est fixé par le SLA",
          "Le RPO est toujours de 24 heures, quelle que soit la fréquence des sauvegardes"
        ]
      },
      "da059852-c679-457d-affd-42131312ae1d": {
        "q": "Qu'est-ce qu'un test DR de type revue structurée (tabletop) ?",
        "a": "L'équipe parcourt le plan étape par étape en discussion",
        "x": "Peu coûteux, fondé sur la discussion, et bon pour repérer les lacunes du plan.",
        "wrong": [
          "Un basculement réel vers le site de reprise en production",
          "Une revue du code des scripts et procédures de reprise",
          "Un test d'intrusion contre le réseau et les serveurs de production"
        ]
      },
      "d234a4e0-624d-4df9-986f-ab5979741e90": {
        "q": "Qu'est-ce qu'un test DR de simulation ?",
        "a": "L'équipe s'entraîne à la reprise dans un scénario simulé sans basculer la production",
        "x": "Plus réaliste qu'une revue structurée, toujours sans perturbation.",
        "wrong": [
          "Arrêter la production pour un vrai test de basculement complet",
          "Une revue de liste de contrôle sur papier, en cochant des cases",
          "Un test d'hameçonnage envoyé par e-mail à tout le personnel"
        ]
      },
      "481363a2-f939-4d73-ae2b-c00e08144736": {
        "q": "Qu'est-ce qu'un test DR en parallèle ?",
        "a": "La reprise fonctionne en parallèle de la production, sans bascule",
        "x": "Proche du réel, mais exige une capacité en double.",
        "wrong": [
          "Faire fonctionner deux pare-feu côte à côte à la place",
          "Un test de charge qui martèle durement les serveurs de production, en règle générale",
          "Une restauration de sauvegarde seulement, sans systèmes en service"
        ]
      },
      "0e9c12ee-ddd1-4b23-81da-f70562e15ebb": {
        "q": "Mesures préventives, détectives et correctives ?",
        "a": "Empêcher les incidents avant qu'ils se produisent ; les détecter en cours ; restaurer ensuite",
        "x": "Une règle de pare-feu prévient ; un IDS détecte ; un antivirus qui met un logiciel malveillant en quarantaine, ou l'application d'un correctif sur une faille exploitée, corrige. (La restauration depuis une sauvegarde est habituellement classée comme mesure de reprise.)",
        "wrong": [
          "Toutes détectent les incidents, seul le moment diffère entre elles",
          "La corrective vient en premier, avant la prévention ou la détection",
          "La préventive répare les dommages après l'incident"
        ]
      },
      "6a6126ad-e9ae-489d-ac42-f9620f84b8b9": {
        "q": "Mesure dissuasive ou préventive ?",
        "a": "La dissuasive décourage l'attaque ; la préventive la bloque",
        "x": "Les mesures dissuasives reposent sur le choix de l'attaquant de ne pas agir.",
        "wrong": [
          "Une mesure dissuasive et une mesure préventive sont exactement la même chose",
          "Les mesures dissuasives bloquent le trafic au pare-feu",
          "Les mesures préventives ne font qu'avertir, sans jamais bloquer"
        ]
      },
      "8d2163ae-f736-4ba1-b6c0-fdbef5ee48b4": {
        "q": "Que sont les mesures de reprise et compensatoires ?",
        "a": "La reprise restaure les opérations ; la compensatoire remplace la mesure principale quand celle-ci n'est pas faisable",
        "x": "Une mesure compensatoire doit fournir une protection équivalente.",
        "wrong": [
          "Deux noms pour les pare-feu, rien de plus",
          "Les deux empêchent les incidents avant qu'ils se produisent",
          "La reprise détecte la fraude une fois l'argent disparu"
        ]
      },
      "c1890b9b-57fd-44f5-bf0c-c03c4127c650": {
        "q": "Mesures administratives, techniques et physiques ?",
        "a": "Politiques et formation ; appliquées par des systèmes comme les pare-feu et le chiffrement ; gardes, serrures, caméras",
        "x": "Le CISSP appelle cela les catégories de mesures ; les types sont préventif/détectif/correctif.",
        "wrong": [
          "La même chose que les types de mesures, avec de nouveaux noms",
          "Seules les mesures techniques comptent, le reste n'est que paperasse",
          "Physique signifie un logiciel qui tourne sur les serveurs"
        ]
      },
      "781de847-f7f9-4970-aab9-b05a8911c375": {
        "q": "Politique, norme (standard), procédure et ligne directrice (guideline) ?",
        "a": "Politique : intention obligatoire ; norme : détails obligatoires ; procédure : étapes ; ligne directrice : conseil facultatif",
        "x": "La politique exige l'approbation de la direction générale.",
        "wrong": [
          "Toutes sont facultatives, aucune n'engage qui que ce soit",
          "Les lignes directrices sont obligatoires, exactement comme une politique écrite, et tout aussi contraignantes",
          "Les procédures sont des énoncés d'intention de haut niveau"
        ]
      },
      "9b75a119-55c7-455a-a6fd-8164f5de39d6": {
        "q": "Un employé refuse de prendre des congés depuis trois ans tout en gérant seul tous les paiements. Quelle mesure antifraude est contournée ?",
        "a": "Les congés obligatoires — une fraude qui exige une couverture constante s'effondre quand la personne est absente et qu'une autre assure ses tâches",
        "x": "Une mesure détective classique contre la fraude interne.",
        "wrong": [
          "La séparation des tâches — diviser les tâches de paiement entre deux personnes pour qu'aucun employé seul ne puisse à la fois approuver et émettre un paiement",
          "La rotation des postes — faire passer le personnel par différents rôles",
          "Le moindre privilège — donner à chaque utilisateur uniquement l'accès dont il a besoin"
        ]
      },
      "f9a292d7-afdb-4324-8c3b-a8035513790e": {
        "q": "Quel est l'avantage de la rotation des postes pour la sécurité ?",
        "a": "Elle réduit les occasions de fraude et les silos de connaissances",
        "x": "Elle va de pair avec la séparation des tâches et les congés obligatoires.",
        "wrong": [
          "Des promotions plus rapides, en faisant monter les gens plus tôt, dans ce schéma",
          "Des coûts de formation plus bas, en dépensant moins en cours",
          "Des semaines de travail plus courtes à salaire égal"
        ]
      }
    }
  },
  "cissp-d2": {
    "title": "Domaine 2 : Sécurité des actifs (10 %)",
    "summary": "Classification, propriété, conservation et assainissement.",
    "cards": {
      "315b3710-d56d-4658-b178-5909d9e79555": {
        "q": "Quelle est la première étape de la sécurité des actifs ?",
        "a": "Identifier et inventorier les actifs, brièvement",
        "x": "Vous ne pouvez pas protéger ce que vous ignorez posséder.",
        "wrong": [
          "Tout chiffrer avant toute autre chose",
          "D'abord classer les données par niveaux de sensibilité",
          "Acheter un DLP pour empêcher les données de quitter le réseau"
        ]
      },
      "e25201e9-6c35-4a52-9626-35776212e3eb": {
        "q": "Qui classe les données ?",
        "a": "Le propriétaire des données",
        "x": "Les dépositaires mettent en œuvre la protection que le propriétaire spécifie.",
        "wrong": [
          "Le dépositaire qui s'occupe des systèmes",
          "L'utilisateur qui travaille avec les données au quotidien",
          "L'auditeur qui vérifie la conformité après coup"
        ]
      },
      "80836249-1ec7-44f0-afda-23c90d1c51c7": {
        "q": "Niveaux de classification du gouvernement américain, du plus élevé au plus bas ?",
        "a": "Top Secret, Secret, Confidential, plus Unclassified en bas",
        "x": "Équivalents commerciaux : confidentiel/propriétaire, privé, sensible, public.",
        "wrong": [
          "Secret, Top Secret, Confidential, dans cet ordre",
          "Restricted, Private, Public, du plus élevé au plus bas",
          "High, Medium, Low, les évaluations de risque habituelles, dans ce contexte"
        ]
      },
      "ed5c3fc4-7cda-46b2-b056-a5ac5300fa68": {
        "q": "Qu'est-ce que la rémanence des données ?",
        "a": "Les données résiduelles restées sur un support après suppression",
        "x": "C'est pourquoi l'assainissement compte.",
        "wrong": [
          "Les sauvegardes conservées pour la reprise après sinistre",
          "La classification des données par niveaux de sensibilité pour leur manipulation",
          "Les données en transit qui circulent sur le réseau"
        ]
      },
      "0f4f0827-09fa-4329-9505-588b7cc5e7be": {
        "q": "Effacement (Clear), purge (Purge) ou destruction (Destroy) ?",
        "a": "Écraser pour réutiliser dans l'organisation ; méthodes plus fortes à l'extérieur ; détruire",
        "x": "Le NIST SP 800-88 définit Clear, Purge, Destroy.",
        "wrong": [
          "La même chose, juste trois noms pour effacer des disques",
          "La destruction est la plus faible, elle ne retire presque rien",
          "L'effacement est le plus fort, meilleur que la destruction"
        ]
      },
      "5e246c79-d094-42c0-bb96-254e7da66bac": {
        "q": "La démagnétisation fonctionne-t-elle sur les SSD ?",
        "a": "Non, les SSD ne sont pas magnétiques",
        "x": "Utilisez l'effacement cryptographique, l'effacement sécurisé du fabricant ou la destruction physique.",
        "wrong": [
          "Oui, toujours, sur tous les types de disques",
          "Uniquement sur les disques NVMe, jamais sur les SATA",
          "Uniquement sous tension et à chaud"
        ]
      },
      "a20b3627-4ae4-41a8-8aff-492438b0ef75": {
        "q": "À quoi sert une politique de conservation des données ?",
        "a": "Ne conserver les données que le temps nécessaire",
        "x": "La sur-conservation augmente l'impact d'une violation et les coûts d'e-discovery.",
        "wrong": [
          "Tout conserver pour toujours, au cas où",
          "Supprimer toutes les données de plus d'un an",
          "Chiffrer les sauvegardes pour que personne ne puisse les lire"
        ]
      },
      "451dcaa4-9b43-4e6c-9044-e91f8c786cc9": {
        "q": "Responsable du traitement ou sous-traitant (RGPD) ?",
        "a": "Le responsable du traitement décide de la finalité ; le sous-traitant agit pour lui",
        "x": "Un fournisseur cloud est typiquement un sous-traitant.",
        "wrong": [
          "Le même rôle, avec des obligations identiques au titre du RGPD",
          "Le sous-traitant décide de la finalité et de l'usage",
          "Le responsable du traitement ne fait que stocker les données, sans jamais rien décider"
        ]
      },
      "3f607357-0a02-4966-b514-b9d5b5490327": {
        "q": "Qu'est-ce que le cadrage (scoping) et l'adaptation (tailoring) d'une base de référence ?",
        "a": "Sélectionner les mesures pertinentes, puis les ajuster",
        "x": "Partez d'une base standard comme le NIST SP 800-53.",
        "wrong": [
          "Acheter de nouvelles mesures pour remplacer les anciennes",
          "Retirer toutes les mesures et repartir de zéro",
          "Auditer les mesures pour vérifier qu'elles fonctionnent encore"
        ]
      },
      "9f381218-c734-462e-bf04-01da5aaafbb0": {
        "q": "Qu'est-ce que la pseudonymisation ?",
        "a": "Remplacer les identifiants par des pseudonymes, de sorte que les données ne puissent pas être reliées sans informations supplémentaires",
        "x": "Ce sont toujours des données personnelles au sens du RGPD ; les données anonymisées ne le sont pas.",
        "wrong": [
          "Une anonymisation complète qui ne peut jamais être inversée",
          "Un chiffrement avec une clé publique que tout le monde peut utiliser",
          "La suppression des enregistrements une fois qu'ils ne sont plus nécessaires"
        ]
      },
      "9f168f83-18e7-490f-886c-c3e6e4780de8": {
        "q": "Que protège le DRM ?",
        "a": "L'utilisation du contenu numérique après sa distribution",
        "x": "Il contrôle la copie, l'impression et le transfert.",
        "wrong": [
          "Le chiffrement de disque, qui brouille tout ce qui est stocké localement",
          "Les périmètres réseau, des pare-feu autour de tout le parc",
          "L'accès physique, serrures et gardes aux portes"
        ]
      }
    }
  },
  "cissp-d2b": {
    "title": "Domaine 2 : Sécurité des actifs en profondeur (10 %)",
    "summary": "Cycle de vie des données, obligations de conservation légale, DLP et contrôles des données cloud.",
    "cards": {
      "d223a8c5-18dc-4631-816a-875bf5fe8c8d": {
        "q": "Un système non supporté doit rester. Qu’est-ce qui le gouverne ?",
        "a": "Exception avec isolation, responsable et expiration",
        "x": "Mesures compensatoires plus remplacement financé.",
        "wrong": ["Tolérance silencieuse sans responsable consigné", "Sauvegardes supplémentaires et baie de disques plus grande", "Nouvelle politique de mots de passe pour ses utilisateurs"]
      },
      "1c930926-5f8b-46e3-be22-c849c446ab46": {
        "q": "En quoi la fin de support diffère-t-elle de la fin de vie ?",
        "a": "Correctifs et aide fournisseur cessent à la fin du support",
        "x": "Les actifs non supportés deviennent des vulnérabilités permanentes.",
        "wrong": ["Les ventes cessent pendant que les correctifs continuent", "Le développement cesse pendant que le support s’étend", "Les licences expirent pendant que le matériel s’améliore"]
      },
      "2f1ab5e8-0aa0-49ff-a340-af20275e3db3": {
        "q": "Quelles sont les phases du cycle de vie des données ?",
        "a": "Créer, stocker, utiliser, partager, archiver, détruire",
        "x": "La protection doit suivre les données à chaque phase, pas seulement au stockage.",
        "wrong": [
          "Acheter, vendre, supprimer — le cycle de vie commercial",
          "Créer, chiffrer, oublier — verrouiller et passer à autre chose",
          "Collecter, analyser, publier — rassembler et partager"
        ]
      },
      "0bed6130-8ab1-48a5-9dce-aef9507ed9fe": {
        "q": "Propriétaire, intendant (steward) et dépositaire des données ?",
        "a": "Le propriétaire classe ; l'intendant gère la manipulation ; le dépositaire entretient les systèmes",
        "x": "Le propriétaire décide, l'intendant supervise la manipulation quotidienne, le dépositaire exploite.",
        "wrong": [
          "Les trois sont en réalité le même emploi — un rôle avec trois titres différents",
          "Le dépositaire classe les données et fixe toutes les étiquettes",
          "L'intendant possède les serveurs et tout le stockage"
        ]
      },
      "4221cf32-8d14-4759-84ed-b02b7159df3d": {
        "q": "Comment les exigences de manipulation diffèrent-elles selon la classification ?",
        "a": "Les classes supérieures exigent marquage, chiffrement et accès strict",
        "x": "Les règles de manipulation doivent être écrites, enseignées et appliquées.",
        "wrong": [
          "Toutes les données sont manipulées de la même façon, quelle que soit leur classification",
          "Seules les données publiques sont chiffrées, jamais les sensibles",
          "Les étiquettes de classification suffisent sans règles de manipulation"
        ]
      },
      "539c3c27-4b9c-43ea-8d2f-fa139259a3f9": {
        "q": "Qu'est-ce qui fixe typiquement une période de conservation des données ?",
        "a": "La loi plus le besoin de l'entreprise, la plus longue des deux",
        "x": "Documentez la justification de chaque période de conservation.",
        "wrong": [
          "La préférence des employés, ce que le personnel souhaite",
          "La capacité disque, selon le stockage libre",
          "L'humeur de l'auditeur le jour de sa visite"
        ]
      },
      "fc470915-fe5c-45e6-84f9-dc19bbbecebc": {
        "q": "Qu'est-ce qu'une obligation de conservation légale (legal hold) ?",
        "a": "Suspendre la destruction pour préserver les données pertinentes, dans ce scénario",
        "x": "Détruire des données sous obligation de conservation peut être jugé comme une spoliation de preuves.",
        "wrong": [
          "Une ordonnance du tribunal de tout chiffrer d'un coup",
          "Un calendrier de sauvegarde pour les copies nocturnes",
          "Une politique de conservation disant combien de temps garder les données de l'entreprise"
        ]
      },
      "34bd3aa5-3f0c-4cd5-8824-7fc4bf2d5f36": {
        "q": "Les sauvegardes relèvent-elles de la conservation et des obligations de conservation légale ?",
        "a": "Oui : les sauvegardes et archives doivent suivre les calendriers de conservation, et les obligations s'y étendent",
        "x": "Une obligation qui oublie les sauvegardes est une obligation ratée.",
        "wrong": [
          "Les sauvegardes sont exemptées de toute règle de conservation",
          "Seules les données en service comptent, jamais les copies ni les archives",
          "Les obligations ne s'appliquent qu'aux e-mails et aux discussions"
        ]
      },
      "345d20f8-834b-42f5-8d3f-27b96bfdd7e6": {
        "q": "Qu'inspecte le DLP réseau ?",
        "a": "Les données en mouvement aux points de sortie",
        "x": "Il peut bloquer, mettre en quarantaine ou chiffrer en cas de violation de la politique.",
        "wrong": [
          "Les logiciels malveillants entrants qui essaient de s'introduire",
          "Le chiffrement de disque, qui brouille les données stockées localement",
          "La robustesse des mots de passe, la difficulté à deviner les identifiants"
        ]
      },
      "ac17ad02-b8ab-4e2d-ac7a-7061dbae7f8c": {
        "q": "Que contrôle le DLP sur les points de terminaison ?",
        "a": "Clés USB, impression, presse-papiers et stockage local sur les postes",
        "x": "Il arrête la voie d'exfiltration par « sneakernet ».",
        "wrong": [
          "Le routage réseau, qui déplace les paquets entre les réseaux des bureaux",
          "La facturation cloud, qui calcule le coût de l'usage",
          "La température du CPU, la chaleur du processeur"
        ]
      },
      "349eb15a-cc74-4c01-b022-9a22ae7d2753": {
        "q": "Comment le DLP s'applique-t-il au cloud et au SaaS ?",
        "a": "DLP natif cloud ou CASB qui analyse les téléversements, les liens de partage et les applications collaboratives",
        "x": "La découverte du shadow IT est un gain courant du CASB.",
        "wrong": [
          "C'est impossible, le cloud est hors de portée",
          "Uniquement avec des outils sur site, jamais cloud",
          "En bloquant entièrement le cloud pour tout le personnel"
        ]
      },
      "e0bca7cd-2698-4822-85eb-8a4efa1f022f": {
        "q": "Quelles actions le DLP peut-il prendre en cas de violation ?",
        "a": "Bloquer, mettre en quarantaine, chiffrer ou alerter, selon la politique en vigueur",
        "x": "Commencez en mode surveillance/alerte avant d'imposer des blocages.",
        "wrong": [
          "Uniquement supprimer le fichier, aucune autre action permise",
          "Uniquement envoyer un e-mail au PDG et attendre une réponse",
          "Rien avant l'audit, des mois plus tard au plus tôt"
        ]
      },
      "8f3ad90f-c22a-4554-af3e-ca3d9a054f19": {
        "q": "À qui appartiennent les données stockées dans une application SaaS ?",
        "a": "Au client, qui est le propriétaire des données, pas au fournisseur",
        "x": "Les contrats devraient le dire explicitement, avec des clauses de restitution et de suppression.",
        "wrong": [
          "Au fournisseur SaaS, puisqu'il héberge tout",
          "À celui qui paie le plus pour l'abonnement",
          "À personne — une fois téléversées, elles n'appartiennent à personne"
        ]
      },
      "919f7eae-cb14-46c4-b91a-4d886769bda4": {
        "q": "Pourquoi la souveraineté des données force-t-elle les charges réglementées dans des régions cloud précises ?",
        "a": "Parce que les données relèvent des lois du pays où elles sont stockées, la région doit donc satisfaire le régime juridique applicable",
        "x": "Stocker des données de l'UE dans une région américaine peut les soumettre au droit américain.",
        "wrong": [
          "Parce que les centres de données des autres régions sont plus lents",
          "Parce que le chiffrement est illégal hors du pays d'origine",
          "Parce que les fournisseurs cloud facturent un supplément pour le trafic transfrontalier, donc garder les données dans une région est un contrôle de coût plutôt qu'une exigence légale"
        ]
      },
      "a3dac9e7-eec2-4b2f-8bd4-7658d32a58f7": {
        "q": "Résidence des données ou souveraineté des données ?",
        "a": "La résidence, c'est où les données sont stockées ; la souveraineté, c'est quelles lois s'appliquent",
        "x": "On peut satisfaire la résidence et échouer quand même à la souveraineté.",
        "wrong": [
          "La même chose, les deux portent sur l'endroit où vivent les données",
          "La résidence concerne les lois, pas l'emplacement",
          "La souveraineté concerne les disques et leur emplacement"
        ]
      },
      "ab9dd04b-bba9-419e-a9ca-048370cdd544": {
        "q": "Quelles mesures protègent les données en IaaS ?",
        "a": "Clés gérées par le client (BYOK), chiffrement du stockage et points de terminaison réseau privés",
        "x": "En IaaS, vous possédez les couches données et système d'exploitation ; le fournisseur possède l'hyperviseur et en dessous.",
        "wrong": [
          "Le fournisseur gère tout, le client ne fait rien",
          "Uniquement des pare-feu, qui bloquent le mauvais trafic en bordure",
          "Un antivirus sur les VM, qui recherche les logiciels malveillants connus"
        ]
      },
      "93f195f3-8e74-4eed-bfea-528c2abbabcc": {
        "q": "Que font les outils de découverte et de classification des données ?",
        "a": "Ils analysent automatiquement les stockages pour trouver et étiqueter les données sensibles",
        "x": "Vous ne pouvez pas appliquer de règles de manipulation à des données que vous n'avez pas trouvées.",
        "wrong": [
          "Supprimer les vieux fichiers pour libérer de l'espace disque",
          "Compresser les bases de données pour économiser le stockage",
          "Surveiller le CPU pour que les serveurs tournent bien"
        ]
      },
      "04997909-f896-4d6b-9bdd-6c21b4d21b2c": {
        "q": "Un responsable des ventes veut envoyer par e-mail un tableur de dossiers clients à une agence marketing externe. Les données n'ont jamais été classées. Que doit faire le responsable sécurité EN PREMIER ?",
        "a": "Demander au propriétaire des données de classer les données et de décider si elles peuvent être partagées",
        "x": "La classification et la décision de partager appartiennent au propriétaire des données. Le chiffrement, le DLP et les étiquettes sont des mesures appliquées après cette décision, pas des substituts.",
        "wrong": [
          "Chiffrer le tableur avec un mot de passe robuste et laisser partir l'e-mail",
          "Bloquer l'e-mail jusqu'à ce que des règles DLP soient déployées dans toute l'entreprise",
          "Faire étiqueter le fichier Confidentiel par le dépositaire de la base de données et approuver le transfert"
        ]
      },
      "79ae54ee-09a1-4c20-a1e0-f38f25e39e02": {
        "q": "Des SSD loués qui contenaient des données de santé réglementées doivent être rendus à la société de location à la fin du contrat. Quelle approche d'assainissement est la PLUS appropriée ?",
        "a": "Les purger par effacement cryptographique et vérifier le résultat",
        "x": "Les supports qui quittent le contrôle de l'organisation exigent Purge, pas Clear (NIST SP 800-88). La démagnétisation ne fait rien à la mémoire flash, et le formatage ou la suppression de partitions laisse les données récupérables.",
        "wrong": [
          "Démagnétiser chaque disque avec un démagnétiseur puissant avant de le renvoyer",
          "Formater rapidement les disques et y réinstaller un système d'exploitation propre",
          "Supprimer chaque partition et écraser la table d'allocation des fichiers du disque"
        ]
      },
      "cb7a547d-7339-4b3f-8877-5648f827ae13": {
        "q": "Le calendrier de conservation supprime les e-mails de projet après trois ans. Le service juridique avertit d'un procès concernant un projet vieux de quatre ans dont les e-mails doivent être supprimés la semaine prochaine. Quelle est la MEILLEURE action ?",
        "a": "Placer les enregistrements pertinents, sauvegardes comprises, sous obligation de conservation légale",
        "x": "Une obligation de conservation légale prime sur le calendrier de conservation. Détruire des enregistrements pertinents une fois un litige raisonnablement anticipé peut être jugé comme une spoliation de preuves, et une obligation qui oublie les sauvegardes est incomplète.",
        "wrong": [
          "Suivre le calendrier de conservation approuvé, puisque la politique a été validée",
          "Supprimer les enregistrements maintenant, avant qu'une obligation soit formellement signifiée à l'entreprise",
          "Demander à chaque employé de garder les e-mails qu'il juge personnellement importants"
        ]
      },
      "2fb81825-071f-4964-9db2-46fc6c92aee6": {
        "q": "Un administrateur de base de données remarque qu'une table des salaires est lisible par chaque employé. Qui doit décider de l'accès correct à cette table ?",
        "a": "Le propriétaire des données, par exemple le directeur des RH responsable des données",
        "x": "Le propriétaire est responsable des données et décide qui peut y accéder. L'administrateur de base de données est un dépositaire qui met en œuvre cette décision ; le RSSI définit le programme de sécurité, pas l'accès à chaque ensemble de données.",
        "wrong": [
          "L'administrateur de base de données, qui gère la base au quotidien",
          "Le RSSI, responsable du programme de sécurité global",
          "L'équipe du centre d'assistance, qui traite les demandes d'accès de l'entreprise, dans de nombreux cas"
        ]
      },
      "d9ee78f3-1fea-4f66-b5f3-ef539db65c2c": {
        "q": "Une entreprise stocke les données personnelles de ses clients de l'UE dans un CRM cloud. Le fournisseur du CRM est victime d'une violation. Au titre du RGPD, qui reste responsable des finalités et de la base légale de ce traitement ?",
        "a": "L'entreprise, parce qu'elle est le responsable du traitement, à cette fin",
        "x": "Le responsable du traitement décide pourquoi et comment les données personnelles sont traitées et reste responsable devant les régulateurs. Le sous-traitant a ses propres obligations, comme avertir le responsable sans retard indu, mais un contrat ne peut pas transférer la responsabilité du responsable du traitement.",
        "wrong": [
          "Le fournisseur du CRM, parce que c'est lui qui détient physiquement les données",
          "Le fournisseur du CRM seul, parce que le contrat lui transfère toute la responsabilité",
          "Personne, parce que la violation a eu lieu hors des systèmes de l'entreprise"
        ]
      },
      "efc5890b-c0e5-4516-b6e2-76ef4bd6d1f5": {
        "q": "Les bases de données sont chiffrées au repos et chaque connexion utilise TLS, pourtant les analystes exportent couramment des résultats de requêtes sensibles sur leurs propres ordinateurs portables. Quelle mesure comble le MIEUX cette lacune ?",
        "a": "Un DLP sur les points de terminaison qui bloque la copie de données classées vers un stockage non géré",
        "x": "Le chiffrement au repos et en transit couvre déjà ces états. La lacune, ce sont les données en cours d'utilisation sur le poste, où s'appliquent le DLP de point de terminaison et les règles de manipulation.",
        "wrong": [
          "Des suites de chiffrement TLS plus fortes sur les liens entre clients et base de données",
          "Le chiffrement complet des disques des serveurs de base de données au centre de données",
          "Une conservation plus longue des journaux de requêtes de la base, gardés pour examen ultérieur"
        ]
      },
      "1e9aeb9f-c916-4414-8bc2-a8eb3d06bb2f": {
        "q": "Une petite entreprise adopte la base modérée du NIST SP 800-53. Plusieurs mesures ne s'appliquent qu'aux mainframes, qu'elle n'a pas. Que doit-elle faire de ces mesures ?",
        "a": "Les exclure du périmètre (scoping) et documenter pourquoi elles ne s'appliquent pas",
        "x": "Le cadrage retire les mesures qui ne s'appliquent pas à l'environnement ; l'adaptation ajuste le reste. Les deux doivent être justifiés par écrit pour que la base reste défendable devant les auditeurs.",
        "wrong": [
          "Mettre en œuvre chaque mesure quand même, pour que la base reste entièrement conforme",
          "Abandonner la base et écrire un ensemble de mesures sur mesure à partir de zéro",
          "Les marquer comme mises en œuvre, puisqu'il n'existe aucun mainframe qui pourrait y échouer"
        ]
      },
      "900c28c3-24ce-40b2-a687-aadaeac9bc39": {
        "q": "Une entreprise de l'UE doit garder les données clients dans l'UE. Un fournisseur SaaS offre un hébergement uniquement dans l'UE, mais ses ingénieurs de support dans un autre pays peuvent voir les dossiers clients. Quelle est la préoccupation PRINCIPALE ?",
        "a": "L'accès à distance depuis l'étranger peut compter comme un transfert transfrontalier",
        "x": "Au titre du RGPD, rendre des données accessibles depuis un pays tiers est un transfert même quand les serveurs restent dans l'UE ; il faut donc un mécanisme de transfert licite et des garanties.",
        "wrong": [
          "La latence réseau pour les utilisateurs de l'UE quand les ingénieurs se connectent pour dépanner",
          "Les ingénieurs à l'étranger ne sont peut-être pas formés aux dernières fonctions du produit",
          "Le centre de données de l'UE coûte peut-être plus cher que les autres régions du fournisseur"
        ]
      },
      "816f5e71-f8f0-4c15-be69-486038334a03": {
        "q": "Des attaquants sont entrés par un serveur de test oublié que personne n'avait corrigé ni surveillé. Quelle mesure aurait le PLUS probablement empêché cela ?",
        "a": "Un inventaire des actifs avec un propriétaire responsable pour chaque actif",
        "x": "Vous ne pouvez pas corriger, surveiller ou retirer ce dont vous ignorez l'existence. L'inventaire et la propriété viennent avant toute autre mesure sur l'actif.",
        "wrong": [
          "Un pare-feu de nouvelle génération plus capable au périmètre du réseau",
          "Des tests d'intrusion plus fréquents de l'environnement de production",
          "Une politique de mots de passe plus forte pour tous les comptes utilisateurs de l'entreprise"
        ]
      },
      "f2e8d4d8-af8e-4ced-a2d7-0fb9fbef4f51": {
        "q": "Une équipe de recherche a besoin de données de patients qui ne puissent jamais être reliées à des individus, afin qu'elles échappent au droit de la protection des données. Quelle technique convient ?",
        "a": "Une anonymisation irréversible, avec évaluation du risque de réidentification",
        "x": "Les données pseudonymisées, chiffrées ou tokenisées peuvent être reliées à nouveau par quiconque détient la clé ou la table ; ce sont donc toujours des données personnelles. Seules les données correctement anonymisées sortent du champ du RGPD.",
        "wrong": [
          "La pseudonymisation, avec les clés de re-liaison stockées sur un serveur séparé",
          "Le chiffrement de l'ensemble de données, avec la clé détenue par le chercheur principal",
          "La tokenisation via le même coffre que l'entreprise utilise pour les numéros de carte"
        ]
      },
      "b4ea3d9c-9562-4c68-aff1-c754f40d3343": {
        "q": "Des rapports imprimés contenant des données confidentielles se retrouvent sans cesse dans le bac d'une imprimante partagée. Le personnel concerné dit qu'il ne réalisait pas que les rapports étaient sensibles. Quelle mesure traite la cause RACINE ?",
        "a": "Le marquage des sorties classées, soutenu par une formation du personnel à la manipulation",
        "x": "Le personnel ne savait pas que les données étaient sensibles ; la correction consiste donc à rendre la classification visible sur la sortie et à enseigner ce que chaque étiquette exige. Les mesures physiques ne traitent que le symptôme.",
        "wrong": [
          "Déplacer l'imprimante dans une pièce verrouillée où seuls les managers peuvent entrer",
          "Désactiver définitivement l'impression pour chaque utilisateur de l'organisation",
          "Faire déchiqueter par le personnel de ménage tout ce qui reste dans le bac chaque nuit"
        ]
      },
      "02472f63-dca4-41a9-b252-8347133c5700": {
        "q": "Une entreprise conserve toutes les données clients indéfiniment au cas où elles deviendraient utiles un jour. Quel risque cela augmente-t-il le PLUS ?",
        "a": "L'impact d'une violation et le coût de la découverte juridique",
        "x": "Les données conservées peuvent être volées et doivent être produites en litige. Ne conserver que ce que la loi et l'entreprise exigent limite les deux.",
        "wrong": [
          "La probabilité de perdre des données dans une catastrophe naturelle au site principal",
          "Le temps qu'il faut à l'équipe des opérations pour corriger les serveurs de base de données",
          "Le nombre d'appels au centre d'assistance pour des mots de passe clients oubliés"
        ]
      },
      "f2f5c7e0-73a1-40c8-9e3a-6c05180d9a3b": {
        "q": "Un propriétaire de données veut l'assurance que le fournisseur cloud lui-même ne peut pas lire les données stockées de l'entreprise. Quelle mesure la fournit le MIEUX ?",
        "a": "Le chiffrement avec des clés détenues par le client, gardées hors du contrôle du fournisseur",
        "x": "Si le fournisseur gère les clés, il peut déchiffrer les données. Détenir vous-même les clés (gestion externe des clés ou hold-your-own-key) est ce qui retire au fournisseur la capacité de les lire ; les rapports et contrats ne décrivent que l'intention.",
        "wrong": [
          "Le chiffrement au repos par défaut du fournisseur, activé pour chaque bucket",
          "Une clause de l'accord de service promettant que le personnel ne regardera jamais les données",
          "Un rapport SOC 2 Type II récent sur les contrôles de sécurité internes du fournisseur"
        ]
      },
      "1216597f-db8e-4783-90fb-5bec33a27973": {
        "q": "Des bandes de sauvegarde sont envoyées hors site par coursier chaque semaine. Quelle mesure protège le MIEUX leur confidentialité si une bande disparaît en transit ?",
        "a": "Chiffrer les sauvegardes, en gardant les clés séparées des bandes",
        "x": "Un coursier cautionné, le suivi et les journaux de chaîne de possession rendent la perte moins probable et plus facile à tracer, mais seul le chiffrement protège le contenu une fois une bande perdue.",
        "wrong": [
          "Utiliser un service de coursier cautionné avec suivi en temps réel de chaque boîte",
          "Étiqueter clairement chaque bande comme Confidentielle avant qu'elle quitte le site",
          "Tenir un journal signé de chaîne de possession pour chaque bande expédiée"
        ]
      },
      "45746bf6-1676-417e-816b-38a5b8aa422e": {
        "q": "Un formulaire d'inscription collecte la date de naissance complète de chaque client, mais l'entreprise a seulement besoin de confirmer que le client a 18 ans ou plus. Quel est le MEILLEUR changement ?",
        "a": "Ne collecter qu'une confirmation que le client a 18 ans ou plus",
        "x": "Les données jamais collectées ne peuvent pas fuiter. La minimisation au point de collecte vaut mieux que la protection ultérieure d'un champ inutile.",
        "wrong": [
          "Chiffrer la colonne de date de naissance dans la base clients",
          "Hacher chaque date de naissance avant son écriture dans le stockage",
          "Masquer la date de naissance partout où elle apparaît dans l'interface"
        ]
      }
    }
  },
  "cissp-d3": {
    "title": "Domaine 3 : Architecture et ingénierie de sécurité (13 %)",
    "summary": "Modèles de sécurité, conception sécurisée, cryptographie et sécurité physique.",
    "cards": {
      "841222d9-e4e6-4fe8-88b7-dd56881d85ad": {
        "q": "Un générateur jamais chargé est quoi ?",
        "a": "Un constat, pas une mesure d’installation prouvée",
        "x": "Les mesures non testées ne sont pas fiables.",
        "wrong": ["Alimentation redondante prête pour toute panne", "Génération de secours avec capacité assurée", "Contrôle environnemental pour le centre de données"]
      },
      "242afe8e-d705-47a6-a00a-483b5cb94190": {
        "q": "Pourquoi les armoires de câblage exigent-elles le contrôle d’accès des salles serveurs ?",
        "a": "L’accès réseau là atteint partout ailleurs en pratique",
        "x": "Les points de distribution sont des mesures critiques.",
        "wrong": ["Les câbles sont coûteux et facilement endommagés", "Les armoires stockent fournitures de nettoyage", "Les visiteurs exigent une escorte dans les couloirs, avec la décision consignée pour revue"]
      },
      "2a7755d9-41f8-4129-b37b-c6c347b9ac9d": {
        "q": "Quel objectif Bell-LaPadula applique-t-il ?",
        "a": "La confidentialité : pas de lecture vers le haut, pas d'écriture vers le bas",
        "x": "Modèle de classification militaire.",
        "wrong": [
          "L'intégrité, garder les données exactes et complètement inchangées",
          "La disponibilité, garder les systèmes en service et accessibles",
          "La non-répudiation, prouver sans aucun doute qui a fait quoi"
        ]
      },
      "5f36cdaf-9a1d-43b6-8df9-415a0b8a7685": {
        "q": "Quel objectif Biba applique-t-il ?",
        "a": "L'intégrité : pas de lecture vers le bas, pas d'écriture vers le haut",
        "x": "L'inverse de Bell-LaPadula.",
        "wrong": [
          "La confidentialité, garder les secrets hors des yeux non autorisés",
          "La disponibilité, garder les données accessibles quand les utilisateurs en ont besoin",
          "La traçabilité, relier chaque action à une personne"
        ]
      },
      "c8c1495e-9700-497b-93d7-705563a36111": {
        "q": "Quel modèle empêche les conflits d'intérêts ?",
        "a": "Brewer-Nash (muraille de Chine)",
        "x": "L'accès change dynamiquement selon les accès antérieurs.",
        "wrong": [
          "Clark-Wilson, avec ses transactions bien formées",
          "Biba, avec ses niveaux et règles d'intégrité",
          "Take-Grant, avec ses droits take et grant"
        ]
      },
      "50dba04d-0be4-44ee-b239-b5cd240543c0": {
        "q": "Clark-Wilson applique l'intégrité au moyen de…",
        "a": "Transactions bien formées et séparation des tâches",
        "x": "Les utilisateurs n'accèdent aux données que via des programmes (le triplet d'accès).",
        "wrong": [
          "Niveaux d'habilitation, de Confidential à Top Secret",
          "Murailles de Chine entre équipes clientes concurrentes",
          "Pas de lecture vers le haut, la règle de confidentialité"
        ]
      },
      "13237321-fac3-4696-8bb7-4d0cd3037cdd": {
        "q": "Qu'est-ce qu'une base de calcul de confiance (TCB) ?",
        "a": "Matériel, micrologiciel et logiciels qui appliquent la politique",
        "x": "Le moniteur de référence contrôle tout accès et doit être inviolable.",
        "wrong": [
          "Un serveur de sauvegarde qui détient des copies pour la reprise, dans ce système",
          "Un fournisseur de confiance qui livre l'équipement",
          "Une chaîne de certificats qui prouve l'identité étape par étape, dans ce scénario"
        ]
      },
      "b4480308-245a-4659-aea2-d1207ba4eb78": {
        "q": "Que fournit un TPM ?",
        "a": "Une racine de confiance matérielle pour les clés et le démarrage",
        "x": "Utilisé par BitLocker pour sceller les clés de disque.",
        "wrong": [
          "Des CPU plus rapides pour chiffrer et hacher plus vite",
          "Le chiffrement réseau du trafic en transit partout",
          "Plus de RAM pour faire tourner plus de machines virtuelles à la fois"
        ]
      },
      "ce7ec608-de2f-45c8-89b9-88484958f308": {
        "q": "Qu'est-ce que les Critères communs (Common Criteria) ?",
        "a": "Un cadre international d'évaluation des produits de sécurité, notés EAL1-7",
        "x": "Les profils de protection définissent les exigences.",
        "wrong": [
          "Une norme cloud pour héberger des services en sécurité dans le monde entier",
          "Un algorithme cryptographique pour chiffrer les données au repos",
          "Une loi sur la vie privée que chaque entreprise doit respecter"
        ]
      },
      "c08c3803-f7f9-47a9-8557-b07a8a10b1b1": {
        "q": "Quelle extinction d'incendie convient le mieux aux centres de données ?",
        "a": "Agents propres (par ex. FM-200) ou extincteurs automatiques à préaction",
        "x": "La préaction ne remplit les tuyaux qu'après détection, ce qui réduit les dégâts d'eau accidentels.",
        "wrong": [
          "Extincteurs automatiques à tuyau humide, toujours pleins d'eau sous pression",
          "Le halon, l'ancien gaz désormais interdit pour ses dégâts à la couche d'ozone",
          "Des lances à eau, dirigées par les pompiers sur les flammes"
        ]
      },
      "2d1aee54-6873-4400-955c-29ad01385b1c": {
        "q": "Pourquoi le code cryptographique doit-il s'exécuter en temps constant, quelle que soit la valeur du secret ?",
        "a": "Pour arrêter les attaques par canal auxiliaire temporel — si le temps d'exécution varie avec le secret, un attaquant peut l'extraire de mesures de temps",
        "x": "Spectre et Meltdown exploitaient l'exécution spéculative des CPU.",
        "wrong": [
          "Pour arrêter l'hameçonnage, qui trompe les utilisateurs avec de faux e-mails",
          "Pour arrêter l'injection SQL — le code en temps constant empêche les requêtes de base de données de laisser fuiter des secrets par le temps que prend chaque requête, vers un attaquant qui observe les temps de réponse",
          "Pour arrêter la force brute, qui devine les mots de passe encore et encore"
        ]
      },
      "b1b8b9cb-01c6-44f2-82bc-e90675c69b12": {
        "q": "Principe de conception sécurisée : « échouer en sécurité » (fail securely) signifie…",
        "a": "En cas de défaillance, le système revient par défaut à un état sûr",
        "x": "Aussi : réglages sûrs par défaut, moindre privilège, confiance zéro, vie privée dès la conception.",
        "wrong": [
          "Échouer vite, planter dès la première erreur",
          "Échouer ouvert, laisser tout le monde passer directement la porte, dans cette configuration",
          "Ne jamais échouer, fonctionner parfaitement pour toujours sans faute"
        ]
      },
      "70911ed5-1f97-48b4-86da-e65a80328bc2": {
        "q": "Quel est le compromis longueur de clé/robustesse d'ECC par rapport à RSA ?",
        "a": "ECC offre une robustesse égale avec des clés beaucoup plus courtes",
        "x": "ECC 256 bits ≈ RSA 3072 bits.",
        "wrong": [
          "RSA est toujours plus robuste, quelle que soit la taille de clé, pour cette conception",
          "Mêmes tailles de clé pour exactement la même robustesse",
          "ECC exige des clés plus longues que RSA pour l'égaler"
        ]
      },
      "393127f2-3726-458b-b3bc-a60e37010797": {
        "q": "Qu'utilise une approche CPTED ?",
        "a": "La conception de l'environnement pour dissuader le crime : éclairage, lignes de vue et aménagement paysager",
        "x": "Crime Prevention Through Environmental Design.",
        "wrong": [
          "Des caméras seulement, qui surveillent chaque entrée toute la journée",
          "Des gardes seulement, qui patrouillent le terrain toute la nuit",
          "Le chiffrement, qui brouille les données pour que personne ne puisse les lire"
        ]
      }
    }
  },
  "cissp-d3b": {
    "title": "Domaine 3 : Architecture en profondeur (13 %)",
    "summary": "Cycle de vie cryptographique et HSM, modèles en profondeur, évaluation, systèmes industriels et conception physique.",
    "cards": {
      "cc870165-765c-42b0-b0f4-94c9c053bc04": {
        "q": "Les systèmes retirés laissent communément quel risque derrière ?",
        "a": "Données, comptes, règles et licences orphelins",
        "x": "Les orphelins sont trouvés par attaquants et auditeurs.",
        "wrong": ["Performance plus rapide pour les systèmes restants", "Inventaires plus propres et moins de constats", "Révocation automatique de tous les accès"]
      },
      "bce6eece-a581-49f2-87f4-2bd6d57f585f": {
        "q": "Le cycle de vie SI se termine par quelle étape ?",
        "a": "Retrait et élimination du système en pratique",
        "x": "Le cycle va des besoins à l’élimination.",
        "wrong": ["Vérification et validation de la construction, avec la décision consignée pour revue", "Transition vers les opérations et le support", "Conception d’architecture des composants"]
      },
      "80b637df-7b69-41c7-97fc-05712fcf7641": {
        "q": "Un site de secours partageant la plaine inondable principale est quoi ?",
        "a": "Pas un vrai site alternatif pour les sinistres",
        "x": "Une empreinte de sinistre partagée défait l’alternance.",
        "wrong": ["Un site tiède avec reprise rapide prête, avec la décision consignée pour revue", "Un site froid attendant la livraison", "Un site miroir avec données synchrones"]
      },
      "78a8f299-4036-404b-bfff-3f8b451205e8": {
        "q": "CPTED dissuade l’intrusion avec quels outils de conception ?",
        "a": "Éclairage, lignes de vue, paysagement, territoire",
        "x": "La conception environnementale expose et dissuade les intrus.",
        "wrong": ["Pare-feu, proxys, filtres et passerelles", "Mots de passe, jetons, badges et biométrie, avec la décision consignée pour revue", "Sauvegardes, réplicas, grappes et bascule"]
      },
      "6d326af4-c73e-4049-84fc-dcdccebdec69": {
        "q": "Les attaques par canal auxiliaire fuient les secrets par quoi ?",
        "a": "Signaux de temps, puissance ou comportement du cache",
        "x": "Les fuites d’implémentation contournent des mathématiques fortes.",
        "wrong": ["Motifs de fréquence dans un texte chiffré faible", "Hachages volés réutilisés pour l’authentification, avec la décision consignée pour revue", "Tickets abusés dans les environnements Kerberos"]
      },
      "000f2e1e-0972-462b-b510-a7034a482d73": {
        "q": "Attaque à texte clair choisi signifie que l’attaquant peut faire quoi ?",
        "a": "Soumettre des messages choisis et lire les chiffrés",
        "x": "Des entrées contrôlées sondent le chiffrement.",
        "wrong": ["Lire seulement la sortie chiffrée interceptée, avec la décision consignée pour revue", "Mesurer le temps pendant le fonctionnement", "Perturber le matériel pour fuiter la clé"]
      },
      "b43b3a26-be05-4a8b-a699-b0dd1aaf27ae": {
        "q": "CRL et OCSP servent quel but PKI ?",
        "a": "Révoquer la confiance des certificats compromis",
        "x": "La révocation retire la confiance avant expiration.",
        "wrong": ["Émettre des certificats aux nouveaux demandeurs, avec la décision consignée pour revue", "Chiffrer le trafic entre deux serveurs", "Stocker les clés privées des propriétaires"]
      },
      "2398d838-60cc-4937-8ed4-d95b64dab0d4": {
        "q": "Diffie-Hellman fournit quel service de sécurité ?",
        "a": "Accord de secret partagé sur canal non fiable en pratique",
        "x": "Il convient des clés ; l’authentification doit s’ajouter.",
        "wrong": ["Chiffrement en volume de grandes quantités de données, avec la décision consignée pour revue", "Signatures numériques prouvant l’origine du message", "Hachage prouvant seulement l’intégrité des données"]
      },
      "554d066c-48a5-44dc-89a4-f8aa57cc98b9": {
        "q": "Les données doivent rester au pays et revenir en quatre heures. Quelles mesures tracent ?",
        "a": "Épinglage régional, garde des clés, restauration testée",
        "x": "Chaque mesure répond à une exigence énoncée.",
        "wrong": ["Outillage à la mode avec réplication mondiale", "Mots de passe plus longs et sensibilisation annuelle, avec la décision consignée pour revue", "Pare-feu plus gros et commutation réseau plus rapide"]
      },
      "35c8e402-aa35-4b46-9446-0d9bce9696f4": {
        "q": "Le choix des mesures devrait partir de quoi ?",
        "a": "Exigences de sécurité du système et modèle de menace",
        "x": "Tracez exigences vers mesures, puis testez-les.",
        "wrong": ["Lots fournisseurs et échéances de remise", "Ensembles de mesures pairs copiés sans revue", "Fonctions d’outils listées dans le matériel commercial"]
      },
      "4828e07f-163c-4a0b-9e9e-0214dbb27756": {
        "a": "Garde HSM/KMS, séparée des données",
        "q": "Une plateforme de paiement stocke sa clé maîtresse dans la même base de données que les données de carte chiffrées, protégée seulement par un mot de passe d'application. Quelle est la MEILLEURE correction ?",
        "wrong": [
          "Utiliser un mot de passe d'application plus long et le changer chaque mois",
          "Chiffrer la base deux fois avec la même clé",
          "Cacher la table des clés derrière un autre nom de schéma"
        ],
        "x": "Clés et données ensemble annulent le chiffrement ; la garde matérielle et le contrôle partagé sont la réponse managériale."
      },
      "5493dee1-079c-4a2d-9a00-af05d1faff5b": {
        "a": "Double contrôle et connaissance partagée",
        "q": "Pendant une cérémonie de clé, un administrateur génère, sauvegarde et stocke seul la clé racine pour gagner du temps. Quel principe est violé ?",
        "wrong": [
          "Moindre privilège pour les comptes de service des applications",
          "Défense en profondeur entre les couches réseau",
          "Échouer en sécurité en cas d'erreur système"
        ],
        "x": "Les cérémonies existent pour que la compromission ou la contrainte d'une seule personne ne puisse pas livrer la clé."
      },
      "b28af46e-5a72-4c4a-9d97-6c4bcb607003": {
        "a": "Le rejeter : utiliser des algorithmes standard, éprouvés publiquement",
        "q": "Un fournisseur propose un chiffrement propriétaire plus rapide qu'AES mais jamais analysé publiquement. Meilleure décision ?",
        "wrong": [
          "L'accepter si le fournisseur signe un accord de confidentialité",
          "L'accepter pour les données internes seulement",
          "L'accepter avec une clé plus longue"
        ],
        "x": "Kerckhoffs : la sécurité repose sur la clé, pas sur une conception secrète ; une cryptographie non examinée n'est pas prouvée."
      },
      "d1c27f80-42f4-4bb9-9cc7-a1f00e6da9b7": {
        "a": "Agilité cryptographique et migration post-quantique",
        "q": "La collecte « récolter maintenant, déchiffrer plus tard » préoccupe pour des archives devant rester secrètes 25 ans. Que doit inclure la planification ?",
        "wrong": [
          "Des mots de passe plus longs sur les comptes d'archive",
          "Supprimer les archives après un an, quelle que soit la loi",
          "Passer d'AES à DES pour la vitesse"
        ],
        "x": "Des données capturées aujourd'hui pourront être déchiffrées plus tard ; les longues durées de secret imposent une migration précoce."
      },
      "76fe61d8-18e7-425a-a620-e66001abac84": {
        "a": "Cellule segmentée, diode de données, liste d'autorisation",
        "q": "Un contrôleur ICS ne peut pas être corrigé et utilise un protocole non authentifié. Quelle architecture compense le mieux ?",
        "wrong": [
          "Le mettre sur le LAN d'entreprise derrière un antivirus",
          "Donner aux opérateurs des mots de passe d'administrateur partagés",
          "Activer l'accès distant depuis Internet pour le support du fournisseur"
        ],
        "x": "Mesures compensatoires OT : segmentation et flux à sens unique quand les équipements ne peuvent pas être durcis."
      },
      "a194b650-b595-4ae5-b652-86bf4c04a284": {
        "a": "Les zones sensibles appartiennent au cœur protégé",
        "q": "La conception d'un bâtiment place le centre de données au rez-de-chaussée, à côté d'un hall public aux murs de verre. Principal défaut ?",
        "wrong": [
          "Trop de lumière naturelle pour les serveurs",
          "Le personnel du hall pourrait entendre le bruit des ventilateurs",
          "Le verre coûte cher à nettoyer"
        ],
        "x": "La CPTED et la sécurité physique en couches placent les joyaux de la couronne au cœur, pas au périmètre."
      },
      "fcd2e459-ab4a-46e5-a2d5-c6c8d8f29f80": {
        "a": "Plus d'assurance d'évaluation, pas des fonctions plus solides",
        "q": "Produit Critères communs EAL4 contre produit EAL2 : que prouve réellement un EAL plus élevé ?",
        "wrong": [
          "EAL4 chiffre quatre fois plus fort",
          "EAL4 est automatiquement approuvé pour tous les gouvernements, dans ce réseau",
          "Les produits EAL2 sont toujours non sécurisés"
        ],
        "x": "L'EAL mesure la profondeur d'assurance de l'évaluation, pas la solidité des fonctions."
      },
      "2edfdb02-758c-4b3b-a4e3-8a6604df6c60": {
        "a": "Échouer en sécurité vers un état par défaut sûr",
        "q": "Un système s'ouvre en cas de défaillance quand son serveur de licences est injoignable, accordant les droits d'administrateur à tout le monde. Quel principe de conception est brisé ?",
        "wrong": [
          "Économie de mécanisme",
          "Médiation complète",
          "Conception ouverte"
        ],
        "x": "L'ouverture en cas de défaillance transforme une panne en élévation de privilèges."
      },
      "1cfc65a8-7430-43a4-b869-bf4722299434": {
        "a": "Assez petit pour être vérifié / analysé",
        "q": "Les propriétés du moniteur de référence sont : inviolable, toujours invoqué, et…",
        "wrong": [
          "Assez rapide pour le trafic en temps réel",
          "Écrit dans un langage sûr en mémoire, en pratique",
          "Sauvegardé chaque nuit sur bande"
        ],
        "x": "Les trois propriétés classiques ; un moniteur énorme ne peut pas être fiable."
      },
      "57f958ef-d7b6-4838-9461-b7c6bc8f11ff": {
        "a": "Coffre de clés de la plateforme, lié à la biométrie, jetons de courte durée",
        "q": "Une application mobile stocke les jetons de session en clair sur l'appareil. Meilleure correction d'architecture ?",
        "wrong": [
          "Obscurcir le jeton en base64",
          "Cacher le fichier dans un dossier de cache",
          "Rendre les jetons plus longs et permanents"
        ],
        "x": "Le stockage adossé au matériel et les courtes durées de vie limitent l'impact d'un vol."
      },
      "ee1172ae-e952-47bf-8822-875f05390c3c": {
        "a": "BLP ne couvre que la confidentialité, pas l'intégrité",
        "q": "Bell-LaPadula est choisi pour un système classifié, mais les utilisateurs peuvent encore corrompre les données à leur propre niveau. Pourquoi ?",
        "wrong": [
          "BLP a été configuré avec trop de niveaux",
          "Les utilisateurs ont besoin d'habilitations plus élevées",
          "Le moniteur de référence est trop petit"
        ],
        "x": "Les modèles résolvent une propriété ; les systèmes réels les combinent."
      },
      "9104588f-9624-4e32-a53a-d96a255cc91f": {
        "a": "Gardez votre propre clé (HYOK) dans un HSM du client",
        "q": "Une charge de travail cloud a besoin de clés auxquelles le fournisseur ne peut pas accéder. Quelle option convient le mieux ?",
        "wrong": [
          "Clés gérées par le fournisseur avec un mot de passe solide",
          "Chiffrer les clés avec d'autres clés du fournisseur, dans ce modèle",
          "Stocker les clés dans le stockage d'objets"
        ],
        "x": "HYOK garde la garde hors du fournisseur ; BYOK seul peut encore laisser le fournisseur utiliser les clés."
      },
      "5afa4b2e-37a6-4a41-a2fa-d9fb0e82c6cf": {
        "a": "Implémentation à temps constant et masquée, réévaluée",
        "q": "Une fuite par canal auxiliaire est trouvée dans une implémentation de carte à puce. Meilleure réponse ?",
        "wrong": [
          "Augmenter seulement la longueur de la clé",
          "Changer la politique de code PIN de la carte",
          "Mettre un pare-feu devant le lecteur de carte"
        ],
        "x": "Les canaux auxiliaires attaquent l'implémentation, pas les mathématiques."
      },
      "3859f639-6507-4700-aa50-22bbe9e75572": {
        "a": "Risque de déclenchement accidentel ; utiliser préaction/agent propre",
        "q": "Un centre de données utilise des gicleurs à eau directement au-dessus des baies, sans étape de préaction. Risque ?",
        "wrong": [
          "L'eau améliore l'efficacité du refroidissement",
          "Les gicleurs attirent les attaquants",
          "L'humidité aide les disques durs"
        ],
        "x": "La sécurité des personnes d'abord, mais la conception ne doit pas faire de l'extinction la panne."
      },
      "9d31bc4c-3479-41e2-ac5f-466cf6893fd5": {
        "a": "Être réévaluée à chaque requête, avec l'appareil et le contexte",
        "q": "Architecture de confiance zéro : un utilisateur s'est authentifié ce matin depuis le bureau. La requête de l'après-midi vers une application sensible devrait…",
        "wrong": [
          "Être autorisée toute la journée sur la connexion du matin",
          "Exiger seulement un mot de passe plus long",
          "Être autorisée parce que le réseau du bureau est fiable"
        ],
        "x": "Confiance zéro : ne jamais faire confiance selon l'emplacement ou une authentification antérieure seule."
      },
      "8ea578b0-e814-485c-8772-4899dd326ebc": {
        "a": "Segmenter, surveiller et corriger les exigences d'achat",
        "q": "Un dispositif médical embarqué a des identifiants codés en dur et une durée de vie de 10 ans. Priorité managériale ?",
        "wrong": [
          "Publier les identifiants pour que le personnel puisse le gérer",
          "Le connecter directement à Internet pour les mises à jour",
          "L'ignorer parce que ce n'est pas un ordinateur"
        ],
        "x": "Vous ne pouvez pas corriger votre chemin de sortie ; isolez maintenant, corrigez les règles d'achat ensuite."
      },
      "607dd586-d16b-46ff-b89f-d6a09a240a4b": {
        "a": "Vérifier, resceller ou enquêter",
        "q": "Le démarrage mesuré du TPM signale un hachage de micrologiciel modifié après une mise à jour. Traitement correct ?",
        "wrong": [
          "Désactiver le TPM définitivement",
          "Ignorer tous les changements de hachage",
          "Réinstaller le système d'exploitation à chaque démarrage"
        ],
        "x": "L'attestation détecte le changement ; un changement autorisé est re-référencé, un changement inexpliqué est un incident."
      },
      "5021169f-8aca-41f5-bbe7-e02fcca80300": {
        "a": "Le rejeter — médiation complète, aucun chemin de contournement",
        "q": "Une revue de conception trouve qu'un composant peut contourner le contrôle d'accès pour la performance. Verdict ?",
        "wrong": [
          "L'accepter si le contournement est documenté",
          "L'accepter pour les utilisateurs internes seulement",
          "L'accepter si la journalisation est activée"
        ],
        "x": "Les exceptions de performance deviennent le chemin d'attaque."
      },
      "1ffa3fb5-cb85-4563-9c1a-7412613ae70a": {
        "a": "Traiter comme une compromission : rotation et réenveloppement immédiats",
        "q": "La rotation d'une clé est en retard et un administrateur partant a pu voir la clé. Première action ?",
        "wrong": [
          "Attendre la date de rotation annuelle",
          "Changer seulement le mot de passe de l'administrateur",
          "Ajouter de la surveillance et garder la clé"
        ],
        "x": "Une exposition soupçonnée met fin à la vie de la clé, quel que soit le calendrier."
      },
      "51979844-2d3b-4a74-b3a8-2ae1b8d1d0f3": {
        "a": "Une empreinte de sinistre partagée annule la survivabilité",
        "q": "Choisir un site de secours juste à côté du site principal échoue principalement à quel objectif ?",
        "wrong": [
          "Une latence plus faible pour la réplication",
          "Un personnel moins cher",
          "Un stationnement partagé"
        ],
        "x": "La distance doit séparer inondation, incendie, alimentation et événements régionaux."
      }
    }
  },
  "cissp-d4": {
    "title": "Domaine 4 : Sécurité des communications et des réseaux (13 %)",
    "summary": "Architecture réseau sécurisée, protocoles et canaux.",
    "cards": {
      "dcd303b3-4d29-4768-a032-aeb884312209": {
        "q": "À quelle couche OSI IPsec fonctionne-t-il ?",
        "a": "Couche 3 (réseau)",
        "x": "TLS est habituellement placé aux couches 4 à 6 selon le modèle utilisé.",
        "wrong": [
          "Couche 2, la couche liaison de données",
          "Couche 4, la couche transport",
          "Couche 7, la couche application"
        ]
      },
      "646ef448-1710-479e-a8ef-9d6c81a91fb9": {
        "q": "IPsec AH ou ESP ?",
        "a": "AH = intégrité et authentification seulement ; ESP ajoute aussi la confidentialité",
        "x": "ESP est ce que la plupart des VPN utilisent.",
        "wrong": [
          "AH et ESP font exactement le même travail",
          "AH chiffre tout le paquet pour un secret total",
          "ESP n'a aucune intégrité, le chiffrement est tout ce qu'il fait"
        ]
      },
      "62b824c8-62f6-4d53-9ca1-9756c643aa02": {
        "q": "Deux bureaux de succursale relient leurs passerelles par Internet. Quel mode IPsec utilisent-ils, et pourquoi pas le mode transport ?",
        "a": "Le mode tunnel — il chiffre tout le paquet, en-têtes compris, entre passerelles ; le mode transport ne protège que la charge utile et est destiné aux hôtes terminaux",
        "x": "Les VPN site à site utilisent le mode tunnel.",
        "wrong": [
          "Le mode transport — il chiffre tout le paquet entre les deux passerelles, en-têtes compris, donc c'est le bon choix pour les liens site à site",
          "Le mode tunnel — il ne chiffre que les en-têtes, laissant la charge utile en clair",
          "Les modes transport et tunnel sont identiques, donc l'un ou l'autre fonctionne"
        ]
      },
      "47820687-d487-4b17-a53d-499fcfad20f5": {
        "q": "Une conception confiance zéro isole chaque charge de travail avec sa propre politique, de sorte que compromettre un serveur n'ouvre rien d'autre. Comment cela s'appelle-t-il ?",
        "a": "La micro-segmentation — des politiques fines qui isolent les charges de travail individuelles",
        "x": "Un élément de base de la confiance zéro, qui limite le mouvement latéral.",
        "wrong": [
          "Les VLAN seulement — séparer le trafic par port de commutateur, ce qui isole chaque charge avec sa propre politique exactement comme la micro-segmentation",
          "Un grand réseau plat, où tout peut joindre tout",
          "Une DMZ, une zone tampon pour les serveurs publics"
        ]
      },
      "0daab239-1a23-4c51-b9c7-f932a76803f5": {
        "q": "Qu'exige EAP-TLS ?",
        "a": "Des certificats sur le client et sur le serveur",
        "x": "La méthode 802.1X courante la plus robuste. PEAP n'exige qu'un certificat serveur.",
        "wrong": [
          "Un mot de passe partagé seulement, un mot de passe pour tous les utilisateurs",
          "Aucun certificat, juste des noms d'utilisateur et des mots de passe",
          "Un certificat serveur seulement, le client n'a besoin de rien"
        ]
      },
      "d6c9842d-c4c6-4f0e-be80-0c8c60c70918": {
        "q": "Qu'est-ce que le réseau convergent (par ex. FCoE, iSCSI, VoIP) ?",
        "a": "Stockage, voix et autre trafic sur IP/Ethernet",
        "x": "Pratique, mais élargit la surface d'attaque de ces services.",
        "wrong": [
          "Utiliser deux FAI pour que l'un puisse prendre le relais de l'autre",
          "Fusionner les VLAN en un grand domaine de diffusion",
          "Un maillage sans fil, des points d'accès qui se relaient les uns les autres"
        ]
      },
      "fbc0bc7c-c528-41f2-825f-eaccf7bc98a1": {
        "q": "Quel est l'avantage de sécurité d'un CDN ?",
        "a": "Il absorbe les DDoS et protège les serveurs d'origine",
        "x": "Souvent combiné avec un WAF en bordure.",
        "wrong": [
          "Il chiffre les bases de données stockées sur les serveurs",
          "Il remplace l'IAM pour toutes les connexions utilisateurs",
          "Il empêche les e-mails d'hameçonnage d'atteindre la boîte de réception"
        ]
      },
      "df6f041f-5505-480d-af05-a0209742c417": {
        "q": "Quel protocole sécurise les réponses DNS avec des signatures ?",
        "a": "DNSSEC",
        "x": "Il fournit intégrité et authenticité, pas confidentialité. DoH/DoT ajoutent le chiffrement.",
        "wrong": [
          "DoH",
          "SPF",
          "LDAPS"
        ]
      },
      "08b57fde-6be6-4820-ba6f-891478e167f2": {
        "q": "Quel est le rôle d'un hôte bastion/de rebond ?",
        "a": "Un point d'entrée unique, durci et surveillé",
        "x": "De plus en plus remplacé par des courtiers ZTNA.",
        "wrong": [
          "Un répartiteur de charge qui distribue le trafic entre serveurs",
          "Un serveur DNS qui résout les noms en adresses",
          "Un hôte de secours en attente de bascule"
        ]
      },
      "138b9303-1aaa-4346-a299-1662a08a6bf9": {
        "q": "Que limite principalement la segmentation du réseau ?",
        "a": "Le rayon d'impact et le mouvement latéral",
        "x": "Aussi une technique de réduction du périmètre PCI DSS.",
        "wrong": [
          "La bande passante, la quantité de données que portent les liens",
          "La latence, le temps que prennent les paquets pour arriver",
          "Les coûts de licence de l'équipement réseau"
        ]
      },
      "84c078e6-09cd-46e8-ae14-cb2958d4f707": {
        "q": "Que remplace le ZTNA ?",
        "a": "L'accès VPN large cède la place à un accès par application, conscient de l'identité",
        "x": "Zero Trust Network Access ; les utilisateurs n'arrivent jamais « sur le réseau ».",
        "wrong": [
          "Les pare-feu entièrement, en retirant d'un coup tout contrôle réseau",
          "Le MFA, le facteur supplémentaire vérifié à la connexion",
          "Le DNS, le service qui résout les noms en adresses"
        ]
      },
      "5d0d98d3-0b4e-414c-83dd-c166f1c00467": {
        "q": "Quel est un risque clé des appareils IoT sur les réseaux d'entreprise ?",
        "a": "Des appareils faibles, rarement corrigés, qui deviennent des points de pivot",
        "x": "Mettez-les sur des segments isolés avec une sortie stricte.",
        "wrong": [
          "Ils consomment trop d'électricité pour le bâtiment",
          "Ils sont trop rapides pour les commutateurs réseau",
          "Ils ont besoin d'adresses IPv6 pour communiquer"
        ]
      }
    }
  },
  "cissp-d4b": {
    "cards": {
      "1086286a-95e0-4bd5-85b9-7002bbc2c846": {
        "a": "Les clients ne validaient pas le certificat du serveur d'authentification",
        "q": "Le personnel se connecte à un point d'accès jumeau maléfique portant le SSID de l'entreprise ; le vrai réseau utilise WPA3-Enterprise. Pourquoi le jumeau a-t-il fonctionné ?",
        "wrong": [
          "WPA3 est cassé, donc tout point d'accès peut usurper le vrai réseau",
          "Le SSID était diffusé, ce qui permet aux attaquants de copier le nom du réseau",
          "Le personnel utilisait des mots de passe faibles que le jumeau pouvait deviner"
        ],
        "x": "La sécurité sans-fil d'entreprise dépend de clients qui vérifient auprès de qui ils s'authentifient. Sans validation de certificat, un jumeau convaincant collecte les identifiants."
      },
      "13e4949b-6bdb-4dc3-8bba-d2fdb9f25932": {
        "a": "DNS en sortie incontrôlé, et tunnelisation possible pour exfiltration",
        "q": "Les terminaux utilisent des résolveurs DNS-over-HTTPS externes aléatoires, et un hôte envoie de longues requêtes TXT encodées. Deux problèmes sont visibles ; nommez-les.",
        "wrong": [
          "Une résolution de noms lente, et un type d'enregistrement mal configuré sur un hôte",
          "L'expiration de certificats sur les résolveurs, et des réponses DNS surdimensionnées",
          "Des problèmes de transition IPv6, et un hôte qui préfère la mauvaise famille d'adresses"
        ],
        "x": "Le DNS est un canal, pas seulement une recherche. Résolveurs approuvés, contrôle en sortie et surveillance des requêtes l'empêchent de devenir une route de sortie non inspectée."
      },
      "1db340b3-3f06-4ab1-8956-3b7abc13dc04": {
        "a": "WPA3-Enterprise avec certificats 802.1X par utilisateur, révoqués au départ",
        "q": "Chaque site partage une clé prépartagée WPA2, et un employé partant la connaît. Quelle conception supprime ce problème récurrent ?",
        "wrong": [
          "Faire tourner la clé partagée chaque mois et l'envoyer par courriel à tout le personnel actuel",
          "Cacher le SSID pour que les anciens employés ne trouvent pas le réseau",
          "Filtrer par adresse MAC, qu'un employé partant ne peut ni copier ni usurper, pour ce service"
        ],
        "x": "Une clé partagée fait de chaque départ une rotation à l'échelle du réseau qui a rarement lieu. Des identifiants par utilisateur transforment le départ en une seule révocation."
      },
      "429a005c-5763-4620-baee-7a2759a19c27": {
        "a": "Accès limité dans le temps, par système, MFA, approbation, journalisation",
        "q": "Un fournisseur détient un VPN permanent vers le réseau de production pour un soutien occasionnel. Par quoi le remplacer ?",
        "wrong": [
          "Un mot de passe beaucoup plus fort sur le compte fournisseur, tourné tous les quatre-vingt-dix jours",
          "Une promesse écrite du fournisseur de ne se connecter que lorsque nécessaire",
          "Déplacer le VPN vers un port moins connu pour que les scanneurs ne le trouvent pas"
        ],
        "x": "La connectivité des tiers est un privilège permanent pour le personnel d'autrui. Accordez-la par incident, par système, et surveillez-la."
      },
      "492d0505-547a-43f6-b2fc-9ca5153b7800": {
        "a": "L'indépendance : config et processus partagés sont un destin partagé",
        "q": "Deux pare-feu en haute disponibilité ont tous deux reçu la même poussée de règles défectueuse et sont tombés ensemble. Qu'est-ce que la redondance n'a pas fourni ?",
        "wrong": [
          "La bande passante : deux pare-feu auraient dû absorber la poussée défectueuse",
          "Le chiffrement : la poussée aurait dû être chiffrée entre la paire",
          "La journalisation : des journaux d'audit plus complets auraient empêché la panne"
        ],
        "x": "La redondance ne supprime les points de défaillance uniques que lorsque les défaillances sont indépendantes. Changements échelonnés, validation de config et chemins divers comptent autant que la seconde boîte."
      },
      "587d4432-8dfe-473c-9359-3cc9663ff406": {
        "a": "Flux de données, conservation, accès et consentement pour enregistrements",
        "q": "Un outil de collaboration enregistrera et transcrira chaque réunion, en stockant les transcriptions chez le fournisseur. Que faut-il régler avant le déploiement ?",
        "wrong": [
          "La bande passante de transcription, pour que la qualité ne baisse pas aux heures de pointe",
          "Le libellé de l'avis d'enregistrement, assorti au modèle de marque de l'entreprise",
          "Les licences par siège pour chaque employé avant la première réunion enregistrée"
        ],
        "x": "Les canaux multimédias créent des enregistrements. Classification, conservation, utilisation par le fournisseur et avis aux participants sont des décisions de conception, pas des réglages à découvrir plus tard."
      },
      "6acb2346-e408-4f86-be50-4ad297e398ec": {
        "a": "Autorisation d'origine RPKI, plus surveillance des fausses annonces",
        "q": "Un autre réseau annonce votre espace d'adresses et le trafic de vos services coule vers l'imposteur. Quelles défenses correspondent à ce détournement ?",
        "wrong": [
          "La signature DNSSEC, pour que les résolveurs rejettent les fausses annonces de route de l'imposteur",
          "Les certificats TLS, qui empêchent le trafic d'être routé vers le mauvais réseau",
          "L'anycast seul, puisque l'annonce la plus proche gagne toujours le trafic"
        ],
        "x": "BGP fait confiance aux annonces. La validation cryptographique d'origine et la surveillance externe sont la façon de prévenir et d'attraper les détournements."
      },
      "70da1187-7b65-4843-9dd6-04954a563961": {
        "a": "Surveillance DHCP, inspection ARP dynamique et sécurité des ports",
        "q": "L'usurpation ARP sur le LAN du bureau permet à un poste d'intercepter le trafic de ses collègues. Quelles mesures de commutateur traitent la cause racine ?",
        "wrong": [
          "Des mots de passe de poste plus forts, pour que les sessions interceptées restent protégées",
          "Un commutateur plus rapide, pour que les réponses ARP légitimes gagnent la course",
          "Des adresses IP statiques pour tout le monde, attribuées et documentées à la main"
        ],
        "x": "ARP fait confiance à qui répond. Lier les adresses aux ports légitimes, appris par la surveillance DHCP, supprime l'occasion d'usurpation."
      },
      "737c0f0d-daaa-45db-ad36-6567fa99377c": {
        "a": "Le point d'inspection est aveugle : détecter là où le clair est visible",
        "q": "Le trafic applicatif fait passer TLS dans un tunnel IPsec site à site, et l'IDS entre les passerelles ne voit que du texte chiffré. Quel est le problème de conception ?",
        "wrong": [
          "Le double chiffrement double toujours la sécurité, donc un IDS aveugle ne compte pas",
          "Retirer TLS pour que le tunnel seul protège les données de bout en bout, dans ce déploiement",
          "Déplacer l'IDS hors du périmètre, là où le trafic Internet est visible"
        ],
        "x": "Les protocoles multicouches cachent le trafic interne aux mesures externes. Le chiffrement fait son travail ; l'architecture doit placer l'inspection sur un terminal ou un point où le protocole interne est légitimement visible."
      },
      "747fc0b6-47f2-4f60-a029-c9473099a926": {
        "a": "Trafic contourné non inspecté ni journalisé ; l'accepter ou le router",
        "q": "Le personnel distant utilise un VPN à tunnel partagé, si bien que le trafic SaaS et DNS contourne entièrement l'inspection de l'entreprise. Quel est l'énoncé honnête du risque ?",
        "wrong": [
          "Le tunnel partagé est sûr car le tunnel protège encore les applications internes",
          "Le risque n'est que la performance, le trafic contourné pouvant surcharger les liens domestiques",
          "L'inspection s'applique encore, car le client VPN surveille tout le trafic"
        ],
        "x": "Le tunnel partagé est une décision de risque, pas un gain de performance gratuit. Soit les mesures sur le terminal et la protection DNS couvrent le contournement, soit le trafic passe par le tunnel."
      },
      "7ce6a830-4389-4d20-8745-436a64fa1bcb": {
        "a": "Chiffrer signalisation et médias (TLS/SRTP) et authentifier les enregistrements",
        "q": "Les appels VoIP traversent le LAN en clair et le système téléphonique accepte des enregistrements SIP non authentifiés. Quelle paire de corrections compte le plus ?",
        "wrong": [
          "Prioriser la voix par QoS pour garder les appels clairs pendant les pics quotidiens de congestion",
          "Cacher le VLAN téléphonique des postes et se fier à cette séparation",
          "Enregistrer tous les appels centralement pour enquêter ensuite sur les abus"
        ],
        "x": "La voix est une donnée : écoutes, fraude téléphonique et détournement d'enregistrement suivent lorsque signalisation et médias sont sans protection. Segmenter les VLAN voix aide mais n'authentifie personne."
      },
      "98e7c801-767e-42e6-8120-97fd1354cb3b": {
        "a": "ZTNA par application avec contrôles de posture, pas une place sur le LAN",
        "q": "Un portable de prestataire sans agent de terminal a besoin d'une application interne pendant deux semaines. Quel accès correspond au risque ?",
        "wrong": [
          "Un VLAN avec les mêmes règles que le personnel, retiré à la fin du contrat",
          "Un accès VPN avec mot de passe fort, puisque deux semaines est une courte période",
          "Un compte d'hôte bastion partagé avec l'équipe qui supervise le travail"
        ],
        "x": "Le contrôle d'accès réseau décide l'admission ; le moindre privilège décide la portée. Un terminal non géré mérite une application, pas un réseau."
      },
      "a04804bd-2ee5-409e-88e9-c5b201eefc84": {
        "a": "Basculer vers un segment de remédiation restreint, jamais l'accès total",
        "q": "Lorsque le serveur RADIUS est injoignable, les ports 802.1X s'ouvrent sur tout le LAN pour ne pas interrompre le travail. Meilleure conception ?",
        "wrong": [
          "L'ouverture est correcte, car la disponibilité du LAN prime sur l'authentification",
          "Fermer avec zéro accès, y compris pour l'équipe qui répare le service",
          "Mettre en cache la dernière authentification réussie et s'y fier indéfiniment"
        ],
        "x": "L'ouverture en cas de panne transforme une coupure d'authentification en accès non authentifié. Un segment limité garde le travail de base possible sans accorder la confiance."
      },
      "ace09219-7412-4823-9a5a-911d4b46f609": {
        "a": "Comme transport non fiable : même tunnel, inspection et politique qu'Internet",
        "q": "Une agence utilise la 5G comme Internet de secours, et pendant la bascule le trafic contourne entièrement le pare-feu du siège. Comment traiter ce lien ?",
        "wrong": [
          "Comme réseau privé, car l'opérateur chiffre lui-même le lien radio",
          "Comme fiable pour le trafic SaaS, puisque l'opérateur est un fournisseur connu",
          "Comme exception : la disponibilité en bascule prime sur l'inspection"
        ],
        "x": "Le cellulaire est un transport, pas une zone de confiance. La bascule ne doit pas devenir silencieusement un contournement de politique."
      },
      "b8de8b4f-4bd7-437c-87fb-42ebf5fde85e": {
        "a": "Fibre pour la résilience, mais chiffrer quand même ; support n'est pas mesure",
        "q": "Un lien sensible traverse un conduit public. L'équipe propose la fibre au lieu du cuivre et aucun chiffrement, puisque la fibre est difficile à écouter. Verdict ?",
        "wrong": [
          "Accepter, puisque la fibre ne peut pas être écoutée sans rompre le lien",
          "Utiliser plutôt le cuivre, car les liens cuivre se surveillent plus facilement",
          "Accepter pour le trafic interne, qui n'a de toute façon pas besoin de confidentialité"
        ],
        "x": "La fibre résiste mieux que le cuivre aux écoutes et aux interférences, mais l'accès physique défait les hypothèses sur les supports. La confidentialité vient de la cryptographie, pas du type de câble."
      },
      "e49820c9-67ab-41a9-a08d-07c32bb47939": {
        "a": "Politique gérée centralement, tenant compte de l'identité, à chaque sortie",
        "q": "Les agences sortent directement vers le SaaS sous SD-WAN, mais chaque pare-feu d'agence a dérivé vers des règles différentes. Qu'est-ce qui rétablit le contrôle ?",
        "wrong": [
          "Tout ramener au siège, quel que soit le coût de latence pour le SaaS",
          "Laisser les agences garder leurs règles locales, le personnel local connaissant ses besoins",
          "Bloquer le SaaS en agence et exiger le centre de données pour chaque session"
        ],
        "x": "SD-WAN et SASE déplacent l'application à la bordure ; la politique doit suivre, de façon cohérente, faute de quoi la sortie directe devient cinquante périmètres différents."
      },
      "e8fcfdd6-bee5-468b-a93d-4abc78816448": {
        "a": "En amont : fournisseur ou nettoyage absorbe le volume avant le lien",
        "q": "Un DDoS volumétrique sature le lien Internet ; le pare-feu sur site est en santé mais injoignable. Où doit vivre l'atténuation ?",
        "wrong": [
          "Sur un pare-feu beaucoup plus gros, dimensionné pour inspecter localement tout le volume d'attaque",
          "Dans le DNS, en abaissant les TTL pour éloigner le trafic du lien",
          "Sur les serveurs, avec des limites de débit qui rejettent vite les requêtes en trop"
        ],
        "x": "Vous ne pouvez pas filtrer un trafic qui a déjà consommé votre bande passante. La défense volumétrique s'achète en amont ; la défense à la couche applicative peut vivre à la bordure."
      },
      "ea4bbe2a-1a34-47d8-878c-7c6d5e8c490b": {
        "a": "Segmenter par fonction avec politique appliquée ; la QoS n'est pas une mesure",
        "q": "Voix, stockage iSCSI et trafic utilisateurs partagent un LAN plat ; les étiquettes QoS priorisent les appels, mais tout poste peut atteindre la baie de stockage. Meilleure correction ?",
        "wrong": [
          "Ajouter davantage de classes QoS pour prioriser le stockage au-dessus du trafic des utilisateurs",
          "Cacher la baie de stockage en retirant son nom DNS de la zone interne",
          "Faire confiance au LAN car le trafic convergent reste dans le bâtiment"
        ],
        "x": "Les réseaux convergents mettent des services dissemblables sur un support partagé, si bien que l'isolation doit être réintroduite par conception. La priorisation gère la congestion, jamais l'autorisation."
      },
      "ec07a3ec-4c2e-48f3-bcdd-267a3f46bb72": {
        "a": "Le remplacer ou l'isoler maintenant ; bordure incorrigible, chemin d'intrusion",
        "q": "Le pare-feu de périmètre est en fin de vie : aucun correctif de sécurité depuis un an, mais il laisse encore passer le trafic. Réponse de gestion ?",
        "wrong": [
          "Le garder jusqu'à sa panne, puisque les règles ont été revues le trimestre dernier",
          "Ajouter la journalisation pour détecter l'exploitation des failles non corrigées",
          "Le placer derrière le nouveau pare-feu et le garder comme seconde couche"
        ],
        "x": "Le cycle de vie du matériel est une mesure de sécurité. Un équipement de bordure non corrigé aux failles connues est une invitation, aussi bien configuré soit-il."
      },
      "efe614d1-53ed-42fe-9626-546ba55a1c88": {
        "a": "Limiter l'origine à la sortie CDN seulement, avec récupération authentifiée",
        "q": "Des attaquants ont trouvé l'adresse du serveur d'origine derrière un CDN et l'attaquent désormais directement, en contournant le WAF. Qu'est-ce qui ferme la faille ?",
        "wrong": [
          "Déplacer l'origine vers une nouvelle adresse et garder cette adresse complètement secrète",
          "Ajouter un second CDN devant le premier pour absorber les attaques directes, dans ce processus",
          "Limiter le débit de l'origine pour ralentir les attaques directes"
        ],
        "x": "Un CDN ne protège que le trafic qui passe réellement par lui. L'origine doit refuser tous les autres."
      }
    },
    "summary": "Architecture et composants réseau sécurisés, canaux protégés, accès distant et tiers, et atténuation des attaques réseau.",
    "title": "Domaine 4 : Communication et réseaux en profondeur (13 %)"
  },
  "cissp-d5": {
    "title": "Domaine 5 : Gestion des identités et des accès (13 %)",
    "summary": "Identification, authentification, autorisation et cycle de vie.",
    "cards": {
      "d0b6fc96-dc0f-4193-b925-ba02c396daef": {
        "q": "Quel est l'ordre des étapes du contrôle d'accès ?",
        "a": "Identification, authentification, autorisation, traçabilité",
        "x": "Revendiquer une identité, la prouver, obtenir les permissions, être journalisé.",
        "wrong": [
          "L'autorisation d'abord, puis l'identification, puis l'authentification",
          "Authentification, identification, journalisation, dans cet ordre",
          "L'audit d'abord, avant que quiconque soit identifié"
        ]
      },
      "e527b0ef-bb95-41b1-b635-180f86ab9248": {
        "q": "L'erreur biométrique de type I est…",
        "a": "Un faux rejet (un utilisateur valide refusé)",
        "x": "Le type II est la fausse acceptation, l'échec de sécurité le plus grave.",
        "wrong": [
          "Une fausse acceptation, qui laisse entrer directement un imposteur",
          "L'erreur de croisement, où les deux taux se rencontrent",
          "Un échec d'enrôlement, impossible d'enregistrer un utilisateur"
        ]
      },
      "f1616684-34a1-4337-87f3-42734ff3a33a": {
        "q": "Qu'est-ce que le taux d'erreur de croisement (CER) ?",
        "a": "Le point où les taux de faux rejet et de fausse acceptation sont égaux",
        "x": "CER plus bas = système biométrique plus précis.",
        "wrong": [
          "Le taux d'erreur maximal que le système atteint en pratique",
          "Le temps d'enrôlement, la durée d'inscription d'un utilisateur",
          "Le débit, le nombre d'utilisateurs qui passent par heure"
        ]
      },
      "9f828fec-982e-4b02-85a6-67d04cfe67fa": {
        "q": "Quel est le tiers de confiance de Kerberos ?",
        "a": "Le KDC (Key Distribution Center)",
        "x": "Il comprend le service d'authentification et le service d'octroi de tickets.",
        "wrong": [
          "La CA, qui émet des certificats à tout le monde",
          "Le serveur RADIUS, qui vérifie les connexions réseau",
          "Le client, qui demande son propre ticket"
        ]
      },
      "ea98d4d4-2998-4ba0-ada1-06dd1e237de6": {
        "q": "Principale faiblesse de Kerberos ?",
        "a": "Le KDC est un point de défaillance unique",
        "x": "Un décalage d'horloge de plus de 5 minutes (par défaut) casse l'authentification.",
        "wrong": [
          "Il utilise des mots de passe en clair envoyés sur le réseau",
          "Il n'a pas de tickets, juste des noms d'utilisateur et des mots de passe",
          "Il ne peut pas utiliser le chiffrement AES"
        ]
      },
      "86b2b3ba-5e06-40c3-9d22-2bea66788ad0": {
        "q": "Qu'est-ce que l'identité fédérée ?",
        "a": "Faire confiance aux identités émises par l'IdP d'une autre organisation",
        "x": "SAML, OIDC et WS-Federation la mettent en œuvre.",
        "wrong": [
          "Un mot de passe partagé utilisé par tout le monde dans l'entreprise",
          "Un compte local créé sur ce système seulement",
          "Un VPN, qui fait passer le trafic en tunnel vers le bureau"
        ]
      },
      "267ae998-8f93-48ce-bb87-24f41e5b2633": {
        "q": "Qu'est-ce que l'accès juste-à-temps (JIT) ?",
        "a": "Des droits élevés uniquement quand c'est nécessaire, brièvement",
        "x": "Il élimine les privilèges permanents.",
        "wrong": [
          "Des connexions plus rapides, en sautant l'étape du mot de passe, dans les faits",
          "Des droits d'administrateur permanents, accordés le premier jour",
          "La création automatique de comptes pour chaque nouvel employé"
        ]
      },
      "1f7bdb05-809e-4cc0-889e-b862c51ebd1a": {
        "q": "Pourquoi effectuer des revues d'accès périodiques ?",
        "a": "Retirer l'accumulation de privilèges et les comptes orphelins",
        "x": "Les managers recertifient les accès de leur équipe.",
        "wrong": [
          "Pour réinitialiser les mots de passe, tous d'un coup chaque mois",
          "Pour se conformer aux règles et normes DNS",
          "Pour ajouter des utilisateurs le plus vite possible"
        ]
      },
      "3d6e0895-9584-4633-9c34-35b09feb0657": {
        "q": "Que conseille le NIST SP 800-63B sur les mots de passe ?",
        "a": "Privilégier la longueur, filtrer les listes divulguées, pas de rotation forcée",
        "x": "Ne changez les mots de passe que sur preuve de compromission.",
        "wrong": [
          "Forcer la rotation tous les 30 jours",
          "Exiger toujours des caractères spéciaux, dans tous les mots de passe",
          "8 caractères maximum, les mots de passe plus longs ne sont jamais permis"
        ]
      },
      "f1a2efb2-ec5a-421c-9a94-cef422ee221e": {
        "q": "Quel est le contrôle clé de la gestion des sessions ?",
        "a": "Délais d'expiration, jetons sécurisés et réauthentification pour les actions sensibles",
        "x": "Invalidez les sessions à la déconnexion et au changement de mot de passe.",
        "wrong": [
          "Des sessions plus longues qui n'expirent jamais",
          "Des sessions partagées utilisées par toute l'équipe, avec une seule connexion pour tous",
          "Des identifiants de session dans les URL, intégrés aux liens"
        ]
      },
      "4d3ad850-727e-4900-a5a3-9355c4bea057": {
        "q": "Qu'est-ce qu'une politique d'accès conditionnel / fondé sur le risque ?",
        "a": "Ajuster les exigences selon l'appareil, le lieu et le risque",
        "x": "Par ex. exiger le MFA depuis des appareils inconnus, bloquer les déplacements impossibles.",
        "wrong": [
          "Les mêmes règles pour tous les utilisateurs, quel que soit le contexte ou le risque",
          "Une vérification de mot de passe avec une politique de verrouillage fixe",
          "Bloquer tout accès à distance, pour chaque utilisateur"
        ]
      },
      "71a74866-0990-4d1f-8e54-227b0494ef96": {
        "q": "Un employé est passé de la Finance aux Ventes il y a six mois et peut toujours approuver des paiements dans le système financier. Quelle partie du cycle de vie des identités a échoué ?",
        "a": "Le processus de mobilité (mover), qui doit retirer les anciens droits lors d'un changement de rôle",
        "x": "Quand les gens changent de rôle, l'accès de l'ancien rôle doit être retiré, pas seulement le nouvel accès ajouté. Sans cela, l'accumulation de privilèges s'installe ; les revues d'accès périodiques sont le filet de sécurité qui l'attrape.",
        "wrong": [
          "Le processus de départ (leaver), qui gère le personnel qui quitte l'entreprise",
          "La vérification d'identité, qui vérifie l'identité d'une personne à l'embauche",
          "La politique de mots de passe, qui fixe la complexité des mots de passe utilisateurs"
        ]
      },
      "5473aeac-3701-49b5-b7d2-ffa5640fbc83": {
        "q": "Un administrateur système va être licencié pour faute. Quand son accès doit-il être retiré ?",
        "a": "Au moment où le licenciement est communiqué, ou juste avant",
        "x": "Un licenciement hostile est le moment le plus risqué : un initié privilégié qui vient d'être informé pourrait faire de sérieux dégâts. Coordonnez les RH et l'informatique pour que l'accès prenne fin dès le début de la conversation.",
        "wrong": [
          "À la fin du dernier jour de travail prévu de l'administrateur",
          "Une fois que les RH ont terminé toute la paperasse de sortie",
          "Dans la fenêtre standard de désactivation de 24 heures"
        ]
      },
      "5d4616c7-467b-4780-99ac-1710d258dfd9": {
        "q": "Les employés doivent se connecter à une nouvelle application SaaS avec leurs identifiants d'entreprise, et le fournisseur ne doit jamais stocker leurs mots de passe. Quelle est la MEILLEURE approche ?",
        "a": "Fédérer via SAML ou OIDC, avec l'IdP d'entreprise comme fournisseur d'identité",
        "x": "Avec la fédération, l'utilisateur s'authentifie auprès du fournisseur d'identité de l'entreprise, et l'application SaaS reçoit une assertion ou un jeton signé au lieu du mot de passe.",
        "wrong": [
          "Synchroniser les empreintes des mots de passe d'entreprise dans l'annuaire du fournisseur SaaS",
          "Créer des comptes SaaS locaux qui réutilisent le mot de passe d'entreprise de chaque employé",
          "Partager un seul compte de service via le coffre de mots de passe de l'entreprise"
        ]
      },
      "8201b24a-dedd-4030-b20a-f0dfbe88dc1b": {
        "q": "Une application SaaS accepte des assertions SAML du fournisseur d'identité d'un client. Que DOIT vérifier l'application avant de faire confiance à une assertion ?",
        "a": "La signature de l'IdP, l'audience et la fenêtre de temps",
        "x": "Une assertion non signée ou non vérifiée peut être forgée ou rejouée. Le fournisseur de service valide la signature par rapport au certificat de l'IdP, que l'assertion lui est destinée, et qu'elle est dans sa fenêtre de temps.",
        "wrong": [
          "Que le navigateur de l'utilisateur l'a envoyée via une connexion HTTPS",
          "Que le domaine de l'adresse e-mail de l'utilisateur correspond à celui de l'entreprise",
          "Que l'assertion est arrivée dans la seconde suivant la connexion"
        ]
      },
      "25ea836b-6ba9-4de5-bef1-f3884cb34495": {
        "q": "Des attaquants hameçonnent les codes MFA à usage unique des employés et les relaient en temps réel. Quel authentificateur résiste le MIEUX à cette attaque ?",
        "a": "Les clés de sécurité FIDO2 ou les clés d'accès (passkeys) liées au vrai site",
        "x": "Les authentificateurs FIDO2 signent un défi lié à l'origine du site authentique, donc un site d'hameçonnage sosie n'obtient rien qu'il puisse rejouer. Tout code qu'un utilisateur peut lire et taper peut être relayé.",
        "wrong": [
          "Des codes à usage unique par SMS envoyés au téléphone enregistré de chaque employé",
          "Des codes à six chiffres d'une application d'authentification temporelle (TOTP)",
          "Des liens de connexion à usage unique envoyés à l'adresse e-mail de l'employé"
        ]
      },
      "945940ff-0afa-4200-9972-313ce930b5b5": {
        "q": "Un hôpital veut que l'accès aux dossiers des patients dépende du rôle de l'utilisateur, du fait qu'il traite ce patient, de l'heure et du lieu de travail. Quel modèle de contrôle d'accès convient le MIEUX ?",
        "a": "Le contrôle d'accès fondé sur les attributs (ABAC)",
        "x": "L'ABAC évalue des politiques sur les attributs du sujet, de la ressource, de l'action et de l'environnement, ce qui est exactement cette combinaison. Les rôles statiques seuls ne peuvent pas exprimer « traiter ce patient maintenant ».",
        "wrong": [
          "Le contrôle d'accès discrétionnaire (DAC)",
          "Le contrôle d'accès fondé sur les rôles avec des rôles fixes",
          "Le contrôle d'accès obligatoire (MAC) avec étiquettes"
        ]
      },
      "950a7730-1986-4550-bd44-a56802564892": {
        "q": "Dans un système de défense, les utilisateurs ne peuvent changer les permissions de rien de ce qu'ils créent, et l'accès ne dépend que de leur habilitation et de l'étiquette de classification des données. Quel modèle est en usage ?",
        "a": "Le contrôle d'accès obligatoire (MAC)",
        "x": "Dans le MAC, le système applique l'accès en comparant les habilitations aux étiquettes, et les utilisateurs, même propriétaires, ne peuvent pas accorder l'accès eux-mêmes.",
        "wrong": [
          "Le contrôle d'accès discrétionnaire (DAC)",
          "Le contrôle d'accès fondé sur les règles sur un pare-feu",
          "Le contrôle d'accès fondé sur les attributs (ABAC)"
        ]
      },
      "81a9f3fb-9dd5-42d9-8bfd-c90fab2c249c": {
        "q": "Sur un partage de fichiers, le créateur de chaque fichier décide qui d'autre peut l'ouvrir. Quel est le risque PRINCIPAL de cet arrangement ?",
        "a": "Les propriétaires peuvent trop partager sans supervision centrale",
        "x": "C'est le contrôle d'accès discrétionnaire. Il est flexible, mais l'accès se répand à la discrétion de chaque propriétaire, et un logiciel malveillant exécuté comme l'utilisateur hérite du même pouvoir.",
        "wrong": [
          "Les utilisateurs ne peuvent pas partager de fichiers avec les collègues qui en ont besoin",
          "Chaque décision d'accès doit être approuvée par une équipe centrale",
          "Les étiquettes de fichiers doivent être attribuées par un administrateur de sécurité"
        ]
      },
      "ecf91130-f110-4011-b7ec-9f84f65bc0d6": {
        "q": "Six administrateurs partagent un mot de passe root pour les serveurs de production. Quelle est la MEILLEURE amélioration ?",
        "a": "La gestion des accès privilégiés (PAM) avec des comptes nominatifs individuels",
        "x": "Un identifiant partagé détruit la traçabilité : personne ne peut dire quel administrateur a fait quoi. Le PAM donne à chaque personne son propre accès, avec retrait, rotation et sessions enregistrées.",
        "wrong": [
          "Faire tourner le mot de passe root partagé chaque mois et le dire à tout le monde",
          "Écrire le mot de passe root et le garder dans le coffre-fort du bureau",
          "Permettre au compte root partagé de se connecter uniquement pendant les heures de bureau"
        ]
      },
      "0a6d6c65-eb88-4e29-900a-99becf2ca985": {
        "q": "Un audit trouve 40 comptes actifs appartenant à des prestataires dont les contrats se sont terminés il y a des mois. Quelle est la correction à long terme la PLUS efficace ?",
        "a": "La désactivation automatique à partir des dates de fin de contrat, plus la recertification",
        "x": "Désactiver les 40 comptes ne corrige que le constat d'aujourd'hui. Lier le cycle de vie des comptes à une source faisant autorité pour les dates de fin de contrat, avec recertification des accès par les managers, empêche la récidive.",
        "wrong": [
          "Désactiver les 40 comptes à la main et fermer le constat d'audit",
          "Raccourcir la période d'expiration des mots de passe pour tous les comptes prestataires, dans cette application",
          "Exiger l'authentification multifacteur sur chaque compte prestataire"
        ]
      },
      "04493161-7f62-485c-8a9c-b0ba260cd9cf": {
        "q": "Après que l'horloge d'un hôte de virtualisation a dérivé de dix minutes, les utilisateurs des contrôleurs de domaine qu'il héberge ne peuvent soudain plus s'authentifier avec Kerberos. Quelle est la cause la PLUS probable ?",
        "a": "Le décalage d'horloge dépasse la tolérance de Kerberos, cinq minutes par défaut",
        "x": "Les tickets Kerberos portent des horodatages pour empêcher le rejeu, donc les clients et le KDC doivent s'accorder sur l'heure. Synchronisez les horloges sur une source de temps fiable avec NTP.",
        "wrong": [
          "Les tickets d'octroi de tickets ont tous atteint leur âge maximal de renouvellement",
          "Les mots de passe des utilisateurs ont expiré au moment où l'horloge a dérivé",
          "Les contrôleurs de domaine ont perdu leurs certificats TLS quand l'heure a changé"
        ]
      },
      "4986bb08-bf8a-4ed1-8a0c-b9076b35e86d": {
        "q": "Une entreprise embauche du personnel entièrement à distance et doit lui délivrer des identifiants pour des systèmes sensibles. Quelle étape de vérification d'identité est la PLUS forte ?",
        "a": "Vérifier une pièce d'identité officielle de façon faisant autorité, avec un contrôle en direct supervisé",
        "x": "Une vérification forte contrôle que la preuve est authentique et que la personne qui la présente en est la propriétaire (comme dans le NIST SP 800-63A au niveau IAL2 ou supérieur). Les numérisations envoyées par e-mail et les profils sociaux ne prouvent ni l'un ni l'autre.",
        "wrong": [
          "Demander à chaque nouvel employé d'envoyer par e-mail une copie numérisée de son passeport aux RH",
          "Envoyer le premier mot de passe à l'e-mail personnel figurant sur la candidature",
          "Confirmer l'identité de l'employé à partir de ses profils publics sur les réseaux sociaux"
        ]
      },
      "15d0ade1-91e6-43ec-8a6c-296f05555e1a": {
        "q": "Le compte de service d'une application a reçu les droits d'administrateur du domaine « pour éviter les erreurs de permission ». Qu'est-ce que le responsable sécurité doit exiger ?",
        "a": "Uniquement les droits dont il a besoin, sur un compte géré à rotation automatique",
        "x": "Un compte de service compromis hérite de chaque droit qu'il détient. N'accordez que ce dont l'application a besoin, et utilisez un compte de service géré pour que l'identifiant tourne sans qu'un humain le connaisse.",
        "wrong": [
          "Garder les droits d'administrateur du domaine mais lui donner un mot de passe plus long et plus robuste",
          "Garder les droits d'administrateur du domaine mais permettre la connexion uniquement depuis ce serveur",
          "Garder les droits d'administrateur du domaine et examiner ses journaux d'activité une fois par an"
        ]
      },
      "0405392d-c132-4b69-b265-26288373fb9e": {
        "q": "Les clients utilisent un site de banque en ligne sur des bornes publiques partagées, et les sessions restent connectées après leur départ. Quelle mesure réduit le MIEUX le risque ?",
        "a": "Délais d'expiration de session plus réauthentification pour les virements",
        "x": "Des délais courts limitent le temps pendant lequel une session abandonnée peut être réutilisée, et la réauthentification protège les actions qui comptent le plus même dans une session active.",
        "wrong": [
          "Des mots de passe plus longs et plus complexes exigés pour chaque client, pour ce déploiement",
          "Un défi CAPTCHA affiché sur la page de connexion de la banque",
          "Chiffrer le cookie de session avec un algorithme plus fort"
        ]
      },
      "c8ad0afb-be1a-4257-b02d-c136a8ad79ea": {
        "q": "Des attaquants verrouillent délibérément chaque utilisateur en soumettant de mauvais mots de passe pour tous les noms d'utilisateur. Quelle est la MEILLEURE façon de garder la protection contre la force brute sans permettre cela ?",
        "a": "Délais progressifs et contrôles de risque, pas de verrouillages durs",
        "x": "Les verrouillages durs transforment la défense en outil de déni de service. La limitation du débit, la réputation IP et d'appareil, et les défis renforcés ralentissent les devinettes sans laisser un attaquant verrouiller tout le monde.",
        "wrong": [
          "Désactiver entièrement le verrouillage de compte et la limitation des échecs de connexion",
          "Verrouiller chaque compte définitivement après trois tentatives échouées",
          "Forcer chaque utilisateur à changer de mot de passe une fois par semaine"
        ]
      }
    }
  },
  "cissp-d5b": {
    "title": "Domaine 5 : Identité et accès en profondeur (13 %)",
    "summary": "Cycle de vie des identités et provisionnement, modèles d'accès, fédération et jetons, attaques contre les identifiants.",
    "cards": {
      "65127381-34d1-4c96-905f-db5633d7fe24": {
        "a": "Accumulation de privilèges ; les événements de mutation doivent déclencher le retrait et la revue de l'ancien accès",
        "q": "Une employée change de département et garde l'accès de son ancienne équipe tout en gagnant celui de la nouvelle. Sur des années, comment s'appelle ce motif, et qu'est-ce qui l'empêche ?",
        "wrong": [
          "Dormance de compte ; la rotation annuelle des mots de passe l'empêche",
          "Séparation des tâches ; un second approbateur l'empêche",
          "Dérive de fédération ; réémettre les assertions l'empêche"
        ],
        "x": "Un accès ajouté à chaque mutation et jamais retiré s'accumule bien au-delà du besoin d'en connaître. La correction de cycle de vie est l'ajustement piloté par les événements plus la recertification."
      },
      "0146bab8-d04a-42f5-baab-90dbf88604a1": {
        "a": "Le processus de départ : la cessation RH n'a pas déclenché le déprovisionnement",
        "q": "Le compte d'un administrateur licencié est retrouvé encore activé trois semaines plus tard. Quelle mesure a échoué EN PREMIER ?",
        "wrong": [
          "La politique de mots de passe, parce que le mot de passe n'avait pas expiré",
          "Le pare-feu, parce que le compte pouvait encore atteindre le réseau",
          "Le calendrier de sauvegarde, parce que le compte a été restauré"
        ],
        "x": "Le déprovisionnement doit être piloté par la source faisant autorité (les RH), pas par quelqu'un qui se souvient de prévenir l'informatique. Les revues sont le filet de sécurité, pas la mesure principale."
      },
      "42200286-68e7-4334-a4cf-a7115b88967c": {
        "a": "Le désactiver et révoquer les sessions et jetons actifs",
        "q": "Quand un employé part, quelle est la première étape technique correcte pour son compte ?",
        "wrong": [
          "Supprimer immédiatement le compte et sa boîte aux lettres",
          "Changer le mot de passe et le donner à son manager",
          "Le retirer de tous les groupes mais le laisser activé, dans ce cas"
        ],
        "x": "Désactiver arrête les nouvelles connexions et révoquer les sessions tue les existantes. Supprimer d'abord peut détruire les preuves d'audit et peut être irréversible."
      },
      "23224b74-28d9-4671-9484-92844459c111": {
        "a": "Le propriétaire de l'application/des données",
        "q": "Qui devrait approuver l'accès d'un utilisateur à une application financière ?",
        "wrong": [
          "Le centre d'assistance informatique, puisqu'il provisionne les comptes",
          "Le collègue le plus proche de l'utilisateur en finance",
          "Le RSSI personnellement, pour chaque demande, comme indiqué"
        ],
        "x": "Les propriétaires autorisent l'accès à leurs actifs ; l'informatique met en œuvre la décision. L'approbation du manager soutient la demande mais ne remplace pas l'autorisation du propriétaire."
      },
      "7db16ddf-b048-4641-b22f-a5ed25b3230c": {
        "a": "Contrôle d'accès discrétionnaire (DAC)",
        "q": "Une propriétaire de données décide personnellement quels collègues peuvent lire son dossier de projet. Quel modèle est-ce ?",
        "wrong": [
          "Contrôle d'accès obligatoire (MAC)",
          "Contrôle d'accès basé sur les rôles (RBAC)",
          "Contrôle d'accès basé sur les attributs (ABAC)"
        ],
        "x": "En DAC, le propriétaire accorde l'accès à sa discrétion. MAC imposerait des étiquettes centrales ; RBAC déciderait selon le rôle."
      },
      "bc2d6a5c-b8ff-4343-94db-91c6c99c2a56": {
        "a": "Contrôle d'accès basé sur les attributs (ABAC)",
        "q": "L'accès n'est accordé que si département = Finance, appareil géré, emplacement national et montant sous une limite. Quel modèle ?",
        "wrong": [
          "Contrôle d'accès basé sur les rôles (RBAC)",
          "Contrôle d'accès discrétionnaire (DAC)",
          "Contrôle d'accès obligatoire (MAC)"
        ],
        "x": "Les décisions qui pèsent les attributs du sujet, de la ressource et de l'environnement sont de l'ABAC. RBAC seul ne peut pas exprimer l'appareil, le lieu et le montant."
      },
      "646fc4ac-1b39-4aa9-b92b-f20123d6d3ae": {
        "a": "Contrôle d'accès obligatoire (MAC)",
        "q": "Dans un système classifié, un utilisateur habilité Secret ne peut pas lire des données Très Secret même si le propriétaire veut les partager. Quel modèle ?",
        "wrong": [
          "Contrôle d'accès discrétionnaire (DAC)",
          "Contrôle d'accès basé sur les rôles (RBAC)",
          "Contrôle d'accès basé sur le risque"
        ],
        "x": "Les étiquettes et habilitations centrales l'emportent sur la discrétion du propriétaire en MAC. Cette rigidité est le but là où la classification gouverne."
      },
      "b0b0e2f6-472d-41ab-b5c5-d1b1095bbef2": {
        "a": "Séparation des tâches ; refuser la combinaison toxique au moment du provisionnement, dans des circonstances ordinaires",
        "q": "La même personne peut créer un fournisseur et approuver les paiements à ce fournisseur. Quel principe est violé, et où doit-il être appliqué ?",
        "wrong": [
          "Moindre privilège ; l'appliquer dans l'audit annuel",
          "Besoin d'en connaître ; l'appliquer avec des étiquettes de données",
          "Défense en profondeur ; l'appliquer au pare-feu"
        ],
        "x": "Créer et payer dans les mêmes mains permet la fraude. Empêcher la combinaison vaut mieux qu'espérer qu'une revue ultérieure la remarque."
      },
      "c4c05df3-dc51-44cd-b4d3-50cdb34e4d20": {
        "a": "Élévation juste-à-temps : temporaire, liée à la tâche, approuvée et journalisée",
        "q": "Les administrateurs détiennent des droits permanents d'administrateur de domaine « au cas où ». Quel est le MEILLEUR remplacement ?",
        "wrong": [
          "Un compte d'administrateur partagé avec un très long mot de passe",
          "Les droits d'administrateur seulement en semaine",
          "Renommer les comptes d'administrateur avec des noms obscurs"
        ],
        "x": "Le privilège permanent signifie que tout compte volé est un domaine volé. Le juste-à-temps accorde les droits pour une fenêtre bornée, puis les retire."
      },
      "3c806fa3-a460-41bc-95f0-6479d575d983": {
        "a": "La récupération de compte est plus faible que l'authentification qu'elle remplace",
        "q": "Un centre d'assistance réinitialise la MFA après avoir demandé seulement un numéro d'employé, imprimé sur les badges. Quel est le défaut central ?",
        "wrong": [
          "Les numéros d'employé devraient être plus longs",
          "Les réinitialisations MFA ne devraient avoir lieu que le lundi",
          "Les badges ne devraient pas montrer de photographies"
        ],
        "x": "Les attaquants prennent le chemin le plus facile. La vérification de récupération et de réinitialisation doit être au moins aussi forte que l'inscription et la connexion."
      },
      "52bdcc65-9fc0-43bf-9b77-2122bd3a08ca": {
        "a": "Correspondance de numéro / affichage du contexte dans la demande, plus signalement par l'utilisateur des demandes inattendues, dans cette conception",
        "q": "Les utilisateurs continuent d'approuver des demandes MFA push qu'ils n'ont pas initiées, tard le soir. Quelle correction s'attaque à l'attaque réelle ?",
        "wrong": [
          "Des mots de passe plus courts et des sessions plus longues pour que les connexions nocturnes semblent plus rapides et que les demandes apparaissent moins souvent",
          "Plus de demandes push pour que les utilisateurs s'entraînent",
          "Retirer la MFA des connexions nocturnes"
        ],
        "x": "C'est la fatigue MFA. Exiger que l'utilisateur saisisse un numéro affiché sur l'écran de connexion brise l'approbation aveugle."
      },
      "dace576d-6fb3-4d1c-a5a9-da6756678a93": {
        "a": "La réponse est liée à l'origine du vrai site, si bien qu'une page sosie ne reçoit rien de rejouable, avec cette approche",
        "q": "Pourquoi les clés de sécurité FIDO2 et les clés d'accès résistent-elles mieux à l'hameçonnage que les codes à usage unique ?",
        "wrong": [
          "Elles génèrent des codes à usage unique beaucoup plus longs que les SMS, si bien que deviner ou relayer un code prend trop longtemps",
          "Elles changent toutes les 30 secondes",
          "Elles exigent une empreinte digitale à chaque fois"
        ],
        "x": "Un code peut être saisi dans un faux site et relayé. Une signature liée à l'origine ne peut pas être rejouée vers le service authentique."
      },
      "70b7cefd-d936-4015-8858-a5fc84228aea": {
        "a": "OAuth délègue l'autorisation (ce que l'app peut faire) ; les jetons ID OIDC prouvent l'authentification (qui)",
        "q": "Une application accepte un jeton d'accès OAuth comme preuve de qui est l'utilisateur. Quelle est l'erreur de catégorie ?",
        "wrong": [
          "Les jetons OAuth expirent trop vite pour l'identité",
          "OAuth ne fonctionne qu'avec SAML",
          "Les jetons d'accès doivent être chiffrés avec le mot de passe de l'utilisateur"
        ],
        "x": "Les jetons d'accès sont une permission à portée limitée d'agir, pas des assertions d'identité. Utilisez OIDC pour « qui », OAuth pour « jusqu'où »."
      },
      "a6f7528d-563a-4347-abcb-e24904bb0e51": {
        "a": "La vérification de l'audience (et de l'émetteur/expiration) par la partie utilisatrice",
        "q": "Une assertion SAML émise pour le portail RH est rejouée avec succès contre le portail finance. Quelle validation manquait ?",
        "wrong": [
          "La vérification de la complexité du mot de passe",
          "La correspondance biométrique au portail",
          "La validation DNSSEC du nom du portail"
        ],
        "x": "Les assertions sont émises pour une audience précise. Un service qui saute la validation de l'audience accepte des jetons destinés à quelqu'un d'autre."
      },
      "34fa22d5-4923-41a9-a572-0e2da7d47b3b": {
        "a": "Pulvérisation de mots de passe ; limitation entre comptes, filtrage des mots de passe compromis/courants et MFA",
        "q": "Des attaquants essaient trois mots de passe courants contre 50 000 comptes, restant sous chaque seuil de verrouillage. Quelle attaque est-ce, et qu'est-ce qui l'émousse ?",
        "wrong": [
          "Credential stuffing ; des noms d'utilisateur plus longs l'émoussent",
          "Pass-the-hash ; désactiver SMB l'émousse",
          "Ticket d'or ; la synchronisation des horloges l'émousse"
        ],
        "x": "Le spraying étale les devinettes pour esquiver le verrouillage par compte. La détection doit surveiller entre les comptes, pas un à la fois."
      },
      "4edcbeb5-d461-4500-8b47-db7be801eb63": {
        "a": "Credential stuffing ; filtrage des mots de passe compromis plus MFA, parce que la réutilisation est la cause racine",
        "q": "Des paires identifiant–mot de passe compromises d'un site sans rapport sont rejouées à grande échelle contre votre portail. Quelle attaque, et quelle mesure frappe sa cause racine ?",
        "wrong": [
          "Pulvérisation de mots de passe ; le verrouillage de compte frappe la cause racine",
          "Détournement de session ; des cookies plus courts frappent la cause racine",
          "Talonnage ; les sas frappent la cause racine"
        ],
        "x": "Le stuffing parie que les mots de passe sont réutilisés. Filtrer les nouveaux mots de passe contre les listes de compromissions et exiger la MFA retirent le gain."
      },
      "3aeaab04-0057-4993-a14d-185228110867": {
        "a": "L'hameçonnage avec adversaire au milieu a volé le cookie de session après la MFA, tel que décrit ici",
        "q": "Une utilisatrice complète la MFA sur un site sosie convaincant et l'attaquant agit immédiatement dans sa vraie session. Que s'est-il passé ?",
        "wrong": [
          "La graine MFA a été forcée par force brute",
          "Le décalage d'horloge Kerberos a laissé entrer l'attaquant",
          "Le mot de passe a été pulvérisé avec succès"
        ],
        "x": "Le relais a transmis la vraie connexion et gardé la session authentifiée. La liaison du jeton, les sessions courtes et les facteurs résistants à l'hameçonnage défendent ce qui suit la connexion."
      },
      "7773efa2-27af-4af2-9686-092602e32b1f": {
        "a": "Mots de passe d'administrateur local uniques par machine et administration par niveaux",
        "q": "Un poste de travail compromis livre un hachage qui connecte l'attaquant à chaque serveur comme administrateur local. Quelles deux corrections comptent le plus ?",
        "wrong": [
          "Des noms d'hôte plus longs et des adresses IP statiques",
          "Désactiver les sauvegardes et activer Telnet",
          "Des comptes d'administrateur partagés avec rotation mensuelle"
        ],
        "x": "Le pass-the-hash se propage parce que le même identifiant est valide partout. L'unicité et les niveaux contiennent une seule compromission."
      },
      "4315763e-5779-45c9-82a0-169c14bd53a5": {
        "a": "Attribuer un propriétaire, limiter les droits au besoin, faire tourner le secret en garde gérée, et le revoir comme une identité humaine",
        "q": "Un compte de service exploitant une archive critique a un mot de passe vieux de cinq ans, aucun propriétaire nommé et des droits complets sur la base de données. Quelle est la réponse managériale ?",
        "wrong": [
          "Laisser le compte inchangé indéfiniment, parce que changer son mot de passe pourrait briser les tâches d'archive",
          "Partager le mot de passe avec toute l'équipe pour la résilience",
          "Renommer le compte pour que les attaquants ne puissent pas le deviner"
        ],
        "x": "Les identités non humaines sont des identités. Les comptes de service sans propriétaire, sans rotation et sur-privilégiés sont des orphelins avec des clés."
      },
      "b71164d6-c8d0-4487-8cbb-495303609953": {
        "a": "TACACS+",
        "q": "Pour administrer des équipements réseau avec autorisation par commande et charges utiles chiffrées, quel protocole convient le mieux ?",
        "wrong": [
          "RADIUS, parce qu'il chiffre tout",
          "LDAP, parce que les annuaires administrent les équipements",
          "SNMPv1, parce qu'il est simple"
        ],
        "x": "TACACS+ sépare authentification, autorisation et journalisation et chiffre toute la charge utile, ce qui convient à l'administration des équipements. RADIUS se concentre sur l'accès réseau."
      }
    }
  },
  "cissp-d6": {
    "title": "Domaine 6 : Évaluation et tests de sécurité (12 %)",
    "summary": "Audits, évaluation de vulnérabilités, tests d'intrusion et métriques.",
    "cards": {
      "4cc8961e-9b06-4607-8b8c-a585c6962d52": {
        "q": "Évaluation de vulnérabilités ou test d'intrusion ?",
        "a": "Trouver et classer les faiblesses ou les exploiter activement",
        "x": "Les tests d'intrusion prouvent l'impact ; les deux exigent une autorisation.",
        "wrong": [
          "L'évaluation et le test d'intrusion sont le même exercice",
          "Le test d'intrusion est passif, il ne fait que lire et rapporter",
          "Les évaluations exploitent chaque faiblesse qu'elles trouvent, en résumé"
        ]
      },
      "9ff5df06-d447-4194-a087-29e4cc2a1f1d": {
        "q": "Audit de première, deuxième ou tierce partie ?",
        "a": "Audit interne par le personnel ; audit client ; audit par un cabinet indépendant",
        "x": "Les audits de première partie sont internes ; ceux de deuxième partie sont externes mais par une partie intéressée ; ceux de tierce partie sont indépendants et ont le plus de poids.",
        "wrong": [
          "Les audits de première, deuxième et tierce partie sont identiques",
          "La tierce partie est interne, faite par le personnel de l'entreprise",
          "Deuxième partie signifie sur site seulement, jamais à distance"
        ]
      },
      "901a148a-ed4e-438c-9426-508a70b17032": {
        "q": "SOC 1, SOC 2 ou SOC 3 ?",
        "a": "Contrôles financiers ou contrôles de sécurité/confiance (détaillés) ou résumé public",
        "x": "SOC 2 couvre les Trust Services Criteria.",
        "wrong": [
          "Trois niveaux de gravité — risque faible, moyen et élevé — appliqués à chaque constat",
          "Trois niveaux de SIEM : basique, standard et premium",
          "SOC 1, 2 et 3 sont le même rapport"
        ]
      },
      "9ecd31cb-ba9e-4114-b28a-de3cff5d4cc2": {
        "q": "Qu'est-ce que la surveillance par transactions synthétiques ?",
        "a": "Une activité utilisateur simulée et scriptée qui teste la disponibilité",
        "x": "La surveillance des utilisateurs réels (RUM) observe de vrais utilisateurs.",
        "wrong": [
          "De fausses entrées de journal écrites pour embrouiller les analystes du SIEM",
          "Un test d'intrusion contre les systèmes de production",
          "Un test de charge seulement, qui martèle durement les serveurs"
        ]
      },
      "e1c96cc3-9d30-4516-8c7e-50e9b6d8f7dd": {
        "q": "Qu'est-ce que le fuzzing ?",
        "a": "Alimenter des entrées malformées pour trouver des plantages",
        "x": "Le fuzzing par mutation altère des entrées valides ; le fuzzing par génération construit à partir d'une spécification.",
        "wrong": [
          "La revue de code, lire chaque ligne à l'œil",
          "Les tests unitaires, vérifier chaque fonction seule",
          "L'analyse statique, analyser le code sans l'exécuter"
        ]
      },
      "5b8a679e-918d-4043-8271-7c6c7bb2d13a": {
        "q": "Qu'est-ce que le test des cas d'abus (misuse case) ?",
        "a": "Tester comment un attaquant pourrait abuser des fonctionnalités",
        "x": "Le pendant adversarial des cas d'utilisation.",
        "wrong": [
          "Le test de charge, inonder la page de connexion de faux utilisateurs",
          "Le test d'utilisabilité, regarder de vrais utilisateurs peiner",
          "Le test de régression, relancer les anciens tests après chaque changement"
        ]
      },
      "6e9ac107-42b6-4e38-b217-34243f176e89": {
        "q": "Que sont les KPI et les KRI ?",
        "a": "Indicateurs de performance (résultats passés) ou indicateurs de risque (alertes précoces)",
        "x": "Rapportez les deux à la direction en termes d'entreprise.",
        "wrong": [
          "Les KPI et les KRI suivent les mêmes mesures",
          "Les KRI mesurent le revenu, mois après mois",
          "Les KPI prédisent le risque avant qu'il se produise"
        ]
      },
      "3392c8a5-b839-4c30-97e7-e89aefa80bd9": {
        "q": "Qu'est-ce que la couverture de code par rapport au test d'interface ?",
        "a": "Le code exercé par les tests ou les interactions entre composants",
        "x": "Le test d'interface couvre les API, les interfaces utilisateur et les interfaces physiques.",
        "wrong": [
          "La couverture et le test d'interface sont la même chose",
          "La couverture teste les interfaces, en cliquant chaque bouton",
          "L'interface compte les lignes de code au total"
        ]
      },
      "d14e9414-e11a-41b6-90a4-3d0796cdc8ef": {
        "q": "Qu'est-ce qu'une simulation de brèches et d'attaques (BAS) ?",
        "a": "Une émulation d'attaques automatisée, continue et sûre pour valider les mesures",
        "x": "Elle complète les tests d'intrusion périodiques.",
        "wrong": [
          "Une vraie violation, avec de vraies données volées par des attaquants",
          "Un exercice sur table, parcourir le plan d'incident ensemble en équipe",
          "Une revue de code, lire chaque ligne à l'œil attentivement"
        ]
      },
      "121a3c79-2b04-4c48-994c-ad0a265a32b3": {
        "q": "Pourquoi les journaux d'audit doivent-ils être protégés ?",
        "a": "Les attaquants les modifient ou les suppriment pour cacher leur activité, conformément à la pratique courante",
        "x": "Centralisez, restreignez l'accès et utilisez l'écriture unique ou des contrôles d'intégrité.",
        "wrong": [
          "Ils prennent de la place sur les disques, gaspillant le stockage",
          "Ils sont publics, tout le monde peut les lire librement",
          "Ils ralentissent les systèmes quand ils écrivent chaque entrée"
        ]
      },
      "e536ded3-1d0e-4ce1-a2ed-764248902106": {
        "q": "Que confirme un test de régression ?",
        "a": "Qu'un changement n'a pas cassé les fonctionnalités existantes",
        "x": "Exécutez la suite de régression automatiquement à chaque changement, pour qu'une correction à un endroit ne casse pas silencieusement quelque chose qui fonctionnait.",
        "wrong": [
          "Que les nouvelles fonctionnalités marchent exactement comme conçues",
          "Que la performance s'est améliorée, les pages se chargent beaucoup plus vite",
          "Que la sécurité est parfaite, rien ne peut jamais passer"
        ]
      },
      "55bb1cb5-b8e7-4e34-a5b1-d788c0852f3b": {
        "q": "Un test d'intrusion externe doit commencer lundi. Que DOIT être en place avant le début des tests ?",
        "a": "Une autorisation signée avec le périmètre et les règles d'engagement",
        "x": "Sans permission écrite de quelqu'un ayant autorité sur les systèmes, un test d'intrusion est un accès non autorisé. Le périmètre et les règles d'engagement fixent aussi ce qui est hors limites et qui appeler si quelque chose casse.",
        "wrong": [
          "Une approbation verbale du manager informatique qui a demandé le test",
          "Un accord de non-divulgation signé par les testeurs seuls",
          "Un schéma réseau complet fourni par la société de test"
        ]
      },
      "adf5779b-68d3-41dd-b1bb-d1edfc106b66": {
        "q": "Les analyses mensuelles de vulnérabilités des serveurs rapportent très peu de problèmes, pourtant une violation a ensuite exploité des correctifs locaux manquants sur ces mêmes serveurs. Quelle est la MEILLEURE amélioration de l'analyse ?",
        "a": "Des analyses authentifiées qui se connectent et lisent les logiciels installés",
        "x": "Les analyses non authentifiées ne voient que ce qu'un hôte expose sur le réseau. Les analyses authentifiées lisent les paquets installés et les niveaux de correctifs, trouvant les vulnérabilités locales que la vue réseau ne peut pas voir.",
        "wrong": [
          "Analyser plus souvent, passer d'analyses réseau mensuelles à quotidiennes",
          "Remplacer le scanner par le scanner réseau d'un autre fournisseur",
          "Analyser uniquement depuis l'extérieur du pare-feu, comme le ferait un attaquant"
        ]
      },
      "afd602f3-92e0-43e5-9215-eb6efaabe742": {
        "q": "Un rapport d'analyse liste beaucoup de constats que l'équipe serveurs affirme être des faux positifs. Quelle est la MEILLEURE étape suivante ?",
        "a": "Les vérifier, puis suivre les vrais et documenter le reste",
        "x": "Les constats doivent être vérifiés, par exemple en contrôlant les versions et la configuration, avant d'être écartés ou priorisés. La suppression en bloc cache de vrais problèmes ; les faux positifs confirmés sont documentés pour ne pas être soulevés à nouveau.",
        "wrong": [
          "Supprimer tous les constats contestés dans les futurs rapports d'analyse",
          "Escalader chaque constat contesté aux auditeurs externes",
          "Réanalyser avec les contrôles de vulnérabilité contestés désactivés"
        ]
      },
      "9c2b80cd-294e-461f-bd15-0b9afc8d27bb": {
        "q": "Le comité d'audit du conseil veut l'assurance que les mesures de sécurité clés fonctionnent efficacement. Qui doit effectuer l'évaluation ?",
        "a": "Une partie indépendante, comme l'audit interne ou externe",
        "x": "L'assurance dépend de l'indépendance. L'équipe qui exploite les mesures a un intérêt dans le résultat, donc elle ne peut pas donner au comité une assurance objective.",
        "wrong": [
          "L'équipe des opérations de sécurité qui exploite les mesures chaque jour",
          "Le manager informatique responsable des systèmes évalués",
          "Le fournisseur qui a livré et configuré les outils de sécurité"
        ]
      },
      "a196b472-6456-44d8-bdd4-2b07e7afdc20": {
        "q": "Un client veut la preuve que les mesures de sécurité d'un fournisseur SaaS ont réellement fonctionné efficacement l'an dernier, pas seulement qu'elles étaient bien conçues. Quel rapport doit-il demander ?",
        "a": "Un rapport SOC 2 Type II",
        "x": "Le Type I rapporte sur la conception des mesures à un moment donné ; le Type II teste l'efficacité opérationnelle sur une période, habituellement six à douze mois. SOC 1 couvre les contrôles de reporting financier.",
        "wrong": [
          "Un rapport SOC 2 Type I (dans un usage courant)",
          "Un rapport SOC 1 Type I",
          "Un sceau SOC 3 à usage général"
        ]
      },
      "1d88b316-5d5b-49b1-b02b-350ecb8b5133": {
        "q": "L'équipe serveurs rapporte que chaque constat critique du test d'intrusion du trimestre dernier a été corrigé. Comment le responsable sécurité doit-il le confirmer ?",
        "a": "Faire retester les corrections, par les testeurs ou une réanalyse ciblée",
        "x": "Un rapport de correction n'est pas une preuve de correction. Retester chaque constat confirme qu'il est fermé et que la correction n'a rien introduit de nouveau.",
        "wrong": [
          "Accepter la déclaration signée de l'équipe serveurs que le travail est fait",
          "Fermer les constats une fois les tickets de changement marqués terminés",
          "Attendre le test d'intrusion de l'an prochain pour voir s'ils réapparaissent"
        ]
      },
      "2c42859a-7784-439a-a951-6b473f1919ab": {
        "q": "La direction veut savoir si la formation de sensibilisation à la sécurité réduit réellement le risque d'hameçonnage. Quelle métrique répond le MIEUX à cela ?",
        "a": "La tendance des taux de clic et de signalement des simulations d'hameçonnage dans le temps, dans une configuration typique",
        "x": "L'achèvement du cours mesure l'activité, pas le résultat. Un taux de clic en baisse et un taux de signalement en hausse dans des simulations réalistes montrent si le comportement a changé.",
        "wrong": [
          "Le pourcentage du personnel qui a terminé le cours de formation annuel",
          "Le nombre de modules de formation que l'entreprise a publiés",
          "Le score moyen au quiz à la fin de chaque module de formation"
        ]
      },
      "d56cff18-38c0-4960-8dc6-8e57d3051f37": {
        "q": "Une entreprise a un petit budget pour une semaine de test d'intrusion d'application et veut trouver autant de vraies faiblesses que possible. Quelle approche donne le PLUS de couverture ?",
        "a": "Le test en boîte blanche, avec le code source et les documents de conception",
        "x": "Avec une connaissance complète, les testeurs passent la semaine à trouver des failles plutôt qu'à cartographier la cible. Le test en boîte noire simule mieux un étranger mais couvre moins dans le même temps.",
        "wrong": [
          "Le test en boîte noire, sans connaissance préalable de l'application",
          "Une analyse de vulnérabilités seulement, lancée une fois au début de la semaine",
          "Le test en équipe rouge, centré sur éviter la détection par les défenseurs, en réalité"
        ]
      },
      "9408a63f-68cc-4650-8765-60e3473c869b": {
        "q": "Quand est-il le PLUS rentable de trouver des défauts de sécurité dans une nouvelle application ?",
        "a": "Tôt, par des revues de conception et une analyse statique pendant le développement",
        "x": "Le coût de correction d'un défaut grimpe fortement plus il est trouvé tard. La modélisation des menaces et l'analyse statique attrapent les problèmes avant qu'ils soient intégrés à la production.",
        "wrong": [
          "Juste avant la mise en service, dans un test d'intrusion final de la version",
          "Après la sortie, par le programme de prime aux bogues et les rapports d'utilisateurs",
          "À l'audit annuel, quand toutes les applications sont évaluées ensemble"
        ]
      },
      "705c6578-e1a0-42d4-a5a5-b1234fbb72cc": {
        "q": "Un rapport de test d'intrusion sera présenté à l'équipe de direction. Que doit souligner son résumé exécutif ?",
        "a": "Le risque pour l'entreprise et la remédiation priorisée, en langage clair",
        "x": "Les dirigeants décident du risque et du financement. Les détails d'exploitation et la sortie brute des outils appartiennent aux sections techniques pour les équipes qui corrigent les problèmes.",
        "wrong": [
          "Les détails d'exploitation étape par étape pour chaque vulnérabilité trouvée",
          "La sortie brute complète de chaque outil d'analyse utilisé",
          "Une liste des certifications et de l'expérience de chaque testeur"
        ]
      },
      "3ac28af5-0602-4e8c-ab94-4a7a88101397": {
        "q": "Les administrateurs de bases de données sont responsables d'examiner les journaux d'audit de leur propre activité administrative. Quel est le problème principal ?",
        "a": "Cela casse la séparation des tâches : ils examinent leurs propres actions",
        "x": "Les gens ne devraient pas être les seuls examinateurs de leur propre activité. Envoyez les journaux d'activité privilégiée à un système central qu'une équipe indépendante surveille.",
        "wrong": [
          "Les journaux deviendront trop gros pour que la base les stocke",
          "Les administrateurs n'ont pas les compétences techniques pour lire les journaux",
          "Examiner les journaux ralentit la base pour tout le monde"
        ]
      },
      "69f98231-43b9-442c-b553-f52a8818c05a": {
        "q": "Une boutique en ligne veut savoir quand le passage en caisse casse à 3 h du matin, quand presque aucun vrai client n'utilise le site. Quelle technique convient le MIEUX ?",
        "a": "Des transactions synthétiques qui exécutent un achat test scripté",
        "x": "La surveillance des utilisateurs réels ne voit les problèmes que quand des utilisateurs sont présents. Les transactions synthétiques scriptées exercent le parcours de caisse en continu, quel que soit le trafic.",
        "wrong": [
          "La surveillance des utilisateurs réels qui visitent le site",
          "Un test d'intrusion trimestriel de l'application de caisse",
          "Une analyse statique du code source de la caisse"
        ]
      },
      "9f20f39e-663b-4a81-8c07-8d636b9ee3ea": {
        "q": "Pendant un test d'intrusion autorisé, un testeur trouve un chemin vers le réseau d'un partenaire commercial, hors du périmètre convenu. Que doit faire le testeur ?",
        "a": "S'arrêter, ne plus rien faire là, et le dire au contact client",
        "x": "L'autorisation ne couvre que le périmètre convenu : le partenaire n'a jamais consenti. Le constat est rapporté pour que le client puisse le traiter avec le partenaire.",
        "wrong": [
          "L'exploiter brièvement pour prouver le risque, puis s'arrêter et le rapporter",
          "Continuer les tests, puisque le chemin a commencé depuis des systèmes dans le périmètre",
          "Contacter directement le partenaire et proposer de tester son réseau"
        ]
      },
      "baa5f06e-134a-4932-9288-8e1d1e13e267": {
        "q": "Une vulnérabilité critique dans un appareil d'un fournisseur ne peut pas être corrigée pendant trois mois, jusqu'à ce que le fournisseur publie une correction. Quelle est la MEILLEURE marche à suivre ?",
        "a": "Une exception de risque limitée dans le temps avec des mesures compensatoires",
        "x": "Quand un constat ne peut pas encore être corrigé, le propriétaire du risque l'accepte formellement pour un temps limité, avec des mesures compensatoires comme l'isolement et la surveillance et une date pour le revoir.",
        "wrong": [
          "Ne rien faire jusqu'à ce que le fournisseur publie enfin une correction",
          "Marquer le constat comme faux positif pour qu'il cesse de réapparaître",
          "Retirer l'appareil du périmètre d'analyse de vulnérabilités"
        ]
      },
      "5e81bbee-faa9-49a0-84a1-597986597773": {
        "q": "Un auditeur doit vérifier que les partants perdent rapidement l'accès aux systèmes. Quelle preuve est la PLUS fiable ?",
        "a": "Un échantillon de fins d'emploi RH comparé aux dates de désactivation des comptes",
        "x": "Partir d'une source indépendante (la liste des partants des RH) et suivre chacun jusqu'au système montre si la mesure a réellement fonctionné. Une politique ou une liste choisie par l'informatique ne montre que l'intention ou une vue filtrée.",
        "wrong": [
          "La politique écrite de départ approuvée par la direction générale",
          "Une liste de comptes désactivés choisie et fournie par l'informatique",
          "Des entretiens avec le personnel informatique sur le fonctionnement des départs, sur cette base"
        ]
      }
    }
  },
  "cissp-d6b": {
    "title": "Domaine 6 : Évaluation et tests en profondeur (12 %)",
    "summary": "Stratégie d'évaluation, tests de contrôles, audits, preuves, indicateurs et remédiation qui se referme vraiment.",
    "cards": {
      "1f7c32c9-f0ac-4c16-9707-74fa778f6027": {
        "a": "Assurance de conception seulement ; l'efficacité du fonctionnement n'est pas prouvée tant qu'elle n'est pas testée",
        "q": "Une mesure existe sur papier et a fonctionné toute l'année, mais personne n'a testé si elle marche. Quelle assurance avez-vous réellement ?",
        "wrong": [
          "Assurance complète, parce qu'une mesure documentée et approuvée est par définition une mesure qui fonctionne",
          "Aucune assurance digne d'être rapportée, parce que la documentation ne compte jamais comme preuve de fonctionnement",
          "Assurance d'audit, parce que les auditeurs acceptent la politique comme preuve de fonctionnement"
        ],
        "x": "L'évaluation sépare la conception du fonctionnement. Une mesure bien conçue que personne n'a exercée, échantillonnée ou observée a pu échouer silencieusement dès le premier jour."
      },
      "2888ee33-bb30-4691-9da5-624fa125144f": {
        "a": "Échantillonner de vraies transactions sur la période et retracer chacune jusqu'à la preuve, dans ce flux de travail",
        "q": "Quelle méthode d'évaluation donne la preuve la plus forte qu'une mesure a fonctionné sur une période ?",
        "wrong": [
          "Interroger le propriétaire de la mesure et son équipe sur la façon dont la mesure fonctionne habituellement en pratique",
          "Lire la politique approuvée et confirmer qu'elle a été revue cette année",
          "Regarder la mesure exécutée une fois pendant la visite d'évaluation"
        ],
        "x": "L'observation montre aujourd'hui, l'enquête montre l'opinion, l'inspection montre la conception. Échantillonner les transactions dans le temps teste le fonctionnement là où il compte."
      },
      "b242c8d2-7d31-4646-b4f6-72bc5fa50a73": {
        "a": "La portée exclut l'actif dont la compromission définit le risque",
        "q": "Un test d'intrusion ne couvre que le niveau Web, mais la base de données joyau de la couronne se trouve derrière, non testée. Quel est le défaut ?",
        "wrong": [
          "Le test devrait être en boîte noire, pour que les testeurs ne sachent rien à l'avance",
          "Le test a besoin de plus de testeurs travaillant le même niveau Web en parallèle",
          "Le rapport devrait classer les constats par score CVSS avant l'impact d'affaires"
        ],
        "x": "La portée de l'évaluation suit le risque et le flux de données, pas la commodité réseau. Tester la porte en exemptant le coffre fabrique de l'assurance."
      },
      "bb2db7b5-019a-4f64-a2ba-84919c427e97": {
        "a": "Les vérifications authentifiées lisent directement les logiciels installés et la configuration",
        "q": "Les analyses de vulnérabilités avec identifiants trouvent sans cesse des lacunes locales de correctifs que les analyses externes manquent. Pourquoi ?",
        "wrong": [
          "Les analyses avec identifiants roulent plus souvent, si bien qu'elles attrapent plus de constats au total",
          "Les analyses externes sont bloquées par le pare-feu et ne peuvent atteindre aucun serveur derrière le périmètre réseau",
          "Les lacunes locales de correctifs n'apparaissent que quand un analyseur se connecte comme auditeur"
        ],
        "x": "Une vue extérieure voit les services exposés ; une vue avec identifiants voit les niveaux de correctifs, les comptes locaux et la configuration que le réseau ne peut pas révéler."
      },
      "57d8ef91-332d-48c9-ac58-ea3f6ce6a1ac": {
        "a": "Valider le constat contre la version et la configuration réelles, puis documenter",
        "q": "Une analyse signale une faille critique, le fournisseur dit que la version n'est pas touchée, et l'équipe veut la fermer. Meilleure prochaine étape ?",
        "wrong": [
          "La fermer sur la déclaration du fournisseur, noter que l'analyseur avait encore tort, et passer au constat suivant",
          "Corriger immédiatement pendant les heures de production sans vérifier l'applicabilité",
          "Supprimer la vérification pour que le constat cesse d'apparaître dans les rapports futurs"
        ],
        "x": "Ni l'analyseur ni le fournisseur ne sont une preuve par affirmation. La vérification — version, rétroportage, configuration, exploitabilité — décide, et le dossier montre pourquoi."
      },
      "e4a85716-21f6-48d2-9bd9-838078fb0e44": {
        "a": "Basé sur un objectif, furtif, testant la détection et la réponse de bout en bout",
        "q": "Qu'est-ce qui distingue un exercice d'équipe rouge d'un test d'intrusion ?",
        "wrong": [
          "Une équipe rouge ne teste que la sécurité physique et les voies d'ingénierie sociale",
          "Un test d'intrusion est toujours non annoncé et inconnu des défenseurs",
          "Une équipe rouge remplace la gestion des vulnérabilités pour toute l'année"
        ],
        "x": "Un test d'intrusion énumère les faiblesses en portée ; une équipe rouge poursuit un but comme un adversaire et mesure si les défenseurs remarquent et répondent."
      },
      "be59c56f-4b78-4a49-9bda-5e0898e46856": {
        "a": "Sans temps synchronisé, les événements ne peuvent pas être séquencés ni corrélés de façon fiable",
        "q": "La revue des journaux trouve des enregistrements parfaits sur chaque serveur, mais les horloges dérivent jusqu'à neuf minutes. Pourquoi est-ce important ?",
        "wrong": [
          "La dérive ne compte que pour les systèmes de facturation qui chargent à la minute",
          "Des enregistrements parfaits compensent la dérive, parce que l'exhaustivité du journal compte plus que son horodatage",
          "Les auditeurs exigent des horloges atomiques sur chaque hôte serveur de production"
        ],
        "x": "L'enquête et la corrélation dépendent d'une seule ligne de temps. La dérive fait ressembler la cause à l'effet et brise les preuves entre les systèmes."
      },
      "b48a74b8-9ebc-4623-aecc-d7ab04f53806": {
        "a": "Élargir l'échantillon, noter la déficience et corriger la cause du déprovisionnement",
        "q": "Un échantillon de 25 départs en trouve 3 dont l'accès a survécu une semaine. Le propriétaire appelle cela un petit taux d'erreur. Meilleure réponse ?",
        "wrong": [
          "Accepter le résultat comme dans la tolérance, parce que 22 des 25 départs échantillonnés ont été traités correctement",
          "Tirer un nouvel échantillon et rapporter la mesure efficace s'il est propre",
          "Blâmer les trois managers et fermer le constat avec un rappel"
        ],
        "x": "Trois échecs sur 25, c'est une mesure qui fonctionne à environ 88 %, pas une erreur d'arrondi. Les échecs d'échantillon exigent un regard plus grand et une réparation des causes racines."
      },
      "c1d5424a-6ab7-4164-a12b-1039e6f24063": {
        "a": "Tendance du taux de clics en simulation et du taux de signalement par les employés dans le temps",
        "q": "Quel indicateur montre le mieux si le risque d'hameçonnage baisse réellement ?",
        "wrong": [
          "Pourcentage du personnel ayant terminé le cours annuel de sensibilisation avant l'échéance chaque année",
          "Nombre de modules d'hameçonnage publiés sur la plateforme d'apprentissage",
          "Score moyen au quiz enregistré à la fin de chaque module de formation"
        ],
        "x": "L'achèvement mesure l'activité ; le comportement mesure le résultat. Des clics en baisse avec des signalements en hausse, c'est le risque qui bouge dans le bon sens."
      },
      "e942dbac-e6d9-4860-9cab-fee132c647a4": {
        "a": "Les données ont été écrites ; la récupération dans le RTO/RPO n'est pas prouvée",
        "q": "Les sauvegardes signalent un succès chaque nuit, mais les restaurations n'ont jamais été testées. Que peut honnêtement affirmer la direction ?",
        "wrong": [
          "Les objectifs de récupération sont atteints, parce que des tâches vertes prouvent la restaurabilité",
          "Rien qui vaille d'être affirmé, parce que des sauvegardes non testées doivent être supposées vides ou corrompues",
          "La conformité est atteinte, parce que la politique de conservation a été suivie chaque nuit"
        ],
        "x": "Le succès de sauvegarde est un indicateur d'entrée. Seule une restauration chronométrée et isolée prouve l'intégrité, la récupération de l'application et les objectifs."
      },
      "7e5f45e3-ddea-4dda-b29c-73a777c95857": {
        "a": "L'indépendance : les constats peuvent être adoucis par la ligne hiérarchique",
        "q": "Une équipe d'audit interne relève du directeur des systèmes d'information dont elle audite les systèmes. Qu'est-ce qui est compromis ?",
        "wrong": [
          "La compétence, parce que les auditeurs ne doivent jamais comprendre les systèmes",
          "La confidentialité, parce que le directeur lira chaque rapport d'audit",
          "L'échantillonnage, parce que les équipes internes ne peuvent pas choisir les échantillons d'audit"
        ],
        "x": "L'assurance dépend de l'objectivité. L'audit interne devrait relever du comité d'audit ou du conseil, pas de la direction qu'il évalue."
      },
      "34147672-b570-4aee-b39a-28256081e320": {
        "a": "Le type I couvre la conception à un moment donné, pas le fonctionnement sur une période",
        "q": "Un fournisseur offre un rapport SOC 2 de type I quand vous avez demandé si les mesures ont fonctionné toute l'année. Qu'est-ce qui manque ?",
        "wrong": [
          "Les rapports SOC 2 ne couvrent jamais les mesures de sécurité en profondeur, seulement les mesures de rapport financier",
          "Le type I est un brouillon qui doit être signé par l'auditeur externe",
          "La période du rapport est trop courte parce que le type I couvre un trimestre"
        ],
        "x": "Le type II teste l'efficacité du fonctionnement sur des mois. Accepter le type I pour une question de fonctionnement répond à une question que personne n'a posée."
      },
      "57023988-9cd4-41a6-baed-73921d7ed9aa": {
        "a": "Remédiation revendiquée, fermeture non prouvée jusqu'au retest",
        "q": "Les constats du test d'intrusion de l'an dernier sont marqués corrigés, sans retest. Comment doivent-ils être rapportés ?",
        "wrong": [
          "Fermés, parce que l'équipe propriétaire a signé la déclaration de remédiation",
          "En retard, parce que chaque constat a besoin d'un nouveau test d'intrusion complet",
          "Risque accepté, parce qu'un an s'est écoulé depuis le test initial"
        ],
        "x": "Un statut de ticket est une affirmation. Le retest ou la réanalyse ciblée convertit l'affirmation en preuve et attrape les corrections qui ont introduit de nouvelles failles."
      },
      "39da3125-dce9-4e6e-b338-5bcf23aac80b": {
        "a": "Exception limitée dans le temps, mesures compensatoires, propriétaire et date de réexamen, dans ce flux de travail",
        "q": "Un constat critique ne peut pas être corrigé pendant 90 jours. Qu'est-ce qui rend la position intérimaire défendable ?",
        "wrong": [
          "Retirer l'actif de la portée de l'analyse de vulnérabilités jusqu'à ce que le correctif du fournisseur soit disponible",
          "Marquer le constat comme faux positif pour que les indicateurs restent verts",
          "Attendre silencieusement, parce que l'annoncer attirerait les attaquants"
        ],
        "x": "Les exceptions de risque sont des décisions gouvernées : propriétaire nommé, expiration, mesures compensatoires et surveillance — pas un délai silencieux."
      },
      "ce8131b1-3392-414a-914d-93843d86dcab": {
        "a": "Si les interactions entre composants et les cas de détournement ont été testés",
        "q": "La couverture de code est de 92 %, pourtant des défauts d'interface atteignent sans cesse la production. Que ne mesure pas la couverture ?",
        "wrong": [
          "Si le code compile proprement avec le compilateur de production",
          "Combien de développeurs ont revu chaque changement avant sa fusion",
          "Si les tests unitaires roulent assez vite pour le pipeline de livraison"
        ],
        "x": "La couverture compte les lignes exécutées, pas les assertions, les interfaces ni le comportement de l'attaquant. Une couverture élevée avec des tests faibles est un confort mesuré."
      },
      "d6b6c4f7-0aee-4fc7-96f4-f310068332e8": {
        "a": "Traitement des entrées mal formées : plantages et analyse non sûre, pas justesse de la logique",
        "q": "Quand le fuzzing est-il le bon test, et que prouve-t-il ?",
        "wrong": [
          "Logique d'autorisation : le fuzzing prouve que chaque utilisateur ne peut jamais voir que ses propres données client",
          "Performance : le fuzzing prouve que le service survit bien au pic de charge",
          "Conformité : le fuzzing prouve que les mesures correspondent au texte réglementaire"
        ],
        "x": "Le fuzzing explore un espace d'entrées que les humains ne couvrent pas. Il trouve des défauts de robustesse ; il ne peut pas vous dire que la logique d'affaires est juste."
      },
      "1bf35e83-5f8e-4ae7-abec-7c3d5f6d8466": {
        "a": "Détection-réponse : la prévention a marché, la surveillance et le triage non",
        "q": "Une plateforme BAS montre une mesure bloquant des attaques simulées, mais le SOC n'a jamais vu les alertes. Qu'est-ce qui a échoué ?",
        "wrong": [
          "Rien n'a échoué dans la chaîne, parce que chaque attaque simulée a été bloquée avant de réussir",
          "La simulation, parce qu'une émulation sûre ne peut pas tester de vraies mesures",
          "Le pare-feu, parce que les attaques bloquées ne devraient jamais générer d'alertes"
        ],
        "x": "La simulation de brèche et d'attaque valide toute la chaîne. Une attaque bloquée que personne n'a remarquée est une lacune de journalisation ou de triage portant un badge vert."
      },
      "4c93dc5d-a013-496a-a430-fd91e2d2cb22": {
        "a": "Revue sans action : aucun propriétaire, échéance ni résultat suivi",
        "q": "Les procès-verbaux de revue de direction montrent des indicateurs de sécurité présentés chaque trimestre sans décisions enregistrées. Quelle est la lacune ?",
        "wrong": [
          "Les indicateurs doivent être présentés chaque mois, sinon la revue de direction ne compte pas comme mesure",
          "Les procès-verbaux doivent être signés par chaque dirigeant présent à la revue",
          "Les indicateurs de sécurité appartiennent au SOC, jamais à la revue de direction"
        ],
        "x": "La revue de direction n'est une mesure que lorsqu'elle décide, attribue et suit. La présentation seule est du théâtre avec des graphiques."
      },
      "5bd85fb8-b253-47df-9659-8fdf7f9c8ebe": {
        "a": "La population doit être indépendante, sinon le biais de sélection cache les échecs",
        "q": "Un auditeur demande des preuves choisies par l'équipe auditée. Pourquoi refuser cet échantillon ?",
        "wrong": [
          "Les auditeurs doivent toujours revoir chaque enregistrement de la population, jamais un échantillon tiré d'elle",
          "Des preuves choisies par l'équipe conviennent si l'équipe signe une attestation",
          "L'échantillonnage n'est valide que pour les audits financiers, pas pour ceux de sécurité"
        ],
        "x": "Partez d'une source indépendante — départs RH, journal complet des changements — et laissez l'auditeur échantillonner. Des preuves curatées prouvent la curation."
      },
      "99a9271c-ad5a-465c-8332-afb1efd0c5e4": {
        "a": "Résumé du risque d'affaires d'abord, preuves techniques et corrections derrière",
        "q": "Quelle structure de rapport sert les dirigeants et les ingénieurs à partir d'une seule évaluation ?",
        "wrong": [
          "Sortie brute de l'analyseur d'abord dans le rapport, pour que les dirigeants voient les preuves techniques non filtrées",
          "Étapes d'exploitation dans le résumé, détail technique en annexe",
          "Rapports séparés et contradictoires adaptés à chaque groupe de public"
        ],
        "x": "Les dirigeants financent la réduction du risque ; les ingénieurs ont besoin du détail de reproduction. Un rapport, en couches, sert les deux sans diluer ni l'un ni l'autre."
      }
    }
  },
  "cissp-d7": {
    "title": "Domaine 7 : Opérations de sécurité (13 %)",
    "summary": "Enquêtes, journalisation, réponse aux incidents, reprise et sécurité des personnes.",
    "cards": {
      "7a177a7b-f4c9-42dd-ba29-b3cd3adbd592": {
        "q": "Par quoi commence le processus de gestion des incidents CISSP de l'ISC2 ?",
        "a": "La détection, puis la réponse (confinement)",
        "x": "Détection, réponse, atténuation, signalement, reprise, remédiation, leçons apprises.",
        "wrong": [
          "La reprise, restaurer les systèmes après l'incident",
          "Les leçons apprises, examiner ce qui a mal tourné",
          "La remédiation, corriger la cause racine"
        ]
      },
      "6633dcad-b76f-4240-ba9c-d3873ec239b0": {
        "q": "Qu'est-ce que la règle de la meilleure preuve ?",
        "a": "Les tribunaux préfèrent les preuves originales aux copies",
        "x": "Les images forensiques aux empreintes vérifiées sont acceptées comme duplicatas.",
        "wrong": [
          "N'importe quelle preuve convient, copies ou originaux",
          "Uniquement les témoignages, ce que les gens disent au tribunal",
          "Uniquement les preuves numériques, fichiers et journaux seuls"
        ]
      },
      "75fa84b2-4dad-449e-b696-1b75b9f8c968": {
        "q": "Quel type de preuve est du ouï-dire ?",
        "a": "Une information de seconde main, sans connaissance directe",
        "x": "Les registres d'entreprise tenus dans le cours normal peuvent être une exception.",
        "wrong": [
          "Les preuves physiques, objets trouvés sur la scène",
          "Le témoignage direct, ce qu'un témoin a vu de ses propres yeux",
          "Les images forensiques, copies exactes des disques saisis, en soi"
        ]
      },
      "867857ed-83b6-4e63-8df8-c5a4f05fce01": {
        "q": "Quels sont les types d'enquête ?",
        "a": "Administrative, pénale, civile, réglementaire",
        "x": "Le pénal exige « hors de tout doute raisonnable » ; le civil, la « prépondérance de la preuve ».",
        "wrong": [
          "Uniquement les enquêtes internes et externes, dans cette plateforme",
          "Rouge et bleue",
          "Uniquement technique et juridique"
        ]
      },
      "03a1adef-18a0-4618-90f3-d626d6236fc9": {
        "q": "Restauration de sauvegarde complète, incrémentale ou différentielle ?",
        "a": "Complète + dernière différentielle, ou complète + chaque incrémentale depuis",
        "x": "Incrémentale : sauvegarde rapide, restauration lente. Différentielle : l'inverse.",
        "wrong": [
          "Toutes aussi rapides, quel que soit le type de sauvegarde",
          "La différentielle exige toutes les incrémentales depuis la complète",
          "L'incrémentale n'exige qu'un ensemble, le tout dernier"
        ]
      },
      "80c087e2-9794-4064-8abc-44d6f171ac15": {
        "q": "Quel test DR est le moins perturbateur ?",
        "a": "La revue de lecture / liste de contrôle",
        "x": "Puis la revue structurée (tabletop), la simulation, le parallèle et l'interruption complète.",
        "wrong": [
          "L'interruption complète, tout arrêter pour de vrai",
          "Le test en parallèle, reprendre en direct à côté de la production",
          "La simulation, s'entraîner à la reprise sans basculer"
        ]
      },
      "d0ad7832-c054-4bd2-bdfc-6fdbcb258ac5": {
        "q": "Quel test DR est le plus perturbateur (et risqué) ?",
        "a": "Le test d'interruption complète",
        "x": "La production bascule réellement ; faites-le rarement et prudemment.",
        "wrong": [
          "Le test en parallèle, l'exercice de reprise à côté de la production",
          "La table ronde, parcourir le plan ensemble",
          "La liste de contrôle, cocher des cases sur une page imprimée"
        ]
      },
      "aa5962bb-5d16-43d0-9de1-480829650288": {
        "q": "Qu'est-ce que la provocation (entrapment) par rapport à l'appât (enticement) ?",
        "a": "Induire un crime (illégal) ou attirer quelqu'un déjà décidé (légal)",
        "x": "Les pots de miel sont un appât s'ils sont bien utilisés.",
        "wrong": [
          "La provocation et l'appât sont la même infraction",
          "La provocation est légale, la police peut la pratiquer librement, pour ce réseau",
          "L'appât est illégal ; la provocation est légale"
        ]
      },
      "8b485b14-da7b-425f-8c4e-2719f7b95a1d": {
        "q": "Quelle est la séquence correcte de gestion des correctifs ?",
        "a": "Évaluer, tester, approuver, déployer, vérifier",
        "x": "Les correctifs d'urgence suivent quand même un processus de changement accéléré.",
        "wrong": [
          "Déployer, puis tester, corriger les problèmes ensuite",
          "Déployer partout immédiatement, puis tester",
          "Ne jamais corriger la production, la laisser telle quelle"
        ]
      },
      "17eff32a-3b7b-4e84-a0aa-3b8a229129ab": {
        "q": "Que fait une règle de corrélation SIEM ?",
        "a": "Elle relie des événements liés en une alerte significative",
        "x": "Par ex. des échecs de connexion suivis d'un succès depuis un nouveau pays.",
        "wrong": [
          "Elle bloque immédiatement le trafic en bordure du pare-feu, dans ce dispositif",
          "Elle chiffre les journaux pour que seuls les auditeurs puissent les lire",
          "Elle supprime les doublons pour économiser l'espace disque, dans ce flux de travail"
        ]
      },
      "0501fd0d-0dbd-4ce1-b598-31da794eae27": {
        "q": "Quel est un principe clé de sécurité du personnel pendant une urgence ?",
        "a": "Évacuer les gens d'abord ; les systèmes sont secondaires",
        "x": "Les portes se déverrouillent en cas de défaillance (fail safe) pour la sécurité des vies.",
        "wrong": [
          "Sauver les serveurs d'abord, les gens peuvent attendre",
          "Verrouiller toutes les portes pour que personne ne sorte, en usage normal",
          "Rester à son bureau et continuer à travailler calmement comme d'habitude"
        ]
      },
      "b7b3eba5-b5a4-4efc-a3c2-480275a6356c": {
        "q": "Quel est le rôle de la surveillance des sorties ?",
        "a": "Détecter les données qui quittent l'organisation, par ex. l'exfiltration",
        "x": "Le DLP, les journaux de proxy et NetFlow la soutiennent.",
        "wrong": [
          "Bloquer les analyses entrantes en bordure du pare-feu",
          "Surveiller la consommation électrique du centre de données",
          "Suivre les visiteurs qui s'enregistrent à l'accueil"
        ]
      }
    },
    "puzzles": {
      "ae9ab177-4952-4faa-95fb-79adeabf121e": {
        "prompt": "Classez les types de test DR du moins au plus perturbateur.",
        "x": "Ne lancez un test d'interruption complète que lorsque vous êtes confiant, et avec l'approbation de la direction.",
        "items": [
          "Liste de contrôle / revue de lecture",
          "Revue structurée (tabletop)",
          "Simulation",
          "Parallèle",
          "Interruption complète"
        ]
      }
    }
  },

  "cissp-d7b": {
    "title": "Domaine 7 : Opérations de sécurité en profondeur (13 %)",
    "summary": "Enquêtes et criminalistique numérique, journalisation et surveillance, configuration et opérations privilégiées, gestion des incidents, correctifs et changements, reprise et reprise après sinistre, sécurité physique et sécurité des personnes.",
    "cards": {
      "a0097b35-4159-46ad-b9c8-390e278bd413": {
        "q": "Un plan de continuité non testé se décrit le mieux comme quoi ?",
        "a": "Une hypothèse jusqu’à preuve par les exercices",
        "x": "Les exercices transforment les plans en capacité prouvée.",
        "wrong": ["Une garantie de reprise dans les objectifs", "Un artefact de conformité pour les dossiers, avec la décision consignée pour revue", "Un substitut aux tests de reprise"]
      },
      "7ad6adef-d1d2-4ecb-aa33-e1a4ef33cab3": {
        "q": "Les exercices BC doivent impliquer qui au-delà de l’IT ?",
        "a": "Unités métier pratiquant les contournements manuels",
        "x": "La continuité appartient au métier.",
        "wrong": ["Seuls les ingénieurs réseau répétant la bascule, avec la décision consignée pour revue", "Seuls les auditeurs relisant les documents", "Seuls les fournisseurs démontrant leurs outils"]
      },
      "d09cb0dc-c865-4a01-af8f-349268dfc4f8": {
        "q": "Un portable suspect est encore allumé, son volume chiffré déverrouillé et un logiciel malveillant en cours d'exécution. Que doivent capturer d'abord les intervenants ?",
        "a": "Capturer d'abord la mémoire volatile avant le disque ou l'arrêt",
        "x": "Objectif 7.1 : collectez par ordre de volatilité — registres et cache, mémoire, état du réseau et processus, puis disque, puis journaux distants. La mémoire peut contenir des clés et un logiciel malveillant en cours d'exécution qui disparaissent à l'extinction.",
        "wrong": [
          "Débrancher le câble d'alimentation et imager ensuite le disque à la place",
          "Lancer une analyse antivirus complète pour nettoyer d'abord la machine",
          "Copier très vite les documents visibles sur une clé USB amovible"
        ]
      },
      "1e16ce46-bf93-4831-939f-b7bff678f25b": {
        "q": "Un employé est soupçonné de voler des données et le service juridique veut garder les poursuites possibles. Quel traitement protège cette option ?",
        "a": "Préserver les preuves avec chaîne de possession ; impliquer tôt le juridique",
        "x": "Objectif 7.1 : les enquêtes administratives, pénales, civiles et réglementaires diffèrent par la charge de la preuve et le pouvoir d'agir. L'implication précoce du juridique, une possession documentée et des images forensiques hachées gardent les preuves recevables.",
        "wrong": [
          "Confronter l'employé sur-le-champ et exiger des aveux complets et écrits sur place",
          "Fouiller d'abord ses appareils personnels, puis demander au juridique",
          "Supprimer le compte et reconstruire le portable avant d'enquêter vraiment"
        ]
      },
      "2239ed5a-5173-4416-baae-7e3839a5073c": {
        "q": "Chaque serveur conserve sept jours de journaux locaux, mais les incidents surgissent au dixième jour. Quelle est la meilleure correction ?",
        "a": "Centraliser les journaux hors des hôtes, protégés et conservés plus longtemps",
        "x": "Objectif 7.2 : la gestion des journaux signifie un stockage central, à accès restreint et inviolable, aux horloges synchronisées et à la conservation adaptée au délai de détection — les journaux locaux sont perdus, écrasés ou modifiés par les attaquants.",
        "wrong": [
          "Augmenter la taille du disque local de chaque serveur ce trimestre-ci",
          "Demander aux administrateurs de relire les journaux locaux chaque jour ouvrable",
          "Compresser les anciens journaux pour passer de sept à quatorze jours"
        ]
      },
      "3e63ead6-c065-45b4-9b6e-7def08ce6a93": {
        "q": "Des identifiants valides téléchargent bien plus de données que leurs pairs, à des heures inhabituelles, vers une nouvelle destination externe. Quelle capacité convient le mieux ?",
        "a": "Référence UEBA, plus surveillance et alerte sur les flux sortants",
        "x": "Objectif 7.2 : l'analyse du comportement des utilisateurs et des entités signale l'écart par rapport à une référence ; la surveillance des flux sortants (DLP, proxy, NetFlow) observe les données qui partent. Les signatures ne peuvent pas juger un abus d'apparence autorisée.",
        "wrong": [
          "Une analyse antivirus par signatures de chaque fichier, toutes les heures",
          "Une formation de sensibilisation annuelle rappelant les règles de données",
          "Des règles de pare-feu périmétrique bloquant les balayages de ports entrants"
        ]
      },
      "d5f5d5f3-0938-422a-bab1-c919045a7f74": {
        "q": "Les serveurs ont dérivé de la construction approuvée et personne ne peut dire quels réglages ont changé, ni quand. Quelle mesure y répond ?",
        "a": "Références, provisionnement automatisé et détection de la dérive",
        "x": "Objectif 7.3 : la gestion des configurations, c'est le provisionnement depuis une référence connue, l'automatisation pour que les constructions se répètent et la détection continue de la dérive — un tableur de réglages manuels ne prouve rien.",
        "wrong": [
          "Documenter chaque serveur à la main dans un fichier tableur partagé",
          "Reconstruire chaque serveur de zéro une fois par an, selon le calendrier",
          "Donner aux administrateurs des droits locaux pour régler les systèmes"
        ]
      },
      "4dcbcaaf-38dd-4ef5-bfd1-71fa07eb6400": {
        "q": "Un administrateur demande, approuve et exécute entièrement seul les changements de production. Quel principe est enfreint ?",
        "a": "La séparation des tâches, avec accès privilégiés gérés et audités",
        "x": "Objectif 7.4 : concepts d'opérations fondamentales — moindre privilège et besoin d'en connaître, séparation des tâches, gestion des comptes privilégiés, rotation des postes et SLA. Personne ne devrait maîtriser seul un processus sensible de bout en bout.",
        "wrong": [
          "La rotation des postes, car les tâches devraient changer chaque trimestre",
          "Le besoin d'en connaître, car les administrateurs voient trop de systèmes",
          "Les congés obligatoires, car les congés devraient être pris chaque année"
        ]
      },
      "edac002a-492f-4a3f-837a-2547f797ba7d": {
        "q": "Les bandes de sauvegarde voyagent chaque semaine vers un stockage hors site dans une fourgonnette non verrouillée, sans suivi. Quelle protection convient le mieux ?",
        "a": "Chiffrer les supports, suivre la possession, transport verrouillé",
        "x": "Objectif 7.5 : la protection des ressources couvre la gestion des supports et les techniques de protection — marquage, inventaire, transport chiffré et verrouillé, stockage contrôlé et destruction vérifiée en fin de vie.",
        "wrong": [
          "Étiqueter clairement les bandes pour que les conducteurs sachent leur valeur",
          "Envoyer les bandes des jours variables pour déjouer les voleurs éventuels",
          "Garder une seconde copie sur site, dans la même baie de la salle serveur"
        ]
      },
      "347b7391-415d-434a-bfcb-8d469dd1ca36": {
        "q": "Un rançongiciel se propage entre les serveurs de fichiers et la détection vient de se déclencher. Que vient-il en premier dans la gestion des incidents ?",
        "a": "Confiner les systèmes touchés pour arrêter toute propagation ultérieure",
        "x": "Objectif 7.6 : détection, réponse (confinement), atténuation, signalement, reprise, correction, leçons apprises. Restaurer dans un réseau non confiné réinfecte la reprise.",
        "wrong": [
          "Restaurer immédiatement chaque serveur depuis les sauvegardes ce matin",
          "Publier d'abord un rapport de leçons apprises pour la direction aujourd'hui",
          "Reconstruire entièrement un serveur et le remettre en production aussitôt"
        ]
      },
      "03899ab0-af36-48ec-a555-aea56c7b4db6": {
        "q": "Le service est rétabli après un incident, mais la cause racine est toujours présente en production. Que reste-t-il dû ?",
        "a": "La correction et les leçons apprises, suivies jusqu'à fermeture",
        "x": "Objectif 7.6 : la reprise rétablit le service ; la correction élimine la cause ; les leçons apprises modifient le système pour qu'il ne se reproduise pas. Fermer au seul rétablissement garantit une répétition.",
        "wrong": [
          "Un communiqué annonçant que les systèmes sont de nouveau en ligne partout",
          "Fermer le ticket parce que les utilisateurs peuvent retravailler normalement",
          "Faire tourner l'astreinte pour qu'une autre équipe prenne le relais ensuite"
        ]
      },
      "3d0aabd4-2453-4713-8a70-7d12d1fbb24a": {
        "q": "Vous voulez une alerte précoce des attaquants qui sondent des adresses inutilisées, sans mettre la production en danger. Qu'est-ce qui convient le mieux ?",
        "a": "Un pot de miel ou un réseau de pots de miel isolé de la production",
        "x": "Objectif 7.7 : les mesures de détection et de prévention incluent pare-feu, IDS/IPS, listes d'autorisation et de blocage, services tiers, bac à sable, pots de miel, anti-logiciels malveillants et outils fondés sur l'IA. Un pot de miel n'a aucun utilisateur légitime, donc tout contact est un signal — correctement utilisé, c'est un appât, pas une provocation.",
        "wrong": [
          "Un pare-feu applicatif web devant le vrai portail web de l'entreprise",
          "Des agents anti-logiciels malveillants sur chaque serveur de production",
          "Une liste d'autorisation ne permettant que les applications approuvées"
        ]
      },
      "5bbc372b-128b-4604-aff6-b3412e59dd88": {
        "q": "Des exploits visent l'application web publique pendant que le pare-feu réseau ne voit que du HTTPS autorisé. Quelle mesure faut-il ajouter ?",
        "a": "Un WAF inspectant les requêtes applicatives à la recherche d'attaques",
        "x": "Objectif 7.7 : un pare-feu réseau ou nouvelle génération ne peut pas juger les attaques de la couche applicative dans le trafic permis ; un pare-feu applicatif web inspecte les requêtes, et l'emplacement de l'IDS/IPS doit voir le texte clair pour détecter.",
        "wrong": [
          "Un IDS réseau regardant chaque jour passer le trafic chiffré en transit",
          "Mettre en bac à sable les pièces jointes avant leur ouverture par les gens",
          "Mettre sur liste de blocage les pays n'ayant jamais envoyé de clients, par ce moyen"
        ]
      },
      "a0f75651-da7e-4b56-9c3a-d9af2c7e7753": {
        "q": "Un correctif critique casse une application héritée aux tests, et la faille est exposée à Internet. Quelle est la réponse managériale ?",
        "a": "Accélérer un contournement, des mesures compensatoires, une échéance",
        "x": "Objectif 7.8 : la gestion des correctifs et des vulnérabilités priorise selon l'exploitabilité et l'exposition, teste de façon proportionnée et ne saute jamais en silence — une exposition incorrigible reçoit des mesures compensatoires, un propriétaire et une expiration.",
        "wrong": [
          "Déployer sans test partout ce soir et accepter le risque de panne totale",
          "Sauter le correctif pour toujours parce que l'application est héritée",
          "Attendre la prochaine fenêtre trimestrielle sans rien dire entre-temps"
        ]
      },
      "2789fbf5-b8a6-4592-9b73-e9b5e342a9fe": {
        "q": "Un correctif d'urgence est nécessaire à 2 heures du matin et le comité des changements se réunit chaque semaine. Quelle est la bonne approche ?",
        "a": "Utiliser le chemin de changement d'urgence accéléré, documenter après",
        "x": "Objectif 7.9 : la gestion des changements s'applique même en urgence — impact évalué, approbation accélérée, retour arrière planifié, documentation complétée ensuite. Accéléré n'est jamais synonyme de sauté.",
        "wrong": [
          "Sauter entièrement la maîtrise des changements parce qu'il est tard",
          "Attendre une semaine le comité pendant que la panne se poursuit encore",
          "Laisser l'ingénieur déployer et ne le dire à personne avant le matin, pour l'usage quotidien"
        ]
      },
      "a0bb46fb-9781-4af5-b9bd-cf4881ad3650": {
        "q": "Un rançongiciel a chiffré la production et les sauvegardes en ligne accessibles depuis elle. Quelle stratégie de sauvegarde aurait le plus aidé ?",
        "a": "Des copies immuables ou hors ligne, restaurations testées, hors site",
        "x": "Objectif 7.10 : les stratégies de reprise combinent stockage des sauvegardes (cloud, sur site, hors site), copies immuables ou hors ligne qu'un attaquant ne peut pas chiffrer, et tests de restauration — une sauvegarde non testée est un espoir, pas une mesure.",
        "wrong": [
          "Des tâches de sauvegarde plus rapides, chaque heure, sur le même stockage",
          "Des disques de sauvegarde plus grands pour plus d'instantanés sur la baie",
          "Ne sauvegarder que les serveurs de fichiers, en sautant les bases de données"
        ]
      },
      "278ada1d-d619-4809-a8c9-7c083cd0d393": {
        "q": "L'entreprise tolère des heures d'indisponibilité, pas des jours, mais ne peut pas financer un site entièrement en miroir. Quel site de reprise convient ?",
        "a": "Un site tiède : matériel prêt, données restaurées à l'arrivée",
        "x": "Objectif 7.10 : les sites froids sont de l'espace vide, les sites tièdes contiennent le matériel en attente des données et du personnel, les sites chauds tournent en miroir et prêts ; les accords réciproques et les sites de traitement multiples échangent coût contre temps de reprise, aux côtés de la haute disponibilité, de la qualité de service et de la tolérance aux pannes.",
        "wrong": [
          "Un site froid, espace vide sans aucun matériel encore installé dedans",
          "Un site chaud entièrement en miroir, prêt pour un basculement instantané",
          "Un accord réciproque avec un concurrent de l'autre côté de la rue"
        ]
      },
      "9e0b9d6a-7394-4b25-8d8e-083478c693cf": {
        "q": "Une inondation ferme le siège et les systèmes sont à l'arrêt. Qui déclare le sinistre, et qu'est-ce qui guide les premières heures ?",
        "a": "La direction autorisée déclare ; sécurité, communications, évaluation d'abord",
        "x": "Objectif 7.11 : les processus de reprise après sinistre enchaînent réponse, sécurité des personnes, communications, évaluation, restauration, formation et sensibilisation. Le pouvoir de déclaration est nommé à l'avance, et les personnes passent avant les systèmes.",
        "wrong": [
          "L'informatique déclare seule et restaure les serveurs avant de prévenir le personnel",
          "Les installations déclarent et ne visent qu'à réparer le bâtiment touché",
          "Les fournisseurs déclarent et décident des fonctions à reprendre d'abord"
        ]
      },
      "43706c67-b7e2-43d4-8745-322fe3c4296c": {
        "q": "La direction veut confiance dans le plan de reprise après sinistre sans risquer la production. Quelle séquence de tests est juste ?",
        "a": "Relecture, revue sur table, simulation, puis test en parallèle seulement",
        "x": "Objectif 7.12 : les tests du plan de reprise montent en réalisme et en perturbation — relecture (liste de contrôle), revue sur table, simulation, parallèle, et seulement rarement l'interruption complète, où la production bascule réellement.",
        "wrong": [
          "Interruption complète d'abord, puis revue sur table si des problèmes surgissent",
          "Test en parallèle d'abord, puis lire le plan s'il reste du temps ensuite, dans cette architecture",
          "Simulation seulement, répétée jusqu'à ce que l'équipe mémorise le plan"
        ]
      },
      "5733f021-ddbc-459b-a6a5-4f83c4a6bf41": {
        "q": "L'informatique peut restaurer les systèmes en quatre heures, mais aucun employé ne peut atteindre le bâtiment pour les utiliser. Qu'ajoute la continuité d'activité ?",
        "a": "Des dispositions de travail alternatives pour les fonctions critiques",
        "x": "Objectif 7.13 : la planification et les exercices de continuité d'activité maintiennent les fonctions critiques — personnes, locaux, fournisseurs et communications — pendant que la reprise après sinistre restaure l'informatique. Un système récupéré que personne ne peut atteindre ne récupère rien.",
        "wrong": [
          "Des serveurs plus rapides pour que les systèmes restaurés répondent vite",
          "Plus de copies de sauvegarde stockées dans le même bâtiment du siège",
          "Une politique de pare-feu plus stricte pour le segment réseau récupéré"
        ]
      },
      "fb61f6da-267f-46d0-ba56-221b2876dc4b": {
        "q": "Le talonnage à la porte du centre de données est fréquent au changement d'équipe. Quelle paire de mesures le traite directement ?",
        "a": "Sas d'accès à portes verrouillées entre elles et contrôles par gardes",
        "x": "Objectif 7.14 : la sécurité physique superpose mesures périmétriques (clôtures, éclairage, gardes, barrières) et mesures internes (serrures, sas anti-talonnage, caméras, alarmes). Enregistrer un talonneur est de la détection ; des portes verrouillées entre elles empêchent l'entrée.",
        "wrong": [
          "Une politique de mots de passe plus forte pour les comptes administrateurs",
          "Des caméras filmant la porte, revues seulement après un incident survenu",
          "Une signalétique demandant poliment de ne pas tenir les portes aux inconnus"
        ]
      },
      "d5621f2a-8499-409b-8d66-28baabdea66b": {
        "q": "Une alarme incendie retentit pendant une intrusion suspectée dans la salle des serveurs. Quelle est la première priorité ?",
        "a": "Évacuer les personnes en sécurité ; systèmes et preuves ensuite",
        "x": "Objectif 7.15 : sécurité des personnes — sécurité des déplacements, formation et sensibilisation, gestion des urgences et procédures de contrainte. La protection de la vie prime sur les systèmes, les données et les preuves ; les portes des voies d'évacuation se déverrouillent en cas de défaillance (fail safe).",
        "wrong": [
          "Enfermer le personnel jusqu'à ce que l'intrus soit identifié et arrêté",
          "Éteindre d'abord les serveurs pour qu'aucune donnée ne soit volée",
          "Faire taire l'alarme pour entendre l'intrus se déplacer dans la salle"
        ]
      }
    }
  },
  "cissp-d8": {
    "title": "Domaine 8 : Sécurité du développement logiciel (10 %)",
    "summary": "SDLC, DevSecOps, codage sécurisé et acquisition de logiciels.",
    "cards": {
      "d1d86b51-c40f-42ce-8390-b8c19163f9de": {
        "q": "Quand la sécurité doit-elle être intégrée au SDLC ?",
        "a": "Dès le tout début : exigences et conception",
        "x": "Corriger les failles plus tard coûte beaucoup plus cher. « Shift left ».",
        "wrong": [
          "Après le déploiement, une fois que les utilisateurs ont trouvé des bogues",
          "Uniquement aux tests, juste avant le jour de sortie",
          "À la fin du projet, après que tout est livré"
        ]
      },
      "9dbaa052-ba2d-4c0a-8401-cc88245b550c": {
        "q": "Que mesure le modèle SAMM ou BSIMM ?",
        "a": "La maturité du programme de sécurité logicielle",
        "x": "OWASP SAMM est ouvert ; BSIMM est descriptif, fondé sur de vraies entreprises.",
        "wrong": [
          "La vitesse du code, la rapidité d'exécution du logiciel",
          "Les scores CVSS, qui notent chaque vulnérabilité trouvée",
          "Les coûts cloud, le montant de la facture d'hébergement"
        ]
      },
      "a2f4c608-cbc0-491d-ac06-4f1d2b6143db": {
        "q": "Quel est le niveau de maturité CMMI pour « optimisation » ?",
        "a": "Niveau 5 (comme indiqué)",
        "x": "1 Initial, 2 Géré, 3 Défini, 4 Géré quantitativement, 5 En optimisation.",
        "wrong": [
          "Niveau 3",
          "Niveau 4",
          "Niveau 1"
        ]
      },
      "334fe4b8-f092-4038-ae1a-929e680fd7be": {
        "q": "Qu'est-ce que DevSecOps ?",
        "a": "Intégrer une sécurité automatisée dans les pipelines DevOps, au quotidien",
        "x": "SAST, SCA, DAST, analyse IaC et analyse des secrets en CI/CD.",
        "wrong": [
          "Une équipe de sécurité séparée travaillant en isolement",
          "Des revues de code manuelles seulement, sans automatisation dans le pipeline",
          "Un fournisseur cloud qui héberge les serveurs de build"
        ]
      },
      "9154ee93-d2c3-40ca-af42-6e7b89ec6874": {
        "q": "Qu'est-ce que l'analyse de composition logicielle (SCA) ?",
        "a": "Identifier les composants tiers et leurs vulnérabilités connues",
        "x": "Elle produit ou consomme des SBOM.",
        "wrong": [
          "La revue statique du code, lire tout le code source à l'œil attentivement",
          "Le test de charge, marteler l'application avec un trafic lourd d'abord",
          "Un test d'intrusion contre les systèmes et serveurs de production"
        ]
      },
      "0ac2d80a-0938-4b12-85e3-87e8632c6f21": {
        "q": "Qu'est-ce qu'un objet polymorphe par rapport à la polyinstanciation ?",
        "a": "Même interface, comportement différent ; plusieurs versions de données par habilitation",
        "x": "La polyinstanciation empêche l'inférence dans les bases MAC.",
        "wrong": [
          "Les deux termes décrivent exactement la même idée",
          "Deux types de logiciels malveillants, virus et chevaux de Troie ensemble",
          "Deux jointures SQL, interne et externe, combinées ensemble"
        ]
      },
      "76097666-9a66-49b8-b83c-75da5351534a": {
        "q": "Quel est un risque majeur de sécurité des API ?",
        "a": "L'autorisation au niveau objet cassée (BOLA)",
        "x": "OWASP API Top 10 n° 1 : vérifiez que l'appelant possède chaque objet.",
        "wrong": [
          "Des réponses lentes, des pages qui prennent trop de temps à charger",
          "Trop de points de terminaison, plus que quiconque peut compter",
          "Le format JSON, la façon dont les données sont structurées"
        ]
      },
      "105b5eb3-0e02-4386-bc0b-14b5f10899df": {
        "q": "Qu'est-ce que le séquestre de code ?",
        "a": "Un tiers détient le code source en cas de défaillance du fournisseur",
        "x": "Il protège les acheteurs de logiciels commerciaux critiques.",
        "wrong": [
          "Chiffrer le code source au repos dans le dépôt",
          "La signature de code, qui prouve qui a construit le fichier binaire, dans la plupart des cas",
          "Mettre le code en open source pour que quiconque l'utilise librement, dans cette conception"
        ]
      },
      "61b793a8-c195-4723-893b-b7bac47a3719": {
        "q": "Que garantit une transaction de base de données ACID ?",
        "a": "Atomicité, cohérence, isolation, durabilité",
        "x": "Elle assure l'intégrité des transactions.",
        "wrong": [
          "Disponibilité, confidentialité, intégrité, durabilité",
          "Accès, contrôle, identité, données",
          "Audit, conformité, intégrité, suppression, en principe"
        ]
      },
      "2ddec9f1-2f14-4f01-9034-d9dc3aeee747": {
        "q": "Quel est le risque des assistants de codage IA dans le SDLC ?",
        "a": "Du code non sécurisé ou problématique côté licence accepté sans revue",
        "x": "Gardez la revue humaine, le SAST et le SCA sur le code généré.",
        "wrong": [
          "Ils tapent trop vite pour qu'un humain suive",
          "Ils ne coûtent rien, entièrement gratuits pour toujours",
          "Ils ne peuvent pas écrire de tests, seulement du code de production pour l'application"
        ]
      },
      "d8c01993-1b6e-4d2f-aed7-5933a72f7468": {
        "q": "Qu'est-ce qu'un bac à sable (sandbox) en sécurité logicielle ?",
        "a": "Un environnement restreint pour du code non fiable",
        "x": "Les navigateurs isolent les onglets ; les applications mobiles sont isolées.",
        "wrong": [
          "Une base de test avec des copies des données de production",
          "Un dépôt de code détenant chaque version jamais écrite",
          "Un débogueur qui parcourt le code pas à pas"
        ]
      },
      "13fbe26f-8b52-4e12-adbe-dfb46787810c": {
        "q": "Que faut-il évaluer dans un logiciel acquis (tiers) ?",
        "a": "Exigences de sécurité, pratiques du fournisseur et obligations contractuelles",
        "x": "Y compris le SaaS : examinez les rapports SOC 2 et les conditions de traitement des données.",
        "wrong": [
          "Uniquement le prix, le coût annuel de la licence",
          "Uniquement les fonctionnalités, ce que l'outil peut faire pour nous",
          "Rien s'il est populaire — tout le monde l'utilise déjà, donc il doit être sûr, à cette fin"
        ]
      },
      "09e7903d-26c3-4366-8f76-9d3c48ae0ba6": {
        "q": "Qu'est-ce que le modèle en cascade (waterfall) ?",
        "a": "Des phases séquentielles, chacune se terminant avant la suivante",
        "x": "Exigences, conception, mise en œuvre, vérification, maintenance ; revenir aux phases antérieures coûte cher.",
        "wrong": [
          "Des sprints itératifs, cycles courts avec démos régulières",
          "Tout en parallèle, toutes les phases en même temps",
          "Construire d'abord et planifier en avançant"
        ]
      },
      "74bceb38-abe3-4159-bf84-83b3a00c2f87": {
        "q": "Qu'est-ce que le développement agile ?",
        "a": "Une livraison itérative et incrémentale avec une collaboration étroite du client",
        "x": "Un logiciel fonctionnel en cycles courts ; les exigences évoluent avec les retours.",
        "wrong": [
          "Un développement sans documentation d'aucune sorte",
          "Une seule grande sortie à la toute fin",
          "La cascade avec des réunions, les mêmes phases renommées"
        ]
      },
      "0286888d-bbf2-4542-b128-6b1a1c2420c5": {
        "q": "Quelles sont les responsabilités (rôles) Scrum ?",
        "a": "Product Owner, Scrum Master et les Développeurs",
        "x": "Le Guide Scrum (2020) nomme trois responsabilités : le Product Owner ordonne le backlog, le Scrum Master retire les obstacles et les Développeurs construisent chaque incrément.",
        "wrong": [
          "Manager, testeur, client — le trio projet habituel",
          "Admin, utilisateur, auditeur — le trio des opérations ensemble",
          "PDG, directeur technique, RSSI — toute l'équipe de direction ensemble"
        ]
      },
      "eefa6fb8-a5c4-42f3-9cbe-33acc058b325": {
        "q": "Quelles sont les cérémonies Scrum ?",
        "a": "Sprint Planning, Daily Scrum, Sprint Review et Sprint Retrospective",
        "x": "Le Guide Scrum (2020) les appelle des événements. Les quatre ont lieu dans le Sprint, qui est lui-même l'événement conteneur.",
        "wrong": [
          "Les évaluations annuelles, une fois par an avec les RH",
          "Les comités consultatifs de changement, qui approuvent formellement chaque changement de production",
          "Les tests d'intrusion, attaquer le système pour de vrai"
        ]
      },
      "74ec406b-642d-49b0-8b1c-0d37bd03917a": {
        "q": "Qu'est-ce que le modèle en spirale ?",
        "a": "Un développement itératif avec analyse des risques à chaque cycle",
        "x": "Chaque boucle : planifier, évaluer le risque, concevoir, évaluer. Bon pour les grands projets risqués.",
        "wrong": [
          "Une stratégie de sauvegarde pour restaurer vite les données perdues",
          "Une topologie réseau, la façon dont les appareils sont connectés",
          "Un type de logiciel malveillant qui infecte silencieusement les documents de bureau"
        ]
      },
      "82c5e673-9d0c-4835-a5b6-b1278aee5ab6": {
        "q": "Qu'est-ce que le RAD (développement rapide d'applications) ?",
        "a": "Piloté par prototypes, itérations rapides, forte implication des utilisateurs",
        "x": "La vitesse s'accompagne d'un risque de mesures de sécurité faibles si elles ne sont pas conçues dès le départ.",
        "wrong": [
          "Un protocole de routage pour échanger les routes réseau",
          "Une méthode de sauvegarde pour copier les données chaque nuit",
          "Un ensemble de règles de pare-feu qui bloque tout trafic indésirable en bordure"
        ]
      },
      "3c429113-6ca0-43f2-8821-e2326d8a1575": {
        "q": "SAST ou DAST ?",
        "a": "Le SAST lit le code source ; le DAST teste l'application en cours d'exécution",
        "x": "Le SAST trouve les failles tôt ; le DAST trouve les problèmes d'exécution que le SAST ne peut pas voir. Utilisez les deux.",
        "wrong": [
          "Le SAST et le DAST sont le même test",
          "Le SAST teste les réseaux pour les ports et services ouverts",
          "Le DAST lit le code source ; le SAST teste l'application en cours d'exécution, dans le cas présent"
        ]
      },
      "2968ba4b-c272-4d59-9bc7-2858e0723dfa": {
        "q": "Cascade ou agile : où s'insère la sécurité ?",
        "a": "Cascade : des jalons par phase ; agile : chaque sprint",
        "x": "Dans les deux cas, la sécurité est continue, pas une phase finale.",
        "wrong": [
          "Uniquement en cascade, jamais dans un projet agile",
          "Uniquement en agile, jamais dans un projet en cascade, dans le cas décrit",
          "La sécurité ne s'insère dans aucun, elle vient toujours après la livraison"
        ]
      },
      "5f2f1e2c-860c-4e49-8d99-4820f890e47a": {
        "q": "Qu'est-ce que la « définition de terminé » du point de vue sécurité ?",
        "a": "Des critères d'acceptation incluant les contrôles de sécurité",
        "x": "Elle fait de la sécurité un jalon de sortie dans les équipes agiles.",
        "wrong": [
          "Le code compile proprement, sans erreurs du compilateur",
          "Des tests existent, au moins quelques-uns",
          "La démo a l'air bien, les écrans sont soignés"
        ]
      },
      "fe75cec5-0082-48ac-834e-0a3ddb54ab8d": {
        "q": "Qu'est-ce qu'un champion de la sécurité ?",
        "a": "Un développeur qui promeut les pratiques sécurisées dans son équipe",
        "x": "Il fait passer l'AppSec à l'échelle en intégrant les connaissances de sécurité dans chaque équipe.",
        "wrong": [
          "Le RSSI, le dirigeant responsable de la sécurité globale",
          "Un testeur d'intrusion, qui attaque les systèmes pour trouver leurs failles",
          "Un administrateur de pare-feu qui examine les changements de règles, pour cette application"
        ]
      }
    },
    "puzzles": {
      "a163d6db-d3f3-4fe5-8e68-423b44b043de": {
        "prompt": "Classez les niveaux de maturité CMMI de 1 à 5.",
        "x": "La maturité passe du travail ad hoc à des processus mesurés et en amélioration continue.",
        "items": [
          "Initial",
          "Géré",
          "Défini",
          "Géré quantitativement",
          "En optimisation"
        ]
      }
    }
  },
  "cissp-d8b": {
    "title": "Domaine 8 : Sécurité du développement logiciel en profondeur (10 %)",
    "summary": "SDLC sécurisé et DevSecOps, dépôts de code et chaîne d'approvisionnement, codage sécurisé et API, bases de données, code malveillant et sécurité de l'IA et de l'apprentissage automatique.",
    "cards": {
      "42a56e4b-97ee-4036-83f3-7e13229ac2ae": {
        "q": "La revue de sécurité n'a lieu que la semaine avant la publication, et les défauts de conception continuent d'être livrés. Quel est le meilleur changement ?",
        "a": "Déplacer modélisation des menaces et exigences de sécurité dans la conception",
        "x": "Les défauts décidés à la conception sont les moins coûteux à y corriger. Une revue tardive ne peut se payer que des corrections cosmétiques ; les exigences de sécurité, les cas d'abus et la modélisation des menaces appartiennent donc aux exigences et à la conception.",
        "wrong": [
          "Ajouter un test d'intrusion plus long juste avant chaque date de publication prévue",
          "Embaucher plus de testeurs pour vérifier plus durement le produit fini",
          "Geler toutes les fonctionnalités plus tôt pour donner plus de temps aux tests, pour ce système"
        ]
      },
      "4bbc28c8-6a7a-4d10-9c09-65f42dd718ac": {
        "q": "Une équipe agile dit que la sécurité ralentit les sprints, et les récits ne portent aucun critère de sécurité. Quel est le meilleur geste managérial ?",
        "a": "Ajouter des critères de sécurité à la définition du terminé",
        "x": "L'agile prend la sécurité en petits morceaux : critères d'acceptation dans les récits et une définition du terminé qui inclut revue, analyse et tests. Un sprint de durcissement reporté est rarement planifié.",
        "wrong": [
          "Lancer un grand audit de sécurité à la fin de chaque trimestre complet",
          "Laisser chaque développeur décider seul de la sécurité de chaque récit",
          "Déplacer toutes les vérifications vers un sprint de durcissement séparé"
        ]
      },
      "ef5b1093-ede6-4171-b799-0308ac841859": {
        "q": "La direction veut une feuille de route de sécurité logicielle et une comparaison avec les entreprises pairs. Quelle paire convient ?",
        "a": "SAMM pour la feuille de route, BSIMM pour comparer aux pairs",
        "x": "OWASP SAMM est une feuille de route de maturité ouverte et prescriptive ; BSIMM décrit ce que les entreprises réelles font, donc il sert de référence comparative. CMMI évalue la maturité des processus et ne prouve rien par lui-même sur le code sécurisé.",
        "wrong": [
          "Utiliser le niveau cinq de CMMI comme preuve que le code est sûr",
          "Compter chaque mois les vulnérabilités corrigées comme preuve de maturité",
          "Demander aux auditeurs de noter les développeurs sur leur vitesse de code"
        ]
      },
      "992284b6-1467-45d1-80b0-4ed93801deb6": {
        "q": "Les développeurs copient la base de données de production dans l'environnement de test pour des données réalistes. Quelle est la meilleure réponse ?",
        "a": "Masquer ou synthétiser les données de test ; production maîtrisée",
        "x": "Une copie de test détenant de vrais dossiers clients est une violation de production derrière des mesures plus faibles. Le masquage ou les données synthétiques donnent du réalisme sans exposer les données de production.",
        "wrong": [
          "L'autoriser, puisque les développeurs ont déjà accès à la production",
          "Chiffrer la copie et envoyer la clé par courriel au chef d'équipe, en exploitation courante",
          "Ne copier que le vendredi et tout supprimer chaque lundi matin ensuite"
        ]
      },
      "002ad14f-e883-4485-b4ee-588460bb651e": {
        "q": "Des clés cloud codées en dur sont trouvées dans tout l'historique du dépôt. Quelle est la réponse correcte ?",
        "a": "Révoquer et renouveler les secrets, puis purger et ajouter l'analyse",
        "x": "Tout ce qui est commité doit être traité comme compromis : révoquez et renouvelez d'abord, puis purgez l'historique, déplacez les secrets dans un coffre et bloquez les poussées par l'analyse des secrets.",
        "wrong": [
          "Supprimer le fichier dans un nouveau commit et passer discrètement outre",
          "Rendre le dépôt privé et continuer à utiliser les mêmes clés cloud",
          "Renommer les variables pour que les analyseurs cessent de les signaler"
        ]
      },
      "7062d4c9-28d0-4ff2-8979-86abff077bd1": {
        "q": "Une dépendance avec une vulnérabilité critique connue n'a ni propriétaire ni date de correctif. Quelle est la meilleure mesure ?",
        "a": "La suivre dans le SBOM, avec propriétaire et échéance de correctif",
        "x": "L'analyse de composition logicielle plus un SBOM transforme les défauts de la chaîne d'approvisionnement en travail possédé et daté. Cacher l'alerte ou épingler pour toujours échange une vulnérabilité connue contre de la commodité.",
        "wrong": [
          "Attendre la prochaine version majeure pour tout mettre à jour en bloc",
          "Retirer l'alerte de l'analyseur pour que le tableau de bord reste vert",
          "Épingler l'ancienne version pour toujours afin d'éviter les ruptures"
        ]
      },
      "4f251e6f-6062-4ed2-b186-710e965107f9": {
        "q": "Le SAST rapporte propre, mais un test d'intrusion trouve un défaut d'autorisation à l'exécution. Quelle est la leçon ?",
        "a": "L'analyse statique ne prouve pas la logique d'autorisation à l'exécution",
        "x": "Chaque technique prouve une tranche différente : le SAST trouve les motifs dangereux dans le source, tandis que la logique d'autorisation, la configuration et le comportement à l'exécution exigent DAST, revue et test d'intrusion.",
        "wrong": [
          "Les outils SAST sont inutiles et devraient être entièrement retirés partout",
          "Les testeurs d'intrusion ne devraient retester que ce que l'analyseur signale",
          "Des analyses propres signifient que la publication n'exige plus de tests, avec cette approche"
        ]
      },
      "148336bc-7e98-47fe-9849-b86df5b36e26": {
        "q": "Les développeurs déploient directement en production depuis des portables, avec des identifiants partagés. Quelle est la meilleure correction ?",
        "a": "Ne déployer que via CI/CD, avec une identité individuelle et auditée",
        "x": "Le pipeline est une infrastructure de production : il déploie avec sa propre identité auditée, gardé par les tests et les analyses. Des identifiants de portable partagés détruisent l'attribution et contournent chaque porte.",
        "wrong": [
          "Partager un mot de passe plus fort entre les seuls développeurs seniors",
          "Autoriser les déploiements de portable le vendredi, trafic plus faible",
          "Consigner les déploiements dans un tableur mis à jour chaque semaine, dans ce cadre"
        ]
      },
      "40072425-05d4-4679-9140-495ffb35d326": {
        "q": "Les journaux applicatifs contiennent mots de passe et jetons de session, stockés sur chaque serveur. Quelle est la meilleure réponse ?",
        "a": "Cesser de journaliser les secrets ; protéger et centraliser le magasin",
        "x": "Les journaux appartiennent à un magasin central, à accès restreint et inviolable, et ne doivent jamais contenir de secrets — sinon le magasin de journaux devient lui-même la violation.",
        "wrong": [
          "Conserver les journaux plus longtemps pour enquêter plus facilement ensuite",
          "Restreindre l'accès aux journaux aux développeurs ayant écrit le code",
          "Compresser les anciens journaux pour que les secrets prennent moins de place"
        ]
      },
      "642e2a07-1067-4ede-983f-a4c23efbbf2f": {
        "q": "Les tickets de vulnérabilité ferment vite mais se rouvrent sans cesse après la publication. Quel indicateur dit vrai ?",
        "a": "Suivre réouvertures et défauts échappés, pas la vitesse de fermeture",
        "x": "La vitesse de fermeture seule récompense les corrections superficielles. Les défauts échappés, les taux de réouverture et le temps de correction par gravité montrent si les corrections tiennent réellement.",
        "wrong": [
          "Récompenser les équipes qui ferment les tickets en un jour ouvrable",
          "Ne rapporter chaque mois que les constats critiques à la haute direction",
          "Fermer automatiquement les constats après trente jours calmes écoulés"
        ]
      },
      "e12c4a1f-acbf-4153-80a8-35af38085ae1": {
        "q": "À quoi sert réellement le test par fuzzing dans un programme de développement sécurisé ?",
        "a": "Nourrir d'entrées mal formées pour trouver plantages et défauts d'analyseur",
        "x": "Le fuzzing lance des entrées mal formées et inattendues sur les analyseurs syntaxiques et les interfaces pour faire surgir plantages, défauts de mémoire et cas non gérés que les tests normaux n'atteignent jamais.",
        "wrong": [
          "Chiffrer le trafic de test pour que les attaquants ne lisent pas les charges",
          "Vérifier que chaque fonction a un cas de test unitaire correspondant",
          "Mesurer le temps de réponse sous une lourde charge d'utilisateurs simulée, de cette manière"
        ]
      },
      "bafa2c07-a272-4c11-b1bd-c98d46093921": {
        "q": "Pour tenir une échéance, un développeur approuve et fusionne sa propre demande de tirage (pull request). Quelle est la meilleure réponse managériale ?",
        "a": "Exiger une revue indépendante ; les auteurs n'approuvent jamais les leurs",
        "x": "La preuve de revue dépend de l'indépendance. La protection des branches devrait imposer une seconde paire d'yeux ; la pression des échéances est exactement le moment où l'auto-approbation fait ses dégâts.",
        "wrong": [
          "Autoriser l'auto-approbation quand le changement semble petit et sûr",
          "Laisser le serveur de construction approuver après des tests propres",
          "Relire le code après la publication si les utilisateurs signalent des soucis"
        ]
      },
      "e8286e14-ee6b-4168-9c97-4f0c063dbf13": {
        "q": "Une bibliothèque libre populaire est maintenue par un seul bénévole et n'a rien publié depuis deux ans. Quelle est la meilleure approche ?",
        "a": "Évaluer la maintenance, planifier remplacement ou bifurcation (fork)",
        "x": "L'évaluation du logiciel libre pèse licence, activité des mainteneurs, cadence de publication et réponse aux vulnérabilités. Une dépendance porteuse sans mainteneur a besoin d'un plan de remplacement ou de bifurcation (fork).",
        "wrong": [
          "L'adopter quand même parce que la licence ne coûte rien à l'entreprise",
          "Intégrer le code au produit et ne plus jamais le relire après adoption",
          "Cacher son usage pour que les auditeurs ne posent pas de questions"
        ]
      },
      "61531c5f-ef1b-495b-9680-8fbd3f66d004": {
        "q": "Un fournisseur de logiciel commercial critique refuse de partager la moindre pratique de sécurité. Quelle est la meilleure décision ?",
        "a": "Exiger preuves et clauses contractuelles, ou choisir un autre fournisseur",
        "x": "Les logiciels acquis héritent du cycle de vie du fournisseur. Sans preuves, engagements de divulgation ni clauses contractuelles, les options honnêtes sont des mesures compensatoires avec acceptation formelle, ou un autre fournisseur.",
        "wrong": [
          "Accepter l'assurance verbale de l'équipe de vente et aller de l'avant sans preuve",
          "L'acheter et ne compter que sur les mesures périmétriques de sécurité",
          "Sauter l'évaluation parce qu'un logiciel commercial est toujours sûr"
        ]
      },
      "14756f10-f955-4a14-a852-1661f8a66876": {
        "q": "Un produit SaaS traitera des données clients. Que faut-il examiner avant l'adoption ?",
        "a": "Examiner SOC 2, données, sous-traitants et conditions de sortie",
        "x": "Les services gérés déplacent les opérations, pas la responsabilité ultime. Examinez les rapports d'assurance, le traitement des données, les sous-traitants, les identifiants d'intégration et la façon dont les données reviennent à la sortie.",
        "wrong": [
          "Vérifier la page des prix et le tableau comparatif complet des fonctions",
          "Demander si l'interface prend en charge le mode sombre pour le personnel",
          "Confirmer que le bureau du fournisseur est dans le même fuseau horaire"
        ]
      },
      "17e25e68-dad2-40d8-80ed-349145082a6a": {
        "q": "Un assistant de code par IA génère du code que les développeurs fusionnent sans revue. Quelle est la mesure contre ce risque ?",
        "a": "Traiter le code généré comme non fiable : le relire, l'analyser, le tester",
        "x": "Le code généré peut porter des motifs non sûrs, des problèmes de licence et des dépendances inventées. Il passe la même revue, la même analyse et les mêmes tests que le code humain ; la responsabilité incombe à celui qui fusionne.",
        "wrong": [
          "Lui faire confiance, car le modèle s'est entraîné sur des millions d'exemples",
          "Fusionner plus vite et ne corriger que si les utilisateurs se plaignent",
          "Interdire tout outillage et revenir à écrire le code uniquement à la main, dans l'ensemble"
        ]
      },
      "de8ab2ae-b814-4421-9f86-bbe876572db6": {
        "q": "Quelle est la défense principale correcte contre l'injection SQL dans le code applicatif ?",
        "a": "Utiliser des requêtes paramétrées pour chaque appel de base de données",
        "x": "Les requêtes paramétrées séparent le code des données par construction. Les listes de blocage, les tables renommées et les erreurs cachées sont des couches cosmétiques qu'un attaquant contourne.",
        "wrong": [
          "Bloquer le mot SELECT dans chaque champ de saisie utilisateur, toujours",
          "Cacher les erreurs de base de données derrière une page d'erreur générique",
          "Renommer les tables pour que les attaquants ne devinent pas leurs noms, en général"
        ]
      },
      "161f0222-fa40-4a37-bc50-9209b77ea123": {
        "q": "Changer l'identifiant d'enregistrement dans une URL d'API rend les enregistrements d'autres clients. Quel est le défaut, et la correction ?",
        "a": "Vérifier la propriété de l'objet côté serveur, à chaque requête reçue",
        "x": "C'est l'autorisation défaillante au niveau de l'objet : l'authentification a passé, mais le serveur n'a jamais vérifié que l'appelant est propriétaire de l'objet. Des identifiants impossibles à deviner relèvent de l'obscurité, pas de l'autorisation.",
        "wrong": [
          "Utiliser dans chaque URL des identifiants plus longs et difficiles à deviner",
          "Cacher l'identifiant dans un témoin (cookie) plutôt que dans l'URL",
          "Avertir les utilisateurs, dans les conditions, de ne pas toucher aux autres"
        ]
      },
      "77e87ee4-86c6-4a96-8f4f-8dfaedfde7ab": {
        "q": "Un analyste déduit des salaires individuels de requêtes de base de données agrégées permises. Quelles mesures conviennent ?",
        "a": "Appliquer limites d'agrégation, vues restreintes et polyinstanciation",
        "x": "Les attaques par inférence extraient des valeurs protégées de requêtes autorisées. Les seuils d'agrégation, les vues restreintes et la polyinstanciation entre niveaux de classification limitent ce qui peut être déduit.",
        "wrong": [
          "Chiffrer les fichiers de la base et renouveler les clés chaque trimestre",
          "Donner aux analystes un accès direct aux tables pour rapporter plus vite",
          "Sauvegarder la base chaque nuit vers une bibliothèque de bandes hors ligne"
        ]
      },
      "7f85ce29-3ff4-48a4-b0c3-9b156d60dd46": {
        "q": "Un serveur de mise à jour compromis pousse une construction trojanisée vers chaque poste de travail. Quelle mesure empêche cela ?",
        "a": "Signer les artefacts et vérifier les signatures avant l'installation",
        "x": "La signature de code avec vérification avant installation signifie qu'un point de distribution compromis ne peut pas substituer de code malveillant. Des sommes de contrôle hébergées à côté du téléchargement ne prouvent rien.",
        "wrong": [
          "Analyser les mises à jour par antivirus après leur installation par les gens",
          "Publier les sommes de contrôle sur le même serveur que les téléchargements",
          "Faire confiance aux mises à jour arrivant pendant les heures de bureau"
        ]
      }
    }
  },
  "cissp-cap-d1": {
    "title": "Capstone D1 : Jugement en scénario",
    "summary": "Décisions centrées sur le risque : mesures compensatoires, lacunes de BIA et exceptions aux politiques.",
    "cards": {
      "ae4eeb83-807f-4a86-bd22-ca02ab5c832c": {
        "q": "Scénario : une évaluation des risques trouve une vulnérabilité critique dans la base de données des commandes, mais aucun correctif n'existe et l'entreprise ne peut pas la mettre hors ligne. Quelle est la MEILLEURE action immédiate ?",
        "a": "Appliquer une mesure compensatoire et documenter le risque résiduel",
        "x": "Quand vous ne pouvez pas remédier, vous compensez : réduisez la probabilité ou l'impact autrement, consignez-le et obtenez une acceptation formelle du risque. Ne rien faire n'est pas une option.",
        "wrong": [
          "Déconnecter immédiatement la base, quel que soit l'impact sur l'entreprise",
          "Accepter le risque informellement sans le documenter",
          "Attendre le correctif du fournisseur avant toute action"
        ]
      },
      "3ea5f34d-314c-4604-8b06-15ea6178fa7e": {
        "q": "Scénario : la BIA fixe un RTO de 4 heures pour le traitement des commandes, mais le plan DR le restaure en 12 heures. Que devez-vous faire EN PREMIER ?",
        "a": "Signaler l'écart à la direction, revoir la stratégie",
        "x": "La BIA définit l'exigence ; le plan doit la satisfaire. L'écart est une décision de risque pour la direction, pas quelque chose à accepter en silence ou à reconstruire unilatéralement.",
        "wrong": [
          "Acheter immédiatement du matériel de sauvegarde plus rapide, quel qu'en soit le coût",
          "Accepter en silence le RTO de 12 heures et ne rien dire",
          "Réécrire vous-même tout le plan DR pendant le week-end"
        ]
      },
      "e10513ff-3325-41d0-84aa-020c91dd1e64": {
        "q": "Scénario : une nouvelle réglementation sur la vie privée entre en vigueur dans six mois et touche vos données clients de l'UE. Comme responsable sécurité, que faites-vous EN PREMIER ?",
        "a": "Effectuer une analyse d'écart des mesures actuelles par rapport à la réglementation",
        "x": "Vous ne pouvez pas planifier la remédiation avant de savoir ce qui manque. Évaluez d'abord, puis feuille de route, puis mise en œuvre.",
        "wrong": [
          "Embaucher immédiatement un délégué à la protection des données",
          "Chiffrer chaque base de données aujourd'hui",
          "Attendre que l'équipe juridique vous dise exactement quoi faire au sujet de la réglementation"
        ]
      },
      "d7b6747a-55db-4267-9bb4-7fe24d2fca03": {
        "q": "Scénario : un dirigeant senior demande une exception à la politique MFA par commodité. Quelle est la MEILLEURE réponse ?",
        "a": "Une acceptation du risque formelle et documentée, avec des mesures compensatoires",
        "x": "Les exceptions aux politiques ne sont légitimes que par le processus d'exception : documentées, limitées dans le temps, risque accepté. « Parce que je suis senior » n'est pas une mesure.",
        "wrong": [
          "L'accorder — les dirigeants sont des cibles à faible risque, presque jamais attaquées",
          "L'accorder en silence pour éviter un conflit avec le patron",
          "Retirer le MFA pour tout le monde pour que la politique soit « juste »"
        ]
      }
    }
  },
  "cissp-cap-d2": {
    "title": "Capstone D2 : Jugement en scénario",
    "summary": "Manipulation des données sous pression : personnel partant, données de test et obligations de conservation légale.",
    "cards": {
      "9087edda-7af3-40bd-b12d-f2afc8e700e5": {
        "q": "Scénario : un employé ayant accès aux données personnelles clients démissionne aujourd'hui. Du point de vue de la sécurité des données, qu'est-ce qui compte EN PREMIER ?",
        "a": "Révoquer l'accès immédiatement, puis assainir ou réattribuer les appareils",
        "x": "Le confinement avant le nettoyage : coupez l'accès pour que rien de plus ne sorte, puis traitez la rémanence des données sur le matériel.",
        "wrong": [
          "Formater rapidement son ordinateur portable pour le prochain employé",
          "Le laisser garder l'ordinateur jusqu'à son dernier jour",
          "Ne supprimer son compte utilisateur que la semaine prochaine, jamais plus tôt"
        ]
      },
      "86ca8a1d-0350-48bf-9f73-a6e7b7003c4d": {
        "q": "Scénario : le marketing demande de copier les données clients de production dans l'environnement de test pour « accélérer la QA ». Quelle est la MEILLEURE réponse ?",
        "a": "Refuser — utiliser plutôt des données masquées, anonymisées ou synthétiques",
        "x": "Les environnements de test portent rarement des mesures de niveau production. De vraies données personnelles en test sont une violation qui attend qu'un auditeur (ou un attaquant) la trouve.",
        "wrong": [
          "Permettre — des tests plus rapides aident l'entreprise",
          "Permettre une copie partielle pour limiter l'exposition",
          "Permettre s'ils promettent de la supprimer ensuite, par écrit"
        ]
      },
      "505c5155-aecb-47ff-9daf-b52852c00e2c": {
        "q": "Scénario : le service juridique émet une obligation de conservation légale couvrant six mois d'e-mails. Que doit-il se passer EN PREMIER ?",
        "a": "Suspendre la conservation et la destruction pour les données concernées",
        "x": "Une obligation de conservation légale prime sur le calendrier de conservation. Détruire des données sous obligation est une spoliation, avec de graves conséquences juridiques.",
        "wrong": [
          "Supprimer les vieilles boîtes aux lettres pour libérer vite de l'espace, en usage ordinaire",
          "Archiver tout sur bande hors ligne pour conservation hors site",
          "Envoyer à tout le personnel les détails du procès par e-mail"
        ]
      }
    }
  },
  "cissp-cap-d3": {
    "title": "Capstone D3 : Jugement en scénario",
    "summary": "Compromis d'architecture : conception qui échoue en sécurité, mesures en couches et gestion des clés.",
    "cards": {
      "c83c6d2e-4b63-4982-8003-4396d926eed4": {
        "q": "Scénario : vous examinez la conception d'une nouvelle application de paiement. Si un composant échoue de façon inattendue, quelle est la propriété de conception la PLUS importante ?",
        "a": "Échouer en sécurité (fail closed) : les défaillances refusent l'accès plutôt que de l'accorder",
        "x": "Une défaillance qui ouvre l'accès transforme chaque bogue en vulnérabilité. Refusez par défaut, même — surtout — quand les choses cassent.",
        "wrong": [
          "Échouer ouvert, pour protéger la disponibilité avant tout",
          "Journaliser des erreurs détaillées directement à l'écran pour l'utilisateur final",
          "Réessayer l'opération échouée indéfiniment, pour toujours s'il le faut"
        ]
      },
      "ab451fe5-3535-4ef1-9dbd-19a5b881f93e": {
        "q": "Scénario : l'équipe débat pare-feu ou IPS pour la bordure du centre de données. Quelle est la MEILLEURE recommandation ?",
        "a": "Déployer les deux : pare-feu pour l'accès, IPS pour les menaces",
        "x": "Ce sont des fonctions de mesure différentes, pas des substituts. La superposition fait que ce qu'une mesure manque, une autre l'attrape.",
        "wrong": [
          "Un pare-feu de nouvelle génération seul suffit",
          "Un IPS en ligne peut remplacer le pare-feu",
          "Ni l'un ni l'autre : l'EDR sur chaque serveur suffit"
        ]
      },
      "5d4fcf36-a202-4b64-a4f6-0fd6787bbf95": {
        "q": "Scénario : une conception cloud stocke les clés de chiffrement à côté des données chiffrées dans le même compte avec les mêmes administrateurs. Qu'est-ce qui ne va pas ?",
        "a": "Les clés ont besoin de leur propre domaine de sécurité (KMS/HSM, séparation des tâches)",
        "x": "Quiconque compromet le compte obtient la serrure et la clé. Les clés et les données doivent avoir des chemins d'accès différents.",
        "wrong": [
          "Rien — c'est pratique et bon marché, donc laissez-le",
          "Les clés appartiennent plutôt au code source de l'application, codées en dur en clair, dans cet environnement",
          "Rien, tant que le compte a le MFA activé"
        ]
      }
    }
  },
  "cissp-cap-d4": {
    "title": "Capstone D4 : Jugement en scénario",
    "summary": "Scénarios de défense réseau : VPN, évasion et segmentation.",
    "cards": {
      "e838c721-e774-43a8-a8e7-bf971a9ea529": {
        "q": "Scénario : le trafic d'un bureau de succursale vers le siège doit traverser l'Internet public. Quelle est la protection la PLUS appropriée ?",
        "a": "Un VPN IPsec site à site",
        "x": "Les VPN fournissent confidentialité et intégrité sur des réseaux non fiables — la réponse standard pour l'interconnexion de sites.",
        "wrong": [
          "L'étiquetage VLAN à travers Internet",
          "La redirection de ports sur le routeur de la succursale",
          "Le filtrage d'adresses MAC"
        ]
      },
      "c5a524bf-7a87-4974-b159-e10714e5ded0": {
        "q": "Scénario : votre IDS manque des attaques qui utilisent des paquets fragmentés spécialement conçus pour échapper aux signatures. Quelle est la MEILLEURE défense ?",
        "a": "Normaliser et réassembler les fragments avant l'inspection",
        "x": "L'évasion par fragmentation ne fonctionne que si l'inspection voit des fragments. Réassemblez d'abord, puis comparez aux signatures.",
        "wrong": [
          "Ignorer les fragments — ils sont inoffensifs, juste du bruit réseau",
          "Bloquer tout ICMP partout, sur chaque interface",
          "Éteindre l'IDS pour arrêter le bruit"
        ]
      },
      "b0c1bbfd-5038-4300-8479-c5578dca8b83": {
        "q": "Scénario : le Wi-Fi invité et le LAN d'entreprise partageront les mêmes commutateurs et pare-feu. Quelle est la PREMIÈRE étape de conception ?",
        "a": "Les segmenter en VLAN et zones de pare-feu séparées",
        "x": "Les invités sont non fiables par définition. La segmentation contient le mouvement latéral avant tout autre réglage.",
        "wrong": [
          "Donner simplement aux invités un mot de passe Wi-Fi robuste",
          "Surveiller de près le trafic invité",
          "Mettre les invités sur le même VLAN que le personnel par simplicité"
        ]
      }
    }
  },
  "cissp-cap-d5": {
    "title": "Capstone D5 : Jugement en scénario",
    "summary": "Décisions d'identité : fédération, vol de session et secrets exposés.",
    "cards": {
      "3e39f693-7852-4b94-b90a-b264e82977d9": {
        "q": "Scénario : un nouvel outil RH SaaS doit permettre au personnel de se connecter avec les identifiants d'entreprise, mais les mots de passe ne doivent jamais être partagés avec le fournisseur. Quelle est la MEILLEURE norme à utiliser ?",
        "a": "La fédération SAML (ou OIDC) contre le fournisseur d'identité d'entreprise",
        "x": "La fédération délègue l'authentification à l'IdP ; l'application ne voit jamais de mot de passe. SAML pour le SSO d'entreprise, OIDC pour les applications web modernes.",
        "wrong": [
          "Stocker les mots de passe d'entreprise dans l'application SaaS elle-même, comme prévu",
          "Délivrer un seul compte de service partagé à tout le personnel",
          "Envoyer des mots de passe temporaires directement aux nouveaux utilisateurs par e-mail"
        ]
      },
      "ce4c893f-8710-43c0-8dc7-34b2e0b31963": {
        "q": "Scénario : la session d'un administrateur a été détournée même si le MFA était imposé à la connexion. Quelle mesure aurait le MIEUX limité les dégâts ?",
        "a": "Des délais courts et une réauthentification renforcée pour les actions privilégiées",
        "x": "Le MFA prouve l'identité à la connexion ; les contrôles de session bornent le rayon d'impact après un vol. Plus la session est puissante, plus sa laisse est courte.",
        "wrong": [
          "Des mots de passe plus longs et plus complexes pour les administrateurs, renouvelés chaque mois",
          "Des demandes MFA à chaque clic qu'ils font",
          "Retirer le MFA pour réduire la friction pour les utilisateurs"
        ]
      },
      "0449aef1-3f75-4aa3-8ced-1e52c4e1e8a0": {
        "q": "Scénario : un développeur a commité une clé API de production dans un dépôt public il y a une heure. Que faites-vous EN PREMIER ?",
        "a": "Révoquer et renouveler la clé immédiatement, puis enquêter",
        "x": "Un secret publié est un secret compromis. Le confinement (renouvellement) ne peut pas attendre la fin de l'enquête.",
        "wrong": [
          "Supprimer le dépôt et espérer que personne ne l'a vue",
          "Surveiller la clé pour un mauvais usage avant de la révoquer",
          "Planifier le renouvellement pour la prochaine fenêtre de maintenance"
        ]
      }
    }
  },
  "cissp-cap-d6": {
    "title": "Capstone D6 : Jugement en scénario",
    "summary": "Triage des tests : tests d'intrusion, priorisation des constats et affirmations des fournisseurs.",
    "cards": {
      "bf3f8518-d652-463f-b385-1fd498913b34": {
        "q": "Scénario : avant une sortie majeure, vous voulez la MEILLEURE assurance contre les vulnérabilités de l'application en cours d'exécution. Quel test choisissez-vous ?",
        "a": "Le test d'intrusion",
        "x": "Les tests d'intrusion simulent de vrais attaquants contre le système en cours d'exécution. Le SAST examine le code source ; le DAST automatise les contrôles en boîte noire ; aucun ne remplace les tests adversariaux.",
        "wrong": [
          "Une revue du code source seulement",
          "Une analyse de vulnérabilités réseau",
          "Les tests d'acceptation utilisateur"
        ]
      },
      "85391b1c-a8ba-40d5-93b9-186e06ed1033": {
        "q": "Scénario : une analyse de vulnérabilités renvoie 500 constats sur tout le parc. Comment priorisez-vous EN PREMIER ?",
        "a": "Par risque : exploitabilité plus impact sur l'entreprise, exposés à Internet d'abord",
        "x": "Les scanners rapportent la gravité technique, pas votre risque. Un critique sur une machine de labo isolée compte moins qu'un élevé sur le serveur de paiement.",
        "wrong": [
          "Les corriger par ordre alphabétique, de A à Z",
          "Corriger chaque « critique » quelle que soit l'exposition, le contexte ou l'exploitabilité",
          "Ignorer tout ce qui a été trouvé il y a plus de 90 jours"
        ]
      },
      "a08651af-fdff-4ed4-af5f-1d3b6961ce5e": {
        "q": "Scénario : un fournisseur affirme être conforme SOC 2 pendant l'approvisionnement. Avant de signer, que devez-vous faire ?",
        "a": "Lire le rapport SOC 2 : périmètre, période, réserves",
        "x": "La gestion des risques tiers fonctionne sur des preuves, pas des affirmations. Vérifiez ce qui a été audité, quand, et ce que l'auditeur a assorti de réserves.",
        "wrong": [
          "Prendre l'affirmation au pied de la lettre, en faisant entièrement confiance au fournisseur",
          "Demander un rabais plus important plutôt que des preuves",
          "Exiger aussi ISO 27001 sans l'avoir vue"
        ]
      }
    }
  },
  "cissp-cap-d7": {
    "title": "Capstone D7 : Jugement en scénario",
    "summary": "Opérations sous le feu : confinement, triage des alertes et apprentissage.",
    "cards": {
      "24829796-20b3-4749-97fd-7c80bbb58fc9": {
        "q": "Scénario : le SOC regarde un rançongiciel chiffrer activement des partages de fichiers MAINTENANT. Quelle est la PREMIÈRE action ?",
        "a": "Isoler les systèmes touchés du réseau",
        "x": "La réponse aux incidents suit confiner → éradiquer → reprendre. Arrêter la propagation passe avant la forensique, les sauvegardes ou les reproches.",
        "wrong": [
          "Payer la rançon immédiatement",
          "Commencer d'abord par restaurer depuis la sauvegarde",
          "Supprimer les fichiers chiffrés pour arrêter la propagation du rançongiciel"
        ]
      },
      "80d8fb7e-6eff-4281-9cfa-c9a81d6fa2b9": {
        "q": "Scénario : une alerte à 3 h du matin rapporte un seul échec de connexion pour un utilisateur. Comment le SOC doit-il la traiter ?",
        "a": "Priorité basse : bruit de fond sauf corroboration",
        "x": "Le triage porte sur la fidélité. Un échec de connexion est du bruit de fond attendu ; cinq cents depuis une IP sont un incident.",
        "wrong": [
          "Réveiller le RSSI tout de suite, au milieu de la nuit",
          "Bloquer immédiatement l'IP source, avant toute vérification",
          "Désactiver toutes les alertes comme inutiles, elles ne font que crier au loup"
        ]
      },
      "6eb5d672-fa7e-49b0-9cb7-5b58e823faa7": {
        "q": "Scénario : un incident est résolu et les systèmes sont restaurés. Quelle est l'étape la PLUS importante avant de le fermer ?",
        "a": "La revue des leçons apprises, puis mettre à jour les playbooks et les mesures",
        "x": "Sans la revue post-incident, le même incident se reproduira. L'amélioration — pas la vitesse de fermeture — est l'objectif.",
        "wrong": [
          "Supprimer les tickets pour garder les métriques propres",
          "Discipliner durement l'utilisateur qui a cliqué sur le lien, comme avertissement",
          "Le fermer vite pour protéger la métrique MTTR"
        ]
      }
    }
  },
  "cissp-cap-d8": {
    "title": "Capstone D8 : Jugement en scénario",
    "summary": "Décisions de développement sécurisé : chaîne d'approvisionnement, secrets et shift-left.",
    "cards": {
      "8335f93f-cda3-430f-bcc2-a186ec54dc11": {
        "q": "Scénario : les développeurs veulent adopter une bibliothèque open source populaire. Que doit-il se passer EN PREMIER ?",
        "a": "Évaluer sa licence, sa santé de maintenance et ses vulnérabilités connues (SCA)",
        "x": "Diligence raisonnable de la chaîne d'approvisionnement : compatibilité de licence, activité de commits et historique CVE avant qu'une ligne en soit livrée.",
        "wrong": [
          "L'utiliser — l'open source populaire est intrinsèquement sûr, c'est tout l'intérêt",
          "Réécrire la fonctionnalité à partir de zéro",
          "Vérifier uniquement le nombre d'étoiles GitHub"
        ]
      },
      "ce8ae154-d158-4540-b41f-8e691f8f9f8a": {
        "q": "Scénario : une revue de code trouve des clés AWS codées en dur dans le dépôt. Quelle est la MEILLEURE correction immédiate ?",
        "a": "Révoquer les clés, déplacer les secrets dans un coffre, ajouter l'analyse",
        "x": "Le secret commité est compromis dès qu'il est poussé. Révoquez d'abord, puis corrigez le processus pour qu'il ne puisse pas se reproduire.",
        "wrong": [
          "Supprimer les clés du dernier commit et continuer",
          "Restreindre l'accès au dépôt et continuer à utiliser les clés quand même, dans ce service",
          "Envoyer un e-mail à l'équipe lui demandant de ne pas utiliser les clés, pour cette configuration"
        ]
      },
      "b4c87d0d-dd26-4496-8eef-738286432e7b": {
        "q": "Scénario : la direction demande où dans le SDLC un bogue de sécurité coûte le moins cher à corriger. Quelle est la bonne réponse ?",
        "a": "Le plus tôt possible : exigences et conception",
        "x": "Le coût de remédiation croît exponentiellement tout au long du cycle de vie. La modélisation des menaces en conception coûte des ordres de grandeur de moins qu'un correctif d'urgence en production.",
        "wrong": [
          "En production — les retours du monde réel sont les plus rapides",
          "Pendant le test d'intrusion pré-sortie, juste avant le lancement",
          "Le coût est le même à chaque phase"
        ]
      }
    }
  }
};
