// Traduction fr-FR (français de France, registre « vous ») des decks
// AWS Security awss-threat-detect … awss-governance (10 decks,
// 161 cartes, aucun puzzle) — tranches cartes des 2026-12-22, qui
// accompagnent les leçons AWS Security traduites (10/10). SOURCE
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
  },
  "awss-network-security": {
    "title": "Contrôles de sécurité réseau",
    "summary": "Conception de VPC, NACL et groupes de sécurité, WAF et Shield. (Domaine 3.0)",
    "cards": {
      "02519b9e-fe74-4b0b-bf40-2353c9651b1a": {
        "a": "Les points de passerelle sont des cibles de table de routage gratuites ; les points d'interface sont des ENI facturées",
        "q": "Quelle est la différence entre un point de terminaison de passerelle et un point de terminaison d'interface ?",
        "wrong": [
          "Les points de passerelle coûtent plus que les points d'interface",
          "Les points d'interface sont des cibles de table de routage gratuites",
          "Il n'y a aucune différence de coût ou de mécanisme"
        ],
        "x": "Les points de passerelle n'existent que pour S3 et DynamoDB ; les points d'interface (PrivateLink) couvrent la plupart des services et facturent à l'heure plus par Go. Concevez pour le coût : utilisez les passerelles où disponibles."
      },
      "14b1b14b-eb21-4aec-b7f7-ac1c7ae56d62": {
        "a": "Le trafic vers S3, DynamoDB et autres services reste sur le réseau privé AWS",
        "q": "Pourquoi les points de terminaison VPC sont-ils une amélioration de sécurité sur une passerelle Internet pour atteindre les services AWS ?",
        "wrong": [
          "Ils donnent plus de débit que Direct Connect en utilisant la dorsale interne d'AWS",
          "Ils suppriment le besoin de politiques IAM",
          "Ils chiffrent le trafic à travers l'appairage VPC, comme typiquement mis en œuvre en pratique, pour cette conception"
        ],
        "x": "Les points de terminaison de passerelle (S3, DynamoDB) et d'interface (AWS PrivateLink, la plupart des autres services) gardent le trafic sur le réseau AWS, n'exigent aucune IP publique, et chaque point peut porter sa propre politique."
      },
      "2a175c17-e35d-44a4-8371-347da8f787e9": {
        "a": "Un groupe web autorisant 443 depuis 0.0.0.0/0 et 22 seulement depuis le groupe de sécurité du bastion",
        "q": "Une application a besoin de HTTPS depuis Internet mais SSH seulement depuis un sous-réseau bastion. Combien de groupes de sécurité et quelles règles ?",
        "wrong": [
          "Un groupe autorisant 22 et 443 depuis 0.0.0.0/0, dans le cadre de la pratique d'exploitation standard, dans ce cas",
          "Deux NACL et aucun groupe de sécurité",
          "Un groupe web autorisant 443 depuis 0.0.0.0/0 et 22 depuis le CIDR du VPC, pour que le bastion soit couvert"
        ],
        "x": "Référencer l'identifiant du groupe de sécurité du bastion (pas une plage IP) garde la règle correcte quand les instances changent."
      },
      "5b89f0b3-0eaf-4f57-bb73-f23068983c3e": {
        "a": "Filtrer les requêtes web de couche 7 (SQLi, XSS, robots) devant les points de terminaison web, dans l'ensemble",
        "q": "Quel est le cas d'usage principal d'AWS WAF ?",
        "wrong": [
          "Bloquer le DDoS volumétrique à la couche 3, dans des conditions de production typiques, dans ce déploiement",
          "Chiffrer le trafic entre services",
          "Balayer les instances EC2 et conteneurs pour les vulnérabilités connues avant qu'ils soient exposés aux utilisateurs"
        ],
        "x": "WAF s'attache à ALB, CloudFront, API Gateway et points similaires. Ce n'est pas un pare-feu réseau ; appariez-le avec groupes de sécurité et NACL."
      },
      "785af602-aaf2-4723-b09c-1a7b48b3ae94": {
        "a": "Aucun compartiment du compte ne peut devenir public via ACL ou politiques, comme attendu",
        "q": "Que garantit l'activation du « blocage de l'accès public » au niveau du compte pour S3 ?",
        "wrong": [
          "Chaque compartiment est chiffré au repos, dans les conditions décrites ici, pour ce service",
          "La gestion des versions est activée sur chaque compartiment, dans les conditions décrites ici, dans l'ensemble",
          "La journalisation d'accès serveur est activée pour chaque compartiment, pour que l'accès public puisse être vu"
        ],
        "x": "C'est le garde-fou S3 unique le plus efficace."
      },
      "92dab0d6-f50c-427d-8b0c-561f3e110612": {
        "a": "Sous-réseau privé sans route NAT/IGW plus points de terminaison d'interface VPC pour SSM, pour usage général",
        "q": "Comment empêchez-vous une instance EC2 d'atteindre Internet tout en autorisant encore SSM ?",
        "wrong": [
          "Retirer le groupe de sécurité de l'instance, dans une configuration de production conventionnelle, pour ce déploiement",
          "Désactiver l'interface réseau de l'instance, dans le cadre de la pratique d'exploitation standard, sur cette base",
          "Cela ne peut pas se faire : Session Manager a besoin d'une passerelle NAT ou route Internet pour atteindre le service SSM"
        ],
        "x": "Session Manager fonctionne sans aucun chemin Internet."
      },
      "945d9d4a-f040-43a6-b3a3-9541eeac3839": {
        "a": "Groupes gérés pour les menaces courantes (Top 10 OWASP, mauvaises entrées connues) ; règles personnalisées pour la logique métier",
        "q": "Quand devriez-vous utiliser les groupes de règles gérés WAF contre les règles personnalisées ?",
        "wrong": [
          "Règles personnalisées seulement ; les groupes gérés sont trop larges",
          "Groupes gérés seulement ; les règles personnalisées ne peuvent pas bloquer",
          "Groupes gérés pour tout, puisqu'ils remplacent le besoin de tests d'intrusion de l'application"
        ],
        "x": "Commencez géré, ajoutez personnalisé pour les spécificités de votre application."
      },
      "a92ae04a-3b97-4934-80b0-acc1395e0f1b": {
        "a": "Inspection de couches 3-7 avec état, gérée de façon centrale, avec règles Suricata à travers les VPC",
        "q": "À quoi sert AWS Network Firewall que les groupes de sécurité ne peuvent pas faire ?",
        "wrong": [
          "Filtrage avec état par instance qui remplace les groupes de sécurité attachés à chaque instance dans ce contexte précis",
          "Il est gratuit dans chaque compte",
          "Il filtre seulement les requêtes DNS"
        ],
        "x": "Utilisez-le comme point d'inspection de transit ; les groupes restent par instance."
      },
      "af1eca18-404c-4b2b-af72-a841e6a6a868": {
        "a": "Isolement du rayon d'explosion : garde-fous, journaux et voies de privilège séparés par environnement",
        "q": "Quel est le bénéfice de sécurité de comptes AWS séparés par environnement sur un compte avec séparation IAM ?",
        "wrong": [
          "C'est moins cher qu'un compte",
          "IAM ne peut exprimer les frontières d'environnement, alors les comptes séparés sont la seule frontière possible",
          "Cela supprime le besoin de VPC"
        ],
        "x": "Le multi-compte est la frontière de sécurité recommandée par AWS."
      },
      "b2464847-9d3f-42a8-bf99-02f5f4548ec8": {
        "a": "Seuls les équilibreurs de charge en sous-réseaux publics ; niveaux application et données privés sur deux AZ ou plus, dans ce cadre",
        "q": "Un VPC multi-niveau a besoin de sous-réseaux web, application et données. Quelle est la disposition la plus sûre ?",
        "wrong": [
          "Tous les niveaux en sous-réseaux publics protégés par des groupes de sécurité stricts, sur au moins deux AZ",
          "Un sous-réseau pour chaque niveau dans une seule AZ",
          "Niveau données en sous-réseaux publics avec groupes de sécurité stricts"
        ],
        "x": "Aucune instance que les utilisateurs atteignent directement ne devrait détenir de données. Les niveaux privés atteignent Internet en sortie par NAT s'ils en ont besoin."
      },
      "b83ddefe-ab1b-4f6a-9764-ca740438e1dd": {
        "a": "Numéro de règle croissant ; la première correspondance gagne, alors mettez les refus spécifiques sur de bas numéros",
        "q": "Les règles NACL sont évaluées dans quel ordre ?",
        "wrong": [
          "Numéro de règle décroissant",
          "Toutes les règles de refus sont évaluées d'abord, puis toutes les règles d'autorisation, quels que soient leurs numéros",
          "Le CIDR le plus spécifique d'abord"
        ],
        "x": "La règle 100 bat la règle 200 quels que soient autorisation ou refus."
      },
      "bcbd3e32-e9ee-4375-b08a-9bcfbd1d5b6f": {
        "a": "Les règles fondées sur le débit limitent les inondations par IP à la couche 7 ; Shield Advanced couvre le DDoS aux couches 3, 4 et 7",
        "q": "Quelle est la différence entre une règle WAF fondée sur le débit et AWS Shield Advanced ?",
        "wrong": [
          "C'est la même fonction avec deux noms",
          "Shield Advanced remplace le besoin de WAF",
          "Les règles fondées sur le débit comptent les requêtes par instance EC2 ; Shield Advanced compte les requêtes par IP à la périphérie"
        ],
        "x": "Utilisez les deux : WAF pour l'abus applicatif, Shield pour les attaques volumétriques."
      },
      "c0a90b92-7f5f-48e9-af76-822d2921b866": {
        "a": "Dans un VPC de sécurité dédié attaché à la passerelle de transit",
        "q": "Dans une conception Transit Gateway en étoile, où les appareils d'inspection devraient-ils se placer ?",
        "wrong": [
          "Dans chaque VPC rayon",
          "Dans le compte de gestion, pour que le trafic soit inspecté avant d'atteindre tout rayon",
          "Sur chaque passerelle Internet, dans des conditions d'exploitation ordinaires, dans bien des cas"
        ],
        "x": "Contrôle centralisé sans appareils par VPC."
      },
      "e01d4bfd-52b8-41bc-8a8c-3a6f2ff2dd1b": {
        "a": "Les groupes de sécurité sont avec état et autorisation seulement ; les NACL sont sans état et peuvent refuser",
        "q": "Un groupe de sécurité et une NACL filtrent tous deux le trafic. Quelle est la différence de comportement clé ?",
        "wrong": [
          "Les NACL sont avec état et autorisation seulement ; les groupes de sécurité sont sans état avec règles de refus",
          "Il n'y a aucune différence de comportement, seulement la portée, dans les conditions décrites ici, pour cette plateforme",
          "Les groupes de sécurité prennent en charge les règles de refus explicites ; les NACL non, dans des circonstances ordinaires"
        ],
        "x": "Les groupes de sécurité autorisent le trafic de retour automatiquement ; les NACL exigent des règles explicites pour le trafic de retour sur les ports éphémères."
      },
      "e5b72150-9a8d-4bbb-a8e3-f32f0dcd18f2": {
        "a": "Passez la règle en mode Count pour journaliser les correspondances sans bloquer, puis réglez les exclusions",
        "q": "Un WAF bloque du trafic légitime après une mise à jour de règle gérée. Quelle est la réponse immédiate la plus sûre ?",
        "wrong": [
          "Supprimer l'ACL web pour que le trafic coule à nouveau, dans des conditions d'exploitation ordinaires, comme couramment configuré",
          "Désactiver WAF sur l'équilibreur de charge pour l'environnement décrit selon la configuration en place dans le cadre du déploiement décrit ici",
          "Ajouter une règle tout-autoriser au-dessus du groupe géré jusqu'à ce que le fournisseur corrige la mise à jour"
        ],
        "x": "Le mode Count donne la visibilité sans panne."
      },
      "f5bab6e5-d263-440f-a8ef-33a05c9e6026": {
        "a": "Protection DDoS automatique pour CloudFront, Route 53, ALB et Elastic IP",
        "q": "Que fournit AWS Shield Standard sans coût supplémentaire ?",
        "wrong": [
          "Groupes de règles gérés WAF",
          "Accès 24 h/24 et 7 j/7 à l'équipe d'intervention Shield et protection des coûts de montée en charge pendant une attaque",
          "Bot Control pour les applications web, dans des conditions d'exploitation ordinaires, dans ce cadre"
        ],
        "x": "Toujours actif ; Advanced ajoute coût, DRT et protection des coûts."
      }
    }
  },
  "awss-iam-advanced": {
    "title": "IAM avancé et fédération",
    "summary": "SCP, limites de permissions, rôles inter-comptes, Cognito et SSO. (Domaine 4.0)",
    "cards": {
      "15276774-60cb-4936-b148-a4af61682554": {
        "a": "Un rôle IAM inter-compte avec un identifiant externe et une politique d'approbation limitée au compte partenaire",
        "q": "Un partenaire a besoin d'un accès en lecture à un compartiment S3 de votre compte. Quel est le motif le plus sécurisé ?",
        "wrong": [
          "Partager les identifiants d'un utilisateur IAM existant",
          "Rendre le compartiment public pour la durée du travail, comme couramment configuré en production, en règle générale",
          "Créer un utilisateur IAM avec clés permanentes pour le partenaire et les partager seulement par canal sécurisé"
        ],
        "x": "L'identifiant externe empêche les attaques de député confondu."
      },
      "33f7aba9-16e2-48bd-bc45-358bf39155a1": {
        "a": "SSO centralisée du personnel à travers comptes AWS et applications métier avec ensembles de permissions, en règle générale",
        "q": "À quoi sert IAM Identity Center (successeur d'AWS SSO) ?",
        "wrong": [
          "Inscription et connexion destinées aux clients pour applications web et mobiles pour ce type de charge de travail dans les conditions d'exploitation décrites",
          "Gérer les paires de clés EC2 pour l'accès SSH",
          "Héberger des sites statiques depuis S3"
        ],
        "x": "Une identité, de nombreux comptes, aucune clé de longue durée."
      },
      "3f1b3d40-a15b-4100-8203-0362e10fd322": {
        "a": "Les rôles liés au service sont définis et verrouillés par le service AWS ; les rôles de service sont les vôtres",
        "q": "Quelle est la différence entre un rôle lié au service et un rôle de service ?",
        "wrong": [
          "Il n'y a aucune différence",
          "Les rôles de service sont toujours plus sûrs dans le cadre du déploiement décrit ici pour ce type de charge de travail",
          "Les rôles liés au service exigent une rotation manuelle des clés pour l'environnement décrit selon la configuration en place"
        ],
        "x": "Vous ne pouvez modifier les permissions d'un rôle lié au service ; un rôle de service est créé et géré par vous pour qu'un service l'assume. Préférez les rôles liés au service où disponibles."
      },
      "40f3d475-ef86-4b3c-a3a8-fdda5b14f0a3": {
        "a": "L'appelant doit appartenir à un compte de votre Organization",
        "q": "Qu'impose la clé de condition IAM aws:PrincipalOrgID ?",
        "wrong": [
          "MFA doit être présent pour l'appel, dans une configuration de production conventionnelle, dans ce cas",
          "L'appel doit utiliser TLS 1.2 ou plus récent, dans des conditions d'exploitation ordinaires",
          "Que l'appelant est l'utilisateur root d'un compte à l'intérieur de votre Organization"
        ],
        "x": "Utilisez-la dans les politiques de compartiment S3 et de clé KMS pour les garde-fous de périmètre de données."
      },
      "4e1e3c0b-c2b1-4412-8c86-08f2ac34c6b0": {
        "a": "Les User Pools connectent les utilisateurs ; les Identity Pools échangent les identités contre des identifiants AWS, en règle générale",
        "q": "Cognito User Pools contre Identity Pools : lequel fait quoi ?",
        "wrong": [
          "Ce sont des services identiques",
          "Les Identity Pools stockent les mots de passe utilisateurs",
          "Les User Pools émettent des identifiants AWS directement aux utilisateurs"
        ],
        "x": "Les User Pools sont l'annuaire (inscription, connexion, MFA) ; les Identity Pools fédèrent ces identités ou d'autres en identifiants AWS temporaires."
      },
      "5bc5e5a2-54ac-44a4-a011-3293dcae7514": {
        "a": "Pour déléguer une administration limitée aux développeurs : ils peuvent créer des rôles mais jamais dépasser la limite",
        "q": "Quand utiliseriez-vous une limite de permissions IAM au lieu d'une SCP ?",
        "wrong": [
          "Pour accorder l'accès à un autre compte",
          "Pour remplacer MFA pour les utilisateurs privilégiés",
          "Pour plafonner ce qu'une politique de compartiment peut accorder aux principaux d'autres comptes"
        ],
        "x": "Les limites permettent une délégation sûre ; les SCP gouvernent des comptes entiers."
      },
      "89923e34-9b5c-49d9-aed6-e9f70ab2af84": {
        "a": "Ajoutez une condition MFA (aws:MultiFactorAuthPresent) à la politique d'approbation du rôle",
        "q": "Comment imposez-vous MFA pour toutes les assumptions de rôle privilégiées ?",
        "wrong": [
          "Activer MFA sur l'instance EC2 pour les connexions SSH, dans les conditions décrites ici, en termes simples",
          "Cela ne peut pas être imposé pour l'assumption de rôle, dans des conditions de production typiques, pour ce réseau",
          "Utiliser une SCP seulement, parce que les politiques d'approbation de rôle ne peuvent évaluer les conditions MFA"
        ],
        "x": "La politique d'approbation est la porte ; les conditions là s'appliquent avant qu'aucune session commence."
      },
      "98bdb8c3-ec0f-4b85-90fa-edf93b00476c": {
        "a": "Fédération OIDC depuis le fournisseur d'identité (ex. GitHub Actions) pour assumer un rôle de courte durée",
        "q": "Comment les pipelines CI/CD devraient-ils s'authentifier à AWS sans clés de longue durée ?",
        "wrong": [
          "Stocker des clés d'accès de longue durée comme secrets de dépôt chiffrés et les pivoter tous les 90 jours environ",
          "Utiliser les clés d'accès du compte root",
          "Partager les clés d'un utilisateur IAM à travers chaque pipeline"
        ],
        "x": "Aucun secret statique à pivoter ou fuiter."
      },
      "a238ae41-1cd7-4af8-9c43-423f61113efb": {
        "a": "Une partie malveillante trompe votre rôle pour qu'il agisse en son nom en omettant la vérification d'identifiant externe, en usage ordinaire",
        "q": "Qu'est-ce que le problème du député confondu dans les rôles inter-comptes ?",
        "wrong": [
          "Un trou dans la journalisation CloudTrail quand un rôle est assumé depuis un autre compte, cachant qui a agi et pourquoi",
          "Un échec MFA quand les rôles sont chaînés",
          "Un bogue de rotation de clé KMS"
        ],
        "x": "Exigez toujours un identifiant externe unique pour les politiques d'approbation tierces."
      },
      "b9b35571-9e80-49dc-8458-42c96fcada8f": {
        "a": "KMS évalue les deux : la politique de clé est la porte principale",
        "q": "Une politique de clé et une politique IAM comptent toutes deux pour KMS. Pourquoi ?",
        "wrong": [
          "Les politiques IAM sont ignorées pour les clés KMS, à des fins pratiques",
          "Les politiques de clé sont optionnelles pour les clés gérées par le client, alors la politique IAM seule décide",
          "Seules les SCP contrôlent l'accès aux clés KMS, dans cette application"
        ],
        "x": "La politique de clé est la porte principale : les politiques IAM ne prennent effet que si la politique de clé autorise le compte à déléguer (comme le fait la politique par défaut)."
      },
      "d4b8ac6d-9581-4d28-b222-400c3f5cace5": {
        "a": "Signaler les permissions accordées mais jamais utilisées pour resserrer les politiques vers le moindre privilège, dans cette plateforme",
        "q": "Quel est le but des constats d'accès inutilisé IAM Access Analyzer ?",
        "wrong": [
          "Supprimer les politiques automatiquement une fois inutilisées un nombre fixé de jours selon les réglages actuellement en vigueur ici pour le périmètre concerné par cette question",
          "Bloquer tous les changements IAM jusqu'à revue comme le prévoit la configuration décrite dans la situation présentée par la question dans ce contexte précis",
          "Générer des certificats de conformité"
        ],
        "x": "Alimentez les constats dans un cycle régulier de revue d'accès."
      },
      "e3c81f79-863a-4fbc-bb7a-912ee51fb9b4": {
        "a": "Elles n'accordent jamais de permissions ; elles fixent seulement le maximum autorisé",
        "q": "Quelle est la limitation critique des politiques de contrôle de service (SCP) ?",
        "wrong": [
          "Elles accordent l'accès administrateur à chaque principal d'un compte membre",
          "Elles restreignent même le compte de gestion, dans des conditions d'exploitation ordinaires",
          "Elles remplacent les politiques IAM dans les comptes membres, comme couramment compris"
        ],
        "x": "Une autorisation SCP sans autorisation de politique d'identité refuse toujours."
      }
    }
  },
  "awss-data-protection": {
    "title": "Protection des données et chiffrement",
    "summary": "KMS, chiffrement S3, CloudHSM, ACM et Macie. (Domaine 5.0)",
    "cards": {
      "0443481c-d32d-4dfe-9ddc-3b74b0700464": {
        "a": "Vous ne pouvez modifier leur politique de clé ni changer la rotation, et vous ne pouvez les utiliser à travers les comptes, en termes simples",
        "q": "Quel est le risque d'utiliser des clés KMS gérées par AWS pour des données hautement sensibles ?",
        "wrong": [
          "Elles utilisent un chiffrement plus faible que les clés gérées par le client, alors elles échouent la plupart des normes de conformité",
          "Elles expirent chaque année et doivent être recréées",
          "Elles coûtent plus que les clés gérées par le client"
        ],
        "x": "L'examen attend des clés gérées par le client pour les données réglementées."
      },
      "0d055322-02c7-431b-a6c4-c2e7dc7004b9": {
        "a": "Une clé de données KMS au niveau du compartiment réutilisée pour les objets, coupant les appels d'API KMS jusqu'à 99 %",
        "q": "Que sont les clés de compartiment S3 et pourquoi comptent-elles pour le coût ?",
        "wrong": [
          "Elles remplacent les politiques de compartiment pour le chiffrement",
          "Elles éteignent le chiffrement KMS pour les petits objets pour que les requêtes restent dans le quota KMS",
          "Elles s'appliquent seulement aux classes de stockage Glacier, dans les conditions décrites ici, en règle générale"
        ],
        "x": "Activez les clés de compartiment chaque fois que vous utilisez SSE-KMS à grande échelle."
      },
      "15d8df4f-2fa8-4553-b0c9-03d54943c4cd": {
        "a": "La politique de clé KMS doit autoriser CloudTrail à chiffrer (kms:GenerateDataKey)",
        "q": "Que doit-il être vrai pour le chiffrement de fichiers journaux CloudTrail avec KMS (SSE-KMS) ?",
        "wrong": [
          "Toute clé dans toute région fonctionne",
          "CloudTrail ne peut utiliser de clés KMS",
          "La clé doit être une clé gérée par AWS dans la même région que la région d'origine de la piste"
        ],
        "x": "Une politique de clé mal configurée casse silencieusement la livraison des journaux."
      },
      "188772dd-6e8e-4af8-b424-3f4d9629dfa3": {
        "a": "SSE-KMS, parce que chaque usage est journalisé dans CloudTrail avec l'identité requérante",
        "q": "SSE-S3 contre SSE-KMS contre SSE-C : lequel vous donne la piste d'audit de chaque déchiffrement ?",
        "wrong": [
          "SSE-S3",
          "SSE-C",
          "SSE-C, parce que vous fournissez la clé et S3 journalise chaque usage avec votre identité"
        ],
        "x": "SSE-S3 est gratuit et simple ; SSE-C signifie que vous gérez les clés entièrement."
      },
      "1918a1ff-1707-4107-9629-326e05041331": {
        "a": "Clés détenues par AWS, gérées par AWS (aws/service) et gérées par le client",
        "q": "Quels sont les trois types de clés KMS et quand chacun convient-il ?",
        "wrong": [
          "Symétriques, asymétriques et HMAC, choisies par type de données, en exploitation quotidienne",
          "Régionales, multi-régions et globales, choisies selon où vivent les données",
          "Logiciel, matériel et externe, choisies par magasin de clés, dans ce cas"
        ],
        "x": "Les clés détenues par AWS sont utilisées à l'intérieur des services et invisibles pour vous ; les clés gérées par AWS (aws/s3 etc.) sont créées pour vous et contrôlées par AWS ; les clés gérées par le client vous donnent le contrôle de politique, rotation et audit. Utilisez les clés gérées par le client pour les données sensibles."
      },
      "191f0728-bd8a-4f81-96aa-f6af310ca354": {
        "a": "Volumes et instantanés non chiffrés : chaque nouveau est chiffré automatiquement",
        "q": "Contre quoi le chiffrement par défaut EBS au niveau du compte protège-t-il ?",
        "wrong": [
          "Il active aussi le chiffrement par défaut pour chaque compartiment S3 et base RDS du compte",
          "Il remplace le besoin de clés KMS",
          "Il est activé par défaut dans chaque compte, dans les conditions décrites ici, dans ce système"
        ],
        "x": "Activez-le dans chaque région ; il ne chiffre pas les volumes préexistants."
      },
      "201d9b7a-2e6b-46b2-a62a-9f02d2c9197b": {
        "a": "Secrets Manager avec rotation automatique et récupération via le SDK à l'exécution",
        "q": "Quelle est la façon la plus sûre de stocker les identifiants de base de données pour une application sur EC2 ?",
        "wrong": [
          "Dans le fichier de configuration de l'application sur l'instance, lisible seulement par l'utilisateur applicatif",
          "Dans un compartiment S3 privé",
          "Dans Parameter Store comme String en clair, dans un environnement de production typique, à des fins pratiques"
        ],
        "x": "Jamais dans les variables d'environnement, le code, ou Parameter Store en clair."
      },
      "2689c365-f18f-453b-bc11-897e303c4947": {
        "a": "Rôle d'exécution avec kms:Decrypt porté à l'ARN de clé spécifique",
        "q": "Une fonction Lambda a besoin de déchiffrer avec KMS. Quelle est la configuration au moindre privilège ?",
        "wrong": [
          "AdministratorAccess sur le rôle d'exécution, dans cette configuration",
          "kms:* sur toutes les ressources",
          "Stocker le matériel de clé dans une variable d'environnement chiffrée sur la fonction"
        ],
        "x": "Portez à la fois la politique IAM et considérez les contraintes de politique de clé."
      },
      "289b9f88-ba2b-40b3-b369-3565161ad76a": {
        "a": "Détecter les certificats mal émis ou non autorisés pour vos domaines via les journaux CT publics, pour usage général",
        "q": "À quoi sert la surveillance de transparence des certificats dans ACM ?",
        "wrong": [
          "Renouveler les certificats avant qu'ils expirent",
          "Émettre des certificats privés pour services internes et les journaliser aux journaux CT publics dans les conditions d'exploitation décrites",
          "Chiffrer les objets dans S3"
        ],
        "x": "Attrape l'émission pirate tôt."
      },
      "31cf74dd-0c08-4053-b133-c7d48c47dfb6": {
        "a": "Surveillance continue de S3 pour nouvelles données sensibles plus constats automatisés vers Security Hub, pour la plupart des charges de production",
        "q": "Comment Macie aide-t-il à remplir les obligations de protection des données au-delà de la découverte initiale ?",
        "wrong": [
          "Macie chiffre les données sensibles qu'il trouve",
          "Il supprime les fichiers contenant des données sensibles dès qu'il les trouve",
          "Macie remplace les outils DLP d'entreprise"
        ],
        "x": "La découverte est le jour un ; Macie surveille la dérive."
      },
      "3942d9ff-60d9-420a-adcf-12f61e68d351": {
        "a": "Crypto-déchiquetage : détruire le matériel de clé KMS pour que le texte chiffré ne puisse jamais être déchiffré",
        "q": "Une entreprise doit prouver que les données supprimées sont irrécupérables dans le cloud. Quelle est la méthode acceptée ?",
        "wrong": [
          "Vider le compartiment",
          "Désactiver la gestion des versions sur le compartiment",
          "Retirer toutes les politiques IAM et de compartiment pour que personne ne puisse jamais relire les objets"
        ],
        "x": "Supprimer les objets S3 seuls laisse des copies répliquées ; tuer les clés est définitif."
      },
      "3a7b2273-3463-4602-86a7-8b74089337b9": {
        "a": "Seulement si la politique de clé autorise explicitement le compte externe",
        "q": "Une politique de clé KMS autorise la clé pour un compte, mais une politique IAM dans un autre compte l'autorise aussi. Le déchiffrement inter-compte fonctionne-t-il ?",
        "wrong": [
          "Oui : l'autorisation IAM dans l'autre compte suffit, parce que IAM écrase les politiques de clé",
          "Non, les clés KMS ne peuvent jamais être utilisées à travers les comptes, à cette fin",
          "Seulement si la clé est stockée dans CloudHSM, dans le cadre des opérations quotidiennes"
        ],
        "x": "KMS se rabat par défaut sur l'autorité de la politique de clé contrairement à la plupart des services."
      },
      "3ce80bce-070d-497c-9729-ff7415192441": {
        "a": "Les données sont chiffrées avant d'atteindre AWS, alors AWS ne voit jamais le texte clair",
        "q": "Pourquoi le chiffrement côté client est-il encore pertinent quand SSE-KMS existe ?",
        "wrong": [
          "Il est toujours plus rapide que SSE-KMS, dans les conditions décrites ici, dans cette architecture",
          "SSE-KMS est considéré insécurisé",
          "Il est légalement requis pour toutes les données réglementées stockées dans tout cloud public"
        ],
        "x": "Compromis : vous possédez la gestion de clés et perdez certaines fonctions de service."
      },
      "414d9f27-5278-4e88-afa3-614c3d27e67c": {
        "a": "CloudHSM est du matériel mono-locataire que vous exploitez ; KMS est un service partagé géré",
        "q": "Quelle est la différence pratique entre CloudHSM et KMS ?",
        "wrong": [
          "CloudHSM est moins cher que KMS",
          "KMS ne peut utiliser de clés asymétriques",
          "Ils sont identiques à part la console"
        ],
        "x": "Choisissez CloudHSM pour les mandats réglementaires ; KMS pour tout le reste."
      },
      "486c5fc6-c7a3-4994-8087-ef71a5b7aadd": {
        "a": "Certificats publics ACM avec validation DNS, qu'ACM renouvelle automatiquement",
        "q": "Comment assurez-vous que les certificats TLS pour un ALB sont toujours valides sans renouvellement manuel ?",
        "wrong": [
          "Utiliser des certificats auto-signés avec validité de dix ans pour qu'ils n'aient jamais besoin de renouvellement",
          "Renouveler manuellement chaque année depuis une AC commerciale, dans un environnement de production typique, pour ce réseau",
          "Téléverser des certificats importés, qu'ACM renouvelle, dans des conditions de production typiques, pour ce service"
        ],
        "x": "Les certificats validés par e-mail ne peuvent se renouveler automatiquement de façon fiable."
      },
      "66524daf-76a4-40bd-8183-19fbb58d355b": {
        "a": "Sauvegardes centralisées pilotées par politique avec verrouillage de coffre (WORM) à travers services et comptes",
        "q": "Comment AWS Backup aide-t-il l'histoire de protection des données ?",
        "wrong": [
          "Il remplace le chiffrement pour les sauvegardes, puisque les coffres sont déjà isolés des autres comptes selon les réglages actuellement en vigueur ici",
          "Il fonctionne seulement pour les instances EC2 pour le périmètre concerné par cette question comme le prévoit la configuration décrite",
          "Les sauvegardes qu'il crée sont non chiffrées dans la situation présentée par la question dans ce contexte précis"
        ],
        "x": "Vault Lock donne des points de récupération résistants aux ransomwares."
      },
      "7a266b01-53e3-436d-b22c-0357ebbf94d9": {
        "a": "Chiffrement par défaut du compartiment (SSE-S3 ou SSE-KMS), comme énoncé ici",
        "q": "Quelle fonction S3 vous laisse exiger le chiffrement sur chaque téléversement d'objet ?",
        "wrong": [
          "Gestion des versions S3",
          "MFA Delete",
          "Points d'accès S3 avec un réglage de chiffrement sur chaque point d'accès"
        ],
        "x": "Depuis janvier 2023, S3 applique SSE-S3 à chaque nouvel objet par défaut ; réglez le défaut du compartiment à SSE-KMS où vous avez besoin de contrôle de clé, et ajoutez un refus de politique pour les téléversements sans l'en-tête de chiffrement requis."
      },
      "7ecc0ad0-cdff-4bbc-a6c7-b14bf7e4d5fe": {
        "a": "Les données sont chiffrées avec une clé de données ; la clé de données est chiffrée par la clé KMS",
        "q": "Qu'est-ce que le chiffrement enveloppe et pourquoi KMS l'utilise-t-il ?",
        "wrong": [
          "Les données sont chiffrées deux fois, d'abord avec une clé KMS puis avec une deuxième clé KMS",
          "Envelopper les données dans un tunnel TLS vers KMS",
          "Envoyer toutes les données à KMS pour être chiffrées directement, dans les conditions décrites ici, en usage normal"
        ],
        "x": "GenerateDataKey renvoie à la fois les versions en clair (utilisez puis jetez) et chiffrée (stockez)."
      },
      "7fdd61d5-4b41-4256-bb14-63eaa0241fa9": {
        "a": "Personne, même pas root, ne peut supprimer ou écraser les objets jusqu'à la fin de la rétention",
        "q": "Que garantit S3 Object Lock en mode conformité ?",
        "wrong": [
          "Chiffrement au repos avec une clé dédiée que même l'utilisateur root ne peut désactiver selon les réglages actuellement en vigueur ici",
          "Téléversements plus rapides pour gros objets pour le périmètre concerné par cette question comme le prévoit la configuration décrite",
          "Réplication inter-régions"
        ],
        "x": "Requis pour la rétention de style SEC 17a-4."
      },
      "9a8215d2-4869-4493-ac23-cc0be696d27f": {
        "a": "Chiffrer une fois et déchiffrer dans d'autres régions sans rechiffrement, pour DR et applications globales, dans ce réseau",
        "q": "Quel est le but des clés KMS multi-régions ?",
        "wrong": [
          "Elles sont moins chères que les clés mono-région dans ce contexte précis pour l'environnement décrit selon la configuration en place",
          "Elles remplacent CloudHSM pour la conformité dans le cadre du déploiement décrit ici pour ce type de charge de travail dans les conditions d'exploitation décrites",
          "Elles vous laissent déchiffrer les mêmes données chez d'autres fournisseurs cloud avec le même matériel dans la situation présentée par la question"
        ],
        "x": "Le matériel de clé se réplique ; chaque région journalise encore indépendamment."
      },
      "9b9becab-f567-4ff4-8025-6bbd17a6736d": {
        "a": "Partagez l'instantané et accordez au compte cible l'usage de la clé KMS",
        "q": "Comment partagez-vous un instantané RDS chiffré avec un autre compte ?",
        "wrong": [
          "Les instantanés chiffrés ne peuvent être partagés, dans des conditions d'exploitation ordinaires, dans ce contexte",
          "Copiez-le non chiffré d'abord, puis partagez, dans des conditions de production typiques, en termes larges",
          "Seul le compte de gestion peut partager des instantanés chiffrés à travers les comptes"
        ],
        "x": "Le partage d'instantané et la permission de clé sont tous deux requis."
      },
      "aa47aeb7-1cb4-4e4d-bc62-e19a12a8d2a0": {
        "a": "Elles limitent quels compartiments et actions peuvent être atteints par le point de terminaison",
        "q": "Comment les politiques de point de terminaison VPC améliorent-elles la protection des données pour l'accès S3 ?",
        "wrong": [
          "Elles chiffrent tout le trafic par le point et remplacent le besoin de politiques de compartiment",
          "Elles remplacent les politiques de compartiment",
          "Elles fonctionnent seulement pour DynamoDB"
        ],
        "x": "Même avec IAM large, la politique de point peut refuser les compartiments sensibles."
      },
      "b3301bcb-d5aa-4a7b-b3e7-ae0e5e67e953": {
        "a": "Quand vous avez besoin de rotation automatique, partage inter-compte, ou rotation intégrée RDS",
        "q": "Secrets Manager contre Parameter Store SecureString : quand Secrets Manager gagne-t-il ?",
        "wrong": [
          "Ce sont des services identiques",
          "Parameter Store gagne toujours pour les secrets rotatifs, dans les conditions décrites ici, dans cette plateforme",
          "Quand le coût compte le plus, parce que Secrets Manager est gratuit pour tout nombre de secrets stockés"
        ],
        "x": "Parameter Store est moins cher pour la configuration statique ; Secrets Manager pour les vrais secrets."
      },
      "bad6d30e-2ded-475e-97e1-aaae39d0fdd3": {
        "a": "CloudHSM (HSM dédié mono-locataire) ou KMS avec magasin de clés externe (XKS)",
        "q": "Une règle de conformité exige que le personnel AWS ne puisse accéder aux clés de chiffrement. Quelle option la satisfait ?",
        "wrong": [
          "SSE-S3",
          "Clés KMS gérées par AWS",
          "Chiffrement côté client avec clés générées par AWS KMS et mises en cache sur le client"
        ],
        "x": "KMS standard est multi-locataire géré par AWS ; CloudHSM donne un contrôle exclusif."
      },
      "c78ae185-46e5-4667-9d5d-27514675bdb3": {
        "a": "Politique de compartiment refusant les requêtes où aws:SecureTransport est faux",
        "q": "Comment TLS devrait-il être imposé pour les données en transit vers un compartiment S3 ?",
        "wrong": [
          "Activer la gestion des versions sur le compartiment pour que chaque requête soit enregistrée avec son protocole",
          "Utiliser SSE-KMS pour tous les objets, dans les conditions décrites ici, pour cette conception",
          "Activer le blocage de l'accès public"
        ],
        "x": "La clé de condition canonique pour l'imposition TLS."
      },
      "e00f2cb9-8025-4c61-b5e0-80862c51e64c": {
        "a": "Non ; les clés gérées par ACM ne quittent jamais le service",
        "q": "Une clé privée de certificat public ACM peut-elle être exportée ?",
        "wrong": [
          "Oui, à tout moment depuis la console, dans ce cas",
          "Seulement pour les certificats émis dans us-east-1 pour CloudFront",
          "Oui, par l'utilisateur root du compte, dans bien des cas"
        ],
        "x": "C'est une caractéristique de sécurité, pas une limitation, pour la plupart des cas d'usage."
      },
      "f4527bde-e95f-448c-b51f-1534f2516bd9": {
        "a": "Pour une délégation portée et temporaire sans modifier la politique de clé",
        "q": "Quand devriez-vous utiliser un octroi KMS au lieu de modifier la politique de clé ?",
        "wrong": [
          "Chaque fois qu'une permission doit être permanente, puisque les octrois remplacent entièrement la politique de clé",
          "Les octrois sont nécessaires pour tout utilisateur IAM utilisant une clé, comme couramment configuré",
          "Jamais ; les modifications de politique de clé sont toujours préférées, dans cet environnement"
        ],
        "x": "Les octrois sont des délégations programmatiques et révocables, souvent utilisées par les services AWS qui ont besoin d'un usage limité de clé."
      },
      "f7935fef-0b65-4d74-843f-20dbd52c53b7": {
        "a": "Crée nouveau matériel de clé selon un horaire et garde l'ancien pour le déchiffrement",
        "q": "Que fait la rotation automatique de clé pour les clés KMS gérées par le client ?",
        "wrong": [
          "Rechiffre toutes les données existantes avec le nouveau matériel, puis supprime l'ancien matériel",
          "Supprime l'ancien matériel de clé après rotation, comme couramment configuré en production, dans l'ensemble",
          "Elle est manuelle seulement pour les clés gérées par le client, dans les conditions décrites ici, dans ce réseau"
        ],
        "x": "La période de rotation est configurable de 90 à 2 560 jours (défaut 365), et la rotation à la demande est aussi disponible. Aucune donnée n'est rechiffrée."
      }
    }
  },
  "awss-secure-compute": {
    "title": "Calcul sécurisé et durcissement des charges de travail",
    "summary": "Inspector, Systems Manager et durcissement d'EC2/EKS. (Domaine 3.0)",
    "cards": {
      "0a222d33-61ac-4f0f-9ead-6646e23bf56f": {
        "a": "Un rôle inter-compte en lecture seule avec identifiant externe, limité dans le temps et journalisé",
        "q": "Quelle est la façon sûre de donner à un balayeur tiers l'accès à votre VPC ?",
        "wrong": [
          "Ouvrir les groupes de sécurité à la plage IP du fournisseur pour la durée du balayage selon la configuration en place",
          "Partager les clés d'un utilisateur IAM avec le fournisseur, dans un environnement de production typique, dans ce contexte",
          "Appairer le VPC du fournisseur définitivement"
        ],
        "x": "Aucun identifiant partagé, piste d'audit complète, révocation facile."
      },
      "14968858-8344-478c-ac49-345b079903ad": {
        "a": "Aucun port entrant ni clé SSH ; sessions autorisées IAM entièrement journalisées, dans des conditions d'exploitation ordinaires",
        "q": "Pourquoi SSM Session Manager est-il plus sûr que SSH avec paires de clés ?",
        "wrong": [
          "Il est plus rapide que SSH parce que le trafic saute la pile réseau de l'instance",
          "Il n'a pas besoin de permissions IAM",
          "Il utilise un chiffrement plus léger que SSH"
        ],
        "x": "Supprime tout le problème de gestion des clés SSH."
      },
      "2f894c92-6e15-408b-91ba-650199f0ca59": {
        "a": "Les vulnérabilités logicielles et l'accessibilité réseau dans EC2, images ECR et code Lambda",
        "q": "Qu'évalue Amazon Inspector que GuardDuty n'évalue pas ?",
        "wrong": [
          "Intrusions actives et comportement d'attaquant, trouvés en analysant journaux de flux VPC et requêtes DNS",
          "Exfiltration de données fondée sur DNS",
          "Activité d'API IAM anormale"
        ],
        "x": "Inspector trouve les CVE corrigeables ; GuardDuty trouve le comportement malveillant actif."
      },
      "3442730a-d132-43a1-b8f4-fb25c6f9e623": {
        "a": "Pour faire échouer la construction sur les CVE connues avant qu'une image atteigne la production",
        "q": "Pourquoi exécuter Inspector sur les images ECR dans le pipeline CI/CD ?",
        "wrong": [
          "Il accélère les constructions de conteneurs en mettant en cache les couches déjà balayées pour l'environnement décrit",
          "Il remplace les tests unitaires",
          "ECR ne peut stocker les résultats de balayage, dans les conditions décrites ici, pour ce déploiement"
        ],
        "x": "Déplacez vers la gauche : faites échouer la construction, pas l'audit."
      },
      "3a59a340-513d-44b9-b9c7-ec3fa844966a": {
        "a": "SSRF contre IMDSv1 a exposé les identifiants de rôle : imposez IMDSv2 et le moindre privilège",
        "q": "Quelle était la leçon de sécurité de la brèche Capital One de 2019 pour les architectes AWS ?",
        "wrong": [
          "Les compartiments S3 étaient publics par défaut, alors chaque compartiment devait être verrouillé à la main ensuite",
          "Le chiffrement KMS peut être contourné",
          "Un WAF arrête chaque attaque web"
        ],
        "x": "L'examen aime ce cas : service de métadonnées plus rôle trop large."
      },
      "4566ef31-0002-417b-99e3-868c477dda0e": {
        "a": "Un point de terminaison privé atteint par VPN ou bastion ; jamais public vers Internet",
        "q": "Comment l'accès au point de terminaison de cluster EKS devrait-il être sécurisé ?",
        "wrong": [
          "Utiliser un point public ouvert à 0.0.0.0/0, dans des conditions d'exploitation ordinaires, dans ce scénario",
          "Désactiver RBAC Kubernetes",
          "Utiliser un point public et partager un identifiant cluster-admin avec tous les développeurs"
        ],
        "x": "Les points de terminaison EKS publics sont une mauvaise configuration majeure."
      },
      "473195ba-a316-4573-a192-d9e5cd774192": {
        "a": "Correctifs programmés et automatisés avec référentiels et rapports de conformité à travers les flottes, comme typiquement mis en œuvre en pratique",
        "q": "Que fournit Systems Manager Patch Manager pour la conformité ?",
        "wrong": [
          "Il remplace le balayage Inspector",
          "Il corrige les objets S3",
          "C'est un outil manuel : chaque instance doit être corrigée à la main depuis la console EC2"
        ],
        "x": "Prouvez l'état des correctifs aux auditeurs de façon centrale."
      },
      "8332ecad-329f-4a7e-ae6a-4959c5d1befd": {
        "a": "Une politique qui refuse RunInstances à moins qu'IMDSv2 soit requis, plus une règle Config",
        "q": "Comment empêchez-vous les instances EC2 d'être lancées sans IMDSv2 ?",
        "wrong": [
          "Cela ne peut être imposé au moment du lancement",
          "Seulement en revoyant chaque lancement manuellement, dans les conditions décrites ici, avec cette approche",
          "Rien n'est nécessaire, parce qu'IMDSv1 a déjà été désactivé sur chaque type d'instance EC2"
        ],
        "x": "Garde-fou plus contrôle détectif. Vous pouvez aussi régler les défauts de métadonnées d'instance au niveau du compte pour que les nouveaux lancements exigent IMDSv2."
      },
      "89a618e7-b92c-4022-b0dc-4af4ebc48db5": {
        "a": "Rôle d'exécution au moindre privilège, aucun chemin Internet sauf besoin, et secrets depuis Secrets Manager, dans des circonstances ordinaires",
        "q": "Une fonction Lambda traite des PII. Quelles sont les trois principales étapes de durcissement ?",
        "wrong": [
          "Lui donner AdministratorAccess selon les réglages actuellement en vigueur ici pour le périmètre concerné par cette question comme le prévoit la configuration décrite",
          "La déployer dans un sous-réseau public dans le cadre du déploiement décrit ici pour ce type de charge de travail dans les conditions d'exploitation décrites",
          "La déployer dans un sous-réseau public avec un WAF devant, et stocker les secrets en variables d'environnement pour l'environnement décrit selon la configuration en place"
        ],
        "x": "Portez identité, réseau et secrets ensemble."
      },
      "9080a67e-e8c2-46d2-a0db-998ca1276e72": {
        "a": "Environnements de calcul isolés et attestés pour traiter des données hautement sensibles comme les clés crypto, dans la plupart des configurations",
        "q": "Que fournit l'activation de Nitro Enclaves pour les charges EC2 ?",
        "wrong": [
          "Réseau plus rapide entre instances, en contournant la pile réseau de l'hyperviseur dans la situation présentée par la question dans ce contexte précis",
          "Prix d'instance moins cher pour ce type de charge de travail dans les conditions d'exploitation décrites selon les réglages actuellement en vigueur ici",
          "Correctifs automatiques du système d'exploitation pour l'environnement décrit selon la configuration en place dans le cadre du déploiement décrit ici"
        ],
        "x": "Aucun stockage persistant, aucun accès admin, attestation cryptographique."
      },
      "908c6f07-9111-41b2-9cb9-f011f35c5ec8": {
        "a": "Appliquer de façon centrale les politiques WAF, Shield Advanced et groupes de sécurité à travers les comptes",
        "q": "Comment AWS Firewall Manager aide-t-il la sécurité d'infrastructure multi-compte ?",
        "wrong": [
          "Il remplace GuardDuty",
          "Il gère un compte à la fois, alors chaque compte a besoin de sa propre configuration Firewall Manager",
          "Il gère les utilisateurs IAM"
        ],
        "x": "Une politique, chaque compte conforme."
      },
      "cf267e1d-d6ca-475b-8af4-300978410ee3": {
        "a": "Produire automatiquement des AMI durcies, testées et versionnées pour que chaque instance se lance conforme, dans ce cadre",
        "q": "Quel est le but d'EC2 Image Builder dans un pipeline sécurisé ?",
        "wrong": [
          "Il construit seulement des images de conteneurs et les pousse vers ECR dans le cadre du déploiement décrit ici pour ce type de charge de travail",
          "Il remplace Patch Manager comme le prévoit la configuration décrite dans la situation présentée par la question dans ce contexte précis",
          "C'est un outil de facturation dans les conditions d'exploitation décrites selon les réglages actuellement en vigueur ici pour le périmètre concerné par cette question"
        ],
        "x": "Les images dorées éliminent les serveurs flocons de neige."
      },
      "d6898469-3f9d-41f7-9975-fa1cb0e156cb": {
        "a": "Le constat cryptomonnaie de GuardDuty plus alarmes d'anomalie CPU",
        "q": "Comment détectez-vous rapidement un mineur de crypto sur EC2 ?",
        "wrong": [
          "Vérifier le tableau de facturation en fin de mois pour dépense EC2 inattendue",
          "Attendre les plaintes d'utilisateurs sur la vitesse, sous les hypothèses habituelles",
          "Désactiver CloudTrail pour réduire le bruit, dans une configuration de production conventionnelle, en principe"
        ],
        "x": "Couches de détection : comportement, métriques, vulnérabilités."
      },
      "db32865d-eae0-4ccd-bc30-c6be90a463f0": {
        "a": "Permissions IAM fines par pod sans partager les identifiants du rôle de nœud",
        "q": "Que résout EKS Pod Identity (ou IRSA) ?",
        "wrong": [
          "Il remplace RBAC Kubernetes",
          "Il chiffre le trafic pod-à-pod pour que les pods ne puissent lire les identifiants les uns des autres",
          "Il fonctionne seulement sur AWS Fargate"
        ],
        "x": "Chaque compte de service obtient exactement l'accès AWS dont il a besoin."
      },
      "f4bd29e9-d11a-48b7-b9c5-a34ff9a0b742": {
        "a": "Chaque instance lancée par la flotte hérite automatiquement de la base sécurisée",
        "q": "Pourquoi les modèles de lancement Auto Scaling devraient-ils imposer IMDSv2 et EBS chiffré ?",
        "wrong": [
          "Cela améliore la performance d'instance pour le périmètre concerné par cette question",
          "C'est requis pour les Spot Instances",
          "Les modèles de lancement ne peuvent régler les options de métadonnées ou chiffrement, alors chaque instance doit être corrigée"
        ],
        "x": "Les défauts sécurisés au niveau du modèle battent les corrections par instance."
      },
      "f93a49c0-5f32-4869-a685-0ac48151e00f": {
        "a": "Envoyez à Security Hub, priorisez par exploitabilité, corrigez via Patch Manager",
        "q": "Comment les constats Inspector devraient-ils être opérationnalisés à grande échelle ?",
        "wrong": [
          "Envoyer chaque constat par e-mail à l'équipe propriétaire",
          "Ignorer les constats informatifs",
          "Désactiver Inspector après le premier balayage complet"
        ],
        "x": "Les constats sans pipeline de remédiation ne sont que du bruit."
      }
    }
  },
  "awss-governance": {
    "title": "Gouvernance de la sécurité à grande échelle",
    "summary": "Organizations, Control Tower, règles Config et auditabilité. (Domaine 6.0)",
    "cards": {
      "0353e52e-65e7-4422-9b4a-a9a59c7c29d3": {
        "a": "Les garde-fous requis : SCP, règles Config, journalisation, chiffrement et règles réseau, comme typiquement mis en œuvre en pratique",
        "q": "Que devrait définir un document de base de sécurité cloud ?",
        "wrong": [
          "Une liste de noms d'employés",
          "Texte marketing et descriptions destinées aux clients du programme de sécurité pour l'environnement décrit selon la configuration en place",
          "Seulement le budget de sécurité dans le cadre du déploiement décrit ici pour ce type de charge de travail dans les conditions d'exploitation décrites"
        ],
        "x": "Codifiez les non-négociables ; automatisez leur imposition."
      },
      "15c6d8a8-3da2-4afb-9dcb-ad4aeb79b5a5": {
        "a": "Une règle Config à l'échelle de l'organisation pour le chiffrement, rapportée de façon centrale",
        "q": "Qu'est-ce qu'un contrôle détectif pour assurer les normes de chiffrement à travers 100 comptes ?",
        "wrong": [
          "Vérifications manuelles de console dans chaque compte, enregistrées dans un tableur partagé",
          "Une SCP par compartiment",
          "Rappels par e-mail aux propriétaires de comptes, dans des conditions d'exploitation ordinaires, comme pratique standard"
        ],
        "x": "Détectez la dérive partout depuis un endroit."
      },
      "1f3c46da-288d-4617-a364-3b223a826450": {
        "a": "Provisionnement de comptes standardisé et préapprouvé avec bases appliquées automatiquement",
        "q": "Qu'est-ce que AWS Control Tower Account Factory ?",
        "wrong": [
          "Un calculateur de facturation",
          "Une file de tickets manuelle où les ingénieurs provisionnent chaque nouveau compte à la main",
          "Un gestionnaire de flotte EC2"
        ],
        "x": "Chaque nouveau compte naît conforme."
      },
      "21dfc2df-9e16-4419-806c-75dd3800b758": {
        "a": "Depuis le compte d'archive de journaux en utilisant Athena ou CloudTrail Lake",
        "q": "Comment CloudTrail inter-compte devrait-il être interrogé pendant un incident ?",
        "wrong": [
          "Se connecter à chaque compte à tour de rôle et chercher son propre historique d'événements CloudTrail",
          "Télécharger tous les journaux localement, dans les conditions décrites ici, dans cette configuration",
          "Demander à AWS Support d'exécuter la requête, dans un environnement de production typique, dans ce service"
        ],
        "x": "Une surface de requête pour chaque compte."
      },
      "2bc483f6-a0a1-4a4f-97b9-b74e7534c900": {
        "a": "Les outils de sécurité (GuardDuty, Security Hub, Macie) sont gérés de façon centrale",
        "q": "Comment un compte administrateur délégué améliore-t-il les opérations de sécurité ?",
        "wrong": [
          "Il accorde des droits admin dans chaque compte membre à l'équipe de sécurité centrale",
          "Il remplace les SCP",
          "Il est utilisé seulement pour la facturation"
        ],
        "x": "Le compte de gestion reste verrouillé ; les administrateurs de sécurité travaillent dans le compte délégué."
      },
      "360acee9-662f-4836-ae57-d9b4afc1ae40": {
        "a": "Les SCP plafonnent ce qu'un compte entier peut faire ; les limites de permissions plafonnent ce que les administrateurs délégués peuvent accorder",
        "q": "Comment SCP et limites de permissions fonctionnent-elles ensemble ?",
        "wrong": [
          "Elles entrent en conflit, alors un compte peut utiliser SCP ou limites de permissions mais jamais les deux",
          "Les limites écrasent les SCP",
          "Les SCP s'appliquent par utilisateur"
        ],
        "x": "Deux couches : plafond de compte, puis plafond de délégation."
      },
      "476f77e3-9e41-43fd-8c3e-0123bfb68d93": {
        "a": "Comptes séparés par charge de travail et environnement, gouvernés de façon centrale par SCP et journalisation",
        "q": "Quelle est la structure de comptes AWS recommandée pour la sécurité ?",
        "wrong": [
          "Un compte pour chaque charge et environnement, séparés par rôles IAM et étiquettes de ressource",
          "Un compte par développeur",
          "Les comptes ne peuvent être gouvernés de façon centrale"
        ],
        "x": "Les frontières de compte sont l'isolement le plus fort qu'AWS offre."
      },
      "4d2a0fb2-4ef4-4791-8b70-8bed63696b3f": {
        "a": "Règles EventBridge qui routent les constats par compte, gravité et étiquettes",
        "q": "Comment les constats de sécurité devraient-ils être routés automatiquement à la bonne équipe ?",
        "wrong": [
          "Envoyer chaque constat par e-mail à une liste de distribution, où chaque équipe choisit les siens",
          "Vérifier la console Security Hub quotidiennement, dans des conditions de production typiques, dans ce contexte",
          "Ignorer les constats de faible gravité"
        ],
        "x": "Les constats meurent dans les boîtes de réception ; routez-les aux propriétaires."
      },
      "61c04a1d-0447-41f9-af16-a1f5c2188273": {
        "a": "Les nouveaux comptes commencent avec des services autorisés minimaux ; les équipes demandent l'expansion par contrôle de changement, dans des conditions d'exploitation ordinaires",
        "q": "Quel est le principe derrière les SCP « refus par défaut » pour les nouveaux comptes ?",
        "wrong": [
          "Les nouveaux comptes obtiennent admin complet pour que les équipes aillent vite, et sont verrouillés plus tard dans ce contexte précis pour l'environnement décrit selon la configuration en place",
          "Les SCP ne peuvent refuser d'actions",
          "Cela bloque chaque API AWS"
        ],
        "x": "Moindre privilège appliqué au niveau de l'organisation."
      },
      "68b4cb15-819c-467e-a4e6-d31873405a47": {
        "a": "Elle identifie les ressources changées hors IaC pour que l'état de conformité corresponde au modèle approuvé, dans le cas présent",
        "q": "Qu'est-ce que la détection de dérive dans CloudFormation et pourquoi compte-t-elle pour la gouvernance ?",
        "wrong": [
          "Elle chiffre les modèles pour ce type de charge de travail dans les conditions d'exploitation décrites selon les réglages actuellement en vigueur ici",
          "Elle supprime les piles qui ont dérivé et les redéploie depuis le modèle comme le prévoit la configuration décrite dans la situation présentée par la question",
          "Elle est seulement pour la facturation dans ce contexte précis pour l'environnement décrit selon la configuration en place dans le cadre du déploiement décrit ici"
        ],
        "x": "ClickOps sape chaque garde-fou ; détectez-le."
      },
      "6df807e1-a07b-4aed-944e-ea5d9e2e26a8": {
        "a": "Stockage immuable et centralisé pour les journaux CloudTrail et Config de tous les comptes",
        "q": "Quel est le but du compte d'archive de journaux dans une zone d'atterrissage ?",
        "wrong": [
          "Exécuter les charges de production qui doivent être gardées séparées des comptes de développement",
          "Stocker seulement les sauvegardes",
          "Héberger le site web de l'entreprise"
        ],
        "x": "Piste d'audit infalsifiable séparée des comptes de charge de travail."
      },
      "72947365-48d6-4791-8e1e-d8beaac40fbc": {
        "a": "CloudTrail à l'échelle de l'organisation avec validation vers une archive de journaux verrouillée, Config enregistrant partout, en ligne avec la pratique standard",
        "q": "Quelle est la piste d'audit minimale qu'un architecte SCS-C03 devrait concevoir ?",
        "wrong": [
          "CloudTrail dans une région dans la situation présentée par la question dans ce contexte précis pour l'environnement décrit selon la configuration en place dans le cadre du déploiement décrit ici",
          "CloudTrail sans AWS Config pour ce type de charge de travail dans les conditions d'exploitation décrites selon les réglages actuellement en vigueur ici pour le périmètre concerné par cette question",
          "30 jours de CloudTrail dans chaque compte de charge, plus Config en production seulement pour le périmètre concerné par cette question comme le prévoit la configuration décrite"
        ],
        "x": "Vous ne pouvez enquêter sur ce que vous n'avez pas enregistré."
      },
      "7784a261-4da9-44cb-9336-40c610dbabb8": {
        "a": "Il montre de façon centrale l'accès inutilisé, public et inter-compte à travers les comptes",
        "q": "Comment IAM Access Analyzer aide-t-il à gouverner à l'échelle de l'organisation ?",
        "wrong": [
          "Il écrit et attache des SCP automatiquement selon ce qu'il trouve dans le cadre du déploiement décrit ici",
          "Il remplace CloudTrail",
          "Il fonctionne dans un compte seulement pour ce type de charge de travail dans les conditions d'exploitation décrites"
        ],
        "x": "Un tableau de bord pour le risque d'habilitation."
      },
      "960e7b9b-8372-46f4-9d05-8e181bc875ba": {
        "a": "Une charge compromise ne peut jamais atteindre facturation, Organizations ou contrôles SCP",
        "q": "Pourquoi séparer le compte de gestion de toutes les charges de travail ?",
        "wrong": [
          "Cela économise de l'argent sur la facture",
          "C'est requis avant qu'IAM Identity Center puisse être activé nulle part dans l'organisation",
          "Les charges s'exécutent plus vite dans d'autres comptes, comme couramment configuré en production, dans cette application"
        ],
        "x": "Le compte le plus privilégié fait le moins."
      },
      "a835f853-ab23-47c2-b47e-33baebb4dc79": {
        "a": "Politiques de point de terminaison et SCP qui le bloquent, prouvées par Config et CloudTrail, dans ce service",
        "q": "Comment prouvez-vous aux régulateurs qu'aucune donnée de production n'a quitté la région ?",
        "wrong": [
          "Attestations signées des développeurs qu'aucune donnée n'a été copiée hors de la région selon les réglages actuellement en vigueur ici",
          "Vérifier le rapport de facturation pour le périmètre concerné par cette question comme le prévoit la configuration décrite",
          "Cela ne peut être prouvé dans la situation présentée par la question dans ce contexte précis pour l'environnement décrit"
        ],
        "x": "Empêchez, puis prouvez avec les journaux."
      },
      "ac372b0d-96be-40e6-8abb-b41883d8fe5a": {
        "a": "Rapports d'audit tiers à la demande (SOC 2, ISO 27001, PCI) pour l'assurance clients et régulateurs",
        "q": "Quel est le rôle d'AWS Artifact dans la gouvernance ?",
        "wrong": [
          "Il configure les SCP dans le cadre du déploiement décrit ici pour ce type de charge de travail dans les conditions d'exploitation décrites",
          "Il balaye vos ressources pour les vulnérabilités et les rapporte aux auditeurs selon la configuration en place",
          "Il gère les clés KMS selon les réglages actuellement en vigueur ici pour le périmètre concerné par cette question"
        ],
        "x": "Diligence raisonnable sans auditer AWS vous-même."
      },
      "c403a93a-61e4-436e-a906-7ce1c1850826": {
        "a": "Préventifs (SCP) bloquent les actions non conformes ; détectifs (règles Config) les signalent après coup",
        "q": "Quelle est la différence entre garde-fous préventifs et détectifs dans Control Tower ?",
        "wrong": [
          "Ils sont identiques",
          "Les garde-fous détectifs bloquent les actions non conformes",
          "Les garde-fous s'appliquent seulement à S3"
        ],
        "x": "Empêchez ce que vous pouvez ; détectez le reste. Control Tower a aussi des contrôles proactifs (crochets CloudFormation) qui vérifient les ressources avant provisionnement."
      },
      "cec76051-d890-45d7-9312-68f333029cd2": {
        "a": "Déployez le pack CIS à travers l'organisation ; ressources non conformes et historique s'exportent comme preuves",
        "q": "Comment les packs de conformité Config peuvent-ils prouver la conformité au référentiel CIS aux auditeurs ?",
        "wrong": [
          "Les packs de conformité chiffrent les données",
          "Ils remplacent les tests d'intrusion",
          "Les auditeurs ne peuvent accéder aux données Config, alors des captures doivent être prises pour chaque contrôle"
        ],
        "x": "Les preuves continues battent les captures ponctuelles."
      },
      "d0e72809-6596-4733-9ca0-6a25dce63980": {
        "a": "Désactiver l'accès SSO/IAM d'abord, révoquer les sessions et pivoter les secrets partagés, dans des conditions de production typiques",
        "q": "Quand un employé part, quelle est la séquence correcte de départ AWS ?",
        "wrong": [
          "Supprimer l'utilisateur IAM immédiatement comme le prévoit la configuration décrite dans la situation présentée par la question dans ce contexte précis",
          "Attendre 30 jours au cas où il revienne, puis retirer son accès selon les réglages actuellement en vigueur ici pour le périmètre concerné par cette question",
          "Changer son mot de passe seulement"
        ],
        "x": "Le retrait d'accès avant suppression de compte préserve la continuité d'audit."
      },
      "e026c226-3e00-4c2a-87e1-69e903a9faf3": {
        "a": "Les étiquettes pilotent l'automatisation : SCP, règles Config et allocation des coûts se cléent tous sur des étiquettes cohérentes, dans la situation décrite",
        "q": "Quelle est la valeur de sécurité d'une stratégie d'étiquetage imposée par politique ?",
        "wrong": [
          "Les étiquettes améliorent la performance",
          "Les étiquettes sont seulement cosmétiques",
          "L'étiquetage arrive automatiquement, alors aucune politique d'étiquettes n'a besoin d'être imposée"
        ],
        "x": "Les ressources non étiquetées échappent à la gouvernance."
      },
      "e3b6ff92-4d77-44ea-90d4-670ab974839d": {
        "a": "Même un administrateur compromis ne peut supprimer définitivement les objets journaux versionnés sans l'appareil MFA, dans le cadre des opérations quotidiennes",
        "q": "Pourquoi exiger MFA Delete sur le compartiment S3 d'archive de journaux ?",
        "wrong": [
          "Il chiffre chaque objet journal avec une clé que seul le détenteur de l'appareil MFA peut utiliser comme le prévoit la configuration décrite dans la situation présentée par la question",
          "Il est requis pour activer la gestion des versions",
          "Il accélère la récupération des journaux"
        ],
        "x": "Protège la piste d'audit contre la suppression par initié ou attaquant."
      },
      "fd39240d-9053-4b04-8d88-c3af4742fe8c": {
        "a": "Collecte continue de preuves cartographiée à des cadres (CIS, PCI, HIPAA) pour la préparation d'audit, en ligne avec la pratique standard",
        "q": "Que fournit AWS Audit Manager ?",
        "wrong": [
          "Il effectue des tests d'intrusion et cartographie les résultats à des cadres de conformité",
          "Il émet des certificats TLS",
          "Il remplace CloudTrail"
        ],
        "x": "Transforme les données Config et CloudTrail en rapports conviviaux pour auditeurs."
      }
    }
  }
};
