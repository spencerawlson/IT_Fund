// Traduction fr-FR (français de France, registre « vous ») des decks
// AWS Security awss-threat-detect … awss-monitor-analyze (5 decks,
// 67 cartes, aucun puzzle) — tranche cartes du 2026-12-22, qui
// accompagne les leçons AWS Security traduites (5/10). SOURCE
// D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs via
// cardsI18n.js ; ne jamais importer depuis le code de l'application
// (les réponses premium ne doivent pas entrer dans le bundle
// public). Règle de l'UUID partagé : chaque traduction recouvre
// l'UUID anglais de la même carte (la progression est clé par
// UUID), jamais un nouvel UUID ni un rev augmenté. Commandes, code
// et acronymes restent en anglais. Rangs de longueur de la bonne
// réponse quasi uniformes, dans le garde-fou 20–30 % de
// l'exportateur. Titres et résumés repris de la tranche catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "awss-threat-detect": {
    "cards": {
      "5ad98b17-ccda-47ed-b246-718f71e75b20": {
        "a": "Événements de gestion CloudTrail, VPC Flow Logs et journaux de requêtes DNS",
        "q": "Quelles sources de journaux GuardDuty analyse-t-il sans aucun agent installé ?",
        "wrong": [
          "Journaux de système d'exploitation et d'application collectés par l'agent CloudWatch sur chaque instance",
          "Seulement les VPC Flow Logs des sous-réseaux où ils sont activés, de cette façon",
          "Résultats d'analyse Inspector et instantanés AWS Config, dans une configuration conventionnelle"
        ],
        "x": "GuardDuty est sans agent ; il consomme des journaux qu'AWS collecte déjà."
      },
      "aebff3d4-030b-45b9-9a5d-221eede21cbf": {
        "a": "Isoler l'instance en remplaçant son groupe de sécurité par un qui refuse tout trafic, puis instantané pour la criminalistique, dans les conditions d'exploitation habituelles du service",
        "q": "Un constat GuardDuty rapporte une instance EC2 communiquant avec un domaine malveillant connu. Quelle est la première étape de confinement recommandée ?",
        "wrong": [
          "Terminer l'instance immédiatement pour que la menace disparaisse",
          "Redémarrer l'instance pour vider tout ce qui est en mémoire, pivoter les clés IAM qu'elle utilise, puis la remettre en service",
          "Supprimer le type de constat pour que l'alerte arrête de se répéter"
        ],
        "x": "Le confinement avant l'éradication préserve les preuves et arrête le déplacement latéral. Notez que les connexions suivies existantes peuvent survivre à un changement de groupe de sécurité, si bien qu'une NACL refusant tout sur un sous-réseau d'isolement est souvent ajoutée."
      },
      "6c51c721-2f6a-4022-a9ab-2f1017c2942a": {
        "a": "Agréger les constats de sécurité de GuardDuty, Inspector, Macie et partenaires dans le format standard ASFF",
        "q": "Quel est le but principal d'AWS Security Hub ?",
        "wrong": [
          "Détecter les menaces lui-même en exécutant sa propre analyse sur CloudTrail, VPC Flow Logs et journaux DNS dans chaque compte",
          "Détecter les menaces lui-même en analysant CloudTrail et les journaux de flux",
          "Remplacer CloudTrail comme dossier central de l'activité d'API"
        ],
        "x": "Une console pour la posture ; il ne détecte pas lui-même les menaces."
      },
      "dc40ff93-d26f-42ab-88dc-7ec6a9883e0c": {
        "a": "Amazon Macie",
        "q": "Quel service utilise l'apprentissage automatique pour découvrir PII et PHI dans les compartiments S3 ?",
        "wrong": [
          "Amazon Detective",
          "AWS Config (dans ce déploiement)",
          "Amazon Inspector"
        ],
        "x": "Macie analyse les objets S3 et classe les types de données sensibles."
      },
      "96ea8b67-aaaa-4734-a6be-b7d17a9d5c3c": {
        "a": "Non : GuardDuty est régional et doit être activé dans chaque région",
        "q": "GuardDuty est activé dans une région. Protège-t-il les ressources dans d'autres régions ?",
        "wrong": [
          "Oui, c'est un service global comme IAM, dans des conditions de production typiques",
          "Oui, mais seulement pour les instances EC2 dans d'autres régions, sous les hypothèses habituelles",
          "Non, et GuardDuty ne peut pas être activé à travers régions ou comptes centralement"
        ],
        "x": "La plupart des services de sécurité sont régionaux ; activez-les partout où vous opérez. Organizations avec un administrateur délégué peut activer GuardDuty centralement à travers comptes et régions."
      },
      "cfb287f2-db17-4eb2-b0a4-c0171ca47860": {
        "a": "Des identifiants potentiellement compromis utilisés depuis un lieu inhabituel ou selon un motif inhabituel",
        "q": "Qu'indique typiquement un constat GuardDuty de gravité « élevée » pour IAM (par exemple appels d'API anormaux) ?",
        "wrong": [
          "Un groupe de sécurité qui laisse un port de gestion ouvert à Internet, si bien que les scanners continuent de sonder l'instance",
          "Une activité d'administrateur normale pendant une fenêtre de changement",
          "Une clé d'accès qui a dépassé sa date de rotation"
        ],
        "x": "Traitez les constats IAM comme une compromission d'identifiants jusqu'à preuve du contraire."
      },
      "7a839d74-cdc5-46a8-81c5-87f524358a78": {
        "a": "Il construit des graphes d'entités visuels reliant les constats GuardDuty aux utilisateurs, rôles et adresses IP dans le temps",
        "q": "Comment Amazon Detective aide-t-il pendant la réponse aux incidents ?",
        "wrong": [
          "Il met les instances touchées en quarantaine automatiquement et les garde isolées pendant que les répondants enquêtent",
          "Il pivote les identifiants utilisés dans le constat",
          "Il bloque les adresses IP de l'attaquant au bord du VPC"
        ],
        "x": "Detective répond « quoi d'autre cet acteur a-t-il touché » sans corrélation manuelle de journaux."
      },
      "7d43fe03-2b47-473f-a7bf-78c4ea6a482f": {
        "a": "Un constat est un événement de détection unique ; un aperçu est une collection regroupée de constats liés",
        "q": "Quelle est la différence entre un constat GuardDuty et un aperçu Security Hub ?",
        "wrong": [
          "Ce sont deux noms pour le même objet",
          "Un constat est une note manuelle qu'un analyste ajoute ; un aperçu est la détection automatique levée par GuardDuty",
          "Un aperçu est un enregistrement de journal brut ; un constat le résume, dans un environnement de production typique, dans l'ensemble"
        ],
        "x": "Les aperçus aident à prioriser, par exemple tous les constats liés à une instance."
      },
      "0924c34d-1218-4b5c-98c9-2c8431640ae6": {
        "a": "S3 Protection, un plan de protection optionnel en plus de la détection fondamentale, dans l'ensemble",
        "q": "Quel plan de protection GuardDuty couvre les événements de données S3 (appels d'API au niveau objet) ?",
        "wrong": [
          "Détection fondamentale des menaces, qui analyse toujours chaque événement de données S3 sans frais supplémentaires",
          "EC2 Runtime Monitoring",
          "RDS Protection"
        ],
        "x": "S3 Protection analyse les événements de données S3 CloudTrail. Il est activé par défaut quand GuardDuty est d'abord activé, mais c'est un plan séparé qui peut être désactivé, alors vérifiez-le dans chaque compte."
      },
      "68664c77-3487-4fc3-b856-6c131dcdd41f": {
        "a": "Activer GuardDuty dans chaque région via Organizations avec un compte administrateur délégué",
        "q": "Une entreprise a besoin d'une détection des menaces centralisée à travers 50 comptes AWS. Quelle est la meilleure approche ?",
        "wrong": [
          "Activer GuardDuty dans le compte de gestion seulement",
          "Créer un rôle inter-compte dans chaque compte et faire revoir par les analystes la console de chaque compte à tour de rôle",
          "Compter sur CloudTrail seul avec une requête Athena hebdomadaire, dans des conditions de production typiques, en exploitation routinière"
        ],
        "x": "L'administrateur délégué donne un seul panneau de verre sans jonglage de rôles inter-compte."
      },
      "3c7adc93-ff2e-49b1-8fa6-11c0d7c3a25f": {
        "a": "Un schéma commun qui normalise les constats de chaque produit intégré",
        "q": "Que signifie que les constats Security Hub utilisent le format ASFF ?",
        "wrong": [
          "Les constats sont chiffrés avec une clé ASFF, si bien que seuls les outils détenant cette clé peuvent les lire ou les renoter",
          "Seuls les constats natifs AWS peuvent être importés dans Security Hub, dans le cadre des opérations quotidiennes",
          "ASFF est un langage de politique qui remplace les conditions IAM, dans le cas décrit"
        ],
        "x": "L'AWS Security Finding Format donne à chaque constat les mêmes champs de gravité, ressources et remédiation, pour que l'automatisation et les SIEM analysent tout constat uniformément."
      },
      "bb1d49c8-12c8-472a-af28-0150cbede73d": {
        "a": "Chiffrer le compartiment par défaut et verrouiller l'accès avec des politiques et Block Public Access",
        "q": "Macie rapporte un compartiment contenant des numéros d'identité nationaux non chiffrés. Quelles deux actions devraient suivre ?",
        "wrong": [
          "Supprimer le compartiment immédiatement pour que personne ne copie les données, dans les conditions décrites ici, dans cette conception",
          "Déplacer les objets vers S3 Glacier Deep Archive, où ils ne peuvent pas être lus sans demande de restauration d'abord",
          "Supprimer le constat et le revoir au prochain audit, comme mis en œuvre typiquement en pratique, dans ce cas"
        ],
        "x": "Remédiez l'exposition, puis protégez la classe de données à l'avenir."
      }
    },
    "summary": "Fondamentaux de GuardDuty, Security Hub et Macie. (Domaine 1.0)",
    "title": "Services de détection des menaces"
  },
  "awss-logging": {
    "cards": {
      "d46e279e-1ef4-4dc2-b1db-8bcbb98be8fd": {
        "a": "Les événements de gestion enregistrent les appels du plan de contrôle ; les événements de données enregistrent les appels du plan de données comme l'accès objet S3, dans ce système",
        "q": "Quelle est la différence entre événements de gestion et événements de données CloudTrail ?",
        "wrong": [
          "Ce sont les mêmes événements stockés à deux endroits",
          "Les événements de données sont gratuits ; les événements de gestion sont facturés par événement",
          "Les événements de gestion existent seulement dans les régions AWS GovCloud"
        ],
        "x": "La première copie des événements de gestion est gratuite ; les événements de données (accès objet S3, invocations Lambda) sont à haut volume et facturés, alors activez-les sélectivement sur les ressources sensibles."
      },
      "5c55297a-1e4d-4824-ba63-c52bcb392a37": {
        "a": "Un compte d'archive de journaux dédié et verrouillé avec MFA Delete et accès en écriture restreint",
        "q": "Où les journaux CloudTrail devraient-ils être stockés pour empêcher l'altération par un administrateur compromis ?",
        "wrong": [
          "Dans le même compte que les charges de travail, pour que chaque équipe voie la trace des ressources qu'elle gère",
          "Sur les instances EC2 qui ont généré l'activité",
          "Dans un groupe CloudWatch Logs dans chaque compte de charge de travail seulement, dans les conditions décrites ici, par ce moyen"
        ],
        "x": "Séparation des tâches : les attaquants qui possèdent un compte de charge de travail ne peuvent pas effacer leur trace."
      },
      "20e8ef58-584a-4490-8d4a-1407dd087ff1": {
        "a": "Une activité d'API inhabituelle comme des pics de volume d'appels ou des motifs anormaux pouvant indiquer un mauvais usage",
        "q": "Que détecte CloudTrail Insights ?",
        "wrong": [
          "Un logiciel malveillant tournant sur des instances EC2",
          "Des compartiments S3 lisibles publiquement",
          "Des systèmes d'exploitation manquant de correctifs de sécurité, en comparant les inventaires d'instances à la base CVE"
        ],
        "x": "Insights fait remonter des anomalies statistiques, pas des correspondances de signature."
      },
      "4722134d-682b-48d4-a51d-e26c34a4bba3": {
        "a": "Activer CloudTrail Lake et exécuter SQL contre le magasin de données d'événements",
        "q": "Comment interrogez-vous les journaux CloudTrail sur des mois d'historique avec SQL ?",
        "wrong": [
          "Utiliser les mathématiques de métriques CloudWatch sur le trail, dans le cadre de la pratique d'exploitation standard",
          "Chercher les constats GuardDuty pour la période, dans une configuration standard",
          "Charger d'abord les fichiers de trail dans des tables DynamoDB, puis les interroger avec PartiQL"
        ],
        "x": "CloudTrail Lake stocke les événements dans un magasin de données d'événements que vous interrogez en SQL, avec une rétention jusqu'à 10 ans selon l'option tarifaire. Athena est l'alternative pour les fichiers de trail bruts dans S3."
      },
      "bce8ed5c-90b0-4723-8ff4-b16d1ec9acfd": {
        "a": "Transformer les lignes de journal correspondantes en métrique (par exemple compte AccessDenied) pour les alarmes",
        "q": "Quel est le but d'un filtre de métrique CloudWatch Logs ?",
        "wrong": [
          "Chiffrer un groupe de journaux avec une clé KMS",
          "Archiver les anciens événements de journal vers S3 Glacier, dans une configuration de production conventionnelle, comme mis en œuvre typiquement",
          "Répliquer un groupe de journaux vers une autre région pour qu'une copie survive si la première région tombe"
        ],
        "x": "Transforme le texte de journal en signaux actionnables."
      },
      "3fc1e162-0dad-427b-b9d2-f5602dbeb760": {
        "a": "Un filtre de métrique sur le groupe de journaux CloudTrail plus une alarme CloudWatch sur la métrique résultante",
        "q": "Une alarme doit se déclencher quand il y a plus de 5 connexions console échouées en 10 minutes. Quels composants vous faut-il ?",
        "wrong": [
          "Un constat GuardDuty pour connexions console échouées répétées plus un sujet SNS pour la notification",
          "Une règle AWS Config plus une fonction Lambda",
          "Une condition de politique IAM plus CloudTrail Insights, dans des conditions d'exploitation ordinaires, pour usage général"
        ],
        "x": "Le filtre crée la métrique ; l'alarme l'évalue."
      },
      "80d728fb-a886-4c23-a6de-a79db2674eb9": {
        "a": "Les groupes de journaux conservent les journaux indéfiniment (Never Expire) à moins de définir une période de rétention",
        "q": "Quel est le risque de rétention de CloudWatch Logs avec le réglage par défaut ?",
        "wrong": [
          "Les journaux sont supprimés après 24 heures",
          "Les journaux sont gardés 30 jours par défaut puis supprimés à moins d'avoir été exportés vers S3 d'abord",
          "La rétention est fixe et ne peut pas être changée"
        ],
        "x": "Définissez la rétention délibérément ; le stockage indéfini gaspille de l'argent et complique la délimitation."
      },
      "c19f4356-df1f-4b47-9ffa-3a98cb9e0191": {
        "a": "Créer un trail d'organisation qui journalise toutes les régions et livre à un compartiment central",
        "q": "Comment CloudTrail peut-il être configuré pour qu'aucune région ne reste non surveillée ?",
        "wrong": [
          "Activer un trail mono-région dans us-east-1, puisque les événements de services globaux là capturent chaque région",
          "Créer un trail par service AWS dans chaque compte",
          "Rien ; CloudTrail journalise chaque région vers S3 par défaut, dans les conditions décrites ici, dans ce service"
        ],
        "x": "Un trail d'organisation dans le compte de gestion couvre chaque compte membre et région."
      },
      "e0c8bcd3-44a2-4f3b-8de5-f9dd9204f13a": {
        "a": "Des fichiers de résumé signés qui prouvent que les fichiers journaux n'ont pas été changés après livraison, en général",
        "q": "Que fournit l'activation de la validation de fichiers journaux CloudTrail ?",
        "wrong": [
          "Le chiffrement de chaque fichier journal avec une clé KMS, dans les conditions décrites ici, pour usage général",
          "Une alerte envoyée en temps réel chaque fois qu'un fichier journal est supprimé du compartiment ou écrasé",
          "La restauration automatique des fichiers journaux modifiés, dans un environnement de production typique, pour ce service"
        ],
        "x": "La validation détecte l'altération ; elle n'empêche pas la suppression du compartiment lui-même."
      },
      "fec27dc3-e1ef-472e-bb99-531b19381172": {
        "a": "Les alarmes CloudWatch avec actions EC2 (arrêter, terminer, redémarrer, récupérer)",
        "q": "Quelle fonction CloudWatch peut remédier automatiquement, par exemple redémarrer une instance EC2 altérée ?",
        "wrong": [
          "CloudWatch Logs Insights, exécutant une requête planifiée qui redémarre toute instance altérée",
          "Les tableaux de bord CloudWatch avec un bouton d'action, conformément à la pratique standard",
          "Les canaris CloudWatch Synthetics"
        ],
        "x": "Les alarmes peuvent invoquer des actions EC2, des politiques Auto Scaling ou des notifications SNS."
      },
      "55e95e7b-c5b2-4984-ad0f-3b5d0df2ba4f": {
        "a": "EventBridge est le service évolué : même concept de bus d'événements plus intégrations SaaS, pour ce système",
        "q": "Quelle est la différence entre CloudWatch Events et EventBridge ?",
        "wrong": [
          "Ce sont des services sans rapport : l'un gère les alarmes, l'autre les tâches planifiées",
          "CloudWatch Events est le service plus récent",
          "EventBridge gère seulement les données de métriques"
        ],
        "x": "Utilisez EventBridge pour la nouvelle automatisation pilotée par événements."
      },
      "70271373-0360-424a-8769-a92b2f0e2fbc": {
        "a": "Un filtre de métrique CloudTrail pour les appels d'API root avec une alarme CloudWatch vers SNS",
        "q": "Une équipe de sécurité a besoin d'alertes en quasi temps réel sur l'utilisation du compte root. Quelle est la configuration minimale ?",
        "wrong": [
          "GuardDuty seul, avec ses constats par défaut, dans des conditions de production typiques, en principe",
          "Une requête Athena quotidienne sur les journaux de la veille, avec résultats envoyés par e-mail chaque matin",
          "Les constats IAM Access Analyzer pour l'utilisateur root, dans des conditions d'exploitation ordinaires, dans ce réseau"
        ],
        "x": "L'utilisation root devrait être rare ; chaque occurrence mérite une alerte immédiate."
      },
      "2621fddd-ec30-47a3-bea5-b0f9bdbb323d": {
        "a": "S3 est beaucoup moins cher pour le stockage à haut volume et longue rétention et fonctionne directement avec Athena",
        "q": "Pourquoi envoyer les VPC Flow Logs à S3 plutôt qu'à CloudWatch Logs pour l'analyse à long terme ?",
        "wrong": [
          "S3 peut lever des alarmes en temps réel sur le contenu des journaux de flux, alors que CloudWatch Logs peut seulement l'archiver",
          "CloudWatch Logs ne peut pas recevoir les VPC Flow Logs",
          "S3 chiffre les journaux de flux ; CloudWatch Logs ne le peut pas"
        ],
        "x": "CloudWatch Logs convient à l'alerte en temps réel ; S3 convient à l'analyse d'archive bon marché."
      },
      "931dfd08-d857-4c6c-8499-0a6bc0ceb63d": {
        "a": "Les charges utiles des paquets ; ils enregistrent les métadonnées seulement (IP, ports, protocole, octets, action)",
        "q": "Quelle information les VPC Flow Logs ne contiennent-ils PAS ?",
        "wrong": [
          "Adresses IP source et destination",
          "Le nombre d'octets et de paquets transférés, dans les conditions décrites ici, dans cet environnement",
          "Si chaque flux a été accepté ou rejeté, parce que c'est décidé après la journalisation"
        ],
        "x": "Les journaux de flux montrent qui a parlé à qui, pas ce qui a été dit."
      }
    },
    "summary": "CloudTrail, CloudWatch Logs, métriques et alarmes. (Domaine 2.0)",
    "title": "Fondamentaux de la journalisation de sécurité"
  },
  "awss-iam-foundations": {
    "cards": {
      "c04a6855-5699-4a62-81cc-97a46729ed66": {
        "a": "Un refus explicite (Deny)",
        "q": "Dans l'évaluation de politique IAM, quel énoncé gagne toujours ?",
        "wrong": [
          "Une autorisation explicite (Allow)",
          "La politique attachée le plus récemment",
          "Une politique fondée sur l'identité sur une politique de ressource"
        ],
        "x": "Ordre d'évaluation : refus implicite par défaut, puis autorisation explicite, puis le refus explicite écrase tout."
      },
      "694fac6a-17d4-44e2-8c0e-7c275cb4bc96": {
        "a": "Les rôles fournissent des identifiants temporaires qui pivotent automatiquement via le service de métadonnées d'instance",
        "q": "Pourquoi les applications sur EC2 devraient-elles utiliser des rôles IAM plutôt que des clés d'accès ?",
        "wrong": [
          "Les rôles coûtent moins cher que les utilisateurs IAM",
          "Les clés d'accès cessent de fonctionner quand une instance redémarre, si bien que les applications perdent l'accès après chaque redémarrage",
          "Les rôles sont exemptés des politiques de permissions"
        ],
        "x": "Les clés de longue durée fuient ; les rôles éliminent le secret à voler."
      },
      "c80d2714-10be-4c29-87d9-a66aed7ab647": {
        "a": "Les politiques d'identité s'attachent aux principaux ; les politiques de ressource s'attachent aux ressources comme les compartiments",
        "q": "Quelle est la différence entre une politique fondée sur l'identité et une politique fondée sur la ressource ?",
        "wrong": [
          "Ce sont la même politique stockée à deux endroits",
          "Les politiques de ressource s'attachent seulement aux instances EC2 ; les compartiments S3 et clés KMS sont contrôlés par les politiques d'identité",
          "Les politiques d'identité ne peuvent accorder aucun accès S3"
        ],
        "x": "Les politiques d'identité s'attachent aux utilisateurs, groupes et rôles ; les politiques de ressource s'attachent aux ressources comme les compartiments S3 et clés KMS. L'accès inter-compte a typiquement besoin que les deux côtés autorisent."
      },
      "b3e70b65-95d0-4c4f-a29e-3cc65a1d67e7": {
        "a": "Assumer un rôle avec les permissions nécessaires ; les identifiants expirent automatiquement, dans le cadre du processus d'accès temporaire en vigueur",
        "q": "Un développeur a besoin d'un accès lecture S3 pour 2 heures pour déboguer un problème. Quelle est l'approche la plus sûre ?",
        "wrong": [
          "Créer un utilisateur IAM avec clés permanentes, et supprimer l'utilisateur quand le débogage est fini",
          "Attacher AdministratorAccess pour la journée, dans un environnement de production typique, avec cette approche",
          "Partager les identifiants root temporairement, comme configuré couramment en production, dans cette architecture"
        ],
        "x": "L'élévation temporaire bat les octrois de permission permanents."
      },
      "6e65ecee-7376-45ca-a44a-333234832f4b": {
        "a": "Le vol d'identifiants : un mot de passe volé seul ne suffit plus pour s'authentifier",
        "q": "Contre quoi l'imposition de la MFA pour les utilisateurs IAM protège-t-elle ?",
        "wrong": [
          "Les kits d'hameçonnage en temps réel qui relaient le mot de passe et le code MFA de l'utilisateur à l'attaquant",
          "Les initiés abusant d'un accès qu'ils détiennent légitimement, comme mis en œuvre typiquement en pratique, par ce moyen",
          "Les compartiments S3 laissés ouverts par une erreur de politique, dans un environnement de production typique, comme mis en œuvre typiquement"
        ],
        "x": "Exigez la MFA surtout pour l'accès console et les rôles privilégiés."
      },
      "51eee0e0-0b7c-4a30-8cb3-16b4d86454e7": {
        "a": "Un conteneur qui passe un rôle IAM à une instance EC2",
        "q": "Qu'est-ce qu'un profil d'instance IAM ?",
        "wrong": [
          "Le mot de passe de console et les clés d'accès appartenant à un utilisateur IAM",
          "Une sauvegarde enregistrée des réglages d'une instance EC2, comme pratique standard",
          "Une configuration CloudTrail pour une instance, dans la situation décrite"
        ],
        "x": "L'instance assume le rôle et obtient des identifiants temporaires."
      },
      "a88e1017-365d-4792-9fdf-156e7eeef1f0": {
        "a": "Action",
        "q": "Quel élément de politique IAM spécifie les actions d'API autorisées ?",
        "wrong": [
          "Principal",
          "Resource",
          "Effect (comme décrit couramment)"
        ],
        "x": "Resource délimite où, Condition contraint quand, Effect autorise ou refuse."
      },
      "5172a76c-c946-485e-bea3-0c5b510fc32e": {
        "a": "Tester si une politique accorde ou refuse des actions spécifiques avant de la déployer",
        "q": "Quel est le but du simulateur de politique IAM ?",
        "wrong": [
          "Simuler du trafic d'attaque contre le compte pour voir quelles politiques tiennent sous charge",
          "Générer des clés d'accès avec les bonnes permissions, dans les conditions décrites ici, dans ce cas",
          "Rejouer les événements CloudTrail pour auditer l'accès passé, comme configuré couramment en production, en principe"
        ],
        "x": "Validez les changements de moindre privilège sans casser la production."
      },
      "75c517ea-7c37-4538-92c6-47710df520b1": {
        "a": "Il a un accès complet que les politiques IAM ne peuvent pas restreindre ; seules les SCP (dans les comptes membres) le peuvent",
        "q": "Pourquoi l'utilisateur root est-il dangereux même avec un mot de passe fort ?",
        "wrong": [
          "Il ne peut pas être protégé avec MFA",
          "Ses appels d'API ne sont pas enregistrés par CloudTrail, si bien que ses actions ne laissent aucune trace d'audit nulle part",
          "Son utilisation est facturée à un tarif plus élevé"
        ],
        "x": "Verrouillez-le avec MFA, ne l'utilisez jamais au quotidien, et alarmez sur tout usage. Les SCP s'appliquent à l'utilisateur root des comptes membres, mais pas au compte de gestion ; avec la gestion centralisée de l'accès root, vous pouvez retirer entièrement les identifiants root des comptes membres."
      },
      "803ce2b8-9582-4e27-b8a8-9f62dc034583": {
        "a": "Âge des mots de passe/clés, statut MFA et horodatages de dernière utilisation pour tous les utilisateurs IAM, dans le cadre du programme de sécurité en place",
        "q": "Que montre le rapport d'identifiants IAM ?",
        "wrong": [
          "Chaque appel d'API que chaque utilisateur IAM a fait dans les 90 derniers jours, tiré de l'historique d'événements CloudTrail",
          "Coût mensuel ventilé par utilisateur IAM, dans des conditions d'exploitation ordinaires, dans cette architecture",
          "Constats Security Hub ouverts par utilisateur, comme mis en œuvre typiquement en pratique, dans les déploiements typiques"
        ],
        "x": "Utilisez-le pour trouver les clés périmées et les utilisateurs sans MFA."
      },
      "e605c497-1513-478f-983a-aee09b298f71": {
        "a": "Refusé (implicitement) : l'ARN de ressource couvre les objets, pas le compartiment",
        "q": "Une politique autorise s3:GetObject sur arn:aws:s3:::data/*. Que se passe-t-il pour arn:aws:s3:::data (le compartiment lui-même) ?",
        "wrong": [
          "Autorisé, parce que le joker final correspond aussi à l'ARN du compartiment lui-même",
          "Autorisé, mais seulement quand la MFA est présente, dans les conditions décrites ici, dans ce contexte",
          "Autorisé pour le propriétaire du compartiment seulement, dans les conditions décrites ici, dans cette application"
        ],
        "x": "Les ARN S3 distinguent les permissions au niveau compartiment de celles au niveau objet."
      },
      "2ad7fcf4-9a03-42b6-af2f-7b86b9316a50": {
        "a": "Aux auditeurs et outils en lecture seule qui ont besoin de visibilité mais d'aucun accès en écriture, sur cette base",
        "q": "À quoi la politique gérée AWS « ReadOnlyAccess » convient-elle ?",
        "wrong": [
          "Aux serveurs d'application de production, puisqu'ils lisent de nombreux services et ne devraient jamais écrire",
          "Aux rôles CI/CD qui déploient l'infrastructure, dans des conditions d'exploitation ordinaires, en usage ordinaire",
          "Aux administrateurs de bases de données qui gèrent RDS, dans une configuration de production conventionnelle, à cette fin"
        ],
        "x": "Elle est large ; réduisez-la pour les charges de production."
      },
      "119c6a1e-5310-4a79-b80c-42528fa3d59f": {
        "a": "Il identifie les permissions inutilisées et génère des politiques fondées sur l'activité CloudTrail réelle",
        "q": "Comment IAM Access Analyzer aide-t-il au moindre privilège ?",
        "wrong": [
          "Il retire automatiquement les permissions inutilisées des rôles une fois inutilisées 90 jours",
          "Il pivote les clés d'accès inutilisées",
          "Il impose la MFA pour les identités inutilisées"
        ],
        "x": "Ajustez les politiques depuis le comportement observé, pas des devinettes."
      },
      "e23e1e69-380c-44e0-8647-7e536a68b066": {
        "a": "AWS maintient les politiques gérées ; vous versionnez et contrôlez celles gérées par le client, dans ce scénario",
        "q": "Quelle est la différence entre politiques IAM gérées par AWS et gérées par le client ?",
        "wrong": [
          "Il n'y a aucune différence pratique",
          "Les politiques gérées par le client peuvent s'attacher seulement aux utilisateurs et groupes ; celles gérées par AWS s'attachent aux rôles",
          "Les politiques gérées par AWS sont toujours au moindre privilège, dans les conditions décrites ici, dans ce flux, dans la configuration décrite ici"
        ],
        "x": "Préférez gérées par le client pour tout ce que vous devez auditer ou figer."
      }
    },
    "summary": "Utilisateurs, rôles, politiques et MFA pour le moindre privilège. (Domaine 4.0)",
    "title": "Fondamentaux IAM"
  },
  "awss-incident-response": {
    "cards": {
      "e3d2a4d8-cfb9-4b76-bd45-2260c4b7adac": {
        "a": "Il pré-corrèle les constats GuardDuty en chronologies d'activité d'IP, d'utilisateur et de rôle à travers les comptes, dans ce processus",
        "q": "Pendant la réponse, comment Amazon Detective raccourcit-il le temps d'enquête ?",
        "wrong": [
          "Il isole les instances touchées automatiquement dès qu'un constat GuardDuty apparaît",
          "Il corrige les vulnérabilités derrière chaque constat",
          "Il génère des rapports de conformité pour les auditeurs"
        ],
        "x": "Les analystes pivotent d'un constat au rayon d'impact complet en clics."
      },
      "e24c8e18-009a-49e1-9885-3760535dfc89": {
        "a": "Délimiter, confiner, collecter les preuves, éradiquer, reprendre, puis leçons tirées",
        "q": "Quel est le bon ordre des opérations pour une instance EC2 compromise ?",
        "wrong": [
          "Éradiquer, détecter, reprendre, puis confiner",
          "Reprendre d'abord en reconstruisant l'instance, puis enquêter",
          "Supprimer les journaux, reconstruire l'instance, puis notifier"
        ],
        "x": "Ne sautez jamais le confinement (isoler le réseau) ni la collecte de preuves (instantanés) : effacer d'abord détruit les preuves."
      },
      "9526d8ff-db5e-467e-bc5c-a93c0bb68799": {
        "a": "Créer des instantanés EBS, les partager/copier vers un compte forensique dédié, et restreindre l'accès",
        "q": "Comment les images disque forensiques devraient-elles être préservées pour un volume EBS compromis ?",
        "wrong": [
          "Télécharger le volume par SSH vers un portable",
          "Prendre des captures d'écran de la console et du volume",
          "Copier les fichiers nécessaires vers un compartiment S3 dans le même compte, puis supprimer le volume original"
        ],
        "x": "Les instantanés sont ponctuels et immuables ; l'isolement garde la chaîne de possession."
      },
      "20b56587-a2a1-469b-803e-9836948a738f": {
        "a": "Attacher une politique en ligne avec un refus explicite clé sur aws:TokenIssueTime",
        "q": "Quelle est la façon la plus rapide de révoquer immédiatement une session d'utilisateur IAM compromise ?",
        "wrong": [
          "Changer le mot de passe de console de l'utilisateur",
          "Exiger la MFA sur l'utilisateur à partir de maintenant, dans le cadre de la pratique d'exploitation standard, comme configuré couramment",
          "Désactiver les clés d'accès de l'utilisateur, ce qui termine aussi chaque session temporaire déjà émise"
        ],
        "x": "Tuer les clés seul n'invalide pas les jetons de session temporaires déjà émis."
      },
      "2baa6cbe-db87-4f38-98ac-6a85013a3f8b": {
        "a": "Les règles EventBridge correspondant aux constats GuardDuty peuvent déclencher des runbooks Lambda ou SSM Automation",
        "q": "Quel service peut remédier automatiquement un constat GuardDuty, par exemple isoler une instance ?",
        "wrong": [
          "CloudTrail Insights, qui exécute un runbook de remédiation chaque fois qu'il voit le motif d'API du constat",
          "Amazon Macie",
          "IAM Access Analyzer"
        ],
        "x": "De la détection à la réponse en secondes sans clics humains."
      },
      "c1967995-ea78-4e19-9fb0-ec2967a76f0e": {
        "a": "Isoler les instances, instantané des volumes avant tout changement, et vérifier instantanés et AMI pour altération",
        "q": "Que devrait inclure un runbook de réponse aux incidents pour rançongiciel sur EBS ?",
        "wrong": [
          "Payer la rançon rapidement pour limiter le temps d'arrêt",
          "Supprimer les instantanés plus anciens pour que l'attaquant ne puisse pas les utiliser, puis restaurer depuis le plus récent disponible",
          "Désactiver CloudTrail pour réduire le bruit pendant la reprise"
        ],
        "x": "Les attaquants partagent des AMI/instantanés malveillants ; vérifiez la provenance."
      },
      "0edbdea4-7700-4dd5-9f37-8a6978dff62d": {
        "a": "Les aperçus regroupent les constats liés pour qu'une file priorisée montre le rayon d'impact",
        "q": "Comment Security Hub aide-t-il à prioriser pendant un incident multi-compte ?",
        "wrong": [
          "Il corrige les constats automatiquement",
          "Il remplace l'équipe de réponse aux incidents, dans le cadre de la pratique d'exploitation standard, comme pratique standard",
          "Il supprime automatiquement les constats de faible gravité pour que les répondants ne voient que les critiques"
        ],
        "x": "Une file priorisée au lieu de dizaines de consoles de comptes."
      },
      "d9501cdf-2373-49f9-a698-701a593fab6d": {
        "a": "Un incident simulé qui répète détection, runbooks et coordination",
        "q": "Qu'est-ce qu'un « jour de jeu » (game day) dans le contexte de la réponse aux incidents AWS ?",
        "wrong": [
          "Un jour de déploiement de production planifié, dans le cadre de la pratique d'exploitation standard, pour cette conception",
          "Un test d'intrusion qu'AWS exécute contre vos comptes de production un jour convenu",
          "Une revue mensuelle de facturation et de coûts"
        ],
        "x": "Pratiquez le playbook ; l'examen attend la préparation plutôt que l'improvisation."
      },
      "7a19b994-3d57-494b-a2e2-7af7315b119d": {
        "a": "Tout identifiant, clé ou jeton auquel la fonction pouvait accéder",
        "q": "Après avoir confiné une fonction Lambda compromise, que faut-il pivoter ?",
        "wrong": [
          "Seulement le nom et l'alias de la fonction, dans les conditions décrites ici",
          "Les sous-réseaux VPC et groupes de sécurité de la fonction, puisque l'attaquant peut les connaître",
          "Le groupe de journaux CloudWatch de la fonction, comme mis en œuvre typiquement"
        ],
        "x": "Supposez que le rôle d'exécution et les variables d'environnement ont été exposés."
      },
      "836afc52-e7c5-4e65-b846-15ee647cc8b3": {
        "a": "Aucun n'est entièrement géré ; vous le construisez depuis des instantanés et un compte forensique isolé, pour cette conception",
        "q": "Quel service AWS fournit un flux de criminalistique numérique géré pour EC2 ?",
        "wrong": [
          "Amazon Detective, qui image les volumes et construit la chronologie forensique pour vous",
          "AWS Shield Advanced, via l'équipe de réponse",
          "AWS Artifact, qui stocke les preuves forensiques"
        ],
        "x": "Connaissez les blocs de construction plutôt qu'attendre un bouton. AWS Security Incident Response (2024) aide au tri et à la gestion de cas, mais la collecte de preuves se construit encore depuis des instantanés et un compte forensique isolé."
      },
      "81a5b335-c640-4e49-a4f7-98f721ff4cd8": {
        "a": "Il fournit les rapports de conformité d'AWS, qui peuvent être nécessaires comme preuves",
        "q": "Quel est le rôle d'AWS Artifact pendant la réponse aux incidents ?",
        "wrong": [
          "Il isole les hôtes compromis",
          "Il analyse les échantillons de logiciels malveillants dans un bac à sable",
          "Il stocke les images disque forensiques"
        ],
        "x": "AWS Artifact donne accès à la demande aux rapports SOC 2, ISO et PCI d'AWS ; régulateurs et clients peuvent les demander pendant le traitement de violation."
      },
      "adfc7956-2039-4882-a80c-65830163d522": {
        "a": "Une automatisation de réponse trop permissive peut elle-même devenir un chemin d'attaque ou causer des pannes",
        "q": "Pourquoi les runbooks de réponse devraient-ils être testés avec des rôles d'automatisation au moindre privilège ?",
        "wrong": [
          "AWS ne permet pas aux rôles d'automatisation de prendre des actions de confinement pendant un incident",
          "Le moindre privilège fait tourner les runbooks plus vite",
          "L'automatisation en réponse doit toujours tourner comme utilisateur root, dans les conditions décrites ici, pour ce cas"
        ],
        "x": "Délimitez les rôles de remédiation Lambda/SSM exactement aux actions dont le playbook a besoin."
      }
    },
    "summary": "Détection, confinement, éradication et reprise dans AWS. (Domaine 1.0)",
    "title": "Playbooks de réponse aux incidents"
  },
  "awss-monitor-analyze": {
    "cards": {
      "866b119c-0eee-411e-9261-310c528f7583": {
        "a": "L'historique de configuration et l'état de conformité des ressources dans le temps",
        "q": "Qu'enregistre AWS Config que CloudTrail n'enregistre pas ?",
        "wrong": [
          "La charge utile complète de requête et réponse de chaque appel d'API fait dans le compte",
          "Les métriques de performance en temps réel, dans des conditions de production typiques, dans ce cadre",
          "Les requêtes DNS faites par les ressources, dans les conditions décrites ici, pour la plupart des charges"
        ],
        "x": "CloudTrail journalise qui a fait quoi ; Config suit ce que la ressource est devenue."
      },
      "ee7fc582-9efd-4e47-8a4a-ac1819c8feb0": {
        "a": "Les règles Config évaluent les ressources ; Security Hub agrège les constats, y compris ceux de Config",
        "q": "Comment les règles AWS Config diffèrent-elles des normes Security Hub ?",
        "wrong": [
          "Ce sont le même service avec deux noms",
          "Les règles Config vérifient seulement les ressources dans une région ; Security Hub exécute les mêmes vérifications à travers toutes les régions",
          "Security Hub remplace Config entièrement"
        ],
        "x": "Config est le capteur ; Security Hub est un tableau de bord qui le consomme."
      },
      "2b4b42d3-8b8a-4a57-a00e-51467be94931": {
        "a": "Un ensemble empaqueté de règles Config et remédiations déployées ensemble, comme CIS",
        "q": "Qu'est-ce qu'un pack de conformité Config ?",
        "wrong": [
          "Un instantané sauvegardé de l'historique Config pour un compte, exporté pour les auditeurs comme preuve",
          "Une requête CloudTrail Lake sauvegardée",
          "Un paquet de politiques IAM pour auditeurs, dans le cadre de la pratique d'exploitation standard, dans cette configuration"
        ],
        "x": "Déployez la conformité de base à travers les comptes rapidement."
      },
      "c2dae5f6-bbf2-4436-bf6d-1a5c2bdb2833": {
        "a": "Stocker les journaux de flux dans S3 et interroger avec Athena en SQL sur des partitions bornées dans le temps",
        "q": "Comment analysez-vous les VPC Flow Logs à grande échelle pour une IP compromise sur 30 jours ?",
        "wrong": [
          "Ouvrir chaque flux de journal dans la console CloudWatch et chercher l'adresse IP jour par jour",
          "Chercher les constats GuardDuty pour l'adresse IP, comme mis en œuvre typiquement en pratique, en termes simples",
          "Télécharger 30 jours de journaux et les grep localement, dans un environnement de production typique, en gros termes"
        ],
        "x": "Partitionnez par date ; les balayages complets de données non partitionnées sont lents et coûteux."
      },
      "4a594279-be7d-4e39-9625-c3cdb6bd98b4": {
        "a": "Un trail d'organisation vers S3 avec politiques de cycle de vie transitionnant vers Glacier/Deep Archive",
        "q": "Quelle est la façon la moins chère de conserver 7 ans de CloudTrail pour l'audit ?",
        "wrong": [
          "CloudWatch Logs avec la rétention par défaut",
          "CloudTrail Lake avec l'option de rétention la plus longue, pour que chaque événement reste interrogeable 7 ans",
          "Instantanés EBS des serveurs de journaux"
        ],
        "x": "La rétention de conformité n'a pas besoin de stockage chaud interrogeable."
      },
      "9631a1c8-779d-4a5c-bc54-d7ae6ca3a25a": {
        "a": "Quand vous voulez un stockage d'événements géré et immuable interrogeable en SQL, avec rétention multi-année",
        "q": "Quand choisiriez-vous CloudTrail Lake plutôt qu'Athena pour l'analyse de journaux ?",
        "wrong": [
          "Lake est moins cher qu'Athena à tout volume",
          "Athena ne peut pas lire les fichiers journaux CloudTrail",
          "Quand vous voulez que CloudTrail détecte les menaces lui-même, pour que GuardDuty ne soit plus nécessaire dans le compte"
        ],
        "x": "Lake est conçu pour cela (rétention jusqu'à 10 ans selon l'option tarifaire) ; Athena est flexible mais vous gérez les données S3 et le cycle de vie."
      },
      "bdad2c55-ded2-4a8b-8995-df000751c3f2": {
        "a": "Un attaquant opérant dans une région où la journalisation n'a jamais été activée",
        "q": "Contre quoi l'activation de « toutes les régions » sur un trail protège-t-elle ?",
        "wrong": [
          "Rien ; chaque région est journalisée par défaut, dans la situation décrite",
          "Cela double le coût du trail sans ajouter de couverture, puisque chaque région est journalisée de toute façon",
          "Cela affecte seulement les régions AWS GovCloud, dans les conditions décrites ici, pour ce réseau"
        ],
        "x": "Les régions futures sont incluses automatiquement."
      },
      "d19d71d3-2815-461b-ab33-83dd5add0605": {
        "a": "Une politique de destination de journaux plus une politique de clé KMS qui autorisent toutes deux le compte central",
        "q": "Comment des CloudWatch Logs chiffrés par KMS peuvent-ils être partagés avec un compte de sécurité central ?",
        "wrong": [
          "Copier les journaux manuellement vers le compte central, dans une configuration de production conventionnelle, dans ce contexte",
          "Retirer le chiffrement KMS avant de partager",
          "Donner au compte central les identifiants IAM du compte source pour qu'il lise et déchiffre les journaux"
        ],
        "x": "La destination de journaux et la clé doivent toutes deux autoriser le consommateur."
      },
      "5020f75a-8860-45bc-8d01-b98f938db22e": {
        "a": "Requêtes ad hoc sur les groupes de journaux pour trouver des indicateurs",
        "q": "À quoi sert CloudWatch Logs Insights pendant la réponse ?",
        "wrong": [
          "Archivage à long terme des groupes de journaux à coût de stockage moindre",
          "Construire des tableaux de bord de métriques (pour cette configuration), selon la procédure en vigueur dans l'équipe",
          "Remplacer Athena pour les données S3 (pour cette application)"
        ],
        "x": "Plus vite que l'export quand les journaux sont déjà centralisés."
      },
      "c88ca7cd-2cbf-4c89-baf9-325262dc0f37": {
        "a": "S3 Object Lock en mode conformité sur le compartiment de journaux",
        "q": "Quelle fonction S3 prouve que les fichiers journaux n'ont pas été altérés, en complément de la validation par résumé CloudTrail ?",
        "wrong": [
          "S3 Versioning sur le compartiment de journaux, sans période de rétention définie",
          "S3 Transfer Acceleration (pour la plupart des charges de production)",
          "S3 Intelligent-Tiering, dans un environnement de production typique, dans ce scénario"
        ],
        "x": "Stockage WORM : pas même l'utilisateur root ne peut supprimer jusqu'à expiration de la rétention."
      },
      "7c06ce51-b381-4630-a7c2-b416d56576fe": {
        "a": "Elle montre quand une ressource est devenue non conforme et quel appel d'API l'a changée",
        "q": "Quelle est la valeur de sécurité de la vue chronologique AWS Config ?",
        "wrong": [
          "Elle prédit quand une ressource dérivera pour que les changements soient bloqués d'avance",
          "Elle remplace les tests d'intrusion",
          "Elle chiffre les ressources non conformes, dans des conditions d'exploitation ordinaires, pour cette configuration"
        ],
        "x": "Attribution plus historique d'état en une vue."
      },
      "de4dc4fb-0370-4722-886b-4841d75eca4f": {
        "a": "Une règle Config plus EventBridge sur les événements de changement de conformité vers SNS ou Lambda, dans ce contexte",
        "q": "Comment détectez-vous les changements de politique de compartiment S3 en quasi temps réel ?",
        "wrong": [
          "Faire sonder chaque politique de compartiment depuis la console chaque heure par quelqu'un et la comparer à la base",
          "Activer Macie et attendre ses constats quotidiens, dans des conditions de production typiques, en termes simples",
          "Vérifier CloudTrail manuellement une fois par jour"
        ],
        "x": "Détectez la dérive, puis notifiez ou remédiez automatiquement."
      },
      "5f776362-e843-412f-b578-f2da0d1db63b": {
        "a": "Collecter les données Config de plusieurs comptes et régions en une vue pour la conformité centrale",
        "q": "À quoi sert un agrégateur AWS Config ?",
        "wrong": [
          "Agréger les coûts CloudTrail et Config à travers les comptes en une vue de facturation pour les équipes centrales",
          "Fusionner les politiques IAM de plusieurs comptes",
          "Combiner les VPC en un réseau"
        ],
        "x": "Essentiel pour la gouvernance multi-compte."
      },
      "d5d9d45c-48a9-4891-8b98-57cf4480a446": {
        "a": "Les événements de données (objet S3, Lambda) sont à haut volume et facturés par événement",
        "q": "Pourquoi les événements de données CloudTrail devraient-ils être activés sélectivement plutôt que partout ?",
        "wrong": [
          "Les événements de données sont gratuits mais ralentissent CloudTrail, dans le cadre de l'administration routinière",
          "Les événements de données ne peuvent pas être filtrés par ressource, dans un environnement de production typique, en usage normal",
          "Activer les événements de données éteint les événements de gestion, si bien que l'historique du plan de contrôle est perdu"
        ],
        "x": "Les événements de gestion couvrent déjà l'activité du plan de contrôle gratuitement."
      },
      "c5bdecab-207f-4587-b1e3-5855c65623c5": {
        "a": "Journaliser lectures et écritures séparément, gardant l'historique de changement à volume moindre",
        "q": "Que permet la séparation lecture contre écriture des « événements de gestion » dans CloudTrail ?",
        "wrong": [
          "Elle chiffre les événements en lecture seule avec une clé KMS différente des événements d'écriture",
          "Elle s'applique seulement aux appels d'API S3",
          "Elle exige CloudTrail Lake activé, dans des conditions d'exploitation ordinaires, pour cette plateforme"
        ],
        "x": "Bien des organisations journalisent toujours les écritures et les lectures seulement pour les services sensibles."
      }
    },
    "summary": "Config, Flow Logs, Athena et analyse centralisée. (Domaine 2.0)",
    "title": "Supervision et analyse des journaux"
  }
};
