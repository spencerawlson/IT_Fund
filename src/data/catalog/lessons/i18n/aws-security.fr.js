// Traduction fr-FR (français de France, registre « vous ») des leçons
// AWS Security – Specialty (10/10 : awss-threat-detect …
// awss-governance en ordre de leçons, complétées le 2026-12-22) —
// source d'auteur uniquement, lue par scripts/export-content.mjs. Ne
// jamais importer depuis le code de l'application : les corps
// premium traduits passent par l'API de contenu avec droit d'accès,
// comme l'anglais. Structure strictement parallèle à
// ../aws-security.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "awss-threat-detect": {
    "cheatSheet": [
      [
        "GuardDuty",
        "Détection des menaces par apprentissage automatique sans agent sur CloudTrail, VPC Flow Logs, journaux DNS ; régional, activez partout via administrateur délégué."
      ],
      [
        "Plans de protection",
        "S3, antimalware EBS, RDS, Lambda, EKS — activés et facturés séparément de la détection fondamentale."
      ],
      [
        "Constat IAM de gravité élevée",
        "Traitez comme des identifiants compromis jusqu'à preuve du contraire."
      ],
      [
        "Confinement",
        "Isolez via un groupe de sécurité refusant tout, instantané pour la criminalistique — ne supprimez jamais d'abord."
      ],
      [
        "Security Hub",
        "Agrège les constats en ASFF ; exécute les vérifications du référentiel CIS ; ne détecte rien lui-même."
      ],
      [
        "Constat contre aperçu",
        "Un constat est un événement de détection ; un aperçu regroupe les constats liés en motif."
      ],
      [
        "Macie",
        "Découverte et classification par apprentissage automatique des PII/PHI dans S3 ; les constats coulent vers Security Hub."
      ],
      [
        "Detective",
        "Graphes d'entités visuels et chronologies reliant les constats aux utilisateurs, rôles, IP dans le temps."
      ],
      [
        "Administrateur délégué",
        "Gestion centrale de GuardDuty/Security Hub/Macie sans utiliser le compte de gestion au quotidien."
      ],
      [
        "ASFF",
        "AWS Security Finding Format — gravité, ressources, remédiation normalisées à travers les produits."
      ]
    ],
    "examples": [
      {
        "code": "Type :      UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS\nGravité :   High\nRessource : role/web-ec2-role, instance i-0abc123\nDétail :    les identifiants émis pour cette instance ont été utilisés depuis 203.0.113.50\nAction :    révoquer les sessions du rôle, pivoter, enquêter sur l'instance (SSRF ?)",
        "explanation": "Des identifiants de rôle d'instance utilisés depuis l'extérieur d'AWS signifient habituellement qu'ils ont été volés, souvent via SSRF vers le service de métadonnées. IMDSv2 rend cela beaucoup plus difficile.",
        "title": "Lire un constat GuardDuty"
      }
    ],
    "further_reading": [
      {
        "title": "Guide utilisateur GuardDuty — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html"
      },
      {
        "title": "Guide utilisateur Security Hub — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html"
      },
      {
        "title": "Guide utilisateur Macie — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/macie/latest/userguide/what-is-macie.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Amazon GuardDuty est un service de détection des menaces qui n'installe jamais rien sur vos charges de travail. Il analyse des sources de journaux qu'AWS collecte déjà — événements de gestion CloudTrail, VPC Flow Logs et journaux de requêtes DNS — avec l'apprentissage automatique et le renseignement sur les menaces, à la recherche de signes de compromission : une instance EC2 parlant à un domaine de commande et contrôle connu, des appels d'API depuis une géographie inhabituelle, un utilisateur exfiltrant des données vers un compartiment S3 inconnu.",
          "GuardDuty est régional. L'activer dans us-east-1 ne protège rien dans eu-west-1. L'examen testera cela sans relâche : la bonne réponse multi-compte, multi-région est toujours d'activer GuardDuty dans chaque région via AWS Organizations avec un compte administrateur délégué, ce qui donne un seul panneau de verre sans que personne se connecte à cinquante consoles.",
          "Au-delà des sources fondamentales, GuardDuty offre des plans de protection activés séparément qui coûtent plus cher à cause de leur volume de données : protection S3 pour les événements de données au niveau objet, protection antimalware EBS, protection RDS, protection Lambda, et protection EKS couvrant les journaux d'audit et la surveillance d'exécution. Les constats portent une gravité — élevée signifie agir maintenant, et un constat IAM de gravité élevée (appels d'API anormaux, usage inhabituel d'identifiants) devrait être traité comme des identifiants compromis jusqu'à preuve du contraire.",
          "Le confinement recommandé pour une instance EC2 compromise est instructif sur la réponse aux incidents native AWS : isolez l'instance en échangeant son groupe de sécurité contre un qui refuse tout trafic, puis prenez des instantanés pour la criminalistique. Ne la supprimez pas d'abord — la suppression détruit les preuves dont vous avez besoin pour répondre à ce que l'attaquant a touché."
        ],
        "heading": "GuardDuty : détection sans agents"
      },
      {
        "body": [
          "Si GuardDuty est le capteur, AWS Security Hub est le tableau de bord. Il agrège les constats de GuardDuty, Inspector, Macie, IAM Access Analyzer et des produits partenaires dans l'AWS Security Finding Format — ASFF — un schéma normalisé avec des champs standard de gravité, de ressource et de remédiation. La normalisation est le but : l'automatisation et les SIEM peuvent analyser n'importe quel constat uniformément au lieu d'apprendre le dialecte de chaque produit.",
          "Security Hub exécute aussi des vérifications de sécurité automatisées par rapport à des normes comme le CIS AWS Foundations Benchmark, si bien qu'il sert aussi d'outil de posture : pas seulement « ce qui s'est passé » mais « ce qui est mal configuré ». Ses aperçus (insights) regroupent les constats liés en motifs — chaque constat lié à une instance, par exemple — c'est ainsi que vous priorisez pendant un incident au lieu de vous noyer dans cinquante onglets.",
          "Connaissez la distinction de vocabulaire par cœur : un constat (finding) est un événement de détection unique ; un aperçu (insight) est une collection regroupée de constats correspondant à un motif. Security Hub ne détecte rien lui-même — il agrège, normalise et priorise."
        ],
        "heading": "Security Hub : une console, un format"
      },
      {
        "body": [
          "Amazon Macie répond à une question différente : quelles données sensibles avons-nous réellement ? Il utilise l'apprentissage automatique pour découvrir et classer les PII, PHI et autres types de données sensibles dans les compartiments S3 — des numéros d'identité nationaux non chiffrés dans un compartiment de journaux, par exemple. Le motif de remédiation est toujours les mêmes deux mouvements : corriger l'exposition (activer le chiffrement par défaut, restreindre l'accès avec des politiques de compartiment et Block Public Access), puis protéger la classe de données à l'avenir. Macie alimente aussi les constats dans Security Hub pour une surveillance continue à mesure que de nouveaux objets arrivent.",
          "Amazon Detective est l'outil d'enquête. Là où GuardDuty dit « cette instance a parlé à un domaine malveillant », Detective construit un graphe d'entités visuel — les adresses IP, utilisateurs et rôles qui ont interagi dans le temps — pour qu'un analyste puisse répondre « quoi d'autre cet acteur a-t-il touché » sans corréler manuellement les journaux. Il raccourcit les enquêtes d'heures de requêtes Athena à des clics.",
          "Ensemble, les quatre forment l'histoire de détection que l'examen attend de vous : GuardDuty trouve, Security Hub consolide, Macie surveille les données, Detective reconstruit l'attaque. Toute question sur la centralisation de la détection des menaces à travers de nombreux comptes se résout en Organizations plus administration déléguée — le motif de gestion, pas une plus grande console."
        ],
        "heading": "Macie et Detective : données et enquête"
      }
    ],
    "overview": [
      "La détection des menaces dans AWS n'est pas un service mais un système en couches : quelque chose qui trouve les menaces, quelque chose qui collecte les constats, quelque chose qui protège les données que ces menaces ciblent, et quelque chose qui reconstruit l'histoire après coup. Sur SCS-C03, ces rôles sont joués par GuardDuty, Security Hub, Macie et Detective, et l'examen attend de vous que vous sachiez exactement lequel répond à quelle question.",
      "Cette leçon couvre la couche de détection de bout en bout : comment GuardDuty trouve la compromission sans agents, comment Security Hub normalise et priorise tout dans une console, comment Macie classe les données sensibles qui valent la peine d'être volées, et comment Detective transforme des constats dispersés en chronologie d'enquête. (SCS-C03 Domaine 1 : Détection.)"
    ]
  },
  "awss-logging": {
    "cheatSheet": [
      [
        "Événements de gestion contre données",
        "Appels d'API du plan de contrôle (gratuits, par défaut) contre appels du plan de données comme l'accès objet S3 (facturés par événement, activez sélectivement)."
      ],
      [
        "Trail d'organisation",
        "Journalise toutes les régions et comptes membres vers un compartiment central ; couvre les régions futures automatiquement."
      ],
      [
        "Compte d'archive de journaux",
        "Compte dédié et verrouillé pour les journaux avec MFA Delete — séparation des tâches contre l'altération."
      ],
      [
        "Validation de fichiers journaux",
        "Fichiers de résumé avec empreintes prouvant que les journaux livrés n'ont pas été modifiés."
      ],
      [
        "CloudTrail Lake",
        "Stockage d'événements géré, immuable, interrogeable en SQL jusqu'à 7 ans ; Athena est l'alternative à faire soi-même sur S3."
      ],
      [
        "Filtre de métrique + alarme",
        "Extrayez des métriques des motifs de journaux, puis alarmez dessus — le motif de détection d'utilisation root."
      ],
      [
        "Rétention de journaux par défaut",
        "Les groupes de journaux CloudWatch gardent les journaux pour toujours à moins de définir une période de rétention."
      ],
      [
        "VPC Flow Logs",
        "Métadonnées seulement (IP, ports, octets, action) — aucune charge utile de paquet ; archivez dans S3 pour l'analyse Athena."
      ],
      [
        "CloudTrail Insights",
        "Détection statistique d'anomalies sur l'activité d'API, pas de correspondance de signature."
      ],
      [
        "Object Lock mode conformité",
        "Stockage WORM pour les journaux : insupprimable jusqu'à expiration de la rétention, même par root."
      ]
    ],
    "examples": [
      {
        "code": "aws cloudtrail create-trail --name org-trail \\\n  --s3-bucket-name org-cloudtrail-logs \\\n  --is-organization-trail --is-multi-region-trail \\\n  --enable-log-file-validation \\\n  --kms-key-id alias/cloudtrail\naws cloudtrail start-logging --name org-trail",
        "explanation": "Un trail couvre chaque compte et chaque région ; la validation de fichiers journaux détecte l'altération. Gardez le compartiment dans un compte d'archive de journaux séparé avec Object Lock.",
        "title": "Trail d'organisation vers un compartiment verrouillé"
      }
    ],
    "further_reading": [
      {
        "title": "Guide utilisateur CloudTrail",
        "url": "https://docs.aws.amazon.com/cloudtrail/latest/userguide/cloudtrail-user-guide.html"
      },
      {
        "title": "CloudWatch Logs — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html"
      },
      {
        "title": "CloudWatch — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html"
      }
    ],
    "learn": [
      {
        "body": [
          "CloudTrail enregistre l'activité d'API dans votre compte — qui a appelé quoi, d'où et quand. Les événements de gestion couvrent les appels du plan de contrôle (lancer des instances, changer des politiques) et sont journalisés par défaut sans frais supplémentaires. Les événements de données couvrent les appels du plan de données — accès au niveau objet S3, invocations Lambda — et sont facturés par événement, c'est pourquoi l'examen attend de vous que vous les activiez sélectivement sur les ressources sensibles plutôt que partout.",
          "Un trail qui couvre une région est un trail avec des angles morts. La bonne architecture est un trail d'organisation, créé dans le compte de gestion, journalisant toutes les régions pour chaque compte membre et livrant à un compartiment S3 central. Les régions futures sont incluses automatiquement, ce qui ferme la lacune qu'un attaquant exploiterait sinon en opérant là où la journalisation n'a jamais été activée.",
          "Les journaux doivent être inviolables de façon détectable. Stockez-les dans un compte d'archive de journaux dédié — pas les comptes de charge de travail — avec un accès en écriture restreint et MFA Delete, pour qu'un administrateur compromis ne puisse pas effacer sa propre trace. Activez la validation de fichiers journaux, qui écrit des fichiers de résumé avec des empreintes prouvant que les journaux livrés n'ont pas été modifiés après coup. Et pour l'analyse sur des mois d'historique, CloudTrail Lake fournit un stockage géré, immuable et interrogeable en SQL avec jusqu'à sept ans de rétention ; Athena contre le compartiment S3 brut est l'alternative flexible à faire soi-même."
        ],
        "heading": "CloudTrail : le plan de contrôle au dossier"
      },
      {
        "body": [
          "CloudWatch Logs collecte les journaux ; la valeur de sécurité vient de ce que vous en extrayez. Un filtre de métrique surveille un groupe de journaux pour un motif — disons, la chaîne « AccessDenied » ou les échecs de connexion à la console — et publie une métrique numérique chaque fois qu'il correspond. Une alarme CloudWatch évalue ensuite cette métrique : plus de cinq connexions console échouées en dix minutes, alertez l'équipe de sécurité. L'alarme canonique d'utilisation root de l'examen est exactement ce motif : trail d'organisation, filtre de métrique pour les appels d'API root, alarme vers SNS.",
          "Deux défauts méritent attention. Les groupes de journaux CloudWatch conservent les journaux indéfiniment (« Never Expire ») à moins que vous définissiez une période de rétention — gratuit seulement au sens où personne ne l'a configuré, et coûteux en stockage et en délimitation d'incident. Définissez la rétention délibérément. Et les alarmes ne sont pas que des notifications : elles peuvent invoquer des actions EC2 (redémarrer, arrêter, terminer, récupérer une instance altérée), des politiques Auto Scaling ou des règles EventBridge, ce qui en fait le pont de la surveillance à la réponse automatisée.",
          "Pour l'automatisation pilotée par événements, EventBridge est le successeur évolué de CloudWatch Events — le même concept de bus d'événements avec intégrations SaaS, registre de schémas et archives. Les constats GuardDuty, les changements de conformité Config et les changements d'état d'alarme coulent tous à travers EventBridge vers Lambda ou les runbooks Systems Manager Automation, c'est ainsi que la détection devient réponse en secondes."
        ],
        "heading": "CloudWatch : du texte de journal aux alarmes"
      },
      {
        "body": [
          "Les VPC Flow Logs enregistrent les métadonnées réseau — IP source et destination, ports, protocole, octets, et si le trafic a été accepté ou rejeté. Ils ne contiennent pas les charges utiles des paquets ; ils montrent qui a parlé à qui, jamais ce qui a été dit. Pour l'analyse à long terme, envoyez-les à S3 plutôt qu'à CloudWatch Logs : S3 est beaucoup moins cher pour le stockage à haut volume et longue rétention et s'interroge directement avec Athena.",
          "La conception d'archive relie tout. Sept ans de CloudTrail pour l'audit coûtent le moins cher comme trail d'organisation vers S3 avec des politiques de cycle de vie transitionnant les journaux plus anciens vers Glacier et Deep Archive — la rétention de conformité n'a pas besoin de stockage chaud et interrogeable. Pour une inviolabilité au-delà de la validation par résumé, S3 Object Lock en mode conformité rend le compartiment de journaux WORM : pas même l'utilisateur root ne peut supprimer les objets jusqu'à expiration de la rétention.",
          "Un autre favori de l'examen : CloudTrail Insights détecte l'activité d'API inhabituelle — pics de volume d'appels, motifs anormaux — statistiquement plutôt que par signature. Il ne trouvera pas de logiciel malveillant ni de compartiments ouverts ; il trouve le comportement qui dévie, ce qui est souvent le premier signal que des identifiants sont mal utilisés."
        ],
        "heading": "Visibilité réseau et l'archive immuable"
      }
    ],
    "overview": [
      "Vous ne pouvez pas sécuriser ce que vous ne pouvez pas voir, et dans AWS, la visibilité est une décision de conception. CloudTrail, CloudWatch Logs et VPC Flow Logs enregistrent chacun une tranche différente de la réalité — activité d'API, journaux d'application et de système, métadonnées réseau — et le travail de l'architecte de sécurité est de s'assurer que chaque tranche est collectée, inviolable de façon détectable, centralisée et interrogeable quand un incident l'exige.",
      "Cette leçon couvre les fondations de journalisation sur lesquelles l'examen bâtit tout : événements de gestion contre événements de données, trails d'organisation, validation de fichiers journaux, CloudTrail Lake et Athena pour l'analyse, filtres de métriques et alarmes CloudWatch, et l'archive de journaux immuable qui rend tout l'édifice digne de confiance. (SCS-C03 Domaine 1 : Détection.)"
    ]
  },
  "awss-iam-foundations": {
    "cheatSheet": [
      [
        "Refus explicite",
        "Gagne toujours dans l'évaluation de politique, sur tout type d'autorisation."
      ],
      [
        "Politique d'identité contre ressource",
        "Les politiques d'identité s'attachent aux utilisateurs/groupes/rôles ; les politiques de ressource s'attachent aux compartiments S3, clés KMS, etc."
      ],
      [
        "Rôles plutôt que clés",
        "Identifiants temporaires à rotation automatique via le service de métadonnées — aucun secret de longue durée à voler."
      ],
      [
        "Profil d'instance",
        "Passe un rôle IAM à une instance EC2."
      ],
      [
        "Condition MFA",
        "aws:MultiFactorAuthPresent dans une politique de confiance contrôle l'assomption de rôle privilégié."
      ],
      [
        "Utilisateur root",
        "Non limité par les politiques IAM ; une SCP peut le limiter dans un compte membre (pas le compte de gestion). Verrouillez avec MFA, n'utilisez jamais au quotidien, alarmez sur tout usage."
      ],
      [
        "Rapport d'identifiants",
        "Âge des clés/mots de passe, statut MFA, dernière utilisation — trouve vite les identifiants périmés."
      ],
      [
        "Simulateur de politique",
        "Teste les résultats autoriser/refuser avant de déployer les changements de politique."
      ],
      [
        "Access Analyzer",
        "Trouve les permissions inutilisées ; génère des politiques à partir de l'activité CloudTrail réelle."
      ],
      [
        "Action / Resource / Condition",
        "Éléments de politique : quelle API, où elle s'applique, sous quelles contraintes."
      ]
    ],
    "examples": [
      {
        "code": "1. Refus explicite quelque part (SCP, RCP, limite, identité, ressource) ? -> REFUS\n2. Les SCP / RCP l'autorisent-elles ?                  non -> REFUS\n3. La politique de ressource l'autorise-t-elle ?       oui -> AUTORISÉ (même compte)\n4. La limite de permissions l'autorise-t-elle ?        non -> REFUS\n5. La politique de session l'autorise-t-elle ?         non -> REFUS\n6. La politique d'identité l'autorise-t-elle ?         oui -> AUTORISÉ, sinon refus implicite",
        "explanation": "Un refus explicite gagne toujours ; tout le reste doit être autorisé à chaque couche qui s'applique. Cet ordre explique la plupart des énigmes « pourquoi ceci est-il refusé ? ».",
        "title": "Comment AWS évalue une requête"
      }
    ],
    "further_reading": [
      {
        "title": "Guide utilisateur IAM — Introduction",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
      },
      {
        "title": "Authentification multifacteur IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
      },
      {
        "title": "Politiques IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Chaque appel d'API passe par l'évaluation de politique IAM, et l'ordre est fixe : commencez par un refus implicite, puis cherchez une autorisation explicite, puis laissez tout refus explicite écraser tout. La phrase à mémoriser est qu'un refus explicite gagne toujours. Il gagne sur les autorisations dans les politiques d'identité, les politiques de ressource, les SCP et les limites de permissions également, c'est pourquoi les garde-fous fondés sur le refus sont la façon fiable de tracer des lignes que personne ne peut franchir.",
          "Deux types de politiques s'attachent à deux types de choses. Les politiques fondées sur l'identité s'attachent aux utilisateurs, groupes et rôles et décrivent ce que cette identité peut faire. Les politiques fondées sur la ressource s'attachent aux ressources — compartiments S3, clés KMS, fonctions Lambda — et décrivent qui peut agir sur cette ressource. L'accès inter-compte a typiquement besoin que les deux côtés soient d'accord : la politique d'identité autorise l'action, et la politique de ressource fait confiance au principal externe.",
          "Dans une politique, les éléments ont des travaux distincts. Action nomme les appels d'API, Resource délimite où ils s'appliquent, Condition contraint quand, et Effect autorise ou refuse. Une politique qui autorise s3:GetObject sur arn:aws:s3:::data/* permet de lire les objets dans le compartiment mais pas de lister le compartiment lui-même — les ARN S3 distinguent les permissions au niveau compartiment de celles au niveau objet, et l'examen vous attrapera si vous les brouillez."
        ],
        "heading": "Comment l'autorisation est décidée"
      },
      {
        "body": [
          "Les applications tournant sur EC2 — ou Lambda, ECS, ou n'importe où ailleurs — devraient utiliser des rôles IAM, jamais des clés d'accès intégrées. Un rôle livre des identifiants temporaires via le service de métadonnées d'instance qui pivotent automatiquement ; il n'y a aucun secret à fuiter, à committer dans un dépôt, ou à oublier de pivoter. Un profil d'instance est simplement le conteneur qui passe un rôle à une instance EC2. Quand un humain a besoin d'un accès élevé pour deux heures, le même principe s'applique : assumez un rôle et laissez les identifiants expirer, plutôt qu'élargir une permission permanente.",
          "La MFA protège contre le vol d'identifiants : un mot de passe volé seul ne suffit plus. Imposez-la pour l'accès console et surtout pour l'assomption de rôle privilégié — une condition de politique de confiance sur aws:MultiFactorAuthPresent fait de la MFA une porte avant que toute session commence. Et l'utilisateur root mérite un traitement spécial : aucune politique IAM ne peut le limiter, mais une SCP le peut — dans un compte membre, une SCP restreint même l'utilisateur root ; seul le root du compte de gestion se tient hors des SCP. Alors verrouillez root avec MFA, ne l'utilisez jamais pour le travail quotidien, et alarmez sur toute activité d'API root. L'utilisation root devrait être assez rare pour que chaque occurrence vaille une alerte.",
          "L'hygiène est une pratique, pas un projet. Le rapport d'identifiants IAM montre l'âge des mots de passe et des clés, le statut MFA et les horodatages de dernière utilisation pour chaque utilisateur — la façon la plus rapide de trouver des clés périmées et des comptes sans MFA. IAM Access Analyzer va plus loin, identifiant les permissions inutilisées et générant des politiques à partir de l'activité CloudTrail réelle pour que vous puissiez ajuster vers le moindre privilège fondé sur le comportement observé plutôt que des devinettes. Et avant de déployer tout changement de politique, passez-le par le simulateur de politique IAM : il répond « ceci autoriserait-il ou refuserait-il cette action » sans toucher la production."
        ],
        "heading": "Des rôles, pas des clés ; MFA, pas d'espoir"
      },
      {
        "body": [
          "Le moindre privilège s'atteint habituellement en élaguant, pas par des premiers brouillons parfaits. IAM Access Analyzer rapporte les ressources partagées hors de votre compte ou organisation et peut générer une politique fondée sur les actions qu'un rôle a réellement utilisées dans CloudTrail. L'information de dernier accès de la console IAM montre les services qu'un utilisateur ou rôle n'a pas touchés depuis des mois, qui sont candidats au retrait.",
          "L'hygiène des identifiants compte autant que les politiques. Utilisez le rapport d'identifiants pour trouver les clés d'accès de plus de 90 jours, les clés jamais utilisées et les utilisateurs sans MFA. Remplacez les utilisateurs IAM humains par IAM Identity Center et la connexion fédérée, remplacez les clés d'application par des rôles, et gardez l'utilisateur root verrouillé avec MFA matérielle et aucune clé d'accès."
        ],
        "heading": "Trouver et retirer les permissions excessives"
      }
    ],
    "overview": [
      "L'identité est la principale frontière de sécurité dans AWS. Il n'y a aucun pare-feu d'entreprise qui compte plus que la question de qui — ou quoi — est autorisé à appeler quelle API sur quelle ressource. Chaque histoire de violation dans le cloud se résout éventuellement en une question d'identité : une clé qui n'aurait pas dû exister, une politique plus large que le travail l'exigeait, un rôle assumé depuis un endroit où il n'aurait jamais dû l'être.",
      "Cette leçon construit le modèle mental IAM que l'examen de spécialité suppose que vous possédez déjà : ordre d'évaluation des politiques, rôles contre clés de longue durée, politiques d'identité contre politiques de ressource, MFA, et les pratiques d'hygiène — rapports d'identifiants, simulation de politiques, moindre privilège — qui gardent le plan d'identité propre. (SCS-C03 Domaine 4 : Gestion des identités et des accès.)"
    ]
  },
  "awss-incident-response": {
    "cheatSheet": [
      [
        "Ordre de réponse",
        "Détecter et délimiter, confiner, collecter la criminalistique, éradiquer, reprendre, leçons tirées."
      ],
      [
        "Confinement",
        "Échangez vers un groupe de sécurité refusant tout ; isolez avant d'éradiquer."
      ],
      [
        "Instantanés forensiques",
        "Instantanés EBS copiés vers un compte forensique dédié ; n'analysez jamais dans le compte compromis."
      ],
      [
        "Révocation de session",
        "Refus sur aws:TokenIssueTime — supprimer les clés seul ne tue pas les sessions vivantes."
      ],
      [
        "Réponse automatisée",
        "EventBridge sur les constats GuardDuty déclenche des runbooks Lambda ou SSM Automation."
      ],
      [
        "Detective",
        "Chronologies pré-construites d'activité d'IP, d'utilisateur et de rôle — répond « quoi d'autre ont-ils touché »."
      ],
      [
        "Jour de jeu",
        "Incident simulé répétant détection, runbooks et coordination d'équipe."
      ],
      [
        "Automatisation au moindre privilège",
        "Délimitez les rôles Lambda/SSM de réponse exactement aux actions du playbook."
      ],
      [
        "AWS Artifact",
        "Rapports de conformité à la demande (SOC 2, ISO) pour preuves de notification de violation."
      ],
      [
        "Aucun service forensique géré",
        "Le motif est instantanés plus analyse Inspector/Detective dans un compte isolé."
      ]
    ],
    "examples": [
      {
        "code": "aws ec2 modify-instance-attribute --instance-id i-0abc123 \\\n  --groups sg-isolation                      # aucune règle entrante/sortante\naws ec2 create-snapshot --volume-id vol-0def456 \\\n  --description 'IR-2026-07 evidence'\naws autoscaling detach-instances --instance-ids i-0abc123 \\\n  --auto-scaling-group-name web-asg --should-decrement-desired-capacity",
        "explanation": "Échangez vers un groupe de sécurité d'isolement, instantané des volumes pour la criminalistique et détachez de l'ASG pour qu'elle ne soit pas terminée. Les connexions suivies existantes peuvent persister, alors ajoutez un refus NACL si besoin.",
        "title": "Isoler une instance EC2 compromise"
      }
    ],
    "further_reading": [
      {
        "title": "Guide de réponse aux incidents de sécurité AWS",
        "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/welcome.html"
      },
      {
        "title": "Constats GuardDuty",
        "url": "https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings.html"
      },
      {
        "title": "Normes de sécurité Security Hub",
        "url": "https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Pour une instance EC2 compromise, la séquence est : détecter et délimiter, confiner, collecter les preuves forensiques, éradiquer, reprendre, puis leçons tirées. L'ordre porte la charge. Le confinement — isoler l'instance en remplaçant son groupe de sécurité par un refus-tout — arrête le déplacement latéral et l'exfiltration. La collecte forensique — instantanés EBS pris avant toute remédiation — préserve les preuves qui vous disent ce que l'attaquant a fait. Éradiquer d'abord détruit les deux.",
          "Les images forensiques appartiennent à un compte forensique dédié, pas au compte compromis. Créez des instantanés EBS, partagez-les ou copiez-les vers le compte isolé, et restreignez l'accès — les instantanés sont ponctuels et immuables, et la séparation maintient la chaîne de possession. Surveillez les techniques d'attaquant dans le processus : les playbooks de rançongiciel incluent spécifiquement de vérifier les volumes chiffrés et les instantanés ou AMI inconnus partagés depuis d'autres comptes, parce que les attaquants plantent leurs propres images.",
          "Des identifiants compromis ont besoin de plus qu'un changement de mot de passe. Supprimer les clés d'accès d'un utilisateur IAM n'invalide pas les jetons de session temporaires déjà émis — la session existante de l'attaquant continue de fonctionner. La mise à mort fiable est une politique en ligne avec un refus explicite clé sur aws:TokenIssueTime, qui invalide chaque session émise avant un moment choisi, ou supprimer et désactiver l'utilisateur et les clés ensemble. Traitez les constats IAM GuardDuty de gravité élevée comme une compromission d'identifiants jusqu'à preuve du contraire, et pivotez tout ce que l'identité compromise pouvait atteindre : pour une fonction Lambda, cela signifie les secrets atteignables de son rôle d'exécution, les variables d'environnement, et le code lui-même s'il a été altéré."
        ],
        "heading": "L'ordre des opérations"
      },
      {
        "body": [
          "De la détection au confinement devrait se mesurer en secondes, ce qui signifie automatisation. Les règles EventBridge correspondant aux constats GuardDuty peuvent déclencher des fonctions Lambda ou des runbooks Systems Manager Automation — isoler l'instance, instantané des volumes, révoquer les sessions — sans attendre qu'un humain finisse de lire l'alerte. Pendant un incident multi-compte, les aperçus Security Hub regroupent les constats liés pour que les répondants travaillent une file priorisée au lieu de dizaines de consoles.",
          "Amazon Detective compresse l'enquête elle-même : il pré-corrèle les constats GuardDuty en chronologies d'activité d'IP, d'utilisateur et de rôle à travers les comptes, pour que les analystes pivotent d'un constat au rayon d'impact complet en clics plutôt qu'en heures de corrélation manuelle de journaux.",
          "Rien de cela ne compte si l'équipe ne l'a jamais exécuté. Un jour de jeu (game day) — un incident simulé exerçant détection, runbooks et coordination — est ainsi que vous découvrez que le rôle d'automatisation manque une permission ou que personne ne connaît la procédure d'urgence du compte forensique à 2 h du matin. L'examen attend la préparation plutôt que l'improvisation, et il attend que l'automatisation elle-même suive le moindre privilège : un rôle de remédiation trop permissif est à la fois un chemin d'attaque et une panne en attente. Délimitez les rôles de réponse Lambda et SSM exactement aux actions dont le playbook a besoin.",
          "Après que la poussière retombe, AWS Artifact fournit les rapports de conformité — SOC 2, ISO 27001 — que les régulateurs et les clients exigeront comme preuves de notification de violation. Ayez accès à eux avant d'en avoir besoin ; « nous rassemblons encore nos rapports d'audit » n'est pas une phrase que vous voulez dire pendant un incident."
        ],
        "heading": "Automatisez la réponse, répétez l'équipe"
      },
      {
        "body": [
          "La plupart de la réponse aux incidents se passe avant l'incident. Configurez un compte d'outillage de sécurité dédié avec des rôles inter-compte que les répondants peuvent assumer, avec des permissions convenues d'avance. Pré-créez un groupe de sécurité d'isolement sans règles dans chaque VPC, activez CloudTrail à l'échelle de l'organisation, GuardDuty et Security Hub dans chaque région, et stockez les journaux dans un compte d'archive séparé.",
          "Écrivez et testez des playbooks pour les cas probables : clés d'accès exposées, instance EC2 compromise, compartiment S3 public et activité root suspecte. Exécutez des jours de jeu dans un compte bac à sable pour que les répondants pratiquent la prise d'instantanés, l'isolement d'instances et la révocation de sessions. Le propre guide de réponse aux incidents d'AWS recommande exactement cette préparation, parce qu'une équipe apprenant la console pendant un incident perd des heures."
        ],
        "heading": "Se préparer avant un incident"
      }
    ],
    "overview": [
      "La réponse aux incidents dans AWS récompense la préparation et punit l'improvisation. La plateforme vous donne un levier extraordinaire — instantanés en secondes, automatisation qui isole les hôtes plus vite que tout humain, journaux centralisés par architecture — mais seulement si les runbooks, les rôles et les comptes forensiques existent avant que l'alerte se déclenche. L'examen teste si vous prendriez les bons blocs de construction dans le bon ordre.",
      "Cette leçon couvre le playbook de réponse AWS : le bon ordre des opérations, la préservation forensique avec instantanés EBS, la révocation de session qui fonctionne réellement, le confinement automatisé piloté par EventBridge, et la discipline de répétition qui rend tout cela réel. (SCS-C03 Domaine 2 : Réponse aux incidents.)"
    ]
  },
  "awss-monitor-analyze": {
    "cheatSheet": [
      [
        "Config contre CloudTrail",
        "Config suit la configuration et la conformité des ressources dans le temps ; CloudTrail journalise qui a fait quoi."
      ],
      [
        "Règle Config",
        "Évaluation continue de conformité ; gérée ou personnalisée soutenue par Lambda."
      ],
      [
        "Pack de conformité",
        "Règles Config regroupées plus remédiation, par exemple le pack du référentiel CIS."
      ],
      [
        "Agrégateur Config",
        "Vue centrale de conformité à travers comptes et régions."
      ],
      [
        "Athena sur S3",
        "Analyse SQL des journaux de flux et données de trail à grande échelle ; partitionnez par date."
      ],
      [
        "CloudTrail Lake",
        "Stockage d'événements géré immuable interrogeable en SQL, jusqu'à 7 ans de rétention."
      ],
      [
        "Logs Insights",
        "Requêtes ad hoc sur les groupes de journaux CloudWatch pendant les enquêtes."
      ],
      [
        "Détecter-notifier-remédier",
        "Règle Config plus EventBridge sur changement de conformité route vers SNS/Lambda."
      ],
      [
        "Événements lecture contre écriture",
        "Journalisez toujours les appels mutants ; journalisez les lectures sélectivement pour contrôler le volume."
      ],
      [
        "Rétention 7 ans la moins chère",
        "Trail d'organisation vers S3 avec politiques de cycle de vie vers Glacier/Deep Archive."
      ]
    ],
    "examples": [
      {
        "code": "Filtre de métrique sur le groupe de journaux CloudTrail :\n{ $.userIdentity.type = \"Root\" && $.userIdentity.invokedBy NOT EXISTS && $.eventType != \"AwsServiceEvent\" }\n\nMétrique : RootUsageCount   Alarme : >= 1 en 5 min -> SNS security-alerts",
        "explanation": "Root ne devrait presque jamais être utilisé. Cette vérification du CIS AWS Foundations transforme toute activité root en alerte immédiate.",
        "title": "Alarmer sur l'utilisation du compte root"
      }
    ],
    "further_reading": [
      {
        "title": "CloudWatch — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html"
      },
      {
        "title": "AWS Config — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html"
      },
      {
        "title": "CloudWatch Logs — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html"
      }
    ],
    "learn": [
      {
        "body": [
          "CloudTrail vous dit qui a fait quoi ; AWS Config vous dit ce que la ressource est devenue. Il enregistre l'historique de configuration et évalue l'état de conformité continuellement : ce compartiment S3 était conforme hier, un changement de politique à 14 h 32 l'a rendu non conforme, et voici l'appel d'API responsable. La vue chronologique vous donne l'attribution plus l'historique d'état au même endroit, ce qui est exactement ce dont les auditeurs et les répondants aux incidents ont besoin.",
          "Les règles Config sont les évaluations — règles gérées pour les vérifications courantes, règles personnalisées soutenues par Lambda pour les vôtres. Un pack de conformité (conformance pack) regroupe règles et actions de remédiation en un paquet déployable, comme le référentiel CIS, pour que la conformité de base arrive à travers les comptes rapidement. Et un agrégateur Config collecte les données de configuration et de conformité de plusieurs comptes et régions en une vue centrale, ce qui est la seule façon sensée de gouverner une organisation de cent comptes.",
          "Sachez comment Config se relie à ses voisins. Les règles Config évaluent la conformité des ressources continuellement ; Security Hub agrège ces évaluations parmi ses constats. Config est le capteur ; Security Hub est l'un des tableaux de bord qui le consomment. Ils sont complémentaires, pas concurrents."
        ],
        "heading": "Config : le capteur de conformité"
      },
      {
        "body": [
          "Trente jours de VPC Flow Logs à travers une flotte n'est pas un ensemble de données que vous ouvrez dans une console. Le motif est S3 plus Athena : journaux de flux livrés à un compartiment partitionné par date, interrogés en SQL pour les conversations de l'IP compromise. Le partitionnement compte — un balayage complet de données non partitionnées est lent et facturé à l'octet balayé. CloudTrail Lake est l'alternative gérée quand vous voulez un stockage d'événements immuable et interrogeable avec jusqu'à sept ans de rétention sans gérer le cycle de vie S3 vous-même.",
          "Pour l'enquête interactive de journaux centralisés, CloudWatch Logs Insights exécute des requêtes ad hoc sur les groupes de journaux — tous les 403 d'une IP dans la dernière heure — plus vite que l'export quand les journaux sont déjà en place. Partager des groupes de journaux chiffrés par KMS avec un compte de sécurité central exige les deux moitiés de la permission : une politique de destination de journaux fondée sur la ressource et des politiques de clé KMS accordant au compte central les droits de déchiffrement.",
          "La surveillance boucle la boucle quand une détection déclenche une action. Une règle Config signale la politique de compartiment qui vient de devenir non conforme ; EventBridge attrape l'événement de changement de conformité et le route vers SNS ou une Lambda qui remédie. Cette chaîne détecter-notifier-remédier — règle Config plus EventBridge plus réponse — est la réponse standard de l'examen pour la détection de dérive en quasi temps réel, que la dérive soit une politique S3, un volume non chiffré, ou un groupe de sécurité que quelqu'un a ouvert au monde.",
          "La discipline des coûts appartient à la conception. Les événements de données sont à haut volume et facturés par événement, alors activez-les sur les ressources sensibles plutôt que partout. Les événements de gestion couvrent déjà le plan de contrôle gratuitement. Et quand la rétention concerne l'audit plutôt que l'enquête, le stockage de classe Glacier derrière des politiques de cycle de vie bat tout magasin interrogeable sur le prix."
        ],
        "heading": "Analyse à grande échelle, et boucler la boucle"
      },
      {
        "body": [
          "Les journaux bruts ne sont utiles que si vous pouvez leur poser des questions rapidement. CloudWatch Logs Insights exécute des requêtes sur les groupes de journaux, par exemple compter les erreurs `AccessDenied` par principal sur la dernière heure. Pour les données CloudTrail et VPC Flow Log à long terme stockées dans S3, Amazon Athena interroge les fichiers en place avec SQL, et le partitionnement par date et région garde les requêtes rapides et bon marché.",
          "Une requête d'enquête typique trouve chaque appel d'API fait avec une clé d'accès suspecte : filtrez CloudTrail sur `userIdentity.accessKeyId`, triez par `eventTime`, et listez `eventName`, `sourceIPAddress` et `errorCode`. Sauvegarder de telles requêtes dans un playbook signifie que le prochain répondant commence avec des réponses, pas de la syntaxe."
        ],
        "heading": "Interroger les journaux avec Athena et CloudWatch Logs Insights"
      }
    ],
    "overview": [
      "La journalisation collecte les preuves ; la surveillance les transforme en jugement. C'est la couche de contrôle détectif du programme de sécurité : évaluer continuellement si les ressources sont configurées comme la politique l'exige, analyser les données réseau et d'API à une échelle qu'aucun humain ne peut lire brute, et faire remonter la dérive entre « approuvé » et « réel » avant qu'un attaquant l'exploite.",
      "Cette leçon couvre la boîte à outils de surveillance : AWS Config et ses règles, les packs de conformité et les agrégateurs ; l'analyse de journaux à grande échelle avec Athena et CloudTrail Lake ; et le câblage EventBridge qui transforme un changement de conformité en notification ou en correction automatique. (SCS-C03 Domaine 1 : Détection.)"
    ]
  },
  "awss-network-security": {
    "cheatSheet": [
      [
        "Groupes de sécurité",
        "Avec état, autorisation seulement ; trafic de retour automatique ; référencez les groupes pairs par identifiant."
      ],
      [
        "NACL",
        "Sans état, autorisation et refus ; évaluées par numéro de règle croissant, première correspondance gagnante."
      ],
      [
        "VPC à trois niveaux",
        "Sous-réseaux publics pour les équilibreurs de charge seulement ; application et données en privé sur 2+ AZ."
      ],
      [
        "Points de terminaison passerelle contre interface",
        "Passerelle (S3, DynamoDB) : cibles de table de routage gratuites. Interface : ENI, frais horaires plus données."
      ],
      [
        "WAF",
        "Filtrage de couche 7 (SQLi, XSS, robots) pour CloudFront/ALB/API Gateway ; groupes gérés plus règles personnalisées."
      ],
      [
        "Mode Count",
        "Journalisez les correspondances WAF sans bloquer — réglez en sécurité après des faux positifs."
      ],
      [
        "Shield Standard contre Advanced",
        "Standard : protection DDoS automatique gratuite. Advanced : accès DRT, atténuations L7, protection des coûts."
      ],
      [
        "Network Firewall",
        "Inspection centralisée avec état L3-7 avec règles Suricata ; placez dans un VPC de sécurité."
      ],
      [
        "Firewall Manager",
        "Déployez de façon centrale WAF, Shield Advanced et politiques de groupes de sécurité à travers Organizations."
      ],
      [
        "Blocage de l'accès public au niveau du compte",
        "Aucun compartiment du compte ne peut devenir public, quels que soient les réglages du compartiment."
      ]
    ],
    "examples": [
      {
        "code": "Table de routage (sous-réseau privé) :  pl-s3-prefix-list -> vpce-0123 (point de terminaison de passerelle)\n\nCondition de politique de compartiment :\n\"Condition\": { \"StringNotEquals\": { \"aws:SourceVpce\": \"vpce-0123\" } }\n-> avec Effect: Deny, le compartiment n'est accessible que par ce point de terminaison",
        "explanation": "Le trafic reste sur le réseau AWS sans passerelle NAT, et le compartiment rejette les requêtes venant de partout ailleurs.",
        "title": "Accès privé à S3 avec un point de terminaison VPC"
      }
    ],
    "further_reading": [
      {
        "title": "Groupes de sécurité VPC",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
      },
      {
        "title": "Journaux de flux VPC",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html"
      },
      {
        "title": "Guide du développeur AWS WAF",
        "url": "https://docs.aws.amazon.com/waf/latest/developerguide/"
      }
    ],
    "learn": [
      {
        "body": [
          "Les groupes de sécurité et les listes de contrôle d'accès réseau (NACL) filtrent tous deux le trafic, et ils se comportent différemment là où cela compte. Les groupes de sécurité sont avec état : le trafic de retour d'une connexion autorisée est automatiquement permis, si bien que vous ne pensez jamais aux ports éphémères. Ils sont aussi en autorisation seulement — il n'y a aucune règle de refus dans un groupe de sécurité. Les NACL sont sans état : chaque direction est évaluée indépendamment, si bien qu'une NACL qui autorise le trafic web entrant doit aussi autoriser la plage de ports éphémères sortante pour la réponse. Et les NACL prennent en charge les règles de refus explicites, évaluées par numéro de règle croissant, la première correspondance gagnant.",
          "La disposition canonique à trois niveaux place les équilibreurs de charge dans des sous-réseaux publics et les niveaux application et données dans des sous-réseaux privés répartis sur au moins deux zones de disponibilité, avec des passerelles NAT fournissant un accès Internet sortant seulement. Un groupe de sécurité web autorise 443 depuis Internet ; le groupe de sécurité applicatif autorise le trafic seulement depuis le groupe de sécurité web — référencé par identifiant de groupe de sécurité, pas par IP, si bien que les règles restent correctes quand les instances montent en charge. Aucune instance que les utilisateurs atteignent directement ne devrait détenir de données.",
          "Pour l'accès aux services AWS sans exposition à Internet, les points de terminaison VPC gardent le trafic sur le réseau privé AWS. Les points de terminaison de passerelle pour S3 et DynamoDB sont des cibles de table de routage et gratuits ; les points de terminaison d'interface pour la plupart des autres services sont des interfaces réseau élastiques avec des frais horaires et de données. Les politiques de point de terminaison ajoutent un contrôle supplémentaire : même avec de larges permissions IAM, une politique de point de terminaison peut refuser l'accès aux compartiments sensibles, contenant les voies d'exfiltration. Et une instance sans route Internet peut quand même être gérée — des sous-réseaux privés avec des points de terminaison d'interface pour SSM, EC2 Messages et SSM Messages vous donnent Session Manager sans aucun chemin Internet."
        ],
        "heading": "Filtrage : groupes de sécurité et NACL"
      },
      {
        "body": [
          "AWS WAF filtre le trafic web de couche 7 — injection SQL, script intersite (XSS), contrôle des robots — devant CloudFront, les Application Load Balancers et API Gateway. Ce n'est pas un pare-feu réseau ; il ne voit jamais les couches 3 et 4 comme le font les groupes de sécurité. Commencez par les groupes de règles gérés par AWS pour les menaces courantes comme le Top 10 OWASP, puis ajoutez des règles personnalisées pour la logique métier — bloquer des chemins, en-têtes ou géographies spécifiques. Si une mise à jour de règle gérée commence à bloquer du trafic légitime, passez-la en mode Count : les correspondances sont journalisées mais pas bloquées, vous donnant la visibilité pour régler les exclusions sans panne.",
          "La protection DDoS vient en deux niveaux. Shield Standard est automatique et gratuit pour CloudFront, Route 53, les ALB et les Elastic IP. Shield Advanced ajoute un coût mais apporte un accès 24 h/24 et 7 j/7 à l'équipe d'intervention DDoS (DDoS Response Team), des atténuations de couche 7 plus profondes, et une protection des coûts contre les frais de montée en charge pendant une attaque. L'appariement de l'examen est délibéré : les règles WAF fondées sur le débit gèrent les inondations de requêtes de couche applicative par IP, tandis que Shield Advanced gère les attaques volumétriques des couches 3, 4 et 7. Utilisez les deux ; aucun ne remplace l'autre.",
          "Pour une inspection centralisée avec état à travers les VPC — des règles compatibles Suricata aux couches 3 à 7 — AWS Network Firewall se place comme point d'inspection de transit, typiquement dans un VPC de sécurité dédié dans une conception Transit Gateway en étoile. AWS Firewall Manager déploie ensuite les règles WAF, les protections Shield Advanced et les politiques de groupes de sécurité de façon centrale à travers l'organisation.",
          "Enfin, la frontière réseau la plus forte dans AWS n'est pas une règle de pare-feu mais un compte. Des comptes séparés par environnement, gouvernés par des SCP avec CloudTrail et Config séparés, éliminent des classes entières de voies de privilège accidentelles entre environnements. Combinée au blocage de l'accès public S3 au niveau du compte — qui garantit qu'aucun compartiment ne peut devenir public via des ACL ou des politiques quels que soient les réglages individuels — la structure multi-compte est le fondement sur lequel repose tout autre contrôle réseau."
        ],
        "heading": "WAF, Shield et la frontière de compte"
      },
      {
        "body": [
          "Le filtrage décide ce qui est autorisé ; l'inspection et la journalisation vous disent ce qui s'est réellement passé. Les VPC Flow Logs enregistrent les connexions acceptées et rejetées au niveau de l'interface réseau (adresses, ports, octets, action) mais pas le contenu des paquets. AWS Network Firewall ajoute une inspection avec état, un filtrage de domaines et des règles IPS compatibles Suricata pour le trafic entre VPC ou vers Internet.",
          "Traffic Mirroring copie les paquets de l'interface réseau d'une instance vers un appareil de surveillance quand une capture complète de paquets est nécessaire. Le pare-feu DNS Route 53 Resolver bloque les résolutions de domaines malveillants connus, ce qui arrête beaucoup de trafic de commande et contrôle avant qu'une connexion soit établie. Envoyez ces journaux vers l'archive centrale et alertez sur les rejets venant de sources internes, qui indiquent souvent un balayage."
        ],
        "heading": "Inspecter et journaliser le trafic"
      }
    ],
    "overview": [
      "La sécurité réseau dans AWS est une pile de contrôles qui se recouvrent, et l'examen vérifie que vous savez quelle couche répond à quelle menace. Les groupes de sécurité gardent les instances, les NACL gardent les sous-réseaux, WAF garde les applications web, Shield garde contre le DDoS, et les frontières de compte gardent tout. Placez mal un contrôle — attendre de WAF qu'il arrête une inondation volumétrique, ou d'une NACL qu'elle se comporte comme un groupe de sécurité — et l'architecture échoue là où cela compte.",
      "Cette leçon cartographie la pile de sécurité réseau : filtrage avec ou sans état, conception de VPC à trois niveaux, connectivité privée par points de terminaison, protection de couche 7 avec WAF, DDoS avec Shield, et pourquoi la structure multi-compte est elle-même une décision de sécurité réseau. (SCS-C03 Domaine 3 : Sécurité de l'infrastructure.)"
    ]
  },
  "awss-iam-advanced": {
    "cheatSheet": [
      [
        "SCP",
        "Permissions maximales au niveau de l'organisation ; n'accordent jamais, et ne s'appliquent pas au compte de gestion."
      ],
      [
        "Limites de permissions",
        "Plafonnent ce que les administrateurs délégués peuvent accorder au sein d'un compte — délégation sûre."
      ],
      [
        "Motif de rôle inter-compte",
        "Politique d'approbation limitée au compte partenaire plus un identifiant externe unique, portée à la ressource."
      ],
      [
        "Député confondu (confused deputy)",
        "L'attaquant trompe votre rôle via un tiers ; empêché en exigeant un identifiant externe."
      ],
      [
        "Identity Center",
        "SSO centralisée du personnel à travers comptes et applications avec ensembles de permissions."
      ],
      [
        "Cognito",
        "Les User Pools authentifient les utilisateurs ; les Identity Pools fédèrent les identités en identifiants AWS temporaires."
      ],
      [
        "Fédération OIDC",
        "CI/CD assume des rôles de courte durée — aucune clé d'accès statique dans les pipelines."
      ],
      [
        "aws:PrincipalOrgID",
        "Clé de condition restreignant les politiques de ressource aux appelants à l'intérieur de votre Organization."
      ],
      [
        "Autorité de la politique de clé KMS",
        "L'utilisation KMS inter-compte exige que la politique de clé l'autorise ; l'autorisation IAM seule est insuffisante."
      ],
      [
        "Rôle lié au service contre rôle de service",
        "Les rôles liés au service sont prédéfinis par AWS et non modifiables ; les rôles de service sont créés par le client."
      ]
    ],
    "examples": [
      {
        "code": "Les développeurs peuvent créer des rôles seulement s'ils attachent cette limite :\n\"Condition\": { \"StringEquals\": {\n  \"iam:PermissionsBoundary\": \"arn:aws:iam::111122223333:policy/dev-boundary\" } }\n\ndev-boundary autorise : s3, dynamodb, lambda, logs\nPermissions effectives = politique d'identité ET limite",
        "explanation": "Les développeurs peuvent créer des rôles pour leurs applications sans pouvoir accorder plus que ce que la limite autorise, donc aucune escalade de privilèges.",
        "title": "Limite de permissions pour les administrateurs délégués"
      }
    ],
    "further_reading": [
      {
        "title": "Limites de permissions IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html"
      },
      {
        "title": "Politiques de contrôle de service Organizations",
        "url": "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html"
      },
      {
        "title": "Fournisseurs d'identité OIDC IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Les politiques de contrôle de service (SCP) sont le plafond de l'organisation. Attachées aux unités d'organisation ou aux comptes dans AWS Organizations, elles définissent les permissions maximales disponibles — et la limitation critique est qu'elles n'accordent jamais rien. Une SCP qui autorise une action ne signifie rien sans une politique d'identité qui l'autorise aussi ; la permission effective est l'intersection. Les SCP ne s'appliquent pas non plus au compte de gestion, ce qui est une raison de plus pour que ce compte reste verrouillé et sans charge de travail.",
          "Les limites de permissions résolvent un problème différent : la délégation sûre au sein d'un seul compte. Un développeur qui doit créer des rôles pour son service reçoit une politique IAM qui plafonne les permissions maximales que tout rôle qu'il crée peut jamais avoir. Il est libre d'itérer à l'intérieur de la limite et structurellement incapable de la dépasser — une délégation sans le risque permanent d'un administrateur incontrôlé.",
          "Les deux se composent naturellement. Les SCP plafonnent ce que le compte entier peut faire ; les limites de permissions plafonnent ce que les administrateurs délégués peuvent accorder à l'intérieur. Deux plafonds, deux portées, aucun conflit — et l'examen vous demandera de placer chacun à la bonne couche."
        ],
        "heading": "Garde-fous : SCP et limites de permissions"
      },
      {
        "body": [
          "Quand un partenaire a besoin d'accéder à l'un de vos compartiments S3, le motif sécurisé est un rôle IAM inter-compte avec une politique d'approbation limitée au compte du partenaire, portée à ce compartiment — et un identifiant externe. L'identifiant externe existe pour vaincre le problème du député confondu (confused deputy) : sans lui, une partie malveillante qui fait aussi affaire avec le partenaire pourrait tromper votre rôle pour qu'il agisse en son nom. Toute politique d'approbation tierce sans identifiant externe unique est une réponse fausse à l'examen.",
          "Pour l'accès du personnel à travers de nombreux comptes, IAM Identity Center (le successeur d'AWS SSO) fournit une authentification unique centralisée avec des ensembles de permissions — une identité, de nombreux comptes, aucune clé de longue durée nulle part. Pour les applications destinées aux clients, Amazon Cognito divise le travail en deux : les User Pools gèrent l'authentification (inscription, connexion, MFA), tandis que les Identity Pools fédèrent ces identités en identifiants AWS temporaires. Les User Pools sont l'annuaire ; les Identity Pools sont le courtier vers l'accès AWS.",
          "Les identités machine méritent le même traitement zéro-secret. Les pipelines CI/CD devraient s'authentifier à AWS par fédération OIDC — GitHub Actions assumant un rôle de courte durée, par exemple — si bien qu'il n'y a aucune clé d'accès statique à pivoter, fuiter, ou retrouver dans un dépôt six mois plus tard.",
          "Deux contrôles avancés de plus complètent le tableau. La clé de condition aws:PrincipalOrgID restreint une politique de ressource aux appelants à l'intérieur de votre organisation — un garde-fou de périmètre de données qui bloque l'exfiltration vers des comptes externes même quand les identifiants fuient. Et KMS est le service où les politiques de clé règnent : le déchiffrement inter-compte exige que la politique de clé autorise explicitement le compte externe, parce que KMS se rabat par défaut sur l'autorité de la politique de clé d'une façon que la plupart des services ne font pas."
        ],
        "heading": "Faire confiance aux extérieurs : rôles inter-comptes et fédération"
      },
      {
        "body": [
          "À mesure que les comptes grandissent, écrire une politique par équipe ne passe pas à l'échelle. Le contrôle d'accès fondé sur les attributs (ABAC) utilise les étiquettes : un principal étiqueté `project=atlas` peut agir sur les ressources étiquetées `project=atlas`, en utilisant une condition comme `\"StringEquals\": {\"aws:ResourceTag/project\": \"${aws:PrincipalTag/project}\"}`. Les nouvelles ressources et personnes obtiennent l'accès en étant correctement étiquetées, sans modifications de politique.",
          "ABAC ne fonctionne que si les étiquettes sont dignes de confiance. Restreignez qui peut changer les étiquettes avec les conditions `aws:TagKeys` et `aws:RequestTag`, imposez les étiquettes requises avec des politiques d'étiquettes et des SCP, et passez les attributs du fournisseur d'identité comme étiquettes de session à la connexion. Sinon, un utilisateur qui peut réétiqueter une ressource peut s'accorder l'accès à celle-ci."
        ],
        "heading": "Contrôle d'accès fondé sur les attributs avec les étiquettes"
      }
    ],
    "overview": [
      "IAM de base répond à « qui peut faire quoi ». IAM avancé répond aux questions plus difficiles : comment bornez-vous ce qu'un compte entier peut faire, déléguez-vous l'administration sans déléguer les clés du royaume, faites-vous confiance à des identités hors de votre organisation, et éliminez-vous les identifiants de longue durée des machines qui n'étaient jamais censées en détenir.",
      "Cette leçon couvre la boîte à outils IAM de niveau spécialité : les politiques de contrôle de service (SCP), les limites de permissions, les rôles inter-comptes et le problème du député confondu (confused deputy), Cognito, IAM Identity Center, et la fédération OIDC pour les charges de travail. (SCS-C03 Domaine 4 : Gestion des identités et des accès.)"
    ]
  },
  "awss-data-protection": {
    "cheatSheet": [
      [
        "Clés gérées par le client",
        "Vous contrôlez politique, rotation, audit — la réponse d'examen pour les données réglementées."
      ],
      [
        "Politique de clé KMS",
        "Porte principale ; l'usage inter-compte exige que la politique de clé l'autorise."
      ],
      [
        "Chiffrement enveloppe",
        "Données chiffrées avec une clé de données ; la clé de données chiffrée par la clé KMS."
      ],
      [
        "Octrois KMS (grants)",
        "Délégation temporaire, portée, programmatique sans modifier la politique de clé."
      ],
      [
        "SSE-S3 contre SSE-KMS contre SSE-C",
        "Clés AWS (gratuit) contre vos clés KMS (audit CloudTrail par déchiffrement) contre vos clés entièrement."
      ],
      [
        "Clés de compartiment S3",
        "Clé de données KMS au niveau du compartiment réutilisée par objet ; coupe les coûts KMS jusqu'à 99 %."
      ],
      [
        "CloudHSM",
        "HSM dédié mono-locataire, FIPS 140-2 Niveau 3 ; pour les mandats où le personnel AWS ne doit pas atteindre les clés."
      ],
      [
        "Crypto-déchiquetage",
        "Détruisez le matériel de clé pour rendre le texte chiffré définitivement irrécupérable."
      ],
      [
        "ACM",
        "Certificats publics validés par DNS à renouvellement automatique ; clés privées jamais exportables."
      ],
      [
        "Secrets Manager",
        "Rotation automatique et partage inter-compte ; bat Parameter Store pour les vrais secrets."
      ]
    ],
    "examples": [
      {
        "code": "Déclaration 1  Principal : role/KeyAdmins   Actions : kms:Create*, kms:Describe*, kms:Enable*, kms:Put*, kms:ScheduleKeyDeletion ...\nDéclaration 2  Principal : role/AppRole     Actions : kms:Encrypt, kms:Decrypt, kms:GenerateDataKey*\n(aucun principal n'obtient les deux)",
        "explanation": "Les administrateurs de clé peuvent gérer la clé mais pas l'utiliser pour déchiffrer les données, et l'application peut l'utiliser mais pas la changer : séparation des tâches.",
        "title": "Politique de clé KMS séparant administrateurs et utilisateurs"
      }
    ],
    "further_reading": [
      {
        "title": "Concepts AWS KMS",
        "url": "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html"
      },
      {
        "title": "Chiffrement des données S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html"
      },
      {
        "title": "Guide de l'utilisateur Macie — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/macie/latest/userguide/what-is-macie.html"
      }
    ],
    "learn": [
      {
        "body": [
          "KMS offre trois types de clés. Les clés gérées par AWS sont le défaut — AWS contrôle la politique et la rotation. Les clés gérées par le client vous donnent le contrôle de la politique de clé, de la rotation et de la granularité d'audit, et l'examen les attend pour les données réglementées ou hautement sensibles. Les clés détenues par AWS vivent entièrement à l'intérieur des services pour leur usage interne. La différence pratique qui compte le plus : avec les clés gérées par AWS, vous ne pouvez ni voir ni modifier la politique de clé, ce qui limite à la fois le contrôle et l'auditabilité.",
          "KMS évalue la politique de clé comme porte principale. Le déchiffrement inter-compte ne fonctionne que si la politique de clé autorise explicitement le compte externe — une autorisation IAM dans le compte de l'appelant est insuffisante, un renversement de l'intuition habituelle « l'un ou l'autre côté autorise » de S3. Les octrois (grants) fournissent une délégation temporaire et programmatique sans modifier la politique durable : un service AWS qui a besoin d'un usage limité de la clé reçoit un octroi porté et expirable au lieu d'un changement de politique.",
          "Le chiffrement enveloppe est la raison pour laquelle KMS passe à l'échelle. Vos données sont chiffrées avec une clé de données ; la clé de données est chiffrée par la clé KMS. GenerateDataKey renvoie à la fois la clé de données en clair (utilisez-la, puis jetez-la de la mémoire) et la version chiffrée (stockez-la à côté du texte chiffré). Le matériel de clé en clair ne repose jamais nulle part plus longtemps que nécessaire. La rotation automatique des clés gérées par le client génère nouveau matériel de soutien chaque année tout en conservant l'ancien, si bien que le texte chiffré existant continue de se déchiffrer — une rotation sans rechiffrement de masse."
        ],
        "heading": "KMS : clés, politiques et chiffrement enveloppe"
      },
      {
        "body": [
          "Pour S3, la famille SSE est une échelle de contrôle. SSE-S3 est gratuit et simple avec des clés gérées par AWS. SSE-KMS utilise vos clés KMS et vous donne la piste d'audit — chaque déchiffrement journalisé dans CloudTrail avec l'identité requérante — au coût d'appels d'API KMS, que les clés de compartiment S3 (Bucket Keys) réduisent jusqu'à 99 % en réutilisant une clé de données au niveau du compartiment. SSE-C signifie que vous gérez les clés entièrement. Imposez le chiffrement avec à la fois le chiffrement par défaut du compartiment et une politique de compartiment refusant PutObject sans l'en-tête de chiffrement ; exigez TLS en transit avec une politique refusant les requêtes où aws:SecureTransport est faux.",
          "Pour les exigences les plus strictes — où même le personnel AWS ne doit pas pouvoir accéder au matériel de clé — CloudHSM fournit du matériel dédié, mono-locataire, FIPS 140-2 Niveau 3 que vous gérez, ou KMS avec un magasin de clés externe. KMS standard est multi-locataire et géré par AWS ; choisissez CloudHSM pour les mandats réglementaires et KMS pour tout le reste. Et quand les données doivent être prouvablement irrécupérables, le crypto-déchiquetage (crypto-shredding) — détruire le matériel de clé KMS pour que le texte chiffré ne puisse jamais être déchiffré — est la réponse acceptée ; supprimer les objets S3 seuls laisse des copies répliquées derrière.",
          "Les certificats et secrets complètent le tableau. Les certificats publics ACM avec validation DNS se renouvellent automatiquement tant que l'enregistrement de validation persiste, et leurs clés privées ne peuvent jamais être exportées — une caractéristique de sécurité, pas une limitation. Les secrets d'application appartiennent à Secrets Manager avec rotation automatique, récupérés via le SDK à l'exécution ; il gagne contre Parameter Store SecureString quand vous avez besoin de rotation, de partage inter-compte, ou de rotation intégrée RDS. Les variables d'environnement et fichiers de configuration ne sont jamais la réponse.",
          "Deux contrôles d'immutabilité méritent d'être mentionnés ensemble. S3 Object Lock en mode conformité donne des garanties WORM — les objets ne peuvent être ni supprimés ni écrasés jusqu'à l'expiration de la rétention, même pas par root — pour la rétention réglementaire. Macie ferme la boucle de découverte : au-delà de la classification initiale PII/PHI dans S3, il surveille continuellement les nouvelles données sensibles et route les constats vers Security Hub, parce que la protection des données est une posture qui dérive."
        ],
        "heading": "Le chiffrement en pratique : S3, EBS, TLS et secrets"
      },
      {
        "body": [
          "Le chiffrement protège la confidentialité ; la disponibilité a besoin de contrôles séparés. La gestion des versions S3 (Versioning) conserve les versions antérieures des objets écrasés ou supprimés, et S3 Object Lock en mode conformité empêche quiconque, y compris l'utilisateur root, de supprimer une version jusqu'à sa date de rétention. MFA Delete ajoute un second facteur pour les suppressions permanentes.",
          "Pour les sauvegardes à travers les services, AWS Backup avec un verrouillage de coffre rend les points de récupération immuables, et copier les sauvegardes vers un compte séparé signifie qu'un attaquant qui compromet les identifiants de production ne peut pas aussi supprimer les sauvegardes. Surveillez aussi KMS : la suppression programmée de clé a une période d'attente de 7 à 30 jours précisément pour qu'une alarme sur `ScheduleKeyDeletion` vous donne le temps d'annuler une demande malveillante ou erronée."
        ],
        "heading": "Protéger les données contre la suppression et les ransomwares"
      }
    ],
    "overview": [
      "La protection des données est le domaine où l'examen est le plus impitoyable, parce que les distinctions sont précises et que le mauvais choix échoue en silence. SSE-S3 contre SSE-KMS n'est pas une question de trivia — cela détermine si chaque déchiffrement est journalisé avec une identité attachée. Une politique de clé n'est pas juste une autre politique — pour KMS c'est la porte principale, et mal comprendre cela casse les architectures inter-comptes.",
      "Cette leçon couvre la boîte à outils de chiffrement et de secrets au complet : types de clés KMS et politiques, chiffrement enveloppe, la famille SSE, CloudHSM, la gestion de certificats avec ACM, Secrets Manager, et la boucle de découverte de données avec Macie. (SCS-C03 Domaine 5 : Protection des données.)"
    ]
  },
  "awss-secure-compute": {
    "cheatSheet": [
      [
        "Inspector",
        "Évaluation des vulnérabilités et de l'accessibilité réseau pour EC2, images ECR, code Lambda."
      ],
      [
        "GuardDuty contre Inspector",
        "GuardDuty trouve le comportement malveillant actif ; Inspector trouve les CVE corrigeables."
      ],
      [
        "Patch Manager",
        "Correctifs automatisés programmés avec référentiels et rapports de conformité."
      ],
      [
        "Session Manager",
        "Accès shell authentifié IAM sans clé ; aucun port entrant, entièrement journalisé."
      ],
      [
        "IMDSv2",
        "Service de métadonnées orienté session résistant au SSRF ; imposez via SCP plus règle Config."
      ],
      [
        "Leçon Capital One",
        "SSRF contre IMDSv1 plus rôle trop large — imposez IMDSv2 et le moindre privilège."
      ],
      [
        "Durcissement EKS",
        "Point de terminaison de cluster privé ; Pod Identity/IRSA pour les permissions IAM par pod."
      ],
      [
        "Durcissement Lambda",
        "Rôle au moindre privilège, VPC sans Internet sauf besoin, variables d'environnement chiffrées KMS."
      ],
      [
        "Image Builder",
        "AMI durcies, testées, versionnées automatisées — images dorées, pas de flocons de neige."
      ],
      [
        "Nitro Enclaves",
        "Calcul isolé attesté pour traitement hautement sensible ; aucun accès admin."
      ]
    ],
    "examples": [
      {
        "code": "aws ec2 modify-instance-metadata-options --instance-id i-0abc123 \\\n  --http-tokens required --http-put-response-hop-limit 1\n\n# L'appel IMDSv2 a d'abord besoin d'un jeton de session :\nTOKEN=<redacted>\n  -H 'X-aws-ec2-metadata-token-ttl-seconds: 300')\ncurl -s -H \"X-aws-ec2-metadata-token: $TOKEN\" \\\n  http://169.254.169.254/latest/meta-data/iam/security-credentials/",
        "explanation": "L'étape PUT-pour-jeton et la limite de saut de 1 vainquent la plupart des attaques SSRF qui essayaient de lire les identifiants d'instance par IMDSv1.",
        "title": "Exiger IMDSv2"
      }
    ],
    "further_reading": [
      {
        "title": "Systems Manager — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/what-is-systems-manager.html"
      },
      {
        "title": "Guide de l'utilisateur Inspector — Introduction",
        "url": "https://docs.aws.amazon.com/inspector/latest/userguide/inspector_introduction.html"
      },
      {
        "title": "Sécurité Lambda",
        "url": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Amazon Inspector évalue ce que GuardDuty ne fait pas : les vulnérabilités logicielles et l'accessibilité réseau à travers les instances EC2, les images de conteneurs ECR et le code de fonctions Lambda. GuardDuty trouve le comportement malveillant actif ; Inspector trouve les CVE corrigeables qu'un attaquant exploiterait ensuite. Opérationnalisez-le à grande échelle en agrégeant les constats vers Security Hub, en priorisant par exploitabilité plutôt que par gravité brute, et en pilotant la remédiation par Systems Manager Patch Manager — correctifs programmés et automatisés avec référentiels et rapports de conformité à travers la flotte. Les constats sans pipeline de remédiation ne sont que du bruit.",
          "Déplacez aussi le balayage vers la gauche : exécutez Inspector sur les images ECR dans le pipeline CI/CD pour que les constructions échouent sur les CVE critiques avant que les images vulnérables atteignent la production. Et produisez les images elles-mêmes en sécurité avec EC2 Image Builder, qui construit automatiquement des AMI durcies, testées et versionnées — chaque instance se lance depuis une base connue-bonne au lieu d'un serveur flocon de neige que quelqu'un a configuré à la main il y a trois ans.",
          "Pour l'accès quotidien, SSM Session Manager remplace entièrement SSH avec paires de clés : aucun port entrant, aucune clé de longue durée, sessions authentifiées IAM avec journalisation complète vers CloudTrail et CloudWatch. Il supprime tout le problème de gestion des clés SSH — distribution, rotation, départ — en un seul mouvement architectural."
        ],
        "heading": "Trouver et corriger : Inspector et Systems Manager"
      },
      {
        "body": [
          "Le service de métadonnées d'instance mérite sa réputation. La brèche Capital One de 2019 a enseigné le motif à l'industrie : une falsification de requête côté serveur (SSRF) contre IMDSv1 a laissé un attaquant voler les identifiants du rôle de l'instance, et un rôle trop large a transformé le vol en brèche de données massive. La correction est IMDSv2 — orienté session, résistant au SSRF — imposé à grande échelle avec une SCP ou politique IAM refusant RunInstances à moins qu'IMDSv2 soit requis, plus une règle Config surveillant la dérive.",
          "Rendez le sécurisé par défaut au niveau de la flotte : les modèles de lancement Auto Scaling devraient imposer IMDSv2 et les volumes EBS chiffrés, si bien que chaque instance que la flotte lance hérite automatiquement de la base. Les corrections par instance ne survivent pas au prochain événement de montée en charge.",
          "Les charges de travail conteneur et sans serveur ont leurs propres listes de durcissement. Les points de terminaison de cluster EKS devraient être privés, accessibles par réseaux autorisés, VPN ou bastion — jamais un point de terminaison public ouvert au monde. EKS Pod Identity (et son prédécesseur IRSA) donne à chaque pod des permissions IAM fines sans partager les identifiants du rôle de nœud. Une fonction Lambda traitant des PII a besoin de trois choses ensemble : un rôle d'exécution au moindre privilège, un déploiement VPC sans chemin Internet sauf si requis, et des variables d'environnement chiffrées avec KMS. Portez identité, réseau et secrets comme une seule conception, pas trois pensées après coup.",
          "Pour le traitement le plus sensible, Nitro Enclaves fournit des environnements de calcul isolés et attestés sur EC2 — aucun stockage persistant, aucun accès administrateur, attestation cryptographique du code s'exécutant à l'intérieur — pour des charges comme la manipulation de clés où même l'hôte ne doit pas être cru."
        ],
        "heading": "Durcir l'exécution : IMDSv2, EKS et Lambda"
      },
      {
        "body": [
          "Pour les conteneurs, balayez les images dans Amazon ECR (Inspector s'y intègre), utilisez des images de base minimales, exécutez comme utilisateur non-root et réglez le système de fichiers racine en lecture seule là où l'application le permet. Donnez à chaque tâche ECS ou pod EKS son propre rôle IAM (rôles de tâche, ou EKS Pod Identity / IRSA) au lieu de partager le rôle du nœud, si bien qu'un conteneur compromis n'hérite pas de chaque permission sur l'hôte.",
          "Pour Lambda, donnez à chaque fonction son propre rôle d'exécution étroitement porté, gardez les secrets dans Secrets Manager ou Parameter Store plutôt que des variables d'environnement en clair, réglez la concurrence réservée pour limiter l'abus, et activez la signature de code pour que seuls les paquets de déploiement approuvés s'exécutent. Inspector balaye aussi les fonctions Lambda pour les dépendances vulnérables."
        ],
        "heading": "Durcir les charges de travail conteneur et sans serveur"
      }
    ],
    "overview": [
      "Le calcul est là où les vulnérabilités deviennent des brèches. Une bibliothèque non corrigée, une instance accessible en SSH depuis Internet, un service de métadonnées qui distribue les identifiants trop librement — chacun est une petite mauvaise configuration jusqu'à ce qu'un attaquant les assemble en un chemin. L'examen de spécialité traite le durcissement des charges de travail comme une discipline avec des outils AWS spécifiques, pas des conseils généraux.",
      "Cette leçon couvre la boîte à outils de sécurité du calcul : Inspector pour l'évaluation des vulnérabilités, Systems Manager pour les correctifs et l'accès sans clé, l'imposition d'IMDSv2 et la brèche qui l'a rendu célèbre, le durcissement EKS et Lambda, et le pipeline d'image dorée qui rend le sécurisé par défaut. (SCS-C03 Domaine 3 : Sécurité de l'infrastructure.)"
    ]
  },
  "awss-governance": {
    "cheatSheet": [
      [
        "Structure de comptes",
        "Compte de gestion plus comptes par charge/environnement ; SCP et journalisation centralisée."
      ],
      [
        "Compte de gestion",
        "Aucune charge de travail jamais ; surface d'attaque minimale pour facturation, Organizations, SCP."
      ],
      [
        "Account Factory",
        "Provisionnement de comptes conformes standardisés avec bases appliquées automatiquement."
      ],
      [
        "Préventif contre détectif",
        "Préventif (SCP) bloque ; détectif (règles Config) signale après coup."
      ],
      [
        "Administrateur délégué",
        "Gestion centrale des outils de sécurité sans usage quotidien du compte de gestion."
      ],
      [
        "Compte d'archive de journaux",
        "Journaux CloudTrail/Config centralisés immuables ; MFA Delete contre la falsification."
      ],
      [
        "Packs de conformité",
        "Bases de conformité du référentiel CIS déployables ; l'historique s'exporte comme preuve d'audit."
      ],
      [
        "Audit Manager",
        "Collecte continue de preuves cartographiée à CIS, PCI, HIPAA."
      ],
      [
        "Artifact",
        "Rapports tiers à la demande (SOC 2, ISO 27001) pour l'assurance."
      ],
      [
        "Piste d'audit minimale",
        "CloudTrail validé à l'échelle de l'organisation vers archive verrouillée, Config partout, rétention 1+ an."
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    { \"Effect\": \"Deny\", \"Action\": \"organizations:LeaveOrganization\", \"Resource\": \"*\" },\n    { \"Effect\": \"Deny\", \"NotAction\": [\"iam:*\", \"sts:*\", \"organizations:*\", \"support:*\"],\n      \"Resource\": \"*\",\n      \"Condition\": { \"StringNotEquals\": { \"aws:RequestedRegion\": [\"eu-west-1\", \"us-east-1\"] } } }\n  ]\n}",
        "explanation": "Les SCP fixent les permissions maximales pour chaque compte membre, y compris son utilisateur root. Les services globaux sont exclus pour que le garde-fou de région ne casse pas IAM.",
        "title": "SCP qui bloque le départ de l'organisation et les régions inutilisées"
      }
    ],
    "further_reading": [
      {
        "title": "Organizations — Introduction",
        "url": "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html"
      },
      {
        "title": "AWS Config — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html"
      },
      {
        "title": "Control Tower — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html"
      }
    ],
    "learn": [
      {
        "body": [
          "La structure recommandée est un compte de gestion plus des comptes séparés par charge de travail et environnement, gouvernés par des SCP avec journalisation centralisée. La frontière de compte est l'isolement le plus fort qu'AWS offre : une charge de travail compromise ne peut jamais atteindre la facturation, Organizations ou les contrôles SCP si ceux-ci vivent dans un compte qui n'exécute rien. Le compte le plus privilégié fait le moins — aucune charge de travail dans le compte de gestion, jamais.",
          "Les nouveaux comptes devraient naître conformes. Account Factory de Control Tower provisionne des comptes standardisés et préapprouvés avec des bases appliquées automatiquement — destinations de journalisation, garde-fous, défauts de chiffrement — si bien que les équipes ne partent jamais d'un compte vide et non gouverné. Les garde-fous viennent en deux saveurs : les garde-fous préventifs (SCP) bloquent les actions non conformes avant qu'elles arrivent, tandis que les garde-fous détectifs (règles Config) les signalent après coup. Empêchez ce que vous pouvez ; détectez le reste.",
          "Les opérations de sécurité quotidiennes s'exécutent depuis un compte administrateur délégué, pas le compte de gestion. GuardDuty, Security Hub et Macie sont gérés de façon centrale depuis le compte délégué, gardant la surface d'attaque du compte de gestion minimale. Et la piste d'audit vit dans un compte d'archive de journaux dédié : journaux CloudTrail et Config immuables et centralisés de chaque compte, protégés avec MFA Delete pour que même un administrateur compromis ne puisse effacer l'historique."
        ],
        "heading": "Le fondement multi-compte"
      },
      {
        "body": [
          "La conformité à grande échelle est continue ou c'est de la fiction. Déployez des packs de conformité Config — le pack du référentiel CIS, par exemple — à travers l'organisation par un agrégateur Config, et les ressources non conformes plus leur historique deviennent des preuves exportables. Les preuves continues battent les captures ponctuelles, et c'est ce que les auditeurs veulent réellement : la preuve que le contrôle a tenu chaque jour, pas seulement le jour de l'évaluation.",
          "AWS Audit Manager transforme les données Config et CloudTrail en rapports prêts pour auditeurs cartographiés à des cadres comme CIS, PCI et HIPAA. AWS Artifact fournit l'autre moitié de la diligence raisonnable : des rapports d'audit tiers à la demande — SOC 2, ISO 27001 — prouvant les propres contrôles d'AWS sans auditer le fournisseur vous-même.",
          "La gouvernance a besoin d'une base écrite contre laquelle automatiser : les SCP requises, règles Config, destinations de journalisation, défauts de chiffrement et motifs réseau, codifiés et imposés plutôt que documentés et espérés. Une stratégie d'étiquetage appartient à cette base et imposée par politique, parce que SCP, règles Config, allocation des coûts et routage des constats se cléent tous sur des étiquettes cohérentes — les ressources non étiquetées échappent entièrement à la gouvernance.",
          "Pendant un incident, l'architecture se paie elle-même : CloudTrail inter-compte est interrogé depuis le compte d'archive de journaux avec Athena ou CloudTrail Lake sur le compartiment centralisé — une surface de requête pour chaque compte. Les constats se routent automatiquement par les aperçus personnalisés Security Hub et les règles EventBridge, dirigés par compte, gravité et étiquettes de ressource vers le canal de l'équipe propriétaire. Et la piste d'audit minimale qu'un architecte SCS-C03 devrait concevoir est explicite : CloudTrail à l'échelle de l'organisation avec validation des journaux vers une archive verrouillée, Config enregistrant partout, et au moins un an de rétention. Vous ne pouvez enquêter sur ce que vous n'avez pas enregistré."
        ],
        "heading": "Conformité continue et preuves d'audit"
      },
      {
        "body": [
          "Les auditeurs attendent de plus en plus des preuves sur une période, pas un instantané. AWS Audit Manager cartographie les contrôles de cadres comme CIS, PCI DSS ou SOC 2 vers des preuves automatisées collectées de Config, CloudTrail et Security Hub, et assemble des rapports d'évaluation. AWS Artifact fournit les propres rapports de conformité d'AWS, comme ses rapports SOC et certifications, pour la moitié fournisseur du modèle partagé.",
          "Les normes de sécurité de Security Hub donnent un score courant par compte et contrôle, qui fonctionne bien comme métrique de gouvernance quand suivi dans le temps. Appariez-le avec une remédiation automatique pour les constats à faible risque et haut volume (par exemple, activer le blocage de l'accès public S3) et avec des exceptions documentées dans un registre qui a des propriétaires et dates d'expiration."
        ],
        "heading": "Prouver la conformité continuellement"
      }
    ],
    "overview": [
      "La sécurité à l'échelle d'un compte est une liste de vérification. La sécurité à l'échelle de cent comptes est un système de gouvernement : qui peut créer des comptes, quels garde-fous s'appliquent automatiquement, où vit la piste d'audit, et comment vous prouvez tout cela à un régulateur. L'examen de spécialité traite la gouvernance comme architecture, pas paperasse.",
      "Cette leçon couvre la gouvernance AWS à grande échelle : la structure multi-compte, le rôle austère du compte de gestion, les garde-fous Control Tower, l'administration déléguée, la conformité continue avec Config, et le pipeline de preuves d'audit. (SCS-C03 Domaine 6 : Fondements de sécurité et gouvernance.)"
    ]
  }
};
