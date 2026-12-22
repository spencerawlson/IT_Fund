// Traduction fr-FR (français de France, registre « vous ») des leçons
// AWS Security – Specialty (5/10 : awss-threat-detect …
// awss-monitor-analyze en ordre de leçons, ajoutées le 2026-12-22 ;
// awss-network-security … awss-governance restent) — source
// d'auteur uniquement, lue par scripts/export-content.mjs. Ne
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
  }
};
